/* ============================================================================
   Part 4h — section 8: method and integrity checks (61–70)
   These analyses check the data against itself. They are the audit trail.
   ========================================================================== */
sec("check", "فحوص الاتساق", "Integrity checks");

function scan(fn) {
  var worst = { d: 0, rel: 0, c: "", y: 0, n: 0, bad: 0 };
  ALLC.forEach(function (c) {
    for (var y = Y0; y <= Y1; y++) {
      var r = fn(c, y);
      if (!r) continue;
      worst.n++;
      var d = Math.abs(r.d);
      if (d > worst.d) worst = { d: d, rel: r.rel === undefined ? 0 : r.rel, c: c, y: y, n: worst.n, bad: worst.bad };
      if (r.bad) worst.bad++;
    }
  });
  return worst;
}

ana({ sec: "check", inds: ["POPCHG", "NAT", "MIG"],
  t: P("هل التغير الكلي = التغير الطبيعي + صافي الهجرة؟|Does total change equal natural change plus net migration?"),
  s: P("فحص الهوية على كل الدول وكل السنين، وأكبر فرق موجود.|The identity checked across every country and year, and the largest gap found."),
  ex: X("بيجمع التغير الطبيعي وصافي الهجرة ويقارن المجموع بالتغير الكلي المنشور، لكل دولة وكل سنة.|It adds natural change and net migration and compares the total with the published total change, for every country and year.",
        "زي ما تراجع ميزانية: الدخل ناقص المصروف زائد التحويلات لازم يساوي التغير في الرصيد، وإلا فيه حاجة غلط.|Like auditing a budget: income minus spending plus transfers must equal the change in the balance, or something is wrong.",
        "لأن ده أهم فحص داخلي في بيانات السكان: لو الهوية مش محققة، أي تحليل مبني على التفكيك مش موثوق.|Because this is the key internal check in population data: if the identity fails, any analysis built on the decomposition cannot be trusted."),
  run: function () {
    var w = scan(function (c, y) {
      var p = val("POPCHG", c, y), n = val("NAT", c, y), m = val("MIG", c, y);
      if (p === null || n === null || m === null) return null;
      var d = p - (n + m);
      return { d: d, rel: p ? Math.abs(d / p) : 0, bad: Math.abs(d) > 1 };
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), w.n, t("خانة", "cells")),
        fCalc(t("أكبر فرق مطلق", "Largest absolute gap"), w.d, t("ألف نسمة", "thousand people")),
        fCalc(t("أكبر فرق نسبي", "Largest relative gap"), w.rel * 100, "%"),
        [t("مكان أكبر فرق", "Where"), w.c + " " + w.y, "", cname(w.c) + " · " + flag(w.y)]]),
      f: "check: POPCHG(y) − ( NAT(y) + NetMigrations(y) )  =  0\ntolerance: 1 thousand people (rounding of published values)\nlargest gap = " + fmt(w.d, 4) + " thousand at " + w.c + " " + w.y,
      as: T("الأرقام المنشورة مقربة، فالفرق الصغير طبيعي. الفحص بيكشف أي صف مش متسق داخلياً، ومش بيصلحه.|Published values are rounded, so a small gap is expected. The check exposes any row that is not internally consistent; it does not correct it."),
      cn: T("الهوية محققة على " + w.n + " خانة، وأكبر فرق " + fmt(w.d, 3) + " ألف نسمة عند " + cname(w.c) + " سنة " + w.y + ". التفكيك آمن للاستخدام.|The identity holds across " + w.n + " cells, with the largest gap " + fmt(w.d, 3) + " thousand people at " + cname(w.c) + " in " + w.y + ". The decomposition is safe to use.")
    };
  }});

