# Automações e fluxos

Como as coisas se movem sozinhas na Virtù. Reúne os **dois tipos** de automação que
vimos: por **evento** (Kiiru — "quando X, faça Y") e por **fluxo em cascata**
(Pautta — um modelo dispara tarefas encadeadas). E detalha os fluxos centrais:
aprovação do cliente, publicação, cobrança e desligamento.

---

## 1. Automações por evento (modelo Kiiru)

Regra simples e configurável por quadro: **gatilho → condição → ação**.
Guardadas em `automation_rules`.

### Gatilhos

- Conteúdo muda de etapa / recebe responsável / vence o prazo / é criado.
- Cliente aprova, reprova ou pede ajuste no portal.
- Tarefa concluída.
- SLA da etapa estourado (tempo-limite na coluna).

### Condições (opcionais)

- Etapa de origem/destino, marca, tipo de conteúdo, responsável, canal.

### Ações

- Mover o card para outra etapa.
- Atribuir/retirar responsável (ex. o **dono daquela etapa**).
- Avisar alguém (no app, e-mail ou WhatsApp).
- Marcar data (enviado ao cliente, aprovado em…).
- Cancelar agendamentos pendentes.
- Disparar um **fluxo de pauta** (ver abaixo).

### Exemplos prontos

- "Quando o cliente **aprova** → move para **Aprovado** e grava a data."
- "Quando o cliente **pede ajuste** → move para **Em revisão** e avisa o responsável."
- "Quando entra em **Produção** → atribui o editor de vídeo (dono da etapa)."
- "Quando passa de **24h em Revisão** (SLA) → avisa o gestor."

---

## 2. Fluxos de pauta em cascata (modelo Pautta)

Um **modelo** (`pauta_flows`) que, ao ser disparado, cria uma **sequência de
tarefas encadeadas** entre pessoas. Cada passo tem:

- Título e tipo de tarefa (com pontuação para o OnTrack, se ligado).
- Responsável: **fixo**, **herdado do passo anterior**, ou **o dono da pauta**.
- Prazo: em **dias úteis** ou **corridos**, contado a partir do passo anterior.
- Dependência: o passo só abre quando o anterior é concluído.

**Exemplo "Produção de Reels":**

1. Roteiro (redator) — 1 dia útil
2. Gravação (captador) — 2 dias úteis após o roteiro
3. Edição (editor) — 2 dias úteis após a gravação
4. Revisão interna (gestor) — 1 dia útil
5. Enviar ao cliente (atendimento) — no mesmo dia

Disparo: manual (botão no conteúdo/pack) ou por automação de evento.

> **Por que ter os dois:** automação por evento é ótima para reações rápidas
> ("mudou de coluna, faça algo"); fluxo em cascata é ótimo para **processos
> repetíveis** com várias pessoas e prazos. Um não substitui o outro.

---

## 3. Ciclo de aprovação do cliente (o fluxo mais importante)

Junta o melhor dos dois: portal configurável + roteiro separado + áudio (Kiiru) e
PIN + marcação de tempo + responsável por ajuste (Pautta).

**Passo a passo (modo agência):**

1. **Enviar ao portal.** A equipe marca o conteúdo como visível ao cliente e
   envia. Grava **quando e por quem**; dispara aviso ao cliente (e-mail/WhatsApp).
   O card vai para **Aguardando aprovação**. Cada peça (legenda, roteiro,
   descrição, referências) é enviada e aprovada **separadamente**.
2. **Cliente abre o portal** (link + PIN ou e-mail autorizado). Vê só o que foi
   liberado. Pode aprovar, reprovar ou **pedir ajuste**.
3. **Pede ajuste.** O cliente escreve o pedido e pode **marcar o ponto exato**:
   no vídeo, o minuto e segundo; na imagem, o ponto na tela; pode responder em
   **áudio**. A automação move o card para **Em revisão**, registra o pedido e
   atribui o **responsável pelo ajuste** (ex. editor de vídeo).
