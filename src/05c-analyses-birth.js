/* ============================================================================
   Part 4c — section 2: births and fertility (13–21)
   ========================================================================== */
sec("birth", "المواليد والخصوبة", "Births and fertility");

ana({ sec: "birth", inds: ["TFR"],
  t: P("الخصوبة من 1950 لـ " + EST + ": من كام لكام|Fertility from 1950 to " + EST + ": where it started and where it is"),
  s: P("أول وآخر قيمة مقاسة لمعدل الخصوبة، والفرق، ومتى نزل تحت 3 ونزل تحت 2.5.|The first and last measured fertility rates, the change, and when it fell below 3 and below 2.5."),
  ex: X("بياخد أول وآخر قيمة مقاسة، ويحسب الفرق، ويدور على أول سنة نزل فيها الرقم تحت عتبتين معروفتين.|It takes the first and last measured values, computes the change, and finds the first year the rate fell below two known thresholds.",
        "زي ما تتابع حرارة طفل نزلت من 39 لـ 37: المهم الرقم النهائي، ومتى عدّى عتبة معينة.|Like following a child's fever dropping from 39 to 37: the final value matters, and so does when it crossed a given mark.",
        "الخصوبة هي المحرك الأول لحجم السكان بعد 20 سنة، ونزولها من 7 لـ 2.7 هو أهم تغير في تاريخ مصر السكاني الحديث.|Fertility drives population size 20 years out; its fall from 7 to about 2.7 is the single biggest demographic change in modern Egyptian history."),
  run: function () {
    var a = earliest("TFR", "EGY"), b = latest("TFR", "EGY", EST);
    var t3 = crossDown("TFR", "EGY", 3.0, 1960), t25 = crossDown("TFR", "EGY", 2.5, 1960);
    return {
      html: figs([fAt("TFR", "EGY", a.y, t("في " + a.y, "In " + a.y)), fAt("TFR", "EGY", b.y, t("في " + b.y, "In " + b.y)),
        fCalc(t("الفرق", "Change"), b.v - a.v, t("طفل لكل امرأة", "children per woman")),
        fCalc(t("النسبة", "Relative"), (b.v - a.v) / a.v * 100, "%")]),
      f: "change = TFR(" + b.y + ") − TFR(" + a.y + ") = " + fmt(b.v, 3) + " − " + fmt(a.v, 3) + " = " + fmt(b.v - a.v, 3) + "\nrelative = change ÷ TFR(" + a.y + ") = " + fmt((b.v - a.v) / a.v * 100, 1) + "%\nbelow 3.0 first in " + (t3 ? t3.y : "—") + ", below 2.5 first in " + (t25 ? t25.y : "—"),
      as: T("المعدل المنشور سنوي، ومحسوب من معدلات الخصوبة حسب العمر. العتبة بتُقرأ من السنة المنشورة، فالعبور الحقيقي ممكن يبقى في نص السنة.|The published rate is annual and computed from age-specific fertility. A threshold is read off the published year, so the true crossing may fall mid-year."),
      cn: T("الخصوبة نزلت من " + fmt(a.v, 2) + " طفل لكل امرأة سنة " + a.y + " لـ " + fmt(b.v, 2) + " سنة " + b.y + "، أي " + fmt(Math.abs((b.v - a.v) / a.v * 100), 0) + "% نزول. نزلت تحت 3 سنة " + (t3 ? t3.y : "—") + " وتحت 2.5 سنة " + (t25 ? t25.y : "—") + ".|Fertility fell from " + fmt(a.v, 2) + " children per woman in " + a.y + " to " + fmt(b.v, 2) + " in " + b.y + ", a fall of " + fmt(Math.abs((b.v - a.v) / a.v * 100), 0) + "%. It went below 3 in " + (t3 ? t3.y : "—") + " and below 2.5 in " + (t25 ? t25.y : "—") + ".")
    };
  }});

