# Grafana + Loki + Alloy

Ambiente local de observabilidade para centralização, armazenamento, consulta e visualização de logs de aplicações.

## 1. Arquitetura

```mermaid
flowchart LR
    A[Aplicação Python] --> B[app.log]
    B --> C[Grafana Alloy]
    C --> D[Grafana Loki]
    E[Portfólio no navegador] --> F[Vite /loki proxy]
    F --> D
    D --> G[Grafana]
```

## 2. Tecnologias e acessos

| Tecnologia | Versão utilizada | Endereço | Finalidade |
|---|---|---|---|
| Docker | 29.10.1 | — | Execução dos contêineres |
| Grafana | 13.4.0 | http://localhost:3000 | Visualização e consultas |
| Loki | 3.7.0 | http://localhost:3100 | Armazenamento e consulta de logs |
| Alloy | 1.19.2 | http://localhost:12345 | Coleta e envio dos logs |
| Python | 3.x | — | Geração de logs de teste |

## 3. Estrutura do projeto

```text
grafana-loki/
├── alloy/
│   └── config.alloy
├── app/
│   └── main.py
├── grafana/
├── logs/
│   └── app.log
├── loki/
│   └── loki-config.yml
├── docker-compose.yml
└── README.md
```

No projeto principal, a telemetria do navegador está em `src/lib/portfolio-telemetry.ts` e é inicializada pelo componente raiz da aplicação. O proxy `/loki` está configurado em `vite.config.ts` para encaminhar ao Loki local e evitar dependência de CORS no navegador.

## 4. Inicialização do ambiente

Abra o Docker Desktop e execute os comandos abaixo no PowerShell.

```powershell
cd $HOME\Desktop\grafana-loki # Acessa a pasta do projeto
docker --version # Verifica a versão do Docker
docker compose version # Verifica a versão do Docker Compose
docker compose up -d # Inicializa todos os serviços em segundo plano
docker compose ps # Verifica o estado dos contêineres
```

Os três serviços devem apresentar status `Up`.

## 5. Gerenciamento dos contêineres

```powershell
docker compose up -d loki # Inicializa o Loki
docker compose up -d grafana # Inicializa o Grafana e suas dependências
docker compose up -d alloy # Inicializa o Alloy e suas dependências
docker compose stop # Para todos os serviços sem remover os contêineres
docker compose start # Inicia os contêineres existentes
docker compose restart # Reinicia todos os serviços
docker compose restart alloy # Reinicia apenas o Alloy
docker compose config -q # Valida a sintaxe do Docker Compose
docker compose up -d # Aplica alterações no Compose, recriando serviços quando necessário
docker compose down # Remove contêineres e rede, preservando os volumes nomeados
docker stats --no-stream # Exibe consumo de CPU e memória dos contêineres
docker volume ls # Lista os volumes Docker
```

**Atenção:** `docker compose down -v` remove os volumes do projeto, incluindo logs armazenados, configurações e dashboards. Não utilize esse comando na rotina normal.

## 6. Validação dos serviços

```powershell
curl.exe -i http://localhost:3100/ready # Verifica a disponibilidade do Loki
curl.exe -i http://localhost:3000/api/health # Verifica a saúde do Grafana
curl.exe -i http://localhost:12345/-/ready # Verifica a disponibilidade do Alloy
docker compose exec grafana curl -i --max-time 10 http://loki:3100/ready # Testa a comunicação Grafana-Loki
docker compose exec grafana curl -i --max-time 10 http://loki:3100/loki/api/v1/labels # Testa a API de rótulos do Loki
```

No Alloy, abra a interface web e confirme que `loki.source.file.app_logs` e `loki.write.local` estão Healthy. Esse status sozinho não comprova a entrega dos logs; valide também pelo Explore.

## 7. Gerar e visualizar logs locais

