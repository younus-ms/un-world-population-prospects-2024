/* ============================================================================
   Part 1 — data, language, formatting, small helpers.
   The snapshot is a JSON block inside this file; nothing is fetched.
   ========================================================================== */
(function () {
"use strict";

var D = JSON.parse(document.getElementById("wpp-data").textContent);
var META = D.meta, SER = D.series, COMPLETE = D.completeness || {};
var IND = {}, CODES = [], CTY = {}, CTC = [], AGG = {}, AGC = [], ALLC = [];
(D.indicators || []).forEach(function (i) { IND[i.code] = i; CODES.push(i.code); });
D.countries.forEach(function (c) { CTY[c.code] = c; CTC.push(c.code); });
(D.aggregates || []).forEach(function (a) { AGG[a.code] = a; AGC.push(a.code); });
ALLC = CTC.concat(AGC);
var Y0 = META.year_min, Y1 = META.year_max, EST = META.est_last, PRJ = EST + 1;

/* display scaling: the source publishes population stocks in thousands */
var DISP = {
  POP:    [0.001, "مليون نسمة", "million people"],
  POPJAN: [0.001, "مليون نسمة", "million people"],
  POPM:   [0.001, "مليون نسمة", "million people"],
  POPF:   [0.001, "مليون نسمة", "million people"],
  A014:   [0.001, "مليون نسمة", "million people"],
  A1564:  [0.001, "مليون نسمة", "million people"],
  A65P:   [0.001, "مليون نسمة", "million people"],
  A80P:   [0.001, "مليون نسمة", "million people"],
  A014F:  [0.001, "مليون نسمة", "million people"],
  A65F:   [0.001, "مليون نسمة", "million people"]
};

/* ---------- language ---------- */
var LS = window.localStorage;
function lsGet(k, d) { try { var v = LS.getItem(k); return v === null ? d : v; } catch (e) { return d; } }
function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) {} }
var LANG = lsGet("wpp.lang", "ar") === "en" ? "en" : "ar";
var DEFLANG = lsGet("wpp.deflang", "ar") === "en" ? "en" : "ar";
function isAr() { return LANG === "ar"; }
function t(a, b) { return LANG === "ar" ? a : b; }
function cname(c) { return CTY[c] ? (LANG === "ar" ? CTY[c].ar : CTY[c].en) : (AGG[c] ? (LANG === "ar" ? AGG[c].ar : AGG[c].en) : c); }
function iname(code) { var i = IND[code]; return LANG === "ar" ? i.ar : i.en; }
function iunit(code) {
  if (DISP[code]) return LANG === "ar" ? DISP[code][1] : DISP[code][2];
  var i = IND[code]; return LANG === "ar" ? i.unit_ar : i.unit_en;
}
function idec(code) { return IND[code] ? IND[code].dec : 1; }
function isStock(code) { return !!DISP[code]; }

/* ---------- tiny DOM ---------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s === null || s === undefined ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function nd(s) { return '<bdi class="nd">' + s + "</bdi>"; }

/* ---------- numbers ---------- */
function isNum(v) { return typeof v === "number" && isFinite(v); }
function fmt(v, dec) {
  if (!isNum(v)) return "—";
  if (dec === undefined) dec = 1;
  var s = Math.abs(v).toFixed(dec);
  var p = s.split(".");
  p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (v < 0 ? "−" : "") + p.join(".");
}
function sgn(v, dec) { if (!isNum(v)) return "—"; return (v > 0 ? "+" : v < 0 ? "−" : "") + fmt(Math.abs(v), dec === undefined ? 1 : dec); }
function pct(v, dec) { return isNum(v) ? fmt(v, dec === undefined ? 1 : dec) + "%" : "—"; }
function disp(code, v) { return isNum(v) ? v * (DISP[code] ? DISP[code][0] : 1) : v; }
function dval(code, v, dec) { return fmt(disp(code, v), dec === undefined ? idec(code) : dec); }

