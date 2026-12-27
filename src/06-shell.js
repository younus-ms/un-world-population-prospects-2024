/* ============================================================================
   Part 5 — shell: tabs, language, routing, the analyses screen, wiring.
   ========================================================================== */
var TABS = [
  { id: "overview", ar: "نظرة عامة", en: "Overview" },
  { id: "series", ar: "السلاسل الزمنية", en: "Series" },
  { id: "compare", ar: "مقارنة الدول", en: "Country comparison" },
  { id: "simulate", ar: "محاكاة", en: "Simulation" },
  { id: "analyses", ar: "التحليلات", en: "Analyses" },
  { id: "sources", ar: "المصادر والمنهج", en: "Sources & method" }
];
var state = {
  screen: "overview",
  ind: "POP", from: Y0, to: Y1,
  sel: { EGY: true, SAU: true, MAR: true, JOR: true, TUR: true, ZAF: true },
  cmpInd: "POP", cmpYear: EST,
  simInd: "POP", simCty: "EGY", simHorizon: 2050, simRate: 1.5, simTarget: null,
  anaQ: "", jump: null
};

function setHash() {
  var h = "#" + state.screen;
  try { history.replaceState(null, "", h); } catch (e) {}
}
function readHash() {
  var h = (location.hash || "").replace(/^#/, "");
  if (!h) return;
  if (/^a-\d+$/.test(h)) { state.screen = "analyses"; state.jump = Number(h.slice(2)); return; }
  for (var i = 0; i < TABS.length; i++) if (TABS[i].id === h) state.screen = h;
}
function renderTabs() {
  var box = el("tabs"); if (!box) return;
  box.innerHTML = TABS.map(function (x) {
    return '<button type="button" role="tab" id="tab-' + x.id + '" data-tab="' + x.id + '" aria-selected="' +
      (state.screen === x.id ? "true" : "false") + '">' + esc(t(x.ar, x.en)) + "</button>";
  }).join("");
  box.querySelectorAll("[data-tab]").forEach(function (b) {
    b.addEventListener("click", function () { state.screen = b.getAttribute("data-tab"); state.jump = null; setHash(); render(); });
  });
}
function renderHead() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = isAr() ? "rtl" : "ltr";
  document.title = t("توقعات السكان — الأمم المتحدة WPP 2024", "Population prospects — UN WPP 2024");
  var ti = el("appTitle"); if (ti) ti.textContent = t("توقعات السكان", "Population prospects");
  var sub = el("appSub");
  if (sub) sub.textContent = t("الأمم المتحدة · التوقعات السكانية العالمية 2024 · لقطة " + META.retrieved_utc.slice(0, 10),
    "United Nations · World Population Prospects 2024 · snapshot " + META.retrieved_utc.slice(0, 10));
  var lbl = el("lblDefault"); if (lbl) lbl.textContent = t("اللغة الافتراضية", "Default language");
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.setAttribute("aria-pressed", b.getAttribute("data-lang") === LANG ? "true" : "false");
  });
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.value = DEFLANG;
}
function setLang(l) { LANG = l === "en" ? "en" : "ar"; lsSet("wpp.lang", LANG); render(); }
function setDefLang(l) { DEFLANG = l === "en" ? "en" : "ar"; lsSet("wpp.deflang", DEFLANG); setLang(DEFLANG); }
function renderFoot() {
  var f = el("foot"); if (!f) return;
  f.innerHTML = t(
    "المصدر: " + esc(META.publisher_ar) + " — " + esc(META.edition) + "، السيناريو المتوسط. الترخيص: " + esc(META.licence) +
    ". اللقطة: " + esc(META.retrieved_utc.slice(0, 10)) + ". البرنامج يعمل بالكامل بدون إنترنت من بيانات مخزّنة داخله، وكل رقم فيه بيحمل اسم مؤشره وسنته.",
    "Source: " + esc(META.publisher_en) + " — " + esc(META.edition) + ", medium variant. Licence: " + esc(META.licence) +
    ". Snapshot: " + esc(META.retrieved_utc.slice(0, 10)) + ". The app runs fully offline from data stored inside it, and every figure carries its indicator and year.") +
    "<br>" + esc(META.citation);
}

