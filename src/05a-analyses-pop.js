/* ============================================================================
   Part 4a — analyses, helpers and section 1 (population path).
   Every analysis returns: figures, the formula, the assumption, a conclusion.
   ========================================================================== */
var SECS = [], ANA = [];
function sec(id, ar, en) { SECS.push({ id: id, ar: ar, en: en }); }
function ana(o) { o.n = ANA.length + 1; ANA.push(o); return o; }
function secName(id) { for (var i = 0; i < SECS.length; i++) if (SECS[i].id === id) return t(SECS[i].ar, SECS[i].en); return ""; }
function P(s) { var i = s.indexOf("|"); return [s.slice(0, i), s.slice(i + 1)]; }
function T(s) { var p = P(s); return LANG === "ar" ? p[0] : p[1]; }
function X(a, b, c) { return { what: P(a), ana: P(b), why: P(c) }; }
function share(a, b) { return (isNum(a) && isNum(b) && b !== 0) ? (a / b) * 100 : null; }
function ratio(a, b) { return (isNum(a) && isNum(b) && b !== 0) ? a / b : null; }
function fAt(code, c, y, label) {
  var v = val(code, c, y);
  return [label, v === null ? "—" : dval(code, v), iunit(code), prov(code, y, cname(c))];
}
function mln(code, v) { return isNum(v) ? v / 1000 : v; }
function fYear(label, y, note) { return [label, String(y), t("سنة", "year"), note || t("حساب هذا البرنامج", "this app's arithmetic")]; }
function fCalc(label, v, unit, note) { return [label, isNum(v) ? fmt(v, 1) : "—", unit, note || t("حساب هذا البرنامج", "this app's arithmetic")]; }
var NO_DATA = function () { return { html: note(t("لا توجد بيانات كافية لهذا التحليل في المصدر.", "Not enough data in the source for this analysis."), "danger") }; };

/* ============================================================================
   Section 1 — Egypt's population path (1–12)
   ========================================================================== */
sec("pop", "مسار السكان", "The population path");

