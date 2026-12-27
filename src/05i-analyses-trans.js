/* ============================================================================
   Part 4i — section 9: the transition and its momentum (72–80)
   ========================================================================== */
sec("trans", "التحول السكاني والزخم", "The transition and its momentum");

function fN(l, v, u, d, n) { return [l, isNum(v) ? fmt(v, d === undefined ? 1 : d) : "—", u, n || t("حساب هذا البرنامج", "this app's arithmetic")]; }
function fYr2(l, y, n) { return [l, (y === null || y === undefined) ? "—" : String(y), t("سنة", "year"), n || t("حساب هذا البرنامج", "this app's arithmetic")]; }
function PC(v, d) { return isNum(v) ? fmt(v, d === undefined ? 1 : d) + "%" : "—"; }
function depTotal(c, y) { var a = val("A014", c, y), b = val("A1564", c, y), e = val("A65P", c, y); return (a === null || b === null || e === null || !b) ? null : (a + e) / b * 100; }
function depOld(c, y) { var b = val("A1564", c, y), e = val("A65P", c, y); return (b && e !== null) ? e / b * 100 : null; }

ana({ sec: "trans", inds: ["TFR", "POP"],
  t: P("متى تنزل الخصوبة تحت الإحلال، والسكان بيفضلوا يزيدوا لامتى|When fertility falls below replacement, and how long population keeps growing"),
  s: P("سنة نزول الخصوبة المتوقعة تحت 2.1 طفل لكل ست، والزيادة السكانية اللي بتحصل بعدها.|The projected year fertility drops below 2.1 children per woman, and the population increase that still follows it."),
  ex: X("بيدور على أول سنة متوقعة تنزل فيها الخصوبة تحت 2.1، وبيجمع السكان من السنة دي لأعلى رقم في التوقع.|It finds the first projected year fertility falls below 2.1, then measures the population from that year to the highest projected value.",
        "زي عربية بتفصل بنزين وهي ماشية: الخصوبة نزلت، بس الزخم اللي في العجلات بيخليها تكمل مسافة.|Like a car whose engine cuts out while rolling: fertility has fallen, but the momentum carries the population further.",
        "لأن نزول الخصوبة تحت الإحلال بيتقرأ غلط على إنه نهاية النمو. الزخم في تركيبة الأعمار بيخلي العدد يكمل زيادة سنين طويلة.|Because fertility falling below replacement is often misread as the end of growth. The age structure carries the number up for decades."),
  run: function () {
    var hit = null, y;
    for (y = PRJ; y <= Y1; y++) { var v = val("TFR", "EGY", y); if (v !== null && v < 2.1) { hit = { y: y, v: v }; break; } }
    var pk = peakOf("POP", "EGY", PRJ, Y1);
    var atHit = hit ? val("POP", "EGY", hit.y) : null;
    var add = (hit && pk) ? pk.v - atHit : null;
    var yrs = (hit && pk) ? pk.y - hit.y : null;
    return {
      html: figs([hit ? fAt("TFR", "EGY", hit.y, t("أول سنة تحت الإحلال", "First year below replacement")) : ["—", "—", "", ""],
        hit ? fAt("POP", "EGY", hit.y, t("السكان في " + hit.y, "Population in " + hit.y)) : ["—", "—", "", ""],
        pk ? fAt("POP", "EGY", pk.y, t("أعلى قيمة متوقعة", "Highest projected value")) : ["—", "—", "", ""],
        fN(t("الزيادة بعد الإحلال", "Increase after replacement"), disp("POP", add), t("مليون نسمة", "million people"))]),
      f: "first y where TFR(y) < 2.1 = " + (hit ? hit.y + "  (TFR = " + fmt(hit.v, 3) + ")" : "not reached by " + Y1) +
        "\nPOP(" + (hit ? hit.y : "—") + ") = " + (isNum(atHit) ? fmt(disp("POP", atHit), 1) : "—") + " million" +
        "\nPOP(" + (pk ? pk.y : "—") + ") = " + (pk ? fmt(disp("POP", pk.v), 1) : "—") + " million" +
        "\nincrease after replacement = " + (isNum(add) ? fmt(disp("POP", add), 1) : "—") + " million over " + (yrs === null ? "—" : yrs) + " years",
      as: T("الرقم كله من السيناريو المتوسط، ومفيش أي نموذج إضافي: الفرق بين قيمتين منشورتين. الزخم محسوب من تركيبة الأعمار اللي المصدر بيفترضها، مش من معدل مواليد جديد.|Every value comes from the medium variant with no extra model: it is the difference between two published values. The momentum is the one implied by the age structure the source assumes, not by any new birth rate."),
      cn: (hit && pk) ? T("الخصوبة المتوقعة تنزل تحت الإحلال سنة " + hit.y + "، ومع ذلك السكان بيكملوا زيادة " + fmt(disp("POP", add), 1) + " مليون نسمة بين " + hit.y + " و" + pk.y + ". ده زخم تركيبة الأعمار: الجيل اللي اتولد كبير بيدخل سن الإنجاب، فالنمو بيكمل بعد ما الخصوبة تكون نزلت.|Projected fertility falls below replacement in " + hit.y + ", and the population still adds " + fmt(disp("POP", add), 1) + " million between " + hit.y + " and " + pk.y + ". That is age-structure momentum: large cohorts reach childbearing age, so growth continues after fertility itself has fallen.") : T("الخصوبة المتوقعة لا تنزل تحت الإحلال داخل مدى السلسلة، فالزخم غير قابل للحساب هنا.|Projected fertility does not fall below replacement inside the series, so the momentum cannot be computed here.")
    };
  }});

