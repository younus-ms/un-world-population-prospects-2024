/* ============================================================================
   Part 4g — section 6: migration (48–52) and section 7: peers (53–60)
   ========================================================================== */
sec("mig", "الهجرة", "Migration");

ana({ sec: "mig", inds: ["MIG"],
  t: P("الهجرة التراكمية المقاسة: 1950–" + EST + "|Cumulative measured migration: 1950–" + EST),
  s: P("مجموع صافي الهجرة السنوي في الفترة المقاسة، وأكبر سنة داخلها.|The sum of annual net migration over the measured period, and the largest year inside it."),
  ex: X("بيجمع صافي الهجرة سنة بسنة على الفترة المقاسة، ويسجل أكبر سنة داخل الفترة.|It sums annual net migration across the measured period and records the largest single year inside it.",
        "زي ما تجمع كل التحويلات اللي دخلت وخارج حسابك في عشر سنين: المجموع بيقول الاتجاه العام، مش حركة سنة.|Like adding up all transfers in and out of an account over ten years: the total shows the direction, not one year's movement.",
        "لأن الهجرة السنوية متقلبة، والمجموع التراكمي هو اللي بيقول هل البلد كسبان ولا خسران بشر على المدى الطويل.|Because annual migration swings, and the cumulative sum is what says whether a country has gained or lost people over the long run."),
  run: function () {
    var f = flow("MIG", "EGY", Y0, EST);
    var cum = f.sum;
    return {
      html: figs([fCalc(t("المجموع التراكمي", "Cumulative total"), cum, t("ألف نسمة", "thousand people"), t(f.n + " سنة مجموعها", "sum over " + f.n + " years")),
        f.peak ? fCalc(t("أكبر سنة (" + f.peak.y + ")", "Largest year (" + f.peak.y + ")"), f.peak.v, t("ألف نسمة", "thousand people"), prov("MIG", f.peak.y, cname("EGY"))) : ["—", "—", "", ""],
        fCalc(t("المتوسط السنوي", "Annual average"), cum / f.n, t("ألف نسمة", "thousand people")),
        f.miss.length ? [t("سنين ناقصة", "Missing years"), String(f.miss.length), "", ""] : [t("سنين ناقصة", "Missing years"), "0", "", ""]]),
      f: "cumulative = Σ NetMigrations(y), y = " + Y0 + "…" + EST + " = " + fmt(cum, 1) + " thousand\naverage = cumulative ÷ " + f.n + " = " + fmt(cum / f.n, 2) + " thousand/year",
      as: T("صافي الهجرة في المصدر تقدير متبقي (التغير الكلي ناقص التغير الطبيعي)، فبيجمع كل أخطاء القياس. المجموع التراكمي لمدة 74 سنة بيكبر الخطأ.|Net migration in the source is a residual estimate (total change minus natural change), so it absorbs measurement error, and a 74-year cumulative sum magnifies it."),
      cn: T("صافي الهجرة التراكمي بين 1950 و" + EST + " هو " + fmt(cum, 1) + " ألف نسمة، بمتوسط " + fmt(cum / f.n, 2) + " ألف في السنة، وأكبر سنة " + (f.peak ? f.peak.y : "—") + " بصافي " + (f.peak ? fmt(f.peak.v, 1) : "—") + " ألف. الهجرة مش المحرك الأساسي لحجم السكان في مصر.|Cumulative net migration between 1950 and " + EST + " is " + fmt(cum, 2) + " million, an average of " + fmt(cum / f.n, 2) + " million a year, with the largest single year in " + (f.peak ? f.peak.y : "—") + " at " + (f.peak ? fmt(disp("MIG", f.peak.v), 2) : "—") + " million. Migration is not the main driver of Egypt's population size.")
    };
  }});

