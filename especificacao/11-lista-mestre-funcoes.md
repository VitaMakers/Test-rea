# Lista mestre de funções — para validar

Este é o documento de **validação**. Está tudo que mapeamos nas três referências
(Kiiru, Pautta, Central de Conteúdo FG) + ideias próprias da Virtù, consolidado
numa lista única. A ideia é você passar função por função e decidir.

## Como validar

Em cada função, troque o `[ ]` por:

- `[x]` — **quero** (entra no sistema).
- `[~]` — **quero, mas depois** (fica para uma fase seguinte).
- `[-]` — **cortar** (não quero).
- Escreva um comentário ao lado se quiser mudar algo.

Quando terminar, eu transformo isso no plano de construção e começamos a montar
o repositório `virtu` e a construir função por função.

## Legenda

**Origem:** `K` Kiiru · `P` Pautta · `FG` Central FG · `V` ideia nova da Virtù.
**Fase sugerida:** `1` núcleo/MVP · `2` operação · `3` financeiro · `4` publicação
· `5` pessoas/processos · `6` plataforma. (Sugestão minha; você reordena à vontade.)

> Decisão já tomada: construir já pensando em **poder vender depois** (multi-workspace,
> planos, limites, superadmin), mesmo usando só internamente no início. Por isso a
> fase 6 continua na lista.

---

## 1. Contas, workspace e equipe

| ✅  | Função                     | O que faz                                                                  | Origem | Fase |
| --- | -------------------------- | -------------------------------------------------------------------------- | ------ | ---- |
| [ ] | Login / cadastro           | E-mail + senha, recuperação de senha                                       | K P    | 1    |
| [ ] | Login social               | Entrar com Google                                                          | V      | 2    |
| [ ] | Workspace modo **agência** | Atende vários clientes externos, cada um com portal                        | K P    | 1    |
| [ ] | Workspace modo **empresa** | Uma marca própria, equipe interna, sem portal externo                      | FG     | 1    |
| [ ] | Convite de membros         | Convidar por e-mail, aceitar entrar no workspace                           | K P    | 1    |
| [ ] | Papéis base                | Dono / Gestor / Membro                                                     | K      | 1    |
| [ ] | Funções personalizadas     | Criar funções nomeadas (ex. "Editor", "Social") com conjunto de permissões | K      | 2    |
| [ ] | Exceções individuais       | Ligar/desligar uma permissão para uma pessoa específica                    | P      | 2    |
| [ ] | Escopo próprio × equipe    | Ver só o que é meu vs. ver o de todos                                      | K      | 1    |
| [ ] | Escopo por marca           | Pessoa restrita às marcas/clientes que atende                              | K      | 2    |
| [ ] | Catálogo de permissões     | Negar por padrão; tudo checado no banco (RLS)                              | K V    | 1    |
| [ ] | Perfil do usuário          | Nome, foto, cargo, preferências                                            | K P    | 1    |

## 2. Clientes / marcas

| ✅  | Função                              | O que faz                                                          | Origem | Fase |
| --- | ----------------------------------- | ------------------------------------------------------------------ | ------ | ---- |
| [ ] | Cadastro de marca/cliente           | Nome, logo, cor, segmento, contatos, redes                         | K P FG | 1    |
| [ ] | Múltiplas marcas no mesmo workspace | Modo empresa com vários perfis (ex.: os 5 perfis do escritório FG) | FG     | 1    |
| [ ] | Equipe por cliente                  | Quem atende cada cliente                                           | K      | 2    |
| [ ] | Pastas e arquivos do cliente        | Guardar materiais, briefings, referências                          | K P    | 2    |
| [ ] | Acessos guardados (senhas)          | Guardar logins das redes do cliente **[sensível — decidir]**       | K      | 5    |
| [ ] | Dados de marca (brand kit)          | Paleta, fontes, tom de voz, do-s and don'ts                        | FG V   | 2    |

## 3. Produção — quadro / Kanban

