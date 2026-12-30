import { readFile } from "node:fs/promises";
import { chromium } from "playwright";
import { load } from "./load-lib.mjs";

// Run against scripts/serve-export.mjs after building. Test the initial static
// layout separately from the hydrated navigation and tab tests in tests/browser.
const { allDocs, docAliases } = load("docs-catalog.ts");
const routes = ["/", "/docs", "/docs/search", "/docs/open-source/search", ...allDocs.map(doc => "/docs/" + doc.slug), ...Object.keys(docAliases).map(slug => "/docs/" + slug)];
const sizes = [[1920,1080], [1440,900], [1280,720], [1024,768], [820,1180], [390,844], [360,800]];
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const failures = [];
let count = 0;
try {
  // Reuse the browser and stylesheet. Inline the static export into a
  // same-origin frame to measure CSS breakpoints without hundreds of reloads.
  const page = await browser.newPage();
  await page.goto("http://127.0.0.1:4173/");
  await page.evaluate(async () => {
    const frame = document.createElement("iframe");
    frame.style.border = "0";
    frame.style.visibility = "hidden";
    document.body.replaceChildren(frame);
    const doc = frame.contentDocument;
    doc.body.className = document.body.className;
    for (const sheet of document.styleSheets) {
      const style = doc.createElement("style");
      style.textContent = Array.from(sheet.cssRules, rule => rule.cssText).join("\n");
      doc.head.append(style);
    }
    doc.body.textContent = "Rustic";
    void doc.body.offsetWidth;
    await doc.fonts.ready;
  });
  for (const route of routes) {
    const html = await readFile("out" + (route === "/" ? "/index" : route) + ".html", "utf8");
    const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/)[1].replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    const result = await page.evaluate(({ body, sizes }) => {
      const frame = document.querySelector("iframe");
      const doc = frame.contentDocument;
      doc.body.innerHTML = body;
      if (!doc.querySelector("main") || !doc.styleSheets.length) throw new Error("Missing article or styles");
      return sizes.map(([width, height]) => {
        frame.style.width = width + "px";
        frame.style.height = height + "px";
        void frame.offsetWidth;
        const root = doc.documentElement;
        if (root.clientWidth !== width) throw new Error("Unexpected frame width " + root.clientWidth);
        frame.contentWindow.scrollTo({top: root.scrollHeight, behavior: "instant"});
        return { width, overflow: root.scrollWidth - root.clientWidth };
      });
    }, { body, sizes });
    for (const { width, overflow } of result) {
      if (overflow > 1) failures.push({ route, width, overflow });
      count++;
    }
    if (count % 140 === 0) console.log(count, "layouts checked", route);
  }
} finally {
  await browser.close();
}
console.log(count, "layouts checked.", failures.length, "overflows.", failures);
if (failures.length) process.exitCode = 1;