ana({ sec: "mig", inds: ["MIG"],
  t: P("الهجرة التراكمية المتوقعة: " + PRJ + "–" + Y1 + "|Projected cumulative migration: " + PRJ + "–" + Y1),
  s: P("مجموع صافي الهجرة المتوقع في الفترة المتوقعة، والمقارنة بالماضي.|The projected sum of net migration over the projection period, compared with the past."),
  ex: X("بيجمع صافي الهجرة المتوقع سنة بسنة على الفترة المتوقعة.|It sums projected annual net migration across the projection period.",
        "زي ما تقدر مجموع التحويلات المتوقعة في العشر سنين الجاية بناء على خطتك.|Like estimating the total transfers over the next ten years from your plan.",
        "لأن التوقع بيفترض صافي هجرة معين، ولو الفرض اتغير الرقم بيتغير بالكامل.|Because the projection assumes a given net migration; if that assumption moves, the total moves with it."),
  run: function () {
    var f = flow("MIG", "EGY", PRJ, Y1), past = flow("MIG", "EGY", Y0, EST);
    return {
      html: figs([fCalc(t("المجموع المتوقع", "Projected total"), f.sum, t("ألف نسمة", "thousand people"), t("توقع", "projected")),
        fCalc(t("المتوسط السنوي", "Annual average"), f.sum / f.n, t("ألف نسمة", "thousand people")),
        fCalc(t("المجموع المقاس 1950–" + EST, "Measured 1950–" + EST), past.sum, t("ألف نسمة", "thousand people"), t("مقاس", "measured")),
        f.peak ? fCalc(t("أكبر سنة متوقعة (" + f.peak.y + ")", "Largest projected year (" + f.peak.y + ")"), f.peak.v, t("ألف نسمة", "thousand people")) : ["—", "—", "", ""]]),
      f: "projected cumulative = Σ NetMigrations(y), y = " + PRJ + "…" + Y1 + " = " + fmt(f.sum, 1) + " thousand\nmeasured cumulative = " + fmt(past.sum, 1) + " thousand",
      as: T("كل أرقام الفترة دي توقعات. صافي الهجرة أصعب مؤشر في التوقع، لأن القرارات السياسية بتغيّره في سنة.|Every value in this period is a projection. Net migration is the hardest indicator to project, because policy decisions can change it in a single year."),
      cn: T("التوقع بيجمع " + fmt(f.sum, 1) + " ألف نسمة صافي هجرة بين " + PRJ + " و" + Y1 + "، مقابل " + fmt(past.sum, 1) + " ألف في الفترة المقاسة. الفرق بين الرقمين مش قياس، لأن التاني توقع.|The projection sums to " + fmt(disp("MIG", f.sum), 2) + " million of net migration between " + PRJ + " and " + Y1 + ", against " + fmt(disp("MIG", past.sum), 2) + " million in the measured period. The difference between them is not a measurement, because the second figure is a projection.")
    };
  }});

ana({ sec: "mig", inds: ["MIG"],
  t: P("أكبر سنة خروج وأكبر سنة دخول|The largest outflow year and the largest inflow year"),
  s: P("أقصى صافي هجرة سالب وأقصى صافي هجرة موجب في الفترة المقاسة.|The most negative and the most positive net migration in the measured period."),
  ex: X("بيدور على أقل قيمة وأعلى قيمة في سلسلة صافي الهجرة المقاسة.|It finds the lowest and highest values in the measured net migration series.",
        "زي ما تدور على الشهر اللي خرج فيه فلوس أكتر، والشهر اللي دخل فيه أكتر.|Like finding the month with the most money out and the month with the most money in.",
        "لأن سنة واحدة كبيرة ممكن تحرّك رقم التغير السكاني كله، ومهم تعرف امتى حصلت.|Because one large year can move the whole population-change figure, and it matters to know when it happened."),
  run: function () {
    var lo = troughOf("MIG", "EGY", Y0, EST), hi = peakOf("MIG", "EGY", Y0, EST);
    return {
      html: figs([fCalc(t("أكبر خروج (" + lo.y + ")", "Largest outflow (" + lo.y + ")"), lo.v, t("ألف نسمة", "thousand people"), prov("MIG", lo.y, cname("EGY"))),
        fCalc(t("أكبر دخول (" + hi.y + ")", "Largest inflow (" + hi.y + ")"), hi.v, t("ألف نسمة", "thousand people"), prov("MIG", hi.y, cname("EGY"))),
        fCalc(t("المدى", "Range"), hi.v - lo.v, t("ألف نسمة", "thousand people")),
        fCalc(t("عدد سنين الخروج", "Years of outflow"), years("MIG", "EGY").filter(function (y) { return y <= EST && val("MIG", "EGY", y) < 0; }).length, t("سنة", "years"))]),
      f: "outflow year = argmin NetMigrations(y)\ninflow year = argmax NetMigrations(y)\nrange = max − min",
      as: T("القيم المنشورة بالآلاف. سنة واحدة مش اتجاه، والمقارنة بين سنة وسنة بتتأثر بأحداث بعينها.|The published values are in thousands. A single year is not a trend, and comparing two years is affected by specific events."),
      cn: T("أكبر خروج صافي كان " + fmt(lo.v, 1) + " ألف في " + lo.y + "، وأكبر دخول " + fmt(hi.v, 1) + " ألف في " + hi.y + ". المدى بينهم " + fmt(hi.v - lo.v, 1) + " ألف، وده أكبر من المتوسط السنوي بأضعاف.|The largest net outflow was " + fmt(disp("MIG", lo.v), 2) + " million in " + lo.y + " and the largest net inflow " + fmt(disp("MIG", hi.v), 2) + " million in " + hi.y + ". The range between them is " + fmt(disp("MIG", hi.v - lo.v), 2) + " million, several times the annual average.")
    };
  }});