/* ---------- series access ---------- */
function obj(code, c) { return (SER[code] && SER[code][c]) || null; }
function val(code, c, y) { var o = obj(code, c); if (!o) return null; var v = o[String(y)]; return isNum(v) ? v : null; }
function years(code, c) {
  var o = obj(code, c); if (!o) return [];
  return Object.keys(o).map(Number).sort(function (a, b) { return a - b; });
}
function yrange(code, c) {
  var ys = years(code, c); if (!ys.length) return { from: null, to: null, n: 0 };
  return { from: ys[0], to: ys[ys.length - 1], n: ys.length };
}
function isEst(y) { return y <= EST; }
function flag(y) { return y <= EST ? t("تقدير", "estimate") : t("توقع", "projection"); }
function flagShort(y) { return y <= EST ? t("تقدير", "est.") : t("توقع", "proj."); }
function latest(code, c, yMax) {
  var ys = years(code, c); var out = null;
  for (var i = 0; i < ys.length; i++) { if (yMax !== undefined && ys[i] > yMax) break; out = { y: ys[i], v: val(code, c, ys[i]) }; }
  return out;
}
function earliest(code, c, yMin) {
  var ys = years(code, c);
  for (var i = 0; i < ys.length; i++) { if (yMin !== undefined && ys[i] < yMin) continue; return { y: ys[i], v: val(code, c, ys[i]) }; }
  return null;
}
function nearest(code, c, y) {
  if (val(code, c, y) !== null) return { y: y, v: val(code, c, y) };
  var ys = years(code, c), best = null;
  for (var i = 0; i < ys.length; i++) { if (ys[i] < y) continue; best = { y: ys[i], v: val(code, c, ys[i]) }; break; }
  return best;
}
/* change between two years using published values only; null when either end is missing */
function chg(code, c, ya, yb) {
  var a = ya === "first" ? earliest(code, c) : (ya === "last" ? latest(code, c, EST) : nearest(code, c, ya));
  var b = yb === "last" ? latest(code, c, EST) : (yb === "final" ? latest(code, c, Y1) : nearest(code, c, yb));
  if (!a || !b || !isNum(a.v) || !isNum(b.v) || b.y <= a.y) return { ok: false, why: "missing" };
  return { ok: true, a: a.v, b: b.v, d: b.v - a.v, n: b.y - a.y, y0: a.y, y1: b.y, rel: a.v === 0 ? null : (b.v - a.v) / Math.abs(a.v) };
}
/* annual flow summed over a year window; counts missing years instead of filling them */
function flow(code, c, ya, yb) {
  var sum = 0, n = 0, miss = [], peak = null;
  for (var y = ya; y <= yb; y++) {
    var v = val(code, c, y);
    if (v === null) { miss.push(y); continue; }
    sum += v; n++;
    if (!peak || v > peak.v) peak = { y: y, v: v };
  }
  return { sum: sum, n: n, miss: miss, peak: peak, from: ya, to: yb };
}
function gaps(code, c) {
  var out = [], ys = years(code, c), have = {};
  ys.forEach(function (y) { have[y] = 1; });
  var a = ys.length ? ys[0] : Y0, b = ys.length ? ys[ys.length - 1] : Y0;
  for (var y = a; y <= b; y++) if (!have[y]) out.push(y);
  return out;
}
function peakOf(code, c, ya, yb) {
  var best = null;
  for (var y = ya; y <= yb; y++) { var v = val(code, c, y); if (v === null) continue; if (!best || v > best.v) best = { y: y, v: v }; }
  return best;
}
function troughOf(code, c, ya, yb) {
  var best = null;
  for (var y = ya; y <= yb; y++) { var v = val(code, c, y); if (v === null) continue; if (!best || v < best.v) best = { y: y, v: v }; }
  return best;
}
function crossYear(code, c, thr, from) {
  var ys = years(code, c);
  for (var i = 0; i < ys.length; i++) {
    if (from && ys[i] < from) continue;
    var v = val(code, c, ys[i]);
    if (v !== null && v >= thr) return { y: ys[i], v: v };
  }
  return null;
}
function crossDown(code, c, thr, from) {
  var ys = years(code, c);
  for (var i = 0; i < ys.length; i++) {
    if (from && ys[i] < from) continue;
    var v = val(code, c, ys[i]);
    if (v !== null && v <= thr) return { y: ys[i], v: v };
  }
  return null;
}
function rankAt(code, y, dir, list) {
  var L = list || CTC, rows = [];
  L.forEach(function (c) { var v = val(code, c, y); if (v !== null) rows.push({ c: c, v: v }); });
  rows.sort(function (a, b) { return dir === "asc" ? a.v - b.v : b.v - a.v; });
  rows.forEach(function (r, i) { r.rank = i + 1; });
  return rows;
}
function rankOf(code, c, y, dir, list) {
  var rows = rankAt(code, y, dir, list);
  for (var i = 0; i < rows.length; i++) if (rows[i].c === c) return rows[i];
  return null;
}
function median(arr) {
  var a = arr.filter(isNum).slice().sort(function (x, y) { return x - y; });
  if (!a.length) return null;
  var m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
}
function mean(arr) { var a = arr.filter(isNum); if (!a.length) return null; var s = 0; a.forEach(function (x) { s += x; }); return s / a.length; }
function pearson(pairs) {
  var p = pairs.filter(function (x) { return isNum(x[0]) && isNum(x[1]); });
  if (p.length < 3) return null;
  var n = p.length, sx = 0, sy = 0, sxx = 0, syy = 0, sxy = 0;
  p.forEach(function (q) { sx += q[0]; sy += q[1]; sxx += q[0] * q[0]; syy += q[1] * q[1]; sxy += q[0] * q[1]; });
  var num = n * sxy - sx * sy;
  var den = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
  return den === 0 ? null : num / den;
}

