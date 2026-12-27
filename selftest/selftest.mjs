// Full self-test: clicks every screen, every control and every analysis in both
// languages, and reports any JavaScript error, empty card or dead control.
import puppeteer from "puppeteer-core";
const FILE = process.argv[2] || "/workspace/wpp/dist/UN-WPP-2024.html";
const errors = [];
const log = [];
const b = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"] });
const p = await b.newPage();
await p.setViewport({ width: 1360, height: 950 });
p.on("pageerror", (e) => errors.push("pageerror: " + e.message));
p.on("console", (m) => { if (m.type() === "error") errors.push("console: " + m.text()); });
p.on("request", (r) => { const u = r.url(); if (!u.startsWith("file://") && !u.startsWith("data:") && !u.startsWith("blob:")) errors.push("network request: " + u); });
await p.goto("file://" + FILE, { waitUntil: "load" });
await p.waitForFunction("window.__wpp && window.__wpp.ready");

const n = await p.evaluate(() => window.__wpp.ANA.length);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

for (const lang of ["ar", "en"]) {
  await p.evaluate((l) => window.__wpp.setLang(l), lang);
  await wait(150);
  for (const tab of ["overview", "series", "compare", "simulate", "analyses", "sources"]) {
    await p.click("#tab-" + tab); await wait(120);
    const st = await p.evaluate(() => ({ len: document.getElementById("view").innerHTML.length, svg: document.querySelectorAll("#view svg").length }));
    log.push(`${lang}/${tab}: html=${st.len} svg=${st.svg}`);
    if (st.len < 2000) errors.push(`${lang}/${tab}: screen looks empty`);
  }
  await p.click("#tab-analyses"); await wait(250);
  const bad = await p.evaluate(() => {
    const out = [];
    document.querySelectorAll("#view .ana").forEach((a) => {
      if (a.textContent.replace(/\s/g, "").length < 200) out.push(a.id + ":empty");
      if (!a.querySelector(".explain")) out.push(a.id + ":no-explanation");
      if (!a.querySelector(".formula")) out.push(a.id + ":no-formula");
      if (!a.querySelector(".concl")) out.push(a.id + ":no-conclusion");
      if (a.querySelector(".note.danger")) out.push(a.id + ":danger-note");
    });
    return out;
  });
  bad.forEach((x) => errors.push(lang + "/" + x));
  let opened = 0;
  for (let i = 1; i <= n; i++) {
    const ok = await p.evaluate((i) => { const a = document.getElementById("a-" + i); if (!a) return false; const d = a.querySelector("details"); if (d) d.open = true; return true; }, i);
    if (!ok) errors.push(lang + "/a-" + i + ":missing"); else opened++;
  }
  log.push(`${lang}/analyses: ${opened} cards, every explanation opened`);
  await p.evaluate(() => { const q = document.getElementById("anaQ"); q.value = "zzz"; q.dispatchEvent(new Event("input")); });
  await wait(120);
  const hidden = await p.evaluate(() => document.querySelectorAll("#anaGrid .idx-item.hide").length);
  log.push(`${lang}/search: ${hidden} of ${n} hidden by a nonsense query`);
  if (hidden !== n) errors.push(lang + "/search: filter did not hide everything");
  await p.evaluate(() => { const q = document.getElementById("anaQ"); q.value = ""; q.dispatchEvent(new Event("input")); });
  await p.evaluate((n) => { const j = document.getElementById("anaJump"); j.value = String(n); j.dispatchEvent(new Event("change")); }, n);
  await wait(250);
  const jumped = await p.evaluate(() => (window.__wpp.state._pos || 0));
  if (jumped !== n) errors.push(`${lang}/jump: position bar shows ${jumped}, expected ${n}`);
  log.push(`${lang}/jump to #${n}: position ${jumped}`);

  await p.click("#tab-series"); await wait(200);
  for (const ind of ["POP", "TFR", "LEX", "MEDAGE", "DOUB", "A65P", "MIG"]) {
    await p.evaluate((i) => { const s = document.getElementById("sInd"); s.value = i; s.dispatchEvent(new Event("change")); }, ind);
    await wait(130);
    const has = await p.evaluate(() => document.querySelectorAll("#view svg").length);
    if (!has) errors.push(`${lang}/series/${ind}: no chart`);
  }
  await p.evaluate(() => { const f = document.getElementById("sFrom"); f.value = "2000"; f.dispatchEvent(new Event("change")); });
  await wait(160);
  const chips = await p.evaluate(() => document.querySelectorAll("#view .chip[data-cty]").length);
  for (let i = 0; i < chips; i++) {
    const label = await p.evaluate((i) => { const c = document.querySelectorAll("#view .chip[data-cty]")[i]; const t = c.textContent; c.click(); return t; }, i);
    await wait(45);
    const after = await p.evaluate(() => document.querySelectorAll("#view .chip[data-cty]").length);
    if (after !== chips) { errors.push(`${lang}/series: chip list changed after clicking ${label}`); break; }
  }
  log.push(`${lang}/series: 7 indicators, ${chips} country chips clicked`);

  await p.click("#tab-compare"); await wait(200);
  for (const ind of ["POP", "TFR", "LEX", "MEDAGE"]) {
    await p.evaluate((i) => { const s = document.getElementById("cInd"); s.value = i; s.dispatchEvent(new Event("change")); }, ind);
    await wait(130);
  }
  for (const y of ["1950", "2000", "2023", "2050", "2100"]) {
    await p.evaluate((y) => { const s = document.getElementById("cYear"); s.value = y; s.dispatchEvent(new Event("change")); }, y);
    await wait(130);
  }
  const qb = await p.evaluate(() => document.querySelectorAll("#view .chip[data-year]").length);
  for (let i = 0; i < qb; i++) { await p.evaluate((i) => document.querySelectorAll("#view .chip[data-year]")[i].click(), i); await wait(120); }
  log.push(`${lang}/compare: 4 indicators x 5 years, ${qb} quick-year chips`);

  await p.click("#tab-simulate"); await wait(200);
  for (const ind of ["POP", "A65P", "BIRTHS"]) {
    await p.evaluate((i) => { const s = document.getElementById("mInd"); s.value = i; s.dispatchEvent(new Event("change")); }, ind);
    await wait(120);
  }
  for (const r of ["0", "1.5", "-0.5", "2.5"]) {
    await p.evaluate((r) => { const s = document.getElementById("mRate"); s.value = r; s.dispatchEvent(new Event("change")); }, r);
    await wait(120);
  }
  for (const h of ["2050", "2075", "2100"]) {
    await p.evaluate((h) => { const s = document.getElementById("mHz"); s.value = h; s.dispatchEvent(new Event("change")); }, h);
    await wait(120);
  }
  await p.evaluate(() => { const tg = document.getElementById("mTarget"); tg.value = "150"; tg.dispatchEvent(new Event("change")); });
  await wait(180);
  const rev = await p.evaluate(() => Array.from(document.querySelectorAll("#view .fig .fl")).map((x) => x.textContent).filter((x) => /المعدل المطلوب|Rate needed|سنين الوصول|Years to the target/.test(x)).length);
  if (rev !== 2) errors.push(`${lang}/simulate: reverse-calculation figures missing (${rev})`);
  const fRev = await p.evaluate(() => (document.querySelector("#view .formula") || {}).textContent || "");
  if (!/150/.test(fRev) || !/(reverse rate|حساب عكسي للمعدل)/.test(fRev)) errors.push(`${lang}/simulate: reverse rate not printed in the formula`);
  log.push(`${lang}/simulate: 3 indicators x 4 rates x 3 horizons, target 150 with reverse rate`);
}
await p.select("#deflangSel", "en"); await wait(350);
const langAfter = await p.evaluate(() => document.documentElement.lang);
if (langAfter !== "en") errors.push("default language select did not switch the app");
log.push("default language select -> " + langAfter);
await p.select("#deflangSel", "ar"); await wait(350);

console.log(log.join("\n"));
console.log("ERRORS", errors.length);
errors.slice(0, 30).forEach((e) => console.log(" -", e));
await b.close();
process.exitCode = errors.length ? 1 : 0;