```powershell
python app/main.py # Gera cinco logs de teste no arquivo app.log
Get-Content logs/app.log -Encoding UTF8 # Exibe os logs com os caracteres especiais corretos
Get-Content logs/app.log -Tail 20 -Encoding UTF8 # Exibe as últimas 20 linhas
Get-Content logs/app.log -Tail 10 -Wait -Encoding UTF8 # Acompanha os novos registros em tempo real
```

Pressione `Ctrl+C` para interromper o acompanhamento. Execute o script novamente para acrescentar novos registros.

## 7.1. Monitoramento do portfólio no navegador

O portfólio envia eventos do navegador para o Loki pelo proxy `/loki` do servidor de desenvolvimento do Vite. Os eventos registrados são:

- visualização de página;
- cliques;
- navegação;
- foco e alteração de campos, sem registrar valores;
- teclas especiais ou substituídas por `[character]`, sem registrar conteúdo digitado;
- posição de scroll;
- chamadas de rede feitas com `fetch` ou `XMLHttpRequest`, incluindo método, URL, status e duração;
- mensagens do console;
- mudanças de visibilidade da página;
- erros da janela;
- rejeições não tratadas.

A instrumentação não captura automaticamente senhas, valores digitados ou conteúdo de campos. Os eventos são agrupados em lotes e enviados ao Loki sem alterar a aparência ou o fluxo da interface. A falha de envio de telemetria não deve interromper ou alterar a navegação do portfólio.

## 7.2. Logs de contêineres Docker

O Alloy pode descobrir contêineres Docker por meio do socket `/var/run/docker.sock` e coletar seus logs. A configuração inclui descoberta Docker e um rótulo `container` derivado do nome do contêiner.

Depois de recriar o Alloy, consulte os contêineres descobertos no Loki:

```logql
{container=~".+"}
```

Para um contêiner específico, use o nome exibido pelos rótulos disponíveis no Loki:

```logql
{container="loki"}
```

Os nomes podem variar conforme o ambiente Docker. Consulte os rótulos disponíveis em **Explore** ou pela API de rótulos do Loki:

```powershell
curl.exe http://127.0.0.1:3100/loki/api/v1/labels
```

O socket Docker concede ao Alloy acesso ao daemon Docker; utilize essa montagem apenas em ambientes locais ou controlados.

No terminal do projeto principal, inicie o portfólio e abra a porta informada pelo Vite:

```powershell
cd C:\Users\blima\Desktop\linha\protifolio
npm run dev -- --host 127.0.0.1
```

O proxy encaminha `/loki/api/v1/push` para `http://127.0.0.1:3100`. Se o Vite mudar de porta por ocupação das portas anteriores, utilize a porta exibida no terminal (por exemplo, `8082`) e mantenha o servidor aberto.

Para consultar os eventos do navegador no Grafana:

1. Abra o Grafana em http://localhost:3000.
2. Acesse **Explore**, selecione a fonte Loki e use o modo **Code**.
3. Configure o intervalo como **Last 5 minutes**.
4. Execute:

```logql
{app="portfolio"}
```

Para acompanhar novos eventos em tempo real:

1. Clique em **Run query**.
2. Ative o modo **Live** no Explore.
3. Abra ou atualize a porta do portfólio no navegador.
4. Navegue e clique na interface.

Os eventos aparecerão com `source="browser"`, `environment="development"` e o rótulo `app="portfolio"`. O modo Live depende de novos eventos chegando ao Loki; registros anteriores continuam disponíveis por meio do intervalo histórico.

Para visualizar também os logs coletados por arquivo:

```logql
{filename=~".+"}
```

Para visualizar todos os streams que possuem o rótulo `app`:

```logql
{app=~".+"}
```

O filtro `{app="meu-software"}` mostra somente os logs desse laboratório e não inclui os eventos do portfólio nem logs de outros aplicativos.

### Consultas para visualizar os principais tipos de dados ao mesmo tempo

