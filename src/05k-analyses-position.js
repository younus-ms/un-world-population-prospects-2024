/* ============================================================================
   Part 4k — section 11: Egypt's position in the set and in the world (88–94)
   ========================================================================== */
sec("pos", "الموقع النسبي", "Relative position");

ana({ sec: "pos", inds: ["POP"],
  t: P("نصيب مصر من الزيادة العالمية بين " + PRJ + " و2050|Egypt's share of the world's increase, " + PRJ + " to 2050"),
  s: P("الزيادة المطلقة لمصر مقسومة على الزيادة المطلقة للعالم في نفس الفترة.|Egypt's absolute increase divided by the world's absolute increase over the same period."),
  ex: X("بيحسب زيادة مصر وزيادة العالم بين نفس السنتين، ويقسم واحدة على التانية.|It computes Egypt's increase and the world's increase between the same two years and divides one by the other.",
        "زي ما تقول: من كل 100 واحد جديد في العالم، كام واحد منهم في مصر.|Like asking: of every 100 people added to the world, how many are added in Egypt.",
        "لأن النصيب من الزيادة بيقول الوزن الحقيقي للبلد في المستقبل، وهو أهم من نصيبه من المخزون الحالي.|Because the share of the increase tells a country's real future weight, which matters more than its share of today's stock."),
  run: function () {
    var e = chg("POP", "EGY", PRJ, 2050), w = chg("POP", "WLD", PRJ, 2050), f = chg("POP", "AFR", PRJ, 2050);
    if (!e.ok || !w.ok) return { html: note(t("لا توجد بيانات.", "No data.")), f: "—", as: "—", cn: "—" };
    return {
      html: figs([fN(t("زيادة مصر", "Egypt's increase"), disp("POP", e.d), t("مليون نسمة", "million people")),
        fN(t("زيادة العالم", "World increase"), disp("POP", w.d), t("مليون نسمة", "million people")),
        fN(t("نصيب مصر", "Egypt's share"), e.d / w.d * 100, "%", 2),
        fN(t("لكل 1000 جديد", "Per 1,000 added"), e.d / w.d * 1000, t("نسمة", "people"), 1)]),
      f: "share = ( POP(EGY, 2050) − POP(EGY, " + PRJ + ") ) ÷ ( POP(WLD, 2050) − POP(WLD, " + PRJ + ") ) × 100\n= " + fmt(disp("POP", e.d), 1) + " ÷ " + fmt(disp("POP", w.d), 1) + " × 100 = " + fmt(e.d / w.d * 100, 2) + "%",
      as: T("الطرفان من نفس اللقطة ونفس السيناريو. حصة الزيادة بتتأثر بأي تغير في توقع أي منطقة تانية، فمش رقم ثابت.|Both sides come from the same snapshot and variant. The share of the increase moves with any change in any other region's projection, so it is not a fixed number."),
      cn: T("مصر بتضيف " + fmt(disp("POP", e.d), 1) + " مليون نسمة بين " + PRJ + " و2050، من " + fmt(disp("POP", w.d), 1) + " مليون في العالم، أي " + fmt(e.d / w.d * 100, 2) + "% من الزيادة العالمية. من كل 1000 واحد جديد في العالم، " + fmt(e.d / w.d * 1000, 1) + " في مصر. ونصيبها من أفريقيا في نفس الفترة " + fmt(f.ok ? e.d / f.d * 100 : null, 1) + "%.|Egypt adds " + fmt(disp("POP", e.d), 1) + " million between " + PRJ + " and 2050 out of " + fmt(disp("POP", w.d), 1) + " million worldwide, or " + fmt(e.d / w.d * 100, 2) + "% of the global increase. Of every 1,000 people added to the world, " + fmt(e.d / w.d * 1000, 1) + " are in Egypt. Its share of Africa's increase over the same period is " + fmt(f.ok ? e.d / f.d * 100 : null, 1) + "%.")
    };
  }});

