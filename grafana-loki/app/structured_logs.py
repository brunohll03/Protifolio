import json                                  # Importa a biblioteca de manipulação de JSON
from datetime import datetime, timezone      # Importa os recursos de data e horário
from pathlib import Path                     # Importa o recurso de manipulação de caminhos

BASE_DIR = Path(__file__).resolve().parent.parent  # Localiza a raiz do projeto
LOG_FILE = BASE_DIR / "logs" / "structured.log"   # Define o arquivo de destino

def generate_log(level, message, endpoint, method, status, duration):  # Define a função de geração de logs
    log = {                                  # Cria a estrutura do registro
        "timestamp": datetime.now(timezone.utc).isoformat(),  # Registra data e horário em UTC
        "level": level,                      # Define o nível de severidade
        "message": message,                  # Descreve o evento
        "service": "backend",                # Identifica o serviço
        "endpoint": endpoint,                # Identifica a rota da API
        "method": method,                    # Identifica o método HTTP
        "status_code": status,               # Registra o código HTTP
        "response_time_ms": duration         # Registra o tempo de resposta em milissegundos
    }

    with open(LOG_FILE, "a", encoding="utf-8") as file:  # Abre o arquivo sem apagar registros anteriores
        file.write(json.dumps(log, ensure_ascii=False) + "\n")  # Grava cada log em uma linha JSON

generate_log("INFO", "Login realizado", "/api/login", "POST", 200, 120)       # Simula login bem-sucedido
generate_log("INFO", "Usuários consultados", "/api/users", "GET", 200, 250)   # Simula uma consulta
generate_log("WARNING", "Resposta lenta", "/api/products", "GET", 200, 1800) # Simula lentidão
generate_log("ERROR", "Acesso negado", "/api/admin", "GET", 403, 90)          # Simula falha de autorização
generate_log("ERROR", "Erro interno", "/api/users", "POST", 500, 2350)        # Simula falha no backend
generate_log("CRITICAL", "Serviço indisponível", "/api/orders", "POST", 503, 5000) # Simula indisponibilidade