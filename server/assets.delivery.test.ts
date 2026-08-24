import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";

const clientRoot = new URL("../client/", import.meta.url);

async function readClientFile(relativePath: string) {
  return readFile(new URL(relativePath, clientRoot), "utf8");
}

describe("external asset delivery", () => {
  it("keeps the critical favicon lightweight and externally reachable", async () => {
    const html = await readClientFile("index.html");
    expect(html).toContain('rel="icon" type="image/png" sizes="96x96"');
    expect(html).toContain("https://files.manuscdn.com/");
    expect(html).not.toContain("kaouthar-mark_5a5fa3ed.png");
  });

  it("uses the optimized WebP hero background instead of the multi-megabyte PNG", async () => {
    const css = await readClientFile("src/index.css");
    expect(css).toContain("eOxqyFFxuimrxKyJ.webp");
    expect(css).not.toContain("mwOGprWRSufTJghd.png");
  });

  it("keeps the image skeleton accessible and motion-aware", async () => {
    const [home, css] = await Promise.all([
      readClientFile("src/pages/Home.tsx"),
      readClientFile("src/index.css"),
    ]);
    expect(home).toContain('className={`${className ?? ""} responsive-image image-loading`}');
    expect(home).toContain('setAttribute("aria-busy", "false")');
    expect(css).toContain(".responsive-image.image-loading");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("styles the initial loader before the application CSS arrives", async () => {
    const html = await readClientFile("index.html");
    expect(html).toContain("<style>");
    expect(html).toContain(".initial-loader { position: fixed;");
    expect(html).toContain(".initial-loader__title");
    expect(html).toContain(".initial-loader__progress");
    expect(html).toContain("@media (max-width: 600px)");
  });

  it("keeps the initial loader accessible and readiness-driven", async () => {
    const [html, main, css] = await Promise.all([
      readClientFile("index.html"),
      readClientFile("src/main.tsx"),
      readClientFile("src/index.css"),
    ]);
    expect(html).toContain('aria-busy="true"');
    expect(main).toContain('initialLoader.setAttribute("aria-busy", "false")');
    expect(main).toContain('window.setTimeout(resolve, 650)');
    expect(css).toContain("initial-loader-progress-complete");
    expect(css).toContain("initial-loader-frame-out");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });

  it("keeps hover feedback subtle, pointer-aware and motion-safe", async () => {
    const css = await readClientFile("src/index.css");
    expect(css).toContain("@media (hover: hover) and (pointer: fine)");
    expect(css).toContain(".skill-row:hover");
    expect(css).toContain(".program-card:hover");
    expect(css).toContain(".project-feature:hover .project-info");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("keeps the back-to-top control accessible and motion-aware", async () => {
    const [home, css] = await Promise.all([
      readClientFile("src/pages/Home.tsx"),
      readClientFile("src/index.css"),
    ]);
    expect(home).toContain("showBackToTop");
    expect(home).toContain('window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })');
    expect(home).toContain('aria-label="Back to top"');
    expect(home).toContain('tabIndex={showBackToTop ? 0 : -1}');
    expect(css).toContain(".back-to-top.is-visible");
    expect(css).toContain("@media (max-width: 600px)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("keeps volunteering and leadership logos circular without changing their artwork", async () => {
    const css = await readClientFile("src/index.css");
    expect(css).toContain(".leadership .leadership-top .responsive-image");
    expect(css).toContain("border-radius: 50%");
    expect(css).toContain("object-fit: contain");
    expect(css).toContain("object-position: center");
  });

  it("keeps organization logo tooltips accessible and layout-safe", async () => {
    const home = await readClientFile("src/pages/Home.tsx");
    const css = await readClientFile("src/index.css");
    expect(home).toContain("function OrganizationLogo");
    expect(home).toContain('role="tooltip"');
    expect(home).toContain('aria-describedby={tooltipId}');
    expect(home).toContain("org-tooltip-am-mechatronics");
    expect(home).toContain("org-tooltip-jlm-ensam");
    expect(home).toContain("org-tooltip-destination-succes");
    expect(home).toContain("org-tooltip-ciec-ensam");
    expect(css).toContain(".organization-logo-tooltip");
    expect(css).toContain("pointer-events: none");
    expect(css).toContain("visibility: hidden");
    expect(css).toContain("opacity: 0");
    expect(css).toContain("transform: translateY(6px) scale(.97)");
    expect(css).toContain("transition: opacity .2s var(--ease-out), transform .2s var(--ease-out)");
    expect(css).toContain("transform: translateY(0) scale(1)");
  });

  it("keeps circular logo hover desktop-only and motion-safe", async () => {
    const css = await readClientFile("src/index.css");
    expect(css).toContain(".leadership .leadership-top .responsive-image.image-ready:hover");
    expect(css).toContain("transform: scale(1.07)");
    expect(css).toContain("@media (hover: hover) and (pointer: fine)");
    expect(css).toContain("transition: transform .2s var(--ease-out)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("preloads the active project image without loading every project", async () => {
    const home = await readClientFile("src/pages/Home.tsx");
    expect(home).toContain("const projectPreloadCache = useRef(new Set<string>());");
    expect(home).toContain("image.fetchPriority = \"high\";");
    expect(home).toContain("image.loading = \"eager\";");
    expect(home).toContain("onPointerEnter={() => preloadProjectImage(project.id)}");
    expect(home).toContain("onFocus={() => preloadProjectImage(project.id)}");
    expect(home).toContain('sizes="(max-width: 900px) 100vw, 50vw" priority');
  });

  it("fades project images in after they are ready and respects reduced motion", async () => {
    const css = await readClientFile("src/index.css");
    expect(css).toContain(".project-image img.responsive-image.image-loading { opacity: .72; }");
    expect(css).toContain(".project-image img.responsive-image.image-ready, .project-image img.responsive-image.image-failed { opacity: 1; }");
    expect(css).toContain("transition: opacity .28s var(--ease-out), transform .4s var(--ease-out)");
    expect(css).toContain(".gallery-grid img.responsive-image.image-loading { opacity: .72; }");
    expect(css).toContain(".project-image img.responsive-image, .gallery-grid img.responsive-image { transition: none !important; }");
  });

  it("contains no Manus storage-proxy references in client sources", async () => {
    const [html, css, registry, home] = await Promise.all([
      readClientFile("index.html"),
      readClientFile("src/index.css"),
      readClientFile("src/imageAssets.ts"),
      readClientFile("src/pages/Home.tsx"),
    ]);
    expect(`${html}\n${css}\n${registry}\n${home}`).not.toContain("/manus-storage/");
  });

  it("routes contact submissions through Netlify and keeps the preview fallback", async () => {
    const [home, netlifyConfig, functionSource] = await Promise.all([
      readClientFile("src/pages/Home.tsx"),
      readClientFile("../netlify.toml"),
      readFile(new URL("../netlify/functions/contact.ts", import.meta.url), "utf8"),
    ]);
    expect(home).toContain('const CONTACT_FUNCTION_PATH = "/.netlify/functions/contact";');
    expect(home).toContain("await submitContactViaNetlify(payload);");
    expect(home).toContain("await sendContact.mutateAsync(payload);");
    expect(home).toContain("ContactEndpointUnavailableError");
    expect(home).not.toContain('toast.error(senderNotConfigured ? "Email sending is not configured" : "Message not sent"');
    expect(netlifyConfig).toContain('directory = "netlify/functions"');
    expect(functionSource).toContain('const CONTACT_RECIPIENT = "rhazouanekaouthar@gmail.com";');
    expect(functionSource).toContain("process.env.RESEND_API_KEY");
    expect(functionSource).toContain("process.env.RESEND_FROM_EMAIL");
  });

  it("provides an accessible persistent light/dark theme toggle", async () => {
    const [app, context, home, css] = await Promise.all([
      readClientFile("src/App.tsx"),
      readClientFile("src/contexts/ThemeContext.tsx"),
      readClientFile("src/pages/Home.tsx"),
      readClientFile("src/index.css"),
    ]);
    expect(app).toContain('defaultTheme="dark"');
    expect(app).toContain("switchable");
    expect(context).toContain('localStorage.getItem("theme")');
    expect(context).toContain('localStorage.setItem("theme", theme)');
    expect(home).toContain('aria-pressed={theme === "dark"}');
    expect(home).toContain('aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}');
    expect(home).toContain('theme === "dark" ? <Sun size={15} /> : <Moon size={15} />');
    expect(css).toContain(".theme-toggle");
    expect(css).toContain(":root:not(.dark) .theme-toggle");
    expect(css).toContain("@media (max-width: 900px)");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });
});