ana({ sec: "pos", inds: ["POP"],
  t: P("نصيب مصر من نمو أفريقيا: المخزون مقابل الزيادة|Egypt's share of Africa: stock against increase"),
  s: P("نصيب مصر من سكان أفريقيا في " + EST + " مقابل نصيبها من الزيادة بين " + PRJ + " و2050.|Egypt's share of Africa's population in " + EST + " against its share of the increase from " + PRJ + " to 2050."),
  ex: X("بيحسب نسبتين: نصيب المخزون ونصيب الزيادة، والفرق بينهم.|It computes two shares, of the stock and of the increase, and the gap between them.",
        "زي ما تلاحظ إن نصيبك من مصاريف البيت 20%، لكن نصيبك من الزيادة الشهرية 35%: الوزن بيتحسب بالزيادة مش بالرصيد.|Like noticing your share of household spending is 20% but your share of the monthly increase is 35%: weight follows the flow, not the balance.",
        "لأن نصيب المخزون بيعكس الماضي، ونصيب الزيادة بيعكس الاتجاه الحالي.|Because the share of the stock reflects the past, while the share of the increase reflects the current direction."),
  run: function () {
    var s23 = val("POP", "EGY", EST) / val("POP", "AFR", EST) * 100;
    var e = chg("POP", "EGY", PRJ, 2050), a = chg("POP", "AFR", PRJ, 2050);
    var sInc = (e.ok && a.ok) ? e.d / a.d * 100 : null;
    return {
      html: figs([fAt("POP", "EGY", EST, t("مصر " + EST, "Egypt " + EST)), fAt("POP", "AFR", EST, t("أفريقيا " + EST, "Africa " + EST)),
        fN(t("نصيب المخزون", "Share of stock"), s23, "%", 2), fN(t("نصيب الزيادة", "Share of increase"), sInc, "%", 2)]),
      f: "stock share = POP(EGY, " + EST + ") ÷ POP(AFR, " + EST + ") × 100 = " + fmt(s23, 2) + "%\nincrease share = ΔPOP(EGY) ÷ ΔPOP(AFR) × 100 = " + fmt(e.d, 1) + " ÷ " + fmt(a.d, 1) + " × 100 = " + fmt(sInc, 2) + "%",
      as: T("السنتان من نفس المصدر، والزيادة فرق بين رقمين منشورين. أفريقيا هنا تجميع المصدر نفسه، مش مجموع الدول الـ26.|Both years come from the same source and the increase is the difference between two published values. Africa here is the source's own aggregate, not the sum of the 26 countries."),
      cn: T("مصر عندها " + fmt(s23, 2) + "% من سكان أفريقيا سنة " + EST + "، لكن نصيبها من الزيادة بين " + PRJ + " و2050 هو " + fmt(sInc, 2) + "%، أي " + (sInc > s23 ? "أكبر" : "أصغر") + " من نصيب المخزون. " + (sInc > s23 ? "ده معناه إن مصر بتزيد أسرع من متوسط القارة." : "ده معناه إن باقي القارة بتزيد أسرع من مصر."),
        "Egypt holds " + fmt(s23, 2) + "% of Africa's population in " + EST + ", but its share of the increase from " + PRJ + " to 2050 is " + fmt(sInc, 2) + "%, " + (sInc > s23 ? "larger" : "smaller") + " than its stock share. " + (sInc > s23 ? "That means Egypt is growing faster than the continental average." : "That means the rest of the continent is growing faster than Egypt."))
    };
  }});