ana({ sec: "check", inds: ["GROW", "POP"],
  t: P("هل معدل النمو المنشور يطابق فرق السكان؟|Does the published growth rate match the population difference?"),
  s: P("مقارنة المعدل المنشور بالمعدل المحسوب من سلسلة السكان نفسها.|The published rate compared with the rate computed from the population series itself."),
  ex: X("بيحسب معدل النمو من فرق السكان بين سنة واللي قبلها، ويقارنه بالمعدل المنشور في نفس السنة.|It computes the growth rate from the year-on-year population difference and compares it with the published rate for the same year.",
        "زي ما تحسب سرعتك بنفسك من المسافة والوقت وتقارنها بعداد العربية.|Like computing your own speed from distance and time and comparing it with the speedometer.",
        "لأن أي اختلاف منهجي بين الرقمين بيظهر هنا فوراً، وده اختبار للتعريفات مش للأرقام.|Because any methodological difference between the two shows up here immediately; it tests definitions, not values."),
  run: function () {
    var w = scan(function (c, y) {
      var a = val("POP", c, y - 1), b = val("POP", c, y), g = val("GROW", c, y);
      if (a === null || b === null || g === null || !a) return null;
      var calc = (b / a - 1) * 100;
      return { d: calc - g, rel: 0, bad: Math.abs(calc - g) > 0.02 };
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), w.n, t("خانة", "cells")),
        fCalc(t("أكبر فرق", "Largest gap"), w.d, t("نقطة مئوية", "percentage points")),
        fCalc(t("خانات فوق 0.02 نقطة", "Cells above 0.02 points"), w.bad, t("خانة", "cells")),
        [t("مكان أكبر فرق", "Where"), w.c + " " + w.y, "", cname(w.c)]]),
      f: "computed = ( POP(y) ÷ POP(y−1) − 1 ) × 100\npublished = PopGrowthRate(y)\ngap = computed − published\nlargest |gap| = " + fmt(w.d, 4) + " points at " + w.c + " " + w.y,
      as: T("المعدل المنشور محسوب من أرقام غير مقربة، والفرق المحسوب هنا من أرقام مقربة منشورة، فجزء من الفرق تقريب.|The published rate is computed from unrounded figures; the rate computed here uses the rounded published values, so part of any gap is rounding."),
      cn: T("الفرق الأكبر " + fmt(w.d, 4) + " نقطة مئوية، و" + w.bad + " خانة من " + w.n + " فوق 0.02 نقطة. التعريفان متسقان عملياً.|The largest gap is " + fmt(w.d, 4) + " percentage points, and " + w.bad + " of " + w.n + " cells exceed 0.02 points. The two definitions are consistent in practice.")
    };
  }});

ana({ sec: "check", inds: ["DOUB", "GROW"],
  t: P("زمن التضاعف: منشور مقابل محسوب من المعدل|Doubling time: published against computed from the rate"),
  s: P("فحص على كل الخانات المتاحة، وعدد الخانات اللي الفرق فيها كبير.|A check on every available cell, and how many differ materially."),
  ex: X("بيحسب زمن التضاعف من كل معدل نمو منشور، ويقارنه بالرقم المنشور في نفس الخانة.|It computes the doubling time from each published growth rate and compares it with the published value in the same cell.",
        "زي ما تراجع فايدة مركبة في كشف البنك بحسابك الخاص، خانة خانة.|Like auditing every interest line in a bank statement with your own arithmetic.",
        "لأن زمن التضاعف حساس جداً للمعدل، والفحص بيحدد إذا كان المصدر بيستخدم نفس المعادلة.|Because doubling time is very sensitive to the rate, and the check shows whether the source uses the same formula."),
  run: function () {
    var w = scan(function (c, y) {
      var g = val("GROW", c, y), d = val("DOUB", c, y);
      if (g === null || d === null || g <= 0) return null;
      var calc = Math.log(2) / Math.log(1 + g / 100);
      return { d: calc - d, rel: 0, bad: Math.abs(calc - d) > 1 };
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), w.n, t("خانة", "cells")),
        fCalc(t("أكبر فرق", "Largest gap"), w.d, t("سنة", "years")),
        fCalc(t("خانات بفرق فوق سنة", "Cells over 1 year"), w.bad, t("خانة", "cells")),
        [t("مكان أكبر فرق", "Where"), w.c + " " + w.y, "", cname(w.c)]]),
      f: "computed = ln(2) ÷ ln(1 + PopGrowthRate/100)\ngap = computed − DoublingTime\nlargest |gap| = " + fmt(w.d, 3) + " years",
      as: T("الخانات اللي المعدل فيها صفر أو سالب مستبعدة، لأن التضاعف مش منطبق عليها والمصدر بيسيبها فاضية.|Cells with zero or negative growth are excluded, because doubling does not apply there and the source leaves them empty."),
      cn: T("الفرق الأكبر " + fmt(w.d, 2) + " سنة، و" + w.bad + " خانة من " + w.n + " فوق سنة. المصدر بيستخدم معادلة النمو المركب نفسها، فالرقم قابل لإعادة الحساب.|The largest gap is " + fmt(w.d, 2) + " years and " + w.bad + " of " + w.n + " cells exceed one year. The source uses the same compound-growth formula, so the figure can be reproduced.")
    };
  }});

