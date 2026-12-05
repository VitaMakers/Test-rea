# Telas e navegação

O mapa das telas da Virtù e como se chega a cada uma. Não é design visual (cores,
layout) — é a **arquitetura de telas**: o que existe, onde fica e o que muda entre
o modo agência e o modo empresa. Serve para analisar a cobertura antes de desenhar
as telas de verdade.

> Cada tela só aparece se o módulo (`features`) estiver ligado e a pessoa tiver
> permissão. O menu some para quem não pode.

---

## Três áreas do produto

1. **App interno** — a equipe da agência/empresa trabalha aqui (login normal).
2. **Portal do cliente** — o cliente externo entra por link, fora do app interno.
3. **Admin da plataforma** — o dono do SaaS (só se a Virtù for vendida a terceiros).

---

## 1. App interno

### Entrada e conta

- **Login** / cadastro / recuperar senha / verificação em 2 etapas.
- **Aceitar convite** (entra num workspace).
- **Escolher/trocar workspace** (quem participa de mais de um).
- **Onboarding do workspace** — na criação: escolher modo **agência** ou
  **empresa**, nome, logo, cor.

### Menu lateral (ordem sugerida)

1. Início
2. Produção (quadro)
3. Calendário
4. Clientes _(modo agência)_ / Minha marca _(modo empresa)_
5. Campanhas
6. Tarefas
7. Chat
8. Dashboard
9. Analytics e relatórios
10. Financeiro
11. Gamificação
12. Academy
13. Automações
14. Integrações
15. Configurações

### Telas por módulo

**Início**

- Painel pessoal: minhas tarefas, menções, o que vence hoje, atalhos.

**Produção (núcleo)**

- Quadro Kanban (por quadro/marca), com **modo "Eu"** (só o meu).
- Visão por **pack** e por **conteúdo solto** (alterna).
- Detalhe do conteúdo: responsáveis, prazos, legenda, roteiro, anexos,
  comentários, histórico, ajustes, checklist, horas, aprovação.
- Gaveta (posts guardados) e Ideias por cliente.
- Lixeira (restaurar).

**Calendário**

- Mês/semana, filtros salvos, **prévia do feed** do Instagram.

**Clientes / marcas** _(agência)_ · **Minha marca** _(empresa)_

- Lista de clientes (favoritos) / ou a única marca.
- Detalhe da marca: dados, identidade (tom de voz, hashtags, paleta), contatos,
  metas, datas, pastas/arquivos, acessos guardados _(se ligado)_, equipe,
  reuniões, histórico.

**Campanhas**

- Lista e detalhe (conteúdos agrupados, prazos, relatório).

**Tarefas**

- Agenda de tarefas por pessoa/cliente, recorrência, catálogo de tipos.

**Chat**

- Conversas diretas, grupos e canais; menções; fixar; cartões de conteúdo.

**Dashboard**

- Indicadores de produção, atrasos, carga por pessoa, clientes, setores.
- **Modo TV** _(se gamificação ligada)_.

**Analytics e relatórios**

- Métricas das redes por conteúdo/cliente.
- Relatório do cliente (link público + PDF).

**Financeiro**

- Lançamentos (a receber / a pagar), baixa com juros/multa/desconto.
- Contas, categorias, fornecedores.
- Contratos e recorrência (MRR, churn, LTV).
- Despesas fixas.
- Folha da equipe.
- Cobrança ao cliente (Asaas + régua).
- DRE e fluxo de caixa.

**Gamificação** _(opcional)_

- OnTrack (metas e pontos), aprovação de conclusões, emblemas, Hall da Fama,
  ranks de clientes, config da régua de bônus.

**Academy** _(opcional)_

- Seções e páginas de processos/treinamento; páginas protegidas por senha.

**Automações**

- Regras por evento; fluxos de pauta em cascata.

**Integrações**

- Conectar Instagram/TikTok/Facebook, Google Agenda, Asaas, WhatsApp.
- Chaves de API, webhooks, agentes de IA.
- Callbacks de conexão (ao voltar das redes).

**Configurações**

- Workspace (dados fiscais, saldo inicial).
- Branding / white label (logos claro/escuro, cor, rodapé de PDF).
- Membros, convites, funções e permissões, desligamento.
- Quadros, etapas, tipos de conteúdo, prioridades.
- Preferências pessoais e de notificação.
- Auditoria.
- Assinatura da Virtù _(se aplicável)_.

**Onboarding de cliente** _(opcional)_ — pipeline dos primeiros dias.
**Acompanhamento/qualidade** _(opcional)_ — conferência diária pós-publicação.
**Reuniões** — agenda + atas assináveis.

---

## 2. Portal do cliente (fora do app interno)

Entra por link (PIN ou e-mail autorizado). Com a **marca da agência** (white label).
Só aparecem as áreas que a agência liberou:

- **Painel** — indicadores (aguardando aprovação, aprovados no mês, agendados,
  publicados, dias sem postar).
- **Aprovações** — aprovar / reprovar / pedir ajuste, com **marcação de tempo** no
  vídeo, ponto na imagem e **áudio**; agrupável por projeto.
- **Calendário** — o que vem por mês.
- **Feed** — prévia de como o Instagram vai ficar.
- **Arquivos** — material entregue.
- **Briefings** — responder perguntas.
- **Dados da marca** — identidade.
- **Tarefas** _(se liberado)_ — abrir pedidos.
- **Faturas** _(se liberado)_.
- **Roteiro público** — link separado, editável, que expira.

**Modo empresa:** não há portal externo; a aprovação é uma tela **interna** para o
aprovador do próprio workspace.

---

## 3. Admin da plataforma _(se vender a terceiros)_

- Workspaces (lista, detalhe, planos).
- Liberar **recursos e limite de usuários por workspace**.
- Usuários, avisos da plataforma, chamados de suporte, webhooks.
- "Entrar como workspace" (ghost) para suporte — **sempre auditado**.

---

## O que muda entre agência e empresa (resumo)

| Item                                                       | Agência                    | Empresa                               |
| ---------------------------------------------------------- | -------------------------- | ------------------------------------- |
| "Clientes"                                                 | vários, cada um com portal | uma marca própria, sem portal externo |
| Aprovação                                                  | portal do cliente          | tela interna de aprovação             |
| Cobrança ao cliente                                        | ligada                     | desligada                             |
| White label do portal                                      | sim                        | não se aplica                         |
| Resto (produção, calendário, tarefas, financeiro interno…) | igual                      | igual                                 |

---

## Cobertura vs. referências

- Tudo o que a Kiiru tem em telas (56 rotas) está coberto por algum módulo acima.
- Tudo o que a Pautta tem (packs, ciclos, OnTrack, onboarding, qualidade, academy,
  modo TV, atas) está coberto, como **opcional por workspace**.
- **Novo:** o modo empresa e a alternância agência/empresa no mesmo produto.