ana({ sec: "mig", inds: ["MIG", "POPCHG"],
  t: P("وزن الهجرة في التغير السكاني سنة " + EST + "|Migration's weight in population change in " + EST),
  s: P("نسبة صافي الهجرة من التغير الكلي في سنة واحدة مقاسة.|Net migration as a share of total change in one measured year."),
  ex: X("بيقسم صافي الهجرة على التغير الكلي في السكان لنفس السنة.|It divides net migration by total population change for the same year.",
        "زي ما تحسب نسبة زيادة رصيدك اللي جاية من تحويل خارجي مش من شغلك.|Like working out what share of your balance increase came from an outside transfer rather than your work.",
        "لأن الرقم ده بيقول إذا كان نمو السكان في السنة دي طبيعي ولا مدفوع بالهجرة.|Because the figure says whether that year's growth was natural or migration-driven."),
  run: function () {
    var m = val("MIG", "EGY", EST), p = val("POPCHG", "EGY", EST);
    var s = share(m, p);
    return {
      html: figs([fAt("MIG", "EGY", EST, t("صافي الهجرة", "Net migration")), fAt("POPCHG", "EGY", EST, t("التغير الكلي", "Total change")),
        fCalc(t("النسبة", "Share"), s, "%"), fCalc(t("التغير الطبيعي", "Natural change"), p - m, t("ألف نسمة", "thousand people"))]),
      f: "share = NetMigration ÷ POPCHG × 100 = " + fmt(m, 1) + " ÷ " + fmt(p, 1) + " × 100 = " + fmt(s, 1) + "%",
      as: T("النسبة لسنة واحدة، وسنة واحدة مش اتجاه. السنة " + EST + " تقدير منشور.|The share is for one year, and one year is not a trend. " + EST + " is a published estimate."),
      cn: T("في " + EST + " كانت الهجرة " + fmt(s, 1) + "% من التغير السكاني، والتغير الطبيعي " + fmt(p - m, 1) + " ألف نسمة. النمو في مصر بيتحدد بالمواليد والوفيات، مش بالهجرة.|In " + EST + " migration accounted for " + fmt(s, 1) + "% of population change, with natural change at " + fmt(mln("POPCHG", p - m), 2) + " million. Egypt's growth is set by births and deaths, not by migration.")
    };
  }});

