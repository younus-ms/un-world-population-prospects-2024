/* ============================================================================
   Part 3 — screens: overview, series, country comparison, simulation.
   ========================================================================== */
function explainHtml(e) {
  if (!e) return "";
  var i = LANG === "ar" ? 0 : 1;
  function row(dtAr, dtEn, v) { return v && v[i] ? "<dt>" + t(dtAr, dtEn) + "</dt><dd>" + v[i] + "</dd>" : ""; }
  var body = row("إيه اللي بيقيسه", "What it measures", e.what) +
    row("مثال من الحياة", "An everyday analogy", e.ana) +
    row("الأرقام جاية منين", "Where the numbers come from", e.where) +
    row("ليه مهم", "Why it matters", e.why);
  if (!body) return "";
  return '<details class="explain"><summary>' + t("شرح مبسط", "Plain explanation") + '</summary><div class="ex-body"><dl>' +
    body + "</dl></div></details>";
}
function ex(k) { return explainHtml(EX[k]); }
function indEx(code) { return explainHtml(IEX[code]); }

var KPI = ["POP", "MEDAGE", "TFR", "LEX"];

/* ---------------- overview ---------------- */
function kpiCard(code, c) {
  var L = latest(code, c, EST);
  if (!L) return "";
  return '<div class="card kpi"><div class="n">' + esc(iname(code)) + "</div>" +
    '<div class="v">' + dval(code, L.v) + '<span class="u">' + esc(iunit(code)) + "</span></div>" +
    '<div class="prov">' + prov(code, L.y, cname(c)) + "</div>" +
    indEx(code) + "</div>";
}
function coverageRows(c) {
  return CODES.map(function (code) {
    var r = yrange(code, c), g = gaps(code, c), miss = COMPLETE[code] ? COMPLETE[code].missing : null;
    return row([
      esc(iname(code)) + ' <span class="tag mono">' + code + "</span>",
      r.from === null ? "—" : String(r.from),
      r.to === null ? "—" : String(r.to),
      String(r.n),
      { html: g.length ? '<span class="badge gap">' + g.length + "</span>" : "0" },
      g.length ? { html: '<span class="mono">' + g.slice(0, 12).join(", ") + (g.length > 12 ? " …" : "") + "</span>" } : "—"
    ]);
  });
}
function viewOverview() {
  var c = "EGY", L = latest("POP", c, EST);
  var rk = rankOf("POP", c, EST, "desc");
  var head =
    "<h2>" + t("مصر أولاً — صورة سريعة", "Egypt first — the quick picture") + "</h2>" +
    '<p class="lede">' + t(
      "الأرقام تحت هي آخر تقدير منشور من الأمم المتحدة لمصر قبل بداية التوقعات (سنة " + EST +
      "). من سنة " + PRJ + " لـ " + Y1 + " كل الأرقام توقعات في السيناريو المتوسط، ومعلّمة بكده في كل شاشة.",
      "The figures below are the United Nations' last published estimate for Egypt before the projection period begins (" + EST +
      "). From " + PRJ + " to " + Y1 + " every value is a projection under the medium variant, and is marked as such on every screen.") + "</p>";
  var kpis = '<div class="grid g4">' + KPI.map(function (k) { return kpiCard(k, c); }).join("") + "</div>";

  var popSeries = [{
    key: "EGY", label: cname(c) + " — " + iname("POP"), color: COLORS[0],
    pts: years("POP", c).map(function (y) { return [y, disp("POP", val("POP", c, y))]; })
  }];
  var chart = "<h3>" + t("سكان مصر 1950–2100", "Egypt's population, 1950–2100") + "</h3>" +
    svgLine(popSeries, { y0: Y0, y1: Y1, dec: 1, unit: iunit("POP"), aria: iname("POP"), fmtV: function (v) { return fmt(v, 0); } }) +
    ex("chart:line");

  var rankCard = '<div class="card"><h3>' + t("موقع مصر بين الدول في هذا البرنامج", "Where Egypt stands in this app's country set") + "</h3>" +
    '<p class="lede">' + t(
      "مصر رقم " + (rk ? rk.rank : "—") + " من " + CTC.length + " دولة في هذا البرنامج حسب عدد السكان في " + EST +
      " (" + (L ? fmt(disp("POP", L.v), 1) : "—") + " مليون نسمة). المجموعة فيها 6 دول مقارنة أساسية و20 دولة جوار، مش كل دول العالم.",
      "Egypt ranks " + (rk ? rk.rank : "—") + " of the " + CTC.length + " countries in this app by population in " + EST +
      " (" + (L ? fmt(disp("POP", L.v), 1) : "—") + " million). The set holds the six core peer countries and twenty neighbours, not every country in the world.") + "</p>" +
    svgBars(rankAt("POP", EST, "desc").slice(0, 12).map(function (r) {
      return { label: cname(r.c), v: disp("POP", r.v), color: r.c === c ? COLORS[0] : "#9fb2c4", dim: r.c !== c };
    }), { dec: 1, fmtV: function (v) { return fmt(v, 1); }, labelW: 170, cap: t("مليون نسمة · " + EST + " · تقدير", "million people · " + EST + " · estimate") }) +
    ex("chart:bars") + "</div>";

  var cov = '<div class="card"><h3>' + t("تغطية البيانات لمصر", "Data coverage for Egypt") + "</h3>" +
    '<p class="lede">' + t("كل مؤشر: أول سنة وآخر سنة موجودة، عدد السنين، وعدد السنين الناقصة وأسماءها. أي سنة ناقصة بتفضل ناقصة في البرنامج كله.",
      "For each indicator: the first and last year present, how many years are covered, and how many are missing and which ones. A missing year stays missing everywhere in the app.") + "</p>" +
    tbl([t("المؤشر", "Indicator"), t("من", "From"), t("إلى", "To"), t("عدد السنين", "Years"), t("ناقص", "Missing"), t("السنين الناقصة", "Missing years")],
      coverageRows(c)) +
    cap(t("السنين الناقصة محسوبة من البيانات نفسها: أي سنة داخل المدى 1950–2100 مش موجودة فيها قيمة للمؤشر ده في مصر.",
      "Missing years are computed from the data itself: any year inside 1950–2100 with no published value for that indicator in Egypt.")) + "</div>";

  var how = '<div class="card"><h3>' + t("إزاي تقرا البرنامج", "How to read this app") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("<b>تقدير</b> يعني رقم مبني على بيانات فعلية (تعدادات وسجلات). <b>توقع</b> يعني رقم من نموذج، من 2024 لـ 2100.",
      "<b>Estimate</b> means a figure built on real data (censuses and registers). <b>Projection</b> means a model output, from 2024 to 2100.") + "</li>" +
    "<li>" + t("الوحدة مكتوبة مع كل رقم. سكان بالألف في المصدر، والبرنامج بيعرضهم بالمليون بقسمة على 1000 مذكورة في صفحة المصادر.",
      "The unit is written with every figure. The source publishes population in thousands; this app shows millions by dividing by 1,000, and that division is stated on the sources screen.") + "</li>" +
    "<li>" + t("الفراغات بتفضل فراغات: الرقم الناقص بيظهر «—» ومش بيتقدّر ولا بيتداخل.",
      "Gaps stay gaps: a missing value shows a dash and is never estimated or interpolated.") + "</li>" +
    "<li>" + t("البرنامج بيفتح بالدبل كليك وبيشتغل بدون إنترنت. مفيش أي طلب شبكة فيه.",
      "The file opens with a double-click and runs with no internet. It makes no network request at all.") + "</li>" +
    "</ul></div>";

  return head + kpis + chart + '<div class="two">' + rankCard + cov + "</div>" + how;
}