/* ---------------- analyses screen ---------------- */
function anaHtml(a) {
  var out;
  try { out = a.run(); } catch (e) { out = { html: note(t("تعذر حساب هذا التحليل: ", "This analysis could not be computed: ") + esc(e.message), "danger"), f: "", as: "", cn: "" }; }
  var exHtml = "";
  try { exHtml = explainHtml(a.ex); } catch (e) { exHtml = ""; }
  var h = '<article class="ana" id="a-' + a.n + '"><div class="ana-h"><div class="ana-n">' + a.n + "</div><div>" +
    '<div class="ana-t">' + esc(LANG === "ar" ? a.t[0] : a.t[1]) + "</div>" +
    '<div class="ana-s">' + esc(LANG === "ar" ? a.s[0] : a.s[1]) + "</div></div></div>";
  h += exHtml;
  h += out.html || "";
  if (out.f) h += formula(out.f);
  if (out.as) h += assump(out.as);
  if (out.cn) h += concl(out.cn);
  return h + "</article>";
}
function viewAnalyses() {
  var head = "<h2>" + t("التحليلات المرقّمة", "Numbered analyses") + "</h2>" +
    '<p class="lede">' + t("كل تحليل بيحسب أرقامه من البيانات المنشورة، ويعرض المعادلة والافتراض والخلاصة. الأرقام المرقّمة ثابتة، فتقدر تشاور على أي تحليل برقمه.",
      "Each analysis computes its figures from the published data and shows the formula, the assumption and the conclusion. The numbers are fixed, so you can refer to any analysis by its number.") + "</p>";
  var idx = '<div class="idx"><div class="idx-top">' +
    '<div class="idx-search"><input type="search" id="anaQ" placeholder="' + t("ابحث في عناوين التحليلات", "Search analysis titles") + '" value="' + esc(state.anaQ) + '"></div>' +
    '<div class="ctl"><label for="anaJump">' + t("اذهب لرقم", "Go to number") + "</label>" +
    '<input type="number" id="anaJump" min="1" max="' + ANA.length + '" step="1" style="width:90px"></div>' +
    '<div class="cap" id="anaCount">' + ANA.length + " " + t("تحليل", "analyses") + "</div></div>" +
    '<div class="idx-grid" id="anaGrid">' + ANA.map(function (a) {
      return '<a class="idx-item" href="#a-' + a.n + '" data-idx="' + a.n + '"><b>' + a.n + "</b><span>" + esc(LANG === "ar" ? a.t[0] : a.t[1]) + "</span></a>";
    }).join("") + "</div></div>";
  var toc = '<div class="toc">' + SECS.map(function (s, i) {
    return '<a href="#sec-' + s.id + '">' + esc(t(s.ar, s.en)) + " · " + ANA.filter(function (a) { return a.sec === s.id; }).length + "</a>";
  }).join("") + "</div>";
  var body = "";
  SECS.forEach(function (s) {
    var list = ANA.filter(function (a) { return a.sec === s.id; });
    if (!list.length) return;
    body += '<div class="sec-h" id="sec-' + s.id + '"><h3>' + esc(t(s.ar, s.en)) + '</h3><span class="ln"></span><span class="cap">' +
      list[0].n + "–" + list[list.length - 1].n + "</span></div>";
    body += list.map(anaHtml).join("");
  });
  return head + idx + toc + body;
}

/* ---------------- wiring ---------------- */
function on(id, ev, fn) { var e = el(id); if (e) e.addEventListener(ev, fn); }
function wire() {
  if (state.screen === "series") {
    on("sInd", "change", function () { state.ind = this.value; render(); });
    on("sFrom", "change", function () { var v = parseInt(this.value, 10); if (v >= Y0 && v <= state.to) { state.from = v; render(); } else this.value = state.from; });
    on("sTo", "change", function () { var v = parseInt(this.value, 10); if (v <= Y1 && v >= state.from) { state.to = v; render(); } else this.value = state.to; });
    document.querySelectorAll("#view .chip[data-cty]").forEach(function (b) {
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-cty");
        var on_ = CTC.filter(function (x) { return state.sel[x]; }).length;
        if (state.sel[c] && on_ <= 1) { toast(t("لازم دولة واحدة على الأقل.", "At least one country must stay selected.")); return; }
        state.sel[c] = !state.sel[c]; render();
      });
    });
    on("sCsv", "click", function () {
      var sel = selCountries(), rows = [["year", "status"].concat(sel)];
      for (var y = state.from; y <= state.to; y++) rows.push([y, isEst(y) ? "estimate" : "projection"].concat(sel.map(function (c) { return val(state.ind, c, y); })));
      csvDownload("WPP2024_" + state.ind + "_" + state.from + "-" + state.to + ".csv", rows);
    });
  }
  if (state.screen === "compare") {
    on("cInd", "change", function () { state.cmpInd = this.value; render(); });
    on("cYear", "change", function () { var v = parseInt(this.value, 10); if (v >= Y0 && v <= Y1) { state.cmpYear = v; render(); } else this.value = state.cmpYear; });
    document.querySelectorAll("#view .chip[data-year]").forEach(function (b) {
      b.addEventListener("click", function () { state.cmpYear = parseInt(b.getAttribute("data-year"), 10); render(); });
    });
  }
  if (state.screen === "simulate") {
    on("mInd", "change", function () { state.simInd = this.value; state.simTarget = null; render(); });
    on("mCty", "change", function () { state.simCty = this.value; state.simTarget = null; render(); });
    on("mTarget", "change", function () {
      var v = parseFloat(this.value);
      state.simTarget = (isFinite(v) && v > 0) ? v : null;
      render();
    });
    on("mHz", "change", function () { var v = parseInt(this.value, 10); if (v >= PRJ && v <= Y1) { state.simHorizon = v; render(); } else this.value = state.simHorizon; });
    on("mRate", "change", function () { var v = parseFloat(this.value); if (isFinite(v) && v > -5 && v < 20) { state.simRate = v; render(); } else this.value = state.simRate; });
  }
  if (state.screen === "analyses") {
    on("anaQ", "input", function () {
      state.anaQ = this.value.trim();
      var q = state.anaQ.toLowerCase(), shown = 0;
      document.querySelectorAll("#anaGrid .idx-item").forEach(function (a) {
        var a2 = ANA[Number(a.getAttribute("data-idx")) - 1];
        var hit = !q || (a2.t[0] + " " + a2.t[1]).toLowerCase().indexOf(q) >= 0;
        a.classList.toggle("hide", !hit);
        if (hit) shown++;
      });
      var cc = el("anaCount"); if (cc) cc.textContent = shown + " " + t("تحليل", "analyses");
    });
    on("anaJump", "change", function () {
      var n = parseInt(this.value, 10);
      if (n >= 1 && n <= ANA.length) { location.hash = "#a-" + n; jumpTo(n); }
    });
    document.querySelectorAll("#anaGrid .idx-item").forEach(function (a) {
      a.addEventListener("click", function (ev) { ev.preventDefault(); jumpTo(Number(a.getAttribute("data-idx"))); });
    });
  }
}
function jumpTo(n) {
  var a = el("a-" + n); if (!a) return;
  a.scrollIntoView({ block: "start" });
  a.style.transition = "background .3s";
  a.style.background = "#fff8e1";
  setTimeout(function () { a.style.background = ""; }, 1200);
  updatePos();
}