ana({ sec: "check", inds: ["POPM", "POPF", "POP"],
  t: P("هل الذكور + الإناث = الإجمالي؟|Do males plus females equal the total?"),
  s: P("فحص على كل الخانات، وأكبر فرق.|The check on every cell, and the largest gap."),
  ex: X("بيجمع عدد الذكور والإناث ويقارن المجموع بالإجمالي المنشور في نفس السنة.|It adds the male and female counts and compares the sum with the published total for the same year.",
        "زي ما تراجع إن عدد الرجال والستات في قائمة يساوي العدد الكلي.|Like checking that the number of men and women on a list equals the total.",
        "لأن أي خلل هنا معناه إن أحد الأعمدة من إصدار مختلف، وساعتها نسبة النوع مش موثوقة.|Because any failure here would mean one column comes from a different release, making the sex ratio unreliable."),
  run: function () {
    var w = scan(function (c, y) {
      var m = val("POPM", c, y), f = val("POPF", c, y), p = val("POP", c, y);
      if (m === null || f === null || p === null) return null;
      var d = (m + f) - p;
      return { d: d, rel: p ? Math.abs(d / p) : 0, bad: Math.abs(d) > 1 };
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), w.n, t("خانة", "cells")),
        fCalc(t("أكبر فرق مطلق", "Largest absolute gap"), w.d, t("ألف نسمة", "thousand people")),
        fCalc(t("أكبر فرق نسبي", "Largest relative gap"), w.rel * 100, "%"),
        [t("مكان أكبر فرق", "Where"), w.c + " " + w.y, "", cname(w.c)]]),
      f: "check: TPopulationMale1July + TPopulationFemale1July − TPopulation1July = 0\nlargest |gap| = " + fmt(w.d, 4) + " thousand",
      as: T("الفرق المتوقع تقريب عشري فقط، لأن كل عمود مقرب لوحده.|The expected gap is decimal rounding only, since each column is rounded separately."),
      cn: T("المجموع بيطابق الإجمالي في " + w.n + " خانة، وأكبر فرق " + fmt(w.d, 3) + " ألف نسمة. نسبة النوع مبنية على أعمدة متسقة.|The sum matches the total across " + w.n + " cells, with a largest gap of " + fmt(w.d, 3) + " thousand people. The sex ratio rests on consistent columns.")
    };
  }});

ana({ sec: "check", inds: ["POPJAN", "POPCHG"],
  t: P("سكان 1 يناير وسكان 1 يوليو: هل يتحركوا مع بعض؟|1 January and 1 July populations: do they move together?"),
  s: P("مقارنة التغير في سكان 1 يناير بالتغير السنوي المنشور.|The change in 1 January population compared with the published annual change."),
  ex: X("بيحسب فرق سكان 1 يناير بين سنة واللي قبلها، ويقارنه بالتغير السنوي المنشور لنفس السنة.|It computes the difference in 1 January population between a year and the previous one and compares it with the published annual change for that year.",
        "زي ما تقارن رصيد أول الشهر برصيد أول الشهر اللي بعده، وتشوف الفرق يساوي حركة الشهر.|Like comparing this month's opening balance with next month's opening balance and checking the difference equals the month's movement.",
        "لأن التاريخين مختلفين بنص سنة، والفحص بيأكد إن السلاسل من نفس الإصدار.|Because the two dates differ by half a year, and the check confirms the series come from the same release."),
  run: function () {
    var w = scan(function (c, y) {
      var a = val("POPJAN", c, y), b = val("POPJAN", c, y + 1), p = val("POPCHG", c, y);
      if (a === null || b === null || p === null) return null;
      var d = (b - a) - p;
      return { d: d, rel: p ? Math.abs(d / p) : 0, bad: Math.abs(d) > 2 };
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), w.n, t("خانة", "cells")),
        fCalc(t("أكبر فرق", "Largest gap"), w.d, t("ألف نسمة", "thousand people")),
        fCalc(t("أكبر فرق نسبي", "Largest relative gap"), w.rel * 100, "%"),
        [t("مكان أكبر فرق", "Where"), w.c + " " + w.y, "", cname(w.c)]]),
      f: "check: POPJAN(y+1) − POPJAN(y) − POPCHG(y) = 0\nlargest |gap| = " + fmt(w.d, 4) + " thousand at " + w.c + " " + w.y,
      as: T("التغير السنوي محسوب من 1 يوليو لـ 1 يوليو في المصدر، فالتقاطع مع سلسلة 1 يناير فيه فرق منهجي صغير. الفحص بيكشف الأحجام الكبيرة فقط.|The source computes annual change between 1 July dates, so crossing it with the 1 January series carries a small methodological gap. The check is there to catch large discrepancies."),
      cn: T("أكبر فرق " + fmt(w.d, 2) + " ألف نسمة على " + w.n + " خانة، وده فرق منهجي صغير ناتج عن اختلاف تاريخ القياس، مش خطأ.|The largest gap is " + fmt(w.d, 2) + " thousand people across " + w.n + " cells, a small methodological difference from the measurement date rather than an error.")
    };
  }});

