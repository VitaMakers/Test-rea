# Análise de telas do Pautta (referência de função)

Documento de trabalho: a cada tela que o dono manda, registramos o que é, em
qual módulo da Virtù entra, os campos/ações visíveis, o status (já temos /
falta / validar) e as decisões que ela levanta.

> **Uso como referência de função e fluxo apenas.** O Virtù é produto próprio,
> com design e código originais. Nada de arte, marca ou código copiado.

Legenda de status: ✅ já temos · 🔨 falta construir · ❓ precisa validar.

---

## Tela 01 — Aprovação do cliente + pedido de ajuste

**Imagens:** card institucional ("o cliente aprova e os posts são agendados; se
pedir ajuste, vira demanda automática") + print da tela real de revisão.

### O que é

A tela onde o **cliente revisa um conteúdo** (vídeo/post) e decide: **Aprovar**
ou **Ajustar**. O pedido de ajuste é tipado e pode ter anexo; existe um **chat
por conteúdo**. Regra de negócio central: **ajuste pedido → vira demanda
automática para o colaborador responsável**; **aprovado → posts são agendados**.

### Módulo(s) da Virtù

- **Aprovação** (interna) e **Portais do cliente** (externa) — a tela de detalhe.
- Toca em **Automações** (ajuste → demanda) e **Publicação** (aprovado → agenda).

### Campos e ações visíveis

- Preview do conteúdo à esquerda (vídeo/arte + legenda).
- Botões: **Aprovar**, **Ajustar**, baixar, comentar, fechar, rótulo **[2026]**
  (provável ciclo/período).
- Painel direito com abas **AJUSTES** e **CHAT**.
- "Novo ajuste" → campo **Tipo** com opções:
  **Conteúdo · Data e horário · Design · Edição de vídeo · Legenda**.
- **Anexar arquivo** ao ajuste.
- Botão **Solicitar ajuste**.
- Histórico de ajustes (lista, com "Voltar").

### Status

- ✅ Aprovar / pedir ajuste (hoje só move de etapa).
- 🔨 Abrir o conteúdo em **detalhe** (preview + painel).
- 🔨 Ajuste **tipado** (Conteúdo/Data/Design/Edição/Legenda) + anexo.
- 🔨 **Chat por conteúdo** (separado do chat geral da equipe).
- 🔨 Automação **ajuste → demanda** para o responsável (move p/ Revisão + atribui).
- 🔨 Histórico de ajustes por conteúdo.

### Decisões a validar

1. **Tipos de ajuste**: adotamos exatamente esses 5 (Conteúdo, Data e horário,
   Design, Edição de vídeo, Legenda)? Fixos ou configuráveis por workspace?
2. **"Aprovado → agenda automático"**: isso depende de publicação nas redes
   (fase 4). No MVP, "aprovado" muda o status/entra como "a agendar" — sem
   postar sozinho. Confirmar que no começo é assim.
3. **Ajuste → demanda automática**: podemos construir cedo (fase 1/2). Ao pedir
   ajuste, cria/atribui a demanda ao responsável do conteúdo. Quem é o
   "responsável"? (quem produziu? um campo de responsável no conteúdo?)
4. **Chat por conteúdo**: cliente participa do chat ou só a equipe? O cliente vê
   histórico de ajustes anteriores?

---

## Tela 02 — Visão de cronograma semanal (gestão de demandas)

**Imagem:** foto do Pautta de outra empresa ("GRUPO ≠ DON"). Menu lateral
ilegível na foto — **não registrado** para não chutar. Frase-chave do dono:
"fazemos toda a gestão de tarefas atribuindo cada demanda aos seus respectivos
[responsáveis]".

### O que é

Uma **visão de cronograma por semana**, com **colunas = dias** e, em cada dia,
uma pilha de **demandas** (tarefas/conteúdos), cada uma com responsável e
status. É uma terceira forma de ver a produção, além do Kanban e do calendário
mensal: o "o que cada pessoa faz em cada dia da semana".

### O que dá pra ver com segurança

- Workspace com **vários quadros/planos** no topo (abas: Pauta, Planilhas Ágil,
  Don Educação, Planilhas Edu).
- **Ciclos nomeados por mês** ("Ciclo 11 / Novembro") e **semanas** (Semana 3,
  Semana 4); cabeçalho de período (25/11).
- **Colunas por dia** (Segunda 16, Terça 17, Quinta 18, Quinta 19…) com várias
  demandas listadas em cada dia.
- Cada demanda tem **marcador colorido / avatar** (responsável) e pílulas de
  status.
- **Busca global** ("buscar em tudo").

### Módulo(s) da Virtù

- **Produção** (nova **visão semana/cronograma**, além de Kanban e lista).
- **Tarefas** (demanda = tarefa com responsável e dia).
- Usa **Ciclos nomeados** (já na lista mestre, seção 3) e **responsável**.

### Status

- ✅ Kanban e calendário mensal.
- 🔨 **Visão semana/cronograma** (colunas por dia, demandas empilhadas).
- 🔨 **Responsável** por conteúdo/demanda (campo que ainda não existe).
- 🔨 **Ciclos** nomeados (Outubro/Novembro…) para agrupar o período.
- ❓ **Vários quadros/planos por workspace** (ex.: "Pauta" vs "Planilhas"),
  em vez de um único quadro.

### Decisões a validar

1. Queremos a **visão semana** (dia a dia) além do Kanban e do calendário?
2. Adotamos **ciclos mensais** como no Pautta (trabalho organizado por "Ciclo
   11 / Novembro")?
3. Um workspace tem **um quadro só** ou **vários quadros/planos** (como as abas
   do topo)?

---

## Tela 03 — Menu lateral completo do Pautta (GRUPO DON)

**Imagem:** print do menu (celular), legível. URL: `workspace.pautta.app`.

### Menu real (de cima para baixo)

1. Início
2. Onboarding
3. Pauta
4. Criação
5. Chat
6. Monitoramento
7. Geral
8. Dashboard
9. On Track
10. Emblemas
11. Hall da Fama
12. Time
13. Clientes
14. Ciclos
15. Tarefas
16. Academy
17. Administrativo

### Comparação com os módulos da Virtù

| Pautta         | Virtù (nosso)                         | Situação                            |
| -------------- | ------------------------------------- | ----------------------------------- |
| Início         | Início                                | ✅ temos                            |
| Onboarding     | (Pessoas/processos → Onboarding)      | 🔨 roadmap; vale virar item próprio |
| Pauta          | Produção / Banco de pautas            | ✅/🔨 (o "quadro" deles)            |
| Criação        | Estúdio de arte / Criação             | 🔨 roadmap (fase 4+)                |
| Chat           | Chat                                  | ✅ temos (desenhado)                |
| Monitoramento  | Acompanhamento/qualidade do publicado | 🔨 roadmap                          |
| Geral          | (visão geral/consolidada)             | ❓ entender o que é                 |
| Dashboard      | Relatórios/Dashboard                  | ✅ temos                            |
| On Track       | Gamificação (OnTrack)                 | ✅ previsto                         |
| Emblemas       | Gamificação → emblemas                | ✅ previsto (eles separam no menu)  |
| Hall da Fama   | Gamificação → ranking                 | ✅ previsto (eles separam no menu)  |
| Time           | Equipe                                | ✅ temos (desenhado)                |
| Clientes       | Marcas / Clientes                     | ✅ temos                            |
| Ciclos         | Ciclos nomeados                       | 🔨 confirma o conceito              |
| Tarefas        | Tarefas                               | ✅ temos (desenhado)                |
| Academy        | Academy (base de conhecimento)        | 🔨 roadmap                          |
| Administrativo | Financeiro / Config / Admin           | ❓ entender escopo                  |

### Observações

- **Não há "Calendário", "Aprovação/Portal" nem "Financeiro" como itens**
  próprios no menu deles → provavelmente ficam **dentro de Pauta/Criação**
  (aprovação) e dentro de **Administrativo** (financeiro). A validar.
- Eles **quebram a gamificação em 3 itens** (On Track, Emblemas, Hall da Fama);
  nós agrupamos em "Gamificação". Decisão de organização.
- **Ciclos** é item de primeira classe → reforça adotar ciclos mensais.

### Decisões a validar

1. "**Geral**" e "**Administrativo**" — descobrir o que são (ver próximas telas).
2. Mantemos gamificação **agrupada** (1 módulo) ou **separada** (3 itens)?
3. "**Criação**" é o estúdio de arte (fazer post/carrossel dentro do sistema)?

### Respostas do dono (parcial)

- **Administrativo** = **tem financeiro, mas não só isso** (há outros itens
  dentro; detalhar quando vier a tela). → provável casa de Financeiro +
  Configurações/Admin do workspace.
- **Geral** = o dono vai verificar o que é. (pendente)

---

## Tela 04 — Início do colaborador (home pessoal por papel)

**Imagens:** 4 prints da home do Pautta, usuário "William Castro — Gestor de
Tráfego". Frases do dono: "as mensagens dos grupos", "e e concluir o nosso".

> **Regra do dono:** a tela de Início do **colaborador** precisa ser **diferente
> da do gestor**. O colaborador vê **as tarefas dele**, notificações (quando
> atribuem algo a ele ou o marcam), total de tarefas, concluídas e pendências.

### O que é

A home **pessoal** de quem entra: um painel do próprio trabalho (minhas tarefas +
minhas notificações), no contexto do **ciclo atual** (ex.: "Ciclo 10 - Outubro").
Não é a visão gerencial do workspace — é "o meu dia".

### O que dá pra ver

- **Cabeçalho de perfil:** foto, nome, **cargo** (Gestor de Tráfego) e um
  **medidor de conclusão** (ex.: 67,6%).
- **Abas:** **Minhas tarefas** | **Notificações** (com contador, ex.: 35).
- **Cartões de números:** Total de Tarefas (435), Concluídas (294),
  Pendentes (141), 0 (Rebaixadas?), e um 5º (Futuras?).
- **Filtros de tarefa:** Para hoje · Atrasadas (1) · Futuras · Todas · Concluídas.
- **Lista de tarefas:** checkbox + nome da tarefa + **cliente** + **data**
  (ex.: "Relatório semanal — Palomares Seguros — 19/10/2026").
- **Notificações** em abas **Minhas | Geral | Lidas**, com tipos:
  - "Nova mensagem na conversa" (mensagens de grupo) — com origem e "há 10 min"
  - "Você foi atribuído a um pack"
  - "Você foi mencionado" (@nome)
  - origem + tempo relativo em cada uma.

### Módulo(s) da Virtù

- **Início** (precisa virar **sensível ao papel**).
- **Tarefas** (minhas tarefas, filtros hoje/atrasadas/futuras/concluídas).
- **Notificações** (atribuição, menção, mensagem de grupo).
- Usa **Papéis**, **Ciclos**, **Responsável (assignee)** e **Packs**.

### Status

- ⚠️ Nosso Início hoje é a **visão gerencial** (números do workspace) — serve pro
  gestor, **não** pro colaborador.
- 🔨 **Home pessoal "Minhas tarefas"** (o que o colaborador vê ao entrar).
- 🔨 **Notificações** (atribuído/mencionado/mensagem) com abas Minhas/Geral/Lidas.
- 🔨 **Responsável (assignee)** nas tarefas/conteúdos — pré-requisito de tudo isso.
- 🔨 **Filtros** por hoje/atrasadas/futuras/concluídas.
- 🔨 **Medidor de conclusão** por pessoa no ciclo.
- 🔨 **Packs** (pacote de conteúdos atribuível).

### Decisões a validar

1. **Home por papel:** proponho — todo mundo entra na **home pessoal**
   ("Minhas tarefas"); **gestor/dono** ganha um **botão/visão "Equipe"**
   (o painel gerencial atual). Fecha assim?
2. **Papéis mínimos** para começar: Dono, Gestor, Colaborador — ok? (o cargo
   "Gestor de Tráfego" é um **cargo/título**, diferente do **papel de permissão**;
   confirmar que são duas coisas: papel = permissão, cargo = rótulo.)
3. **Notificações**: no MVP começamos com as **no app** (atribuição + menção).
   E-mail/WhatsApp ficam pra depois. Ok?
4. **Pack** = "pacote de X conteúdos de um cliente num período" (nossa lista já
   prevê). Confirmar que é isso no seu uso.

### Decisões fechadas (Tela 04) ✅

1. **Home por papel:** todos entram na home pessoal "Minhas tarefas"; gestor/dono
   tem botão "Visão da equipe" (painel gerencial atual). **Confirmado.**
2. **Papéis:** Dono · Gestor · Colaborador. **Cargo** (ex.: "Gestor de Tráfego")
   é rótulo, separado do **papel de permissão**. **Confirmado.**
3. **Notificações:** **apenas no sistema (in-app)** no início. E-mail/WhatsApp
   ficam para depois. **Confirmado.**
4. **Packs:** **fora por enquanto.** As tarefas/conteúdos são atribuídos
   diretamente ao responsável, sem a camada de "pack" neste momento.

---

## Tela 05 — Pauta (matriz de checklist) + Dashboard que se preenche sozinho

**Imagens:** (1) planilha "PAUTA" cliente × etapa com checkboxes; (2) Dashboard
derivado com medidores por etapa e "CHECKS POR SETOR"; (3) card institucional do
Dashboard do Pautta ("reúne todos os indicadores da agência... percentual de
entregas concluídas"). Pergunta do dono: "tem algo que vai preenchendo
automaticamente conforme as coisas fluem... é tipo um dashboard."

### O que é (identificado)

O **Dashboard gerencial** alimentado por uma **matriz de produção cliente ×
etapa**. A "Pauta" é uma grade onde **cada linha é um cliente** e **cada coluna
é uma etapa**; a equipe **marca o check** de cada etapa concluída. O Dashboard
agrega esses checks em tempo real: **% geral**, **% por etapa** e contadores.

### Etapas/"setores" vistos (10)

Captação · Edição Fotos · Edição Vídeos · Planejamento · Design · Revisão · PDF ·
Entrega · Alterações · Agendamento (+ coluna "Último post").

### Indicadores do Dashboard

- **Pauta** (medidor geral, ex.: 0,0% / 81,4%).
- **Magic Number** = uma **data** (24/04, 24/07) — provável prazo/fechamento do
  ciclo. **[validar o significado]**
- **Total**, **Feitos**, **Pendentes** (ex.: 250 / 0 / 250; 3793 / 3278 / 515).
- **Clientes 100%** (quantos clientes estão totalmente concluídos).
- **Total de clientes no mês** (ex.: 25).
- **% por etapa** (um medidor para cada uma das 10 etapas).
- **Checks por setor**: por etapa, quantos **checks** (feitos) e **pendentes**.
- Tudo no contexto do **Ciclo** (Ciclo 07 - Julho).

### Diferença-chave para o que construímos

- Nosso Kanban hoje tem **uma etapa única por conteúdo** (Ideia→...→Publicado),
  **linear**. O Pautta trata produção como **checklist de várias etapas
  paralelas por cliente/conteúdo** (pode ter Captação feita e Design pendente ao
  mesmo tempo). É isso que permite o "% por etapa" e o Dashboard automático.
- Ou seja: além do status/etapa atual, cada conteúdo (ou cliente/mês) tem um
  **conjunto de etapas marcáveis** independentes.

### Módulo(s) da Virtù

- **Relatórios/Dashboard** (gerencial, % geral e por etapa) — já previsto.
- **Produção** (modelo de **etapas-checklist** por conteúdo, além do Kanban).
- Usa **Ciclos** e **Clientes/Marcas**.

### Status

- 🔨 **Etapas-checklist** por conteúdo (Captação, Edição, Design, Revisão, PDF,
  Entrega, Alterações, Agendamento…) — além da etapa única atual.
- 🔨 **Dashboard automático**: % geral, % por etapa, Total/Feitos/Pendentes,
  Clientes 100%, checks por setor — calculado dos checks.
- 🔨 **Visão matriz** (cliente × etapa) como alternativa ao Kanban.

### Decisões a validar

1. **Modelo de produção:** adotamos as **etapas-checklist** (várias etapas
   marcáveis por conteúdo) para alimentar o Dashboard? (recomendo sim — é o que
   faz o número subir sozinho)
2. **Etapas padrão:** usamos essas 10 do Pautta como base (configuráveis por
   workspace)? Alguma você tira/acrescenta?
3. **Unidade da matriz:** o check é por **conteúdo** (cada post) ou por
   **cliente/mês** (como na planilha deles, 1 linha por cliente)? — isso muda
   bastante o modelo.
4. **"Magic Number"**: é o **prazo do ciclo**? Confirmar o significado.

### Decisões (Tela 05)

- ✅ **Etapas-checklist**: adotado (várias etapas marcáveis por item).
- ✅ **10 etapas padrão** do Pautta como base, **configuráveis por workspace**.
- ✅ **Magic Number = prazo do ciclo** (data de fechamento).
- ⏳ **PENDENTE (decisão grande):** unidade da matriz — check por **conteúdo**
  (cada post) ou por **cliente/mês** (1 linha por cliente). Ainda a definir.

---

## Direção prática (decidido pelo dono: construir já, ajustar depois)

Padrões adotados agora para destravar a construção (todos ajustáveis):

- **Matriz de produção:** check **por conteúdo** (cada post tem suas etapas).
- **Portal/aprovação:** mantém como está por ora; ajustamos com calma. Referência
  do Kiiru: aprovação por **link com token sem login** (baixa fricção) + **portal
  com login**. Publicação nas redes fica para fase 4 (exige Meta/TikTok + ok do dono).
- **Aprovado →** marca como "a agendar" (não publica sozinho ainda).

### Ordem de construção (fase 1 real)

1. **Responsável (assignee)** em conteúdos/tarefas — base de tudo.
2. **Início por papel:** "Minhas tarefas" para todos + "Visão da equipe" p/ gestor.
3. **Tarefas** com filtros (hoje / atrasadas / futuras / concluídas).
4. **Etapas-checklist** por conteúdo + **Dashboard automático** (%, feitos/pendentes).
5. **Detalhe do conteúdo** (responsável, prazo, legenda, área, anexos, comentários).
6. **Notificações in-app** (atribuição + menção).

---

## Tela 06 — Clientes + integrações por cliente (referência Kiiru)

**Imagens:** lista de clientes do Kiiru (cards com logo, segmento, tarefas no mês,
projetos ativos, atrasadas) + detalhe do cliente com **INTEGRAÇÕES** (Instagram,
TikTok, Facebook, YouTube, LinkedIn, Threads, X — "conectada/não conectado") e
ações rápidas (Produção, Calendário, Faturamento, Grupos WhatsApp).

> **Pedido do dono:** cada cliente que entra deve ter as **conexões das redes
> sociais dele**, seu **portal individual** e seu **feed individual**, como no Kiiru.

### Como é no Kiiru (do mapa)

- Marca/cliente com contatos, metas, datas, pastas, acessos, responsáveis.
- Publicação: Instagram + TikTok diretos + parceiros (Post for Me, Zernio, Bundle).
- Portal `/portal/:slug`: painel, aprovações, calendário, feed, briefings,
  arquivos, faturas, marca. Prévia do feed `/preview/feed/:slug`.

### O que dá pra construir AGORA (sem API externa)

- **Detalhe do cliente** (marca): header, segmento, contatos, responsáveis.
- **Registro de redes sociais por cliente**: lista das 7 redes com @/URL e
  **status** (conectada/não) — como **cadastro/referência** (guardamos o @, não
  a senha).
- **Portal individual** por cliente: link + PIN, mostrando aprovações/feed/arquivos.
- **Feed individual**: grade estilo Instagram dos conteúdos planejados do cliente.
- **Ações rápidas** por cliente: Produção e Calendário filtrados por ele.

### O que é FASE 4 (depende de API externa + autorização)

- **Conexão real via OAuth** (Meta p/ Instagram+Facebook, TikTok, etc.) — exige
  registrar app, aprovação da plataforma e **autorização explícita do dono**.
- **Publicar/agendar de verdade** nas redes.
- **Grupos WhatsApp** (API oficial) e **Faturamento/Asaas**.
- Regra de segurança: **nunca** conectar/postar numa conta real sem a API
  oficial configurada e autorização explícita.

### Decisão a validar

- No MVP, **"conectar" = cadastro/referência** (guardamos @ e status), e a
  **conexão real + publicação** fica para a fase 4. Confirmar que começamos assim.

### ✅ Construído (subido no sistema)

- Página do cliente `/app/[ws]/marcas/[brand]`: números, atalhos, Integrações,
  Portal e Feed. Cards da lista de marcas agora abrem o detalhe.
- Registro de redes por cliente (9 redes + GA4 e Search Console) — cadastro de
  referência (@ + link). Tabela `brand_social_accounts` (migration 0004).
- Portal individual: link + PIN, página pública `/portal/[token]` só leitura via
  RPC `portal_view`. Tabela `client_portals` + RPCs (migration 0005).
- Feed individual em grade.
- `docs/INTEGRACOES.md` no repo virtu: guia da fase 4 (OAuth/publicação real).
- Pendente p/ ativar no banco: rodar SQL 0004+0005 no Supabase.
- Fase 4 (com o dono): criar apps Meta/TikTok/YouTube/LinkedIn/Google Meu Negócio,
  entregar ID+Secret; eu ligo os botões "Conectar" e testamos publicação com
  autorização explícita.
