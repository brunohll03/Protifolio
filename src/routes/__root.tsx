import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { initPortfolioTelemetry } from "../lib/portfolio-telemetry";
import { initGrafanaFaro } from "../lib/faro";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Página não encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          A página que você procura não existe ou foi movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ocorreu um problema. Tente novamente ou volte ao início.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bruno Lima — Portfólio de QA" },
      { name: "description", content: "Trajetória em qualidade de software e laboratório de testes simulado." },
      { name: "author", content: "Bruno Lima" },
      { property: "og:title", content: "Bruno Lima — Portfólio de QA" },
      { property: "og:description", content: "Trajetória em qualidade de software e laboratório de testes simulado." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Manrope:wght@400;500;600;650;700;750;800&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    initGrafanaFaro();
    if (import.meta.env.DEV && !import.meta.env["VITE_FARO_URL"]?.trim()) {
      initPortfolioTelemetry();
    }
  }, []);

  useEffect(() => {
    let activeDrag: {
      pointerId: number;
      startY: number;
      startScrollY: number;
      startTarget: EventTarget | null;
      moved: boolean;
    } | null = null;
    let blockedClickTarget: EventTarget | null = null;
    let blockedClickUntil = 0;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if (event.target instanceof Element && event.target.closest(
        "input, textarea, select, [contenteditable='true'], [data-no-page-drag]",
      )) return;

      activeDrag = {
        pointerId: event.pointerId,
        startY: event.clientY,
        startScrollY: window.scrollY,
        startTarget: event.target,
        moved: false,
      };
    };

    const handlePointerMove = (event: PointerEvent) => {
      const drag = activeDrag;
      if (!drag || drag.pointerId !== event.pointerId) return;

      const deltaY = event.clientY - drag.startY;
      if (!drag.moved && Math.abs(deltaY) < 5) return;

      if (!drag.moved) {
        drag.moved = true;
        document.documentElement.classList.add("page-dragging");
        window.getSelection()?.removeAllRanges();
      }

      window.scrollTo({ left: window.scrollX, top: drag.startScrollY - deltaY, behavior: "instant" });
      event.preventDefault();
    };

    const handlePointerEnd = (event: PointerEvent) => {
      const drag = activeDrag;
      if (!drag || drag.pointerId !== event.pointerId) return;

      if (drag.moved) {
        blockedClickTarget = drag.startTarget;
        blockedClickUntil = Date.now() + 400;
      }
      activeDrag = null;
      document.documentElement.classList.remove("page-dragging");
    };

    const handleClick = (event: MouseEvent) => {
      const startTarget = blockedClickTarget;
      if (!startTarget) return;
      if (Date.now() > blockedClickUntil) {
        blockedClickTarget = null;
        return;
      }

      const clickTarget = event.target;
      const sameArea = clickTarget === startTarget
        || (startTarget instanceof Node && clickTarget instanceof Node && startTarget.contains(clickTarget))
        || (startTarget instanceof Node && clickTarget instanceof Node && clickTarget.contains(startTarget));
      if (!sameArea) return;

      event.preventDefault();
      event.stopImmediatePropagation();
      blockedClickTarget = null;
    };

    const preventNativeDrag = (event: DragEvent) => {
      if (activeDrag) event.preventDefault();
    };

    window.addEventListener("pointerdown", handlePointerDown, true);
    window.addEventListener("pointermove", handlePointerMove, { capture: true, passive: false });
    window.addEventListener("pointerup", handlePointerEnd, true);
    window.addEventListener("pointercancel", handlePointerEnd, true);
    window.addEventListener("click", handleClick, true);
    document.addEventListener("dragstart", preventNativeDrag, true);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown, true);
      window.removeEventListener("pointermove", handlePointerMove, true);
      window.removeEventListener("pointerup", handlePointerEnd, true);
      window.removeEventListener("pointercancel", handlePointerEnd, true);
      window.removeEventListener("click", handleClick, true);
      document.removeEventListener("dragstart", preventNativeDrag, true);
      document.documentElement.classList.remove("page-dragging");
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
