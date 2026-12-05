# Decisões técnicas e roteiro

Como construir a Virtù: a stack, o que garante o isolamento entre workspaces, como
os módulos ligam/desligam por plano, e em que ordem construir.

---

## Stack

| Camada             | Escolha                                        | Por quê                                                                              |
| ------------------ | ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| Banco              | **Supabase (Postgres)**                        | Banco relacional forte + RLS para isolar workspaces no próprio banco                 |
| Login              | **Supabase Auth**                              | E-mail/senha, 2 etapas, convites; e acesso separado para o portal do cliente         |
| Arquivos           | **Supabase Storage** + nuvem para vídeo pesado | Upload com link assinado; vídeo grande pode ir para um bucket de objetos (ex. R2/S3) |
| Tempo real         | **Supabase Realtime**                          | Chat, movimentação de cards e notificações ao vivo                                   |
| Lógica de servidor | **Edge Functions** (Supabase)                  | Portal do cliente, publicação nas redes, cobrança, webhooks — longe do cliente       |
| Front-end          | **Next.js (React)**                            | Web rápido; base para app depois                                                     |
| Hospedagem         | **Vercel** (front) + Supabase (back)           | Simples e escalável                                                                  |

> As duas referências usam Supabase (Kiiru de forma assumida; a Pautta tem servidor
> próprio). Para a Virtù, Supabase cobre banco + login + arquivos + tempo real +
> funções, o que reduz muito o trabalho inicial. Um servidor próprio pode entrar
> depois, só se um caso exigir.

**Novo projeto Supabase** para a Virtù — separado do projeto link-in-bio existente.
Criar **depois** que a spec estiver fechada.

---

## Isolamento entre workspaces (o ponto mais importante)

Multi-tenant por **linha**: uma base só, cada linha com `workspace_id`, e **RLS**
garante que cada um só vê o seu. Regras:

1. Toda tabela de negócio tem `workspace_id` e uma política RLS que casa com os
   workspaces do usuário logado (`workspace_members`).
2. As permissões (ver [03](03-permissoes.md)) entram nas políticas — escopo
   "próprio", escopo por marca e por módulo são checados no banco.
3. O **cliente do portal** não usa o login normal: entra por funções de servidor
   que validam link/PIN/e-mail e devolvem só o permitido. Ele **não tem** acesso
   direto ao banco.
4. Dados sensíveis (CPF, folha, tokens de rede, senhas de cliente) em tabelas
   separadas com RLS mais fechada.

> Ler o skill `supabase:supabase-postgres-best-practices` antes de escrever as
> tabelas, as políticas RLS e as migrações — padrões de RLS e índices multi-tenant
> ficam melhores seguindo esse guia.

---

## Módulos ligáveis por workspace (como viram planos)

Cada workspace tem um objeto `features` que diz **o que está ligado**. A tela só
mostra o módulo se ligado; o servidor também confere (não basta esconder o menu).
Isso resolve duas coisas de uma vez:

- Não pesar para quem é pequeno (social media sozinho).
- Organizar os **planos** de venda (cada plano libera um conjunto de `features`).

Exemplo de `features`:

```
{
  producao: true, calendario: true, portal: true,      // MVP, sempre on
  horas: false, automacoes: false, chat: false,
  financeiro: false, gamificacao: false, folha: false,
  onboarding: false, qualidade: false, academy: false,
  publicacao: false, whitelabel: false, api: false
}
```

Mapa de módulo por plano (rascunho de [01-modulos-e-mvp](01-modulos-e-mvp.md)):

| Plano     | Público              | `features` ligadas                               |
| --------- | -------------------- | ------------------------------------------------ |
| Essencial | autônomo             | Fase 1 (produção, calendário, portal)            |
| Equipe    | agência pequena      | + horas, automações, chat, dashboard             |
| Pro       | agência estabelecida | + financeiro, publicação, analytics, relatórios  |
| Studio    | agência grande       | tudo, incl. gamificação, folha, white label, API |

**Modo empresa:** portal externo e cobrança vêm desligados por padrão; aprovação
interna no lugar do portal.

---

## Armazenamento de mídia