ana({ sec: "birth", inds: ["BIRTHS"],
  t: P("المواليد: السنة اللي وصلت فيها للقمة|Births: the peak year"),
  s: P("أعلى عدد مواليد سنوي مقاس، وسنته، ومقارنته بآخر سنة مقاسة.|The highest measured annual number of births, its year, and how the latest measured year compares."),
  ex: X("بيدور على أعلى قيمة في سلسلة المواليد السنوية المقاسة، ويقارنها بآخر قيمة.|It finds the highest value in the measured annual births series and compares it with the latest value.",
        "زي ما تدور على أكثر شهر اتولدت فيه في مستشفى، وتقارنه بالشهر الحالي.|Like finding the busiest month in a maternity ward and comparing it with this month.",
        "لأن عدد المواليد هو اللي بيحدد حجم المدارس بعد 6 سنين، وأي رقم غلط فيه بيكلف ميزانيات.|Because the number of births sets school capacity six years later, and getting it wrong is expensive."),
  run: function () {
    var p = peakOf("BIRTHS", "EGY", Y0, EST), l = latest("BIRTHS", "EGY", EST);
    var rel = (l && p && p.v) ? (l.v - p.v) / p.v * 100 : null;
    return {
      html: figs([fCalc(t("أعلى عدد (" + p.y + ")", "Peak (" + p.y + ")"), mln("BIRTHS", p.v), t("مليون مولود", "million births"), prov("BIRTHS", p.y, cname("EGY"))),
        fAt("BIRTHS", "EGY", l.y, t("آخر قياس (" + l.y + ")", "Latest (" + l.y + ")")),
        fCalc(t("الفرق عن القمة", "Gap to peak"), rel, "%")]),
      f: "peak = max Births(y), y ≤ " + EST + "\nrelative change = ( Births(" + l.y + ") − peak ) ÷ peak × 100 = " + fmt(rel, 1) + "%",
      as: T("المواليد المنشورة بالآلاف في المصدر. العدد السنوي بيتأثر بعدد النساء في سن الإنجاب ومعدل الخصوبة مع بعض.|The source publishes births in thousands. The annual count depends on the number of women of childbearing age and on the fertility rate together."),
      cn: T("أعلى عدد مواليد مقاس كان " + fmt(mln("BIRTHS", p.v), 2) + " مليون سنة " + p.y + "، وآخر سنة مقاسة " + l.y + " سجلت " + fmt(mln("BIRTHS", l.v), 2) + " مليون، أي " + fmt(rel, 1) + "% عن القمة. عدد المواليد نزل، لكنه لسه أعلى من أي وقت قبل التسعينيات.|The highest measured number of births was " + fmt(mln("BIRTHS", p.v), 2) + " million in " + p.y + "; the latest measured year, " + l.y + ", recorded " + fmt(mln("BIRTHS", l.v), 2) + " million, " + fmt(rel, 1) + "% off the peak. Births have fallen, yet remain higher than at any time before the 1990s.")
    };
  }});

ana({ sec: "birth", inds: ["CBR"],
  t: P("معدل المواليد الخام: نزول طويل|The crude birth rate: a long decline"),
  s: P("المواليد لكل 1000 نسمة في أول وآخر سنة مقاسة، والفرق بالنقاط والنسبة.|Births per 1,000 people in the first and last measured year, and the change in points and percent."),
  ex: X("بياخد المعدل الخام في أول وآخر سنة مقاسة ويحسب الفرق بالنقاط المئوية.|It takes the crude rate in the first and last measured year and computes the difference in points.",
        "زي ما تقول: من كل ألف واحد، كان فيه 55 مولود، بقى فيهم 21.|Like saying: out of every thousand people there were 55 births, now there are 21.",
        "سهل الفهم، لكن لازم تقرا معاه معدل الخصوبة، لأن نزول المعدل الخام جزء منه سببه شيب السكان مش نزول الخصوبة.|Easy to grasp, but it has to be read alongside the fertility rate, because part of its fall comes from an ageing population rather than from fewer children per woman."),
  run: function () {
    var a = earliest("CBR", "EGY"), b = latest("CBR", "EGY", EST);
    return {
      html: figs([fAt("CBR", "EGY", a.y, t("في " + a.y, "In " + a.y)), fAt("CBR", "EGY", b.y, t("في " + b.y, "In " + b.y)),
        fCalc(t("الفرق", "Change"), b.v - a.v, t("نقطة لكل ألف", "points per thousand")),
        fCalc(t("النسبة", "Relative"), (b.v - a.v) / a.v * 100, "%")]),
      f: "change = CBR(" + b.y + ") − CBR(" + a.y + ") = " + fmt(b.v, 1) + " − " + fmt(a.v, 1) + " = " + fmt(b.v - a.v, 1) + " points\nrelative = " + fmt((b.v - a.v) / a.v * 100, 1) + "%",
      as: T("المعدل الخام مقسوم على إجمالي السكان، فبيتأثر بتركيبة الأعمار. نزوله مش دليل وحده على نزول الخصوبة.|The crude rate is divided by the total population, so the age structure shapes it. Its fall is not on its own evidence of falling fertility."),
      cn: T("المعدل الخام نزل من " + fmt(a.v, 1) + " لـ " + fmt(b.v, 1) + " مولود لكل ألف نسمة بين " + a.y + " و" + b.y + "، أي " + fmt(Math.abs((b.v - a.v) / a.v * 100), 0) + "% نزول. جزء من النزول ده سببه زيادة نسبة كبار السن.|The crude rate fell from " + fmt(a.v, 1) + " to " + fmt(b.v, 1) + " births per thousand between " + a.y + " and " + b.y + ", a fall of " + fmt(Math.abs((b.v - a.v) / a.v * 100), 0) + "%. Part of that fall comes from the rising share of older people.")
    };
  }});