ana({ sec: "trans", inds: ["BIRTHS", "DEATHS"],
  t: P("كام مولود لكل وفاة؟|How many births per death?"),
  s: P("نسبة المواليد للوفيات في أربع سنوات، وأول سنة تنزل فيها النسبة تحت 2.|The births-to-deaths ratio in four years, and the first year it falls below 2."),
  ex: X("بيقسم عدد المواليد السنوي على عدد الوفيات السنوي في نفس السنة.|It divides the annual births by the annual deaths in the same year.",
        "زي ما تقول في عيلة: كل وفاة بيقابلها كام مولود جديد، عشان تعرف العيلة بتكبر ولا بتقف.|Like saying, in a family, how many new births there are for each death, to see whether it is growing or standing still.",
        "لأن النسبة دي هي أبسط تعبير عن الزخم الطبيعي، وبتقول امتى المواليد والوفيات هيقربوا من بعض.|Because this ratio is the simplest expression of natural momentum, and it says when births and deaths come close to balancing."),
  run: function () {
    var ys = [1950, EST, 2050, Y1], rows = [], r = {};
    ys.forEach(function (yy) {
      var b = val("BIRTHS", "EGY", yy), d = val("DEATHS", "EGY", yy);
      r[yy] = (isNum(b) && isNum(d) && d) ? b / d : null;
      rows.push(row([{ html: String(yy) + " · " + flag(yy) }, { html: fmt(b, 1) }, { html: fmt(d, 1) },
        { html: r[yy] === null ? "—" : fmt(r[yy], 2) }]));
    });
    var below = null;
    for (var yy = PRJ; yy <= Y1; yy++) { var q = val("BIRTHS", "EGY", yy), w = val("DEATHS", "EGY", yy); if (isNum(q) && isNum(w) && w && q / w < 2) { below = { y: yy, v: q / w }; break; } }
    return {
      html: figs([fAt("BIRTHS", "EGY", EST, t("مواليد " + EST, "Births " + EST)), fAt("DEATHS", "EGY", EST, t("وفيات " + EST, "Deaths " + EST)),
        fN(t("مولود لكل وفاة", "Births per death"), r[EST], t("مولود/وفاة", "births/death"), 2),
        below ? fYr2(t("أول سنة تحت 2", "First year below 2"), below.y) : fYr2(t("أول سنة تحت 2", "First year below 2"), null)]) +
        tbl([t("السنة", "Year"), t("المواليد (ألف)", "Births (thousand)"), t("الوفيات (ألف)", "Deaths (thousand)"), t("مولود لكل وفاة", "Births per death")], rows),
      f: "ratio(y) = BIRTHS(y) ÷ DEATHS(y)\nratio(" + EST + ") = " + fmt(val("BIRTHS", "EGY", EST), 1) + " ÷ " + fmt(val("DEATHS", "EGY", EST), 1) + " = " + (isNum(r[EST]) ? fmt(r[EST], 2) : "—") +
        "\nratio(" + Y1 + ") = " + fmt(val("BIRTHS", "EGY", Y1), 1) + " ÷ " + fmt(val("DEATHS", "EGY", Y1), 1) + " = " + (isNum(r[Y1]) ? fmt(r[Y1], 2) : "—"),
      as: T("المواليد والوفيات المنشورة بالألف، والنسبة بينهم مش متأثرة بالوحدة. النسبة مش معدل خصوبة: بتتأثر بحجم جيل الأمهات نفسه.|Births and deaths are published in thousands; the ratio is unit-free. It is not a fertility rate: it depends on the size of the mothers' cohort itself."),
      cn: T("سنة " + EST + " كان فيه " + (isNum(r[EST]) ? fmt(r[EST], 2) : "—") + " مولود لكل وفاة، وسنة " + Y1 + " الرقم بينزل لـ " + (isNum(r[Y1]) ? fmt(r[Y1], 2) : "—") + ". النسبة بتقرب من واحد من الناحيتين: مواليد بتنزل ووفيات بتطلع." + (below ? " وبتنزل تحت 2 سنة " + below.y + "." : ""),
        "In " + EST + " there were " + (isNum(r[EST]) ? fmt(r[EST], 2) : "—") + " births per death; in " + Y1 + " the figure falls to " + (isNum(r[Y1]) ? fmt(r[Y1], 2) : "—") + ". The ratio approaches one from both ends: births fall and deaths rise." + (below ? " It drops below 2 in " + below.y + "." : ""))
    };
  }});