| ✅  | Função                        | O que faz                                                            | Origem | Fase |
| --- | ----------------------------- | -------------------------------------------------------------------- | ------ | ---- |
| [ ] | Quadro Kanban                 | Colunas configuráveis (Ideia→Roteiro→Produção→Revisão→Aprovação→...) | K P FG | 1    |
| [ ] | Card = conteúdo               | Post, reels, story, carrossel ou tarefa interna                      | K P FG | 1    |
| [ ] | Responsáveis e prazos         | Atribuir pessoa, data de entrega, data de publicação                 | K P FG | 1    |
| [ ] | Anexos e comentários internos | Arquivos e discussão no card                                         | K P FG | 1    |
| [ ] | Campo "Área" (tema editorial) | Classificar o conteúdo por tema/área (ex.: Previdenciário, Médico)   | FG     | 1    |
| [ ] | Campo "Formato"               | Reels / carrossel / post estático / story                            | FG     | 1    |
| [ ] | Arte por link externo         | Status "pedido de arte" + link Canva/Drive/Figma                     | FG     | 1    |
| [ ] | Legenda / copy                | Campo de legenda com histórico                                       | K P FG | 1    |
| [ ] | Mover entre etapas            | Arrastar card; registrar quem moveu e quando                         | K P    | 1    |
| [ ] | Gaveta de conteúdos           | Guardar conteúdo pronto para usar depois                             | P      | 2    |
| [ ] | Packs de conteúdo             | Pacote de X conteúdos por cliente num período                        | P      | 2    |
| [ ] | Ciclos nomeados               | Período de trabalho ("Outubro")                                      | P      | 2    |
| [ ] | Filtros e buscas do quadro    | Por cliente, responsável, status, formato, área                      | K P    | 1    |
| [ ] | Visão lista / tabela          | Alternativa ao Kanban                                                | K P    | 2    |

## 4. Tarefas, anotações e checklist

| ✅  | Função                      | O que faz                                                          | Origem | Fase |
| --- | --------------------------- | ------------------------------------------------------------------ | ------ | ---- |
| [ ] | Tarefas no conteúdo         | Subtarefas dentro de um card                                       | K P    | 1    |
| [ ] | Tarefas soltas              | Tarefa avulsa com responsável e prazo                              | K P FG | 1    |
| [ ] | Anotações que viram tarefa  | Nota rápida com salvamento automático que pode virar tarefa        | FG     | 2    |
| [ ] | Checklist pessoal           | "To-do só meu", separado das tarefas da equipe (Checklist da Kath) | FG     | 2    |
| [ ] | Catálogo de tipos de tarefa | Tipos nomeados com pontuação (liga na gamificação)                 | K      | 5    |

## 5. Calendário editorial

| ✅  | Função                       | O que faz                                           | Origem | Fase |
| --- | ---------------------------- | --------------------------------------------------- | ------ | ---- |
| [ ] | Visão mensal / semanal       | Conteúdos no calendário                             | K P FG | 1    |
| [ ] | Banco de datas comemorativas | Feriados e datas sazonais por área, sugerindo pauta | FG     | 2    |
| [ ] | Campanhas                    | Agrupar conteúdos numa campanha com período         | K FG   | 2    |
| [ ] | Arrastar para reagendar      | Mudar a data direto no calendário                   | P      | 2    |

## 6. Portal e aprovação do cliente (modo agência)

| ✅  | Função                           | O que faz                                                         | Origem | Fase |
| --- | -------------------------------- | ----------------------------------------------------------------- | ------ | ---- |
| [ ] | Link do portal por cliente       | Acesso por link anônimo + PIN, ou e-mail autorizado               | P      | 1    |
| [ ] | Aprovar / reprovar / ajustar     | Cliente decide por conteúdo                                       | K P    | 1    |
| [ ] | Comentário por conteúdo          | Cliente comenta cada post                                         | K P    | 1    |
| [ ] | Ajuste com marcação              | Apontar o segundo do vídeo / o ponto da imagem, com áudio         | P      | 2    |
| [ ] | Envio em lote ao portal          | Mandar vários conteúdos de uma vez                                | P      | 2    |
| [ ] | Quem acessou / aprovou           | Registro de acesso e decisões do cliente                          | P      | 2    |
| [ ] | Configurar o que o portal mostra | Escolher áreas liberadas (aprovações, calendário, feed, arquivos) | P      | 2    |
| [ ] | Portal com a marca da agência    | White label do portal                                             | K P    | 2    |

