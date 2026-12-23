import { CI_FLAGS } from "./scopes.mjs";
import { recordQualification } from "./qualification.mjs";

const jobs = JSON.parse(process.env.CI_JOBS);
const outputs = jobs?.changes?.outputs;
if (!["fast", "full", "reused"].includes(outputs?.tier))
  throw new Error(
    "CI classification requires a valid tier: fast, full, or reused",
  );
const invalidFlags = CI_FLAGS.filter(
  (flag) => outputs[flag] !== "true" && outputs[flag] !== "false",
);
if (invalidFlags.length)
  throw new Error(
    `CI classification requires explicit true/false scope outputs: ${invalidFlags.join(", ")}`,
  );
const selectedScopes = CI_FLAGS.filter((flag) => outputs[flag] === "true");
const reused = outputs.tier === "reused";
if (
  reused &&
  (process.env.GITHUB_EVENT_NAME !== "schedule" ||
    !/^[1-9]\d*$/.test(outputs.qualification_run_id ?? "") ||
    !Number.isSafeInteger(Number(outputs.qualification_run_id)) ||
    selectedScopes.length !== 0)
)
  throw new Error(
    "Reused qualification requires a scheduled admission receipt and no selected lanes",
  );
if (outputs.tier === "full" && selectedScopes.length !== CI_FLAGS.length)
  throw new Error("Full qualification requires every canonical CI scope");
const required = reused ? ["changes"] : ["changes", "static", "test"];
const lanes = {
  code: [
    "build",
    "test-shard",
    ...(outputs.tier === "fast" ? ["test-source"] : []),
  ],
  reverse_tools: ["reverse-tools-quality"],
  runtime: ["windows-native-build", "package-e2e"],
  package: ["windows-curated"],
  sqlite: ["sqlite-runtime"],
  apple: ["apple-artifacts"],
  fixtures: ["conformance-fixtures"],
  readiness: ["reconstruction-readiness"],
  docs: ["docs"],
  workflows: ["static"],
};
for (const scope of selectedScopes) required.push(...(lanes[scope] ?? [scope]));
// Best-effort macOS lanes run on scarce Apple hosted runners and cover newly
// activated macOS behaviour, so they report but do not block the required gate.
// Linux and Windows coverage stays fully enforced.
//   - apple-artifacts: never blocks (failure or cancellation).
//   - package-e2e: its darwin legs are continue-on-error, so a macOS test
//     failure never surfaces as `failure`; a genuine Linux failure still does
//     (GitHub ranks `failure` above `cancelled` when aggregating a matrix), and
//     a bare `cancelled` means a leg never got a runner, which must not block.
const neverBlocks = new Set(["apple-artifacts"]);
const runnerStarvationAllowed = new Set(["apple-artifacts", "package-e2e"]);
// A matrix leg that never secures a runner surfaces in the aggregated needs
// result as `abandoned` (the leg's own conclusion is `cancelled`); treat both as
// the runner-starvation signal that best-effort macOS lanes tolerate.
const runnerStarved = (result) =>
  result === "cancelled" || result === "abandoned";
const blocks = (name, result) => {
  if (neverBlocks.has(name)) return false;
  if (runnerStarved(result) && runnerStarvationAllowed.has(name)) return false;
  return true;
};
const failed = [...new Set(required)].filter(
  (name) =>
    jobs[name]?.result !== "success" && blocks(name, jobs[name]?.result),
);
for (const [name, job] of Object.entries(jobs)) {
  if (!["failure", "cancelled", "abandoned"].includes(job.result)) continue;
  if (blocks(name, job.result) && !failed.includes(name)) failed.push(name);
}
if (failed.length)
  throw new Error(`CI lanes did not pass: ${failed.join(", ")}`);
console.log("Every selected CI lane passed");
if (reused)
  console.log(
    `Qualification reused from run ${outputs.qualification_run_id}; no fresh provider observation`,
  );
if (outputs.tier === "full" && process.env.CI_QUALIFICATION_DIRECTORY)
  recordQualification(process.env.CI_QUALIFICATION_DIRECTORY);
