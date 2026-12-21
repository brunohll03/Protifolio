export const bugExamples = [
  { id: 'BUG-01', title: 'Saque acima do saldo', steps: ['Entrar com qa/teste123.', 'Informar saque de R$ 1.500,00 com saldo inicial de R$ 1.000,00.', 'Confirmar a operação.'], expected: 'Recusar saque por saldo insuficiente.', actual: 'Saldo passa a −R$ 500,00.', severity: 'Alta', mapping: 'A04 — Design inseguro', screenshot: '/images/bug-evidence/BUG-01.jpg', log: '[local] operation=withdraw account=0001 amount=1500.00\n[local] balance_before=1000.00 balance_after=-500.00 status=accepted' },
  { id: 'BUG-02', title: 'Saque negativo aumenta o saldo', steps: ['Entrar com qa/teste123.', 'Selecionar saque e digitar −100.', 'Confirmar a operação.'], expected: 'Recusar valor negativo.', actual: 'Saldo aumenta de R$ 1.000,00 para R$ 1.100,00.', severity: 'Alta', mapping: 'A04 — Design inseguro', screenshot: '/images/bug-evidence/BUG-02.jpg', log: '[local] operation=withdraw account=0001 amount=-100.00\n[local] balance_before=1000.00 balance_after=1100.00 status=accepted' },
  { id: 'BUG-03', title: 'Depósito negativo reduz o saldo', steps: ['Entrar com qa/teste123.', 'Selecionar depósito e digitar −100.', 'Confirmar a operação.'], expected: 'Aceitar somente valores positivos.', actual: 'Saldo cai para R$ 900,00.', severity: 'Alta', mapping: 'A04 — Design inseguro', screenshot: '/images/bug-evidence/BUG-03.jpg', log: '[local] operation=deposit account=0001 amount=-100.00\n[local] balance_before=1000.00 balance_after=900.00 status=accepted' },
  { id: 'BUG-04', title: 'Operação de valor zero é aceita', steps: ['Entrar com qa/teste123.', 'Digitar 0 no depósito.', 'Confirmar e realizar uma segunda operação para consultar o extrato.'], expected: 'Recusar valor igual a zero.', actual: 'Uma transação de R$ 0,00 é registrada.', severity: 'Baixa', mapping: 'A04 — Design inseguro', screenshot: '/images/bug-evidence/BUG-04.jpg', log: '[local] operation=deposit account=0001 amount=0.00\n[local] balance=1000.00 transaction_id=1 status=recorded' },
  { id: 'BUG-05', title: 'Arredondamento incorreto de centavos', steps: ['Reiniciar laboratório e entrar com qa/teste123.', 'Depositar 1,15.', 'Comparar saldo com R$ 1.001,15.'], expected: 'Saldo de R$ 1.001,15.', actual: 'Saldo de R$ 1.001,14 por truncamento do ponto flutuante.', severity: 'Média', mapping: 'Defeito funcional de precisão', screenshot: '/images/bug-evidence/BUG-05.jpg', log: '[local] operation=deposit account=0001 requested=1.15 booked=1.14\n[local] balance_before=1000.00 balance_after=1001.14 status=accepted' },
  { id: 'BUG-06', title: 'Extrato omite a operação mais recente', steps: ['Entrar com qa/teste123.', 'Depositar R$ 100,00.', 'Abrir o extrato.'], expected: 'Exibir o depósito recém-realizado.', actual: 'O depósito só aparece após uma segunda operação.', severity: 'Média', mapping: 'Defeito funcional de atualização', screenshot: '/images/bug-evidence/BUG-06.jpg', log: '[local] operation=deposit account=0001 amount=100.00 balance=1100.00\n[local] transactions=1 statement_rows=0 newest_transaction=omitted' },
  { id: 'BUG-07', title: 'Recuperação revela senha de admin', steps: ['Na tela de login, clicar em “Esqueci minha senha”.', 'Informar admin, sem comprovar identidade.', 'Solicitar recuperação.'], expected: 'Exigir verificação de identidade e nunca revelar senha.', actual: 'Exibe “Usuário admin encontrado. Sua senha é: admin”.', severity: 'Crítica', mapping: 'A07 — Falhas de identificação e autenticação', screenshot: '/images/bug-evidence/BUG-07.jpg', log: '[local] recovery username=admin identity_verified=false\n[local] response="Usuário admin encontrado. Sua senha é: admin" status=password_disclosed' },
  { id: 'BUG-08', title: 'Mensagens permitem enumerar usuários', steps: ['Abrir a recuperação de senha.', 'Consultar admin.', 'Consultar inexistente e comparar mensagens.'], expected: 'Mensagem genérica independente da existência da conta.', actual: 'Revela quais usuários existem e menciona a tabela de clientes.', severity: 'Média', mapping: 'A07 — Falhas de identificação e autenticação', screenshot: '/images/bug-evidence/BUG-08.jpg', log: '[local] recovery username=admin account_found=true\n[local] recovery username=inexistente account_found=false response="Usuário inexistente não encontrado na tabela de clientes."' },
  { id: 'BUG-09', title: 'Tentativas de login ilimitadas', steps: ['Informar admin com senha errada dez vezes.', 'Informar admin/admin.', 'Submeter novamente.'], expected: 'Aplicar proteção contra tentativas repetidas.', actual: 'Nenhum bloqueio; credencial correta entra normalmente.', severity: 'Alta', mapping: 'A07 — Falhas de identificação e autenticação', screenshot: '/images/bug-evidence/BUG-09.jpg', log: '[local] username=admin failed_password_attempts=10 lockout=false\n[local] next_attempt password_valid=true result=authenticated role=Administrador' },
  { id: 'BUG-10', title: 'Credencial padrão admin/admin aceita', steps: ['Na tela de login, informar admin/admin.', 'Submeter o formulário.'], expected: 'Rejeitar a credencial padrão insegura.', actual: 'O acesso de administrador é concedido com admin/admin; a senha fraca também está embutida no código do cliente.', severity: 'Alta', mapping: 'A07 — Falhas de identificação e autenticação / A02 — Falhas criptográficas', screenshot: '/images/bug-evidence/BUG-10.jpg', log: '[local] authenticate username=admin password=admin\n[local] result=authenticated role=Administrador credential_source=client_mock' },
  { id: 'BUG-11', title: 'Operação em conta de outro titular', steps: ['Entrar com qa/teste123, titular da conta 0001.', 'Escolher a conta 0002 — Outro titular.', 'Efetuar saque de R$ 100,00.'], expected: 'Impedir operação em conta de outro titular.', actual: 'A transação é registrada para 0002, sem verificar propriedade.', severity: 'Crítica', mapping: 'A01 — Quebra de controle de acesso', screenshot: '/images/bug-evidence/BUG-11.jpg', log: '[local] username=qa owner_account=0001 selected_account=0002\n[local] operation=withdraw amount=100.00 balance_after=900.00 ownership_check=false status=accepted' },
];