## 7. Aprovação interna (modo empresa)

| ✅  | Função                                      | O que faz                                                 | Origem | Fase |
| --- | ------------------------------------------- | --------------------------------------------------------- | ------ | ---- |
| [ ] | Página de aprovação interna                 | Aprovador (ex. coordenador) aprova pelo próprio app       | FG     | 1    |
| [ ] | Compartilhar só a aprovação                 | Dar acesso só à tela de aprovação a quem aprova           | FG     | 2    |
| [ ] | Comentar por slide / na arte / no post todo | Comentário granular                                       | FG     | 2    |
| [ ] | Fila de aprovação por especialista          | "Fila dos advogados" — quem precisa validar cada conteúdo | FG     | 2    |

## 8. Estúdio de arte com IA

| ✅  | Função                            | O que faz                                            | Origem | Fase |
| --- | --------------------------------- | ---------------------------------------------------- | ------ | ---- |
| [ ] | Gerar carrossel por IA            | A partir de um texto, gera os slides                 | FG     | 4/6  |
| [ ] | Layouts/modelos da marca          | Biblioteca de layouts com as cores e fontes da marca | FG     | 4/6  |
| [ ] | Upload de fontes da marca         | Usar a tipografia própria                            | FG     | 4/6  |
| [ ] | Editor de pranchetas (mini-Canva) | Ajustar textos, imagens, elementos                   | FG     | 6    |
| [ ] | Exportar PNG / PDF                | Baixar a arte final                                  | FG     | 4/6  |
| [ ] | Banco de elementos / mídias       | Imagens, ícones, logos reutilizáveis                 | FG V   | 6    |

> Essa é a parte mais pesada do FG. Dá para começar só com "arte por link externo"
> (seção 3) e trazer o estúdio depois. **Validar se é MVP ou futuro.**

## 9. Banco de pautas

| ✅  | Função                       | O que faz                                                    | Origem | Fase |
| --- | ---------------------------- | ------------------------------------------------------------ | ------ | ---- |
| [ ] | Banco de pautas por área     | Ideias de conteúdo organizadas por tema                      | FG     | 2    |
| [ ] | Qualquer um sugere pauta     | Toda a empresa pode propor pauta + roteiro; marketing decide | FG     | 2    |
| [ ] | "Produzir" a partir da pauta | Virar a pauta em card de produção                            | FG     | 2    |

## 10. Captação (gravações)

| ✅  | Função                    | O que faz                                                   | Origem | Fase |
| --- | ------------------------- | ----------------------------------------------------------- | ------ | ---- |
| [ ] | Sessões de gravação       | Agendar captação dentro de um pack/período                  | P FG   | 5    |
| [ ] | Convite por e-mail/agenda | Enviar convite (Gmail / Google Agenda) para quem vai gravar | FG     | 5    |
| [ ] | Checklist de equipamento  | Lista do que levar/preparar                                 | FG     | 5    |
| [ ] | E-mails da equipe         | Lista de e-mails usada pelos convites                       | FG     | 5    |

## 11. Publicação nas redes

| ✅  | Função                     | O que faz                                         | Origem | Fase |
| --- | -------------------------- | ------------------------------------------------- | ------ | ---- |
| [ ] | Conectar contas de rede    | Instagram/Facebook (Meta), TikTok — APIs oficiais | K V    | 4    |
| [ ] | Agendar publicação         | Melhor horário sugerido; fila de agendados        | FG     | 4    |
| [ ] | Publicar automaticamente   | Postar via API oficial no horário                 | V      | 4    |
| [ ] | Prévia do feed             | Grade estilo Instagram de como vai ficar o mês    | FG     | 2    |
| [ ] | Prévias arquivadas por mês | Guardar a grade de cada mês passado               | FG     | 4    |

## 12. Analytics e relatórios

