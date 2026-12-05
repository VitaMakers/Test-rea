# Modelo de dados

Como os dados da Virtù se organizam. É um **desenho de referência** para construir
o banco (Postgres no Supabase), não o SQL final. Baseado nas análises da Kiiru e
da Pautta, mas repensado: nomes claros, um conceito só de workspace para os dois
públicos, e isolamento garantido no banco.

> Convenções: toda tabela tem `id` (uuid), `created_at`, `updated_at`. Onde faz
> sentido há **exclusão lógica** (`deleted_at`, `deleted_by`) em vez de apagar de
> verdade — permite lixeira e auditoria, como na Kiiru. Datas e horas em UTC.
> `[DECIDIR]` marca uma escolha sua.

## Princípio de isolamento (multi-tenant)

Quase toda tabela carrega `workspace_id`. **Cada workspace só enxerga os próprios
dados**, garantido por RLS (Row Level Security) no banco — não só na tela. A regra
geral: o usuário logado só lê/escreve linhas cujo `workspace_id` está entre os
workspaces de que ele é membro, e ainda assim limitado pelas permissões dele.

O **cliente externo nunca acessa essas tabelas direto**. Tudo que vai para o portal
passa por funções de servidor dedicadas, que decidem o que ele pode ver (lição
tirada da Kiiru e da Pautta). Ver [automações e fluxos](04-automacoes-e-fluxos.md).

---

## 1. Contas e workspace

### `users` (perfil)

Espelha o usuário do Supabase Auth. Campos: `name`, `email`, `avatar_url`,
`phone` (WhatsApp), `last_login_at`, `last_seen_at`, endereço opcional,
`active_workspace_id` (último workspace aberto).

> Dados sensíveis (CPF etc.) ficam numa tabela à parte `users_sensitive`, com RLS
> mais restrita — padrão que a Kiiru já usava (`profiles_sensitive`).

### `workspaces`

O espaço de trabalho. **Um conceito, dois modos:**

- `mode`: `agency` (atende vários clientes) ou `company` (uma marca própria).
- `name`, `slug`, `logo_url`, dados fiscais (CNPJ, razão social, nome fantasia,
  endereço, contato financeiro), `initial_cash_balance` + data.
- `branding`: logo claro/escuro, logo recolhido, cor principal, imagem de fundo,
  rodapé de PDF — base do **white label**.
- `features`: **quais módulos estão ligados** neste workspace (ver
  [roteiro técnico](05-roadmap-tecnico.md)). É o que organiza os planos.
- `limits`: nº de clientes, membros, armazenamento — conforme o plano.
- `owner_id`.

> **Modo empresa:** em vez de "clientes externos", o workspace tem **uma** marca
> (a própria). Os módulos de portal/cobrança ficam desligados por padrão; a
> aprovação vira interna. Mesma estrutura, só muda o que está ligado.

### `workspace_members`

Liga usuário ↔ workspace. Campos: `user_id`, `workspace_id`, `base_role`
(dono/gestor/membro), `custom_role_id` (função personalizada, opcional),
`status` (ativo/desligado), `offboarded_at`. Ver [permissões](03-permissoes.md).

### `workspace_invites`

Convites pendentes: `email`, `base_role`, `token`, `expires_at`, `invited_by`.

### `subscriptions` (assinatura da própria Virtù) **[DECIDIR]**

Só relevante se a Virtù for vendida a outras agências. `workspace_id`, `plan`,
`status`, período, integração de cobrança (ex. Asaas), trial. Pode ficar para
depois se a Virtù começar de uso interno (Vita Content).

---

## 2. Clientes / marcas

No **modo agência**, cada cliente é uma marca. No **modo empresa**, existe só uma
marca (a própria). Mesma tabela.

### `brands`

`workspace_id`, `name`, `logo_url`, `cover_url`, `color`, `description`,
`segment`, `website`, `whatsapp`, dados de identidade (tom de voz, palavras
proibidas, hashtags, links de referência, tipografia, paleta), endereço,
`responsible_user_id`, `is_own_brand` (true no modo empresa),
`archived_at`/`archived_by`, retenção de mídia.

### `brand_contacts`

Contatos do cliente: `name`, `role`, `email`, `phone`, `is_primary`.

### `brand_goals`, `brand_important_dates`

Metas e datas importantes (aniversário, campanhas sazonais).

### `brand_folders` + `brand_files`

Pastas e arquivos por marca (briefings, logos, material bruto). Arquivo:
`folder_id?`, `name`, `url`, `size_bytes`, `mime_type`, `uploaded_by`.

### `brand_credentials` (acessos guardados) **[DECIDIR — sensível]**

