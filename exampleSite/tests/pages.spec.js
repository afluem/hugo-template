import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { AxeBuilder } from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const root = fileURLToPath(new URL("../public", import.meta.url));
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
const pages = walk(root)
  .filter((file) => file.endsWith("index.html") || file.endsWith("404.html"))
  .map((file) => relative(root, file).replace(/index\.html$/, ""))
  .sort();
const exceptions = JSON.parse(
  readFileSync(new URL("./a11y-exceptions.json", import.meta.url), "utf8"),
);
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const name = (path) =>
  path === "" ? "home" : path.replace(/\/$|\.html$/, "").replaceAll("/", "-");

for (const theme of ["light", "dark"]) {
  test.describe(theme, () => {
    test.use({ colorScheme: theme });
    for (const path of pages) {
      test(name(path), async ({ page }) => {
        await page.addInitScript((value) => localStorage.setItem("color-theme", value), theme);
        await page.goto(path);
        await expect(page.locator("html")).toHaveClass(new RegExp(`\\b${theme}\\b`));
        await page.evaluate(() => document.fonts.ready);

        await expect(page).toHaveScreenshot(`${name(path)}-${theme}.png`, { fullPage: true });

        const allowed = exceptions
          .filter((item) => item.page === name(path) && (!item.theme || item.theme === theme))
          .map((item) => item.rule);
        const { violations } = await new AxeBuilder({ page })
          .withTags(TAGS)
          .disableRules(allowed)
          .analyze();
        expect(
          violations.map(
            (v) => `${v.id}: ${v.help} (${v.nodes.map((n) => n.target.join(" ")).join(", ")})`,
          ),
        ).toEqual([]);
      });
    }
  });
}