ana({ sec: "trans", inds: ["BIRTHS", "DEATHS", "NAT"],
  t: P("أقرب سنة لتعادل المواليد والوفيات|The closest year to births meeting deaths"),
  s: P("أصغر فرق بين المواليد والوفيات في التوقع، وسنته، وهل وصل لصفر.|The smallest gap between births and deaths in the projection, its year, and whether it reached zero."),
  ex: X("بيحسب الفرق بين المواليد والوفيات كل سنة في التوقع، وبياخد أصغر فرق.|It computes the births-minus-deaths gap for every projected year and takes the smallest.",
        "زي ما تدور على أقرب لحظة في يوم كامل لتعادل الميزان، مش على اللحظة اللي بعده.|Like looking for the closest moment in a day when the scales balance, not the moment after.",
        "لأن سنة التعادل هي اللحظة اللي بينتهي فيها النمو الطبيعي، وهي أهم نقطة في أي مسار سكاني.|Because the balancing year is when natural growth ends, and it is the single most important point on any population path."),
  run: function () {
    var best = null, neg = null, y;
    for (y = PRJ; y <= Y1; y++) {
      var b = val("BIRTHS", "EGY", y), d = val("DEATHS", "EGY", y);
      if (!isNum(b) || !isNum(d)) continue;
      var m = b - d;
      if (!best || m < best.m) best = { y: y, m: m, b: b, d: d };
      if (m <= 0 && !neg) neg = { y: y, m: m };
    }
    return {
      html: figs([best ? fAt("BIRTHS", "EGY", best.y, t("مواليد " + best.y, "Births " + best.y)) : ["—", "—", "", ""],
        best ? fAt("DEATHS", "EGY", best.y, t("وفيات " + best.y, "Deaths " + best.y)) : ["—", "—", "", ""],
        fN(t("أصغر فرق", "Smallest gap"), mln("NAT", best ? best.m : null), t("مليون نسمة", "million people")),
        fYr2(t("أول سنة تعادل أو سالب", "First year at or below zero"), neg ? neg.y : null)]),
      f: "margin(y) = BIRTHS(y) − DEATHS(y)\nmin over " + PRJ + "–" + Y1 + ": " + (best ? fmt(best.b, 1) + " − " + fmt(best.d, 1) + " = " + fmt(best.m, 1) + " thousand in " + best.y : "—"),
      as: T("المواليد والوفيات أرقام سنوية منشورة، والفرق بينهم هو التغير الطبيعي المنشور نفسه. الوصول للتعادل مش معناه توقف النمو، لأن الهجرة لسه بره الحساب.|Births and deaths are published annual figures and their difference is the published natural change itself. Reaching a balance does not stop growth, because migration is outside this arithmetic."),
      cn: (best && best.m > 0) ? T("داخل المدى لحد " + Y1 + " المواليد ما نزلوش تحت الوفيات: أصغر فرق " + fmt(mln("NAT", best.m), 2) + " مليون نسمة سنة " + best.y + ". النمو الطبيعي بيقرب من الصفر لكنه ما وصلهوش في السيناريو المتوسط.|Inside the horizon to " + Y1 + " births never fall below deaths: the smallest gap is " + fmt(mln("NAT", best.m), 2) + " million in " + best.y + ". Natural growth approaches zero without reaching it in the medium variant.") : T("المواليد نزلوا تحت الوفيات سنة " + (neg ? neg.y : "—") + "، ومن السنة دي النمو الطبيعي سالب.|Births fall below deaths in " + (neg ? neg.y : "—") + ", and from that year natural growth is negative.")
    };
  }});