Senhas/acessos do cliente (como a Kiiru guardava). Se existir, criptografado em
repouso e com permissão própria para ver/gerenciar. **Recomendação:** adiar e
avaliar se vale o risco — talvez só guardar "onde está" o acesso, não a senha.

### `brand_members` (equipe responsável pela marca)

Quais membros do workspace cuidam de cada marca: `brand_id`, `user_id`.

### `brand_activity_log`

Histórico por marca: `event_type`, `title`, `description`, `actor_id`,
`entity_type`/`entity_id`, `metadata`.

---

## 3. Produção (o núcleo)

Aqui está a decisão central do comparativo: **unir o modelo da Kiiru (cards/tarefas
soltas num Kanban) com o da Pautta (packs → posts por ciclo)**. A Virtù trata tudo
como **conteúdo** num quadro, e um conteúdo pode, opcionalmente, pertencer a um
**pack** e a um **ciclo**.

### `cycles` (ciclos)

Períodos de trabalho: `workspace_id`, `name` (ex. "Outubro"), `start_date`,
`end_date`, `status` (ativo/oculto/arquivado). Opcional por workspace (quem não
usa, trabalha sem ciclo).

### `boards` (quadros)

`workspace_id`, `brand_id?`, `name`, `description`, `is_default`.
Um quadro tem **etapas** (colunas).

### `board_stages` (etapas/colunas)

`board_id`, `key`, `label`, `color`, `position`, `section?` (seção de colunas,
estilo Pautta), `is_done_stage` (marca "concluído"), `stage_owner_user_id?`
(dono por etapa, estilo Kiiru), `sla_hours?` (tempo-limite na etapa).

### `packs` (pacotes de conteúdo) — opcional

`workspace_id`, `brand_id`, `cycle_id?`, `name`, `status`, `cover_url`,
`cascade_status` (se mudar o status do pack desce para os posts).
No modo empresa ou para quem não usa pack, o conteúdo fica solto (sem `pack_id`).

### `contents` (o card — "publicação" na Kiiru, "post" na Pautta)

A tabela mais importante. `workspace_id`, `brand_id`, `board_id`, `stage_id`,
`pack_id?`, `cycle_id?`, `campaign_id?`:

- Identificação: `title`, `internal_code`, `content_type` (post, reels, story,
  carrossel, tarefa interna…), `channel` (instagram, tiktok, interno…),
  `priority`, `emoji`, `color`.
- Pessoas: `author_id`, `responsible_id`, `collaborators` (lista).
- Texto: `caption` (legenda), `script_text` (roteiro), `description`, `briefing`.
- Datas: `scheduled_date`, `started_at`, `concluded_at`, prazos.
- Mídia: `files` (lista de anexos), `thumbnail`, `reels_cover`,
  `references_links`.
- Estimativa: `estimated_minutes`, origem da estimativa.
- Fluxo/portal e aprovação: ver bloco abaixo (`content_approval`).
- Publicação: `publish_provider`, ids externos por rede, `status_detail`,
  `last_publish_error`, trava de publicação.
- Lixeira: `deleted_at`, `deleted_by`, status anterior (para restaurar).

### `content_assignees`

Vários responsáveis por conteúdo: `content_id`, `user_id`.

### `content_tasks` + `content_checklists`

Tarefas e checklists dentro do conteúdo (ou soltas): `content_id?`, `title`,
`responsible_id`, `due_date`, `done`, `position`.

### `tasks` (tarefas independentes — agenda da equipe, estilo Pautta)

Tarefas que não são um conteúdo: `workspace_id`, `brand_id?`, `title`,
`task_type_id?`, `responsible_id`, `due_date`, recorrência (a cada N dias,
úteis/corridos), `status`, `realloc_count` (quantas vezes trocou de responsável),
`is_extra_demand` (fora do escopo). Base da gamificação.

### `task_types` (catálogo de tipos de tarefa)

`workspace_id`, `name`, `sector?`, `points` (pontuação para o OnTrack),
`board_tag?`. Estilo Pautta.

### `comments`

Comentários em conteúdo/tarefa: `entity_type`, `entity_id`, `author_id`, `body`,
`attachments`, `mentions`, `reply_to_id`, `deleted_at`. `comment_reads` guarda
"visto por último" por usuário.

### `content_annotations` (ajustes com marcação)

Diferencial vindo da Pautta: o cliente aponta **onde** mudar.
`content_id`, `file_ref`, `type` (vídeo/imagem), `timecode_seconds?` (vídeo),
`x`/`y?` (ponto na imagem), `note`, `audio_url?` (resposta em áudio, estilo
Kiiru), `resolved_at`, `created_by` (agência ou cliente).