ana({ sec: "pop", inds: ["POP"],
  t: P("من 1950 لـ " + EST + ": المسار المقاس|From 1950 to " + EST + ": the measured path"),
  s: P("أول وآخر تقدير منشور لسكان مصر، والفرق، والمعدل السنوي.|Egypt's first and last published estimate, the difference, and the annual rate."),
  ex: X("بياخد أول رقم منشور وآخر رقم مقاس ويحسب الفرق بينهم والمعدل السنوي.|It takes the first and last measured values and computes the difference and the annual rate.",
        "زي ما تقيس طول طفل عند أول وآخر قياس وتقسم على عدد السنين: الناتج بيقول سرعة النمو.|Like measuring a child at the first and last check-up and dividing by the years: the result gives the speed, not the final height.",
        "عشان تعرف التحسن أو النمو كان سريع ولا بطيء قبل ما تقارنه بالتوقع.|So you know whether growth was fast or slow before comparing it with the projection."),
  run: function () {
    var c = chg("POP", "EGY", "first", "last");
    if (!c.ok) return NO_DATA();
    return {
      html: figs([fAt("POP", "EGY", c.y0, t("في " + c.y0, "In " + c.y0)), fAt("POP", "EGY", c.y1, t("في " + c.y1, "In " + c.y1)),
        fCalc(t("الفرق", "Change"), disp("POP", c.d), t("مليون نسمة", "million people")),
        fCalc(t("في السنة", "Per year"), disp("POP", c.d) / c.n, t("مليون نسمة", "million people"))]),
      f: "change = POP(" + c.y1 + ") − POP(" + c.y0 + ") = " + fmt(disp("POP", c.b), 1) + " − " + fmt(disp("POP", c.a), 1) + " = " + fmt(disp("POP", c.d), 1) + " million\nper year = change ÷ (" + c.y1 + " − " + c.y0 + ") = " + fmt(disp("POP", c.d) / c.n, 4) + " million/year",
      as: T("الرقمين منشورين من المصدر بنفس التعريف ومفيش تعديل. المعدل خطي على الفترة كلها، مش معدل نمو مركّب.|Both values are published by the source under the same definition with no adjustment. The rate is a straight-line average over the whole period, not a compound growth rate."),
      cn: T("سكان مصر زادوا " + fmt(disp("POP", c.d), 1) + " مليون نسمة بين " + c.y0 + " و" + c.y1 + "، بمتوسط " + fmt(disp("POP", c.d) / c.n, 2) + " مليون في السنة. الرقم ده كله مقاس، مفيش توقع فيه.|Egypt's population grew by " + fmt(disp("POP", c.d), 1) + " million between " + c.y0 + " and " + c.y1 + ", an average of " + fmt(disp("POP", c.d) / c.n, 2) + " million a year. Every part of that is measured, none of it projected.")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("من " + PRJ + " لـ " + Y1 + ": المسار المتوقع|From " + PRJ + " to " + Y1 + ": the projected path"),
  s: P("الزيادة المتوقعة في السيناريو المتوسط، والمعدل السنوي، منفصلة تماماً عن الأرقام المقاسة.|The projected increase under the medium variant and its annual rate, kept entirely separate from the measured figures."),
  ex: X("بيحسب الفرق بين أول وآخر رقم متوقع، ويقسمه على عدد السنين. كل أرقامه توقعات.|It computes the difference between the first and last projected values and divides by the years. Every input is a projection.",
        "زي توقع الأرصاد للطقس بكرة: مفيد، لكنه مش قياس، وبيتغير لو المدخلات اتغيرت.|Like tomorrow's weather forecast: useful, but not a measurement, and it moves if the inputs move.",
        "عشان مايتخلطش أبداً بين رقم اتقاس ورقم متوقع. الفصل بينهم هو أول شرط في قراءة أرقام السكان.|So a measured number is never mixed with a projected one. Keeping them apart is the first rule of reading population figures."),
  run: function () {
    var c = chg("POP", "EGY", PRJ, Y1);
    if (!c.ok) return NO_DATA();
    var p = peakOf("POP", "EGY", PRJ, Y1);
    return {
      html: figs([fAt("POP", "EGY", PRJ, t("في " + PRJ, "In " + PRJ)), fAt("POP", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fCalc(t("الزيادة المتوقعة", "Projected increase"), disp("POP", c.d), t("مليون نسمة", "million people")),
        fCalc(t("في السنة", "Per year"), disp("POP", c.d) / c.n, t("مليون نسمة", "million people"))]),
      f: "change = POP(" + Y1 + ") − POP(" + PRJ + ") = " + fmt(disp("POP", c.b), 1) + " − " + fmt(disp("POP", c.a), 1) + " = " + fmt(disp("POP", c.d), 1) + " million\nper year = " + fmt(disp("POP", c.d), 1) + " ÷ " + c.n + " = " + fmt(disp("POP", c.d) / c.n, 4) + " million/year",
      as: T("كل الأرقام هنا توقعات في السيناريو المتوسط، مبني على خصوبة ووفاة وهجرة متوقعة. لو أي واحدة منهم مشيت غير كده، الرقم بيتغير، والمصدر نفسه بينشر سيناريوهات بديلة.|Every value here is a medium-variant projection built on projected fertility, mortality and migration. If any of them moves differently the number moves, and the source publishes alternative scenarios."),
      cn: T("في السيناريو المتوسط سكان مصر يزيدوا " + fmt(disp("POP", c.d), 1) + " مليون نسمة بين " + PRJ + " و" + Y1 + "، بمتوسط " + fmt(disp("POP", c.d) / c.n, 2) + " مليون في السنة، وأعلى قيمة في الفترة دي " + fmt(disp("POP", p.v), 1) + " مليون سنة " + p.y + ". ده توقع مش قياس.|Under the medium variant Egypt's population rises " + fmt(disp("POP", c.d), 1) + " million between " + PRJ + " and " + Y1 + ", an average of " + fmt(disp("POP", c.d) / c.n, 2) + " million a year, peaking at " + fmt(disp("POP", p.v), 1) + " million in " + p.y + ". That is a projection, not a measurement.")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("متى عدّت مصر كل 10 مليون|When Egypt passed each 10-million mark"),
  s: P("أول سنة وصل فيها الرقم المنشور لكل عتبة من 10 لـ 110 مليون.|The first year the published series reaches each threshold from 10 to 110 million."),
  ex: X("بيدور على أول سنة وصل فيها الرقم المنشور للعتبة، ومش بيقدّر السنة اللي بين رقمين.|It finds the first year whose published value reaches the threshold; it never estimates a year between two values.",
        "زي علامات على طريق: مش بنقول العربية عدّت العلامة في نص الطريق، بنقول عدّتها في أي سنة بالظبط.|Like milestones on a road: we do not say the car passed somewhere near the mark, we say which year it passed.",
        "بيخلي سرعة النمو محسوسة: المسافة بين كل عتبة والتانية بتقول إن النمو بيتسارع ولا بيتباطأ.|It makes the speed of growth tangible: the distance between successive marks shows whether growth is accelerating or slowing."),
  run: function () {
    var marks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110], rows = [], last = null;
    marks.forEach(function (m) {
      var hit = crossYear("POP", "EGY", m * 1000, Y0);
      rows.push(row([{ html: m + t(" مليون", " million") }, hit ? { html: String(hit.y) } : gapCell(),
        hit ? { html: fmt(disp("POP", hit.v), 1) } : gapCell(),
        { html: hit ? (last ? String(hit.y - last) + t(" سنة", " yrs") : "—") : "—" }]));
      if (hit) last = hit.y;
    });
    var a = crossYear("POP", "EGY", 10 * 1000, Y0), b = crossYear("POP", "EGY", 100 * 1000, Y0);
    return {
      html: figs([a ? fYear(t("عتبة 10 مليون", "10 million"), a.y) : ["—", "—", "", ""],
        b ? fYear(t("عتبة 100 مليون", "100 million"), b.y) : ["—", "—", "", ""],
        (a && b) ? fYear(t("الزمن بينهم", "Years between"), b.y - a.y) : ["—", "—", "", ""]]) +
        tbl([t("العتبة", "Threshold"), t("أول سنة", "First year"), t("القيمة المنشورة", "Published value"), t("الفارق عن العتبة السابقة", "Gap from previous")], rows),
      f: "for each threshold k:  year = min{ y : POP(y) ≥ k × 1000 }   (published values only, in thousands)",
      as: T("العتبة تُقرأ من الرقم المنشور سنوياً، فالسنة المذكورة هي أول سنة يظهر فيها الرقم، مش تاريخ العبور الحقيقي اللي ممكن يبقى في نص السنة.|Thresholds are read off the annual published series, so the year shown is the first year the value appears, not the exact date of crossing, which may fall mid-year."),
      cn: (a && b) ? T("مصر عدّت 10 مليون سنة " + a.y + " و100 مليون سنة " + b.y + "، أي " + (b.y - a.y) + " سنة بين العتبتين. العتبات الأخيرة بتاخد وقت أقل من الأولى لأن القاعدة السكانية بقت أكبر، حتى لو المعدل نفسه بينزل.|Egypt passed 10 million in " + a.y + " and 100 million in " + b.y + ", " + (b.y - a.y) + " years apart. Later marks come faster than the early ones because the base is larger, even as the growth rate itself falls.") : T("العتبات غير قابلة للحساب من البيانات المنشورة.", "The thresholds cannot be computed from the published data.")
    };
  }});

ana({ sec: "pop", inds: ["GROW"],
  t: P("معدل النمو: أعلى قيمة وأحدث قيمة|The growth rate: its peak and its latest value"),
  s: P("أقصى معدل نمو سنوي مقاس، وسنته، وآخر معدل مقاس، والمعدل المتوقع في 2100.|The highest measured annual growth rate and its year, the latest measured rate, and the projected rate in 2100."),
  ex: X("بيدور على أعلى قيمة في سلسلة معدل النمو المقاسة، ويقارنها بآخر قيمة مقاسة وبالقيمة المتوقعة في 2100.|It finds the highest value in the measured growth-rate series and compares it with the latest measured value and the projected 2100 value.",
        "زي عداد سرعة عربية: أقصى سرعة وصلتها في الرحلة، وسرعتك دلوقتي، والسرعة المتوقعة في آخر الطريق.|Like a car's speed log: the top speed on the trip, your speed now, and the expected speed at the end of the road.",
        "لأن معدل النمو هو الرقم اللي بيتحكم في كل حساب طويل المدى: نصيب الفرد، والإسكان، والمدارس.|Because the growth rate drives every long-run calculation: per-person income, housing, schools."),
  run: function () {
    var p = peakOf("GROW", "EGY", Y0, EST), l = latest("GROW", "EGY", EST), e = val("GROW", "EGY", Y1);
    return {
      html: figs([p ? fCalc(t("أعلى معدل (" + p.y + ")", "Peak (" + p.y + ")"), p.v, "%", prov("GROW", p.y, cname("EGY"))) : ["—", "—", "", ""],
        l ? fAt("GROW", "EGY", l.y, t("آخر قياس (" + l.y + ")", "Latest (" + l.y + ")")) : ["—", "—", "", ""],
        fAt("GROW", "EGY", Y1, t("متوقع في " + Y1, "Projected in " + Y1))]),
      f: "peak = max GROW(y) for y ≤ " + EST + "\nlatest = GROW(" + (l ? l.y : "—") + ")\nprojected = GROW(" + Y1 + ")",
      as: T("المعدل المنشور محسوب من فرق السكان بين سنة واللي قبلها، وبيشمل الهجرة. النزول في المعدل مش معناه إن العدد بينزل، لكن إن الزيادة بتبقى أصغر.|The published rate is computed from the year-on-year population difference and includes migration. A falling rate does not mean the number is falling, only that the increase is getting smaller."),
      cn: T("أعلى معدل نمو مقاس كان " + fmt(p.v, 2) + "% في السنة سنة " + p.y + "، وآخر معدل مقاس " + fmt(l.v, 2) + "% سنة " + l.y + "، والمتوقع في " + Y1 + " هو " + (e === null ? "—" : fmt(e, 2) + "%") + ". النزول ده هو اللي بيخلي الزيادة السنوية تصغر سنة عن سنة.|The highest measured rate was " + fmt(p.v, 2) + "% a year in " + p.y + ", the latest measured rate is " + fmt(l.v, 2) + "% in " + l.y + ", and the projected rate in " + Y1 + " is " + (e === null ? "—" : fmt(e, 2) + "%") + ". That decline is what makes the annual increase shrink year after year.")
    };
  }});

ana({ sec: "pop", inds: ["GROW"],
  t: P("متى نزل معدل النمو تحت 2% وتحت 1%|When the growth rate fell below 2% and below 1%"),
  s: P("أول سنة مقاسة نزل فيها المعدل تحت كل عتبة، والزمن بين العتبتين.|The first measured year the rate falls below each threshold, and the time between them."),
  ex: X("بيدور على أول سنة نزل فيها المعدل تحت عتبة معينة، في السلسلة المقاسة فقط.|It finds the first year the rate falls below a threshold, using the measured series only.",
        "زي ما تلاحظ إن حرارة ابنك نزلت تحت 38: مش بنقول «حوالين»، بنقول أول يوم نزلت فيه.|Like noticing your child's fever dropped below 38: not \"around then\", but the first day it did.",
        "العتبات بتفرق في القرار: معدل 2% معناه تضاعف في 35 سنة، و1% معناه 70 سنة.|The thresholds matter for decisions: 2% doubles a population in 35 years, 1% in 70."),
  run: function () {
    var a = crossDown("GROW", "EGY", 2, Y0), b = crossDown("GROW", "EGY", 1, Y0);
    var rows = [["2%", a], ["1%", b]].map(function (p) {
      return row([{ html: p[0] }, p[1] ? { html: String(p[1].y) } : gapCell(), p[1] ? { html: fmt(p[1].v, 3) } : gapCell()]);
    });
    return {
      html: figs([a ? fYear(t("تحت 2%", "Below 2%"), a.y) : ["—", "—", "", ""],
        b ? fYear(t("تحت 1%", "Below 1%"), b.y) : ["—", "—", "", ""],
        (a && b) ? fYear(t("بين العتبتين", "Between them"), b.y - a.y) : ["—", "—", "", ""]]) +
        tbl([t("العتبة", "Threshold"), t("أول سنة", "First year"), t("المعدل المنشور", "Published rate")], rows),
      f: "year(thr) = min{ y ≤ " + EST + " : GROW(y) < thr }",
      as: T("الحساب على السنين المقاسة فقط. العتبة ممكن تتخطى في سنة واحدة، فالسنة بتاعة العبور الحقيقي ممكن تكون قبلها بشهور.|Only measured years are used. A threshold can be crossed mid-year, so the true crossing may be some months earlier."),
      cn: (a && b) ? T("المعدل نزل تحت 2% سنة " + a.y + " وتحت 1% سنة " + b.y + "، بينهم " + (b.y - a.y) + " سنة. المنحنى بيبطأ كل ما يقرب من الصفر، وده طبيعي في الانتقال السكاني.|The rate fell below 2% in " + a.y + " and below 1% in " + b.y + ", " + (b.y - a.y) + " years apart. The curve flattens as it approaches zero, which is what a demographic transition looks like.") : T("العتبات غير قابلة للحساب من السلسلة المنشورة.", "The thresholds cannot be read from the published series.")
    };
  }});

ana({ sec: "pop", inds: ["DOUB", "GROW"],
  t: P("زمن التضاعف: رقم المصدر مقابل حساب المعدل|Doubling time: the source's figure against the rate's own arithmetic"),
  s: P("مقارنة زمن التضاعف المنشور بما يعطيه معدل النمو نفسه، والفرق بينهم.|The published doubling time against the one the growth rate implies, and the gap between them."),
  ex: X("بياخد معدل النمو المنشور ويحسب منه زمن التضاعف بمعادلة اللوغاريتم، ويقارنه برقم المصدر.|It takes the published growth rate, computes the doubling time from it with the logarithm formula, and compares the result with the source's own figure.",
        "زي ما تحسب فايدة مركبة بنفسك وتقارنها بكشف البنك: لو الرقمين متقاربين، الحسابين متفقين.|Like computing compound interest yourself and comparing it with the bank's statement: if the two agree, both methods are consistent.",
        "ده اختبار اتساق: لو الرقمين مختلفين بشكل كبير، يبقى فيه حاجة في التعريف محتاجة توضيح.|This is a consistency test: a large gap would mean something in the definition needs explaining."),
  run: function () {
    var g = val("GROW", "EGY", EST), d = val("DOUB", "EGY", EST);
    var implied = (isNum(g) && g > 0) ? Math.log(2) / Math.log(1 + g / 100) : null;
    var gap = (isNum(d) && isNum(implied)) ? d - implied : null;
    return {
      html: figs([fAt("DOUB", "EGY", EST, t("زمن التضاعف المنشور", "Published doubling time")),
        fCalc(t("من المعدل", "From the rate"), implied, t("سنة", "years")),
        fCalc(t("الفرق", "Gap"), gap, t("سنة", "years")),
        fAt("GROW", "EGY", EST, t("المعدل المستخدم", "Rate used"))]),
      f: "implied = ln(2) ÷ ln(1 + g/100)\n         = 0.6931 ÷ ln(1 + " + (isNum(g) ? fmt(g, 3) : "—") + "/100) = " + (isNum(implied) ? fmt(implied, 2) : "—") + " years\npublished = " + (isNum(d) ? fmt(d, 2) : "—") + " years\ngap = published − implied = " + (isNum(gap) ? fmt(gap, 2) : "—") + " years",
      as: T("زمن التضاعف المنشور يفترض نمواً مركّباً بمعدل ثابت. الفرق معناه إن المصدر استخدم تقريباً أو معدلاً مختلفاً قليلاً، ومش معناه إن أحد الرقمين غلط.|The published doubling time assumes constant compound growth. A gap means the source used a different approximation or a slightly different rate, not that either figure is wrong."),
      cn: (isNum(gap) && Math.abs(gap) < 1.5) ? T("الرقمان متفقان: " + fmt(d, 1) + " سنة منشورة مقابل " + fmt(implied, 1) + " سنة محسوبة من المعدل، بفرق " + fmt(gap, 2) + " سنة. الحسابان متسقان.|The two agree: " + fmt(d, 1) + " years published against " + fmt(implied, 1) + " implied by the rate, a gap of " + fmt(gap, 2) + " years. Both methods are consistent.") : T("فيه فرق " + (isNum(gap) ? fmt(gap, 2) : "—") + " سنة بين الرقم المنشور والمحسوب، ويستاهل مراجعة تعريف المصدر قبل الاستخدام.|There is a " + (isNum(gap) ? fmt(gap, 2) : "—") + " year gap between the published and implied figures, worth checking against the source's definition before use.")
    };
  }});

ana({ sec: "pop", inds: ["POPCHG"],
  t: P("أكبر زيادة سنوية مطلقة|The largest single-year increase"),
  s: P("السنة اللي زاد فيها عدد السكان بأكبر رقم مطلق، ومقارنتها بآخر سنة مقاسة.|The year the population added the most people in absolute terms, compared with the latest measured year."),
  ex: X("بيدور على أعلى قيمة في سلسلة التغير السنوي المطلق، ويقارنها بآخر قيمة مقاسة.|It finds the highest value in the annual absolute change series and compares it with the latest measured value.",
        "زي ما تدور على الشهر اللي زاد فيه رصيدك بأكبر مبلغ، مش بأعلى نسبة.|Like finding the month your balance rose by the largest amount, not the largest percentage.",
        "الرقم المطلق هو اللي بيحدد كام مدرسة ومستشفى محتاجين، والنسبة هي اللي بتقول السرعة.|The absolute number sets how many schools and hospitals are needed; the rate tells you the speed."),
  run: function () {
    var p = peakOf("POPCHG", "EGY", Y0, EST), l = latest("POPCHG", "EGY", EST);
    return {
      html: figs([p ? fCalc(t("أكبر زيادة (" + p.y + ")", "Largest (" + p.y + ")"), mln("POPCHG", p.v), t("مليون نسمة", "million people"), prov("POPCHG", p.y, cname("EGY"))) : ["—", "—", "", ""],
        l ? fAt("POPCHG", "EGY", l.y, t("آخر قياس (" + l.y + ")", "Latest (" + l.y + ")")) : ["—", "—", "", ""],
        (p && l) ? fCalc(t("الفرق", "Difference"), mln("POPCHG", p.v - l.v), t("مليون نسمة", "million people")) : ["—", "—", "", ""]]),
      f: "peak = max POPCHG(y), y ≤ " + EST + "\nPOPCHG = Births − Deaths + NetMigrations  (thousands)",
      as: T("التغير السنوي المطلق = التغير الطبيعي + صافي الهجرة، وهو رقم المصدر نفسه. مقارنة سنة بأخرى بتتأثر بالهجرة في السنتين.|The annual change is natural change plus net migration, the source's own figure. Comparing one year with another is affected by migration in both years."),
      cn: T("أكبر زيادة سنوية كانت " + fmt(mln("POPCHG", p.v), 2) + " مليون نسمة في " + p.y + "، وآخر سنة مقاسة " + l.y + " أضافت " + fmt(mln("POPCHG", l.v), 2) + " مليون. الزيادة السنوية نزلت لكنها لسه موجبة.|The largest annual increase was " + fmt(mln("POPCHG", p.v), 2) + " million in " + p.y + "; the latest measured year, " + l.y + ", added " + fmt(mln("POPCHG", l.v), 2) + " million. The annual increase has fallen but is still positive.")
    };
  }});