ana({ sec: "birth", inds: ["NRR"],
  t: P("معدل التكاثر الصافي: هل الجيل بيخلف نفسه؟|The net reproduction rate: does each generation replace itself?"),
  s: P("قيمة المعدل في أول وآخر سنة مقاسة، وأول سنة نزل فيها تحت 1.|The rate in the first and last measured year, and the first year it fell below 1."),
  ex: X("بيدور على أول سنة نزل فيها المعدل تحت 1، وهو مستوى الإحلال الدقيق، ويقارن أول وآخر قيمة.|It finds the first year the rate falls below 1, the exact replacement level, and compares the first and last values.",
        "زي ما تسأل: كل 100 أم، كام بنت منهم هتعيش وتخلف بدالها؟ لو أقل من 100، الجيل الجديد أصغر.|Like asking: for every 100 mothers, how many daughters survive to replace them? Below 100, the next generation is smaller.",
        "هو أنضف مقياس للإحلال لأنه بياخد الوفاة في الحساب، عكس معدل الخصوبة الكلي.|It is the cleanest replacement measure because it accounts for mortality, unlike the total fertility rate."),
  run: function () {
    var a = earliest("NRR", "EGY"), b = latest("NRR", "EGY", EST);
    var below = crossDown("NRR", "EGY", 1.0, 1960);
    return {
      html: figs([fAt("NRR", "EGY", a.y, t("في " + a.y, "In " + a.y)), fAt("NRR", "EGY", b.y, t("في " + b.y, "In " + b.y)),
        fYear(t("أول سنة تحت 1", "First year below 1"), below ? below.y : "—", below ? prov("NRR", below.y, cname("EGY")) : ""),
        fCalc(t("الفرق", "Change"), b.v - a.v, t("بنت لكل امرأة", "daughters per woman"))]),
      f: "NRR(y) = Σ (age-specific fertility × survival to that age)   [published]\nfirst year with NRR < 1: " + (below ? below.y + "  (NRR = " + fmt(below.v, 3) + ")" : "not reached"),
      as: T("الرقم 1 معناه إحلال دقيق: كل جيل بيخلف نفسه. أقل من 1 معناه إن الجيل القادم أصغر حتى لو عدد السكان لسه بيكبر دلوقتي.|A value of 1 is exact replacement: each generation reproduces itself. Below 1, the next generation is smaller even while the population is still growing today."),
      cn: below ? T("معدل التكاثر الصافي نزل تحت 1 أول مرة سنة " + below.y + " (القيمة " + fmt(below.v, 3) + ")، وآخر قيمة مقاسة " + fmt(b.v, 3) + " سنة " + b.y + ". يعني كل جيل جديد أصغر من اللي قبله، والنمو الحالي جاي من عدد الأمهات الكبير مش من معدل الخصوبة.|The net reproduction rate first fell below 1 in " + below.y + " (value " + fmt(below.v, 3) + "); the latest measured value is " + fmt(b.v, 3) + " in " + b.y + ". Each new generation is smaller than the one before, and today's growth comes from the large number of mothers, not from the fertility rate.") :
        T("معدل التكاثر الصافي لم ينزل تحت 1 في السلسلة المقاسة، وآخر قيمة " + fmt(b.v, 3) + " سنة " + b.y + ".", "The net reproduction rate never fell below 1 in the measured series; the latest value is " + fmt(b.v, 3) + " in " + b.y + ".")
    };
  }});

