// Regenerates public/og.png (link preview). Run: node scripts/og.mjs
import { chromium } from "@playwright/test";

const html = `<!doctype html><meta charset="utf-8">
<style>
  body{margin:0;width:1200px;height:630px;background:#0c0d10;color:#f2efe9;font-family:'Segoe UI',Arial,sans-serif;
       display:flex;flex-direction:column;justify-content:space-between;padding:72px;box-sizing:border-box}
  .a{color:#ffad33;font-size:30px;font-weight:600}
  h1{font-size:72px;line-height:1.08;margin:24px 0 0;max-width:15em;letter-spacing:-.02em}
  .m{display:flex;gap:64px;border-top:1px solid #262a32;padding-top:32px}
  .m b{display:block;font-size:52px}.m span{color:#a9a69f;font-size:22px}
</style>
<div><div class="a">Dmitriy Zaporozhets · AI systems architect · AI lead</div>
<h1>I put AI systems into production, not just into demos.</h1></div>
<div class="m">
  <div><b>100+</b><span>branches in ERP</span></div>
  <div><b>580k+</b><span>events in AI memory</span></div>
  <div><b>8,700+</b><span>agent tasks in 14 days</span></div>
  <div style="margin-left:auto;align-self:flex-end"><span>zapleo.com</span></div>
</div>`;

const browser = await chromium.launch({
	executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.screenshot({ path: "public/og.png" });
await browser.close();