No Grafana, crie três queries separadas no mesmo Explore ou painel Logs e execute todas simultaneamente:

**Query A — logs coletados de arquivos:**

```logql
{filename=~".+"}
```

**Query B — logs dos contêineres Docker:**

```logql
{container=~".+"}
```

**Query C — streams identificados pelo rótulo `app`:**

```logql
{app=~".+"}
```

Configuração no Explore:

1. Selecione a fonte Loki e use o modo **Code**.
2. Adicione a primeira query e selecione o rótulo **A**.
3. Clique em **Add query** e configure as queries **B** e **C** acima.
4. Configure um intervalo curto, como **Last 5 minutes**.
5. Clique em **Run queries**.

Em um painel de dashboard, use o tipo **Logs** e adicione essas três queries ao painel. O Grafana pode mostrar os resultados separadamente por query; o Live tail de múltiplas queries não garante um fluxo único e totalmente intercalado. Elas não representam uma união LogQL única: são três consultas executadas pelo Grafana no mesmo painel.

## 8. Acessar o Grafana

1. Abra http://localhost:3000.
2. Entre com o usuário `admin` e a senha cadastrada no primeiro acesso.
3. Em **Connections > Data sources**, confirme a fonte Loki.
4. Configure a URL `http://loki:3100` e **No authentication**, se ainda não configurada.
5. Clique em **Save & test**.
6. Acesse **Explore**, selecione Loki e utilize o modo **Code**.
7. Escolha o intervalo de tempo e clique em **Run query**.

Não utilize `localhost:3100` como URL da fonte de dados: dentro do Grafana, localhost aponta para o próprio contêiner.

## 9. Consultas LogQL

### Consultas básicas

```logql
{app="meu-software"} # Todos os logs da aplicação
```

```logql
{app="meu-software", environment="development"} # Logs do ambiente de desenvolvimento
```

```logql
{app="meu-software"} |= "ERROR" # Linhas que contêm ERROR
```

```logql
{app="meu-software"} |= "WARNING" # Linhas que contêm WARNING
```

```logql
{app="meu-software"} |= "CRITICAL" # Linhas que contêm CRITICAL
```

```logql
{app="meu-software"} |= "INFO" # Linhas que contêm INFO
```

```logql
{app="meu-software"} |= "DEBUG" # Linhas que contêm DEBUG
```

### Filtros avançados

```logql
{app="meu-software"} != "DEBUG" # Exclui linhas que contêm DEBUG
```

```logql
{app="meu-software"} |~ "ERROR|CRITICAL" # Busca ERROR ou CRITICAL por expressão regular
```

```logql
{app="meu-software"} !~ "DEBUG|INFO" # Exclui linhas que correspondem à expressão regular
```

```logql
{app="meu-software"} |= "ERROR" |= "banco" # Busca linhas que contêm ambos os textos
```

```logql
{app="meu-software"} |~ "(?i)falha" # Busca falha sem distinguir maiúsculas de minúsculas
```

### Extração do nível de log

O formato atual é texto separado por ` | `. Utilize o parser pattern para extrair campos:

```logql
{app="meu-software"} | pattern "<data> | <nivel> | <mensagem>" | nivel="ERROR" # Filtra pelo campo de nível extraído
```

### Métricas e dashboards

```logql
sum(count_over_time({app="meu-software"}[5m])) # Total de logs em uma janela de 5 minutos
```

```logql
sum(count_over_time({app="meu-software"} |= "ERROR" [5m])) # Total de linhas com ERROR em 5 minutos
```

```logql
sum(count_over_time({app="meu-software"} |~ "ERROR|CRITICAL" [1h])) # Total de erros e falhas críticas em 1 hora
```

```logql
sum(rate({app="meu-software"}[5m])) # Taxa média de logs por segundo nos últimos 5 minutos
```

```logql
sum by (nivel) (count_over_time({app="meu-software"} | pattern "<data> | <nivel> | <mensagem>" [5m])) # Agrupa a quantidade de registros por nível
```