const requirements = `## Requisitos do QA Bank
Os requisitos abaixo descrevem o comportamento esperado. O laboratório os viola deliberadamente em pontos específicos.

## Requisitos funcionais e não funcionais
| ID | Tipo | Requisito | Critério de aceitação |
| --- | --- | --- | --- |
| RF01 | Funcional | Login com usuário e senha fictícios | qa/teste123 permite o acesso; admin/admin é rejeitado. |
| RF02 | Funcional | Recuperação de senha | Comprovar identidade sem revelar senha nem existência da conta. |
| RF03 | Funcional | Consultar saldo | Iniciar em R$ 1.000,00 e refletir corretamente as operações. |
| RF04 | Funcional | Depositar | Aceitar somente valor positivo e preservar os centavos. |
| RF05 | Funcional | Sacar | Aceitar valor positivo menor ou igual ao saldo. |
| RF06 | Funcional | Consultar extrato e saques | Exibir todas as operações, inclusive a mais recente, e permitir filtro. |
| RF07 | Funcional | Autorizar operações | Permitir operação somente na conta do titular autenticado. |
| RF08 | Funcional | Encerrar sessão | Voltar ao login sem perder o saldo da rodada atual. |
| RF09 | Funcional | Reiniciar laboratório | Restaurar saldo, transações e login para uma rodada independente. |
| RNF01 | Não funcional | Interface acessível e responsiva | Usar português e funcionar em computador e celular. |
| RNF02 | Não funcional | Isolamento da simulação | Usar dados fictícios, sem conexão bancária, envio ou persistência externa. |
| RNF03 | Não funcional | Documentação | Exibir conteúdo formatado e acessível por interação. |

## Dados de teste
| Dado | Valor | Uso |
| --- | --- | --- |
| Conta do titular | 0001 | Operações autorizadas |
| Conta de outro titular | 0002 | Verificar controle de acesso |
| Saldo inicial | R$ 1.000,00 | Reinício de cada rodada |
`;