/* ---------------- series ---------------- */
function selCountries() { return CTC.filter(function (c) { return state.sel[c]; }); }
function viewSeries() {
  var code = state.ind, from = state.from, to = state.to;
  var sel = selCountries();
  var ctl = '<div class="controls">' +
    '<div class="ctl"><label for="sInd">' + t("المؤشر", "Indicator") + "</label>" +
    '<select id="sInd">' + CODES.map(function (c) {
      return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>";
    }).join("") + "</select></div>" +
    '<div class="ctl"><label for="sFrom">' + t("من سنة", "From year") + "</label>" +
    '<input type="number" id="sFrom" min="' + Y0 + '" max="' + Y1 + '" step="1" value="' + from + '"></div>' +
    '<div class="ctl"><label for="sTo">' + t("إلى سنة", "To year") + "</label>" +
    '<input type="number" id="sTo" min="' + Y0 + '" max="' + Y1 + '" step="1" value="' + to + '"></div>' +
    '<div class="ctl"><label>' + t("الدول", "Countries") + '</label><div class="chips">' +
    CTC.map(function (c) {
      return '<button type="button" class="chip" data-cty="' + c + '" aria-pressed="' + (state.sel[c] ? "true" : "false") + '">' +
        '<span class="sw" style="background:' + ctyColor(c) + '"></span>' + esc(cname(c)) + "</button>";
    }).join("") + "</div></div></div>";

  var lines = sel.map(function (c) {
    return { key: c, label: cname(c), color: ctyColor(c), pts: years(code, c).map(function (y) { return [y, disp(code, val(code, c, y))]; }) };
  });
  var chart = svgLine(lines, { y0: from, y1: to, dec: idec(code), unit: iunit(code), aria: iname(code) }) + ex("chart:line");

  var head = [t("السنة", "Year"), t("الحالة", "Status")].concat(sel.map(function (c) { return esc(cname(c)); }));
  var rows = [];
  for (var y = from; y <= to; y++) {
    var cells = [String(y), { html: '<span class="badge ' + (isEst(y) ? "est" : "proj") + '">' + flagShort(y) + "</span>" }];
    var any = false;
    sel.forEach(function (c) {
      var v = val(code, c, y);
      if (v === null) cells.push(gapCell());
      else { cells.push(ncell(disp(code, v), idec(code))); any = true; }
    });
    if (any) rows.push(row(cells));
  }
  var table = tbl(head, rows) + cap(t("الوحدة: " + iunit(code) + ". «—» يعني المصدر مش ناشر رقم لهذه السنة لهذه الدولة، ومفيش تقدير بديل.",
    "Unit: " + iunit(code) + ". A dash means the source published no value for that year in that country, and no substitute is estimated."));

  var missNotes = sel.map(function (c) {
    var g = gaps(code, c);
    return g.length ? esc(cname(c)) + ": " + g.length + " " + t("سنة ناقصة", "missing years") + " (" + g.slice(0, 10).join(", ") + (g.length > 10 ? "…" : "") + ")" : null;
  }).filter(Boolean);
  var gapNote = missNotes.length ? note(t("سنين ناقصة داخل المدى المعروض: ", "Missing years inside the shown range: ") + missNotes.join(" · ")) : "";

  var csv = [["year", "status"].concat(sel.map(function (c) { return c; }))];
  for (var yy = from; yy <= to; yy++) {
    csv.push([yy, isEst(yy) ? "estimate" : "projection"].concat(sel.map(function (c) { return val(code, c, yy); })));
  }
  var dl = '<div style="margin-top:var(--sp-3)"><button type="button" class="btn" id="sCsv">' + t("تنزيل الجدول CSV", "Download table as CSV") + "</button> " +
    '<span class="cap" style="display:inline">' + t("الملف بيحتوي نفس الأرقام المنشورة، والفراغات فاضية زي ما هي.", "The file holds the same published values, with gaps left empty.") + "</span></div>";

  var wrap = "<h2>" + t("السلاسل الزمنية", "Time series") + "</h2>" +
    '<p class="lede">' + t("اختار المؤشر والدول والمدى الزمني. الرسم والجدول من نفس البيانات، والفرق بين التقدير والتوقع باين في الاتنين.",
      "Pick the indicator, the countries and the window. The chart and the table come from the same data, and estimates are separated from projections in both.") + "</p>" +
    ctl + chart + gapNote + table + dl + ex("tbl:series");
  return wrap;
}