ana({ sec: "trans", inds: ["A014", "A1564", "A65P"],
  t: P("نافذة العائد الديموغرافي: أقل نسبة إعالة وسنتها|The demographic window: the lowest dependency ratio and its year"),
  s: P("نسبة الإعالة الكلية عبر التوقع، وأقل قيمة توصلها، وعدد السنين اللي تفضل فيها تحت 55%.|The total dependency ratio across the projection, its lowest value, and how many years it stays under 55%."),
  ex: X("بيقسم الأطفال وكبار السن على سكان سن العمل في كل سنة، وبيحدد أقل نسبة وسنة حصولها.|It divides children plus the elderly by the working-age population for every year, then identifies the lowest ratio and its year.",
        "زي ما تحسب عدد المعالين على عدد الشغالين في بيت واحد: أقل نسبة هي أفضل لحظة للادخار.|Like counting dependants against earners in one household: the lowest ratio is the best moment for saving.",
        "لأن العائد الديموغرافي مش وعد دائم: هو نافذة بتفتح وتقفل، وبعدها إعالة الشيوخ بتبدأ تطلع.|Because the demographic dividend is not permanent: it is a window that opens and closes, after which old-age dependency starts rising."),
  run: function () {
    var best = null, y, under = 0;
    for (y = PRJ; y <= Y1; y++) {
      var d = depTotal("EGY", y);
      if (d === null) continue;
      if (!best || d < best.v) best = { y: y, v: d };
      if (d < 55) under++;
    }
    var d23 = depTotal("EGY", EST), d50 = depTotal("EGY", 2050), d100 = depTotal("EGY", Y1);
    return {
      html: figs([fN(t("إعالة كلية " + EST, "Total dependency " + EST), d23, "%"),
        best ? fN(t("أقل نسبة (" + best.y + ")", "Lowest (" + best.y + ")"), best.v, "%") : ["—", "—", "", ""],
        fN(t("في 2050", "In 2050"), d50, "%"), fN(t("في " + Y1, "In " + Y1), d100, "%")]),
      f: "dependency(y) = ( A014(y) + A65P(y) ) ÷ A1564(y) × 100\nat " + EST + ": (" + fmt(disp("A014", val("A014", "EGY", EST)), 1) + " + " + fmt(disp("A65P", val("A65P", "EGY", EST)), 1) + ") ÷ " + fmt(disp("A1564", val("A1564", "EGY", EST)), 1) + " × 100 = " + (isNum(d23) ? fmt(d23, 1) : "—") +
        "\nlowest = " + (best ? fmt(best.v, 1) + "% in " + best.y : "—") + "\nyears below 55% = " + under,
      as: T("نسبة الإعالة بتفترض إن كل واحد من 15 لـ 64 شغال فعلاً، وده مش صحيح في مصر. الرقم مؤشر هيكلي، مش قياس للبطالة ولا للإنتاج.|The ratio assumes everyone aged 15–64 is actually working, which is not true in Egypt. It is a structural indicator, not a measure of employment or output."),
      cn: T("أقل نسبة إعالة في التوقع " + (best ? fmt(best.v, 1) + "% سنة " + best.y : "—") + "، مقابل " + (isNum(d23) ? fmt(d23, 1) : "—") + "% سنة " + EST + " و" + (isNum(d100) ? fmt(d100, 1) : "—") + "% سنة " + Y1 + ". النافذة اللي بتنزل تحت 55% بتدوم " + under + " سنة، وبعدها إعالة الشيوخ بترجع ترفع النسبة.|The lowest projected ratio is " + (best ? fmt(best.v, 1) + "% in " + best.y : "—") + ", against " + (isNum(d23) ? fmt(d23, 1) : "—") + "% in " + EST + " and " + (isNum(d100) ? fmt(d100, 1) : "—") + "% in " + Y1 + ". The window under 55% lasts " + under + " years, after which old-age dependency lifts the ratio again.")
    };
  }});