ana({ sec: "pos", inds: ["POP"],
  t: P("مسار ترتيب مصر بين الـ26 دولة|Egypt's rank path among the 26 countries"),
  s: P("ترتيب مصر في أربع سنوات مرجعية، وعدد المرات اللي بيتغير فيها الترتيب.|Egypt's rank in four reference years, and how many places it moves."),
  ex: X("بيرتب الدول الـ26 حسب السكان في كل سنة مرجعية، ويقرأ مكان مصر.|It ranks the 26 countries by population in each reference year and reads Egypt's place.",
        "زي ما تتابع مكان فريق في الدوري على مدار مواسم، مش في جولة واحدة.|Like following a team's league position across seasons, not in a single round.",
        "لأن الترتيب بيقول حاجة مختلفة عن العدد: دولة بتكبر ممكن ترتيبها ينزل لو غيرها بيكبر أسرع.|Because rank says something the count cannot: a growing country can lose places if others grow faster."),
  run: function () {
    var ys = [1950, EST, 2050, Y1], rows = [], rk = {};
    ys.forEach(function (y) {
      var r = rankOf("POP", "EGY", y, "desc");
      rk[y] = r ? r.rank : null;
      rows.push(row([{ html: String(y) + " · " + flag(y) }, { html: rk[y] === null ? "—" : String(rk[y]) }, { html: fmt(disp("POP", val("POP", "EGY", y)), 1) }, { html: String(rankAt("POP", y, "desc").length) }]));
    });
    var mv = (rk[1950] !== null && rk[Y1] !== null) ? rk[Y1] - rk[1950] : null;
    return {
      html: figs([fYr2(t("الترتيب 1950", "Rank 1950"), rk[1950]), fYr2(t("الترتيب " + EST, "Rank " + EST), rk[EST]),
        fYr2(t("الترتيب 2050", "Rank 2050"), rk[2050]), fN(t("صافي التغير", "Net change"), mv, t("مركز", "places"), 0)]) +
        tbl([t("السنة", "Year"), t("ترتيب مصر", "Egypt's rank"), t("السكان (مليون)", "Population (m)"), t("عدد الدول", "Countries")], rows),
      f: "rank(y) = 1 + count of countries with POP(c, y) > POP(EGY, y)\n1950: " + rk[1950] + " · " + EST + ": " + rk[EST] + " · 2050: " + rk[2050] + " · " + Y1 + ": " + rk[Y1],
      as: T("الترتيب بين 26 دولة في المجموعة فقط، مش بين كل دول العالم. التجميعات مستبعدة من الترتيب.|The rank covers only the 26 countries in the set, not the whole world. Aggregates are excluded from the ranking."),
      cn: T("مصر في المركز " + rk[1950] + " سنة 1950 و" + rk[Y1] + " سنة " + Y1 + " بين 26 دولة، أي " + (mv > 0 ? "نزلت " + mv : mv < 0 ? "طلعت " + Math.abs(mv) : "ثابتة") + " مركز على مدى 150 سنة. الترتيب بيعكس من بيكبر أسرع، مش من أكبر.|Egypt ranks " + rk[1950] + " in 1950 and " + rk[Y1] + " in " + Y1 + " among 26 countries, " + (mv > 0 ? "losing " + mv : mv < 0 ? "gaining " + Math.abs(mv) : "holding") + " places over 150 years. The rank reflects who grows faster, not who is largest.")
    };
  }});