/* ---------------- position bar ---------------- */
function updatePos() {
  if (state.screen !== "analyses") return;
  var arts = document.querySelectorAll(".ana");
  if (!arts.length) return;
  var cur = null, top = 140;
  for (var i = 0; i < arts.length; i++) {
    if (arts[i].getBoundingClientRect().top <= top) cur = arts[i];
  }
  if (!cur) cur = arts[0];
  var n = Number(cur.id.slice(2)), a = ANA[n - 1];
  var t1 = el("posTxt"); if (t1) t1.innerHTML = t("تحليل", "Analysis") + " <b>" + n + "</b> / " + ANA.length;
  var s1 = el("posSec"); if (s1) s1.textContent = a ? secName(a.sec) : "";
  var f1 = el("posFill"); if (f1) f1.style.width = (n / ANA.length * 100).toFixed(1) + "%";
  var pv = el("posPrev"), nx = el("posNext");
  if (pv) pv.disabled = n <= 1;
  if (nx) nx.disabled = n >= ANA.length;
  state._pos = n;
}

/* ---------------- render ---------------- */
function render() {
  renderHead(); renderTabs();
  var v = el("view");
  if (state.screen === "overview") v.innerHTML = viewOverview();
  else if (state.screen === "series") v.innerHTML = viewSeries();
  else if (state.screen === "compare") v.innerHTML = viewCompare();
  else if (state.screen === "simulate") v.innerHTML = viewSimulate();
  else if (state.screen === "analyses") v.innerHTML = viewAnalyses();
  else v.innerHTML = viewSources();
  renderFoot();
  el("posbar").classList.toggle("on", state.screen === "analyses");
  wire();
  if (state.screen === "analyses") {
    updatePos();
    if (state.jump) { var j = state.jump; state.jump = null; setTimeout(function () { jumpTo(j); }, 60); }
  } else {
    window.scrollTo(0, 0);
  }
}

/* ---------------- boot ---------------- */
document.addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("[data-lang]") : null;
  if (b) { setLang(b.getAttribute("data-lang")); return; }
});
(function () {
  var dl = document.querySelector("[data-deflang]");
  if (dl) dl.addEventListener("change", function () { setDefLang(this.value); });
  var pv = el("posPrev"), nx = el("posNext");
  if (pv) pv.addEventListener("click", function () { jumpTo(Math.max(1, (state._pos || 1) - 1)); });
  if (nx) nx.addEventListener("click", function () { jumpTo(Math.min(ANA.length, (state._pos || 1) + 1)); });
  var tick = false;
  window.addEventListener("scroll", function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; updatePos(); });
  }, { passive: true });
  readHash();
  render();
  window.__wpp = {
    state: state, ANA: ANA, SECS: SECS, CODES: CODES, CTC: CTC, LANG: function () { return LANG; },
    render: render, jumpTo: jumpTo, val: val, setLang: setLang, ready: true
  };
})();
})();
