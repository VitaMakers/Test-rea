# Permissões e papéis

Quem pode o quê na Virtù. O modelo une o que vimos nos dois sistemas: um
**catálogo fixo de permissões** com **funções** (Kiiru) + **exceções individuais**
por pessoa (Pautta). E separa com clareza três mundos: a **equipe interna**, o
**cliente no portal** e o **dono da plataforma**.

> Regra de ouro: **negar por padrão**. Ninguém vê nada sem permissão explícita.
> Tudo é checado no banco (RLS), não só na tela.

## Como funciona

Três camadas que se somam:

1. **Papel base** (`base_role`) — o alicerce, por workspace:
   - **Dono** — acesso total ao workspace, inclusive faturamento e exclusão.
   - **Gestor** — opera quase tudo; não mexe em faturamento/exclusão do workspace.
   - **Membro** — trabalha na produção conforme as permissões que receber.
2. **Função personalizada** (`custom_role`) — opcional, por workspace. Um conjunto
   nomeado de permissões (ex. "Editor de vídeo", "Social media", "Financeiro").
   Cada membro pode ter uma.
3. **Exceções individuais** — ligam/desligam uma permissão específica para uma
   pessoa, sem criar função nova (Pautta). Resolvem o caso "esse aqui também pode
   ver o financeiro".

**Resolução:** permissão efetiva = papel base **+** função **+** exceções
individuais. Exceção individual vence a função; função vence o papel base — exceto
o Dono, que tem tudo.

## Escopo "próprio" vs "da equipe"

Várias permissões têm duas versões, como na Kiiru — importa muito para agências:

- **Só os próprios** — vê/edita apenas o que é dele (conteúdos, tarefas, horas).
- **De toda a equipe** — vê/edita o de todos.

Isso permite um membro júnior ver só a própria fila, e um gestor ver tudo.

## Escopo por marca

Além disso, o acesso pode ser **limitado às marcas que a pessoa atende**
(`brand_members`). Um social media pode ser restrito aos clientes dele; um gestor
vê todos. É uma trava a mais, somada às permissões.

---

## Catálogo de permissões

Organizado por área. Nome técnico entre parênteses.

### Menus visíveis (o que aparece no menu lateral)

Painel inicial, dashboard gerencial, mensagens, quadro de produção, calendário,
clientes, campanhas, analytics, relatórios, automações, integrações, financeiro,
gamificação, academy, configurações.

### Produção (conteúdos)

- Criar conteúdo (`content.create`)
- Ver todos / ver só os próprios (`content.view_all` / `content.view_own`)
- Editar os próprios / editar qualquer um (`content.edit_own` / `content.edit_any`)
- Excluir os próprios / excluir qualquer um (`content.delete_own` / `content.delete_any`)
- Atribuir responsável (`content.assign`)
- Mover entre etapas (`content.move_stage`)
- Gerenciar packs e ciclos (`pack.manage`, `cycle.manage`)

### Tarefas

- Criar (`task.create`), ver todas / só as próprias, editar/excluir próprias ou
  quaisquer, atribuir responsável.
- Gerenciar catálogo de tipos de tarefa e pontuação (`task_type.manage`).

### Clientes / marcas

- Criar cliente (`brand.create`)
- Ver a equipe do cliente / gerenciar a equipe do cliente
- Gerenciar pastas e arquivos (`brand.files.manage`)
- Ver reuniões (`brand.meetings.view`)
- Ver e gerenciar acessos guardados — senhas do cliente (`brand.credentials.*`) **[sensível]**

### Portal e aprovação

- Configurar o portal do cliente (`portal.configure`)
- Enviar conteúdo ao portal / envio em lote (`portal.send`, `portal.bulk_send`)
- Ver quem acessou/aprovou (`portal.insights`)
- Cuidar de ajustes do cliente (`adjustment.handle`)

### Publicação nas redes

- Conectar contas de rede (`social.connect`)
- Agendar (`publish.schedule`), publicar/automatizar (`publish.now`)
- Ver métricas (`analytics.social.view`)

### Horas

- Usar o cronômetro (`time.track`)
- Ver horas da equipe (`time.view_team`)
- Configurar regras de horas (`time.configure`)

### Financeiro

