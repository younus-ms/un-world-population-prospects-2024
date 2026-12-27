/* ============================================================================
   Part 4j — section 10: ageing in absolute numbers (81–87)
   ========================================================================== */
sec("aging", "الشيخوخة بالأرقام", "Ageing in absolute numbers");

ana({ sec: "aging", inds: ["A65P"],
  t: P("كبار السن: الطريق لـ " + Y1 + "، وكل عتبة وسنتها|The elderly: the path to " + Y1 + ", and every threshold with its year"),
  s: P("عدد السكان 65+ في " + EST + " و2050 و" + Y1 + "، ومضاعفاته، وأول سنة بيوصل فيها 10 و20 و40 مليون.|The 65+ count in " + EST + ", 2050 and " + Y1 + ", its multiples, and the first year it reaches 10, 20 and 40 million."),
  ex: X("بياخد عدد كبار السن المنشور في كل سنة، ويحسب مضاعفاته، ويدور على أول سنة بيوصل فيها كل عتبة.|It takes the published elderly count for each year, computes its multiples, and finds the first year it reaches each threshold.",
        "زي ما تتابع عدد أفراد عيلة بتكبر: مش النسبة المئوية، لكن عدد الأشخاص اللي محتاجين رعاية فعلاً.|Like tracking how many people in a household need care: not the percentage, the actual number of people.",
        "لأن عدد كبار السن هو اللي بيحدد كام سرير وممرض ومعاش مطلوب، والنسبة لوحدها مش كفاية.|Because the count of elderly people decides how many beds, nurses and pensions are needed; the percentage alone is not enough."),
  run: function () {
    var a = val("A65P", "EGY", EST), b = val("A65P", "EGY", 2050), c = val("A65P", "EGY", Y1);
    var marks = [10000, 20000, 40000], rows = [];
    marks.forEach(function (m) {
      var hit = crossYear("A65P", "EGY", m, EST);
      rows.push(row([{ html: m / 1000 + t(" مليون", " million") }, hit ? { html: String(hit.y) } : gapCell(), hit ? { html: fmt(disp("A65P", hit.v), 1) } : gapCell()]));
    });
    return {
      html: figs([fAt("A65P", "EGY", EST, t("في " + EST, "In " + EST)), fAt("A65P", "EGY", 2050, t("في 2050", "In 2050")),
        fAt("A65P", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fN(t("المضاعف في " + Y1, "Multiple in " + Y1), c / a, t("مرة", "times"), 1)]) +
        tbl([t("العتبة", "Threshold"), t("أول سنة", "First year"), t("العدد", "Count")], rows),
      f: "count(" + Y1 + ") ÷ count(" + EST + ") = " + fmt(disp("A65P", c), 1) + " ÷ " + fmt(disp("A65P", a), 1) + " = " + fmt(c / a, 2) +
        "\ncount(2050) ÷ count(" + EST + ") = " + fmt(disp("A65P", b), 1) + " ÷ " + fmt(disp("A65P", a), 1) + " = " + fmt(b / a, 2),
      as: T("الأعداد منشورة ومقاسة لـ " + EST + " ومتوقعة بعدها. المضاعف حساب على عددين منشورين، ومش معدل نمو سنوي.|The counts are measured to " + EST + " and projected after that. The multiple is arithmetic on two published values, not an annual growth rate."),
      cn: T("كبار السن في مصر " + fmt(disp("A65P", a), 1) + " مليون سنة " + EST + "، و" + fmt(disp("A65P", b), 1) + " مليون سنة 2050، و" + fmt(disp("A65P", c), 1) + " مليون سنة " + Y1 + "، أي " + fmt(c / a, 1) + " ضعف. عتبة 10 مليون بتتعدى سنة " + (crossYear("A65P", "EGY", 10000, EST) || {}).y + "، فالزيادة مش نظرية ولا بعيدة.|Egypt's elderly are " + fmt(disp("A65P", a), 1) + " million in " + EST + ", " + fmt(disp("A65P", b), 1) + " million in 2050 and " + fmt(disp("A65P", c), 1) + " million in " + Y1 + ", a multiple of " + fmt(c / a, 1) + ". The 10 million mark is passed in " + (crossYear("A65P", "EGY", 10000, EST) || {}).y + ", so the increase is neither theoretical nor distant.")
    };
  }});

ana({ sec: "aging", inds: ["A80P", "A65P"],
  t: P("الجيل الرابع: 80+ بيكبر أسرع من 65+|The fourth age: 80+ is growing faster than 65+"),
  s: P("مضاعف نمو 80+ مقابل 65+ حتى " + Y1 + "، ونصيب 80+ من كبار السن في كل سنة مرجعية.|The growth multiple of 80+ against 65+, and the 80+ share of the elderly in each reference year."),
  ex: X("بيحسب مضاعف كل فئة من " + EST + " لـ " + Y1 + "، ونصيب الفئة الأكبر سناً من إجمالي كبار السن.|It computes each group's multiple from " + EST + " to " + Y1 + ", and the oldest group's share of all elderly.",
        "زي ما تلاحظ إن أكبر الأبناء سناً هو أسرعهم زيادة في الوزن: الفئة الأصغر عدداً هي الأسرع نمواً.|Like noticing that the eldest child gains weight fastest: the smallest group is the fastest growing.",
        "لأن احتياجات الثمانيني مختلفة تماماً عن الستيني: رعاية منزلية وتمريض، مش معاش بس.|Because an 80-year-old's needs differ completely from a 60-year-old's: home care and nursing, not just a pension."),
  run: function () {
    var a = val("A65P", "EGY", EST), b = val("A65P", "EGY", Y1), x = val("A80P", "EGY", EST), z = val("A80P", "EGY", Y1);
    var s23 = x / a * 100, s50 = val("A80P", "EGY", 2050) / val("A65P", "EGY", 2050) * 100, s100 = z / b * 100;
    return {
      html: figs([fAt("A80P", "EGY", EST, t("80+ في " + EST, "80+ in " + EST)), fAt("A80P", "EGY", Y1, t("80+ في " + Y1, "80+ in " + Y1)),
        fN(t("مضاعف 80+", "80+ multiple"), z / x, t("مرة", "times"), 1), fN(t("مضاعف 65+", "65+ multiple"), b / a, t("مرة", "times"), 1)]),
      f: "80+ multiple = " + fmt(disp("A80P", z), 1) + " ÷ " + fmt(disp("A80P", x), 1) + " = " + fmt(z / x, 1) +
        "\n65+ multiple = " + fmt(disp("A65P", b), 1) + " ÷ " + fmt(disp("A65P", a), 1) + " = " + fmt(b / a, 1) +
        "\n80+ share of 65+ = " + fmt(s23, 1) + "% (" + EST + ") → " + fmt(s100, 1) + "% (" + Y1 + ")",
      as: T("الفئتان من نفس اللقطة ونفس السيناريو، والمقارنة بينهم سليمة. الرقم بيتوقف على افتراض تحسن الوفاة في الأعمار الكبيرة، وهو افتراض قوي في التوقع.|Both groups come from the same snapshot and variant, so the comparison is sound. The figure rests on the assumed mortality improvement at older ages, which is a strong projection assumption."),
      cn: T("الـ80+ هيزيدوا " + fmt(z / x, 1) + " ضعف بين " + EST + " و" + Y1 + "، مقابل " + fmt(b / a, 1) + " ضعف للـ65+ ككل. ونصيبهم من كبار السن بيطلع من " + fmt(s23, 1) + "% لـ " + fmt(s100, 1) + "%، يعني الشيخوخة نفسها بتشيخ.|The 80+ group grows " + fmt(z / x, 1) + " times between " + EST + " and " + Y1 + ", against " + fmt(b / a, 1) + " for the 65+ as a whole. Their share of the elderly rises from " + fmt(s23, 1) + "% to " + fmt(s100, 1) + "%, meaning old age itself is ageing.")
    };
  }});

ana({ sec: "aging", inds: ["A1564"],
  t: P("سكان سن العمل: أكبر عقد زيادة وآخر عقد|The working-age population: the biggest decade and the last decade"),
  s: P("الزيادة المطلقة في سكان 15–64 في كل عقد، وأكبرها، وآخر عقد في التوقع.|The absolute gain in the 15–64 population in every decade, the largest one, and the final projected decade."),
  ex: X("بيحسب الفرق في عدد سكان سن العمل بين أول وآخر كل عقد.|It computes the difference in the working-age population between the start and end of each decade.",
        "زي ما تتابع عدد الشغالين في مصنع: مش نسبتهم، لكن كم واحد جديد دخل كل عشر سنين.|Like tracking the number of workers in a factory: not their share, but how many joined each decade.",
        "لأن سكان سن العمل هو المقام في كل حساب نصيب الفرد، والتوظيف، والإسكان.|Because the working-age population is the denominator in every per-person calculation: income, jobs, housing."),
  run: function () {
    var rows = [], best = null, last = null, y;
    for (y = Y0; y < Y1; y += 10) {
      var a = val("A1564", "EGY", y), b = val("A1564", "EGY", Math.min(y + 10, Y1));
      if (!isNum(a) || !isNum(b)) continue;
      var d = b - a;
      rows.push(row([{ html: y + "–" + Math.min(y + 10, Y1) }, { html: fmt(disp("A1564", a), 1) }, { html: fmt(disp("A1564", b), 1) }, { html: sgn(disp("A1564", d), 1) }]));
      if (!best || d > best.d) best = { y: y, d: d };
      last = { y: y, d: d };
    }
    return {
      html: figs([best ? fN(t("أكبر عقد (" + best.y + ")", "Largest decade (" + best.y + ")"), disp("A1564", best.d), t("مليون نسمة", "million people")) : ["—", "—", "", ""],
        last ? fN(t("آخر عقد (" + last.y + ")", "Last decade (" + last.y + ")"), disp("A1564", last.d), t("مليون نسمة", "million people")) : ["—", "—", "", ""],
        fAt("A1564", "EGY", 2050, t("في 2050", "In 2050")), fAt("A1564", "EGY", Y1, t("في " + Y1, "In " + Y1))]) +
        tbl([t("العقد", "Decade"), t("أوله", "Start"), t("آخره", "End"), t("التغير", "Change")], rows),
      f: "change(decade) = A1564(end) − A1564(start)\nlargest = " + (best ? fmt(disp("A1564", best.d), 1) + " million in " + best.y : "—") +
        "\nlast decade = " + (last ? fmt(disp("A1564", last.d), 1) + " million" : "—"),
      as: T("سكان سن العمل مجموع الفئات الخمسية من المصدر، منشور ومقيس لحد " + EST + " ومتوقع بعده. الفئة بتفترض إن كلهم شغالين، وده مش صحيح في مصر.|The working-age population is the sum of five-year groups from the source, measured to " + EST + " and projected after. The group assumes all of them work, which is not true in Egypt."),
      cn: T("أكبر زيادة في سكان سن العمل كانت " + (best ? fmt(disp("A1564", best.d), 1) : "—") + " مليون في عقد " + (best ? best.y : "—") + "، وآخر عقد بيضيف " + (last ? fmt(disp("A1564", last.d), 1) : "—") + " مليون. سكان سن العمل بيكملوا زيادة لحد " + Y1 + "، بس بمعدل أبطأ بكتير.|The largest gain in the working-age population was " + (best ? fmt(disp("A1564", best.d), 1) : "—") + " million in the " + (best ? best.y : "—") + "s, while the last decade adds " + (last ? fmt(disp("A1564", last.d), 1) : "—") + " million. The working-age population keeps growing to " + Y1 + ", but far more slowly.")
    };
  }});

ana({ sec: "aging", inds: ["MEDAGE"],
  t: P("العمر الوسيط: كام سنة عشان يزيد 5 سنين؟|Median age: how long does it take to add five years?"),
  s: P("الزمن اللي محتاجه العمر الوسيط ليزيد 5 سنين من " + EST + "، مقابل الزمن اللي خده في الماضي.|The time the median age needs to rise five years from " + EST + ", against the time it took in the past."),
  ex: X("بيدور على أول سنة يوصل فيها العمر الوسيط قيمة " + EST + " زائد 5، ويقارن المدة بمدة الماضي.|It finds the first year the median age reaches its " + EST + " value plus five, and compares the duration with the past one.",
        "زي ما تلاحظ إن ابنك بقى بيطول أسرع في سنة واحدة أكتر من سنين قبلها: المعدل بيتغير مش القيمة.|Like noticing your child grew faster in one year than in several before: the rate changed, not the value.",
        "لأن سرعة الشيخوخة هي اللي بتحدد الوقت المتاح لتعديل المعاشات والصحة، مش مستوى الشيخوخة.|Because the speed of ageing decides how much time is left to adjust pensions and health care, not the level of ageing."),
  run: function () {
    var m23 = val("MEDAGE", "EGY", EST), m50 = val("MEDAGE", "EGY", 1950);
    var hit = crossYear("MEDAGE", "EGY", m23 + 5, EST);
    var past = chg("MEDAGE", "EGY", 1950, EST);
    return {
      html: figs([fAt("MEDAGE", "EGY", EST, t("في " + EST, "In " + EST)),
        hit ? fAt("MEDAGE", "EGY", hit.y, t("عند +5 سنين", "At +5 years")) : ["—", "—", "", ""],
        hit ? fYr2(t("الزمن", "Time taken"), hit.y - EST) : ["—", "—", "", ""],
        fN(t("الزمن في الماضي", "Time in the past"), past.n, t("سنة", "years"), 0)]),
      f: "target = MEDAGE(" + EST + ") + 5 = " + fmt(m23, 2) + " + 5 = " + fmt(m23 + 5, 2) + " years\nfirst year ≥ target = " + (hit ? hit.y : "—") +
        "\ntime taken = " + (hit ? hit.y - EST : "—") + " years\npast: " + fmt(m50, 2) + " → " + fmt(m23, 2) + " in " + past.n + " years",
      as: T("العمر الوسيط مؤشر واحد بيوصف نص السكان، ومش بيقول حاجة عن التوزيع. القيمة المتوقعة بتفترض استمرار نزول الخصوبة وارتفاع العمر المتوقع.|The median age describes the middle of the distribution and says nothing about its shape. The projection assumes continued fertility decline and rising life expectancy."),
      cn: hit ? T("العمر الوسيط بيزيد 5 سنين في " + (hit.y - EST) + " سنة بس من " + EST + "، بعد ما خد " + past.n + " سنة عشان يزيد " + fmt(past.d, 1) + " سنة في الماضي. يعني الشيخوخة جاية أسرع من كل اللي فات.|The median age adds five years in only " + (hit.y - EST) + " years from " + EST + ", after taking " + past.n + " years to add " + fmt(past.d, 1) + " years in the past. Ageing is arriving faster than anything before it.") : T("العمر الوسيط لا يوصل +5 داخل المدى.", "The median age does not reach +5 inside the range.")
    };
  }});

ana({ sec: "aging", inds: ["MEDAGE"],
  t: P("أسرع الدول شيخوخة بين " + EST + " و2050|The fastest-ageing countries between " + EST + " and 2050"),
  s: P("ترتيب الـ26 دولة بحسب الزيادة في العمر الوسيط، وخمسة الأوائل، ومكان مصر.|The 26 countries ranked by the rise in median age, the top five, and Egypt's place."),
  ex: X("بيحسب فرق العمر الوسيط لكل دولة بين السنتين، ويرتب الدول تنازلياً.|It computes each country's median-age change between the two years and ranks the countries from largest to smallest.",
        "زي ما ترتب فصل بحسب كام سنين كبر كل طالب في سنة: الترتيب بيقول مين بيتقدم أسرع، مش مين أكبر.|Like ranking a class by how much each student grew in a year: the ranking shows who is growing fastest, not who is tallest.",
        "لأن الدول اللي بتشيب أسرع هي اللي عندها أقل وقت لتجهيز أنظمة المعاشات والصحة.|Because the countries ageing fastest have the least time to prepare pension and health systems."),
  run: function () {
    var rows = [];
    CTC.forEach(function (c) {
      var a = val("MEDAGE", c, EST), b = val("MEDAGE", c, 2050);
      if (isNum(a) && isNum(b)) rows.push({ c: c, a: a, b: b, d: b - a });
    });
    rows.sort(function (x, y) { return y.d - x.d; });
    var eg = null;
    rows.forEach(function (r, i) { if (r.c === "EGY") eg = { rank: i + 1, d: r.d }; });
    var top = rows.slice(0, 5).map(function (r) {
      return row([{ html: cname(r.c) }, { html: fmt(r.a, 1) }, { html: fmt(r.b, 1) }, { html: sgn(r.d, 1) }], r.c === "EGY");
    });
    return {
      html: figs([eg ? fN(t("زيادة مصر", "Egypt's rise"), eg.d, t("سنة", "years"), 1) : ["—", "—", "", ""],
        eg ? fN(t("ترتيب مصر", "Egypt's rank"), eg.rank, t("مركز", "place"), 0, t("من " + rows.length + " دولة", "of " + rows.length + " countries")) : ["—", "—", "", ""],
        fN(t("أعلى زيادة", "Largest rise"), rows[0].d, t("سنة", "years"), 1),
        [t("أعلاها", "Top"), cname(rows[0].c), "", ""]]) +
        tbl([t("الدولة", "Country"), t("العمر الوسيط " + EST, "Median " + EST), t("في 2050", "In 2050"), t("الزيادة", "Rise")], top),
      f: "rise(c) = MEDAGE(c, 2050) − MEDAGE(c, " + EST + ")\nEgypt: " + (eg ? fmt(eg.d, 2) : "—") + " years, rank " + (eg ? eg.rank : "—") + " of " + rows.length +
        "\ntop: " + cname(rows[0].c) + " " + fmt(rows[0].d, 2) + " years",
      as: T("الترتيب بين 26 دولة فقط، مش بين كل دول العالم، والتجميعات مستبعدة. الفرق بين سنتين منشورتين، مفيش أي تعديل.|The ranking covers only the 26 countries in the set, not the whole world, and excludes the aggregates. The change is between two published years with no adjustment."),
      cn: T("مصر في المرتبة " + (eg ? eg.rank : "—") + " من " + rows.length + " في سرعة الشيخوخة، بزيادة " + (eg ? fmt(eg.d, 1) : "—") + " سنة في العمر الوسيط. أسرع دولة هي " + cname(rows[0].c) + " بـ " + fmt(rows[0].d, 1) + " سنة. مصر مش أسرعهم، لكنها في النص الأول.|Egypt ranks " + (eg ? eg.rank : "—") + " of " + rows.length + " in ageing speed, adding " + (eg ? fmt(eg.d, 1) : "—") + " years to its median age. The fastest is " + cname(rows[0].c) + " with " + fmt(rows[0].d, 1) + " years. Egypt is not the fastest, but sits in the first half.")
    };
  }});

ana({ sec: "aging", inds: ["A65P", "A014"],
  t: P("متى يتجاوز كبار السن عدد الأطفال؟|When do the elderly outnumber the children?"),
  s: P("السنة اللي بيتساوى فيها عدد 65+ مع عدد 0–14، أو أقرب نقطة للتقاطع داخل المدى.|The year the 65+ count equals the 0–14 count, or the closest approach inside the range."),
  ex: X("بيقارن عدد كبار السن بعدد الأطفال كل سنة، ويدور على أول سنة يقل فيها الفرق.|It compares the elderly count with the children count each year and finds the first year the gap shrinks to zero.",
        "زي ما تلاحظ إن عدد المسنين في العيلة بقى قد عدد الصغار: التركيبة اتقلبت.|Like noticing that the number of elderly in the family has reached the number of children: the structure has flipped.",
        "لأن اللحظة دي بتغير أولويات الإنفاق العام: مدارس أقل ورعاية أكثر.|Because that moment changes public spending priorities: fewer schools, more care."),
  run: function () {
    var best = null, hit = null, y;
    for (y = PRJ; y <= Y1; y++) {
      var a = val("A014", "EGY", y), b = val("A65P", "EGY", y);
      if (!isNum(a) || !isNum(b)) continue;
      var g = a - b;
      if (!best || g < best.g) best = { y: y, g: g };
      if (g <= 0 && !hit) { hit = { y: y, g: g }; break; }
    }
    var a23 = val("A014", "EGY", EST), b23 = val("A65P", "EGY", EST);
    return {
      html: figs([fAt("A014", "EGY", EST, t("أطفال " + EST, "Children " + EST)), fAt("A65P", "EGY", EST, t("كبار " + EST, "Elderly " + EST)),
        fN(t("نسبة الأطفال لكبار السن", "Children per elderly"), a23 / b23, t("طفل/مسن", "children/elderly"), 2),
        hit ? fYr2(t("سنة التقاطع", "Crossover year"), hit.y) : fYr2(t("أقرب سنة", "Closest year"), best ? best.y : null)]),
      f: "gap(y) = A014(y) − A65P(y)\n" + EST + ": " + fmt(disp("A014", a23), 1) + " − " + fmt(disp("A65P", b23), 1) + " = " + fmt(disp("A014", a23 - b23), 1) + " million" +
        "\ncrossover = " + (hit ? hit.y : "not reached; closest " + (best ? best.y + " (" + fmt(disp("A014", best.g), 1) + " million)" : "—")),
      as: T("المقارنة بين فئتين عمريتين منشورتين في نفس السنة. التقاطع مش معناه إن كل فئة انتهت، لكن إن الأوزان اتعادلت.|The comparison is between two published age groups in the same year. The crossover does not end either group; it equalises their weights."),
      cn: hit ? T("عدد كبار السن بيعبر عدد الأطفال سنة " + hit.y + ". قبل كده كان فيه " + fmt(a23 / b23, 1) + " طفل لكل مسن سنة " + EST + ".|The elderly outnumber children in " + hit.y + ". Before that there were " + fmt(a23 / b23, 1) + " children per elderly person in " + EST + ".") : T("داخل المدى لحد " + Y1 + " عدد الأطفال ما نزلش تحت عدد كبار السن. أقرب نقطة كانت سنة " + (best ? best.y : "—") + " بفرق " + (best ? fmt(disp("A014", best.g), 1) : "—") + " مليون، والتقاطع بعد المدى.|Inside the horizon to " + Y1 + " children never fall below the elderly. The closest approach is " + (best ? best.y : "—") + " with a gap of " + (best ? fmt(disp("A014", best.g), 1) : "—") + " million, and the crossover lies beyond the range.")
    };
  }});

ana({ sec: "aging", inds: ["A014"],
  t: P("عدد الأطفال: القمة وسنة النزول|The number of children: its peak and the year it starts falling"),
  s: P("أعلى عدد للأطفال 0–14 في التوقع، وسنته، والفرق لحد " + Y1 + ".|The highest projected number of children aged 0–14, its year, and the fall to " + Y1 + "."),
  ex: X("بيدور على أعلى قيمة في سلسلة الأطفال، ويقارنها بآخر قيمة في المدى.|It finds the highest value in the children series and compares it with the last value in the range.",
        "زي ما تلاحظ إن عدد أطفال الحضانة ثبت رغم إن عدد السكان بيكبر: العدد مش بيتبع الإجمالي.|Like noticing the nursery's headcount levelled off even as the town grew: the count does not follow the total.",
        "لأن عدد الأطفال هو اللي بيحدد عدد المدارس، ومش بيتبع عدد السكان الكلي.|Because the number of children decides how many schools are needed, and it does not follow total population."),
  run: function () {
    var p = peakOf("A014", "EGY", PRJ, Y1), e = val("A014", "EGY", Y1), a = val("A014", "EGY", EST);
    return {
      html: figs([fAt("A014", "EGY", EST, t("في " + EST, "In " + EST)), p ? fAt("A014", "EGY", p.y, t("القمة " + p.y, "Peak " + p.y)) : ["—", "—", "", ""],
        fN(t("الفرق حتى " + Y1, "Fall to " + Y1), disp("A014", e - p.v), t("مليون نسمة", "million people")),
        fN(t("النسبة من القمة", "Share of peak"), e / p.v * 100, "%")]),
      f: "peak = max A014(y) for " + PRJ + " ≤ y ≤ " + Y1 + "\n= " + fmt(disp("A014", p.v), 1) + " million in " + p.y +
        "\nA014(" + Y1 + ") = " + fmt(disp("A014", e), 1) + " million, i.e. " + fmt(e / p.v * 100, 1) + "% of the peak",
      as: T("سلسلة الأطفال محسوبة من مجموع الفئات الخمسية في المصدر، ومتوقعة بعد " + EST + ". لو الخصوبة نزلت أسرع، القمة بتيجي أسرع.|The children series is the sum of five-year groups from the source, projected after " + EST + ". If fertility falls faster, the peak arrives sooner."),
      cn: T("عدد الأطفال بيوصل قمته " + fmt(disp("A014", p.v), 1) + " مليون سنة " + p.y + "، وبعدها بينزل " + fmt(disp("A014", p.v - e), 1) + " مليون لحد " + Y1 + "، أي " + fmt(e / p.v * 100, 1) + "% من القمة. سكان مصر بيكبروا وعدد الأطفال بينزل في نفس الوقت.|The number of children peaks at " + fmt(disp("A014", p.v), 1) + " million in " + p.y + " and then falls " + fmt(disp("A014", p.v - e), 1) + " million by " + Y1 + ", or " + fmt(e / p.v * 100, 1) + "% of the peak. Egypt's population grows while its children decline at the same time.")
    };
  }});
