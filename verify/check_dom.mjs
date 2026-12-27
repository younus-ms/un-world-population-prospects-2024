// Read the figures back out of the rendered page (real Chrome) and compare them
// with the independent recomputation in expected.json.
import puppeteer from "puppeteer-core";
import fs from "fs";

const FILE = process.argv[2] || "/workspace/wpp/dist/UN-WPP-2024.html";
const EXP = JSON.parse(fs.readFileSync("/workspace/wpp/verify/expected.json", "utf8"));

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome", headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--allow-file-access-from-files"]
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("file://" + FILE, { waitUntil: "load" });
await page.waitForFunction("window.__wpp && window.__wpp.ready");
await page.click("#tab-analyses");
await new Promise((r) => setTimeout(r, 500));

const results = [];
for (const c of EXP.checks) {
  const got = await page.evaluate((ana, label) => {
    const card = document.getElementById(ana);
    if (!card) return { err: "card missing" };
    const figs = Array.from(card.querySelectorAll(".fig"));
    const hit = figs.filter((f) => (f.querySelector(".fl") || {}).textContent?.trim() === label);
    if (!hit.length) return { err: "label not found", labels: figs.map((f) => f.querySelector(".fl").textContent.trim()) };
    const raw = hit[0].querySelector(".fv").textContent.trim();
    const unit = (hit[0].querySelector(".fu") || {}).textContent || "";
    return { raw: raw, unit: unit };
  }, c.ana, c.label);
  if (got.err) { results.push({ ...c, status: "MISSING", detail: got.err }); continue; }
  const clean = got.raw.replace(/[−–—]/g, "-").replace(/[^0-9.\-]/g, "");
  const num = parseFloat(clean);
  const dec = (clean.split(".")[1] || "").length;
  const tol = Math.max(c.tol, 0.5 * Math.pow(10, -dec) * 1.0001);
  const ok = Number.isFinite(num) && Math.abs(num - c.value) <= tol;
  results.push({ ...c, got: num, raw: got.raw, status: ok ? "PASS" : "FAIL" });
}
await browser.close();

const pass = results.filter((r) => r.status === "PASS").length;
const fail = results.filter((r) => r.status === "FAIL");
const missing = results.filter((r) => r.status === "MISSING");
console.log(JSON.stringify({
  total: results.length, pass: pass, fail: fail.length, missing: missing.length,
  jsErrors: errors.length,
  failures: fail.map((r) => ({ ana: r.ana, label: r.label, expected: r.value, got: r.got, raw: r.raw, note: r.note })),
  missingLabels: missing.map((r) => ({ ana: r.ana, label: r.label }))
}, null, 1));
fs.writeFileSync("/workspace/wpp/verify/result.json", JSON.stringify(results, null, 1));
process.exitCode = (fail.length || missing.length || errors.length) ? 1 : 0;