/* ---------------- country comparison ---------------- */
function viewCompare() {
  var code = state.cmpInd, y = state.cmpYear;
  var ctl = '<div class="controls">' +
    '<div class="ctl"><label for="cInd">' + t("المؤشر", "Indicator") + "</label>" +
    '<select id="cInd">' + CODES.map(function (c) {
      return '<option value="' + c + '"' + (c === code ? " selected" : "") + ">" + esc(iname(c)) + " (" + esc(iunit(c)) + ")</option>";
    }).join("") + "</select></div>" +
    '<div class="ctl"><label for="cYear">' + t("السنة", "Year") + "</label>" +
    '<input type="number" id="cYear" min="' + Y0 + '" max="' + Y1 + '" step="1" value="' + y + '"></div>' +
    '<div class="ctl"><label>' + t("سنة سريعة", "Quick year") + '</label><div class="chips">' +
    [1950, 2000, EST, 2050, Y1].map(function (yy) {
      return '<button type="button" class="chip" data-year="' + yy + '" aria-pressed="' + (yy === y ? "true" : "false") + '">' + yy + "</button>";
    }).join("") + "</div></div></div>";

  var rowsRaw = CTC.map(function (c) { return { c: c, v: val(code, c, y) }; })
    .filter(function (r) { return r.v !== null; })
    .sort(function (a, b) { return b.v - a.v; });
  var chart = svgBars(rowsRaw.map(function (r) {
    return { label: cname(r.c), v: disp(code, r.v), color: r.c === "EGY" ? COLORS[0] : "#9fb2c4", dim: r.c !== "EGY" };
  }), { dec: idec(code), labelW: 170, cap: iname(code) + " · " + iunit(code) + " · " + y + " · " + flag(y) }) + ex("chart:bars");

  var rows = rowsRaw.map(function (r) {
    var rr = yrange(code, r.c);
    return row([
      esc(cname(r.c)) + (r.c === "EGY" ? ' <span class="badge">' + t("مصر", "Egypt") + "</span>" : ""),
      { html: fmt(disp(code, r.v), idec(code)) },
      { html: String(y) },
      { html: '<span class="badge ' + (isEst(y) ? "est" : "proj") + '">' + flagShort(y) + "</span>" },
      { html: String(rr.n) },
      { html: rr.from + "–" + rr.to }
    ], r.c === "EGY");
  });
  var missing = CTC.filter(function (c) { return val(code, c, y) === null; });
  var table = tbl([t("الدولة", "Country"), t("القيمة", "Value"), t("السنة", "Year"), t("الحالة", "Status"), t("عدد السنين المتاحة", "Years available"), t("المدى", "Range")], rows) +
    (missing.length ? note(t("دول بدون رقم منشور لهذا المؤشر في هذه السنة: ", "Countries with no published value for this indicator in this year: ") +
      missing.map(cname).join(", "), "danger") : "") +
    cap(t("مرتبة تنازلياً. الوحدة: " + iunit(code) + ".", "Sorted high to low. Unit: " + iunit(code) + "."));

  return "<h2>" + t("مقارنة الدول", "Country comparison") + "</h2>" +
    '<p class="lede">' + t("نفس المؤشر لكل الدول في سنة واحدة. المقارنة في سنة واحدة هي المقارنة العادلة؛ كل دولة في سنة مختلفة مش مقارنة.",
      "One indicator for every country in one year. A single-year comparison is the fair one; each country in a different year is not a comparison.") + "</p>" +
    ctl + chart + table + ex("tbl:compare");
}