/* ---------- provenance / blocks ---------- */
function prov(code, y, extra) {
  var s = "<code>" + code + "</code> · " + y + " · " + flag(y);
  if (extra) s += " · " + extra;
  return s;
}
function figs(items) {
  var h = '<div class="figs">';
  items.forEach(function (f) {
    h += '<div class="fig"><div class="fl">' + f[0] + '</div><div class="fv">' + f[1] +
      (f[2] ? '<span class="fu">' + f[2] + "</span>" : "") + "</div>" +
      (f[3] ? '<div class="fp">' + f[3] + "</div>" : "") + "</div>";
  });
  return h + "</div>";
}
function formula(txt) { return '<div class="formula"><span class="lb">' + t("المعادلة", "Formula") + "</span>" + esc(txt) + "</div>"; }
function note(txt, cls) { return '<div class="note' + (cls ? " " + cls : "") + '">' + txt + "</div>"; }
function concl(txt) { return '<div class="concl"><span class="cl">' + t("الخلاصة", "Conclusion") + "</span>" + txt + "</div>"; }
function assump(txt) { return '<div class="assump"><b>' + t("الافتراض وحدود الرقم", "Assumption and limits") + "</b>" + txt + "</div>"; }
function cap(txt) { return '<div class="cap">' + txt + "</div>"; }
function tbl(headers, rows, cls) {
  var h = '<div class="scroll"><table' + (cls ? ' class="' + cls + '"' : "") + "><thead><tr>";
  headers.forEach(function (x, i) { h += "<th" + (i ? ' class="num"' : "") + ">" + x + "</th>"; });
  h += "</tr></thead><tbody>";
  rows.forEach(function (r) {
    h += "<tr" + (r.hl ? ' class="hl"' : "") + ">";
    r.cells.forEach(function (cell, i) {
      var c = cell && cell.html ? cell.html : esc(cell);
      var cls2 = (i ? "num" : "") + (cell && cell.gap ? " gap" : "");
      h += "<td" + (cls2 ? ' class="' + cls2 + '"' : "") + ">" + c + "</td>";
    });
    h += "</tr>";
  });
  return h + "</tbody></table></div>";
}
function row(cells, hl) { return { cells: cells, hl: !!hl }; }
function ncell(v, dec) { return { html: fmt(v, dec) }; }
function gapCell() { return { html: "—", gap: true }; }

