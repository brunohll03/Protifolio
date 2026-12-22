let initialization: Promise<void> | undefined;

export function initGrafanaFaro() {
  const url = (import.meta.env["VITE_FARO_URL"] as string | undefined)?.trim();
  if (typeof window === "undefined" || !url || initialization) return;

  initialization = Promise.all([
    import("@grafana/faro-web-sdk"),
    import("@grafana/faro-web-tracing"),
  ]).then(([faroSdk, faroTracing]) => {
    faroSdk.initializeFaro({
      url,
      app: { name: "bruno-qa-portfolio" },
      instrumentations: [
        ...faroSdk.getWebInstrumentations(),
        new faroTracing.TracingInstrumentation(),
      ],
    });
  }).catch((error: unknown) => {
    initialization = undefined;
    console.warn("Grafana Faro could not be initialized.", error);
  });
}