| ✅  | Função                         | O que faz                                                     | Origem | Fase |
| --- | ------------------------------ | ------------------------------------------------------------- | ------ | ---- |
| [ ] | Métricas por conteúdo (auto)   | Ler views, alcance, interações, salvamentos da rede, por post | FG     | 4    |
| [ ] | Dashboard de Instagram         | Alcance, seguidores, engajamento, por horário/dia/formato     | FG     | 4    |
| [ ] | Público (demografia / cidades) | Faixa etária, gênero, cidades, idioma                         | FG     | 4    |
| [ ] | Comparação de período          | Vs. período anterior, com variação %                          | FG     | 4    |
| [ ] | Meta de posts do mês           | Definir meta e acompanhar publicados/programados/em produção  | FG     | 4    |
| [ ] | Relatório ao cliente           | Relatório do período com link público e PDF                   | K FG   | 4    |
| [ ] | Benchmarking de concorrentes   | Acompanhar o que os concorrentes estão fazendo                | FG     | 5    |
| [ ] | Dashboard gerencial (interno)  | Produção, atrasos, carga por pessoa                           | K      | 2    |

## 13. Automações e fluxos

| ✅  | Função                    | O que faz                                                  | Origem | Fase |
| --- | ------------------------- | ---------------------------------------------------------- | ------ | ---- |
| [ ] | Automação por evento      | "Quando X, faça Y" no quadro (aprovar → mover p/ Aprovado) | K      | 1/2  |
| [ ] | Dono por etapa / SLA      | Responsável automático por coluna; prazo por etapa         | K      | 2    |
| [ ] | Fluxo de pauta em cascata | Um modelo dispara tarefas encadeadas entre pessoas         | P      | 5    |
| [ ] | Notificações no app       | Avisos de tarefa, aprovação, menção                        | K P    | 2    |
| [ ] | Notificações por e-mail   | Mesmos avisos por e-mail                                   | K P    | 2    |
| [ ] | Notificações por WhatsApp | Avisos por WhatsApp (API oficial) **[decidir]**            | V      | 4    |

## 14. Chat interno

| ✅  | Função                 | O que faz                               | Origem | Fase |
| --- | ---------------------- | --------------------------------------- | ------ | ---- |
| [ ] | Mensagens no workspace | Chat da equipe                          | K      | 2    |
| [ ] | Menções e cartões      | @pessoa, anexar card de tarefa/conteúdo | K      | 2    |
| [ ] | E-mails da equipe      | Caixa/registro de e-mails da equipe     | FG     | 5    |

## 15. Controle de horas

| ✅  | Função                | O que faz                      | Origem | Fase |
| --- | --------------------- | ------------------------------ | ------ | ---- |
| [ ] | Cronômetro por tarefa | Marcar tempo gasto             | K      | 2    |
| [ ] | Estimado × realizado  | Comparar previsão e tempo real | K      | 2    |
| [ ] | Horas da equipe       | Ver horas de todos (permissão) | K      | 2    |
| [ ] | Regras de horas       | Jornada, metas de hora         | K      | 3    |

## 16. Financeiro

| ✅  | Função                           | O que faz                                           | Origem | Fase |
| --- | -------------------------------- | --------------------------------------------------- | ------ | ---- |
| [ ] | Lançamentos a receber/pagar      | Competência × caixa, baixa com juros/multa/desconto | K      | 3    |
| [ ] | Contas, categorias, fornecedores | Cadastros financeiros                               | K      | 3    |
| [ ] | Contratos e recorrência          | Mensalidade por cliente, MRR, churn, LTV            | K      | 3    |
| [ ] | DRE e fluxo de caixa             | Relatórios financeiros                              | K      | 3    |
| [ ] | Folha da equipe                  | Salário, benefícios, bônus **[sensível]**           | K      | 3    |
| [ ] | Cobrança ao cliente (Asaas)      | Boleto/pix/cartão com régua de cobrança             | K      | 3    |

## 17. Gamificação (OnTrack)