/* ---------------- simulation ---------------- */
var SIM_OK = ["POP", "POPM", "POPF", "A014", "A1564", "A65P", "A80P", "BIRTHS", "DEATHS"];
function viewSimulate() {
  var code = state.simInd, c = state.simCty, hz = state.simHorizon, rate = state.simRate;
  var base = latest(code, c, EST);
  if (!base) return "<h2>" + t("محاكاة", "Simulation") + "</h2>" + note(t("لا توجد قيمة أساس منشورة.", "No published base value."), "danger");
  var wpp = latest(code, c, hz);
  var n = hz - base.y;
  var v0 = disp(code, base.v);
  var un = wpp ? disp(code, wpp.v) : null;
  var tgt = isNum(state.simTarget) && state.simTarget > 0 ? state.simTarget : (un === null ? null : Math.round(un));
  var ctl = '<div class="controls">' +
    '<div class="ctl"><label for="mInd">' + t("المؤشر", "Indicator") + "</label>" +
    '<select id="mInd">' + SIM_OK.map(function (x) {
      return '<option value="' + x + '"' + (x === code ? " selected" : "") + ">" + esc(iname(x)) + "</option>";
    }).join("") + "</select></div>" +
    '<div class="ctl"><label for="mCty">' + t("الدولة", "Country") + "</label>" +
    '<select id="mCty">' + CTC.map(function (x) {
      return '<option value="' + x + '"' + (x === c ? " selected" : "") + ">" + esc(cname(x)) + "</option>";
    }).join("") + "</select></div>" +
    '<div class="ctl"><label for="mHz">' + t("لحد سنة", "Run to") + "</label>" +
    '<input type="number" id="mHz" min="' + PRJ + '" max="' + Y1 + '" step="5" value="' + hz + '"></div>' +
    '<div class="ctl"><label for="mRate">' + t("معدل سنوي %", "Annual rate %") + "</label>" +
    '<input type="number" id="mRate" min="-5" max="10" step="0.05" value="' + rate + '"></div>' +
    '<div class="ctl"><label for="mTarget">' + t("هدف (اختياري)", "Target (optional)") + "</label>" +
    '<input type="number" id="mTarget" step="any" min="0" placeholder="' + t("اتركه فاضي = توقع الأمم المتحدة", "blank = the UN projection") + '" value="' + (isNum(state.simTarget) ? state.simTarget : "") + '"></div>' +
    "</div>";

  var proj = [];
  for (var y = base.y; y <= hz; y++) proj.push([y, v0 * Math.pow(1 + rate / 100, y - base.y)]);
  var end = proj[proj.length - 1][1];
  var meas = years(code, c).filter(function (y) { return y <= EST && y >= Y0; }).map(function (y) { return [y, disp(code, val(code, c, y))]; });
  var wppPts = years(code, c).filter(function (y) { return y >= EST; }).map(function (y) { return [y, disp(code, val(code, c, y))]; });
  var chart = svgLine([
    { key: "m", label: t("تقدير منشور", "published estimate"), color: COLORS[0], pts: meas },
    { key: "w", label: t("توقع الأمم المتحدة", "UN projection"), color: COLORS[1], pts: wppPts },
    { key: "s", label: t("محاكاة البرنامج", "this app's simulation"), color: COLORS[2], pts: proj }
  ], { y0: Math.max(Y0, 1970), y1: hz, dec: idec(code), unit: iunit(code), fmtV: function (v) { return fmt(v, 0); } });

  var diff = wpp ? end - un : null;
  var gPub = val("GROW", c, EST);
  var gUn = (un && v0 && n > 0) ? (Math.pow(un / v0, 1 / n) - 1) * 100 : null;
  var gNeed = (tgt && v0 && n > 0) ? (Math.pow(tgt / v0, 1 / n) - 1) * 100 : null;
  var yrsToTgt = (tgt && v0 && tgt > v0 && rate > 0) ? Math.log(tgt / v0) / Math.log(1 + rate / 100) : (tgt && tgt <= v0 ? 0 : null);
  var unitRate = t("%/سنة", "%/year");

  var figsBox = figs([
    [t("قيمة الأساس", "Base value"), dval(code, base.v), iunit(code), prov(code, base.y, cname(c))],
    [t("نهاية المحاكاة " + hz, "Simulation at " + hz), fmt(end, 1), iunit(code), t("حساب هذا البرنامج", "this app's arithmetic")],
    [t("توقع الأمم المتحدة " + (wpp ? wpp.y : hz), "UN projection at " + (wpp ? wpp.y : hz)), wpp ? fmt(un, 1) : "—", iunit(code), wpp ? prov(code, wpp.y, cname(c)) : "—"],
    [t("الفرق", "Difference"), diff === null ? "—" : sgn(diff, 1), iunit(code), t("محاكاة − توقع", "simulation − projection")],
    [t("المعدل المنشور " + base.y, "Published rate " + base.y), isNum(gPub) ? fmt(gPub, 3) : "—", unitRate, prov("GROW", EST, cname(c))],
    [t("معدل الأمم المتحدة الضمني", "UN implied rate"), gUn === null ? "—" : fmt(gUn, 3), unitRate, t("من قيمتين منشورتين", "from two published values")],
    [t("المعدل المطلوب للهدف", "Rate needed for the target"), gNeed === null ? "—" : fmt(gNeed, 3), unitRate, t("حساب عكسي", "reverse arithmetic")],
    [t("سنين الوصول للهدف", "Years to the target"), yrsToTgt === null ? "—" : fmt(yrsToTgt, 1), t("سنة", "years"), t("بالمعدل المختار", "at the chosen rate")]
  ]);

  var f = t("القيمة(t) = القيمة(" + base.y + ") × (1 + " + (rate / 100).toFixed(4) + ")^(t − " + base.y + ")\n",
            "V(t) = V(" + base.y + ") × (1 + " + (rate / 100).toFixed(4) + ")^(t − " + base.y + ")\n") +
    t("عند t = " + hz + ":  " + fmt(v0, 1) + " × (1 + " + (rate / 100).toFixed(4) + ")^" + n + " = " + fmt(end, 1) + " " + iunit(code) + "\n",
      "at t = " + hz + ":  " + fmt(v0, 1) + " × (1 + " + (rate / 100).toFixed(4) + ")^" + n + " = " + fmt(end, 1) + " " + iunit(code) + "\n") +
    t("المعدل الضمني للتوقع = (توقع الأمم المتحدة ÷ القيمة) ^ (1 ÷ " + n + ") − 1 = " + (gUn === null ? "—" : fmt(gUn / 100, 4)) + "\n",
      "UN implied rate = (UN projection ÷ base) ^ (1 ÷ " + n + ") − 1 = " + (gUn === null ? "—" : fmt(gUn / 100, 4)) + "\n") +
    t("حساب عكسي للمعدل = (الهدف ÷ القيمة) ^ (1 ÷ " + n + ") − 1 = (" + fmt(tgt, 1) + " ÷ " + fmt(v0, 1) + ") ^ (1 ÷ " + n + ") − 1 = " + (gNeed === null ? "—" : fmt(gNeed / 100, 4)) + "\n",
      "reverse rate = (target ÷ base) ^ (1 ÷ " + n + ") − 1 = (" + fmt(tgt, 1) + " ÷ " + fmt(v0, 1) + ") ^ (1 ÷ " + n + ") − 1 = " + (gNeed === null ? "—" : fmt(gNeed / 100, 4)) + "\n") +
    t("حساب عكسي للسنين = ln(الهدف ÷ القيمة) ÷ ln(1 + المعدل) = ln(" + fmt(tgt / v0, 3) + ") ÷ ln(1 + " + (rate / 100).toFixed(4) + ") = " + (yrsToTgt === null ? "—" : fmt(yrsToTgt, 2)) + " سنة",
      "reverse years = ln(target ÷ base) ÷ ln(1 + rate) = ln(" + fmt(tgt / v0, 3) + ") ÷ ln(1 + " + (rate / 100).toFixed(4) + ") = " + (yrsToTgt === null ? "—" : fmt(yrsToTgt, 2)) + " years");

  var rows = [];
  for (var yy = base.y; yy <= hz; yy += (hz - base.y > 40 ? 10 : 5)) {
    var sv = base.v * Math.pow(1 + rate / 100, yy - base.y);
    var w = val(code, c, yy);
    rows.push(row([String(yy) + " · " + flagShort(yy), { html: fmt(disp(code, base.v), 1) }, { html: fmt(disp(code, sv), 1) }, w === null ? gapCell() : { html: fmt(disp(code, w), 1) },
      { html: diffNote(sv, w) }]));
  }
  function diffNote(sv, w) { if (w === null) return "—"; var d = sv - w; return '<span style="color:' + (Math.abs(d) > Math.abs(w) * 0.15 ? "var(--danger)" : "var(--ok)") + '">' + sgn(d, 1) + "</span>"; }

  return "<h2>" + t("محاكاة", "Simulation") + "</h2>" +
    '<p class="lede">' + t("المحاكاة بتاخد آخر رقم منشور وتطبّق عليه معدل نمو تختاره أنت. النتيجة حساب هذا البرنامج وليست بيانات، ومعروضة جنب توقع الأمم المتحدة نفسه. ولو حطيت هدف، البرنامج بيحسب بالمعدل المطلوب للوصول ليه (حساب عكسي) وبكام سنة توصله بالمعدل اللي اخترته.",
      "The simulation takes the last published value and applies a growth rate you choose. The result is this app's arithmetic, not data, and it sits next to the UN's own projection. If you set a target, the app computes the rate needed to reach it (reverse arithmetic) and how many years the chosen rate takes to get there.") + "</p>" +
    ctl + figsBox + chart + ex("chart:line") +
    formula(f) + assump(t("المعدل ثابت طول الفترة، ومفيش وفاة أو هجرة بتتعامل لوحدها، ومفيش سقف. أي تغير في الخصوبة أو الهجرة بيفضحه الفرق مع توقع الأمم المتحدة. معدل ثابت لـ " + n + " سنة افتراض قوي، والغرض هنا عرض الحساسية مش التنبؤ. الحساب العكسي بيعطي المعدل الوحيد اللي بيوصل للهدف بمعدل ثابت، فلو المعدل الحقيقي بيتغير، السنة المتوقعة بتتغير معاه.",
      "The rate is constant for the whole period, mortality and migration are not modelled separately, and there is no ceiling. Any change in fertility or migration shows up as the gap against the UN projection. A constant rate for " + n + " years is a strong assumption; the purpose here is sensitivity, not forecasting. The reverse calculation gives the single rate that reaches the target at a constant pace, so if the real rate moves, the implied year moves with it.")) +
    tbl([t("السنة", "Year"), t("أساس", "Base"), t("المحاكاة", "Simulation"), t("توقع الأمم المتحدة", "UN projection"), t("الفرق", "Difference")], rows) +
    cap(t("الوحدة: " + iunit(code) + ". القيمة الأساس سنة " + base.y + " (آخر تقدير منشور). كل صف بيحمل حالته: تقدير أو توقع.", "Unit: " + iunit(code) + ". The base value is from " + base.y + ", the last published estimate. Every row carries its status: estimate or projection.")) +
    ex("ctl:rate") + ex("ctl:horizon");
}

