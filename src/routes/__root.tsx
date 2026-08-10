import { createRootRouteWithContext, HeadContent, Link, Outlet, Scripts, useRouter } from "@tanstack/react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, type ReactNode } from "react";

import { AtmosphereLayer } from "@/components/codex/AtmosphereLayer";
import appCss from "../styles.css?url";
import { reportRuntimeError } from "../lib/error-reporting";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <AtmosphereLayer />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="font-display text-7xl text-crimson text-glow-crimson">404</h1>
        <h2 className="mt-4 font-title text-xl text-foreground">
          This page was torn from the Codex
        </h2>
        <p className="mt-2 font-body text-sm text-muted-foreground">
          Whatever was written here is lost. Return to the archive.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center border border-crimson/60 bg-crimson/10 px-5 py-3 font-ui text-xs uppercase tracking-[0.28em] text-crimson transition-colors hover:bg-crimson/20"
          >
            Return to the Codex
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportRuntimeError(error, { boundary: "tanstack_root_error_component" }, { mechanism: "react_error_boundary", handled: false, severity: "error" });
  }, [error]);

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <AtmosphereLayer />
      <div className="relative z-10 max-w-md text-center">
        <h1 className="font-title text-xl tracking-tight text-foreground">
          The Codex could not open this page
        </h1>
        <p className="mt-2 font-body text-sm text-muted-foreground">
          Something failed in the binding. Try again or return to the archive.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="border border-crimson/60 bg-crimson/10 px-5 py-3 font-ui text-xs uppercase tracking-[0.28em] text-crimson transition-colors hover:bg-crimson/20"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-border px-5 py-3 font-ui text-xs uppercase tracking-[0.28em] text-bronze transition-colors hover:border-crimson hover:text-crimson"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Codex of Fallen — An AI-Written Dark Grimoire" },
      {
        name: "description",
        content:
          "Codex of Fallen by Suhail Ali: an AI-written gothic manuscript on manipulation, psychology and philosophy.",
      },
      { name: "author", content: "Suhail Ali" },
      { property: "og:title", content: "Codex of Fallen" },
      {
        property: "og:description",
        content:
          "An ancient forbidden manuscript brought to life by artificial intelligence.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&family=Cinzel:wght@400;600;700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Caveat:wght@400;600&family=Barlow+Condensed:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