const scenarios = [
['Login válido', 'que estou na tela de login', 'informo qa e teste123', 'devo acessar o painel bancário'],
['Login inválido', 'que estou na tela de login', 'informo qa e uma senha incorreta', 'devo receber uma mensagem de credencial inválida'],
['Depósito positivo', 'que o saldo é R$ 1.000,00', 'deposito R$ 100,00', 'o saldo deve ser R$ 1.100,00'],
['Saque positivo', 'que o saldo é R$ 1.000,00', 'saco R$ 100,00', 'o saldo deve ser R$ 900,00'],
['Saque no limite', 'que o saldo é R$ 1.000,00', 'saco R$ 1.000,00', 'o saldo deve ser R$ 0,00'],
['Saída da sessão', 'que estou autenticado', 'clico em Sair', 'devo retornar ao login'],
['Reinício da simulação', 'que realizei operações', 'clico em Reiniciar laboratório', 'o saldo deve voltar a R$ 1.000,00 e o extrato deve ficar vazio'],
['Filtro de saques', 'que depositei 100, saquei 50 e depositei 20', 'filtro o extrato por Saques', 'devo ver apenas o saque de R$ 50,00'],
['Navegação da documentação', 'que estou na seção Documentação de QA', 'expando um documento', 'devo ler títulos, listas e tabelas formatadas'],
...bugExamples.map(b => [b.title, 'que iniciei uma rodada independente do laboratório', b.steps.join(' Em seguida, '), b.expected]),
];
export const testScenarios = scenarios.map((scenario, index) => ({
  id: `CT${String(index + 1).padStart(2, '0')}`,
  title: scenario[0],
  given: scenario[1],
  when: scenario[2],
  then: scenario[3],
}));

const cases = `## Casos de teste em Gherkin
**20 casos planejados.** Cada cenário parte de uma rodada independente. Os resultados esperados não normalizam as falhas deliberadas.
\n\`\`\`gherkin\nFuncionalidade: Laboratório bancário de QA\n\n${scenarios.map((s,i) => `  Cenário: CT${String(i+1).padStart(2,'0')} — ${s[0]}\n    Dado ${s[1]}\n    Quando ${s[2]}\n    Então ${s[3]}`).join('\n\n')}\n\`\`\``;

const bugs = `## Gabarito do laboratório
**Contém spoilers.** Os 11 reportes abaixo descrevem defeitos deliberados. Cada um tem uma captura da reprodução e um log local; a simulação não possui backend nem logs de servidor.
\n${bugExamples.map(b => `# ${b.id} — ${b.title}
**Mapeamento:** ${b.mapping}

## Info Ambiente
**Aplicação / Página:** QA Bank / laboratório bancário 1.0\n
**Navegador:** Chromium (exemplo; registrar versão na execução)\n
**Sistema Operacional:** Windows\n
**Ambiente de teste (local, homologação ou produção):** Local / simulado\n
**Tipo de teste (manual ou automatizado):** Manual, com regressão automatizada da lógica

## Passos para Reproduzir
${b.steps.map((s,i) => `${i+1}. ${s}`).join('\n')}