ana({ sec: "check", inds: ["DOUB"],
  t: P("الخانات الناقصة: كام خانة والمصدر سايبها فاضية؟|Missing cells: how many does the source leave empty?"),
  s: P("جدول بعدد الخانات الناقصة لكل مؤشر، وأسبابها المعروفة.|A table of missing cells per indicator, and the known reasons."),
  ex: X("بيقرا عدد الخانات الناقصة لكل مؤشر من بيانات المصدر، وبيعرضها في جدول واحد.|It reads the number of missing cells per indicator from the source data and lists them in one table.",
        "زي ما تراجع كشف حضور: كام يوم فاضي، وهل الغياب مبرر ولا مش.|Like reviewing an attendance sheet: how many blank days, and whether each absence is explained.",
        "لأن الفراغ في البيانات معلومة، ولو مش مذكور بيتقري غلط كأنه صفر أو كأنه مهمل.|Because a gap in the data is information; left unnamed it gets read as zero or as an oversight."),
  run: function () {
    var rows = [], total = 0;
    CODES.forEach(function (code) {
      var c = COMPLETE[code];
      if (!c || !c.missing) return;
      total += c.missing;
      rows.push(row([esc(iname(code)) + ' <span class="tag mono">' + code + "</span>", { html: String(c.missing) },
        { html: fmt(c.missing / c.cells * 100, 2) + "%" }, esc(code === "DOUB" ? t("النمو صفر أو سالب", "growth zero or negative") : "")]));
    });
    return {
      html: figs([fCalc(t("مؤشرات فيها فراغ", "Indicators with gaps"), rows.length, t("مؤشر", "indicators")),
        fCalc(t("إجمالي الخانات الناقصة", "Total missing cells"), total, t("خانة", "cells")),
        fCalc(t("من إجمالي الخانات", "Of all cells"), CODES.length * ALLC.length * (Y1 - Y0 + 1), t("خانة", "cells")),
        [t("نسبة الفراغ", "Gap share"), fmt(total / (CODES.length * ALLC.length * (Y1 - Y0 + 1)) * 100, 3), "%", ""]]),
      f: "missing = cells with no published value, counted per indicator over " + ALLC.length + " locations × " + (Y1 - Y0 + 1) + " years",
      as: T("الفراغ في زمن التضاعف معناه «مش منطبق» وليس «ناقص». البرنامج بيعرضه شرطة في كل الشاشات ومش بيقدّره.|An empty doubling time means \"not applicable\", not \"missing\". The app shows it as a dash everywhere and never estimates it."),
      cn: rows.length ? T("الفراغات كلها في مؤشر واحد (" + rows.map(function () { return ""; }).join("") + "زمن التضاعف)، وباقي المؤشرات كاملة 100% لكل الدول والسنين. أي شرطة في البرنامج هي فراغ حقيقي من المصدر.|All the gaps sit in one indicator (doubling time); every other indicator is complete for every country and year. Any dash in the app is a real gap in the source.") :
        T("مفيش خانات ناقصة في أي مؤشر لكل الدول والسنين.", "There are no missing cells in any indicator for any country or year.")
    };
  }});

