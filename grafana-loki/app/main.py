import logging                              # Importa a biblioteca de geração de logs
from pathlib import Path                    # Importa o recurso de manipulação de caminhos

BASE_DIR = Path(__file__).resolve().parent.parent  # Localiza a raiz do projeto
LOG_FILE = BASE_DIR / "logs" / "app.log"     # Define o caminho do arquivo de logs

logging.basicConfig(                        # Configura a geração de logs
    filename=LOG_FILE,                      # Define o arquivo de destino
    level=logging.DEBUG,                    # Define o nível mínimo dos registros
    format="%(asctime)s | %(levelname)s | %(message)s",  # Define o formato dos logs
    encoding="utf-8"                        # Define a codificação dos caracteres
)

logging.debug("Iniciando depuração")         # Registra uma mensagem de depuração
logging.info("Aplicação inicializada")      # Registra uma informação
logging.warning("Tempo de resposta elevado") # Registra um alerta
logging.error("Falha na conexão com o banco") # Registra um erro
logging.critical("Serviço indisponível")    # Registra uma falha crítica