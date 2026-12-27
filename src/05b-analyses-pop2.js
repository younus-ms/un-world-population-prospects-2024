/* ============================================================================
   Part 4b — section 1 continued: change decomposition, share of the world,
   density, the peak, and the index against 1950.
   ========================================================================== */
ana({ sec: "pop", inds: ["BIRTHS", "DEATHS", "MIG", "POPCHG"],
  t: P("من أين يأتي التغير السنوي: مواليد − وفيات + هجرة|Where the annual change comes from: births − deaths + migration"),
  s: P("تفكيك تغير سنة واحدة إلى مكوناته الثلاثة، والتأكد إن المجموع يساوي التغير المنشور.|One year's change broken into its three components, checked against the published total change."),
  ex: X("بيجمع المواليد ناقص الوفيات زائد صافي الهجرة لسنة واحدة، ويقارن الناتج بالتغير الكلي المنشور.|It adds births minus deaths plus net migration for one year and compares the result with the published total change.",
        "زي ما تفكك مصروف الشهر: دخل ناقص مصروف زائد تحويلات، والمجموع لازم يساوي التغير في رصيدك.|Like breaking down a month's money: income minus spending plus transfers, and the total must equal the change in your balance.",
        "لأن الرقم الكلي بيخفي مين المسؤول: مواليد كتير؟ وفيات؟ ولا ناس داخلة وخارجة؟|Because the total hides what drives it: many births, deaths, or people moving in and out?"),
  run: function () {
    var y = EST, b = val("BIRTHS", "EGY", y), d = val("DEATHS", "EGY", y), m = val("MIG", "EGY", y), p = val("POPCHG", "EGY", y);
    if (b === null || d === null || m === null || p === null) return NO_DATA();
    var calc = b - d + m, diff = calc - p;
    return {
      html: figs([fAt("BIRTHS", "EGY", y, t("المواليد", "Births")), fAt("DEATHS", "EGY", y, t("الوفيات", "Deaths")),
        fAt("MIG", "EGY", y, t("صافي الهجرة", "Net migration")), fAt("POPCHG", "EGY", y, t("التغير الكلي", "Total change"))]),
      f: "natural = Births − Deaths = " + fmt(mln("BIRTHS", b), 1) + " − " + fmt(mln("DEATHS", d), 1) + " = " + fmt(mln("BIRTHS", b - d), 1) + " million\ntotal = natural + NetMigration = " + fmt(mln("BIRTHS", b - d), 1) + " + " + fmt(disp("MIG", m), 2) + " = " + fmt(mln("BIRTHS", calc), 1) + " million\npublished POPCHG = " + fmt(mln("POPCHG", p), 1) + " million\ndifference = " + fmt(mln("BIRTHS", diff), 3) + " million  (rounding in the published values)",
      as: T("السنة " + y + " تقدير منشور وليست توقعاً. الأرقام المنشورة مقربة لأرقام عشرية مختلفة، فالفرق الصغير جداً طبيعي.|The year " + y + " is a published estimate, not a projection. The published values carry different decimal precision, so a very small difference is expected."),
      cn: T("في " + y + " كان التغير الطبيعي " + fmt(mln("BIRTHS", b - d), 1) + " مليون نسمة، وصافي الهجرة " + fmt(disp("MIG", m), 2) + " مليون، فالتغير الكلي " + fmt(mln("POPCHG", p), 1) + " مليون. الهجرة بتفسر نسبة صغيرة من التغير، والمواليد هي المحرك الأساسي.|In " + y + " natural change was " + fmt(mln("BIRTHS", b - d), 1) + " million, net migration " + fmt(disp("MIG", m), 2) + " million, so total change was " + fmt(mln("POPCHG", p), 1) + " million. Migration explains a small share; births are the main engine.")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("نصيب مصر من سكان العالم|Egypt's share of the world population"),
  s: P("سكان مصر مقسومين على سكان العالم في أربع سنوات مرجعية.|Egypt's population divided by the world population in four reference years."),
  ex: X("بيقسم رقم مصر على رقم العالم المنشور، ويطلع النسبة في المية لكل سنة.|It divides Egypt's figure by the published world figure and expresses the result as a percentage for each year.",
        "زي ما تحسب نصيبك من فاتورة جماعية: نفس الفاتورة، بس نصيبك جزء صغير منها.|Like working out your share of a group bill: the same bill, but your share is a small part of it.",
        "النسبة بتقول حاجة مختلفة تماماً عن العدد: مصر بتكبر، لكن هل بتكبر أسرع من العالم ولا أبطأ؟|The share says something different from the count: Egypt is growing, but faster or slower than the world?"),
  run: function () {
    var ys = [1950, EST, 2050, Y1], rows = [], vals = [];
    ys.forEach(function (y) {
      var a = val("POP", "EGY", y), b = val("POP", "WLD", y), s = share(a, b);
      vals.push({ y: y, s: s });
      rows.push(row([{ html: String(y) }, { html: a === null ? "—" : fmt(disp("POP", a), 1) }, { html: b === null ? "—" : fmt(disp("POP", b), 0) },
        { html: s === null ? "—" : fmt(s, 3) + "%" }, { html: '<span class="badge ' + (isEst(y) ? "est" : "proj") + '">' + flagShort(y) + "</span>" }]));
    });
    var f = vals[0], l = vals[vals.length - 1];
    return {
      html: figs(vals.map(function (v) { return [t("سنة " + v.y, "Year " + v.y), v.s === null ? "—" : fmt(v.s, 3), "%", prov("POP", v.y, t("مصر ÷ العالم", "Egypt ÷ World"))]; })) +
        tbl([t("السنة", "Year"), t("مصر (مليون)", "Egypt (million)"), t("العالم (مليون)", "World (million)"), t("النصيب", "Share"), t("الحالة", "Status")], rows),
      f: "share(y) = POP_EGY(y) ÷ POP_WORLD(y) × 100\n" + (f && l ? fmt(f.s, 3) + "% (" + f.y + ") → " + fmt(l.s, 3) + "% (" + l.y + ")" : ""),
      as: T("رقم العالم منشور من المصدر نفسه كتجميع عالمي، مش مجموع حسبه البرنامج. السنتان 2050 و2100 توقعات.|The world figure is published by the source as a global aggregate; the app does not compute it. The 2050 and 2100 values are projections."),
      cn: (f && l) ? T("نصيب مصر من سكان العالم كان " + fmt(f.s, 3) + "% سنة " + f.y + " وبيبقى " + fmt(l.s, 3) + "% سنة " + l.y + ". العدد بيكبر والنصيب بيكبر بالكاد، لأن باقي العالم بيكبر بنفس السرعة تقريباً.|Egypt's share of the world was " + fmt(f.s, 3) + "% in " + f.y + " and reaches " + fmt(l.s, 3) + "% in " + l.y + ". The count grows while the share barely moves, because the rest of the world grows at much the same pace.") : "—"
    };
  }});

ana({ sec: "pop", inds: ["DENS"],
  t: P("الكثافة السكانية: 1950 و" + EST + " و" + Y1 + "|Population density in 1950, " + EST + " and " + Y1),
  s: P("عدد السكان لكل كيلومتر مربع، والزيادة في الكثافة، مع التنبيه على معنى المساحة الكلية.|People per square kilometre, the increase, and a warning about what total area hides."),
  ex: X("بياخد الكثافة المنشورة في ثلاث سنوات ويقارنها، ويحسب نسبة الزيادة.|It takes the published density in three years, compares them and computes the relative increase.",
        "زي ما تحسب كام واحد في شقة: نفس الناس في مساحة أصغر بيبقى زحمة أكتر، بس الرقم لوحده مش بيقول أي غرفة فيها الزحمة.|Like counting how many share a flat: the same people in less space is more crowded, but the number alone does not say which room is crowded.",
        "بيوضح الضغط على الأرض، ومهم تعرف إن المساحة الكلية بتخفي إن السكان على شريط صغير.|It shows pressure on land, and it matters to know that the total-area denominator hides how people actually live on a narrow strip."),
  run: function () {
    var a = val("DENS", "EGY", 1950), b = val("DENS", "EGY", EST), c = val("DENS", "EGY", Y1);
    return {
      html: figs([fAt("DENS", "EGY", 1950, t("في 1950", "In 1950")), fAt("DENS", "EGY", EST, t("في " + EST, "In " + EST)),
        fAt("DENS", "EGY", Y1, t("في " + Y1, "In " + Y1)), fCalc(t("الزيادة من 1950 لـ " + EST, "Rise 1950 to " + EST), ratio(b - a, a) * 100, "%")]),
      f: "density(y) = population(y) ÷ land area   (area fixed, so density moves exactly with population)\nrise = (" + fmt(b, 1) + " − " + fmt(a, 1) + ") ÷ " + fmt(a, 1) + " × 100 = " + fmt(ratio(b - a, a) * 100, 1) + "%",
      as: T("الكثافة المنشورة محسوبة على مساحة الدولة الكلية، بما فيها الصحراء. في مصر معظم السكان على شريط وادي النيل والدلتا، فالكثافة الحقيقية في المسكون أعلى بعدة أضعاف.|The published density uses the country's total area, desert included. In Egypt most people live on the Nile valley and delta strip, so density over inhabited land is several times higher."),
      cn: T("الكثافة زادت من " + fmt(a, 1) + " لـ " + fmt(b, 1) + " نسمة/كم² بين 1950 و" + EST + "، وبتوصل " + fmt(c, 1) + " في " + Y1 + ". الأرقام دي على المساحة الكلية، والضغط الحقيقي أعلى بكتير.|Density rose from " + fmt(a, 1) + " to " + fmt(b, 1) + " people per km² between 1950 and " + EST + ", reaching " + fmt(c, 1) + " in " + Y1 + ". Those figures use total area; the real pressure is far higher.")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("قمة السكان في السيناريو المتوسط|The population peak under the medium variant"),
  s: P("السنة اللي بيوصل فيها الرقم لأقصى قيمة في التوقع، ومقارنتها بـ 2100.|The year the projected series reaches its highest value, compared with 2100."),
  ex: X("بيدور على أعلى قيمة في السلسلة المتوقعة من " + PRJ + " لـ " + Y1 + "، وبيشوف لو النمو بيقل بعد كده.|It finds the highest value in the projected series from " + PRJ + " to " + Y1 + " and checks whether growth slows afterwards.",
        "زي ما تدور على أعلى نقطة في رحلة جبلية: بعدها الطريق بينزل، مش بيطلع.|Like finding the highest point on a mountain road: past it the road goes down, not up.",
        "لو السكان بيقفوا عن النمو في التوقع، فده بيغيّر كل خطط الإسكان والمدارس بعد السنة دي.|If the projection stops growing, that changes every housing and school plan after that year."),
  run: function () {
    var p = peakOf("POP", "EGY", PRJ, Y1), end = val("POP", "EGY", Y1);
    var last = latest("POP", "EGY", Y1);
    var growing = (p && last && p.y === last.y);
    return {
      html: figs([p ? fCalc(t("أعلى قيمة", "Peak value"), disp("POP", p.v), t("مليون نسمة", "million people"), prov("POP", p.y, cname("EGY"))) : ["—", "—", "", ""],
        p ? fYear(t("سنة القمة", "Peak year"), p.y) : ["—", "—", "", ""],
        fAt("POP", "EGY", Y1, t("في " + Y1, "In " + Y1))]),
      f: "peak = max POP(y) for y in [" + PRJ + ", " + Y1 + "]",
      as: T("القمة دي في السيناريو المتوسط فقط. لو الخصوبة نزلت أسرع، القمة تيجي أبدر وأقل؛ ولو أعلى، تتأجل وتزيد.|This peak belongs to the medium variant only. Faster fertility decline brings it earlier and lower; slower decline delays it and raises it."),
      cn: growing ? T("السكان بيكبروا طول الفترة المتوقعة، وآخر قيمة في " + Y1 + " هي " + fmt(disp("POP", end), 1) + " مليون، يعني مفيش قمة داخل المدى المتوقع.|The population grows through the whole projected period; the last value in " + Y1 + " is " + fmt(disp("POP", end), 1) + " million, so no peak falls inside the projected range.") :
        T("السكان بيوصلوا لقمة " + fmt(disp("POP", p.v), 1) + " مليون سنة " + p.y + " وبعدها بيبدأوا ينزلوا، وبيقفوا عند " + fmt(disp("POP", end), 1) + " مليون في " + Y1 + ".|The population peaks at " + fmt(disp("POP", p.v), 1) + " million in " + p.y + ", then declines, ending at " + fmt(disp("POP", end), 1) + " million in " + Y1 + ".")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("مصر مقابل مجموعة المقارنة: 1950 = 100|Egypt against the peer set: 1950 = 100"),
  s: P("إعادة ترتيب سلاسل السكان على أساس 1950 = 100، عشان تتقارن معدلات النمو مش الأحجام.|Rescaling population series to 1950 = 100 so growth rates can be compared instead of sizes."),
  ex: X("بيقسم كل سنة على قيمة 1950 ويضرب في 100، فيبقى كل بلد بيبدأ من 100 ويوضح كم مرة كبر.|It divides each year's value by the 1950 value and multiplies by 100, so every country starts at 100 and shows how many times it has grown.",
        "زي ما تقيس نمو شركتين بنسبة مئوية بدل ما تقارن إيراداتهم بالجنيه: الشركة الصغيرة ممكن تنمو أسرع بكتير.|Like comparing two companies by growth percentage instead of by revenue: the small one can grow much faster.",
        "الأحجام بتضلل: مصر أكبر من الأردن بكتير، لكن الأردن ممكن يكون كبر أضعاف ما كبرت مصر.|Sizes mislead: Egypt is far bigger than Jordan, yet Jordan may have multiplied several times over."),
  run: function () {
    var peers = ["EGY", "SAU", "MAR", "JOR", "TUR", "ZAF"], rows = [], out = {};
    peers.forEach(function (c) {
      var b = val("POP", c, 1950), e = val("POP", c, EST), p = val("POP", c, 2050);
      if (b === null) return;
      out[c] = { 2023: e === null ? null : e / b * 100, 2050: p === null ? null : p / b * 100 };
      rows.push(row([esc(cname(c)), { html: fmt(b / 1000, 2) }, { html: e === null ? "—" : fmt(e / b * 100, 0) }, { html: p === null ? "—" : fmt(p / b * 100, 0) },
        { html: e === null ? "—" : fmt(e / b, 2) + "×" }], c === "EGY"));
    });
    var eg = out.EGY, jor = out.JOR;
    return {
      html: figs([eg ? [t("مصر " + EST, "Egypt " + EST), fmt(eg["2023"], 0), t("من 100", "of 100"), prov("POP", EST, "1950 = 100")] : ["—", "—", "", ""],
        eg ? [t("مصر 2050", "Egypt 2050"), fmt(eg["2050"], 0), t("من 100", "of 100"), prov("POP", 2050, "1950 = 100")] : ["—", "—", "", ""],
        jor ? [t("الأردن " + EST, "Jordan " + EST), fmt(jor["2023"], 0), t("من 100", "of 100"), prov("POP", EST, "1950 = 100")] : ["—", "—", "", ""]]) +
        tbl([t("الدولة", "Country"), t("1950 (مليون)", "1950 (million)"), t("مؤشر " + EST, "Index " + EST), t("مؤشر 2050", "Index 2050"), t("العدد من 1950", "Multiple of 1950")], rows),
      f: "index(y) = POP(y) ÷ POP(1950) × 100\nmultiple(y) = POP(y) ÷ POP(1950)",
      as: T("السنة 1950 نقطة بداية اختيارية، وأي سنة تانية تصلح. القيم 2050 توقعات. الأرقام مفهرسة، مش مطلقة.|1950 is an arbitrary base; any year would work. The 2050 values are projections. The figures are index numbers, not absolute counts."),
      cn: T("مصر كبرت " + (eg ? fmt(eg["2023"] / 100, 1) : "—") + " مرة بين 1950 و" + EST + "، والأردن كبر " + (jor ? fmt(jor["2023"] / 100, 1) : "—") + " مرة في نفس الفترة. الحجم المطلق لمصر أكبر بكتير، لكن معدل النمو النسبي مختلف تماماً.|Egypt multiplied " + (eg ? fmt(eg["2023"] / 100, 1) : "—") + " times between 1950 and " + EST + ", while Jordan multiplied " + (jor ? fmt(jor["2023"] / 100, 1) : "—") + " times over the same period. Egypt's absolute size is far larger, but the relative growth is a different story.")
    };
  }});

ana({ sec: "pop", inds: ["POP"],
  t: P("الزيادة المتوقعة في نصف قرن: 2024 → 2050|The projected gain over a quarter century: 2024 → 2050"),
  s: P("الزيادة المتوقعة، ومعدل النمو السنوي المركب اللي بتفرضه، وعدد السنين اللي محتاجة ليها.|The projected gain, the compound annual rate it implies, and the years it takes."),
  ex: X("بيحسب معدل النمو المركب من رقمين متوقعين، وبيقارنه بالمعدل الحالي المقاس.|It computes the compound growth rate between two projected values and compares it with the current measured rate.",
        "زي ما تحسب متوسط فايدة سنوية من رصيدين في تاريخين مختلفين.|Like deriving an average annual interest rate from two balances on two dates.",
        "لأن المعدل هو اللي بيحدد إن كان الرقم ده معناه تباطؤ ولا استمرار للنمو الحالي.|Because the rate decides whether that figure means a slowdown or a continuation of today's growth."),
  run: function () {
    var c = chg("POP", "EGY", PRJ, 2050), g = val("GROW", "EGY", EST);
    var cagr = (c.ok && c.a > 0) ? (Math.pow(c.b / c.a, 1 / c.n) - 1) * 100 : null;
    return {
      html: figs([fAt("POP", "EGY", PRJ, t("في " + PRJ, "In " + PRJ)), fAt("POP", "EGY", 2050, t("في 2050", "In 2050")),
        fCalc(t("الزيادة", "Increase"), disp("POP", c.d), t("مليون نسمة", "million people")),
        fCalc(t("المعدل المركب", "Compound rate"), cagr, "%")]),
      f: "cagr = ( POP(2050) ÷ POP(" + PRJ + ") )^(1/" + c.n + ") − 1\n     = ( " + fmt(disp("POP", c.b), 1) + " ÷ " + fmt(disp("POP", c.a), 1) + " )^(1/" + c.n + ") − 1 = " + fmt(cagr, 3) + "% per year\nmeasured rate in " + EST + " = " + fmt(g, 3) + "% per year",
      as: T("المعدل المركب محسوب من رقمين متوقعين، فهو متوسط الفترة وليس معدل سنة. الرقم " + fmt(g, 2) + "% مقاس لسنة " + EST + " فقط.|The compound rate comes from two projected values, so it is a period average, not a one-year rate. The " + fmt(g, 2) + "% figure is a measured single year, " + EST + " only."),
      cn: T("بين " + PRJ + " و2050 سكان مصر يزيدوا " + fmt(disp("POP", c.d), 1) + " مليون، أي بمعدل مركب " + fmt(cagr, 2) + "% في السنة، أقل من المعدل المقاس " + fmt(g, 2) + "% في " + EST + ". التوقع بيفترض استمرار تباطؤ النمو.|Between " + PRJ + " and 2050 Egypt adds " + fmt(disp("POP", c.d), 1) + " million, a compound " + fmt(cagr, 2) + "% a year, below the " + fmt(g, 2) + "% measured in " + EST + ". The projection assumes the slowdown continues.")
    };
  }});