function toast(msg) {
  var box = el("toast"); if (!box) return;
  box.textContent = msg; box.classList.add("on");
  clearTimeout(toast._t); toast._t = setTimeout(function () { box.classList.remove("on"); }, 2600);
}
function csvDownload(name, rows) {
  var out = rows.map(function (r) {
    return r.map(function (c) {
      var s = String(c === null || c === undefined ? "" : c);
      return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    }).join(",");
  }).join("\r\n");
  var blob = new Blob(["\ufeff" + out], { type: "text/csv;charset=utf-8" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  toast(t("تم تنزيل الملف: ", "File downloaded: ") + name);
}

/* ============================================================================
   Charts — hand-written inline SVG, no library.
   ========================================================================== */
function niceTicks(min, max, count) {
  var span = max - min;
  if (!(span > 0)) span = Math.abs(max) || 1;
  var step = Math.pow(10, Math.floor(Math.log(span / count) / Math.LN10));
  var err = (span / count) / step;
  if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
  var out = [], v = Math.ceil(min / step) * step;
  for (; v <= max + step * 0.001; v += step) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
function seriesSegments(pts, split) {
  var segs = [], cur = [];
  pts.forEach(function (p) {
    if (p[1] === null || p[1] === undefined) { if (cur.length) segs.push(cur); cur = []; }
    else cur.push(p);
  });
  if (cur.length) segs.push(cur);
  return segs;
}
/* multi-series line chart; estimates solid to `split`, projections dashed after it */
function svgLine(series, opts) {
  opts = opts || {};
  var W = 960, H = opts.height || 340, ml = 58, mr = 18, mt = 16, mb = 40;
  var y0 = opts.y0, y1 = opts.y1, dec = opts.dec === undefined ? 1 : opts.dec;
  var split = opts.split === undefined ? EST : opts.split;
  var f = opts.fmtV || function (v) { return fmt(v, dec); };
  var all = [];
  series.forEach(function (L) {
    L.pts.forEach(function (p) { if (p[0] >= y0 && p[0] <= y1 && isNum(p[1])) all.push(p[1]); });
  });
  if (!all.length) return '<div class="note">' + t("لا توجد قيم في هذا المدى.", "No values in this range.") + "</div>";
  var lo = Math.min.apply(null, all), hi = Math.max.apply(null, all);
  if (opts.zero) lo = Math.min(0, lo);
  var pad = (hi - lo) * 0.12 || Math.abs(hi) * 0.1 || 1;
  if (!opts.zero) lo -= pad;
  hi += pad;
  var ticks = niceTicks(lo, hi, 5);
  lo = Math.min(lo, ticks[0]); hi = Math.max(hi, ticks[ticks.length - 1]);
  function X(y) { return ml + ((y - y0) / (y1 - y0)) * (W - ml - mr); }
  function Y(v) { return mt + (1 - (v - lo) / (hi - lo)) * (H - mt - mb); }
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" style="direction:ltr" aria-label="' + esc(opts.aria || "") + '">';
  if (opts.unit) s += '<text class="mlabel" x="' + ml + '" y="' + (mt - 4) + '" text-anchor="start">' + esc(opts.unit) + "</text>";
  ticks.forEach(function (v) {
    var yy = Y(v);
    s += '<line class="gridline" x1="' + ml + '" y1="' + yy.toFixed(1) + '" x2="' + (W - mr) + '" y2="' + yy.toFixed(1) + '"/>';
    s += '<text class="axis" x="' + (ml - 8) + '" y="' + (yy + 3.5).toFixed(1) + '" text-anchor="end">' + esc(f(v)) + "</text>";
  });
  var stepX = (y1 - y0) > 90 ? 20 : (y1 - y0) > 45 ? 10 : 5;
  for (var y = Math.ceil(y0 / stepX) * stepX; y <= y1; y += stepX) {
    s += '<text class="axis" x="' + X(y).toFixed(1) + '" y="' + (H - mb + 16) + '" text-anchor="middle">' + y + "</text>";
  }
  s += '<line class="axisline" x1="' + ml + '" y1="' + (H - mb) + '" x2="' + (W - mr) + '" y2="' + (H - mb) + '"/>';
  if (split >= y0 && split <= y1) {
    var xm = X(split + 0.5);
    s += '<line class="marker" x1="' + xm.toFixed(1) + '" y1="' + mt + '" x2="' + xm.toFixed(1) + '" y2="' + (H - mb) + '"/>';
    s += '<text class="mlabel" x="' + (xm - 6) + '" y="' + (mt + 9) + '" text-anchor="end">' + esc(t("← تقدير", "estimates →")) + "</text>";
    s += '<text class="mlabel" x="' + (xm + 6) + '" y="' + (mt + 9) + '" text-anchor="start">' + esc(t("توقع →", "← projections")) + "</text>";
  }
  (opts.markers || []).forEach(function (m) {
    if (m.y < y0 || m.y > y1) return;
    var xx = X(m.y);
    s += '<line class="marker" x1="' + xx.toFixed(1) + '" y1="' + mt + '" x2="' + xx.toFixed(1) + '" y2="' + (H - mb) + '" stroke="' + (m.color || "#c3ced9") + '"/>';
    if (m.label) s += '<text class="mlabel" x="' + xx.toFixed(1) + '" y="' + (H - mb - 4) + '" text-anchor="middle">' + esc(m.label) + "</text>";
  });
  series.forEach(function (L) {
    var segs = seriesSegments(L.pts.filter(function (p) { return p[0] >= y0 && p[0] <= y1; }), split);
    segs.forEach(function (seg) {
      var est = seg.filter(function (p) { return p[0] <= split; });
      var prj = seg.filter(function (p) { return p[0] >= split; });
      if (est.length > 1) s += poly(est);
      else if (est.length === 1 && prj.length <= 1) s += dot(est[0]);
      if (prj.length > 1) s += poly(prj, true);
      else if (prj.length === 1 && est.length === 0) s += dot(prj[0]);
    });
    if (opts.showEnd && L.pts.length) {
      var last = null;
      L.pts.forEach(function (p) { if (p[0] >= y0 && p[0] <= y1 && isNum(p[1])) last = p; });
      if (last && opts.endLabels !== false) {
        s += '<text class="vlabel" x="' + (X(last[0]) - 4).toFixed(1) + '" y="' + (Y(last[1]) - 8).toFixed(1) +
          '" text-anchor="end" fill="' + L.color + '">' + esc(f(last[1])) + "</text>";
      }
    }
    function poly(seg, proj) {
      var d = seg.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join(" ");
      return '<path class="series-line' + (proj ? " series-proj" : "") + '" d="' + d + '" stroke="' + L.color + '"><title>' +
        esc(L.label) + "</title></path>";
    }
    function dot(p) {
      return '<circle class="dot" cx="' + X(p[0]).toFixed(1) + '" cy="' + Y(p[1]).toFixed(1) + '" r="2.6" fill="' + L.color + '"/>';
    }
  });
  s += "</svg>";
  return '<div class="chart">' + s + legend(series) + "</div>";
}
function legend(series) {
  var h = '<div class="legend">';
  series.forEach(function (L) {
    h += '<span style="color:' + L.color + '"><i style="background:' + L.color + '"></i><span style="color:var(--ink-2)">' + esc(L.label) + "</span></span>";
  });
  return h + "</div>";
}
/* horizontal bars */
function svgBars(items, opts) {
  opts = opts || {};
  var W = 960, rowH = opts.rowH || 26, ml = opts.labelW || 190, mr = 70, mt = 8, mb = 26;
  var H = mt + mb + items.length * rowH;
  var hi = 0;
  items.forEach(function (x) { if (isNum(x.v) && Math.abs(x.v) > hi) hi = Math.abs(x.v); });
  if (!hi) return '<div class="note">' + t("لا توجد قيم.", "No values.") + "</div>";
  var f = opts.fmtV || function (v) { return fmt(v, opts.dec === undefined ? 1 : opts.dec); };
  var zero = opts.neg ? W - mr : ml;
  var span = W - ml - mr;
  var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" style="direction:ltr" aria-label="' + esc(opts.aria || "") + '">';
  items.forEach(function (it, i) {
    var yy = mt + i * rowH;
    var w = isNum(it.v) ? Math.abs(it.v) / hi * span : 0;
    var col = it.color || "#1a4f8a";
    var x = it.v >= 0 ? ml : ml - 0;
    s += '<text class="axis" x="' + (ml - 8) + '" y="' + (yy + rowH / 2 + 3.5) + '" text-anchor="end" style="font-size:11px">' + esc(it.label) + "</text>";
    s += '<rect x="' + (it.v >= 0 ? ml : ml) + '" y="' + (yy + 4) + '" width="' + Math.max(0, w).toFixed(1) + '" height="' + (rowH - 9) +
      '" rx="3" fill="' + col + '" opacity="' + (it.dim ? ".45" : "1") + '"><title>' + esc(it.label + ": " + f(it.v)) + "</title></rect>";
    s += '<text class="vlabel" x="' + (ml + Math.max(0, w) + 6).toFixed(1) + '" y="' + (yy + rowH / 2 + 3.5) + '" style="font-size:11px">' + esc(f(it.v)) + "</text>";
  });
  s += '<line class="axisline" x1="' + ml + '" y1="' + mt + '" x2="' + ml + '" y2="' + (H - mb + 4) + '"/>';
  s += "</svg>";
  return '<div class="chart">' + s + (opts.cap ? cap(opts.cap) : "") + "</div>";
}
function ctyColor(c) { var i = CTC.indexOf(c); return COLORS[(i < 0 ? 0 : i) % COLORS.length]; }
var COLORS = ["#1a4f8a", "#0d6b62", "#a05a12", "#6b4c9a", "#2b7a3d", "#8c2f39", "#1f6f8b", "#7a4b1f", "#4a5a8a", "#8a3f6b"];