ana({ sec: "trans", inds: ["TFR"],
  t: P("سرعة نزول الخصوبة: من 6 لـ 3، ومن 3 لـ 2|The speed of the fertility fall: 6 to 3, and 3 to 2"),
  s: P("عدد السنين اللي خدتها الخصوبة عشان تنزل من 6 لـ 3 ومن 3 لـ 2، في مصر وتركيا.|How many years fertility took to fall from 6 to 3 and from 3 to 2, in Egypt and in Türkiye."),
  ex: X("بيدور على أول سنة نزلت فيها الخصوبة تحت كل عتبة، ويحسب الفرق بين السنتين.|It finds the first year fertility fell below each threshold and takes the difference between those years.",
        "زي ما تقيس نزول الوزن: أول 10 كيلو بتنزل أسرع من آخر 3، والفرق بينهم هو اللي بيقول المرحلة اللي إنت فيها.|Like tracking weight loss: the first ten kilos go faster than the last three, and the difference tells you which stage you are in.",
        "لأن النصف الثاني من التحول هو الأصعب: هو اللي بيحدد امتى الخصوبة توصل للإحلال فعلاً.|Because the second half of the transition is the hard part: it decides when fertility actually reaches replacement."),
  run: function () {
    function span(c, hi, lo) {
      var a = null, b = null, y;
      for (y = Y0; y <= Y1; y++) { var v = val("TFR", c, y); if (v === null) continue; if (!a && v < hi) a = { y: y, v: v }; if (!b && v < lo) { b = { y: y, v: v }; break; } }
      return (a && b) ? { a: a, b: b, n: b.y - a.y } : null;
    }
    var e1 = span("EGY", 6, 3), e2 = span("EGY", 3, 2), t1 = span("TUR", 6, 3), t2 = span("TUR", 3, 2);
    return {
      html: figs([e1 ? fYr2(t("مصر: 6 → 3", "Egypt: 6 → 3"), e1.n) : ["—", "—", "", ""],
        e2 ? fYr2(t("مصر: 3 → 2", "Egypt: 3 → 2"), e2.n) : ["—", "—", "", ""],
        t1 ? fYr2(t("تركيا: 6 → 3", "Türkiye: 6 → 3"), t1.n) : ["—", "—", "", ""],
        t2 ? fYr2(t("تركيا: 3 → 2", "Türkiye: 3 → 2"), t2.n) : ["—", "—", "", ""]]),
      f: "years(from → to) = y(TFR < to) − y(TFR < from)\nEgypt: 6→3 = " + (e1 ? e1.b.y + " − " + e1.a.y + " = " + e1.n : "—") + " years;  3→2 = " + (e2 ? e2.b.y + " − " + e2.a.y + " = " + e2.n : "—") + " years" +
        "\nTürkiye: 6→3 = " + (t1 ? t1.n : "—") + " years;  3→2 = " + (t2 ? t2.n : "—") + " years",
      as: T("العتبات مقروءة من الرقم السنوي المنشور، فالسنة هي أول سنة ظهر فيها الرقم تحت العتبة، مش تاريخ العبور. المقارنة بين دولتين بنفس العتبتين وبنفس المصدر.|Thresholds are read from the annual published figure, so the year is the first one below the threshold, not the date of crossing. The comparison uses the same thresholds and the same source for both countries."),
      cn: T(
        (e1 && e2) ? ("في مصر النزول من 6 لـ 3 خد " + e1.n + " سنة، والنزول من 3 لـ 2 خد " + e2.n + " سنة، أي " + (e2.n > e1.n ? "أطول" : "أقصر") + " من النصف الأول. " + ((t2 && e2) ? "تركيا خدت " + t2.n + " سنة في النصف الثاني، " + (e2.n > t2.n ? "أبطأ" : "أسرع") + " من مصر بـ " + Math.abs(e2.n - t2.n) + " سنة." : "")) : "العتبات مش قابلة للحساب للبلدين.",
        (e1 && e2) ? ("In Egypt the fall from 6 to 3 took " + e1.n + " years and from 3 to 2 took " + e2.n + " years, " + (e2.n > e1.n ? "longer" : "shorter") + " than the first half. " + ((t2 && e2) ? "Türkiye took " + t2.n + " years for the second half, " + (e2.n > t2.n ? "slower" : "faster") + " than Egypt by " + Math.abs(e2.n - t2.n) + " years." : "")) : "The thresholds cannot be read for both countries.")
    };
  }});

