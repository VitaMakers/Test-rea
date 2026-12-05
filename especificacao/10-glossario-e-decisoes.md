# Glossário e decisões em aberto

Duas coisas num lugar só: o **glossário** (para todos falarem a mesma língua) e a
**lista completa das decisões em aberto** espalhadas pela especificação, reunida
aqui para você bater o martelo antes de começar a construir.

---

## Glossário

| Termo                          | O que é na Virtù                                                                                                |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| **Workspace**                  | O espaço de trabalho de uma agência ou empresa. Tudo vive dentro de um workspace.                               |
| **Modo agência**               | Workspace que atende vários clientes externos, cada um com portal.                                              |
| **Modo empresa**               | Workspace de uma equipe interna, com uma marca própria e sem cliente externo.                                   |
| **Marca / cliente**            | Uma marca atendida. No modo agência, é um cliente; no modo empresa, é a própria empresa.                        |
| **Conteúdo**                   | O card do quadro: post, reels, story, carrossel ou tarefa interna. (É "publicação" na Kiiru, "post" na Pautta.) |
| **Quadro / etapa**             | O Kanban de produção e suas colunas configuráveis.                                                              |
| **Pack**                       | Pacote de conteúdos de um cliente num período. Opcional.                                                        |
| **Ciclo**                      | Período de trabalho nomeado (ex.: "Outubro"). Opcional.                                                         |
| **Gaveta**                     | Conteúdos guardados para usar depois.                                                                           |
| **Captação**                   | Itens de gravação dentro de um pack.                                                                            |
| **Fluxo de pauta**             | Modelo que dispara uma cascata de tarefas encadeadas entre pessoas.                                             |
| **Automação por evento**       | Regra "quando X, faça Y" num quadro.                                                                            |
| **Portal do cliente**          | Área externa onde o cliente aprova conteúdo, por link + PIN.                                                    |
| **Ajuste com marcação**        | Pedido de mudança apontando o segundo do vídeo ou o ponto da imagem.                                            |
| **OnTrack**                    | Módulo de gamificação (metas de pontos por pessoa e ciclo).                                                     |
| **Emblema**                    | Conquista de performance ou de legado atribuída a um colaborador.                                               |
| **Hall da Fama**               | Ranking de quem mais ganhou emblemas.                                                                           |
| **Onboarding de cliente**      | Pipeline dos primeiros dias de um cliente novo.                                                                 |
| **Acompanhamento / qualidade** | Conferência diária do que foi publicado.                                                                        |
| **Academy**                    | Base de conhecimento interna da equipe.                                                                         |
| **White label**                | O portal e o app saem com a marca da agência, não com a da Virtù.                                               |
| **`features`**                 | O conjunto de módulos ligados num workspace. Organiza os planos.                                                |
| **RLS**                        | Row Level Security: trava no banco que faz cada workspace ver só o seu.                                         |
| **Edge Function**              | Função de servidor (Supabase) para o que o cliente não pode tocar.                                              |
| **Ghost / impersonação**       | O dono da plataforma "entra como" um workspace para dar suporte.                                                |
| **DRE / fluxo de caixa**       | Relatórios financeiros: resultado por competência / dinheiro por data de pagamento.                             |
| **MRR / churn / LTV**          | Receita recorrente mensal / taxa de cancelamento / valor do cliente no tempo.                                   |
| **DPA**                        | Contrato de tratamento de dados entre a Virtù e a agência (LGPD).                                               |

---

## Decisões em aberto (consolidado)

Marque, risque ou comente. Agrupadas por tema.

### Marca e produto

- [ ] **Cores e logo** da Virtù (nome já definido: Virtù).
- [ ] Idioma dos nomes no código/banco: **inglês ou português**.
- [ ] Nome do **repositório** novo de código.

### Escopo do MVP

- [ ] Pack e ciclo são **100% opcionais** por workspace? (Recomendação: sim.)
- [ ] "Entrar como workspace" (ghost) entra no MVP ou só depois?
- [ ] Guardar **senhas do cliente** (`brand_credentials`)? (Recomendação: adiar /
      guardar só a referência, não a senha.)

### Planos e comercial

- [ ] **Preços** finais de cada plano.
- [ ] **Limites** por plano (clientes, membros, GB).
- [ ] **Trial**: quantos dias, com ou sem cartão.
- [ ] Modo **empresa** é plano próprio ou opção dentro dos planos?
- [ ] Quais módulos são **add-on** vs. inclusos.
- [ ] **Vender a terceiros** desde o início ou rodar interno (Vita Content) primeiro?

### Técnico

- [ ] Tudo em **Edge Functions** ou abrir um **servidor próprio** quando um caso
      exigir (ex.: socket pesado)?
- [ ] Onde fica o **vídeo pesado** (bucket de objetos: R2, S3 ou Storage do
      Supabase).
- [ ] Política de **backup** e recuperação.

### LGPD / jurídico

- [ ] Prazos de **retenção** (lixeira, logs, mídia).
- [ ] Banner de **cookies** no site.
- [ ] Documentos: **Política de Privacidade, Termos, DPA** (apoio jurídico).

---

## O que já está decidido (não precisa rediscutir)

- Nome do produto: **Virtù**.
- Dois públicos num só produto: **agência** e **empresa**, via modo do workspace.
- Produto **modular**: `features` ligam/desligam por workspace e organizam planos.
- Stack: **Supabase** (banco + auth + storage + realtime + funções) + **Next.js**,
  com **RLS** isolando cada workspace.
- O **cliente nunca toca o banco direto**: portal só por funções de servidor.
- Integrações só por **APIs oficiais** (Meta, TikTok, Asaas, WhatsApp, Google).
- **White label** desde cedo.
- Novo projeto Supabase, separado do link-in-bio, criado **depois** da spec.
- Produto **original**: nada de código, marca ou imagem da Kiiru ou da Pautta.

---

## Como ler esta especificação

1. [README](README.md) — visão, públicos, princípios.
2. [Módulos e MVP](01-modulos-e-mvp.md) — o que tem e em que ordem.
3. [Modelo de dados](02-modelo-de-dados.md) — o banco.
4. [Permissões](03-permissoes.md) — quem pode o quê.
5. [Automações e fluxos](04-automacoes-e-fluxos.md) — como as coisas se movem.
6. [Roteiro técnico](05-roadmap-tecnico.md) — stack e ordem de construção.
7. [Telas e navegação](06-telas-e-navegacao.md) — o mapa das telas.
8. [Jornadas](07-jornadas.md) — como cada um usa.
9. [Planos e preços](08-planos-e-precos.md) — comercial.
10. [LGPD e privacidade](09-lgpd-e-privacidade.md) — conformidade.
11. Este arquivo — glossário e decisões.