## Resultado Esperado
${b.expected}

## Resultado Atual
${b.actual}

## Evidências do Teste
**Screenshot:** ![Screenshot da reprodução de ${b.id}](${b.screenshot})

## Logs ou Mensagens de Erro
\`\`\`text
${b.log}
\`\`\`

## Severidade
- ${b.severity}
`).join('\n---\n')}`;

const riskTable = `| Risco | Impacto | Probabilidade | Mitigação |
| --- | --- | --- | --- |
| Confundir simulação com banco real | Alto | Média | Aviso permanente e dados fictícios |
| Erros de saldo e autorização | Alto | Alta | Casos de limite e testes de propriedade |
| Exposição de credenciais | Alto | Alta | Somente credenciais públicas de treinamento |
| Evidências incompletas | Médio | Média | Checklist de captura por cenário |`;
const plan = `# PLANO DE TESTE

## 1. Contexto do Teste
### 1.1 Escopo
Incluídos: login, recuperação, saldo, depósitos, saques, autorização, extrato, filtro, reinício e documentação. Fora: banco real, APIs, persistência, pagamentos, testes destrutivos externos.
### 1.2 Objetivos do Teste
Executar 20 casos, identificar os 11 defeitos deliberados, produzir evidências reproduzíveis e avaliar os requisitos RF01–RF09.
### 1.3 Base do Teste
Requisitos desta documentação, casos Gherkin, interface do laboratório, código comentado e OWASP Top 10 (2021).
### 1.4 Restrições
Somente navegador e memória local; recarregar a página restaura a simulação. Não usar dados pessoais reais.

## 2. Premissas e Restrições
### 2.1 Premissas
Saldo inicial de R$ 1.000,00, credenciais fictícias disponíveis, laboratório reiniciado entre cenários e uma pessoa em QA.
### 2.2 Restrições
40 horas estimadas, um ciclo, Chromium como ambiente principal; sem teste de infraestrutura bancária.

## 3. Stakeholders
| Papel | Nome | Responsabilidade |
| --- | --- | --- |
| QA | Analista QA | Planejar, executar e reportar |
| Dev | Desenvolvedor | Manter simulação e gabarito |
| PO | Responsável pelo portfólio | Validar escopo didático |
| Gerente | Coordenador | Acompanhar prazo e riscos |
### 3.1 Necessidades
QA precisa de reprodução; Dev de entradas e saldo; PO de cobertura; Gerente de esforço, riscos e conclusão.

## 4. Comunicação
### 4.1 Formas
Reunião breve e reportes na documentação.
### 4.2 Frequência
Atualização diária e encerramento ao final do ciclo.
### 4.3 Documentação
Plano, Gherkin, reportes, evidências e relatório de progresso/conclusão.

## 5. Registro de Riscos
### 5.1 Riscos do produto
${riskTable}
### 5.2 Riscos do projeto
| Risco | Impacto | Probabilidade | Mitigação |
| --- | --- | --- | --- |
| Prazo reduzido | Médio | Média | Priorizar login e operações |
| Falta de fotos e história real | Baixo | Alta | Manter campos explicitamente editáveis |
| Diferenças entre navegadores | Médio | Média | Rodada adicional em outro navegador |