ana({ sec: "pos", inds: ["POP"],
  t: P("أكبر تحركات في الترتيب بين " + EST + " و2050|The biggest rank moves between " + EST + " and 2050"),
  s: P("الدول اللي ترتيبها بيتغير أكتر من غيره، لأعلى ولتحت.|The countries whose rank changes most, up and down."),
  ex: X("بيحسب فرق الترتيب لكل دولة بين السنتين، ويرتب الفروق بالقيمة المطلقة.|It computes each country's rank change between the two years and sorts the differences by absolute size.",
        "زي ما تلاحظ مين طلع ومين نزل في قائمة الانتظار، مش مين في أولها.|Like noticing who moved up and who moved down a waiting list, not who is at the top.",
        "لأن أكبر التحركات بتشاور على التحولات السكانية الجارية، مش على الأحجام الحالية.|Because the biggest moves point at the demographic shifts under way, not at current sizes."),
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var a = rankOf("POP", c, EST, "desc"), b = rankOf("POP", c, 2050, "desc");
      if (a && b) rows.push({ c: c, a: a.rank, b: b.rank, d: b.rank - a.rank });
    });
    rows.sort(function (x, y) { return Math.abs(y.d) - Math.abs(x.d); });
    var top = rows.slice(0, 6).map(function (r) {
      return row([{ html: cname(r.c) }, { html: String(r.a) }, { html: String(r.b) }, { html: (r.d > 0 ? "−" : r.d < 0 ? "+" : "") + Math.abs(r.d) }], r.c === "EGY");
    });
    var up = rows.filter(function (r) { return r.d < 0; }).length, dn = rows.filter(function (r) { return r.d > 0; }).length;
    return {
      html: figs([fN(t("دول طلعت", "Countries rising"), up, t("دولة", "countries"), 0),
        fN(t("دول نزلت", "Countries falling"), dn, t("دولة", "countries"), 0),
        [t("أكبر طلوع", "Biggest rise"), cname(rows[0].c), "", ""], fN(t("مقدار التحرك", "Move"), Math.abs(rows[0].d), t("مركز", "places"), 0)]) +
        tbl([t("الدولة", "Country"), t("ترتيب " + EST, "Rank " + EST), t("ترتيب 2050", "Rank 2050"), t("التحرك", "Move")], top),
      f: "move(c) = rank(c, 2050) − rank(c, " + EST + ")\nlargest |move| = " + Math.abs(rows[0].d) + " places (" + cname(rows[0].c) + ")",
      as: T("التحرك محسوب بين 26 دولة فقط، فدخول أو خروج أي دولة من المجموعة بيغير الأرقام. التجميعات مستبعدة.|The moves are computed among 26 countries only, so any change to the set changes the numbers. Aggregates are excluded."),
      cn: T("بين " + EST + " و2050 فيه " + up + " دولة بتحسن ترتيبها و" + dn + " بيسوء. أكبر تحرك هو " + cname(rows[0].c) + " بـ " + Math.abs(rows[0].d) + " مركز، والتحركات الكبيرة بتيجي من دول صغيرة سكاناً بتزيد بسرعة.|Between " + EST + " and 2050, " + up + " countries improve their rank and " + dn + " lose ground. The largest move is " + cname(rows[0].c) + " with " + Math.abs(rows[0].d) + " places, and the big moves come from small populations growing fast.")
    };
  }});

ana({ sec: "pos", inds: ["DENS"],
  t: P("الكثافة: مصر مقابل وسيط المجموعة|Density: Egypt against the group's median"),
  s: P("كثافة مصر لكل كيلومتر مربع في " + EST + "، ومكانها بين الـ26 دولة، ومضاعف الوسيط.|Egypt's density per square kilometre in " + EST + ", its place among the 26 countries, and the multiple of the median."),
  ex: X("بياخد كثافة مصر ويقارنها بوسيط الدول الـ26، ويحسب الترتيب.|It takes Egypt's density, compares it with the median of the 26 countries, and computes the rank.",
        "زي ما تقارن زحمة عمارة بزحمة عمارة تانية: الرقم لوحده مش كفاية، المقارنة هي اللي بتقول حاجة.|Like comparing how crowded one building is with another: the number alone says little, the comparison says something.",
        "لأن الكثافة الكلية مخبّية: مصر سكانها على شريط صغير، فالرقم الوطني بيقلل الزحمة الحقيقية.|Because total density hides the truth: Egypt's people live on a narrow strip, so the national figure understates real crowding."),
  run: function () {
    var arr = [];
    CTC.forEach(function (c) { var v = val("DENS", c, EST); if (v !== null) arr.push(v); });
    var md = median(arr), eg = val("DENS", "EGY", EST), rk = rankOf("DENS", "EGY", EST, "desc");
    return {
      html: figs([fAt("DENS", "EGY", EST, t("مصر " + EST, "Egypt " + EST)),
        fN(t("وسيط المجموعة", "Group median"), md, t("نسمة/كم²", "people/km²"), 1),
        fN(t("المضاعف", "Multiple"), eg / md, t("مرة", "times"), 1),
        fN(t("ترتيب مصر", "Egypt's rank"), rk ? rk.rank : null, t("مركز", "place"), 0, t("من " + arr.length + " دولة", "of " + arr.length + " countries"))]),
      f: "multiple = DENS(EGY, " + EST + ") ÷ median(DENS, " + EST + ")\n= " + fmt(eg, 1) + " ÷ " + fmt(md, 1) + " = " + fmt(eg / md, 2),
      as: T("الكثافة محسوبة على المساحة الكلية، والمساحة المأهولة في مصر أقل من 10% من المساحة. الرقم الرسمي إذن حد أدنى للزحمة الحقيقية.|Density uses total area, and Egypt's inhabited area is under 10% of the total. The official figure is therefore a floor for real crowding."),
      cn: T("كثافة مصر " + fmt(eg, 1) + " نسمة لكل كم² سنة " + EST + "، أي " + fmt(eg / md, 1) + " ضعف وسيط المجموعة، وفي المركز " + (rk ? rk.rank : "—") + " من " + arr.length + ". والمضاعف الحقيقي أعلى من كده بكتير لأن الناس على شريط صغير.|Egypt's density is " + fmt(eg, 1) + " people per km² in " + EST + ", " + fmt(eg / md, 1) + " times the group median, ranking " + (rk ? rk.rank : "—") + " of " + arr.length + ". The real multiple is far higher because the population sits on a narrow strip.")
    };
  }});