ana({ sec: "birth", inds: ["TFR", "NRR"],
  t: P("الخصوبة والتكاثر الصافي: نسبة البقاء|Fertility and net reproduction: the survival ratio"),
  s: P("نسبة معدل التكاثر الصافي لمعدل الخصوبة، واللي بتقيس نسبة البنات اللي بتعيش لسن الأمومة.|The ratio of the net reproduction rate to the total fertility rate, which measures the share of daughters surviving to childbearing age."),
  ex: X("بيقسم معدل التكاثر الصافي على معدل الخصوبة الكلي في نفس السنة، ويطلع النسبة.|It divides the net reproduction rate by the total fertility rate in the same year and reports the ratio.",
        "زي ما تقيس كام طفل من كل مواليد قرية بيكمل للسن اللي يقدر يشتغل فيه.|Like measuring how many of a village's children survive to working age.",
        "ده اختبار اتساق بين مؤشرين من نفس المصدر، وبيفضح أي رقم شاذ في السلسلة.|This is a consistency test between two indicators from the same source, and it exposes any odd value in the series."),
  run: function () {
    var y = EST, tfr = val("TFR", "EGY", y), nrr = val("NRR", "EGY", y);
    var r = ratio(nrr, tfr);
    return {
      html: figs([fAt("TFR", "EGY", y, t("الخصوبة", "Fertility")), fAt("NRR", "EGY", y, t("التكاثر الصافي", "Net reproduction")),
        fCalc(t("النسبة", "Ratio"), r, t("بنت لكل طفل", "daughters per child")),
        fCalc(t("نسبة البقاء", "Survival share"), r === null ? null : r / 0.4886 * 100, "%")]),
      f: "ratio = NRR(" + y + ") ÷ TFR(" + y + ") = " + fmt(nrr, 3) + " ÷ " + fmt(tfr, 3) + " = " + fmt(r, 4) + "\nA girl is born in about 0.4886 of all births (sex ratio at birth ≈ 105 boys per 100 girls), so\nsurvival to childbearing ≈ ratio ÷ 0.4886 = " + (r === null ? "—" : fmt(r / 0.4886 * 100, 1) + "%"),
      as: T("الحساب تقريبي: بيفترض نسبة نوع عند الميلاد ثابتة تقريباً. النسبة الناتجة مؤشر على البقاء، مش جدول حياة كامل.|The computation is approximate: it assumes a roughly constant sex ratio at birth. The result is an indicator of survival, not a full life table."),
      cn: T("في " + y + " كانت نسبة التكاثر الصافي للخصوبة " + fmt(r, 3) + "، واللي يعني إن حوالي " + (r === null ? "—" : fmt(r / 0.4886 * 100, 0) + "%") + " من البنات بتعيش لسن الأمومة. لو النسبة دي نزلت أو طلعت بشكل مفاجئ في سنة معينة، يبقى فيه حاجة تستاهل مراجعة في السلسلة.|In " + y + " the net reproduction rate was " + fmt(r, 3) + " of the fertility rate, implying about " + (r === null ? "—" : fmt(r / 0.4886 * 100, 0) + "%") + " of girls survive to childbearing age. A sudden jump or drop in this ratio in a single year would be worth checking against the series.")
    };
  }});