ana({ sec: "mig", inds: ["MIGRT"],
  t: P("الهجرة النسبية: مصر مقابل دول الخليج|Relative migration: Egypt against the Gulf states"),
  s: P("معدل صافي الهجرة لكل 1000 نسمة في " + EST + " لخمس دول، ومكان مصر.|Net migration per 1,000 people in " + EST + " for five countries, and where Egypt sits."),
  ex: X("بياخد معدل الهجرة النسبي في سنة واحدة ويقارن مصر بدول الخليج وتركيا وجنوب أفريقيا.|It takes the relative migration rate for one year and compares Egypt with the Gulf states, Türkiye and South Africa.",
        "زي ما تقارن نسبة الوافدين في قرية صغيرة بمدينة كبيرة: العدد ممكن يكون متشابه والنسبة مختلفة تماماً.|Like comparing the share of newcomers in a small village with a big city: the counts can match while the shares are entirely different.",
        "لأن الهجرة في الخليج هي المحرك الأساسي للنمو، وفي مصر عامل ثانوي، والفرق بيبان في النسبة مش في العدد.|Because migration drives growth in the Gulf and is secondary in Egypt; the difference shows in the rate, not the count."),
  run: function () {
    var set = ["EGY", "SAU", "ARE", "QAT", "KWT", "TUR"];
    var rows = set.map(function (c) { return { c: c, v: val("MIGRT", c, EST) }; }).filter(function (r) { return r.v !== null; })
      .sort(function (a, b) { return b.v - a.v; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs(rows.slice(0, 4).map(function (r) {
        return [cname(r.c), sgn(r.v, 1), t("لكل 1000", "per 1,000"), prov("MIGRT", EST, cname(r.c))];
      })),
      f: "rate = NetMigration ÷ population × 1,000   (published as CNMR)\nEGY: " + (eg ? fmt(eg.v, 2) : "—") + " per 1,000 in " + EST,
      as: T("المعدل النسبي بيسمح بمقارنة دول بأحجام مختلفة. القيم المنشورة في المصدر كعمود CNMR.|The relative rate allows countries of different sizes to be compared. The source publishes it as the CNMR column."),
      cn: T("معدل صافي الهجرة في مصر " + (eg ? sgn(eg.v, 1) : "—") + " لكل 1000 سنة " + EST + "، مقابل " + (rows[0] ? sgn(rows[0].v, 1) + " في " + cname(rows[0].c) : "—") + ". الفرق بيوضح إن الهجرة في الخليج بتعيد تشكيل السكان، وفي مصر بتبقى هامش.|Egypt's net migration rate is " + (eg ? sgn(eg.v, 1) : "—") + " per 1,000 in " + EST + ", against " + (rows[0] ? sgn(rows[0].v, 1) + " in " + cname(rows[0].c) : "—") + ". The gap shows migration reshapes Gulf populations while remaining a margin in Egypt.")
    };
  }});

sec("peer", "المقارنة الإقليمية", "Regional comparison");

ana({ sec: "peer", inds: ["POP"],
  t: P("ترتيب السكان: " + EST + " مقابل 2050|Population ranking: " + EST + " against 2050"),
  s: P("ترتيب كل الدول في المجموعة في السنتين، والفرق في الترتيب.|Every country's rank in both years, and the change in rank."),
  ex: X("بيرتب الدول حسب السكان في سنتين ويقارن الترتيب، فتقدر تشوف مين كسب مراكز.|It ranks the countries by population in two years and compares the ranks, showing who moved up.",
        "زي ما تقارن ترتيب فرق الدوري في نص الموسم وآخره.|Like comparing league positions mid-season and at the end.",
        "لأن الترتيب بيتحرك حتى لو كل الدول بتكبر، وده بيغيّر وزن مصر في المفاوضات الإقليمية.|Because ranks shift even when every country is growing, and that changes Egypt's weight in regional negotiations."),
  run: function () {
    var a = rankAt("POP", EST, "desc"), b = rankAt("POP", 2050, "desc");
    var rk = {};
    a.forEach(function (r) { rk[r.c] = { a: r.rank, v: r.v }; });
    b.forEach(function (r) { if (rk[r.c]) rk[r.c].b = r.rank; });
    var rows = a.slice(0, 10).map(function (r) {
      var x = rk[r.c];
      return row([{ html: String(x.a) }, esc(cname(r.c)), { html: fmt(disp("POP", r.v), 1) }, { html: x.b ? String(x.b) : "—" },
        { html: x.b ? (x.b < x.a ? '<span style="color:var(--ok)">▲ ' + (x.a - x.b) + "</span>" : x.b > x.a ? '<span style="color:var(--danger)">▼ ' + (x.b - x.a) + "</span>" : "=") : "—" }], r.c === "EGY");
    });
    var eg = rk.EGY;
    return {
      html: figs([[t("مصر " + EST, "Egypt " + EST), eg ? String(eg.a) : "—", t("من " + a.length, "of " + a.length), prov("POP", EST, cname("EGY"))],
        [t("مصر 2050", "Egypt 2050"), eg && eg.b ? String(eg.b) : "—", t("من " + b.length, "of " + b.length), prov("POP", 2050, cname("EGY"))],
        fCalc(t("سكان مصر 2050", "Egypt 2050"), disp("POP", val("POP", "EGY", 2050)), t("مليون نسمة", "million people"), t("توقع", "projected"))]) +
        tbl([t("الترتيب " + EST, "Rank " + EST), t("الدولة", "Country"), t("السكان " + EST, "Population " + EST), t("الترتيب 2050", "Rank 2050"), t("الحركة", "Move")], rows),
      f: "rank = position by POP(y) among the " + CTC.length + " countries, highest first\n" + EST + " is measured, 2050 projected",
      as: T("الترتيب داخل مجموعة هذا البرنامج (26 دولة)، وليس ترتيباً عالمياً. القيم 2050 توقعات.|The rank is inside this app's 26-country set, not a world ranking. The 2050 values are projections."),
      cn: T("مصر " + (eg ? eg.a : "—") + " في المجموعة سنة " + EST + "، و" + (eg && eg.b ? eg.b : "—") + " سنة 2050. الترتيب بيتحرك ببطء لأن كل دول المنطقة بتكبر مع بعض.|Egypt ranks " + (eg ? eg.a : "—") + " in the set in " + EST + " and " + (eg && eg.b ? eg.b : "—") + " in 2050. The order moves slowly because every country in the region is growing together.")
    };
  }});

ana({ sec: "peer", inds: ["POP"],
  t: P("أسرع الدول نمواً بين " + PRJ + " و2050|The fastest-growing countries between " + PRJ + " and 2050"),
  s: P("مضاعف النمو لكل دولة، والخمسة الأوائل، ومكان مصر.|Each country's growth multiple, the top five, and where Egypt sits."),
  ex: X("بيقسم سكان 2050 على سكان " + PRJ + " لكل دولة، ويطلع مضاعف النمو.|It divides 2050 population by " + PRJ + " population for every country and reports the growth multiple.",
        "زي ما تقول: البلد ده هيكبر مرة ونص ولا مرتين ولا هيقف؟|Like asking: will this country grow one and a half times, twice, or stall?",
        "لأن المضاعف بيقارن دول بأحجام مختلفة على مقياس واحد.|Because the multiple compares countries of different sizes on one scale."),
  run: function () {
    var rows = CTC.map(function (c) { var a = val("POP", c, PRJ), b = val("POP", c, 2050); return { c: c, m: (a && b) ? b / a : null }; })
      .filter(function (r) { return r.m !== null; }).sort(function (x, y) { return y.m - x.m; });
    var eg = rows.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: svgBars(rows.slice(0, 8).map(function (r) {
        return { label: cname(r.c), v: r.m, color: r.c === "EGY" ? COLORS[0] : "#9fb2c4", dim: r.c !== "EGY" };
      }), { dec: 2, labelW: 170, cap: t("مضاعف السكان " + PRJ + "→2050", "population multiple " + PRJ + "→2050") }) +
        figs([[t("مصر", "Egypt"), eg ? fmt(eg.m, 2) : "—", "×", t("ترتيب " + (eg ? rows.indexOf(eg) + 1 : "—") + " من " + rows.length, "rank " + (eg ? rows.indexOf(eg) + 1 : "—") + " of " + rows.length)],
          [t("الأسرع", "Fastest"), rows[0] ? fmt(rows[0].m, 2) : "—", "×", rows[0] ? cname(rows[0].c) : "—"],
          [t("الأبطأ", "Slowest"), rows[rows.length - 1] ? fmt(rows[rows.length - 1].m, 2) : "—", "×", rows[rows.length - 1] ? cname(rows[rows.length - 1].c) : "—"]]),
      f: "multiple = POP(2050) ÷ POP(" + PRJ + ")\nEGY = " + (eg ? fmt(eg.m, 3) : "—"),
      as: T("القيمتان " + PRJ + " و2050 توقعتان، فالمضاعف توقع وليس قياساً.|Both " + PRJ + " and 2050 are projections, so the multiple is a projection, not a measurement."),
      cn: T("مصر هتكبر " + (eg ? fmt(eg.m, 2) : "—") + " مرة بين " + PRJ + " و2050، وده ترتيب " + (eg ? rows.indexOf(eg) + 1 : "—") + " من " + rows.length + ". أسرع دولة هي " + (rows[0] ? cname(rows[0].c) : "—") + " بمضاعف " + (rows[0] ? fmt(rows[0].m, 2) : "—") + ".|Egypt multiplies " + (eg ? fmt(eg.m, 2) : "—") + " times between " + PRJ + " and 2050, ranking " + (eg ? rows.indexOf(eg) + 1 : "—") + " of " + rows.length + ". The fastest is " + (rows[0] ? cname(rows[0].c) : "—") + " at " + (rows[0] ? fmt(rows[0].m, 2) : "—") + "×.")
    };
  }});