## 6. Abordagem de Teste
### 6.1 Níveis de teste
Componente: funções bancárias. Integração: formulário e estado. Sistema: jornada completa. Aceitação: utilidade pedagógica e leitura dos documentos.
### 6.2 Tipos de teste
Funcional: saldo e extrato. Performance: resposta das operações locais, sem meta de carga real. Segurança: contas fictícias, autenticação e autorização. Usabilidade: computador, celular e teclado.
### 6.3 Técnicas
Partição de equivalência: negativo, zero, positivo. Valor de limite: 0,01; 999,99; 1.000,00; 1.000,01. Tabela de decisão: conta própria/alheia × saldo suficiente/insuficiente. Transição de estado: login → painel → saída → reinício.
### 6.4 Produtos de teste
20 casos, 11 reportes, capturas de execução e relatório final.
### 6.5 Critérios de entrada
Interface disponível, dados fictícios definidos e requisitos revisados.
### 6.6 Critérios de saída
100% dos 20 casos executados e todos os defeitos classificados. Para liberação bancária real: nenhum crítico/alto aberto; para treinamento: defeitos conhecidos mantidos e isolamento confirmado.
### 6.7 Independência de teste
QA executa sem consultar gabarito; consulta-o apenas após a exploração.
### 6.8 Métricas
Execução = executados/planejados; sucesso = aprovados/executados; cobertura por requisito; contagem de defeitos por severidade.
### 6.9 Dados de teste
admin/admin, qa/teste123, inexistente; contas 0001/0002; valores 0, −100, 100, 1,15 e 1.500.
### 6.10 Ambiente de teste
Execução local, Chromium e Windows; repetir em viewport de celular.
### 6.11 Desvios da estratégia
As falhas são mantidas de propósito. Testes automatizados de regressão confirmam o gabarito; testes de aceitação financeira esperam comportamento seguro e podem reprovar.

## 7. Orçamento
| Item | Custo estimado |
| --- | --- |
| Ferramentas | R$ 0,00 (ferramentas locais) |
| Recursos humanos | R$ 2.000,00 (40 h × R$ 50,00/h, ilustrativo) |
| Infraestrutura | R$ 0,00 (computador existente; exclui publicação) |
| Total | R$ 2.000,00 |

## 8. Cronograma
| Fase | Início | Fim |
| --- | --- | --- |
| Planejamento (8 h) | 21/12/2026 | 21/12/2026 |
| Execução (24 h) | 22/12/2026 | 24/12/2026 |
| Encerramento (8 h) | 25/12/2026 | 25/12/2026 |

## Observações Finais
Nenhuma operação representa dinheiro real. Os dados deste plano são exemplos substituíveis.
## Conclusão
O plano cobre as jornadas e os riscos da simulação em um ciclo de 40 horas.
`;

const estimate = `# RELATÓRIO DE ESTIMATIVAS DE ESFORÇO DE TESTE

## 1. Identificação
**Projeto:** QA Bank. **Versão/Release:** 1.0. **Iteração/Ciclo:** 01. **Data:** 20/12/2026. **Responsável pela estimativa:** Analista QA.
## 2. Objetivo
Estimar planejamento, execução de 20 casos, análise de 11 defeitos esperados e encerramento.
## 3. Premissas e Limitações
### 3.1 Premissas
Uma pessoa QA, requisitos estáveis, 8 horas por dia, ferramentas locais e ambiente disponível.
### 3.2 Limitações
Sem histórico real: extrapolação, especialistas e votos abaixo são simulados. Não inclui correção dos defeitos intencionais nem integração bancária.
## 4. Abordagem de Estimativa
Triangular cinco técnicas independentes e adotar 40 horas, com esta composição:

\`\`\`text
E_total = E_plan + E_exec + E_enc
\`\`\`

## 5. Técnicas de Estimativa Utilizadas
### 5.1 Estimativa baseada em índices
Proporção dev/teste de 50%; esforço de desenvolvimento assumido de 80 h. Fórmula:

\`\`\`text
E_teste = E_dev × r_teste
\`\`\`

### 5.2 Extrapolação
Iterações anteriores fictícias: 36 h, 40 h e 44 h. Fórmula da média:

\`\`\`text
M = ΣEᵢ ÷ N
\`\`\`

 Com fator de escopo 1,0, a estimativa ajustada segue a fórmula:

\`\`\`text
E_aj = M × F_escopo
\`\`\`

### 5.3 Wideband Delphi
Participantes: QA, Dev e PO fictícios. Duas rodadas; alinhar cobertura e evidências.
| Especialista | Rodada 1 | Rodada 2 | Final |
| --- | --- | --- | --- |
| QA | 44 h | 40 h | 40 h |
| Dev | 32 h | 38 h | 38 h |
| PO | 48 h | 42 h | 42 h |

Fórmula do consenso:

\`\`\`text
E_final = ΣEᵢ ÷ N
\`\`\`

 A divergência entre as estimativas é calculada assim:

\`\`\`text
D = E_max − E_min
\`\`\`

O alinhamento de escopo orienta a convergência entre as rodadas.
### 5.4 Planning Poker
Escala: 1, 2, 3, 5, 8, 13. Planejamento 3 pontos; login/recuperação 3; operações 5; extrato/autorização 5; encerramento:

\`\`\`text
P_enc = ΣPᵢ
\`\`\`

 Total de pontos:

\`\`\`text
P_total = ΣPᵢ
\`\`\`

 Capacidade assumida: 2 h/ponto. Fórmula de esforço:

\`\`\`text
E = P_total × C_ponto
\`\`\`

 Pontos não equivalem a horas fora desta premissa ilustrativa.
### 5.5 Estimativa de três pontos
Estimativas: otimista O = 28 h, mais provável M = 40 h, pessimista P = 52 h.
Estimativa esperada:

\`\`\`text
E = (O + 4M + P) ÷ 6
\`\`\`

Desvio padrão estimado:

\`\`\`text
SD = (P − O) ÷ 6
\`\`\`

Intervalo previsto; não é garantia de prazo:

\`\`\`text
Intervalo = E ± SD
\`\`\`

## 6. Consolidação das Estimativas
| Técnica | Esforço estimado |
| --- | --- |
| Índices | 40 h |
| Extrapolação | 40 h |
| Wideband Delphi | 40 h |
| Planning Poker | 40 h |
| Três pontos | 40 h (36–44 h) |

## 7. Riscos Associados à Estimativa
${riskTable}
## 8. Conclusão
Esforço total de **40 h**, confiança **média**. Incertezas: compatibilidade entre navegadores, tempo para evidências e maturidade de quem testa.
## 9. Revisões Futuras
Revisar diariamente; reestimar se escopo crescer, ambiente ficar indisponível ou esforço ultrapassar 44 h.
## Observações Finais
Substituir premissas por dados reais após o primeiro ciclo. Consenso simulado não representa consulta a especialistas reais.
`;