Essas consultas de métricas podem ser utilizadas em painéis Time series e Stat. Uma consulta sem eventos pode retornar ausência de dados em vez de zero. Os filtros de texto procuram ocorrências em toda a linha; o parser pattern permite uma seleção mais precisa do nível.

### Operadores

| Operador | Finalidade |
|---|---|
| `=` | Rótulo ou campo igual ao valor |
| `!=` | Rótulo diferente ou exclusão de texto, conforme a posição |
| `=~` | Correspondência de rótulo por regex |
| `!~` | Exclusão por regex |
| `\|=` | Inclusão de texto na linha |
| `\|~` | Correspondência de texto por regex |
| `\| pattern` | Extração de campos com um padrão |
| `count_over_time` | Contagem de registros em uma janela |
| `rate` | Taxa de registros por segundo |

## 10. Troubleshooting

### Consultar os logs da infraestrutura

```powershell
docker compose logs --tail 50 loki # Exibe os últimos 50 registros do Loki
docker compose logs --tail 50 grafana # Exibe os últimos 50 registros do Grafana
docker compose logs --tail 50 alloy # Exibe os últimos 50 registros do Alloy
docker compose logs -f --tail 20 alloy # Acompanha os novos logs do Alloy
docker compose logs --since 10m # Exibe os logs dos serviços nos últimos 10 minutos
docker compose exec alloy ls -l /var/log/app # Verifica os arquivos de logs visíveis ao Alloy
```

### Erro de permissão do Loki

Se aparecer `mkdir /tmp/loki/chunks: permission denied`, utilize a correção já aplicada no laboratório:

```powershell
docker compose stop loki # Interrompe o Loki
docker run --rm -v grafana-loki_loki-data:/data alpine chown -R 10001:10001 /data # Corrige a propriedade do volume
docker compose up -d loki # Inicializa novamente o Loki
curl.exe http://localhost:3100/ready # Verifica se o Loki está pronto
```

O nome do volume acima corresponde ao projeto atual. Confirme com `docker volume ls` se mudar o nome da pasta ou do projeto Compose.

### Save & test fica carregando

- Confirme a URL interna `http://loki:3100`.
- Execute os testes de conectividade da seção 6.
- Recarregue o navegador com `Ctrl+F5` e teste novamente.
- Consulte os logs do Grafana caso o problema persista.

### Nenhum log encontrado

- Confirme que os três serviços estão em execução.
- Confirme que `logs/app.log` possui registros e está visível no Alloy.
- Confirme os componentes Healthy na interface do Alloy.
- Verifique o intervalo de tempo no Explore e o rótulo `app`.
- Gere novos logs e repita a consulta.

## 11. Boas práticas e limitações

- Não registre senhas, tokens, credenciais ou dados pessoais desnecessários.
- Utilize rótulos de baixa cardinalidade, como aplicação e ambiente. Evite IDs únicos como rótulos.
- Preserve os volumes para manter os dados entre reinicializações.
- O timestamp exibido pelo Loki neste laboratório corresponde à coleta; a data original está no texto do log. Para usar a data do evento como timestamp, configure processamento no Alloy.
- Logs estruturados em JSON, retenção, rotação, dashboards e alertas são evoluções futuras do laboratório.
- O ambiente atual é local, com portas vinculadas a 127.0.0.1 e sem autenticação no Loki. Para produção, configure autenticação, TLS, controle de acesso, retenção, backups e dimensionamento.

## 12. Referências oficiais

- [Grafana](https://grafana.com/docs/grafana/latest/)
- [Grafana Loki](https://grafana.com/docs/loki/latest/)
- [Grafana Alloy](https://grafana.com/docs/alloy/latest/)
- [LogQL](https://grafana.com/docs/loki/latest/query/)
- [Docker Compose](https://docs.docker.com/compose/)