/* ---------------- sources and method ---------------- */
function viewSources() {
  var m = META;
  var files = m.files.map(function (f) {
    return row([esc(f.name), { html: '<span class="mono">' + (f.bytes / 1e6).toFixed(1) + " MB</span>" }, { html: '<span class="mono">' + f.md5 + "</span>" },
      { html: '<a class="lnk" href="' + esc(f.url) + '" target="_blank" rel="noopener">' + t("رابط التنزيل", "download link") + "</a>" }]);
  });
  var indRows = CODES.map(function (code) {
    var i = IND[code], comp = COMPLETE[code];
    return row([esc(iname(code)) + ' <span class="tag mono">' + code + "</span>",
      { html: '<span class="mono">' + esc(srcColumn(code)) + "</span>" },
      esc(LANG === "ar" ? i.unit_ar : i.unit_en),
      comp ? String(comp.cells) : "—",
      { html: comp && comp.missing ? '<span class="badge gap">' + comp.missing + "</span>" : "0" }]);
  });
  var lic = '<div class="card"><h3>' + t("الترخيص وشروط الاستخدام", "Licence and terms of use") + "</h3>" +
    '<div class="kv"><dt>' + t("الترخيص", "Licence") + '</dt><dd><b><bdi dir="ltr">' + esc(m.licence) + '</bdi></b> — <a class="lnk" href="' + esc(m.licence_url) + '" target="_blank" rel="noopener"><bdi dir="ltr">' + esc(m.licence_url) + "</bdi></a></dd>" +
    "<dt>" + t("الاستخدام التجاري", "Commercial use") + "</dt><dd>" + t("مسموح. الرخصة لا تحتوي شرطاً يمنع الاستخدام التجاري.", "Allowed. The licence carries no non-commercial restriction.") + "</dd>" +
    "<dt>" + t("إعادة التوزيع", "Redistribution") + "</dt><dd>" + t("مسموحة مع نسبة العمل للمصدر وذكر الترخيص.", "Allowed with attribution to the source and a note of the licence.") + "</dd>" +
    "<dt>" + t("الشرط الأساسي", "The one condition") + "</dt><dd>" + t("ذكر المصدر بالشكل المنشور أدناه. لا يوجد شرط «مشاركة بالمثل».", "Credit the source as written below. There is no share-alike condition.") + "</dd>" +
    "<dt>" + t("الاستشهاد المطلوب", "Required citation") + "</dt><dd><span class=\"mono\">" + esc(m.citation) + "</span></dd></div>" +
    '<div class="note" style="margin-top:var(--sp-3)">' + esc(LANG === "ar" ? m.licence_note_ar : m.licence_note_en) +
    "<br><br>" + esc(LANG === "ar" ? m.licence_source_ar : m.licence_source_en) + "</div>" + ex("screen:sources") + "</div>";

  var filesCard = '<div class="card"><h3>' + t("الملفات المستخدمة", "Files used") + "</h3>" +
    tbl([t("الملف", "File"), t("الحجم", "Size"), t("بصمة MD5", "MD5"), t("الرابط", "Link")], files) +
    '<div class="kv" style="margin-top:var(--sp-3)"><dt>' + t("مسار التنزيل", "Download path") + "</dt><dd>" + esc(LANG === "ar" ? m.api_note_ar : m.api_note_en) + "</dd>" +
    "<dt>" + t("تاريخ السحب", "Retrieved") + "</dt><dd><span class=\"mono\">" + esc(m.retrieved_utc) + "</span></dd>" +
    "<dt>" + t("الإصدار", "Edition") + "</dt><dd>" + esc(m.edition) + "</dd>" +
    "<dt>" + t("السيناريو", "Variant") + "</dt><dd>" + esc(m.variant) + t(" (السيناريو المتوسط)", " (medium variant)") + "</dd>" +
    "<dt>" + t("حدود التقدير/التوقع", "Estimate/projection boundary") + "</dt><dd>" + t("تقديرات 1950–" + EST + "، توقعات " + PRJ + "–" + Y1 + "، وهو حد المصدر نفسه.", "estimates 1950–" + EST + ", projections " + PRJ + "–" + Y1 + ", the source's own boundary.") + "</dd></div></div>";

  var method = '<div class="card"><h3>' + t("المنهج", "Method") + "</h3><p class=\"lede\">" +
    esc(LANG === "ar" ? m.method_ar : m.method_en) + "</p>" +
    '<ul class="plain">' +
    "<li>" + t("الأرقام المنشورة تظهر كما هي. البرنامج لا يعدّل رقماً ولا يقدّر فراغاً ولا يستنتج سنة ناقصة.",
      "Published values appear as published. The app does not adjust a figure, estimate a gap or infer a missing year.") + "</li>" +
    "<li>" + t("العمليات الحسابية (فروق، نسب، مراتب، ارتباطات، مجاميع فئات عمرية) يقوم بها هذا البرنامج، ومعادلة كل واحدة مكتوبة في التحليل الذي يستخدمها.",
      "The arithmetic (differences, shares, ranks, correlations, sums of age groups) is this app's, and the formula for each is printed in the analysis that uses it.") + "</li>" +
    "<li>" + t("فئات الأعمار 0–14 و15–64 و65+ و80+ محسوبة بجمع الفئات الخمسية من ملف الأعمار. أقصى فرق بين مجموع الفئات والإجمالي المنشور: " +
      fmt(m.age_check.max_abs_thousand, 4) + " ألف نسمة (نسبة " + fmt(m.age_check.rel * 100, 5) + "%) عند " + esc(m.age_check.where) + ".",
      "The 0–14, 15–64, 65+ and 80+ groups are computed by adding the five-year groups of the age file. The largest difference between that sum and the published total is " +
      fmt(m.age_check.max_abs_thousand, 4) + " thousand people (" + fmt(m.age_check.rel * 100, 5) + "%) at " + esc(m.age_check.where) + ".") + "</li>" +
    "<li>" + t("لا تُجمع صفوف دول متعددة كأنها دولة واحدة. المجاميع الإقليمية (العالم، شمال أفريقيا، غرب آسيا، أفريقيا) تأتي منشورة من المصدر نفسه وتُعرض بوسم «تجميع».",
      "Rows for several countries are never added together as if they were one country. Regional totals (World, Northern Africa, Western Asia, Africa) come published from the source and are labelled as aggregates.") + "</li>" +
    "<li>" + t("تحديث المصدر: ملفات WPP تُحدَّث بين الإصدارات. هذا البرنامج لقطة بتاريخ السحب المكتوب أعلاه، وليس رابطاً حياً.",
      "Source updates: WPP files change between editions. This app is a snapshot dated as above, not a live feed.") + "</li>" +
    "</ul></div>";

  var limits = '<div class="card"><h3>' + t("حدود البيانات — إيه اللي الأرقام دي مش بتقوله", "Limits — what these numbers do not say") + "</h3>" +
    '<ul class="plain">' +
    "<li>" + t("التوقع في السيناريو المتوسط مش تنبؤ. لو الخصوبة أو الهجرة مشيت غير كده، الرقم بيتغير. المصدر نفسه بينشر سيناريوهات بديلة.",
      "A medium-variant projection is not a forecast. If fertility or migration move differently the number changes, and the source publishes alternative scenarios.") + "</li>" +
    "<li>" + t("الكثافة السكانية محسوبة على مساحة الدولة الكلية، فمصر تظهر كثافتها منخفضة رغم إن السكان على شريط صغير من الأرض.",
      "Density is computed over the country's total area, so Egypt looks sparsely settled although its people live on a narrow strip of land.") + "</li>" +
    "<li>" + t("المؤشرات الخام (مواليد ووفيات لكل 1000) بتتأثر بتركيبة الأعمار، فمش مقياس نقي للخصوبة أو الصحة.",
      "Crude rates (births and deaths per 1,000) are shaped by the age structure, so they are not pure measures of fertility or health.") + "</li>" +
    "<li>" + t("الأرقام وطنية. مفيش تفصيل محافظات أو مدن في هذا المصدر، فأي قرار محلي محتاج بيانات محلية.",
      "The numbers are national. This source has no governorate or city breakdown, so any local decision needs local data.") + "</li>" +
    "<li>" + t("الهجرة في المصدر تقدير متبقي: بيُحسب كالفرق بين التغير الكلي والتغير الطبيعي، فبيلم كل أخطاء القياس.",
      "Migration in the source is a residual estimate: total change minus natural change, so it absorbs every measurement error.") + "</li>" +
    "</ul></div>";

  var defs = '<div class="card"><h3>' + t("تعريف كل مؤشر وعموده في المصدر", "Every indicator and its source column") + "</h3>" +
    tbl([t("المؤشر", "Indicator"), t("عمود المصدر", "Source column"), t("الوحدة", "Unit"), t("خانات", "Cells"), t("ناقص", "Missing")], indRows) +
    cap(t("«خانات» = عدد الخانات المتوقعة (كل مؤشر × " + ALLC.length + " موقع × " + (Y1 - Y0 + 1) + " سنة)، و«ناقص» = الخانات اللي المصدر سايبها فاضية. الفراغ في زمن التضاعف معناه «مش منطبق» لأن النمو صفر أو سالب.",
      "\"Cells\" is the expected count (each indicator × " + ALLC.length + " locations × " + (Y1 - Y0 + 1) + " years) and \"missing\" is how many the source leaves empty. An empty doubling time means \"not applicable\" because growth is zero or negative.")) + "</div>";

  return "<h2>" + t("المصادر والمنهج", "Sources and method") + "</h2>" +
    '<p class="lede">' + t("الصفحة دي بتوثّق المصدر بالكامل: مين نشره، أي إصدار، الملفات وأحجامها وبصماتها، الترخيص وشروطه، ومنهج الحساب، وحدود البيانات.",
      "This screen documents the source completely: who published it, which edition, the files with their sizes and checksums, the licence and its terms, the method, and the limits of the data.") + "</p>" +
    lic + filesCard + method + defs + limits;
}
function srcColumn(code) {
  var map = {
    POP: "TPopulation1July", POPJAN: "TPopulation1Jan", POPM: "TPopulationMale1July", POPF: "TPopulationFemale1July",
    DENS: "PopDensity", SEXR: "PopSexRatio", MEDAGE: "MedianAgePop", GROW: "PopGrowthRate", NAT: "NatChange",
    NATRT: "NatChangeRT", POPCHG: "PopChange", DOUB: "DoublingTime", BIRTHS: "Births", CBR: "CBR", TFR: "TFR",
    NRR: "NRR", DEATHS: "Deaths", CDR: "CDR", LEX: "LEx", LEXM: "LExMale", LEXF: "LExFemale", LE15: "LE15",
    LE65: "LE65", LE80: "LE80", IMR: "IMR", Q5: "Q5", Q0060: "Q0060", INFDEATHS: "InfantDeaths",
    U5DEATHS: "Under5Deaths", MIG: "NetMigrations", MIGRT: "CNMR",
    A014: "sum(PopTotal 0-4…10-14)", A1564: "sum(PopTotal 15-19…60-64)", A65P: "sum(PopTotal 65-69…100+)",
    A80P: "sum(PopTotal 80-84…100+)", A014F: "sum(PopFemale 0-4…10-14)", A65F: "sum(PopFemale 65-69…100+)"
  };
  return map[code] || code;
}
