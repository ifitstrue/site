import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const readSource = (relativePath: string) =>
  readFileSync(path.join(process.cwd(), relativePath), "utf8");

describe("If It's True wordmark styles", () => {
  it("loads Lilita One through the root font hook", () => {
    const layout = readSource("src/app/layout.tsx");

    expect(layout).toContain("Lilita_One");
    expect(layout).toContain('variable: "--font-ift-wordmark"');
    expect(layout).toContain("lilitaOne.variable");
  });

  it("uses the approved responsive typography", () => {
    const css = readSource("src/app/globals.css");

    expect(css).toMatch(/\.ift-wordmark\s*{[^}]*font-family:\s*var\(--font-ift-wordmark\),\s*sans-serif;/);
    expect(css).toMatch(/\.ift-wordmark\s*{[^}]*font-size:\s*57px;/);
    expect(css).toMatch(/\.ift-wordmark\s*{[^}]*line-height:\s*0\.83;/);
    expect(css).toMatch(/\.ift-wordmark\s*{[^}]*letter-spacing:\s*-1\.4px;/);
    expect(css).toMatch(/\.ift-wordmark\s*{[^}]*text-shadow:\s*2px 2px(?: 0)? #e9ba3c;/);
    expect(css).toMatch(
      /@media \(max-width: 500px\)\s*{\s*\.ift-wordmark\s*{\s*font-size:\s*44px;\s*}\s*}/,
    );
  });
});
