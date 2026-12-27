/* ============================================================================
   Part 4e — section 4: life expectancy (29–36)
   ========================================================================== */
sec("life", "العمر المتوقع", "Life expectancy");

ana({ sec: "life", inds: ["LEX"],
  t: P("العمر المتوقع: المقاس والتوقع في رقمين منفصلين|Life expectancy: the measured and the projected, kept apart"),
  s: P("الزيادة المقاسة من 1950 لـ " + EST + "، والزيادة المتوقعة من " + PRJ + " لـ " + Y1 + "، كل واحدة لوحدها.|The measured gain from 1950 to " + EST + " and the projected gain from " + PRJ + " to " + Y1 + ", each on its own."),
  ex: X("بيحسب الزيادة في العمر المتوقع مرتين: مرة في الفترة المقاسة، ومرة في الفترة المتوقعة، وبيفصلهم تماماً.|It computes the gain in life expectancy twice, once over the measured period and once over the projected period, and keeps them apart.",
        "زي ما تفصل بين المسافة اللي مشيتها فعلاً والمسافة اللي ناوي تمشيها بكرة.|Like separating the distance you actually walked from the distance you plan to walk tomorrow.",
        "لأن خلط الاثنين بيدي رقم يبان كبير وهو في الحقيقة نصفه توقع.|Because mixing the two produces a big-looking number that is half projection."),
  run: function () {
    var a = chg("LEX", "EGY", "first", "last"), b = chg("LEX", "EGY", PRJ, Y1);
    return {
      html: figs([fAt("LEX", "EGY", a.y0, t("في " + a.y0, "In " + a.y0)), fAt("LEX", "EGY", a.y1, t("في " + a.y1, "In " + a.y1)),
        fCalc(t("الزيادة المقاسة", "Measured gain"), a.d, t("سنة", "years"), t("مقاس، " + a.y0 + "→" + a.y1, "measured, " + a.y0 + "→" + a.y1)),
        fCalc(t("الزيادة المتوقعة", "Projected gain"), b.d, t("سنة", "years"), t("توقع، " + PRJ + "→" + Y1, "projected, " + PRJ + "→" + Y1))]),
      f: "measured:  LEx(" + a.y1 + ") − LEx(" + a.y0 + ") = " + fmt(a.b, 2) + " − " + fmt(a.a, 2) + " = " + fmt(a.d, 2) + " years\nprojected: LEx(" + Y1 + ") − LEx(" + PRJ + ") = " + fmt(b.b, 2) + " − " + fmt(b.a, 2) + " = " + fmt(b.d, 2) + " years",
      as: T("الزيادة المقاسة من جدول حياة مبني على بيانات فعلية، والمتوقعة من نموذج. الفترتان مختلفتان في الطول، فمقارنة الفرقين مش مقارنة معدلات.|The measured gain comes from a life table built on real data, the projected one from a model. The two periods differ in length, so comparing the two differences is not comparing rates."),
      cn: T("العمر المتوقع زاد " + fmt(a.d, 1) + " سنة في الفترة المقاسة (" + a.y0 + "→" + a.y1 + ")، والتوقع بيضيف " + fmt(b.d, 1) + " سنة في الفترة المتوقعة (" + PRJ + "→" + Y1 + "). التوقع أبطأ بكتير من المقاس، وده طبيعي: أسهل زيادة بتحصل الأول.|Life expectancy rose " + fmt(a.d, 1) + " years over the measured period (" + a.y0 + "→" + a.y1 + "), and the projection adds " + fmt(b.d, 1) + " years over the projected period (" + PRJ + "→" + Y1 + "). The projection is much slower, which is expected: the easiest gains come first.")
    };
  }});