ana({ sec: "pos", inds: ["SEXR"],
  t: P("نسبة النوع: مصر مقابل دول الخليج|The sex ratio: Egypt against the Gulf states"),
  s: P("عدد الذكور لكل 100 أنثى في مصر وثلاث دول خليجية في " + EST + " و" + Y1 + ".|Males per 100 females in Egypt and three Gulf states in " + EST + " and " + Y1 + "."),
  ex: X("بيقرا نسبة النوع المنشورة لكل دولة في السنتين، ويقارنها بمصر.|It reads each country's published sex ratio in both years and compares it with Egypt's.",
        "زي ما تلاحظ إن عمارة فيها عمالة وافدة نسبة الرجال فيها أعلى بكتير من عمارة سكنية عادية.|Like noticing a building housing migrant labour has far more men than an ordinary residential block.",
        "لأن نسبة النوع بتكشف الهجرة، مش الصحة: الخلل بيجي من العمالة الوافدة الشابة من الذكور.|Because the sex ratio reveals migration, not health: the imbalance comes from young male migrant labour."),
  run: function () {
    var list = ["EGY", "SAU", "ARE", "QAT"], rows = [];
    list.forEach(function (c) {
      rows.push(row([{ html: cname(c) }, { html: fmt(val("SEXR", c, EST), 1) }, { html: fmt(val("SEXR", c, Y1), 1) },
        { html: sgn(val("SEXR", c, Y1) - val("SEXR", c, EST), 1) }], c === "EGY"));
    });
    return {
      html: figs([fAt("SEXR", "EGY", EST, t("مصر " + EST, "Egypt " + EST)), fAt("SEXR", "SAU", EST, t("السعودية " + EST, "Saudi " + EST)),
        fAt("SEXR", "QAT", EST, t("قطر " + EST, "Qatar " + EST)), fAt("SEXR", "EGY", Y1, t("مصر " + Y1, "Egypt " + Y1))]) +
        tbl([t("الدولة", "Country"), t("نسبة النوع " + EST, "Ratio " + EST), t("في " + Y1, "In " + Y1), t("التغير", "Change")], rows),
      f: "sex ratio = males ÷ females × 100\nEgypt: " + fmt(val("SEXR", "EGY", EST), 1) + " in " + EST + ", " + fmt(val("SEXR", "EGY", Y1), 1) + " in " + Y1 +
        "\nQatar: " + fmt(val("SEXR", "QAT", EST), 1) + " in " + EST,
      as: T("نسبة النوع المنشورة هي إجمالي الذكور على إجمالي الإناث في كل الأعمار، فبتتأثر بالهجرة وبالفروق في الوفاة. الرقم مش مقياس للصحة.|The published ratio is total males over total females across all ages, so migration and mortality differences both shape it. It is not a health measure."),
      cn: T("نسبة النوع في مصر " + fmt(val("SEXR", "EGY", EST), 1) + " ذكر لكل 100 أنثى سنة " + EST + "، أي متوازنة تقريباً. قطر " + fmt(val("SEXR", "QAT", EST), 1) + " والسعودية " + fmt(val("SEXR", "SAU", EST), 1) + "، والفرق ده أثر عمالة وافدة مش أثر ديموغرافي طبيعي.|Egypt's sex ratio is " + fmt(val("SEXR", "EGY", EST), 1) + " males per 100 females in " + EST + ", close to balance. Qatar stands at " + fmt(val("SEXR", "QAT", EST), 1) + " and Saudi Arabia at " + fmt(val("SEXR", "SAU", EST), 1) + ", and that gap is the imprint of migrant labour, not of natural demography.")
    };
  }});

