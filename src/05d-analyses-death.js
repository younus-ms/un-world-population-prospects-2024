/* ============================================================================
   Part 4d — section 3: deaths and mortality (22–28)
   ========================================================================== */
sec("death", "الوفيات والصحة", "Deaths and health");

ana({ sec: "death", inds: ["CDR"],
  t: P("معدل الوفيات الخام: نزل وبعدين هيطلع|The crude death rate: down, then back up"),
  s: P("المعدل في 1950 و" + EST + " و" + Y1 + "، والسبب في انعكاس الاتجاه.|The rate in 1950, " + EST + " and " + Y1 + ", and why the direction reverses."),
  ex: X("بياخد المعدل الخام في ثلاث سنوات ويقارن اتجاهه، وبيوضح إن الارتفاع المتوقع سببه تركيب الأعمار.|It takes the crude rate in three years, compares the direction, and shows that the projected rise comes from the age structure.",
        "زي ما تلاحظ إن عدد الوفيات في قرية زاد رغم إن الصحة اتحسنت، لأن الناس عاشوا أكتر فبقى فيها شيوخ أكتر.|Like noticing deaths in a village rising although health improved, because people live longer so there are more elderly.",
        "لأن ارتفاع المعدل الخام ممكن يُقرأ غلط كتدهور صحي، وهو في الحقيقة نتيجة الشيب.|Because a rising crude rate can be misread as worsening health when it is really the result of ageing."),
  run: function () {
    var a = val("CDR", "EGY", 1950), b = val("CDR", "EGY", EST), c = val("CDR", "EGY", Y1);
    return {
      html: figs([fAt("CDR", "EGY", 1950, t("في 1950", "In 1950")), fAt("CDR", "EGY", EST, t("في " + EST, "In " + EST)),
        fAt("CDR", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fCalc(t("التغير 1950→" + EST, "Change 1950→" + EST), b - a, t("نقطة لكل ألف", "points per thousand"))]),
      f: "CDR = Deaths ÷ total population × 1,000\n1950 → " + EST + ": " + fmt(a, 1) + " → " + fmt(b, 1) + " points\n" + EST + " → " + Y1 + ": " + fmt(b, 1) + " → " + fmt(c, 1) + " points",
      as: T("المعدل الخام بيتأثر بتركيبة الأعمار بشكل حاسم. المقارنة الصحيحة للصحة هي متوسط العمر المتوقع أو معدلات الوفاة حسب العمر، مش المعدل الخام.|The crude rate is dominated by the age structure. Health is properly compared with life expectancy or age-specific mortality, not with the crude rate."),
      cn: T("المعدل الخام نزل من " + fmt(a, 1) + " لـ " + fmt(b, 1) + " لكل ألف بين 1950 و" + EST + "، وبعدها بيرجع يطلع لـ " + fmt(c, 1) + " في " + Y1 + ". الارتفاع مش تدهور صحي: هو نتيجة زيادة نسبة كبار السن.|The crude rate fell from " + fmt(a, 1) + " to " + fmt(b, 1) + " per thousand between 1950 and " + EST + ", then rises to " + fmt(c, 1) + " by " + Y1 + ". That rise is not a health decline: it is the growing share of older people.")
    };
  }});

ana({ sec: "death", inds: ["DEATHS"],
  t: P("عدد الوفيات السنوي: أقل سنة وأكثر سنة|Annual deaths: the fewest and the most"),
  s: P("أقل عدد وفيات سنوي مقاس، وسنته، ومقارنته بـ 1950 و" + Y1 + ".|The smallest measured annual number of deaths, its year, and how 1950 and " + Y1 + " compare."),
  ex: X("بيدور على أقل قيمة في سلسلة الوفيات المقاسة، ويقارنها بأول سنة وبالسنة المتوقعة الأخيرة.|It finds the lowest value in the measured deaths series and compares it with the first year and the last projected year.",
        "زي ما تدور على أقل شهر في وفيات مستشفى، وتبص هو كان امتى.|Like finding the quietest month in a hospital's mortality log, and when it was.",
        "لأن الوفيات بتوصل لقاع وبعدها ترتفع مع الشيب، والقاع ده نقطة تحول في تخطيط الصحة والمعاشات.|Because deaths hit a floor and then rise with ageing; that floor is a turning point for health and pension planning."),
  run: function () {
    var lo = troughOf("DEATHS", "EGY", Y0, EST), a = val("DEATHS", "EGY", 1950), b = val("DEATHS", "EGY", Y1);
    return {
      html: figs([fCalc(t("أقل عدد (" + lo.y + ")", "Fewest (" + lo.y + ")"), mln("DEATHS", lo.v), t("مليون وفاة", "million deaths"), prov("DEATHS", lo.y, cname("EGY"))),
        fAt("DEATHS", "EGY", 1950, t("في 1950", "In 1950")), fAt("DEATHS", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fCalc(t("من القاع لـ " + Y1, "Floor to " + Y1), mln("DEATHS", b - lo.v), t("مليون وفاة", "million deaths"))]),
      f: "floor = min Deaths(y), y ≤ " + EST + "\nrise to " + Y1 + " = Deaths(" + Y1 + ") − floor = " + fmt(mln("DEATHS", b), 2) + " − " + fmt(mln("DEATHS", lo.v), 2) + " = " + fmt(mln("DEATHS", b - lo.v), 2) + " million",
      as: T("الوفيات المنشورة بالآلاف. القاع بيحصل لما يبقى عدد كبار السن لسه صغير والوفيات في الأطفال نزلت خالص.|Deaths are published in thousands. The floor arrives when the number of older people is still small and child mortality has already fallen."),
      cn: T("أقل عدد وفيات سنوي كان " + fmt(mln("DEATHS", lo.v), 2) + " مليون في " + lo.y + "، وبعدها بيرتفع لـ " + fmt(mln("DEATHS", b), 2) + " مليون في " + Y1 + ". الزيادة دي هي ثمن الشيب، مش فشل صحي.|The fewest annual deaths were " + fmt(mln("DEATHS", lo.v), 2) + " million in " + lo.y + ", rising to " + fmt(mln("DEATHS", b), 2) + " million by " + Y1 + ". That increase is the price of ageing, not a health failure.")
    };
  }});

ana({ sec: "death", inds: ["IMR"],
  t: P("وفيات الرضع: من " + fmt(0, 0) + "|Infant mortality: the long fall"),
  s: P("معدل وفيات الرضع في 1950 و" + EST + "، والنسبة، والسنين اللي نزل فيها تحت 100 و50 و20.|Infant mortality in 1950 and " + EST + ", the relative fall, and the years it went below 100, 50 and 20."),
  ex: X("بياخد معدل وفيات الرضع في أول وآخر سنة مقاسة، ويحسب النسبة، ويدور على سنوات العبور تحت ثلاث عتبات.|It takes infant mortality in the first and last measured year, computes the relative fall, and finds the crossing years for three thresholds.",
        "زي ما تقيس كام طفل من كل ألف كان بيموت قبل سنة، وتشوف الرقم ده نزل لإيه.|Like measuring how many babies out of every thousand died before their first birthday, and where that number has gone.",
        "لأنه من أسرع المؤشرات استجابة للصحة والمياه والتغذية، وأي تحسن فيه بيبان في متوسط العمر بعد سنين.|Because it responds fastest to health care, water and nutrition, and any improvement shows up in life expectancy years later."),
  run: function () {
    var a = earliest("IMR", "EGY"), b = latest("IMR", "EGY", EST);
    var c100 = crossDown("IMR", "EGY", 100, 1960), c50 = crossDown("IMR", "EGY", 50, 1960), c20 = crossDown("IMR", "EGY", 20, 1960);
    var rel = (a && b) ? (b.v - a.v) / a.v * 100 : null;
    return {
      html: figs([fAt("IMR", "EGY", a.y, t("في " + a.y, "In " + a.y)), fAt("IMR", "EGY", b.y, t("في " + b.y, "In " + b.y)),
        fCalc(t("النسبة", "Relative"), rel, "%"), fCalc(t("نزل تحت 20", "Below 20"), c20 ? c20.v : null, t("لكل 1000 مولود", "per 1,000 births"), c20 ? prov("IMR", c20.y, cname("EGY")) : "")]),
      f: "relative change = ( IMR(" + b.y + ") − IMR(" + a.y + ") ) ÷ IMR(" + a.y + ") × 100 = " + fmt(rel, 1) + "%\nbelow 100: " + (c100 ? c100.y : "—") + " · below 50: " + (c50 ? c50.y : "—") + " · below 20: " + (c20 ? c20.y : "—"),
      as: T("المعدل لكل 1000 مولود حي، ومحسوب من وفيات الأطفال تحت سنة. العتبات تُقرأ من السنة المنشورة.|The rate is per 1,000 live births, computed from deaths under one year. Thresholds are read off published years."),
      cn: T("وفيات الرضع نزلت من " + fmt(a.v, 1) + " لكل ألف سنة " + a.y + " لـ " + fmt(b.v, 1) + " سنة " + b.y + "، أي نزول " + fmt(Math.abs(rel), 0) + "%. نزلت تحت 100 سنة " + (c100 ? c100.y : "—") + "، وتحت 50 سنة " + (c50 ? c50.y : "—") + "، وتحت 20 سنة " + (c20 ? c20.y : "—") + ".|Infant mortality fell from " + fmt(a.v, 1) + " per thousand in " + a.y + " to " + fmt(b.v, 1) + " in " + b.y + ", a fall of " + fmt(Math.abs(rel), 0) + "%. It went below 100 in " + (c100 ? c100.y : "—") + ", below 50 in " + (c50 ? c50.y : "—") + " and below 20 in " + (c20 ? c20.y : "—") + ".")
    };
  }});

ana({ sec: "death", inds: ["Q5", "U5DEATHS"],
  t: P("وفيات الأطفال دون الخامسة: النسبة والعدد|Under-five mortality: the rate and the count"),
  s: P("احتمال الوفاة قبل الخامسة في 1950 و" + EST + "، وعدد الحالات السنوي في السنتين.|The probability of dying before five in 1950 and " + EST + ", and the annual number of cases in both years."),
  ex: X("بياخد احتمال الوفاة قبل الخامسة وعدد الحالات في سنتين، ويقارنهم مع بعض.|It takes the probability of dying before five and the number of cases in two years and compares them.",
        "زي ما تفرق بين «واحد من كل ألف بيتعور» و«عشرين واحد بيتعور في السنة»: النسبة والعدد حاجتين مختلفتين.|Like telling apart \"one in a thousand gets hurt\" from \"twenty people get hurt a year\": a proportion and a count are different things.",
        "النسبة بتقول جودة الخدمة، والعدد بيقول كام أسرة فعلاً، والقرارات محتاجة الاتنين.|The rate speaks to service quality, the count speaks to how many families are affected, and decisions need both."),
  run: function () {
    var a = earliest("Q5", "EGY"), b = latest("Q5", "EGY", EST);
    var ca = val("U5DEATHS", "EGY", a.y), cb = val("U5DEATHS", "EGY", b.y);
    return {
      html: figs([fAt("Q5", "EGY", a.y, t("المعدل " + a.y, "Rate " + a.y)), fAt("Q5", "EGY", b.y, t("المعدل " + b.y, "Rate " + b.y)),
        fAt("U5DEATHS", "EGY", a.y, t("العدد " + a.y, "Count " + a.y)), fAt("U5DEATHS", "EGY", b.y, t("العدد " + b.y, "Count " + b.y))]),
      f: "rate = deaths under five ÷ live births × 1,000  (Q5, published)\ncount = Under5Deaths, published in thousands\nrate fall = " + fmt(a.v, 1) + " → " + fmt(b.v, 1) + " per 1,000\ncount fall = " + fmt(mln("U5DEATHS", ca), 1) + " → " + fmt(mln("U5DEATHS", cb), 1) + " million",
      as: T("العدد المنشور بالآلاف، والنسبة لكل 1000 مولود حي. الفرق بين السنتين بيعكس النسبة وعدد المواليد مع بعض.|The count is published in thousands and the rate per 1,000 live births. The change between the two years reflects both the rate and the number of births."),
      cn: T("احتمال الوفاة قبل الخامسة نزل من " + fmt(a.v, 1) + " لـ " + fmt(b.v, 1) + " لكل ألف بين " + a.y + " و" + b.y + "، وعدد الحالات نزل من " + fmt(mln("U5DEATHS", ca), 1) + " لـ " + fmt(mln("U5DEATHS", cb), 1) + " مليون. النزول في العدد أسرع من النزول في النسبة لأن عدد المواليد نفسه اتغير.|The probability of dying before five fell from " + fmt(a.v, 1) + " to " + fmt(b.v, 1) + " per thousand between " + a.y + " and " + b.y + ", and the count fell from " + fmt(mln("U5DEATHS", ca), 1) + " to " + fmt(mln("U5DEATHS", cb), 1) + " million. The count fell faster than the rate because the number of births also changed.")
    };
  }});

ana({ sec: "death", inds: ["Q0060"],
  t: P("الوفاة في سن العمل: احتمال الوفاة بين 15 و60|Death in working age: the probability of dying between 15 and 60"),
  s: P("احتمال الوفاة بين 15 و60 في 1950 و" + EST + "، ومقارنته بوسيط مجموعة المقارنة.|The probability of dying between 15 and 60 in 1950 and " + EST + ", compared with the peer set's median."),
  ex: X("بياخد احتمال الوفاة بين 15 و60 في سنتين، ويقارنه بوسيط المجموعة في السنة الأخيرة.|It takes the probability of dying between 15 and 60 in two years and compares it with the set's median in the latest year.",
        "زي ما تسأل: من كل ألف شاب عنده 15 سنة، كام واحد مش هيكمل الستين؟|Like asking: of every thousand 15-year-olds, how many will not reach 60?",
        "لأن الوفاة في سن العمل هي اللي بتفقد الأسرة عائلها، وتأثيرها الاقتصادي أكبر من أي وفاة تانية.|Because a death in working age takes a family's earner, and its economic effect is larger than any other death."),
  run: function () {
    var a = val("Q0060", "EGY", 1950), b = val("Q0060", "EGY", EST);
    var med = median(rankAt("Q0060", EST, "desc").map(function (r) { return r.v; }));
    return {
      html: figs([fAt("Q0060", "EGY", 1950, t("في 1950", "In 1950")), fAt("Q0060", "EGY", EST, t("في " + EST, "In " + EST)),
        fCalc(t("وسيط المجموعة", "Set median"), med, t("لكل 1000", "per 1,000"), t("وسيط 26 دولة · " + EST, "median of 26 countries · " + EST)),
        fCalc(t("الفرق عن الوسيط", "Gap to median"), b - med, t("لكل 1000", "per 1,000"))]),
      f: "change = Q0060(" + EST + ") − Q0060(1950) = " + fmt(b, 1) + " − " + fmt(a, 1) + " = " + fmt(b - a, 1) + " per 1,000\ngap to median = " + fmt(b, 1) + " − " + fmt(med, 1) + " = " + fmt(b - med, 1),
      as: T("المؤشر لكل 1000 من وصلوا 15 سنة، ومحسوب من معدلات الوفاة حسب العمر بين 15 و60. مش بيشمل وفيات الأطفال.|The indicator is per 1,000 people reaching 15 and is computed from age-specific mortality between 15 and 60. Child deaths are excluded."),
      cn: T("احتمال الوفاة بين 15 و60 نزل من " + fmt(a, 1) + " لـ " + fmt(b, 1) + " لكل ألف بين 1950 و" + EST + "، وهو " + fmt(b - med, 1) + " نقطة " + (b > med ? "أعلى" : "أقل") + " من وسيط مجموعة المقارنة (" + fmt(med, 1) + ").|The probability of dying between 15 and 60 fell from " + fmt(a, 1) + " to " + fmt(b, 1) + " per thousand between 1950 and " + EST + ", which is " + fmt(Math.abs(b - med), 1) + " points " + (b > med ? "above" : "below") + " the peer-set median (" + fmt(med, 1) + ").")
    };
  }});

ana({ sec: "death", inds: ["CDR"],
  t: P("المعدل الخام للوفاة في كل الدول: بصمة الشيب|The crude death rate across countries: the ageing signature"),
  s: P("معدل الوفاة الخام لكل دولة في " + EST + "، وترتيب مصر، والسبب في اختلاف الترتيب عن الصحة الحقيقية.|Each country's crude death rate in " + EST + ", Egypt's rank, and why the ranking differs from real health."),
  ex: X("بيرتب الدول حسب المعدل الخام في سنة واحدة، ويقارن ترتيب مصر بترتيبها في متوسط العمر.|It ranks countries by the crude rate in one year and compares Egypt's rank with its rank on life expectancy.",
        "زي ما ترتب مدن حسب عدد الوفيات وتلاقي المدينة الشايبة في المقدمة رغم إن مستشفياتها أحسن.|Like ranking cities by death counts and finding the oldest city on top despite having the better hospitals.",
        "لأن المعدل الخام بيقيس الشيب مش الصحة، والترتيب بيه مضلل لو اتحسبش معاه تركيبة الأعمار.|Because the crude rate measures ageing, not health, and ranking by it misleads unless the age structure is read alongside."),
  run: function () {
    var rows = rankAt("CDR", EST, "desc"), eg = rankOf("CDR", "EGY", EST, "desc");
    var lr = rankOf("LEX", "EGY", EST, "desc");
    var med = median(rows.map(function (r) { return r.v; }));
    return {
      html: figs([fAt("CDR", "EGY", EST, t("مصر", "Egypt")), [t("الترتيب في الوفاة", "Rank on deaths"), eg ? String(eg.rank) + " / " + rows.length : "—", "", t("الأعلى وفاة أولاً", "highest first")],
        lr ? [t("الترتيب في العمر المتوقع", "Rank on life expectancy"), String(lr.rank) + " / " + CTC.length, "", t("الأطول عمراً أولاً", "longest first")] : ["—", "—", "", ""],
        fCalc(t("وسيط المجموعة", "Set median"), med, t("لكل 1000", "per 1,000"))]),
      f: "rank = position of CDR(EGY, " + EST + ") among " + rows.length + " countries, highest first\nlife-expectancy rank uses LEx(" + EST + "), highest first",
      as: T("الترتيب على المعدل الخام مش مقياس صحة. الدولة اللي فيها نسبة شيوخ أكبر بتطلع فوق تلقائياً.|Ranking on the crude rate is not a health measure. The country with the largest share of elderly rises to the top automatically."),
      cn: T("مصر رقم " + (eg ? eg.rank : "—") + " من " + rows.length + " في المعدل الخام سنة " + EST + "، ورقم " + (lr ? lr.rank : "—") + " في متوسط العمر. الفرق بين الترتيبين هو أثر تركيبة الأعمار، ومش دليل على فرق في جودة الصحة.|Egypt ranks " + (eg ? eg.rank : "—") + " of " + rows.length + " on the crude rate in " + EST + " and " + (lr ? lr.rank : "—") + " on life expectancy. The difference between the two ranks is the age structure at work, not evidence about health-care quality.")
    };
  }});

ana({ sec: "death", inds: ["IMR"],
  t: P("وفيات الرضع: مصر مقابل المجموعة في " + EST + "|Infant mortality: Egypt against the set in " + EST),
  s: P("ترتيب مصر، والفرق عن أقل دولة في المجموعة، وحجم الفجوة.|Egypt's rank, the gap to the lowest country in the set, and the size of that gap."),
  ex: X("بيرتب الدول حسب معدل وفيات الرضع ويطلع ترتيب مصر والفرق عن الأفضل في المجموعة.|It ranks countries by infant mortality and reports Egypt's position and the gap to the best in the set.",
        "زي ما تقارن نتيجة تحليل عندك بنتيجة أحسن حالة في العيادة، مش بالمتوسط بس.|Like comparing your test result with the best case in the clinic, not just with the average.",
        "الفجوة عن الأفضل هي المسافة القابلة للإغلاق بالسياسات، والفرق عن المتوسط أقل طموحاً.|The gap to the best is the distance policy can close; the gap to the average is a weaker benchmark."),
  run: function () {
    var rows = rankAt("IMR", EST, "asc"), eg = rankOf("IMR", "EGY", EST, "asc");
    var best = rows[0];
    return {
      html: figs([fAt("IMR", "EGY", EST, t("مصر", "Egypt")), [t("الترتيب", "Rank"), eg ? String(eg.rank) + " / " + rows.length : "—", "", t("الأقل وفاة أولاً", "lowest first")],
        best ? [t("أفضل دولة", "Best country"), fmt(best.v, 1), t("لكل 1000", "per 1,000"), esc(cname(best.c)) + " · " + EST] : ["—", "—", "", ""],
        fCalc(t("الفجوة عن الأفضل", "Gap to best"), best ? eg.v - best.v : null, t("لكل 1000", "per 1,000"))]),
      f: "gap = IMR(EGY, " + EST + ") − min IMR(" + EST + ") = " + fmt(eg.v, 1) + " − " + fmt(best.v, 1) + " = " + fmt(eg.v - best.v, 1) + " per 1,000",
      as: T("المقارنة في سنة واحدة، والدول اللي مش عندها رقم في السنة دي مستبعدة من الترتيب.|The comparison is for one year, and countries without a value in that year are excluded from the ranking."),
      cn: T("مصر رقم " + (eg ? eg.rank : "—") + " من " + rows.length + " في وفيات الرضع، بمعدل " + fmt(eg.v, 1) + " لكل ألف مقابل " + fmt(best.v, 1) + " في " + cname(best.c) + ". الفجوة " + fmt(eg.v - best.v, 1) + " لكل ألف مولود.|Egypt ranks " + (eg ? eg.rank : "—") + " of " + rows.length + " on infant mortality at " + fmt(eg.v, 1) + " per thousand against " + fmt(best.v, 1) + " in " + cname(best.c) + ", a gap of " + fmt(eg.v - best.v, 1) + " per thousand births.")
    };
  }});