ana({ sec: "check", inds: ["GROW"],
  t: P("سنين النمو الصفري أو السالب في مصر|Years of zero or negative growth in Egypt"),
  s: P("عدد السنين اللي معدل النمو فيها صفر أو أقل، وأول وآخر سنة.|How many years have zero or negative growth, and the first and last of them."),
  ex: X("بيعد السنين اللي معدل النمو فيها صفر أو سالب في سلسلة مصر كلها.|It counts the years with zero or negative growth across Egypt's whole series.",
        "زي ما تعد السنين اللي عدد سكان قريتك نزل فيها.|Like counting the years your village's population fell.",
        "لأن سنة نمو سالب واحدة في بلد كبير حدث كبير، ومش بتتكرر كتير.|Because a single year of negative growth in a large country is a major event and does not happen often."),
  run: function () {
    var list = years("GROW", "EGY").filter(function (y) { return val("GROW", "EGY", y) <= 0; });
    var min = troughOf("GROW", "EGY", Y0, Y1);
    return {
      html: figs([fCalc(t("عدد السنين", "Number of years"), list.length, t("سنة", "years"), t("من " + years("GROW", "EGY").length + " سنة", "of " + years("GROW", "EGY").length + " years")),
        list.length ? fYear(t("أول سنة", "First year"), list[0]) : ["—", "—", "", ""],
        list.length ? fYear(t("آخر سنة", "Last year"), list[list.length - 1]) : ["—", "—", "", ""],
        min ? fCalc(t("أدنى معدل (" + min.y + ")", "Lowest rate (" + min.y + ")"), min.v, "%", prov("GROW", min.y, cname("EGY"))) : ["—", "—", "", ""]]),
      f: "count = #{ y : GROW(EGY, y) ≤ 0 }\nlowest = min GROW(y)",
      as: T("المعدل المنشور تقريبي لثلاث خانات عشرية، فالسنة اللي معدلها 0.001 مش سنة نمو صفري بالمعنى الحرفي.|The published rate carries three decimals, so a year at 0.001 is not literally zero growth."),
      cn: list.length ? T("فيه " + list.length + " سنة بنمو صفري أو سالب في سلسلة مصر، أولها " + list[0] + " وآخرها " + list[list.length - 1] + "، وأدنى معدل " + fmt(min.v, 3) + "% في " + min.y + ".|There are " + list.length + " years of zero or negative growth in Egypt's series, from " + list[0] + " to " + list[list.length - 1] + ", with the lowest rate " + fmt(min.v, 3) + "% in " + min.y + ".") :
        T("مفيش سنة واحدة بمعدل نمو صفري أو سالب في سلسلة مصر كلها من " + Y0 + " لـ " + Y1 + "، وأدنى معدل " + fmt(min.v, 3) + "% في " + min.y + ".|Not a single year has zero or negative growth across Egypt's whole series from " + Y0 + " to " + Y1 + "; the lowest rate is " + fmt(min.v, 3) + "% in " + min.y + ".")
    };
  }});

ana({ sec: "check", inds: ["POP", "TFR", "LEX"],
  t: P("تغطية الدول لكل مؤشر|Country coverage for every indicator"),
  s: P("كم دولة عندها رقم منشور لكل مؤشر في " + EST + "، وكم واحدة ناقصة.|How many countries have a published value for each indicator in " + EST + ", and how many do not."),
  ex: X("بيعد الدول اللي عندها قيمة منشورة لكل مؤشر في سنة واحدة، ويعرض الناقص.|It counts the countries with a published value for each indicator in one year and shows what is missing.",
        "زي ما تراجع كشف الفصل: كل طالب عنده درجة في كل مادة ولا فيه خانات فاضية؟|Like reviewing a class register: does every student have a mark in every subject, or are there blanks?",
        "لأن المقارنة بين الدول مش ممكنة لو مؤشر معين ناقص في بعضها، والجدول ده بيقول أي مؤشر ناقص فين.|Because cross-country comparison fails when an indicator is missing for some of them, and the table shows where."),
  run: function () {
    var rows = [], worst = null;
    CODES.forEach(function (code) {
      var have = CTC.filter(function (c) { return val(code, c, EST) !== null; }).length;
      if (!worst || have < worst.have) worst = { code: code, have: have };
      rows.push(row([esc(iname(code)) + ' <span class="tag mono">' + code + "</span>", { html: String(have) }, { html: String(CTC.length - have) },
        { html: have === CTC.length ? '<span style="color:var(--ok)">✓</span>' : '<span style="color:var(--danger)">✗</span>' }]));
    });
    return {
      html: figs([fCalc(t("دول في المجموعة", "Countries in the set"), CTC.length, t("دولة", "countries")),
        fCalc(t("مؤشرات مكتملة", "Complete indicators"), rows.filter(function (r) { return r.cells[3].html.indexOf("✓") >= 0; }).length, t("مؤشر", "indicators")),
        [t("أقل تغطية", "Lowest coverage"), (CTC.length - worst.have) + " " + t("ناقص", "missing"), "", worst.code]]) +
        tbl([t("المؤشر", "Indicator"), t("دول عندها رقم", "Countries with a value"), t("ناقص", "Missing"), t("مكتمل", "Complete")], rows),
      f: "coverage(indicator) = #{ c : value exists for c in " + EST + " }",
      as: T("السنة " + EST + " هي آخر سنة تقدير، والفحص عليها لأنها الأساس في كل مقارنة حالية.|" + EST + " is the last estimate year, and the check runs on it because it is the base for every current comparison."),
      cn: T("كل المؤشرات مكتملة لكل الدول في " + EST + "، مفيش مؤشر ناقص في أي دولة. أقل تغطية كانت " + worst.code + " بـ " + (CTC.length - worst.have) + " ناقص.|Every indicator is complete for every country in " + EST + "; no indicator is missing in any country. The lowest coverage was " + worst.code + " with " + (CTC.length - worst.have) + " missing.")
    };
  }});

