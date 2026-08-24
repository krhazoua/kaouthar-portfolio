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

  it("contains no Manus storage-proxy references in client sources", async () => {
    const [html, css, registry, home] = await Promise.all([
      readClientFile("index.html"),
      readClientFile("src/index.css"),
      readClientFile("src/imageAssets.ts"),
      readClientFile("src/pages/Home.tsx"),
    ]);
    expect(`${html}\n${css}\n${registry}\n${home}`).not.toContain("/manus-storage/");
  });
});