ana({ sec: "peer", inds: ["POP"],
  t: P("مصر وتركيا: متى يعبر بعضهم؟|Egypt and Türkiye: when does one overtake the other?"),
  s: P("السنة اللي بيتساوى فيها العددان أو يعبر أحدهما الآخر، والفرق في " + EST + " و2050.|The year the two counts cross, and the difference in " + EST + " and 2050."),
  ex: X("بيقارن سكان مصر وسكان تركيا سنة بسنة ويدور على أول سنة يتغير فيها الترتيب.|It compares Egypt's and Türkiye's populations year by year and finds the first year the order changes.",
        "زي ما تتابع عدّادين بيكبروا بسرعات مختلفة وتشوف امتى واحد يعدّي التاني.|Like watching two counters grow at different speeds and seeing when one passes the other.",
        "لأن مقارنة الحجم بين دولتين في نفس المنطقة بتتغير ببطء، والتاريخ اللي بيحصل فيه التحول مهم في أي نقاش إقليمي.|Because the size comparison between two countries in the same region shifts slowly, and the date of the shift matters in any regional discussion."),
  run: function () {
    var cross = null, sign0 = null;
    for (var y = Y0; y <= Y1; y++) {
      var a = val("POP", "EGY", y), b = val("POP", "TUR", y);
      if (a === null || b === null) continue;
      var s = a > b ? 1 : 0;
      if (sign0 === null) sign0 = s;
      else if (s !== sign0) { cross = { y: y, eg: a, tr: b }; break; }
    }
    var g23 = ratio(val("POP", "EGY", EST), val("POP", "TUR", EST));
    var g50 = ratio(val("POP", "EGY", 2050), val("POP", "TUR", 2050));
    return {
      html: figs([fAt("POP", "EGY", EST, t("مصر " + EST, "Egypt " + EST)), fAt("POP", "TUR", EST, t("تركيا " + EST, "Türkiye " + EST)),
        fCalc(t("النسبة " + EST, "Ratio " + EST), g23, "×"), fCalc(t("النسبة 2050", "Ratio 2050"), g50, "×", t("توقع", "projected"))]),
      f: "crossing year = first y where (POP_EGY > POP_TUR) changes sign\n" + (cross ? "crossed in " + cross.y + ": EGY " + fmt(disp("POP", cross.eg), 1) + " vs TUR " + fmt(disp("POP", cross.tr), 1) : "no crossing inside " + Y0 + "–" + Y1),
      as: T("السكان المنشوران سنوياً، فالعبور ممكن يحصل في نص السنة بين الرقمين. القيمة 2050 توقع.|Both series are published annually, so the true crossing may fall mid-year. The 2050 value is a projection."),
      cn: cross ? T("الترتيب بيتغير سنة " + cross.y + "، ومصر بتكبر أسرع من تركيا في التوقع. نسبة مصر لتركيا " + fmt(g23, 2) + " سنة " + EST + " و" + fmt(g50, 2) + " سنة 2050.|The order changes in " + cross.y + ", and Egypt grows faster than Türkiye in the projection. Egypt's ratio to Türkiye is " + fmt(g23, 2) + " in " + EST + " and " + fmt(g50, 2) + " in 2050.") :
        T("الترتيب بين مصر وتركيا مش بيتغير في المدى المنشور. نسبة مصر لتركيا " + fmt(g23, 2) + " سنة " + EST + " و" + fmt(g50, 2) + " سنة 2050.|The order between Egypt and Türkiye does not change across the published range. Egypt's ratio to Türkiye is " + fmt(g23, 2) + " in " + EST + " and " + fmt(g50, 2) + " in 2050.")
    };
  }});

