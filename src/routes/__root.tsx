import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  type ErrorComponentProps,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { site } from "@/data/site";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import ChatDock from "@/components/site/ChatDock";
import Cta from "@/components/site/Cta";

function NotFoundComponent() {
  return (
    <main>
      <div className="paper-grid border-b border-rule">
        <div className="wrap py-20 md:py-28">
          <p className="index-num">404</p>
          <h1 className="mt-5 max-w-[14ch] t-h1">This page is not on the site.</h1>
          <p className="mt-6 max-w-[42ch] t-lead text-muted-foreground">
            The URL may have moved, or it never existed here. Try Work, Live projects, or Books.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Cta to="/work">Work</Cta>
            <Cta to="/projects" variant="outline">
              Live projects
            </Cta>
            <Cta to="/books" variant="outline">
              Books
            </Cta>
          </div>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main>
      <div className="paper-grid border-b border-rule">
        <div className="wrap py-20 md:py-28">
        <p className="eyebrow">Error</p>
        <h1 className="mt-5 t-h2">This page did not load.</h1>
        <p className="mt-6 max-w-[42ch] text-[15px] leading-[1.7] text-muted-foreground">
          Something went wrong on our end. Try again, or go back to Work.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="cta h-11 border border-foreground bg-foreground px-5 text-background"
          >
            Try again
          </button>
          <Cta to="/work" variant="outline">
            Work
          </Cta>
        </div>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: site.defaultTitle },
      {
        name: "description",
        content: site.defaultDescription,
      },
      { name: "author", content: "Dr Gnaneshwer Jadav" },
      { name: "google-site-verification", content: "sUs1MkJHX-QCnuSez_h7Jxu9K4TI7308Sb7hB9tQi2M" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: "Dr Gnaneshwer Jadav" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },

    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300..700;1,9..40,300..600&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@400;500;600&display=swap",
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
      <div className="flex min-h-dvh flex-col overflow-x-hidden bg-background pb-20 text-foreground">
        <a
          href="#main"
          className="absolute left-4 top-4 z-50 -translate-y-[200%] bg-gold px-4 py-2 text-sm text-navy focus:translate-y-0"
        >
          Skip to content
        </a>
        <SiteHeader />
        <div id="main" className="flex-1">
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </div>
        <SiteFooter />
        <ChatDock />
      </div>
    </QueryClientProvider>
  );
}