### `captacao_items` (captação) — opcional

Itens de gravação dentro do pack (Pautta): `pack_id`, `description`, `order`,
status, com `pull_to_content` (puxar para a criação).

### `drawer_items` (gaveta) — opcional

Posts guardados para usar depois, de qualquer cliente, que podem ir para um pack.

### `campaigns`

Agrupam conteúdos: `workspace_id`, `brand_id`, `name`, período, `status`,
`goals`, `responsible_id`, `logo_url`.

### `ideas` (ideias/ideas-lab)

Por marca: `brand_id`, `title`, imagens/links de referência, `type`, `tags`,
salvamento automático.

### `trash` (lixeira)

Em vez de uma tabela, é o conjunto de registros com `deleted_at` preenchido, de
vários tipos (conteúdos, packs, ciclos, conversas, documentos). Uma permissão
controla ver tudo e restaurar.

---

## 4. Calendário e prévia do feed

Não precisa de tabela nova: o **calendário** é uma leitura de `contents` por
`scheduled_date`; a **prévia do feed** ordena os conteúdos de imagem da marca.

- `calendar_filter_presets`: filtros salvos do calendário (`user_id`, `name`,
  `filters`).
- `feed_preview_settings`: capa do feed ajustável por marca (opcional).

---

## 5. Portal do cliente e aprovação

O portal mora "fora" do banco interno: o cliente entra por link e **tudo passa por
funções de servidor**. As tabelas abaixo guardam a configuração e o estado.

### `portal_settings` (por marca)

Config do portal, estilo Kiiru + white label da Pautta:
`brand_id`, acesso (`pin`, lista de `authorized_emails`, `public_token`,
`public_access` on/off), aparência (cor, logo, capa — herda do branding),
**quais áreas aparecem** (painel, aprovações, calendário, feed, arquivos, dados
da marca, briefings, tarefas, faturas), **quais indicadores** mostrar (aguardando
aprovação, aprovados no mês, agendados, publicados, dias sem postar), agrupar
aprovações por projeto, permitir o cliente abrir tarefas, dias para manter itens
aprovados visíveis, e colunas de destino quando o cliente aprova/reprova/pede
ajuste.

### `portal_access` (quem acessa)

`brand_id`, `email?`, `is_anonymous` (acesso por link), `first_access`,
`last_seen_at`, `access_token`. A agência vê **quem acessou, quem não abriu e
quem aprovou** (Pautta).

### `content_approval` (estado de aprovação — campos no `contents`)

Separado por **peça** (legenda, roteiro, descrição, referências), como a Kiiru
fazia, cada um com: visível ao cliente, enviado ao cliente em/por quem, aprovado
em/por quem, feedback do cliente, feedback lido, sugestão do cliente e decisão.
`require_approval_to_publish`. `portal_request_type` (envio ou "reajuste").

### `adjustment_requests` (pedidos de ajuste)

`content_id`, `requested_by` (cliente), `note`, `annotations` (ref. em
`content_annotations`), `responsible_user_id` (quem cuida do ajuste — Pautta),
`resolved_at`.

### `scripts_public` (roteiro público) — opcional

Link de roteiro editável pelo cliente (Pautta): cenas, narração, briefing de
fotos, entregáveis, observações de edição/captação, referências, `expires_at`.

---

## 6. Agendamento e publicação nas redes

### `social_connections`

Contas de rede conectadas: `brand_id`, `platform` (instagram/tiktok/facebook/
linkedin), `external_account_id`, `username`, tokens (**guardados com segurança,
nunca expostos**), `connected_at`, `status`.

### `scheduled_posts` / `publish_targets`

Agendamentos: `content_id`, `connection_id`, `channel`, `scheduled_at`,
`status` (agendado/publicando/publicado/erro), `external_post_id`,
`dispatch_group`, `retry_count`, `last_error`. Suporta agendar **e publicar pela
agência** (Pautta: agency-publish/auto-publish).

### `post_metrics`

Snapshots de métricas por post e por conta (para analytics/relatórios).

> **Obrigatório com Meta:** fluxo de **exclusão de dados** (`data_deletion`),
> exigido por quem integra Instagram/Facebook. Já previsto desde o início.

---

## 7. Controle de horas (modelo da Kiiru)

### `time_entries`

`content_id?`/`task_id?`, `worker_user_id`, `started_at`, `ended_at`,
`duration_seconds`, **cópia do título/código/etapa no momento** (snapshot),
`source` (cronômetro/manual), `review_status`, `close_reason`, `note`.

### `time_rollups`

Soma de segundos por conteúdo (cache de leitura).