ana({ sec: "peer", inds: ["POP"],
  t: P("نصيب مصر من سكان أفريقيا|Egypt's share of Africa's population"),
  s: P("سكان مصر مقسومين على سكان القارة في 1950 و" + EST + " و" + Y1 + ".|Egypt's population divided by the continent's in 1950, " + EST + " and " + Y1 + "."),
  ex: X("بيقسم رقم مصر على رقم القارة المنشور من المصدر في ثلاث سنوات.|It divides Egypt's figure by the continent's published figure in three years.",
        "زي ما تحسب نصيب محافظة من سكان البلد عبر الزمن.|Like tracking one governorate's share of a country's population over time.",
        "لأن أفريقيا أسرع قارات العالم نمواً، فنصيب مصر منها بينزل حتى لو عددها بيكبر.|Because Africa is the world's fastest-growing continent, so Egypt's share falls even as its own count rises."),
  run: function () {
    var out = [1950, EST, Y1].map(function (y) { return { y: y, s: share(val("POP", "EGY", y), val("POP", "AFR", y)) }; });
    return {
      html: figs(out.map(function (o) { return [t("سنة " + o.y, "Year " + o.y), o.s === null ? "—" : fmt(o.s, 2), "%", prov("POP", o.y, t("مصر ÷ أفريقيا", "Egypt ÷ Africa"))]; })),
      f: "share(y) = POP_EGY(y) ÷ POP_AFRICA(y) × 100\n1950: " + fmt(out[0].s, 2) + "% · " + EST + ": " + fmt(out[1].s, 2) + "% · " + Y1 + ": " + fmt(out[2].s, 2) + "%",
      as: T("رقم أفريقيا منشور من المصدر كتجميع قاري، مش مجموع حسبه البرنامج. القيمة " + Y1 + " توقع.|The Africa figure is published by the source as a continental aggregate, not summed here. The " + Y1 + " value is a projection."),
      cn: T("نصيب مصر من سكان أفريقيا كان " + fmt(out[0].s, 2) + "% سنة 1950 و" + fmt(out[1].s, 2) + "% سنة " + EST + "، وبيبقى " + fmt(out[2].s, 2) + "% سنة " + Y1 + ". النزول مش ضعف في مصر، لكن نمو أسرع في باقي القارة.|Egypt's share of Africa was " + fmt(out[0].s, 2) + "% in 1950 and " + fmt(out[1].s, 2) + "% in " + EST + ", reaching " + fmt(out[2].s, 2) + "% in " + Y1 + ". The decline is not weakness in Egypt but faster growth elsewhere on the continent.")
    };
  }});