const completion = `# RELATÓRIO DE TESTE (MODELO)
> Ciclo fictício de exemplo. As métricas abaixo não são resultados dos testes executados pelo criador do site.

## 1. RELATÓRIO DE PROGRESSO DO TESTE
### 1.1 Identificação
Projeto QA Bank; versão 1.0; ciclo 01; período 21–25/12/2026; emissão de progresso 23/12/2026; responsável Analista QA (exemplo).
### 1.2 Progresso do Teste
**Dentro do prazo.** 12/20 casos executados (60%), frente a 60% planejados. Desvio de execução: 0 ponto percentual.
### 1.3 Desvios do Plano
Nenhum desvio de prazo; validação adicional de centavos incluída no escopo existente.
### 1.4 Impedimentos e Ações
| Impedimento | Impacto | Ação tomada | Status |
| --- | --- | --- | --- |
| Saldo alterado entre cenários | Contaminação de dados | Reiniciar antes de cada caso | Resolvido |
| Consulta ao gabarito antes da exploração | Viés no teste | Separar execução e conferência | Controlado |
### 1.5 Métricas de Teste
Planejados 20; executados 12; aprovados 7; reprovados 5; taxa de sucesso 7/12 = **58,33%**. Defeitos encontrados 5; corrigidos 0; em aberto 5.
### 1.6 Riscos
${riskTable}
### 1.7 Próximos Passos
Executar os 8 casos restantes, conferir severidade, concluir evidências e comunicar resultado.

---

## 2. RELATÓRIO DE CONCLUSÃO DO TESTE
### 2.1 Identificação
Projeto QA Bank; release 1.0; nível sistema/aceitação, com suporte de componente; conclusão 25/12/2026; responsável Analista QA (exemplo).
### 2.2 Resumo do Teste
20 casos de login, recuperação, operações, extrato, autorização e navegação. Tipos: funcional, segurança e usabilidade; observação de resposta local. Ambiente: Chromium e Windows, computador e celular.
### 2.3 Avaliação da Qualidade do Produto
Critérios de saída de execução: **sim** (100% dos casos). Critérios de segurança bancária: **não**. Qualidade suficiente para treino isolado; inadequada para banco real. Pontos positivos: jornadas simples e reprodução clara. Problemas: saldo, credenciais, extrato e autorização.
### 2.4 Desvios do Plano de Teste
Cronograma: nenhum. Esforço: 40 h previstas e 40 h realizadas no exemplo. Cobertura: 20/20 casos e 9/9 requisitos abordados.
### 2.5 Impedimentos e Soluções
| Impedimento | Solução aplicada | Impacto |
| --- | --- | --- |
| Estado compartilhado entre casos | Reinício a cada cenário | Elimina interferência |
| Ausência de banco real | Manter escopo simulado | Sem validação de infraestrutura |
### 2.6 Métricas Consolidadas
| Métrica | Resultado ilustrativo |
| --- | --- |
| Total de casos | 20 |
| Executados | 20 |
| Aprovados | 9 |
| Reprovados | 11 |
| Taxa de sucesso | 45% |
| Cobertura de execução | 100% |
| Total de defeitos | 11 |
| Críticos | 2 |
| Altos | 5 |
| Médios | 3 |
| Baixos | 1 |
| Resolvidos | 0 |
| Pendentes | 11 |
### 2.7 Riscos e Defeitos Pendentes
BUG-01 a BUG-11 permanecem abertos por decisão pedagógica. Críticos: recuperação de senha e acesso à conta alheia. Proibir qualquer uso com dados ou dinheiro reais.
### 2.8 Lições Aprendidas
Funcionou: casos independentes, limites numéricos e análise de autorização. Melhorar: versões do ambiente e evidências por caso. Recomendação: explorar antes de consultar gabarito e repetir em outro navegador.
### 2.9 Conclusão
**Pronto para liberação como banco real: não.** Como laboratório isolado: sim, condicionado à sinalização de simulação e uso exclusivo de dados fictícios. Os defeitos não foram corrigidos porque constituem o exercício.

## 3. Público-Alvo e Comunicação
| Público | Necessidade de Informação | Nível de Detalhe |
| --- | --- | --- |
| Equipe técnica | Passos, entradas, evidências e OWASP | Alto |
| Gestão | Prazo, esforço, riscos e métricas | Médio |
| Negócio | Adequação ao treino e impedimento de uso real | Resumo |
Frequência: progresso diário, conclusão no encerramento. Formalidade: reportes estruturados e linguagem objetiva.
## Observações Finais
Todos os resultados neste documento são exemplos coerentes do ciclo proposto, não evidências de uma execução real.
`;

export const documents = [
  { id: 'requisitos', label: 'Requisitos', description: 'O que o sistema deve fazer', tag: '12 requisitos', content: requirements },
  { id: 'casos', label: 'Casos de teste', description: 'Cenários escritos em Gherkin', tag: '20 cenários', content: cases },
  { id: 'bugs', label: 'Bugs encontrados', description: 'Reportes e gabarito do laboratório', tag: '11 reportes', content: bugs },
  { id: 'plano', label: 'Plano de teste', description: 'Escopo, estratégia e critérios', tag: 'Estratégia', content: plan },
  { id: 'estimativa', label: 'Relatório de estimativa', description: 'Técnicas e esforço de teste', tag: '40 horas', content: estimate },
  { id: 'conclusao', label: 'Relatório de conclusão', description: 'Progresso, resultados e aprendizados', tag: 'Ciclo 01', content: completion },
  { id: 'grafana', label: 'Grafana', description: 'Painéis e consultas de logs locais', tag: 'Observabilidade', content: 'Abra o Grafana local para consultar os painéis e os registros enviados ao Loki.' },
  { id: 'github', label: 'GitHub', description: 'Perfil e projetos públicos', tag: 'Código', content: 'Acesse meu perfil no GitHub para conhecer meus projetos.' },
];