### `timesheet_settings` (por workspace)

Liga/desliga horas, regras de fechamento automático ao mudar de etapa, SLA.

---

## 8. Financeiro (base Kiiru + recorrência da Pautta)

### `financial_accounts`

Contas (caixa, banco): `workspace_id`, `name`, `type`, `initial_balance`,
`is_default`.

### `financial_categories`

`name`, `type` (receita/despesa), `parent_id` (hierarquia), `color`, `icon`.
Despesas separáveis em variável, operacional, administrativa, comercial e
financeira (classificação da DRE — Pautta).

### `suppliers`

Fornecedores: `name`, `cnpj_cpf`, `whatsapp`, `email`, `notes`.

### `financial_entries` (lançamentos)

`type` (a receber/a pagar), `amount`, `brand_id?`, `category_id`, `supplier_id?`,
`entry_date`, `competence_date` (move a DRE), `settlement_date` (move o caixa),
`status`, recorrência (`recurrence_id`), parcelas (`installment_group_id`,
número/total), anexo, `contract_id?`, `service_id?`, exclusão lógica.

### `entry_settlements` (baixas) — diferencial Kiiru

Uma linha por pagamento (permite **pagamento parcial**): `entry_id`, `account_id`,
`amount`, `settlement_date`, **`juros`, `multa`, `desconto`**.

### `contracts` (contratos e recorrência — modelo Pautta)

Por cliente: `brand_id`, `monthly_amount`, `start_date`, `duration_months`,
`due_day`, cláusula de rescisão, `signed_contract_url`, `status`. Base de MRR,
churn e LTV (calculados por consulta, não tabela).

### `fixed_expenses` (despesas fixas)

Geram lançamentos previstos todo mês.

### `payroll` (folha — Pautta)

Por colaborador e mês: `user_id`, `month`, `salary`, `vr`, `vt`,
`ontrack_bonus`, dias úteis do mês (multiplicam VR/VT). Config anual com régua de
bônus por ranking.

### `client_charges` (cobrança ao cliente — Asaas, Kiiru)

`brand_id`, `amount`, `due_date`, `status`, `external_charge_id`, régua de
cobrança (lembretes). Integração oficial Asaas.

> **DRE e fluxo de caixa** são **relatórios** (consultas sobre as tabelas acima),
> não tabelas: DRE de 12 meses por competência, fluxo de caixa por data de
> pagamento com extrato.

---

## 9. Gamificação (OnTrack — Pautta, opcional por workspace)

### `ontrack_goals`

Metas de pontos por `user_id` + `cycle_id`.

### `ontrack_completions`

Conclusões de tarefa que valem pontos: `task_id`, `user_id`, `points`,
`proof_url` (comprovante), `quantity`, `approved_by`, `approved_at`.

### `badges` + `user_badges`

Emblemas de performance (campeão, recorde) e de legado (aniversário de casa,
cargo). Atribuição individual ou em massa.

### `hall_of_fame` / `client_ranks`

Ranking de emblemas (com modo slides) e ranks de clientes. São leituras + config.

### `tv_settings`

Painéis para exibir em TV no escritório (dashboard, OnTrack): acesso próprio,
zoom.

---

## 10. Onboarding de cliente (Pautta, opcional)

### `onboarding_pipelines` + `onboarding_cards`

Pipeline dos primeiros dias: listas e cards. Card: `brand_id`, `title`, `status`,
`checklist` (criar grupo WhatsApp, pasta no Drive, kick-off, cadastro/cobrança
Asaas), comentários, histórico, tarefas.

---

## 11. Acompanhamento / qualidade (Pautta, opcional)

### `qa_checks`

Conferência diária do que foi postado: `content_id`, `checked_by`, `checked_at`,
`status` (conferido/erro), `error_type` (legenda errada, data errada, baixa
qualidade), `note`. Indicadores do dia/mês e dias com conferência pendente.

---

## 12. Reuniões e atas (Pautta)

### `meetings`

`brand_id`, `title`, `scheduled_at`, `google_event_id` (Google Agenda),
`guests`, `availability` (horários livres).

### `meeting_minutes` (atas) + `minute_signatures`

Páginas e seções de ata; **assinatura jurídica**: `formalize`, `sign`,
`signatures` (quem assinou, quando).

---

## 13. Comunicação interna (unir Kiiru + Pautta)

### `chat_conversations`

`workspace_id`, `kind` (direta/grupo/canal), `name`, `brand_id?`, participantes,
`last_message_*`, `announcements_only`, `archived_at`.

### `chat_messages`