ana({ sec: "birth", inds: ["BIRTHS"],
  t: P("المواليد المتوقعة في 2050 و" + Y1 + "|Projected births in 2050 and " + Y1),
  s: P("عدد المواليد المتوقع في سنتين، ومقارنته بآخر سنة مقاسة.|The projected number of births in two years, compared with the latest measured year."),
  ex: X("بياخد المواليد المتوقعة في 2050 و" + Y1 + " ويقارنها بآخر رقم مقاس، ويحسب الفرق النسبي.|It takes projected births in 2050 and " + Y1 + ", compares them with the latest measured value and computes the relative change.",
        "زي ما تتوقع عدد الطلبة اللي هيدخلوا المدرسة بعد سنين، بناء على عدد الأمهات المتوقع.|Like projecting how many children will enter school in a few years, based on the expected number of mothers.",
        "لو المواليد بتنزل، فاحتياج المدارس بيوصل لقمة وبعدها ينزل، والقرار بيختلف تماماً.|If births are falling, the need for schools peaks and then declines, and the decision changes completely."),
  run: function () {
    var l = latest("BIRTHS", "EGY", EST), a = val("BIRTHS", "EGY", 2050), b = val("BIRTHS", "EGY", Y1);
    var rel = (a !== null && l && l.v) ? (a - l.v) / l.v * 100 : null;
    return {
      html: figs([fAt("BIRTHS", "EGY", l.y, t("مقاس " + l.y, "Measured " + l.y)), fAt("BIRTHS", "EGY", 2050, t("متوقع 2050", "Projected 2050")),
        fAt("BIRTHS", "EGY", Y1, t("متوقع " + Y1, "Projected " + Y1)), fCalc(t("التغير لـ 2050", "Change to 2050"), rel, "%")]),
      f: "change to 2050 = ( Births(2050) − Births(" + l.y + ") ) ÷ Births(" + l.y + ") × 100 = " + fmt(rel, 1) + "%",
      as: T("القيمتان 2050 و" + Y1 + " توقعات في السيناريو المتوسط، مبنية على خصوبة وعدد أمهات متوقع. مش امتداد للاتجاه الحالي بالقلم.|The 2050 and " + Y1 + " values are medium-variant projections built on projected fertility and numbers of mothers, not a ruler laid along the recent trend."),
      cn: T("المواليد المتوقعة سنة 2050 هي " + fmt(mln("BIRTHS", a), 2) + " مليون، وفي " + Y1 + " هي " + fmt(mln("BIRTHS", b), 2) + " مليون، مقابل " + fmt(mln("BIRTHS", l.v), 2) + " مليون في " + l.y + ". التوقع بيقول إن عدد المواليد السنوي هيفضل في نفس المنطقة مش هيقفز.|Projected births are " + fmt(mln("BIRTHS", a), 2) + " million in 2050 and " + fmt(mln("BIRTHS", b), 2) + " million in " + Y1 + ", against " + fmt(mln("BIRTHS", l.v), 2) + " million in " + l.y + ". The projection keeps the annual count in the same band rather than letting it jump.")
    };
  }});