- Ver financeiro (`finance.view`)
- Lançar e dar baixa (`finance.entries.manage`)
- Gerenciar contas, categorias, fornecedores (`finance.setup`)
- Contratos e recorrência (`finance.contracts`)
- Folha da equipe (`finance.payroll`) **[sensível]**
- Cobrança ao cliente (`finance.charge`)
- Ver DRE e fluxo de caixa (`finance.reports`)

### Gamificação

- Ver OnTrack (`ontrack.view`)
- Aprovar conclusões (`ontrack.approve`)
- Configurar metas, emblemas e régua de bônus (`ontrack.configure`)

### Gestão e configurações

- Gerenciar quadros, colunas e automações (`board.manage`, `automation.manage`)
- Ver membros, funções e permissões (`team.view`)
- Gerenciar membros, convites e desligamento (`team.manage`)
- Gerenciar funções e permissões (`roles.manage`)
- Configurar o workspace e o branding/white label (`workspace.settings`, `branding.manage`)
- Ver auditoria (`audit.view`)
- Exportar dados (`data.export`)
- Conectar IA e chaves de API (`ai.connect`, `api_keys.manage`)
- Restaurar da lixeira (`trash.restore`)

---

## Funções sugeridas (prontas de fábrica) **[DECIDIR nos detalhes]**

Cada workspace pode usar estas e criar as suas.

| Função                     | Resumo do que pode                                                                           |
| -------------------------- | -------------------------------------------------------------------------------------------- |
| **Dono**                   | Tudo, inclusive faturamento e exclusão do workspace                                          |
| **Gestor**                 | Tudo da operação; não mexe no faturamento da Virtù                                           |
| **Social media / Criador** | Criar e editar conteúdo (próprio ou da equipe), calendário, enviar ao portal; sem financeiro |
| **Editor de vídeo**        | Ver conteúdos atribuídos, cuidar de ajustes, cronômetro; sem financeiro nem clientes         |
| **Atendimento**            | Clientes, portal, aprovações, reuniões; produção só leitura                                  |
| **Financeiro**             | Só o módulo financeiro completo                                                              |
| **Somente leitura**        | Ver produção e calendário, nada edita                                                        |

---

## Portal do cliente (papéis do lado de fora)

O cliente **não é membro do workspace** e **não tem papel interno**. Ele entra pelo
portal, por link, e o que pode fazer é definido em `portal_settings` (ver
[modelo de dados](02-modelo-de-dados.md)), não neste catálogo. Tipos de acesso:

- **Acesso por link anônimo** — abre com o token do link (+ PIN opcional).
- **E-mail autorizado** — só e-mails da lista entram (+ PIN).

O que o cliente pode, no máximo: ver as áreas liberadas (aprovações, calendário,
feed, arquivos, briefings…), **aprovar / reprovar / pedir ajuste** (com marcação de
tempo e áudio), comentar, e — se liberado — abrir tarefas e ver faturas. **Nunca**
acessa dados internos, outras marcas, financeiro da agência ou o banco direto.

---

## Modo empresa (equipe interna)

No workspace modo **empresa**, não há cliente externo. A "aprovação" vira
**interna**: um aprovador (ex. gerente de marketing) aprova pelo próprio app, não
pelo portal. As permissões de portal ficam desligadas; o resto do catálogo vale
igual. Papéis típicos: Dono, Gestor de marketing, Analista/Produtor, Aprovador.

---

## Dono da plataforma (superadmin) **[DECIDIR]**

Separado de tudo acima. Só existe se a Virtù for vendida a terceiros. Pode:
ver/gerenciar workspaces e planos, ligar **recursos e limite de usuários por
workspace**, avisos, suporte. "Entrar como workspace" (ghost) para dar suporte é
**opcional e sensível** — se existir, **sempre** registrado em
`platform_impersonation_log`.

---

## Regras de segurança que o código deve garantir

1. Toda consulta filtra por `workspace_id` do usuário logado (RLS).
2. Escopo "próprio" e escopo por marca são checados **no banco**, não só na tela.
3. O portal do cliente passa só por funções de servidor dedicadas — o cliente
   nunca recebe uma conexão direta ao banco nem dados de depuração.
4. Dados sensíveis (CPF, folha, senhas do cliente, tokens de rede) têm RLS própria
   e nunca aparecem em respostas que não precisam deles.
5. Ações sensíveis (exclusão, faturamento, impersonação, exportação) entram na
   auditoria com autor, data e IP.
