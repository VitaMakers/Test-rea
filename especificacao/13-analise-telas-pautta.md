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