ana({ sec: "pos", inds: ["LEX"],
  t: P("الفجوة في العمر المتوقع بين مصر والعالم|The life-expectancy gap between Egypt and the world"),
  s: P("الفرق في العمر المتوقع بين مصر وتجميع العالم في 1950 و" + EST + " و" + Y1 + ".|The difference in life expectancy between Egypt and the world aggregate in 1950, " + EST + " and " + Y1 + "."),
  ex: X("بيحسب الفرق بين عمر مصر المتوقع وعمر العالم المتوقع في كل سنة مرجعية.|It computes the gap between Egypt's life expectancy and the world's in each reference year.",
        "زي ما تقارن درجاتك بمتوسط الفصل: الفرق بيقول مكانك، والمتوسط لوحده مش كفاية.|Like comparing your marks with the class average: the gap shows where you stand, the average alone does not.",
        "لأن الفجوة بتقول إذا كان البلد بيلحق بالعالم ولا بيبعد عنه، حتى لو الرقم نفسه بيتحسن.|Because the gap shows whether the country is catching up or falling behind, even when its own figure is improving."),
  run: function () {
    var ys = [1950, EST, Y1], rows = [], gap = {};
    ys.forEach(function (y) {
      var e = val("LEX", "EGY", y), w = val("LEX", "WLD", y);
      gap[y] = (isNum(e) && isNum(w)) ? e - w : null;
      rows.push(row([{ html: String(y) + " · " + flag(y) }, { html: fmt(e, 2) }, { html: fmt(w, 2) }, { html: sgn(gap[y], 2) }]));
    });
    return {
      html: figs([fAt("LEX", "EGY", EST, t("مصر " + EST, "Egypt " + EST)), fAt("LEX", "WLD", EST, t("العالم " + EST, "World " + EST)),
        fN(t("الفجوة " + EST, "Gap " + EST), gap[EST], t("سنة", "years"), 2), fN(t("الفجوة 1950", "Gap 1950"), gap[1950], t("سنة", "years"), 2)]) +
        tbl([t("السنة", "Year"), t("مصر", "Egypt"), t("العالم", "World"), t("الفجوة", "Gap")], rows),
      f: "gap(y) = LEX(EGY, y) − LEX(WLD, y)\n1950: " + fmt(gap[1950], 2) + " years\n" + EST + ": " + fmt(gap[EST], 2) + " years\n" + Y1 + ": " + fmt(gap[Y1], 2) + " years",
      as: T("عمر العالم المتوقع هو متوسط مرجّح بعدد سكان كل دولة، فبيتأثر بالصين والهند أكتر من أي دولة صغيرة.|The world figure is a population-weighted average, so it is driven by China and India more than by any small country."),
      cn: T("مصر كانت متأخرة عن العالم بـ " + fmt(Math.abs(gap[1950]), 1) + " سنة سنة 1950، وبقت متأخرة بـ " + fmt(Math.abs(gap[EST]), 1) + " سنة في " + EST + "، والتوقع إن الفجوة تبقى " + fmt(Math.abs(gap[Y1]), 1) + " سنة في " + Y1 + ". " + (Math.abs(gap[EST]) < Math.abs(gap[1950]) ? "الفجوة بتضيق، يعني مصر بتلحق بالعالم." : "الفجوة ما بتضيقش بنفس السرعة، يعني اللحاق بطيء."),
        "Egypt was " + fmt(Math.abs(gap[1950]), 1) + " years behind the world in 1950, " + fmt(Math.abs(gap[EST]), 1) + " years behind in " + EST + ", and the projection puts the gap at " + fmt(Math.abs(gap[Y1]), 1) + " years in " + Y1 + ". " + (Math.abs(gap[EST]) < Math.abs(gap[1950]) ? "The gap is narrowing, so Egypt is catching up." : "The gap is not narrowing at the same pace, so the catch-up is slow."))
    };
  }});
