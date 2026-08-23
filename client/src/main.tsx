import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const initialLoader = document.getElementById("initial-loader");
const loaderStartedAt = performance.now();

function dismissInitialLoader() {
  if (!initialLoader) return;
  initialLoader.classList.add("is-ready");
  window.setTimeout(() => initialLoader.remove(), 320);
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
  await Promise.race([readiness, new Promise<void>((resolve) => window.setTimeout(resolve, 1500))]);
  const remaining = Math.max(0, 560 - (performance.now() - loaderStartedAt));
  window.setTimeout(dismissInitialLoader, remaining);
}

createRoot(document.getElementById("root")!).render(<App />);

window.requestAnimationFrame(() => {
  window.requestAnimationFrame(() => {
    void waitForInitialVisuals();
  });
});
