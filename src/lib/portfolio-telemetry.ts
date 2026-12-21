const LOKI_PUSH_URL =
  (import.meta.env["VITE_LOKI_PUSH_URL"] as string | undefined) ??
  "/loki/api/v1/push";

const MAX_BATCH_SIZE = 25;
let queue: Array<[string, string]> = [];
let flushTimer: number | undefined;
let initialized = false;

function safeText(value: string | null | undefined, maxLength = 160) {
  return (value ?? "").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

function sendEvent(event: Record<string, unknown>) {
  const timestamp = `${Date.now()}000000`;
  queue.push([timestamp, JSON.stringify({ app: "portfolio", ...event })]);

  if (queue.length >= MAX_BATCH_SIZE) {
    void flush();
  } else if (flushTimer === undefined) {
    flushTimer = window.setTimeout(() => void flush(), 250);
  }
}

async function flush() {
  if (flushTimer !== undefined) {
    window.clearTimeout(flushTimer);
    flushTimer = undefined;
  }
  if (queue.length === 0) return;

  const batch = queue;
  queue = [];
  try {
    await fetch(LOKI_PUSH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        streams: [
          {
            stream: {
              app: "portfolio",
              environment: "development",
              source: "browser",
            },
            values: batch,
          },
        ],
      }),
    });
  } catch {
    // Telemetry must never affect the portfolio experience.
  }
}

function describeTarget(target: EventTarget | null) {
  if (!(target instanceof Element)) return null;
  const element = target.closest("button,a,input,select,textarea,[role='button']") ?? target;
  const text = safeText(element.textContent);
  const ariaLabel = safeText(element.getAttribute("aria-label"));
  const id = safeText(element.id);
  const tag = element.tagName.toLowerCase();
  const href = element instanceof HTMLAnchorElement ? safeText(element.href) : undefined;
  return { tag, id: id || undefined, text: text || ariaLabel || undefined, href };
}

function describeInput(target: EventTarget | null) {
  if (!(target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement)) return null;
  return {
    tag: target.tagName.toLowerCase(),
    id: safeText(target.id) || undefined,
    name: safeText(target.name) || undefined,
    inputType: target instanceof HTMLInputElement ? target.type : undefined,
  };
}

export function initPortfolioTelemetry() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  sendEvent({ type: "page_view", url: window.location.href, title: document.title });

  document.addEventListener(
    "click",
    (event) => {
      sendEvent({
        type: "click",
        url: window.location.href,
        target: describeTarget(event.target),
      });
    },
    true,
  );

  for (const eventName of ["focusin", "change"] as const) {
    document.addEventListener(eventName, (event) => {
      sendEvent({
        type: eventName,
        url: window.location.href,
        target: describeInput(event.target),
      });
    }, true);
  }

  document.addEventListener("keydown", (event) => {
    sendEvent({
      type: "keydown",
      url: window.location.href,
      key: event.key.length === 1 ? "[character]" : event.key,
      target: describeInput(event.target),
    });
  }, true);

  let scrollTimer: number | undefined;
  window.addEventListener("scroll", () => {
    if (scrollTimer !== undefined) return;
    scrollTimer = window.setTimeout(() => {
      scrollTimer = undefined;
      sendEvent({
        type: "scroll",
        url: window.location.href,
        x: window.scrollX,
        y: window.scrollY,
      });
    }, 300);
  }, true);

  const originalFetch = window.fetch.bind(window);
  window.fetch = async (...args) => {
    const input = args[0];
    const url =
      typeof input === "string"
        ? input
        : input instanceof URL
          ? input.toString()
          : input instanceof Request
            ? input.url
            : String(input);
    const startedAt = performance.now();
    try {
      const response = await originalFetch(...args);
      if (!url.includes("/loki/api/v1/push")) {
        sendEvent({
          type: "network",
          method:
            args[1]?.method ??
            (input instanceof Request ? input.method : "GET"),
          url: safeText(url, 500),
          status: response.status,
          durationMs: Math.round(performance.now() - startedAt),
        });
      }
      return response;
    } catch (error) {
      if (!url.includes("/loki/api/v1/push")) {
        sendEvent({
          type: "network_error",
          url: safeText(url, 500),
          error: safeText(error instanceof Error ? error.message : String(error)),
        });
      }
      throw error;
    }
  };

  const consoleMethods = ["log", "info", "warn", "error", "debug"] as const;
  for (const method of consoleMethods) {
    const original = console[method].bind(console);
    console[method] = (...args: unknown[]) => {
      sendEvent({
        type: "console",
        level: method,
        message: safeText(args.map((value) => {
          if (value instanceof Error) return value.stack ?? value.message;
          if (typeof value === "string") return value;
          try {
            return JSON.stringify(value);
          } catch {
            return String(value);
          }
        }).join(" "), 500),
      });
      original(...args);
    };
  }

  const originalXhrOpen = XMLHttpRequest.prototype.open as (
    method: string,
    url: string | URL,
    async?: boolean,
    username?: string | null,
    password?: string | null,
  ) => void;
  const originalXhrSend = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (
    method: string,
    url: string | URL,
    async?: boolean,
    username?: string | null,
    password?: string | null,
  ) {
    const xhr = this as XMLHttpRequest & {
      __portfolioRequest?: { method: string; url: string; startedAt: number };
    };
    xhr.__portfolioRequest = { method, url: String(url), startedAt: 0 };
    if (async === undefined) {
      originalXhrOpen.call(this, method, url);
      return;
    }
    originalXhrOpen.call(this, method, url, async, username, password);
  };
  XMLHttpRequest.prototype.send = function (body?: Document | XMLHttpRequestBodyInit | null) {
    const request = (this as XMLHttpRequest & {
      __portfolioRequest?: { method: string; url: string; startedAt: number };
    }).__portfolioRequest;
    if (request) request.startedAt = performance.now();
    this.addEventListener("load", () => {
      if (!request || request.url.includes("/loki/api/v1/push")) return;
      sendEvent({
        type: "network",
        method: request.method,
        url: safeText(request.url, 500),
        status: this.status,
        durationMs: Math.round(performance.now() - request.startedAt),
        transport: "xhr",
      });
    }, { once: true });
    this.addEventListener("error", () => {
      if (!request || request.url.includes("/loki/api/v1/push")) return;
      sendEvent({ type: "network_error", url: safeText(request.url, 500), transport: "xhr" });
    }, { once: true });
    return originalXhrSend.call(this, body);
  };

  window.addEventListener("error", (event) => {
    sendEvent({
      type: "window_error",
      message: safeText(event.message),
      filename: safeText(event.filename),
      line: event.lineno,
      column: event.colno,
    });
  });

  window.addEventListener("unhandledrejection", (event) => {
    sendEvent({
      type: "unhandled_rejection",
      reason: safeText(
        event.reason instanceof Error ? event.reason.message : String(event.reason),
      ),
    });
  });

  document.addEventListener("visibilitychange", () => {
    sendEvent({ type: "visibility", state: document.visibilityState });
  });

  window.addEventListener("pagehide", () => void flush());

  let previousUrl = window.location.href;
  const checkNavigation = () => {
    if (window.location.href !== previousUrl) {
      previousUrl = window.location.href;
      sendEvent({ type: "navigation", url: window.location.href, title: document.title });
    }
  };
  window.addEventListener("popstate", checkNavigation);
  const interval = window.setInterval(checkNavigation, 500);
  window.addEventListener("pagehide", () => window.clearInterval(interval), { once: true });
}
