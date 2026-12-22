let initialization: Promise<void> | undefined;

export function initGrafanaFaro() {
  const url = (import.meta.env["VITE_FARO_URL"] as string | undefined)?.trim();

  // Impede a inicialização no servidor ou em duplicidade
  if (typeof window === "undefined" || !url || initialization) return;

  initialization = Promise.all([
    import("@grafana/faro-web-sdk"),
    import("@grafana/faro-web-tracing"),
  ]).then(([faroSdk, faroTracing]) => {
    faroSdk.initializeFaro({
      url,
      app: {
        name: "portfolio-qa", // Nome cadastrado no Grafana Cloud
        version: "1.0.0", // Versão da aplicação
        environment: "production", // Ambiente monitorado
      },
      instrumentations: [
        ...faroSdk.getWebInstrumentations(), // Logs, erros e métricas
        new faroTracing.TracingInstrumentation(), // Rastreamento HTTP
      ],
    });
  }).catch((error: unknown) => {
    initialization = undefined; // Permite uma nova tentativa
    console.warn("Grafana Faro could not be initialized.", error);
  });
}