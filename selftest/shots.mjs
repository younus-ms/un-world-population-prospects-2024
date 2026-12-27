// Real screenshots of the running app, taken from the page itself.
import puppeteer from "puppeteer-core";
const FILE = "/workspace/wpp/dist/UN-WPP-2024.html";
const OUT = "/workspace/wpp/shots/";
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files", "--font-render-hinting=none", "--force-color-profile=srgb"] });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
await p.goto("file://" + FILE, { waitUntil: "load" });
await p.waitForFunction("window.__wpp && window.__wpp.ready");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function lang(l) { await p.evaluate((x) => window.__wpp.setLang(x), l); await wait(250); }
async function tab(t) { await p.click("#tab-" + t); await wait(350); }
async function shot(name, full) { await p.screenshot({ path: OUT + name + ".png", fullPage: !!full }); console.log("saved", name); }

await lang("ar");
await tab("overview"); await shot("01-overview-ar");
await lang("en"); await tab("overview"); await shot("02-overview-en");

await lang("ar"); await tab("series"); await shot("03-series-ar");
await tab("compare"); await shot("04-compare-ar");
await tab("simulate"); await p.evaluate(() => { const tg = document.getElementById("mTarget"); tg.value = "150"; tg.dispatchEvent(new Event("change")); }); await wait(300); await shot("05-simulate-ar");
await lang("en"); await tab("simulate"); await p.evaluate(() => { const tg = document.getElementById("mTarget"); tg.value = "150"; tg.dispatchEvent(new Event("change")); }); await wait(300); await shot("06-simulate-en");

await lang("ar"); await tab("analyses"); await wait(300); await shot("07-analyses-index-ar");
await p.evaluate(() => { const a = document.getElementById("a-61"); a.scrollIntoView(); });
await wait(250); await shot("08-analysis-ar");
// one analysis with its explanation open
await p.evaluate(() => { const a = document.getElementById("a-84"); a.scrollIntoView(); const d = a.querySelector("details"); if (d) d.open = true; });
await wait(250); await shot("09-explanation-open-ar");
await lang("en");
await p.evaluate(() => { const a = document.getElementById("a-84"); a.scrollIntoView(); const d = a.querySelector("details"); if (d) d.open = true; });
await wait(250); await shot("10-explanation-open-en");

await lang("ar"); await tab("sources"); await shot("11-sources-ar");
await lang("en"); await tab("sources"); await shot("12-sources-en");
await b.close();
