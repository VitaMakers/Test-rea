# LGPD e privacidade

A Virtù guarda dados de três grupos de pessoas (equipe, clientes da agência e os
seguidores/contatos dos clientes) e se conecta a redes sociais. Isso traz
obrigações de LGPD e das plataformas (Meta, TikTok). Este documento desenha como
tratar dados com responsabilidade desde o início — mais barato do que remendar
depois.

> Não é parecer jurídico. É o desenho técnico-operacional para a Virtù nascer em
> conformidade. **[DECIDIR]** onde indicado, idealmente com apoio de um advogado.

---

## Quem é o quê (papéis na LGPD)

- A **Virtù** (empresa) é **operadora** quando trata dados a mando da agência, e
  **controladora** dos próprios dados (cadastro, cobrança da assinatura).
- A **agência** (cliente da Virtù) é **controladora** dos dados dos clientes dela.
- Isso vira um **contrato/termo de tratamento** entre Virtù e agência **[DECIDIR]**.

---

## Dados que a Virtù trata

| Grupo               | Exemplos                                                | Sensibilidade             |
| ------------------- | ------------------------------------------------------- | ------------------------- |
| Equipe (membros)    | nome, e-mail, telefone, CPF, salário/folha              | média/alta (CPF, folha)   |
| Clientes da agência | marca, contatos, CNPJ, financeiro, **senhas guardadas** | alta (senhas, financeiro) |
| Conteúdo            | posts, legendas, mídia, briefings                       | média                     |
| Redes sociais       | tokens de acesso, métricas, ids de conta                | alta (tokens)             |
| Portal              | e-mails autorizados, acessos, aprovações                | média                     |

---

## Princípios de tratamento

1. **Mínimo necessário.** Só coletar o que o módulo usa. Ex.: não pedir CPF se não
   for emitir nada fiscal.
2. **Finalidade clara.** Cada dado tem um porquê; nada de usar para outra coisa.
3. **Isolamento (já no banco).** RLS garante que um workspace não vê dados de
   outro, nem o cliente vê dados internos.
4. **Segredos no servidor.** Tokens de rede, chaves Asaas/Meta e senhas de cliente
   **nunca** vão para o front nem aparecem em respostas que não precisam deles.
5. **Criptografia.** Em trânsito (HTTPS, sempre) e, para os campos mais sensíveis
   (senhas de cliente, tokens), **em repouso**.
6. **Auditoria.** Quem acessou/alterou/excluiu dado sensível fica registrado
   (autor, data, IP).

---

## Dados sensíveis — tratamento especial

- **CPF e folha:** em tabelas separadas (`users_sensitive`, `payroll`) com RLS mais
  fechada; só quem tem `finance.payroll`/permissão específica vê.
- **Senhas guardadas do cliente (`brand_credentials`):** **[DECIDIR se vamos ter]**.
  Risco alto. Recomendação: adiar; se existir, criptografia forte, permissão
  dedicada e auditoria de cada leitura. Alternativa mais segura: guardar só "onde
  está" o acesso, não a senha.
- **Tokens de redes sociais:** só no servidor, criptografados, revogáveis.

---

## Consentimento e bases legais

- **Equipe:** tratamento com base no contrato de trabalho e no legítimo interesse
  da operação.
- **Clientes da agência:** com base no contrato de prestação de serviço.
- **Portal (contatos do cliente):** a agência é responsável; a Virtù só processa.
- **Cookies/analytics do próprio site da Virtù:** banner de consentimento
  **[DECIDIR]**.

---

## Direitos do titular (LGPD)

A Virtù precisa permitir, por pedido:

- **Acesso** aos dados de uma pessoa.
- **Correção**.
- **Exclusão** (respeitando retenções legais, ex. fiscais).
- **Portabilidade** / exportação.

Na prática: uma função de **exportar** e uma de **excluir/anonimizar** por pessoa
e por workspace. A exclusão lógica ajuda, mas a exclusão definitiva precisa existir
para atender o direito.

---

## Exclusão de dados da Meta (obrigatório para publicar)

Quem integra Instagram/Facebook **precisa** oferecer um fluxo de **exclusão de
dados** (data deletion callback). A Virtù já prevê isso (ver
[modelo de dados](02-modelo-de-dados.md) e [automações](04-automacoes-e-fluxos.md)):
endpoint que recebe o pedido da Meta, apaga os dados ligados àquela conexão e
confirma. Sem isso, a Meta não aprova a publicação.

---

## Retenção e expurgo

- **Mídia:** retenção por marca, com expurgo programado (como a Kiiru) — libera
  armazenamento e reduz exposição.
- **Lixeira:** itens excluídos ficam um tempo e depois somem de vez **[DECIDIR o
  prazo]**.
- **Logs de auditoria:** manter por um período definido **[DECIDIR]**.
- **Ex-colaborador:** no desligamento, revogar acesso na hora; definir o que
  acontece com os dados pessoais dele.

---

## Segurança operacional

- Senhas com hash (Supabase Auth cuida); 2 etapas disponível.
- Links do portal com token + PIN e **proteção contra tentativas em excesso**
  (como a Pautta).
- Backups do banco e plano de recuperação **[DECIDIR a política]**.
- Separação clara entre ambiente de teste e produção; em teste, ações externas
  reais (publicar, cobrar, WhatsApp) ficam **travadas**.

---

## Documentos que vão precisar existir **[DECIDIR / jurídico]**

- Política de Privacidade (site e app).
- Termos de Uso.
- Contrato de Tratamento de Dados (Virtù ↔ agência) — DPA.
- Página de exclusão de dados (exigida pela Meta).

---

## Checklist de conformidade (para rever antes de abrir ao público)

- [ ] RLS ativa e testada em todas as tabelas de negócio.
- [ ] Dados sensíveis isolados e criptografados.
- [ ] Segredos nunca expostos ao front/cliente.
- [ ] Auditoria nas ações sensíveis.
- [ ] Exportar e excluir dados por titular funcionando.
- [ ] Data deletion da Meta implementado.
- [ ] Retenção/expurgo de mídia e lixeira definidos.
- [ ] Política de Privacidade, Termos e DPA publicados.
- [ ] Ambiente de teste com ações externas travadas.