ana({ sec: "life", inds: ["LEX"],
  t: P("الزيادة في كل عقد، لا في الفترة كلها|The gain per decade, not per period"),
  s: P("متوسط الزيادة السنوية في كل عقد مقاس، ومقارنتها ببعضها.|The average annual gain in each measured decade, compared with the others."),
  ex: X("بيقسم كل عقد لوحده ويحسب متوسط الزيادة السنوية فيه، فتقدر تشوف أي عقد كان أسرع.|It splits the measured period into decades and computes the average annual gain in each, so you can see which decade moved fastest.",
        "زي ما تقيس سرعة عربية في كل كيلومتر لوحده بدل ما تقسم المسافة الكلية على الزمن الكلي.|Like measuring a car's speed kilometre by kilometre instead of dividing the whole distance by the whole time.",
        "لأن المتوسط على 70 سنة بيخفي إن فيه عقود قفزت وعقود وقفت.|Because an average over 70 years hides that some decades jumped and others stalled."),
  run: function () {
    var rows = [], first = null, last = null;
    for (var y = 1950; y + 10 <= EST; y += 10) {
      var a = val("LEX", "EGY", y), b = val("LEX", "EGY", y + 10);
      if (a === null || b === null) { rows.push(row([{ html: y + "–" + (y + 10) }, gapCell(), gapCell()])); continue; }
      var g = (b - a) / 10;
      rows.push(row([{ html: y + "–" + (y + 10) }, { html: sgn(b - a, 2) }, { html: fmt(g, 3) }]));
      if (!first) first = { y: y, g: g };
      if (!last || g < last.g) last = { y: y, g: g };
    }
    return {
      html: figs([first ? [t("أسرع عقد (" + first.y + "–" + (first.y + 10) + ")", "Fastest decade (" + first.y + "–" + (first.y + 10) + ")"), fmt(first.g, 2), t("سنة في السنة", "years per year")] : ["—", "—", "", ""],
        last ? [t("أبطأ عقد (" + last.y + "–" + (last.y + 10) + ")", "Slowest decade (" + last.y + "–" + (last.y + 10) + ")"), fmt(last.g, 2), t("سنة في السنة", "years per year")] : ["—", "—", "", ""]]) +
        tbl([t("العقد", "Decade"), t("الزيادة", "Gain (years)"), t("في السنة", "Per year")], rows),
      f: "gain per decade = LEx(y+10) − LEx(y)\nper year = gain ÷ 10",
      as: T("العقود متساوية الطول، فالزيادة السنوية قابلة للمقارنة. أي عقد فيه سنة ناقصة بيظهر بشرطة.|The decades are equal in length, so the annual gains are comparable. A decade with a missing year shows a dash."),
      cn: T("أسرع عقد كان " + first.y + "–" + (first.y + 10) + " بزيادة " + fmt(first.g, 2) + " سنة في السنة، وأبطأ عقد " + last.y + "–" + (last.y + 10) + " بزيادة " + fmt(last.g, 2) + ". التباطؤ في العقود الأخيرة متوقع: المكاسب السهلة اتحققت خلاص.|The fastest decade was " + first.y + "–" + (first.y + 10) + " at " + fmt(first.g, 2) + " years a year; the slowest was " + last.y + "–" + (last.y + 10) + " at " + fmt(last.g, 2) + ". The slowdown in recent decades is expected: the easy gains are already taken.")
    };
  }});