ana({ sec: "peer", inds: ["GROW"],
  t: P("الدول اللي نموها بيقف أو بينزل|Countries whose growth stops or turns negative"),
  s: P("عدد الدول اللي معدل نموها في " + Y1 + " صفر أو أقل، وأسماؤها، ومكان مصر.|How many countries have zero or negative growth in " + Y1 + ", which they are, and where Egypt sits."),
  ex: X("بيعد الدول اللي معدل نموها في آخر سنة متوقعة صفر أو سالب، ويطلع قائمتهم.|It counts the countries whose growth rate in the last projected year is zero or negative and lists them.",
        "زي ما تعد المدن اللي عدد سكانها بيقل في تعداد جديد.|Like counting the cities whose population fell in a new census.",
        "لأن انكماش السكان بيغيّر أسواق العمل والإسكان في اتجاه معاكس تماماً.|Because a shrinking population reverses the pressures on labour and housing markets."),
  run: function () {
    var list = CTC.map(function (c) { return { c: c, g: val("GROW", c, Y1) }; }).filter(function (r) { return r.g !== null; });
    var neg = list.filter(function (r) { return r.g <= 0; }).sort(function (a, b) { return a.g - b.g; });
    var eg = list.filter(function (r) { return r.c === "EGY"; })[0];
    return {
      html: figs([fCalc(t("دول بنمو سالب أو صفر", "Countries at or below zero"), neg.length, t("دولة", "countries"), t("من " + list.length, "of " + list.length)),
        eg ? [t("مصر " + Y1, "Egypt " + Y1), sgn(eg.g, 2), "%", prov("GROW", Y1, cname("EGY"))] : ["—", "—", "", ""],
        neg.length ? [t("الأسرع انكماشاً", "Fastest shrinking"), sgn(neg[0].g, 2), "%", cname(neg[0].c) + " · " + Y1] : ["—", "—", "", ""]]),
      f: "count = #{ c : GROW(c, " + Y1 + ") ≤ 0 }",
      as: T("كل القيم في " + Y1 + " توقعات في السيناريو المتوسط. الانكماش في التوقع مش حتمي.|Every value in " + Y1 + " is a medium-variant projection. Projected shrinkage is not inevitable."),
      cn: neg.length ? T(neg.length + " دولة من " + list.length + " عندها نمو صفر أو سالب في " + Y1 + "، وأسرعها انكماشاً " + cname(neg[0].c) + " بمعدل " + fmt(neg[0].g, 2) + "%، بينما مصر عندها " + (eg ? fmt(eg.g, 2) + "%" : "—") + ".|" + neg.length + " of " + list.length + " countries have zero or negative growth in " + Y1 + ", the fastest shrinking being " + cname(neg[0].c) + " at " + fmt(neg[0].g, 2) + "%, while Egypt sits at " + (eg ? fmt(eg.g, 2) + "%" : "—") + ".") :
        T("مفيش دولة في المجموعة عندها نمو صفر أو سالب في " + Y1 + ".", "No country in the set has zero or negative growth in " + Y1 + ".")
    };
  }});

