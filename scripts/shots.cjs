// Local captures through the Mac's approved browser helper. The site must be running on PORT.
// Usage: node scripts/shots.cjs <folder> [path ...]
const { withLocalPage } = require(require("node:path").join(require("node:os").homedir(), ".local/bin/pw-local"));
const fs = require("node:fs");
const [dir, ...only] = process.argv.slice(2);
const base = `http://127.0.0.1:${process.env.PORT || 4610}`;
const paths = only.length ? only : ["/", "/es", "/privacy", "/es/privacy", "/support", "/es/support", "/terms", "/es/terms"];
const sizes = (process.env.WIDTHS || "1440x900,390x844").split(",").map((s) => s.split("x").map(Number));
fs.mkdirSync(dir, { recursive: true });
(async () => {
  for (const path of paths) {
    await withLocalPage(base + path, async (page) => {
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
        await page.waitForTimeout(Number(process.env.WAIT || 1200));
        const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        const name = (path === "/" ? "home" : path.slice(1).replace("/", "-")) + `-${width}`;
        await page.screenshot({ path: `${dir}/${name}.png`, fullPage: !process.env.FOLD, timeout: 90000 });
        console.log(name, "overflow:", wide);
      }
    });
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