ana({ sec: "life", inds: ["LEXM", "LEXF"],
  t: P("الفجوة بين الرجال والنساء|The gap between women and men"),
  s: P("الفرق بين متوسط عمر الإناث والذكور في 1950 و" + EST + "، وأوسع سنة في السلسلة.|The difference between female and male life expectancy in 1950 and " + EST + ", and the widest year in the series."),
  ex: X("بيحسب الفرق بين عمر الإناث وعمر الذكور كل سنة، ويطلع أكبر فرق في السلسلة المقاسة.|It computes the female-minus-male difference every year and finds the largest gap in the measured series.",
        "زي ما تقارن عمر الرجال والنساء في عيلة واحدة وملاحظة إن الستات بيعيشوا أطول في الأغلب.|Like comparing the lifespans of the men and women in one family and noticing the women usually live longer.",
        "حجم الفجوة بيقول حاجة عن أسباب الوفاة: إصابات وعمل عند الرجال، وأمراض أطول أجلاً عند النساء.|The size of the gap says something about causes of death: injuries and work for men, longer-acting disease for women."),
  run: function () {
    var gap = function (y) { var m = val("LEXM", "EGY", y), f = val("LEXF", "EGY", y); return (m === null || f === null) ? null : f - m; };
    var g50 = gap(1950), g23 = gap(EST), best = null;
    for (var y = Y0; y <= EST; y++) { var g = gap(y); if (g !== null && (!best || g > best.g)) best = { y: y, g: g }; }
    return {
      html: figs([fAt("LEXM", "EGY", EST, t("ذكور " + EST, "Men " + EST)), fAt("LEXF", "EGY", EST, t("إناث " + EST, "Women " + EST)),
        fCalc(t("الفجوة " + EST, "Gap " + EST), g23, t("سنة", "years")), fCalc(t("الفجوة 1950", "Gap 1950"), g50, t("سنة", "years"))]),
      f: "gap(y) = LExFemale(y) − LExMale(y)\ngap(" + EST + ") = " + fmt(val("LEXF", "EGY", EST), 2) + " − " + fmt(val("LEXM", "EGY", EST), 2) + " = " + fmt(g23, 2) + " years\nwidest: " + best.y + " at " + fmt(best.g, 2) + " years",
      as: T("الفرق بين جدولي حياة منفصلين من المصدر، ومش محسوب من نسب وفاة مفصلة هنا.|The difference between two separate life tables from the source; detailed cause-specific mortality is not computed here."),
      cn: T("النساء بيعيشوا أطول من الرجال بـ " + fmt(g23, 1) + " سنة في " + EST + "، مقابل " + fmt(g50, 1) + " سنة في 1950. أوسع فجوة كانت " + fmt(best.g, 1) + " سنة في " + best.y + ".|Women live " + fmt(g23, 1) + " years longer than men in " + EST + ", against " + fmt(g50, 1) + " years in 1950. The widest gap was " + fmt(best.g, 1) + " years in " + best.y + ".")
    };
  }});