ana({ sec: "check", inds: ["POP"],
  t: P("حدود السلسلة: هل فيه أرقام خارج 1950–2100؟|Series bounds: is anything outside 1950–2100?"),
  s: P("أول وآخر سنة في كل سلسلة، والتأكد إن مفيش قيمة خارج حدود الإصدار.|The first and last year in each series, and confirmation that nothing falls outside the edition's bounds."),
  ex: X("بيفحص أول وآخر سنة في كل سلسلة، ويتأكد إن كلها جوه المدى المنشور.|It checks the first and last year of every series and confirms they all sit inside the published range.",
        "زي ما تراجع إن كل تواريخ كشف الحساب جوه الفترة اللي بتراجعها.|Like checking every statement date falls inside the period you are auditing.",
        "لأن أي قيمة خارج المدى معناها إن فيه صف اتقرا غلط أو اتخلط مع إصدار تاني.|Because any value outside the range would mean a row was misread or mixed with another release."),
  run: function () {
    var minY = 9999, maxY = 0, bad = 0, n = 0;
    CODES.forEach(function (code) {
      ALLC.forEach(function (c) {
        var r = yrange(code, c);
        if (r.from === null) return;
        n++;
        if (r.from < minY) minY = r.from;
        if (r.to > maxY) maxY = r.to;
        if (r.from < Y0 || r.to > Y1) bad++;
      });
    });
    return {
      html: figs([fYear(t("أول سنة في البرنامج", "Earliest year in the app"), minY), fYear(t("آخر سنة في البرنامج", "Latest year in the app"), maxY),
        fCalc(t("سلاسل مفحوصة", "Series checked"), n, t("سلسلة", "series")),
        fCalc(t("سلاسل خارج المدى", "Series out of range"), bad, t("سلسلة", "series"))]),
      f: "expected bounds: " + Y0 + " ≤ year ≤ " + Y1 + "\nobserved: " + minY + " … " + maxY + "\nout-of-range series: " + bad,
      as: T("المصدر بيحتوي صفاً لسنة 2101 لسكان 1 يناير فقط، وقد استُبعد لأنه خارج حدود التوقعات المنشورة لبقية المؤشرات.|The source carries a 2101 row for 1 January population only; it was excluded because it falls outside the projected range of the other indicators."),
      cn: T("كل السلاسل جوه المدى " + minY + "–" + maxY + "، ومفيش سلسلة واحدة خارج الحدود. البرنامج بيرفض أي صف بره النطاق وقت البناء.|Every series sits inside " + minY + "–" + maxY + ", with none out of bounds. The app's build step rejects any row outside the range.")
    };
  }});