ana({ sec: "trans", inds: ["LEX"],
  t: P("العمر المتوقع: مكسب كل سنة تقويمية، مقاس ومتوقع|Life expectancy: the gain per calendar year, measured and projected"),
  s: P("كام سنة عمر متوقع بتتكسب في كل سنة تقويمية، في الفترة المقاسة والفترة المتوقعة.|How many years of life expectancy are gained per calendar year, in the measured and in the projected period."),
  ex: X("بيقسم الزيادة الكلية في العمر المتوقع على عدد السنين التقويمية في الفترة.|It divides the total gain in life expectancy by the number of calendar years in the period.",
        "زي ما تحسب سرعة عربية بالكيلومتر في الساعة: مش المسافة كلها، لكن المعدل.|Like computing a car's speed in kilometres per hour: not the whole distance, but the rate.",
        "لأن الفرق بين المكسب المقاس والمتوقع هو الفرق بين إنجاز اتحقق وتقدير لم يحصل بعد.|Because the gap between measured and projected gain is the gap between an achievement and an estimate."),
  run: function () {
    var a = chg("LEX", "EGY", "first", "last"), b = chg("LEX", "EGY", PRJ, Y1);
    if (!a.ok || !b.ok) return { html: note(t("لا توجد بيانات كافية.", "Not enough data.")), f: "—", as: "—", cn: "—" };
    return {
      html: figs([fAt("LEX", "EGY", a.y0, t("في " + a.y0, "In " + a.y0)), fAt("LEX", "EGY", a.y1, t("في " + a.y1, "In " + a.y1)),
        fN(t("مكسب/سنة مقاسة", "Gain per measured year"), a.d / a.n, t("سنة/سنة", "years/year"), 3),
        fN(t("مكسب/سنة متوقعة", "Gain per projected year"), b.d / b.n, t("سنة/سنة", "years/year"), 3)]),
      f: "measured = ( LEX(" + a.y1 + ") − LEX(" + a.y0 + ") ) ÷ (" + a.y1 + " − " + a.y0 + ") = " + fmt(a.d, 2) + " ÷ " + a.n + " = " + fmt(a.d / a.n, 3) +
        "\nprojected = ( LEX(" + Y1 + ") − LEX(" + PRJ + ") ) ÷ " + b.n + " = " + fmt(b.d, 2) + " ÷ " + b.n + " = " + fmt(b.d / b.n, 3),
      as: T("المكسب المقاس مبني على تعدادات وسجلات حيوية، والمتوقع مبني على افتراض استمرار نزول الوفاة. مفيش أي ضمان إن المتوقع يتحقق، خصوصاً لو الوفيات في الأعمار الكبيرة اتحسنت أسرع.|The measured gain rests on censuses and vital registration; the projected one assumes continued mortality decline. Nothing guarantees the projection, especially if old-age mortality improves faster than assumed."),
      cn: T("بين " + a.y0 + " و" + a.y1 + " العمر المتوقع كسب " + fmt(a.d, 1) + " سنة، أي " + fmt(a.d / a.n, 3) + " سنة في كل سنة تقويمية. التوقع بيكسب " + fmt(b.d, 1) + " سنة لحد " + Y1 + "، أي " + fmt(b.d / b.n, 3) + " في السنة: أبطأ " + fmt((a.d / a.n) / (b.d / b.n), 1) + " مرة من الماضي.|Between " + a.y0 + " and " + a.y1 + " life expectancy gained " + fmt(a.d, 1) + " years, or " + fmt(a.d / a.n, 3) + " years per calendar year. The projection gains " + fmt(b.d, 1) + " years to " + Y1 + ", " + fmt(b.d / b.n, 3) + " a year, " + fmt((a.d / a.n) / (b.d / b.n), 1) + " times slower than the past.")
    };
  }});

ana({ sec: "trans", inds: ["POP"],
  t: P("العقد اللي أضاف أكتر ناس، والعقد اللي هيضيف أقل|The decade that added the most people, and the one that will add the least"),
  s: P("الزيادة المطلقة في كل عقد من 1950 لـ 2100، وأكبر عقد، وحصته من الزيادة الكلية.|The absolute increase in every decade from 1950 to 2100, the largest decade, and its share of the total increase."),
  ex: X("بياخد سكان أول العقد وآخره ويحسب الفرق، لكل عقد في المدى.|It takes the population at the start and end of each decade and takes the difference, for every decade in the range.",
        "زي ما تقيس كام عشرة جنيه زودت في كل شهر، مش الرصيد النهائي.|Like measuring how many notes you added each month, not the final balance.",
        "لأن العدد السنوي للزيادة هو اللي بيحدد كام مدرسة ومستشفى ووحدة سكن محتاجين كل سنة.|Because the annual size of the increase decides how many schools, hospitals and homes are needed each year."),
  run: function () {
    var rows = [], best = null, total = null, y;
    for (y = Y0; y < Y1; y += 10) {
      var a = val("POP", "EGY", y), b = val("POP", "EGY", Math.min(y + 10, Y1));
      if (!isNum(a) || !isNum(b)) continue;
      var d = b - a;
      rows.push(row([{ html: y + "–" + Math.min(y + 10, Y1) }, { html: fmt(disp("POP", a), 1) }, { html: fmt(disp("POP", b), 1) }, { html: fmt(disp("POP", d), 1) }]));
      if (!best || d > best.d) best = { y: y, d: d };
      total = d;
    }
    var all = chg("POP", "EGY", "first", "final");
    return {
      html: figs([best ? fN(t("أكبر عقد (" + best.y + "–" + (best.y + 10) + ")", "Largest decade (" + best.y + "–" + (best.y + 10) + ")"), disp("POP", best.d), t("مليون نسمة", "million people")) : ["—", "—", "", ""],
        fN(t("آخر عقد (" + (Y1 - 10) + "–" + Y1 + ")", "Last decade (" + (Y1 - 10) + "–" + Y1 + ")"), disp("POP", total), t("مليون نسمة", "million people")),
        fN(t("إجمالي " + Y0 + "–" + Y1, "Total " + Y0 + "–" + Y1), disp("POP", all.d), t("مليون نسمة", "million people")),
        fN(t("حصة أكبر عقد", "Largest decade's share"), best ? best.d / all.d * 100 : null, "%")]) +
        tbl([t("العقد", "Decade"), t("أول العقد", "Start"), t("آخره", "End"), t("الزيادة", "Increase")], rows),
      f: "increase(decade) = POP(end) − POP(start)\nlargest = " + (best ? fmt(disp("POP", best.d), 1) + " million in " + best.y + "–" + (best.y + 10) : "—") + "\nshare = " + (best ? fmt(best.d / all.d * 100, 1) : "—") + "% of the whole path",
      as: T("العقود بتتفصل على سنوات المصدر نفسها، والزيادة في كل عقد هي فرق بين رقمين منشورين. العقد الأخير ناقص سنتين لأن المدى بيقف عند 2100.|Decades are cut on the source's own years, and each decade's increase is the difference between two published values. The last decade is short by two years because the range stops at 2100."),
      cn: T("أكبر زيادة في عقد واحد كانت " + (best ? fmt(disp("POP", best.d), 1) : "—") + " مليون نسمة في " + (best ? best.y + "–" + (best.y + 10) : "—") + "، والعقد الأخير بيضيف " + fmt(disp("POP", total), 1) + " مليون بس. الزيادة السنوية بتنزل حتى مع كبر العدد، لأن المعدل بينزل أسرع.|The largest single-decade increase was " + (best ? fmt(disp("POP", best.d), 1) : "—") + " million in " + (best ? best.y + "–" + (best.y + 10) : "—") + ", while the last decade adds only " + fmt(disp("POP", total), 1) + " million. The annual increase shrinks even as the base grows, because the rate falls faster.")
    };
  }});