| ✅  | Função                 | O que faz                                  | Origem | Fase |
| --- | ---------------------- | ------------------------------------------ | ------ | ---- |
| [ ] | Metas por pontos       | Pontos por tarefa/conteúdo por ciclo       | P      | 5    |
| [ ] | Emblemas               | Conquistas de performance e de legado      | P      | 5    |
| [ ] | Ranking / Hall da Fama | Quem mais pontua/ganha emblemas            | P      | 5    |
| [ ] | Régua de bônus         | Ligar pontuação a bônus financeiro         | P K    | 5    |
| [ ] | Modo TV                | Painel para exibir na parede do escritório | P      | 5    |

## 18. Endomarketing (modo empresa)

| ✅  | Função                       | O que faz                                   | Origem | Fase |
| --- | ---------------------------- | ------------------------------------------- | ------ | ---- |
| [ ] | Aniversariantes              | Lista de aniversários da equipe             | FG     | 5    |
| [ ] | Tempo de casa                | Quanto tempo cada pessoa tem de empresa     | FG     | 5    |
| [ ] | "Criar story" do aniversário | Gerar arte de parabéns para o grupo interno | FG     | 5    |

## 19. Pessoas e processos

| ✅  | Função                         | O que faz                                       | Origem | Fase |
| --- | ------------------------------ | ----------------------------------------------- | ------ | ---- |
| [ ] | Onboarding de cliente          | Checklist dos primeiros dias de um cliente novo | K      | 5    |
| [ ] | Acompanhamento / qualidade     | Conferência diária do que foi publicado         | K      | 4    |
| [ ] | Academy (base de conhecimento) | Processos e treinamentos da equipe              | K      | 5    |
| [ ] | Reuniões e atas                | Com Google Agenda                               | K      | 5    |

## 20. IA / assistente

| ✅  | Função                  | O que faz                                      | Origem | Fase |
| --- | ----------------------- | ---------------------------------------------- | ------ | ---- |
| [ ] | Gerar legendas          | IA sugere a copy do post                       | V FG   | 6    |
| [ ] | Buscar / sugerir pautas | IA propõe pautas a partir de datas e tema      | V FG   | 6    |
| [ ] | Assistente no chat      | "Agende os posts programados", organizar fluxo | FG     | 6    |
| [ ] | Conectar chaves de IA   | Configurar provedor/modelo por workspace       | V      | 6    |

## 21. Plataforma (preparar para vender)

| ✅  | Função                           | O que faz                                                  | Origem | Fase |
| --- | -------------------------------- | ---------------------------------------------------------- | ------ | ---- |
| [ ] | Features modulares por workspace | Ligar/desligar módulos por workspace                       | V      | 1    |
| [ ] | Planos                           | Conjuntos de features por plano                            | V      | 6    |
| [ ] | Limites por plano                | Nº de clientes, membros, armazenamento                     | V      | 6    |
| [ ] | White label completo             | Domínio próprio, app com a marca da agência                | K      | 6    |
| [ ] | Administração da plataforma      | Superadmin: workspaces, planos, uso, suporte               | V      | 6    |
| [ ] | "Entrar como workspace" (ghost)  | Suporte entra no workspace, sempre auditado **[sensível]** | V      | 6    |
| [ ] | API pública e webhooks           | Integrações externas                                       | V      | 6    |
| [ ] | Auditoria                        | Log de ações sensíveis (quem, quando, IP)                  | V      | 1/6  |

---

## Depois de validar, destravar estas decisões

Poucas coisas mudam a forma de construir e precisam de resposta antes do código:

- [ ] **Idioma no código/banco** — inglês ou português nos nomes de tabela/campo.
- [ ] **O estúdio de arte com IA** entra cedo (fase 4) ou fica para o fim (fase 6)?
- [ ] **Guardar senhas das redes do cliente** — guardar de verdade ou só referência?
- [ ] **Onde fica o vídeo/arte pesada** — Storage do Supabase, Cloudflare R2 ou S3.
- [ ] **WhatsApp** — entra na régua de notificações ou fica fora por enquanto?
- [ ] **Cores e logo da Virtù** — para já aplicar a identidade na interface.

Respondendo essas seis e marcando as funções acima, eu monto o repositório `virtu`
e começamos a construir pela fase 1.