`conversation_id`, `author_id`, `body`, `attachments`, `content_ids` (cartões de
conteúdo na conversa — Kiiru), `mentions`, `reply_to_id`, `pinned` (fixar —
Pautta), `urgent`, `deleted_at`, busca full-text. **Tempo real** por Realtime.

### `chat_reactions`, `chat_reads`

Reações e confirmação de leitura. Exportar conversa em PDF (Pautta).

### `reminders`

Lembretes: `user_id`, `title`, `due_at`, recorrência (dias úteis), adiar, repetir,
encerrar.

### `notifications` + `notification_prefs`

Notificação no app/e-mail/WhatsApp: `user_id`, `type`, `title`, `message`, `link`,
`read`, `emailed_at`, `whatsapped_at`. Preferência por pessoa e por canal.

---

## 14. Base de conhecimento (Academy — Pautta, opcional)

### `academy_sections` + `academy_pages`

Processos e treinamentos da equipe: seções e páginas, **página protegida por
senha** (com dica; admin abre sem senha), lixeira, exportar PDF.

---

## 15. Automações e IA

### `automation_rules`

Regras por evento (Kiiru): `workspace_id`, `board_id?`, `trigger_type`,
`conditions`, `actions` (mover card, atribuir dono, avisar), `is_active`.

### `pauta_flows` (fluxos de pauta — Pautta)

Modelos que disparam cascata de tarefas encadeadas: passos com responsável fixo /
herdado / dono da pauta, prazo em dias úteis ou corridos.

### `ai_agents`

Agentes de IA com avatar que participam do chat via API: `name`, `avatar_url`,
`scope`, `api_key_ref`. + buscador de pautas com IA, geração de legendas.

### `api_keys` + `webhooks`

Chaves de API com **escopos** (ler clientes/tarefas/workspace; ler/escrever chat;
comentar em posts) e validade. Webhooks com eventos (chat, comentários,
movimentação de packs/posts) e histórico de entregas.

---

## 16. Administração da plataforma (se vender a terceiros) **[DECIDIR]**

### `platform_admins`, `platform_announcements`, `support_tickets`

Painel do dono do SaaS: workspaces, planos, **recursos liberados e limite de
usuários por workspace** (`features`/`user_limit` — é assim que o plano é
controlado), avisos, chamados.

### `platform_impersonation_log` — sensível

Se existir "entrar como workspace" (ghost, para suporte), **tem que ficar em
auditoria**: quem entrou, em qual workspace, quando, por quê.

---

## 17. Auditoria

### `audit_logs`

Transversal: `workspace_id`, `user_id`, `action`, `entity_type`, `entity_id`,
`entity_name`, `details`, `ip_address`, `created_at`. Registra o que importa para
segurança e suporte.

---

## Mapa rápido (quais tabelas por módulo)

| Módulo           | Tabelas principais                                                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| Contas/workspace | `users`, `workspaces`, `workspace_members`, `workspace_invites`                                     |
| Clientes/marcas  | `brands`, `brand_contacts`, `brand_files`, `brand_members`                                          |
| Produção         | `boards`, `board_stages`, `cycles`, `packs`, `contents`, `tasks`, `comments`, `content_annotations` |
| Portal/aprovação | `portal_settings`, `portal_access`, `adjustment_requests`, `content_approval`(campos)               |
| Publicação       | `social_connections`, `scheduled_posts`, `post_metrics`                                             |
| Horas            | `time_entries`, `time_rollups`                                                                      |
| Financeiro       | `financial_entries`, `entry_settlements`, `contracts`, `payroll`, `client_charges`                  |
| Gamificação      | `ontrack_goals`, `ontrack_completions`, `badges`                                                    |
| Onboarding       | `onboarding_pipelines`, `onboarding_cards`                                                          |
| Qualidade        | `qa_checks`                                                                                         |
| Reuniões         | `meetings`, `meeting_minutes`                                                                       |
| Comunicação      | `chat_*`, `reminders`, `notifications`                                                              |
| Academy          | `academy_sections`, `academy_pages`                                                                 |
| Automação/IA     | `automation_rules`, `pauta_flows`, `ai_agents`, `api_keys`, `webhooks`                              |
| Plataforma       | `platform_*`, `support_tickets`, `audit_logs`                                                       |

## Decisões em aberto **[DECIDIR]**

- Guardar ou não **senhas do cliente** (`brand_credentials`) — risco alto.
- "Entrar como workspace" (ghost) existe no MVP ou só depois?
- Pack/ciclo são obrigatórios ou 100% opcionais por workspace? (Recomendação:
  opcionais — quem é pequeno trabalha só com cards.)
- Nomes finais das tabelas em inglês ou português.