ana({ sec: "birth", inds: ["TFR"],
  t: P("الخصوبة في مصر مقابل مجموعة المقارنة|Fertility in Egypt against the peer set"),
  s: P("ترتيب مصر في معدل الخصوبة سنة " + EST + "، ووسيط المجموعة، والفرق عن الوسيط.|Egypt's rank on fertility in " + EST + ", the set's median, and the gap to it."),
  ex: X("بيحسب ترتيب كل الدول في معدل الخصوبة لسنة واحدة، ويطلع وسيط المجموعة ويقارن مصر بيه.|It ranks every country on fertility for one year, computes the set's median and compares Egypt with it.",
        "زي ما تحط درجات فصل على مسطرة وتشوف نص الفصل فين وأنت فين.|Like putting a class's marks on one ruler and seeing where the middle of the class sits and where you sit.",
        "الخصوبة هي الفرق الحقيقي بين مصر ودول شبهها، أكتر من حجم السكان نفسه.|Fertility is where Egypt differs most from comparable countries, more than population size itself."),
  run: function () {
    var rows = rankAt("TFR", EST, "desc");
    var eg = rankOf("TFR", "EGY", EST, "desc");
    var med = median(rows.map(function (r) { return r.v; }));
    return {
      html: figs([fAt("TFR", "EGY", EST, t("مصر", "Egypt")), fCalc(t("الوسيط", "Median"), med, t("طفل لكل امرأة", "children per woman"), t("وسيط " + rows.length + " دولة", "median of " + rows.length + " countries")),
        fCalc(t("الفرق عن الوسيط", "Gap to median"), eg ? eg.v - med : null, t("طفل لكل امرأة", "children per woman")),
        [t("الترتيب", "Rank"), eg ? String(eg.rank) + " / " + rows.length : "—", "", t("الأعلى خصوبة أولاً", "highest fertility first")]]),
      f: "median = middle value of TFR across " + rows.length + " countries in " + EST + "\ngap = TFR(EGY) − median",
      as: T("الوسيط مش المتوسط: قيمة الدولة اللي في نص الترتيب، ومش بتتأثر بالدول الشاذة. المقارنة في سنة واحدة فقط.|The median is not the mean: it is the middle country's value and is not pulled by outliers. The comparison is for one year only."),
      cn: T("مصر رقم " + (eg ? eg.rank : "—") + " من " + rows.length + " في معدل الخصوبة سنة " + EST + " بقيمة " + (eg ? fmt(eg.v, 2) : "—") + "، ووسيط المجموعة " + fmt(med, 2) + "، فالفرق " + (eg ? fmt(eg.v - med, 2) : "—") + " طفل لكل امرأة. مصر فوق الوسيط، والخصوبة فيها أعلى من معظم دول المقارنة.|Egypt ranks " + (eg ? eg.rank : "—") + " of " + rows.length + " on fertility in " + EST + " at " + (eg ? fmt(eg.v, 2) : "—") + ", against a set median of " + fmt(med, 2) + ", a gap of " + (eg ? fmt(eg.v - med, 2) : "—") + " children per woman. Egypt sits above the median, with higher fertility than most of the comparison set.")
    };
  }});

ana({ sec: "birth", inds: ["BIRTHS", "CBR"],
  t: P("العقد الأخير: هل المواليد بتنزل فعلاً؟|The last decade: are births actually falling?"),
  s: P("مقارنة المواليد والمعدل الخام بين 2013 و" + EST + "، والاتجاه داخل العقد.|Births and the crude rate compared between 2013 and " + EST + ", and the direction inside the decade."),
  ex: X("بياخد سنة 2013 وآخر سنة مقاسة ويقارن الرقمين، ويحسب أعلى وأقل سنة داخل العقد.|It takes 2013 and the latest measured year, compares them, and finds the highest and lowest year inside the decade.",
        "زي ما تقارن مبيعات سنة بمبيعات سنة قبلها بعشر سنين، وتبص جوه الفترة هل فيه تقلب.|Like comparing this year's sales with sales ten years earlier, then looking inside the period for swings.",
        "الاتجاه داخل العقد أهم من رقمين: ممكن الرقم يبقى ثابت في النهاية لكن فيه قفزة ونزول في النص.|The path inside the decade matters more than two endpoints: the endpoints can match while the middle jumps and falls."),
  run: function () {
    var a = val("BIRTHS", "EGY", 2013), b = val("BIRTHS", "EGY", EST);
    var hi = peakOf("BIRTHS", "EGY", 2013, EST), lo = troughOf("BIRTHS", "EGY", 2013, EST);
    var rel = (a && b) ? (b - a) / a * 100 : null;
    return {
      html: figs([fAt("BIRTHS", "EGY", 2013, t("في 2013", "In 2013")), fAt("BIRTHS", "EGY", EST, t("في " + EST, "In " + EST)),
        fCalc(t("التغير", "Change"), rel, "%"), fCalc(t("أعلى سنة داخل العقد (" + hi.y + ")", "Highest year (" + hi.y + ")"), mln("BIRTHS", hi.v), t("مليون مولود", "million births"))]),
      f: "change = ( Births(" + EST + ") − Births(2013) ) ÷ Births(2013) × 100 = " + fmt(rel, 1) + "%\nrange inside the decade: " + fmt(mln("BIRTHS", lo.v), 2) + " (" + lo.y + ") to " + fmt(mln("BIRTHS", hi.v), 2) + " (" + hi.y + ") million",
      as: T("العقد ده كله مقاس، مفيش توقعات فيه. الاختيار 2013 هو نقطة بداية عقد كامل قبل آخر سنة متاحة.|The whole decade is measured, with no projections. 2013 is chosen as the start of a full decade before the latest available year."),
      cn: T("المواليد في " + EST + " هي " + fmt(mln("BIRTHS", b), 2) + " مليون مقابل " + fmt(mln("BIRTHS", a), 2) + " مليون في 2013، أي " + fmt(rel, 1) + "%. داخل العقد وصلت " + fmt(mln("BIRTHS", hi.v), 2) + " مليون في " + hi.y + "، فالمنحنى فيه قمة ونزول، مش خط مستقيم.|Births in " + EST + " were " + fmt(mln("BIRTHS", b), 2) + " million against " + fmt(mln("BIRTHS", a), 2) + " million in 2013, a change of " + fmt(rel, 1) + "%. Inside the decade they reached " + fmt(mln("BIRTHS", hi.v), 2) + " million in " + hi.y + ", so the path rose and fell rather than running straight.")
    };
  }});