4. **Equipe ajusta e reenvia.** O pedido anterior é resolvido; o cliente é avisado
   com o tipo **"reajuste"**; o card volta para **Aguardando aprovação**.
5. **Aprova.** A automação move para **Aprovado**, grava data e autor. Se estiver
   ligado, a publicação só é liberada após aprovação.

**Modo empresa:** o mesmo ciclo, mas a aprovação é **interna** — um aprovador do
próprio workspace aprova pelo app, sem portal externo.

**Segurança do portal:** tudo passa por funções de servidor que validam o acesso e
devolvem **só** o que aquele cliente pode ver. Nada de dados internos, de outras
marcas, ou blocos de depuração chegam ao cliente.

---

## 4. Publicação nas redes

1. Conteúdo aprovado (se exigido) e com data definida.
2. Agenda em `scheduled_posts` para a conta conectada (Instagram/TikTok/Facebook).
3. No horário, o servidor publica pela **API oficial** (Meta/TikTok). Em caso de
   erro, nova tentativa automática (com limite) e registro do erro.
4. A agência pode também **publicar na hora** ou deixar **auto-publicar** ao
   aprovar.
5. Depois, snapshots de métricas alimentam analytics e relatórios.

> **Exclusão de dados (Meta):** fluxo obrigatório de apagar dados a pedido, exigido
> por quem integra Facebook/Instagram. Previsto desde o início.

---

## 5. Cobrança ao cliente (Asaas)

1. Contrato define a mensalidade e o dia de vencimento.
2. Todo mês, gera a cobrança no Asaas.
3. **Régua de cobrança**: lembretes antes e depois do vencimento (app/e-mail/
   WhatsApp).
4. Pagamento confirmado pelo Asaas dá baixa no lançamento automaticamente.

---

## 6. Desligamento de colaborador (modelo Pautta)

Ao desligar um membro, o sistema pergunta **o que fazer com cada item em aberto**,
separando criação, onboarding e ajustes de cliente:

- mover para outra pessoa, deixar sem responsável, ou excluir.

Encerra cronômetros abertos, revoga acessos e registra tudo na auditoria.

---

## 7. Automações de produtividade (OnTrack, se ligado)

- Tarefa concluída com **comprovante** → entra para aprovação do gestor → vira
  **pontos** no ciclo do colaborador.
- Fim do ciclo → calcula ranking, aplica a **régua de bônus** (entra na folha),
  concede emblemas de performance, atualiza o Hall da Fama.
- Emblemas de legado (aniversário de casa, cargo) → concedidos por data.

---

## 8. Lembretes e notificações

- Cada ação relevante gera **notificação** no app; o usuário escolhe receber
  também por e-mail e WhatsApp, por tipo.
- Lembretes pessoais com recorrência (dias úteis), adiar e repetir.
- O workspace pode **controlar o envio** de notificações (não floodar o cliente).

---

## 9. Integrações oficiais (sempre pelas APIs)

| Integração                    | Para quê                                           |
| ----------------------------- | -------------------------------------------------- |
| **Meta (Instagram/Facebook)** | Agendar e publicar, métricas, exclusão de dados    |
| **TikTok**                    | Agendar e publicar, métricas                       |
| **Asaas**                     | Cobrança ao cliente e (talvez) assinatura da Virtù |
| **WhatsApp (API oficial)**    | Avisos e lembretes                                 |
| **Google Agenda**             | Reuniões e disponibilidade                         |
| **Armazenamento em nuvem**    | Upload de mídia com link assinado                  |

Princípio: **nada de atalhos frágeis** (automação não oficial de redes). Só APIs
oficiais, para não quebrar nem arriscar as contas dos clientes.

---

## 10. Regras de segurança dos fluxos

- Ações externas de verdade (publicar numa rede, cobrar via Asaas, enviar WhatsApp,
  avisar cliente real) só acontecem com **autorização explícita** — nunca por
  engano num teste. Em ambiente de teste, ficam travadas.
- Toda automação que mexe em dado externo registra o que fez na auditoria.
- Fluxos que avisam o cliente respeitam a configuração de notificação do workspace.