ana({ sec: "trans", inds: ["INFDEATHS", "DEATHS"],
  t: P("وفيات الرضع: نصيبها من كل الوفيات|Infant deaths: their share of all deaths"),
  s: P("عدد وفيات الرضع تحت السنة كنسبة من كل الوفيات، في 1950 و" + EST + " و" + Y1 + ".|Deaths under age one as a share of all deaths, in 1950, " + EST + " and " + Y1 + "."),
  ex: X("بيقسم وفيات الرضع السنوية على كل الوفيات في نفس السنة.|It divides annual infant deaths by all deaths in the same year.",
        "زي ما تعرف إن أكبر جزء من مصاريفك الصغيرة كان بيروح على حاجة واحدة، فالتركيز بيتغير لما الحاجة دي تتحسن.|Like discovering that most of your small expenses went to one item, and that the mix changes once that item improves.",
        "لأن نصيب الرضع من الوفيات هو أسرع مؤشر على تحسن الصحة: بينزل قبل أي مؤشر تاني.|Because the infant share of deaths is the fastest-moving health indicator: it falls before any other."),
  run: function () {
    var ys = [1950, EST, Y1], rows = [], sh = {};
    ys.forEach(function (y) {
      var i = val("INFDEATHS", "EGY", y), d = val("DEATHS", "EGY", y);
      sh[y] = (isNum(i) && isNum(d) && d) ? i / d * 100 : null;
      rows.push(row([{ html: y + " · " + flag(y) }, { html: fmt(i, 1) }, { html: fmt(d, 1) }, { html: sh[y] === null ? "—" : fmt(sh[y], 1) + "%" }]));
    });
    return {
      html: figs([fAt("INFDEATHS", "EGY", 1950, t("وفيات رضع 1950", "Infant deaths 1950")),
        fN(t("نصيبها 1950", "Share 1950"), sh[1950], "%"),
        fN(t("نصيبها " + EST, "Share " + EST), sh[EST], "%"),
        fN(t("نصيبها " + Y1, "Share " + Y1), sh[Y1], "%")]) +
        tbl([t("السنة", "Year"), t("وفيات الرضع (ألف)", "Infant deaths (thousand)"), t("كل الوفيات (ألف)", "All deaths (thousand)"), t("النصيب", "Share")], rows),
      f: "share(y) = INFDEATHS(y) ÷ DEATHS(y) × 100\nshare(1950) = " + fmt(val("INFDEATHS", "EGY", 1950), 1) + " ÷ " + fmt(val("DEATHS", "EGY", 1950), 1) + " × 100 = " + (isNum(sh[1950]) ? fmt(sh[1950], 1) : "—") + "%\nshare(" + EST + ") = " + (isNum(sh[EST]) ? fmt(sh[EST], 1) : "—") + "%",
      as: T("وفيات الرضع عدد سنوي منشور، والوفيات الكلية عدد سنوي منشور، والنسبة بينهم مباشرة. الرقم بيتأثر بحجم جيل المواليد نفسه.|Infant deaths and total deaths are both published annual counts, so the ratio is direct. The share depends on the size of the birth cohort itself."),
      cn: T("سنة 1950 كانت وفيات الرضع " + (isNum(sh[1950]) ? fmt(sh[1950], 1) : "—") + "% من كل الوفيات، وسنة " + EST + " بقت " + (isNum(sh[EST]) ? fmt(sh[EST], 1) : "—") + "%، وفي " + Y1 + " " + (isNum(sh[Y1]) ? fmt(sh[Y1], 1) : "—") + "%. الوفيات اتنقلت من الأطفال للكبار، وده معناه إن التركيز الصحي بقى على الأمراض المزمنة.|Infant deaths were " + (isNum(sh[1950]) ? fmt(sh[1950], 1) : "—") + "% of all deaths in 1950, " + (isNum(sh[EST]) ? fmt(sh[EST], 1) : "—") + "% in " + EST + " and " + (isNum(sh[Y1]) ? fmt(sh[Y1], 1) : "—") + "% in " + Y1 + ". Deaths have shifted from infants to older ages, which moves the health agenda to chronic disease.")
    };
  }});

