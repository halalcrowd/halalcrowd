import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const footerPath = fileURLToPath(new URL("./SiteFooter.astro", import.meta.url));

describe("SiteFooter", () => {
  it("links to Halal Crowd's social media profiles", async () => {
    const footer = await readFile(footerPath, "utf8");

    expect(footer).toContain("https://www.instagram.com/halalcrowdsg/");
    expect(footer).toContain("https://www.tiktok.com/@halalcrowdsg");
    expect(footer).toContain("https://www.threads.net/@halalcrowdsg");
    expect(footer).toContain("https://www.facebook.com/halalcrowdsg/");
  });
});