ana({ sec: "peer", inds: ["MEDAGE", "GROW"],
  t: P("العمر الوسيط والنمو: هل الدول الأكبر سناً بتكبر أبطأ؟|Median age and growth: do older countries grow more slowly?"),
  s: P("ارتباط بين العمر الوسيط ومعدل النمو في " + EST + " عبر المجموعة.|The correlation between median age and growth rate in " + EST + " across the set."),
  ex: X("بيحسب معامل ارتباط بين العمر الوسيط ومعدل النمو في سنة واحدة لكل الدول.|It computes the correlation between median age and growth rate for every country in one year.",
        "زي ما تلاحظ إن العائلات الأكبر سناً بتزيد أبطأ من العائلات الشابة.|Like noticing that older families grow more slowly than young ones.",
        "لأن الارتباط ده هو الفكرة المركزية في الانتقال السكاني: الشيب بيبطأ النمو.|Because this link is the central idea of the demographic transition: ageing slows growth."),
  run: function () {
    var pairs = CTC.map(function (c) { return [val("MEDAGE", c, EST), val("GROW", c, EST)]; });
    var r = pearson(pairs), n = pairs.filter(function (p) { return isNum(p[0]) && isNum(p[1]); }).length;
    return {
      html: figs([fCalc(t("معامل الارتباط", "Correlation"), r, "", n + " " + t("دولة · " + EST, "countries · " + EST)),
        [t("عمر مصر الوسيط", "Egypt's median age"), fmt(val("MEDAGE", "EGY", EST), 1), t("سنة", "years"), prov("MEDAGE", EST, cname("EGY"))],
        [t("نمو مصر", "Egypt's growth"), fmt(val("GROW", "EGY", EST), 2), "%", prov("GROW", EST, cname("EGY"))]]),
      f: "r = Pearson correlation of (MEDAGE, GROW) over " + n + " countries in " + EST + "\nr = " + fmt(r, 3),
      as: T("الارتباط مش سببية مباشرة: العمر الوسيط والنمو الاتنين نتيجة لنفس العملية (الخصوبة والوفاة).|The correlation is not direct causation: median age and growth are both outputs of the same process, fertility and mortality."),
      cn: T("الارتباط بين العمر الوسيط والنمو " + fmt(r, 2) + "، وده " + (r < -0.3 ? "ارتباط سالب واضح: الدول الأكبر سناً بتكبر أبطأ." : r > 0.3 ? "ارتباط موجب: الدول الأكبر سناً بتكبر أسرع في المجموعة دي." : "ارتباط ضعيف في المجموعة دي، والسبب إن الهجرة بتلخبط العلاقة.") + "|The correlation between median age and growth is " + fmt(r, 2) + ", which is " + (r < -0.3 ? "a clear negative link: older countries grow more slowly." : r > 0.3 ? "a positive link: older countries grow faster in this set." : "a weak link in this set, because migration disturbs the relationship."))
    };
  }});

ana({ sec: "peer", inds: ["GROW"],
  t: P("مصر مقابل شمال أفريقيا وغرب آسيا|Egypt against Northern Africa and Western Asia"),
  s: P("معدل نمو مصر مقابل معدل نمو التجميعين الإقليميين في " + EST + " و2050.|Egypt's growth rate against the two regional aggregates in " + EST + " and 2050."),
  ex: X("بيقارن معدل نمو مصر بمعدل نمو تجميع شمال أفريقيا وتجميع غرب آسيا في سنتين.|It compares Egypt's growth rate with the Northern Africa and Western Asia aggregates in two years.",
        "زي ما تقارن نمو مدينتك بمتوسط نمو الإقليم اللي هي فيه.|Like comparing your city's growth with the average for its region.",
        "لأن المقارنة بالإقليم بتقول إذا كانت مصر أسرع ولا أبطأ من محيطها، والتجميع مش دولة لكنه مرجع.|Because the regional comparison says whether Egypt is faster or slower than its surroundings; the aggregate is not a country but a benchmark."),
  run: function () {
    var rows = [["EGY", t("مصر", "Egypt")], ["NAF", t("شمال أفريقيا (تجميع)", "Northern Africa (aggregate)")], ["WAS", t("غرب آسيا (تجميع)", "Western Asia (aggregate)")]];
    return {
      html: figs(rows.map(function (r) {
        return [r[1], fmt(val("GROW", r[0], EST), 2), "%", prov("GROW", EST, r[0] === "EGY" ? cname("EGY") : t("تجميع", "aggregate"))];
      })) + tbl([t("الموقع", "Location"), t("النمو " + EST, "Growth " + EST), t("النمو 2050", "Growth 2050"), t("الحالة 2050", "Status 2050")],
        rows.map(function (r) {
          return row([esc(r[1]), { html: fmt(val("GROW", r[0], EST), 2) }, { html: fmt(val("GROW", r[0], 2050), 2) }, { html: flag(2050) }], r[0] === "EGY");
        })),
      f: "growth rate is published per location; the two regional rows are UN aggregates, not sums computed here",
      as: T("التجميعان منشوران من المصدر نفسه، ومستخدمان كمرجع فقط، ومش بديل عن مقارنة الدول. القيمة 2050 توقع.|Both aggregates are published by the source, used as a benchmark only, and are no substitute for comparing countries. The 2050 value is a projection."),
      cn: T("معدل نمو مصر " + fmt(val("GROW", "EGY", EST), 2) + "% في " + EST + " مقابل " + fmt(val("GROW", "NAF", EST), 2) + "% لشمال أفريقيا و" + fmt(val("GROW", "WAS", EST), 2) + "% لغرب آسيا. مصر قريبة من متوسط محيطها، ومش استثناء إقليمي.|Egypt's growth rate is " + fmt(val("GROW", "EGY", EST), 2) + "% in " + EST + " against " + fmt(val("GROW", "NAF", EST), 2) + "% for Northern Africa and " + fmt(val("GROW", "WAS", EST), 2) + "% for Western Asia. Egypt sits close to its region's average rather than being an exception.")
    };
  }});