- Imagens e arquivos comuns: Supabase Storage, com link assinado.
- Vídeo pesado (até ~500 MB, como a Pautta): bucket de objetos dedicado; upload
  direto do navegador com URL assinada, sem passar pelo servidor.
- Retenção de mídia por marca (expurgo programado), como a Kiiru.

---

## Tempo real

- Chat, reações, leitura e cards movendo no Kanban via Realtime.
- Notificações no app chegam ao vivo; e-mail/WhatsApp por função de servidor.

---

## Segurança (resumo operacional)

- RLS em tudo; negar por padrão.
- Segredos (tokens de rede, chaves Asaas/Meta, PAT) só no servidor, **nunca** no
  front nem expostos ao cliente.
- Auditoria nas ações sensíveis (exclusão, faturamento, impersonação, exportação).
- Portal isolado por funções de servidor; sem dados de depuração para o cliente.
- Exclusão de dados da Meta prevista desde o começo da publicação.

---

## Roteiro de construção

Segue as fases de [01-modulos-e-mvp](01-modulos-e-mvp.md). Cada fase entrega algo
usável.

### Fase 0 — fundação (antes de qualquer tela)

- Criar o projeto Supabase novo da Virtù.
- Modelar as tabelas do MVP e **as políticas RLS** (workspace, membros, marcas,
  quadro, conteúdos, portal).
- Projeto Next.js, login/convite, troca de workspace, escolha do modo (agência/
  empresa).
- Esqueleto de permissões (papéis base + checagem no banco).

### Fase 1 — MVP (ciclo completo)

- Clientes/marcas; quadro Kanban com etapas; conteúdos com responsáveis, prazos,
  anexos, comentários; tarefas/checklist; calendário com prévia do feed; portal do
  cliente com PIN e o ciclo de aprovação (aprovar/reprovar/ajuste, com marcação e
  áudio).
- **Resultado:** um social media ou agência pequena já trabalha de ponta a ponta.

### Fase 2 — operação da equipe

- Controle de horas; automações por evento + fluxos de pauta; chat interno;
  notificações; dashboard gerencial.

### Fase 3 — financeiro

- Lançamentos, baixa com juros/multa/desconto, contas/categorias/fornecedores;
  contratos e recorrência (MRR/churn/LTV); DRE e fluxo de caixa; folha; cobrança
  Asaas com régua.

### Fase 4 — publicação e relatórios

- Agendar/publicar (Meta e TikTok); analytics das redes; relatórios ao cliente
  (link público + PDF); conferência pós-publicação (qualidade).

### Fase 5 — pessoas e processos (opcionais)

- Onboarding de cliente; fluxos em cascata avançados; gamificação (OnTrack,
  emblemas, Hall da Fama, modo TV); Academy; reuniões e atas assináveis;
  desligamento com redistribuição.

### Fase 6 — plataforma

- White label completo (domínio e app com a marca da agência); API pública e
  webhooks; agentes de IA; administração da plataforma (se vender a terceiros).

---

## Ferramentas já disponíveis nesta sessão

- Plugin **Supabase** (skills `supabase:*`) para banco, migrações, RLS, auth.
- Plugin **Vercel** (skills `vercel:*`) para Next.js e deploy.
- **chrome-devtools** para testar as telas no navegador.

> Os plugins Supabase/Vercel às vezes aparecem como "falha de conexão" (bloqueio de
> rede do servidor MCP). As **skills** funcionam mesmo assim; se precisar do MCP ao
> vivo, a gente destrava a rede na hora.

---

## Decisões em aberto **[DECIDIR]**

- **Marca Virtù:** nome definitivo confirmado (Virtù) — faltam **cores e logo**.
- **Idioma dos nomes no código/banco:** inglês ou português.
- **Nome do repositório** novo de código.
- **Cobrança da própria Virtù:** só uso interno (Vita Content) por ora, ou já
  vender a outras agências desde o início?
- **Quais `features` entram em cada plano** (rascunho acima).
- **Itens sensíveis:** guardar senhas de cliente? Ter "entrar como workspace"
  (ghost) no MVP?
- **Servidor próprio:** manter tudo em Edge Functions ou abrir um servidor
  dedicado quando algum caso exigir (ex. socket pesado como a Pautta)?