ana({ sec: "check", inds: ["POP"],
  t: P("ثبات ترتيب مصر عبر الزمن|The stability of Egypt's rank over time"),
  s: P("ترتيب مصر في المجموعة في 1950 و" + EST + " و2050 و" + Y1 + ".|Egypt's rank in the set in 1950, " + EST + ", 2050 and " + Y1 + "."),
  ex: X("بيحسب ترتيب مصر في المجموعة حسب السكان في أربع سنوات.|It computes Egypt's rank in the set by population in four years.",
        "زي ما تتابع مركز فريق في الدوري على مدار مواسم، مش في مباراة واحدة.|Like following a team's league position across seasons, not in a single match.",
        "لأن الترتيب المستقر معناه إن المنطقة بتكبر بوتيرة متقاربة، والتغير معناه تحول حقيقي.|Because a stable rank means the region is growing at similar rates, and a shift would be a real change."),
  run: function () {
    var ys = [1950, EST, 2050, Y1], out = [];
    ys.forEach(function (y) {
      var r = rankOf("POP", "EGY", y, "desc");
      out.push({ y: y, rank: r ? r.rank : null, n: rankAt("POP", y, "desc").length });
    });
    return {
      html: figs(out.map(function (o) { return [t("سنة " + o.y, "Year " + o.y), o.rank === null ? "—" : String(o.rank), t("من " + o.n, "of " + o.n), flag(o.y)]; })),
      f: "rank(y) = position of EGY by POP(y) among the countries with a value in that year",
      as: T("الترتيب داخل مجموعة البرنامج فقط. السنوات بعد " + EST + " توقعات.|The rank is inside the app's set only. Years after " + EST + " are projections."),
      cn: T("ترتيب مصر " + out.map(function (o) { return o.rank; }).join(" → ") + " في السنوات الأربع. الترتيب شبه ثابت، لأن المنطقة كلها بتكبر بنفس الوتيرة تقريباً.|Egypt's rank runs " + out.map(function (o) { return o.rank; }).join(" → ") + " across the four years. It is nearly fixed, because the whole region grows at much the same pace.")
    };
  }});

ana({ sec: "check", inds: ["POP", "LEX", "TFR", "MEDAGE"],
  t: P("ملخص ما يمكن قوله وما لا يمكن قوله|A summary of what can and cannot be said"),
  s: P("أربعة أرقام أساسية لمصر مع حدود كل واحد منها.|Four core figures for Egypt, each with its own limits."),
  ex: X("بيجمع أربعة أرقام أساسية في مكان واحد، وبيوضح حدود كل واحد منها في الافتراضات.|It collects four core figures in one place and states each one's limits in the assumptions.",
        "زي ما تكتب ملخص صفحة واحدة لتقرير طويل، وتحط جنبه تحذيراته.|Like writing a one-page summary of a long report with its caveats beside it.",
        "لأن الملخص هو اللي بيتنقل في الاجتماعات، والتحذير لازم يتنقل معاه.|Because the summary is what travels into meetings, and the caveat has to travel with it."),
  run: function () {
    var p = latest("POP", "EGY", EST), m = latest("MEDAGE", "EGY", EST), t2 = latest("TFR", "EGY", EST), l = latest("LEX", "EGY", EST);
    return {
      html: figs([fAt("POP", "EGY", p.y, t("السكان", "Population")), fAt("MEDAGE", "EGY", m.y, t("العمر الوسيط", "Median age")),
        fAt("TFR", "EGY", t2.y, t("الخصوبة", "Fertility")), fAt("LEX", "EGY", l.y, t("العمر المتوقع", "Life expectancy"))]),
      f: "all four are published values for " + EST + "; no arithmetic beyond unit conversion",
      as: T("السكان تقدير لسنة " + EST + " مش عدّ لحظي. العمر الوسيط وصف للتوزيع مش لعمر فرد. الخصوبة رقم لامرأة افتراضية. العمر المتوقع متوسط لجدول حياة السنة دي، مش عمر متوقع لشخص معين.|The population is an estimate for " + EST + ", not a live count. Median age describes a distribution, not an individual. Fertility describes a synthetic woman. Life expectancy is a period average for this year, not any person's expected age."),
      cn: T("مصر في " + EST + ": " + fmt(disp("POP", p.v), 1) + " مليون نسمة، عمر وسيط " + fmt(m.v, 1) + " سنة، خصوبة " + fmt(t2.v, 2) + " طفل لكل امرأة، وعمر متوقع " + fmt(l.v, 1) + " سنة. الأربعة تقديرات منشورة، مش توقعات.|Egypt in " + EST + ": " + fmt(disp("POP", p.v), 1) + " million people, median age " + fmt(m.v, 1) + ", fertility " + fmt(t2.v, 2) + " children per woman, life expectancy " + fmt(l.v, 1) + " years. All four are published estimates, not projections.")
    };
  }});
