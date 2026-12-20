# Portfólio de QA e laboratório bancário

Aplicação React 19 + TypeScript, usando TanStack Start e Vite. Todo o laboratório é fictício e roda em memória React. Não há banco real, contas reais, backend ou persistência. Recarregar a página reinicia os dados.

## Executar localmente

Requisitos: Bun instalado e uma versão atual do navegador.

```sh
bun install
bun run dev --host 0.0.0.0 --port 8080
```

Abra http://localhost:8080. Para verificar a lógica:

```sh
bun run test
```

Para gerar a aplicação de produção: `bun run build`. A publicação gerenciada acontece pelo Lovable.

## Estrutura

- `src/routes/index.tsx`: página principal e metadados.
- `src/routes/__root.tsx`: documento HTML, fontes e estilos globais.
- `src/components/career-timeline.tsx`: linha do tempo e cards.
- `src/components/bank-lab.tsx`: login, recuperação, painel e extrato simulados.
- `src/components/qa-documentation.tsx`: seis documentos expansíveis.
- `src/data/career.ts`: campos editáveis dos marcos de carreira.
- `src/data/documentation.ts`: requisitos, 20 casos Gherkin, 11 reportes e três relatórios.
- `src/lib/bank.ts`: regras deliberadamente defeituosas, com comentários OWASP Top 10 (2021).
- `src/test/bank.test.ts`: regressão que preserva os defeitos do exercício.
- `src/styles.css`: identidade visual e adaptação para celular.

## Personalização

Preencha o nome, descrição e URL de foto de cada marco em `src/data/career.ts`. Os textos iniciais são indicações de preenchimento, não fatos da trajetória. Não foram inventados empresas, cargos ou experiências.

## Laboratório

Credenciais **fictícias e públicas**: `admin` / `admin` ou `qa` / `teste123`. Conta própria: `0001`; outra conta: `0002`. Saldo inicial: R$ 1.000,00. Use “Reiniciar laboratório” entre casos.

Falhas deliberadas: saque maior que saldo; valores negativos e zero; centavos truncados; extrato sem última operação; recuperação que revela senha; enumeração de usuários; tentativas ilimitadas; credenciais fictícias no código; conta alheia sem verificação. Os testes de regressão confirmam essas falhas; os cenários Gherkin descrevem o resultado seguro esperado. Esses dois objetivos são diferentes.

As mensagens, credenciais, contas e relatórios são apenas educacionais. Os relatórios de estimativa e conclusão contêm datas, custos, papéis e métricas ilustrativos; não são registros reais de execução.

**Não reutilize estas regras para autenticação, dinheiro ou dados reais.** Não há execução de entrada como HTML, acesso externo ou endpoint vulnerável.