ana({ sec: "trans", inds: ["CBR", "CDR", "NATRT"],
  t: P("تفكيك نزول النمو الطبيعي: خصوبة ولا وفيات؟|Decomposing the fall in natural growth: fertility or mortality?"),
  s: P("كام نقطة نزل فيها معدل المواليد الخام وكام نقطة نزل فيها معدل الوفيات الخام بين 1950 و" + EST + "، ومين ساهم أكتر.|How many points the crude birth rate and the crude death rate each fell between 1950 and " + EST + ", and which contributed more."),
  ex: X("بيحسب الفرق بين معدل المواليد ومعدل الوفيات في السنتين، ويقسم النزول الكلي على مساهمة كل مكوّن.|It takes the difference between the birth and death rates in each year and splits the total fall by each component's contribution.",
        "زي ما تحلل نزول دخلك: هل السبب إن شغلك قل ولا إن مصاريفك زادت؟ التفكيك بيقول النصيب.|Like analysing a fall in your income: did the work shrink or did costs rise? The decomposition gives each part's share.",
        "لأن السياسة السكانية بتختلف تماماً لو السبب خصوبة عالية ولا وفيات عالية.|Because population policy differs completely depending on whether the driver is high fertility or high mortality."),
  run: function () {
    var b0 = val("CBR", "EGY", 1950), d0 = val("CDR", "EGY", 1950), b1 = val("CBR", "EGY", EST), d1 = val("CDR", "EGY", EST);
    if (!isNum(b0) || !isNum(d0) || !isNum(b1) || !isNum(d1)) return { html: note(t("لا توجد بيانات.", "No data.")), f: "—", as: "—", cn: "—" };
    var n0 = b0 - d0, n1 = b1 - d1, fall = n0 - n1, fb = b0 - b1, fd = d0 - d1;
    return {
      html: figs([fN(t("نمو طبيعي 1950", "Natural growth 1950"), n0, t("لكل 1000", "per 1,000"), 1),
        fN(t("نمو طبيعي " + EST, "Natural growth " + EST), n1, t("لكل 1000", "per 1,000"), 1),
        fN(t("مساهمة المواليد", "Birth-rate contribution"), fb / fall * 100, "%"),
        fN(t("مساهمة الوفيات", "Death-rate contribution"), fd / fall * 100, "%")]),
      f: "natural rate = CBR − CDR\n1950: " + fmt(b0, 1) + " − " + fmt(d0, 1) + " = " + fmt(n0, 1) + " per 1,000\n" + EST + ": " + fmt(b1, 1) + " − " + fmt(d1, 1) + " = " + fmt(n1, 1) + " per 1,000" +
        "\nfall = " + fmt(fall, 1) + " points = births " + fmt(fb, 1) + " + deaths " + fmt(fd, 1) + "\nbirths share = " + fmt(fb / fall * 100, 1) + "%",
      as: T("المعدلات الخام بتتأثر بتركيبة الأعمار، فمعدل الوفيات الخام بينزل حتى لو الوفاة في كل عمر ثابتة، لمجرد إن نسبة الشباب كبيرة. التفكيك هنا حسابي على المعدلات المنشورة، مش تفكيك ديموغرافي كامل.|Crude rates are shaped by the age structure: the crude death rate falls even with unchanged age-specific mortality, simply because the young share is large. This is arithmetic on published rates, not a full demographic decomposition."),
      cn: T("النمو الطبيعي نزل " + fmt(fall, 1) + " نقطة لكل ألف بين 1950 و" + EST + "، منها " + fmt(fb, 1) + " نقطة من نزول المواليد و" + fmt(fd, 1) + " من نزول الوفيات. نزول المواليد هو المساهم الأكبر بنسبة " + fmt(fb / fall * 100, 1) + "%.|Natural growth fell " + fmt(fall, 1) + " points per thousand between 1950 and " + EST + ", of which " + fmt(fb, 1) + " came from falling births and " + fmt(fd, 1) + " from falling deaths. Falling fertility is the larger contributor at " + fmt(fb / fall * 100, 1) + "%.")
    };
  }});