ana({ sec: "life", inds: ["LE65"],
  t: P("من وصل 65: كام سنة كمان؟|Reaching 65: how many more years?"),
  s: P("العمر المتوقع عند 65 في " + EST + " وفي " + Y1 + "، والفرق، ومعناه لسنوات المعاش.|Life expectancy at 65 in " + EST + " and " + Y1 + ", the difference, and what it means for pension years."),
  ex: X("بياخد العمر المتوقع عند 65 في سنتين ويحسب الفرق، وده عدد سنوات المعاش الإضافية المتوقعة.|It takes life expectancy at 65 in two years and computes the difference, which is the extra expected years of pension.",
        "زي ما تسأل جدك عنده 65: لسه متوقع تعيش كام سنة؟ الرقم بيقول كلفة المعاش لكل متقاعد.|Like asking a 65-year-old grandparent how many more years are expected: the figure sets pension cost per retiree.",
        "لأن كل سنة زيادة في العمر عند 65 معناها سنة معاش إضافية على نفس عدد المتقاعدين.|Because each extra year at 65 is an extra pension year on the same number of retirees."),
  run: function () {
    var a = val("LE65", "EGY", EST), b = val("LE65", "EGY", Y1);
    return {
      html: figs([fAt("LE65", "EGY", EST, t("في " + EST, "In " + EST)), fAt("LE65", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fCalc(t("الفرق", "Difference"), b - a, t("سنة", "years")),
        fCalc(t("سنوات معاش إضافية لكل 100 متقاعد", "Extra pension years per 100 retirees"), (b - a) * 100, t("سنة", "years"))]),
      f: "extra years = LE65(" + Y1 + ") − LE65(" + EST + ") = " + fmt(b, 2) + " − " + fmt(a, 2) + " = " + fmt(b - a, 2) + " years\nper 100 retirees: " + fmt(b - a, 2) + " × 100 = " + fmt((b - a) * 100, 1) + " extra pension-years",
      as: T("الرقم عند 65 هو متوسط السنين الباقية لمن وصل 65، ومش معناه إن كل واحد هيعيش للسن ده. القيمة 2100 توقع.|The figure at 65 is the average remaining years for those who reach 65; it does not mean everyone lives that long. The " + Y1 + " value is a projection."),
      cn: T("اللي بيوصل 65 سنة في مصر متوقع يعيش " + fmt(a, 1) + " سنة كمان في " + EST + "، و" + fmt(b, 1) + " سنة كمان في " + Y1 + ". الزيادة " + fmt(b - a, 1) + " سنة معناها " + fmt((b - a) * 100, 0) + " سنة معاش إضافية لكل 100 متقاعد.|Someone reaching 65 in Egypt expects " + fmt(a, 1) + " more years in " + EST + " and " + fmt(b, 1) + " more in " + Y1 + ". The " + fmt(b - a, 1) + " year gain means " + fmt((b - a) * 100, 0) + " extra pension-years per 100 retirees.")
    };
  }});

ana({ sec: "life", inds: ["LEX", "IMR"],
  t: P("العمر المتوقع ووفيات الرضع: ارتباط قوي|Life expectancy and infant mortality: a strong link"),
  s: P("معامل ارتباط بين المؤشرين في " + EST + " عبر " + 26 + " دولة، وشرح معناه.|The correlation between the two indicators in " + EST + " across the 26 countries, and what it means."),
  ex: X("بيحسب معامل ارتباط بيرسون بين متوسط العمر ومعدل وفيات الرضع لكل الدول في سنة واحدة.|It computes the Pearson correlation between life expectancy and infant mortality for every country in one year.",
        "زي ما تلاحظ إن الفصول اللي فيها وفيات أطفال أقل فيها أعمار أطول: الرقمين بيتحركوا في اتجاهين متعاكسين.|Like noticing that places with fewer infant deaths have longer lives: the two numbers move in opposite directions.",
        "لأن الارتباط بيثبت إن المؤشرين بيقيسوا نفس الحكاية من ناحيتين، ومش مجرد رقمين مستقلين.|Because the correlation shows both indicators describe the same underlying story from two sides, not two unrelated numbers."),
  run: function () {
    var pairs = CTC.map(function (c) { return [val("IMR", c, EST), val("LEX", c, EST)]; });
    var r = pearson(pairs), n = pairs.filter(function (p) { return isNum(p[0]) && isNum(p[1]); }).length;
    return {
      html: figs([fCalc(t("معامل الارتباط", "Correlation"), r, "", t(n + " " + t("دولة", "countries") + " · " + EST)), fAt("IMR", "EGY", EST, t("مصر: وفيات الرضع", "Egypt: infant mortality")),
        fAt("LEX", "EGY", EST, t("مصر: العمر المتوقع", "Egypt: life expectancy"))]),
      f: "r = Σ(x−x̄)(y−ȳ) ÷ √(Σ(x−x̄)² Σ(y−ȳ)²)   with x = IMR, y = LEx, one observation per country\nr = " + fmt(r, 3) + " over " + n + " countries",
      as: T("الارتباط مش سببية: الاتنين بيتأثروا بعوامل مشتركة (الصحة، المياه، التغذية). ومعامل بيرسون بيفترض علاقة خطية.|Correlation is not causation: both respond to shared factors such as health care, water and nutrition. Pearson's coefficient assumes a linear relationship."),
      cn: T("الارتباط بين وفيات الرضع والعمر المتوقع " + fmt(r, 2) + "، وده ارتباط قوي وسالب: كل ما وفيات الرضع تقل، العمر المتوقع يزيد. الرقم ده اختبار اتساق للبيانات أكتر من كونه اكتشاف.|The correlation between infant mortality and life expectancy is " + fmt(r, 2) + ", strong and negative: as infant mortality falls, life expectancy rises. The figure is more a consistency check on the data than a discovery.")
    };
  }});

ana({ sec: "life", inds: ["LEX"],
  t: P("العمر المتوقع: مصر مقابل مجموعة المقارنة|Life expectancy: Egypt against the peer set"),
  s: P("ترتيب مصر في " + EST + "، والوسيط، والفرق عنه.|Egypt's rank in " + EST + ", the median, and the gap to it."),
  ex: X("بيرتب الدول حسب العمر المتوقع ويطلع ترتيب مصر والفرق عن وسيط المجموعة.|It ranks countries by life expectancy and reports Egypt's position and the gap to the set's median.",
        "زي ما تحط عمرك في سلم أعمار العيلة وتشوف أنت فين.|Like putting your age on the family's age ladder and seeing where you stand.",
        "لأن العمر المتوقع هو ملخص صحة السكان، ومقارنته بجيرانك بتقول إذا كان الفرق في الخدمات ولا في التركيبة.|Because life expectancy summarises population health, and comparing it with neighbours says whether the gap is services or structure."),
  run: function () {
    var rows = rankAt("LEX", EST, "desc"), eg = rankOf("LEX", "EGY", EST, "desc");
    var med = median(rows.map(function (r) { return r.v; }));
    return {
      html: figs([fAt("LEX", "EGY", EST, t("مصر", "Egypt")), [t("الترتيب", "Rank"), eg ? String(eg.rank) + " / " + rows.length : "—", "", t("الأطول عمراً أولاً", "longest first")],
        fCalc(t("الوسيط", "Median"), med, t("سنة", "years")), fCalc(t("الفرق", "Gap"), eg ? eg.v - med : null, t("سنة", "years"))]),
      f: "median = middle value of LEx across " + rows.length + " countries in " + EST + "\ngap = LEx(EGY) − median = " + (eg ? fmt(eg.v, 2) : "—") + " − " + fmt(med, 2) + " = " + (eg ? fmt(eg.v - med, 2) : "—"),
      as: T("المقارنة في سنة واحدة، والسنة " + EST + " تقدير منشور.|The comparison is for one year, and " + EST + " is a published estimate."),
      cn: T("مصر رقم " + (eg ? eg.rank : "—") + " من " + rows.length + " في العمر المتوقع سنة " + EST + " بقيمة " + (eg ? fmt(eg.v, 1) : "—") + " سنة، والوسيط " + fmt(med, 1) + " سنة. الفرق " + (eg ? fmt(eg.v - med, 1) : "—") + " سنة.|Egypt ranks " + (eg ? eg.rank : "—") + " of " + rows.length + " on life expectancy in " + EST + " at " + (eg ? fmt(eg.v, 1) : "—") + " years, against a median of " + fmt(med, 1) + ", a gap of " + (eg ? fmt(eg.v - med, 1) : "—") + " years.")
    };
  }});

ana({ sec: "life", inds: ["LEX"],
  t: P("مصر وتركيا: الفجوة عبر الزمن|Egypt and Türkiye: the gap over time"),
  s: P("الفرق في العمر المتوقع في 1990 و" + EST + " و2050، وهل الفجوة بتقفل ولا بتوسع.|The life-expectancy difference in 1990, " + EST + " and 2050, and whether the gap is closing or widening."),
  ex: X("بيحسب الفرق بين عمر مصر وعمر تركيا في ثلاث سنوات ويقارن اتجاه الفجوة.|It computes the difference between Egypt's and Türkiye's life expectancy in three years and compares the direction of the gap.",
        "زي ما تتابع فرق النتيجة بين فريقين على مدار سنين: المهم هل الفرق بيصغر ولا بيكبر.|Like following the score difference between two teams over the years: what matters is whether it is narrowing or widening.",
        "لأن المقارنة مع دولة شبه مصر في الحجم والمنطقة بتقول إذا كان الفرق في السياسة ولا في التاريخ.|Because comparing with a country close to Egypt in size and region says whether the difference is policy or history."),
  run: function () {
    var g = function (y) { var a = val("LEX", "EGY", y), b = val("LEX", "TUR", y); return (a === null || b === null) ? null : a - b; };
    var g90 = g(1990), g23 = g(EST), g50 = g(2050);
    var dir = (isNum(g90) && isNum(g23)) ? (Math.abs(g23) < Math.abs(g90) ? t("بتقفل", "narrowing") : t("بتوسع", "widening")) : "—";
    return {
      html: figs([fAt("LEX", "EGY", EST, t("مصر " + EST, "Egypt " + EST)), fAt("LEX", "TUR", EST, t("تركيا " + EST, "Türkiye " + EST)),
        fCalc(t("الفجوة " + EST, "Gap " + EST), g23, t("سنة", "years")), fCalc(t("الفجوة 2050", "Gap 2050"), g50, t("سنة", "years"), t("توقع", "projected"))]),
      f: "gap(y) = LEx(EGY, y) − LEx(TUR, y)\n1990: " + fmt(g90, 2) + " · " + EST + ": " + fmt(g23, 2) + " · 2050: " + fmt(g50, 2),
      as: T("القيمة 2050 توقع. الفجوة ممكن تكون سالبة، ومعناها إن تركيا أطول عمراً.|The 2050 value is a projection. A negative gap means Türkiye has the higher life expectancy."),
      cn: T("الفجوة كانت " + fmt(g90, 1) + " سنة في 1990، وبقت " + fmt(g23, 1) + " سنة في " + EST + "، وبتوصل " + fmt(g50, 1) + " في 2050. الفجوة " + dir + " على مدى الفترة.|The gap was " + fmt(g90, 1) + " years in 1990, " + fmt(g23, 1) + " in " + EST + ", and reaches " + fmt(g50, 1) + " in 2050. It is " + dir + " across the period.")
    };
  }});

ana({ sec: "life", inds: ["LE15", "LEX"],
  t: P("السنين المفقودة قبل سن 15|The years lost before age 15"),
  s: P("الفرق بين العمر المتوقع عند الميلاد والعمر المتوقع عند 15، ومعناه.|The difference between life expectancy at birth and at 15, and what it measures."),
  ex: X("بيطرح العمر المتوقع عند 15 من العمر المتوقع عند الميلاد، والناتج هو عدد السنين اللي بتضيع قبل 15 في المتوسط.|It subtracts life expectancy at 15 from life expectancy at birth; the result is the average number of years lost before 15.",
        "زي ما تقارن عمر متوقع لمولود بعمر متوقع لواحد عنده 15: الفرق هو اللي بيتأثر بوفاة الأطفال.|Like comparing a newborn's expectation with a 15-year-old's: the difference is what child mortality takes.",
        "لأن الفرق ده بيعزل وفاة الأطفال عن وفاة الكبار، وده اللي بيوجه قرارات الصحة الأولى.|Because the difference isolates child mortality from adult mortality, which is what drives early-childhood health decisions."),
  run: function () {
    var a = val("LEX", "EGY", EST), b = val("LE15", "EGY", EST);
    var a0 = val("LEX", "EGY", 1950), b0 = val("LE15", "EGY", 1950);
    return {
      html: figs([fAt("LEX", "EGY", EST, t("عند الميلاد " + EST, "At birth " + EST)), fAt("LE15", "EGY", EST, t("عند 15 " + EST, "At 15 " + EST)),
        fCalc(t("سنين مفقودة " + EST, "Years lost " + EST), a - b, t("سنة", "years")), fCalc(t("سنين مفقودة 1950", "Years lost 1950"), a0 - b0, t("سنة", "years"))]),
      f: "years lost = LEx − LE15\n" + EST + ": " + fmt(a, 2) + " − " + fmt(b, 2) + " = " + fmt(a - b, 2) + "\n1950: " + fmt(a0, 2) + " − " + fmt(b0, 2) + " = " + fmt(a0 - b0, 2),
      as: T("الفرق مش بالظبط عدد السنين اللي بيموت فيها الأطفال، لكنه مقياس قريب لوزن وفاة الأطفال في المتوسط.|The difference is not exactly the years children lose, but it is a close measure of how much child mortality weighs on the average."),
      cn: T("الفرق بين الميلاد و15 كان " + fmt(a0 - b0, 1) + " سنة في 1950 و" + fmt(a - b, 1) + " سنة في " + EST + ". وفاة الأطفال لسه بتاخد " + fmt(a - b, 1) + " سنة من متوسط العمر المتوقع.|The gap between birth and 15 was " + fmt(a0 - b0, 1) + " years in 1950 and " + fmt(a - b, 1) + " in " + EST + ". Child mortality still takes " + fmt(a - b, 1) + " years off life expectancy.")
    };
  }});
