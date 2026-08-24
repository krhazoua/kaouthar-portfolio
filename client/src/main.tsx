import { trpc } from "@/lib/trpc";
import { COOKIE_NAME, UNAUTHED_ERR_MSG } from '@shared/const';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { httpBatchLink, TRPCClientError } from "@trpc/client";
import { createRoot } from "react-dom/client";
import superjson from "superjson";
import App from "./App";
import { startLogin } from "./const";
import "./index.css";

const initialLoader = document.getElementById("initial-loader");
const loaderStartedAt = performance.now();

function dismissInitialLoader() {
  if (!initialLoader) return;
  initialLoader.classList.add("is-ready");
  initialLoader.setAttribute("aria-busy", "false");
  initialLoader.setAttribute("aria-hidden", "true");
  window.setTimeout(() => initialLoader.remove(), 240);
}

async function waitForInitialVisuals() {
  const heroPortrait = document.querySelector<HTMLImageElement>(".hero-portrait img");
  const criticalImage = heroPortrait?.decode?.() ?? Promise.resolve();
  const criticalFonts = Promise.all([
    document.fonts.load('600 4rem "Space Grotesk"'),
    document.fonts.load('400 1rem "IBM Plex Sans"'),
    document.fonts.load('500 10px "IBM Plex Mono"'),
  ]);
  const readiness = Promise.all([criticalImage, criticalFonts]).catch(() => undefined);
  await Promise.race([readiness, new Promise<void>((resolve) => window.setTimeout(resolve, 650))]);
  const minimumDisplay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 120 : 220;
  const remaining = Math.max(0, minimumDisplay - (performance.now() - loaderStartedAt));
  window.setTimeout(dismissInitialLoader, remaining);
}

const queryClient = new QueryClient();

const redirectToLoginIfUnauthorized = (error: unknown) => {
  if (!(error instanceof TRPCClientError)) return;
  if (typeof window === "undefined") return;

  const isUnauthorized = error.message === UNAUTHED_ERR_MSG;

  if (!isUnauthorized) return;

  startLogin();
};

queryClient.getQueryCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.query.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Query Error]", error);
  }
});

queryClient.getMutationCache().subscribe(event => {
  if (event.type === "updated" && event.action.type === "error") {
    const error = event.mutation.state.error;
    redirectToLoginIfUnauthorized(error);
    console.error("[API Mutation Error]", error);
  }
});

const trpcClient = trpc.createClient({
  links: [
    httpBatchLink({
      url: "/api/trpc",
      transformer: superjson,
      headers() {
        // Preview auto-login fallback: when the browser blocks iframe cookies
        // (Safari ITP / private browsing / WebView), the runtime mirrors the
        // session into sessionStorage so we can forward it as a Bearer token.
        // The regular OAuth cookie flow keeps working and takes priority server-side.
        try {
          const raw = sessionStorage.getItem("manus-cookie");
          if (raw) {
            const prefix = `${COOKIE_NAME}=`;
            const pair = raw.split(";").find(s => s.trim().startsWith(prefix));
            const token = pair?.trim().slice(prefix.length);
            if (token) {
              return { Authorization: `Bearer ${token}` };
            }
          }
        } catch {
          // sessionStorage unavailable
        }
        return {};
      },
      fetch(input, init) {
        return globalThis.fetch(input, {
          ...(init ?? {}),
          credentials: "include",
        });
      },
    }),
  ],
});

createRoot(document.getElementById("root")!).render(
  <trpc.Provider client={trpcClient} queryClient={queryClient}>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </trpc.Provider>
);

window.requestAnimationFrame(() => {
  window.requestAnimationFrame(() => {
    void waitForInitialVisuals();
  });
});