ana({ sec: "birth", inds: ["TFR"],
  t: P("متى تنزل الخصوبة المتوقعة تحت مستوى الإحلال؟|When does projected fertility fall below replacement?"),
  s: P("أول سنة متوقعة يكون فيها معدل الخصوبة أقل من 2.1، ومقارنتها بسنة 2024.|The first projected year with a fertility rate below 2.1, compared with 2024."),
  ex: X("بيدور على أول سنة في السلسلة المتوقعة تنزل فيها الخصوبة تحت 2.1، وهو مستوى الإحلال التقريبي.|It finds the first year in the projected series where fertility drops below 2.1, the approximate replacement level.",
        "زي ما تسأل: امتى عدد الأطفال لكل أم هيبقى أقل من العدد اللي بيخلي الجيل يحل محل نفسه؟|Like asking: when will children per mother fall below the number that lets a generation replace itself?",
        "ده الرقم اللي بيحدد امتى النمو السكاني يبدأ ينزل، مع تأخير جيل كامل.|This is the number that decides when population growth starts to fall, with a generation's lag."),
  run: function () {
    var below = crossDown("TFR", "EGY", 2.1, PRJ);
    var now = val("TFR", "EGY", PRJ), end = val("TFR", "EGY", Y1);
    return {
      html: figs([fAt("TFR", "EGY", PRJ, t("في " + PRJ, "In " + PRJ)), fAt("TFR", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fYear(t("أول سنة تحت 2.1", "First year below 2.1"), below ? below.y : "—", below ? prov("TFR", below.y, cname("EGY")) : ""),
        fCalc(t("الفرق عن 2.1 في " + Y1, "Gap to 2.1 in " + Y1), end === null ? null : end - 2.1, t("طفل لكل امرأة", "children per woman"))]),
      f: "replacement ≈ 2.1 children per woman\nfirst projected year with TFR < 2.1: " + (below ? below.y + "  (TFR = " + fmt(below.v, 3) + ")" : "not within " + Y1),
      as: T("2.1 قيمة تقريبية لمستوى الإحلال، وتختلف قليلاً بين الدول حسب وفيات الأمهات ونسبة النوع عند الميلاد. الحساب على السلسلة المتوقعة فقط.|2.1 is an approximate replacement level that varies slightly by country with maternal mortality and the sex ratio at birth. The computation uses the projected series only."),
      cn: below ? T("في التوقع، الخصوبة بتنزل تحت 2.1 أول مرة سنة " + below.y + " وبتوصل " + fmt(end, 2) + " سنة " + Y1 + ". النمو السكاني مش بيقف في نفس السنة، لكن بعد جيل تقريباً.|In the projection, fertility falls below 2.1 first in " + below.y + " and reaches " + fmt(end, 2) + " by " + Y1 + ". Population growth does not stop in that year, but about a generation later.") :
        T("الخصوبة المتوقعة بتفضل فوق 2.1 لغاية " + Y1 + "، وآخر قيمة " + fmt(end, 2) + ".", "Projected fertility stays above 2.1 through " + Y1 + ", ending at " + fmt(end, 2) + ".")
    };
  }});
