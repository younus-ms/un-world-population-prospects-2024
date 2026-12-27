/* ============================================================================
   Part 4f — section 5: age structure (37–47)
   ========================================================================== */
sec("age", "التركيبة العمرية", "Age structure");

function sh(code, num, den, c, y) {
  var a = val(num, c, y), b = val(den, c, y);
  return (a === null || b === null || !b) ? null : a / b * 100;
}
ana({ sec: "age", inds: ["A014", "POP"],
  t: P("نسبة الأطفال تحت 15 سنة|The share of children under 15"),
  s: P("نسبة السكان 0–14 من الإجمالي في 1950 و" + EST + " و2050 و" + Y1 + ".|The share of the population aged 0–14 in 1950, " + EST + ", 2050 and " + Y1 + "."),
  ex: X("بيقسم عدد الأطفال على إجمالي السكان ويطلع النسبة في أربع سنوات.|It divides the number of children by the total population and reports the share in four years.",
        "زي ما تقول: من كل مية واحد في البلد، كام طفل تحت 15.|Like saying: out of every hundred people, how many are children under 15.",
        "لأن النسبة دي هي اللي بتحدد احتياج المدارس واللقاحات، وبينزل معناها ببطء شديد.|Because this share sets the need for schools and vaccination, and it changes only slowly."),
  run: function () {
    var ys = [1950, EST, 2050, Y1], out = [];
    ys.forEach(function (y) { out.push([t("سنة " + y, "Year " + y), sh("A014", "A014", "POP", "EGY", y), prov("A014÷POP", y, cname("EGY"))]); });
    return {
      html: figs(out.map(function (o) { return [o[0], o[1] === null ? "—" : fmt(o[1], 1), "%", o[2]]; })),
      f: "share(y) = A014(y) ÷ POP(y) × 100\n1950: " + fmt(out[0][1], 1) + "%  →  " + Y1 + ": " + fmt(out[3][1], 1) + "%",
      as: T("عدد الأطفال مجموع الفئات 0-4 و5-9 و10-14 من ملف الأعمار؛ الإجمالي هو السكان في 1 يوليو. السنتان 2050 و" + Y1 + " توقعات.|The child count is the sum of the 0-4, 5-9 and 10-14 groups from the age file; the total is 1 July population. The 2050 and " + Y1 + " values are projections."),
      cn: T("نسبة الأطفال نزلت من " + fmt(out[0][1], 1) + "% سنة 1950 لـ " + fmt(out[1][1], 1) + "% سنة " + EST + "، وبتوصل " + fmt(out[3][1], 1) + "% سنة " + Y1 + ". النزول بطيء لأن عدد الأطفال نفسه لسه بيكبر في الفترة الأولى.|The child share fell from " + fmt(out[0][1], 1) + "% in 1950 to " + fmt(out[1][1], 1) + "% in " + EST + " and reaches " + fmt(out[3][1], 1) + "% in " + Y1 + ". The decline is slow because the number of children itself keeps rising for a while.")
    };
  }});

ana({ sec: "age", inds: ["A65P", "POP"],
  t: P("نسبة كبار السن: امتى بتتضاعف؟|The share of older people: when does it double?"),
  s: P("نسبة 65+ في 1950 و" + EST + " و2050 و" + Y1 + "، وأول سنة توصل فيها ضعف نسبة " + EST + ".|The 65+ share in 1950, " + EST + ", 2050 and " + Y1 + ", and the first year it reaches twice the " + EST + " share."),
  ex: X("بيحسب نسبة 65+ كل سنة، ويشوف أول سنة توصل فيها ضعف نسبة " + EST + ".|It computes the 65+ share every year and finds the first year it reaches twice the " + EST + " share.",
        "زي ما تسأل: امتى هيبقى في البلد ضعف عدد الشيوخ اللي فيه دلوقتي، بنفس النسبة؟|Like asking: when will the country hold twice today's share of elderly?",
        "لأن مضاعفة نسبة الشيوخ بتغيّر كلفة الصحة والمعاشات بشكل غير خطي.|Because doubling the elderly share changes health and pension costs in a non-linear way."),
  run: function () {
    var s0 = sh("A65P", "A65P", "POP", "EGY", 1950), s23 = sh("A65P", "A65P", "POP", "EGY", EST);
    var s50 = sh("A65P", "A65P", "POP", "EGY", 2050), s100 = sh("A65P", "A65P", "POP", "EGY", Y1);
    var target = s23 * 2, hit = null;
    for (var y = EST; y <= Y1; y++) { var v = sh("A65P", "A65P", "POP", "EGY", y); if (v !== null && v >= target) { hit = { y: y, v: v }; break; } }
    return {
      html: figs([[t("1950", "1950"), fmt(s0, 1), "%", prov("A65P÷POP", 1950, cname("EGY"))],
        [t(EST + "", EST + ""), fmt(s23, 1), "%", prov("A65P÷POP", EST, cname("EGY"))],
        [t("2050", "2050"), fmt(s50, 1), "%", prov("A65P÷POP", 2050, cname("EGY"))],
        [t(Y1 + "", Y1 + ""), fmt(s100, 1), "%", prov("A65P÷POP", Y1, cname("EGY"))]]),
      f: "share(y) = A65P(y) ÷ POP(y) × 100\ndouble of " + EST + ": " + fmt(target, 1) + "%\nfirst year reaching it: " + (hit ? hit.y + " (" + fmt(hit.v, 1) + "%)" : "not within " + Y1),
      as: T("الرقم ضعف نسبة " + EST + " مش ضعف العدد، لأن السكان نفسهم بيكبروا. القيم بعد " + EST + " توقعات.|The target is double the " + EST + " share, not double the count, because the population grows too. Values after " + EST + " are projections."),
      cn: hit ? T("نسبة 65+ بتتضاعف من " + fmt(s23, 1) + "% سنة " + EST + " لـ " + fmt(target, 1) + "% سنة " + hit.y + "، وبتوصل " + fmt(s100, 1) + "% سنة " + Y1 + ". ده أسرع تغير في تركيبة السكان في مصر.|The 65+ share doubles from " + fmt(s23, 1) + "% in " + EST + " to " + fmt(target, 1) + "% in " + hit.y + ", reaching " + fmt(s100, 1) + "% in " + Y1 + ". This is the fastest change in Egypt's population structure.") :
        T("نسبة 65+ بتوصل " + fmt(s100, 1) + "% سنة " + Y1 + "، ومش بتوصل ضعف نسبة " + EST + " داخل المدى.|The 65+ share reaches " + fmt(s100, 1) + "% in " + Y1 + " and does not double inside the range.")
    };
  }});

ana({ sec: "age", inds: ["MEDAGE"],
  t: P("العمر الوسيط: من العشرينات للأربعينات|Median age: from the twenties to the forties"),
  s: P("العمر الوسيط في أربع سنوات، وعدد السنين اللي محتاجها ليزيد 10 سنين.|Median age in four years, and how many years it needs to rise by ten."),
  ex: X("بياخد العمر الوسيط في أربع سنوات، ويحسب الفرق بينها، ويدور على أول سنة يوصل فيها العمر الوسيط مستوى معين.|It takes median age in four years, computes the differences between them, and finds the first year median age reaches a given level.",
        "زي ما تقف في طابور وتدور على الشخص اللي في نص الطابور: لما الطابور يشيب، الشخص اللي في النص عمره بيكبر.|Like finding the person in the middle of a queue: as the queue ages, the middle person gets older.",
        "لأن العمر الوسيط أسرع مؤشر بيقول إن المجتمع بيشيب، وبيتحرك حتى لو عدد السكان ثابت.|Because median age is the fastest signal of ageing, and it moves even when the population stops growing."),
  run: function () {
    var m50 = val("MEDAGE", "EGY", 1950), m23 = val("MEDAGE", "EGY", EST), m50p = val("MEDAGE", "EGY", 2050), m100 = val("MEDAGE", "EGY", Y1);
    var target = m23 + 10, hit = null;
    for (var y = EST; y <= Y1; y++) { var v = val("MEDAGE", "EGY", y); if (v !== null && v >= target) { hit = { y: y, v: v }; break; } }
    return {
      html: figs([[t("1950", "1950"), fmt(m50, 1), t("سنة", "years"), prov("MEDAGE", 1950, cname("EGY"))],
        [t(EST + "", EST + ""), fmt(m23, 1), t("سنة", "years"), prov("MEDAGE", EST, cname("EGY"))],
        [t("2050", "2050"), fmt(m50p, 1), t("سنة", "years"), prov("MEDAGE", 2050, cname("EGY"))],
        [t(Y1 + "", Y1 + ""), fmt(m100, 1), t("سنة", "years"), prov("MEDAGE", Y1, cname("EGY"))]]),
      f: "median age is published directly (MedianAgePop)\nfirst year at or above " + fmt(target, 1) + " years: " + (hit ? hit.y : "not within " + Y1),
      as: T("العمر الوسيط محسوب من التوزيع العمري الكامل، ومش بيتأثر بالأعمار القصوى. القيم بعد " + EST + " توقعات.|Median age is computed from the full age distribution and is not pulled by extreme ages. Values after " + EST + " are projections."),
      cn: T("العمر الوسيط زاد من " + fmt(m50, 1) + " سنة في 1950 لـ " + fmt(m23, 1) + " سنة في " + EST + "، وبيبقى " + fmt(m50p, 1) + " في 2050 و" + fmt(m100, 1) + " في " + Y1 + ". الزيادة بعد " + EST + " أسرع من كل الفترة اللي قبلها.|Median age rose from " + fmt(m50, 1) + " in 1950 to " + fmt(m23, 1) + " in " + EST + ", reaching " + fmt(m50p, 1) + " in 2050 and " + fmt(m100, 1) + " in " + Y1 + ". The rise after " + EST + " is faster than everything before it.")
    };
  }});

ana({ sec: "age", inds: ["A014", "A1564", "A65P"],
  t: P("نسبة الإعالة الكلية: كام واحد لكل واحد في سن العمل|The total dependency ratio: how many per person of working age"),
  s: P("عدد الأطفال وكبار السن لكل 100 واحد في سن العمل، في " + EST + " و2050.|Children plus older people per 100 people of working age, in " + EST + " and 2050."),
  ex: X("بيقسم مجموع الأطفال وكبار السن على عدد السكان في سن العمل، ويضرب في 100.|It divides the sum of children and older people by the working-age population and multiplies by 100.",
        "زي ما تقول: كل واحد شغال وراه كام واحد مش شغال (طفل أو كبير).|Like saying: behind each working person, how many are not working (a child or an older person).",
        "لأن النسبة دي هي اللي بتحدد العبء على الأسر والدولة، ومش بتحسب البطالة ولا المشاركة في العمل.|Because this ratio sets the burden on families and the state, and it does not count unemployment or labour-force participation."),
  run: function () {
    function dep(y) {
      var a = val("A014", "EGY", y), b = val("A65P", "EGY", y), w = val("A1564", "EGY", y);
      return (a === null || b === null || !w) ? null : (a + b) / w * 100;
    }
    var d23 = dep(EST), d50 = dep(2050), d100 = dep(Y1), d50h = dep(1950);
    return {
      html: figs([[t("1950", "1950"), fmt(d50h, 1), t("لكل 100", "per 100"), prov("(A014+A65P)÷A1564", 1950, cname("EGY"))],
        [t(EST + "", EST + ""), fmt(d23, 1), t("لكل 100", "per 100"), prov("(A014+A65P)÷A1564", EST, cname("EGY"))],
        [t("2050", "2050"), fmt(d50, 1), t("لكل 100", "per 100"), prov("(A014+A65P)÷A1564", 2050, cname("EGY"))],
        [t(Y1 + "", Y1 + ""), fmt(d100, 1), t("لكل 100", "per 100"), prov("(A014+A65P)÷A1564", Y1, cname("EGY"))]]),
      f: "dependency(y) = ( A014(y) + A65P(y) ) ÷ A1564(y) × 100\n" + EST + ": (" + fmt(disp("A014", val("A014", "EGY", EST)), 1) + " + " + fmt(disp("A65P", val("A65P", "EGY", EST)), 1) + ") ÷ " + fmt(disp("A1564", val("A1564", "EGY", EST)), 1) + " × 100 = " + fmt(d23, 1),
      as: T("سن العمل معرّف هنا 15–64، وهو تعريف إحصائي وليس سن التقاعد الفعلي. النسبة مش بتقيس العمالة.|Working age is defined here as 15–64, a statistical convention rather than the actual retirement age. The ratio does not measure employment."),
      cn: T("نسبة الإعالة كانت " + fmt(d50h, 1) + " لكل 100 في 1950، و" + fmt(d23, 1) + " في " + EST + "، وبتوصل " + fmt(d50, 1) + " في 2050. النسبة نزلت الأول ثم بترجع تطلع، بس لأسباب مختلفة: الأول أطفال، وبعدين شيوخ.|The ratio was " + fmt(d50h, 1) + " per 100 in 1950 and " + fmt(d23, 1) + " in " + EST + ", reaching " + fmt(d50, 1) + " in 2050. It fell first and then rises again, for different reasons: children first, older people later.")
    };
  }});

ana({ sec: "age", inds: ["A65P", "A1564"],
  t: P("إعالة الشيوخ: كام متقاعد لكل 100 في سن العمل|Old-age dependency: how many retirees per 100 of working age"),
  s: P("نسبة 65+ إلى 15–64 في ثلاث سنوات، وعدد المرات اللي بتتضاعف فيها.|The ratio of 65+ to 15–64 in three years, and how many times it multiplies."),
  ex: X("بيقسم عدد كبار السن على عدد السكان في سن العمل في ثلاث سنوات، ويقارن النسب.|It divides the number of older people by the working-age population in three years and compares the ratios.",
        "زي ما تقول: كل 100 واحد شغال، وراهم كام متقاعد محتاج معاش ورعاية.|Like saying: per 100 working people, how many retirees need a pension and care.",
        "لأن النسبة دي هي الرقم اللي بيحدد كفاية أنظمة المعاش والتأمين الصحي.|Because this ratio is the number that decides whether pension and health insurance systems can cope."),
  run: function () {
    function od(y) { var a = val("A65P", "EGY", y), w = val("A1564", "EGY", y); return (a === null || !w) ? null : a / w * 100; }
    var a = od(EST), b = od(2050), c = od(Y1);
    return {
      html: figs([[t(EST + "", EST + ""), fmt(a, 1), t("لكل 100", "per 100"), prov("A65P÷A1564", EST, cname("EGY"))],
        [t("2050", "2050"), fmt(b, 1), t("لكل 100", "per 100"), prov("A65P÷A1564", 2050, cname("EGY"))],
        [t(Y1 + "", Y1 + ""), fmt(c, 1), t("لكل 100", "per 100"), prov("A65P÷A1564", Y1, cname("EGY"))],
        fCalc(t("مضاعفات من " + EST + " لـ " + Y1, "Multiple from " + EST + " to " + Y1), c / a, "×")]),
      f: "old-age dependency(y) = A65P(y) ÷ A1564(y) × 100\n" + Y1 + ": " + fmt(val("A65P", "EGY", Y1), 1) + " ÷ " + fmt(val("A1564", "EGY", Y1), 1) + " × 100 = " + fmt(c, 1) + "\nmultiple = " + fmt(c, 1) + " ÷ " + fmt(a, 1) + " = " + fmt(c / a, 2) + "×",
      as: T("المقام هو كل السكان 15–64، مش العاملين فعلاً. لو المشاركة في العمل نزلت، العبء الحقيقي أكبر من الرقم ده.|The denominator is everyone aged 15–64, not people actually working. If participation falls, the real burden is larger than this figure."),
      cn: T("إعالة الشيوخ بتزيد من " + fmt(a, 1) + " لكل 100 في " + EST + " لـ " + fmt(b, 1) + " في 2050 و" + fmt(c, 1) + " في " + Y1 + "، أي " + fmt(c / a, 1) + " مرة. ده أسرع تغير في أي نسبة إعالة في مصر.|Old-age dependency rises from " + fmt(a, 1) + " per 100 in " + EST + " to " + fmt(b, 1) + " in 2050 and " + fmt(c, 1) + " in " + Y1 + ", a " + fmt(c / a, 1) + "-fold increase. That is the fastest change of any dependency ratio in Egypt.")
    };
  }});

ana({ sec: "age", inds: ["A014", "A1564"],
  t: P("إعالة الأطفال: العبء اللي بينزل|Child dependency: the burden that falls"),
  s: P("نسبة 0–14 إلى 15–64 في 1950 و" + EST + " و" + Y1 + ".|The ratio of 0–14 to 15–64 in 1950, " + EST + " and " + Y1 + "."),
  ex: X("بيقسم عدد الأطفال على عدد السكان في سن العمل في ثلاث سنوات.|It divides the number of children by the working-age population in three years.",
        "زي ما تقول: كل 100 واحد في سن العمل، وراهم كام طفل في المدرسة.|Like saying: per 100 people of working age, how many children are in school.",
        "لأن نزول النسبة دي هو اللي بيفتح «الفرصة السكانية»: عبء أقل بشرط تشغيل الشباب.|Because the fall in this ratio is what opens the demographic dividend: a lighter burden, provided the young are put to work."),
  run: function () {
    function cd(y) { var a = val("A014", "EGY", y), w = val("A1564", "EGY", y); return (a === null || !w) ? null : a / w * 100; }
    var a = cd(1950), b = cd(EST), c = cd(Y1);
    return {
      html: figs([[t("1950", "1950"), fmt(a, 1), t("لكل 100", "per 100"), prov("A014÷A1564", 1950, cname("EGY"))],
        [t(EST + "", EST + ""), fmt(b, 1), t("لكل 100", "per 100"), prov("A014÷A1564", EST, cname("EGY"))],
        [t(Y1 + "", Y1 + ""), fmt(c, 1), t("لكل 100", "per 100"), prov("A014÷A1564", Y1, cname("EGY"))],
        fCalc(t("التغير 1950→" + EST, "Change 1950→" + EST), b - a, t("نقطة", "points"))]),
      f: "child dependency(y) = A014(y) ÷ A1564(y) × 100\n1950: " + fmt(a, 1) + " · " + EST + ": " + fmt(b, 1) + " · " + Y1 + ": " + fmt(c, 1),
      as: T("نسبة الإعالة بتفترض إن كل الأطفال معالين، وده مش صحيح في الواقع (عمل الأطفال)، لكنه التعريف الإحصائي المتعارف عليه.|Dependency ratios assume all children are dependants, which is not literally true (child labour exists), but it is the standard statistical convention."),
      cn: T("إعالة الأطفال نزلت من " + fmt(a, 1) + " لكل 100 سنة 1950 لـ " + fmt(b, 1) + " سنة " + EST + "، وبتوصل " + fmt(c, 1) + " في " + Y1 + ". النزول ده هو الفرصة السكانية، وبيكتمل لما الشيوخ يزيدوا.|Child dependency fell from " + fmt(a, 1) + " per 100 in 1950 to " + fmt(b, 1) + " in " + EST + ", reaching " + fmt(c, 1) + " in " + Y1 + ". That fall is the demographic dividend, and it closes as the elderly share rises.")
    };
  }});

ana({ sec: "age", inds: ["A1564"],
  t: P("سكان سن العمل: قمة العدد|The working-age population: where the count peaks"),
  s: P("أعلى عدد للسكان 15–64، وسنته، ومقارنته بـ " + EST + ".|The highest number of people aged 15–64, its year, and how it compares with " + EST + "."),
  ex: X("بيدور على أعلى قيمة في سلسلة سكان سن العمل من " + PRJ + " لـ " + Y1 + ".|It finds the highest value in the working-age series from " + PRJ + " to " + Y1 + ".",
        "زي ما تدور على أكتر سنة فيها إيدين شغالة في البلد.|Like finding the year with the most working hands in the country.",
        "لأن بعد القمة دي، عدد سكان سن العمل بينزل، وسوق العمل بيبقى بيتنافس على عدد أقل.|Because after that peak the working-age count falls, and the labour market starts competing over fewer people."),
  run: function () {
    var p = peakOf("A1564", "EGY", PRJ, Y1), now = val("A1564", "EGY", EST), end = val("A1564", "EGY", Y1);
    return {
      html: figs([fAt("A1564", "EGY", EST, t("في " + EST, "In " + EST)),
        p ? fCalc(t("القمة (" + p.y + ")", "Peak (" + p.y + ")"), disp("A1564", p.v), t("مليون نسمة", "million people"), prov("A1564", p.y, cname("EGY"))) : ["—", "—", "", ""],
        fAt("A1564", "EGY", Y1, t("في " + Y1, "In " + Y1)),
        fCalc(t("الزيادة حتى القمة", "Gain to peak"), p ? disp("A1564", p.v - now) : null, t("مليون نسمة", "million people"))]),
      f: "peak = max A1564(y) for y in [" + PRJ + ", " + Y1 + "]\ngain to peak = peak − A1564(" + EST + ")",
      as: T("سكان سن العمل مجموع الفئات من 15-19 لـ 60-64. التعريف 15–64 إحصائي، والسن الفعلي للعمل بيختلف.|The working-age population is the sum of the 15-19 through 60-64 groups. The 15–64 definition is statistical; the actual working age differs."),
      cn: T("سكان سن العمل بيوصلوا قمة " + fmt(disp("A1564", p.v), 1) + " مليون سنة " + p.y + "، مقابل " + fmt(disp("A1564", now), 1) + " مليون في " + EST + "، وبعدين بينزلوا لـ " + fmt(disp("A1564", end), 1) + " مليون في " + Y1 + ". الفرصة السكانية بتقفل بعد " + p.y + ".|The working-age population peaks at " + fmt(disp("A1564", p.v), 1) + " million in " + p.y + ", against " + fmt(disp("A1564", now), 1) + " million in " + EST + ", then falls to " + fmt(disp("A1564", end), 1) + " million in " + Y1 + ". The demographic window closes after " + p.y + ".")
    };
  }});

ana({ sec: "age", inds: ["A80P", "POP"],
  t: P("الثمانينيون: أصغر فئة وأسرعها نمواً|The over-80s: the smallest group growing fastest"),
  s: P("نسبة 80+ في " + EST + " و" + Y1 + "، والزيادة في العدد.|The 80+ share in " + EST + " and " + Y1 + ", and the growth in the count."),
  ex: X("بيحسب نسبة 80+ من الإجمالي في سنتين، والفرق في العدد المطلق.|It computes the 80+ share of the total in two years and the change in the absolute count.",
        "زي ما تلاحظ إن عدد اللي عدّوا 80 بيتضاعف بسرعة رغم إن نسبتهم لسه صغيرة.|Like noticing the number of people over 80 doubling quickly even while their share stays small.",
        "لأن الرعاية الصحية والتأمين بتتكلف أكتر بكتير في السن ده، والعدد هو اللي بيحدد الكلفة.|Because health and insurance cost far more at that age, and the count is what sets the cost."),
  run: function () {
    var s23 = sh("A80P", "A80P", "POP", "EGY", EST), s100 = sh("A80P", "A80P", "POP", "EGY", Y1);
    var c23 = val("A80P", "EGY", EST), c100 = val("A80P", "EGY", Y1);
    return {
      html: figs([fAt("A80P", "EGY", EST, t("العدد " + EST, "Count " + EST)), fAt("A80P", "EGY", Y1, t("العدد " + Y1, "Count " + Y1)),
        [t("النسبة " + EST, "Share " + EST), fmt(s23, 2), "%", prov("A80P÷POP", EST, cname("EGY"))],
        [t("النسبة " + Y1, "Share " + Y1), fmt(s100, 2), "%", prov("A80P÷POP", Y1, cname("EGY"))]]),
      f: "share(y) = A80P(y) ÷ POP(y) × 100\ncount multiple = A80P(" + Y1 + ") ÷ A80P(" + EST + ") = " + fmt(disp("A80P", c100), 2) + " ÷ " + fmt(disp("A80P", c23), 2) + " = " + fmt(c100 / c23, 2) + "×",
      as: T("الفئة 80+ مجموع الفئات من 80-84 لـ 100+. القيمة " + Y1 + " توقع، وحساسيتها عالية لأنها بتعتمد على توقع الوفاة في الأعمار المتقدمة.|The 80+ group is the sum of the 80-84 through 100+ groups. The " + Y1 + " value is a projection and is sensitive because it depends on projected mortality at advanced ages."),
      cn: T("عدد الثمانينيين بيكبر من " + fmt(disp("A80P", c23), 2) + " مليون في " + EST + " لـ " + fmt(disp("A80P", c100), 2) + " مليون في " + Y1 + "، أي " + fmt(c100 / c23, 1) + " مرة، ونسبتهم من السكان بترتفع من " + fmt(s23, 2) + "% لـ " + fmt(s100, 2) + "%.|The over-80 count grows from " + fmt(disp("A80P", c23), 2) + " million in " + EST + " to " + fmt(disp("A80P", c100), 2) + " million in " + Y1 + ", a " + fmt(c100 / c23, 1) + "-fold rise, while their share goes from " + fmt(s23, 2) + "% to " + fmt(s100, 2) + "%.")
    };
  }});

ana({ sec: "age", inds: ["MEDAGE"],
  t: P("العمر الوسيط في أربع دول: مصر والشباب والشيب|Median age in four countries: Egypt and the region's range"),
  s: P("العمر الوسيط لمصر والسعودية وتركيا وجنوب أفريقيا في " + EST + ".|Median age for Egypt, Saudi Arabia, Türkiye and South Africa in " + EST + "."),
  ex: X("بياخد العمر الوسيط لأربع دول في سنة واحدة ويقارنهم ببعض.|It takes median age for four countries in one year and compares them.",
        "زي ما تحط أعمار أربع عائلات جنب بعض وتشوف أنهي عيلة أكبر في السن.|Like lining up four families and seeing which one is older.",
        "لأن الفرق في العمر الوسيط بيشرح فروق في الإنفاق: مدارس في مصر، ومعاشات في تركيا.|Because the difference in median age explains spending differences: schools in Egypt, pensions in Türkiye."),
  run: function () {
    var set = ["EGY", "SAU", "TUR", "ZAF"];
    var rows = set.map(function (c) { return { label: cname(c), v: val("MEDAGE", c, EST), color: c === "EGY" ? COLORS[0] : "#9fb2c4", dim: c !== "EGY" }; });
    return {
      html: svgBars(rows, { dec: 1, labelW: 170, cap: iname("MEDAGE") + " · " + EST }) +
        tbl([t("الدولة", "Country"), t("العمر الوسيط", "Median age"), t("السنة", "Year"), t("الحالة", "Status")],
          set.map(function (c) { return row([esc(cname(c)), { html: fmt(val("MEDAGE", c, EST), 1) }, { html: String(EST) }, { html: flag(EST) }], c === "EGY"); })),
      f: "median age is published per country and year; no computation across countries",
      as: T("مقارنة في سنة واحدة، وكل قيمة منشورة من المصدر. العمر الوسيط مش متوسط الأعمار، لكنه السن اللي في نص التوزيع.|A single-year comparison, each value published by the source. Median age is not the mean age; it is the age in the middle of the distribution."),
      cn: T("مصر عمرها الوسيط " + fmt(val("MEDAGE", "EGY", EST), 1) + " سنة في " + EST + "، وتركيا " + fmt(val("MEDAGE", "TUR", EST), 1) + "، وجنوب أفريقيا " + fmt(val("MEDAGE", "ZAF", EST), 1) + ". الفرق بيقول إن مصر لسه في مرحلة شبابية، لكن الاتجاه واحد في المنطقة كلها.|Egypt's median age is " + fmt(val("MEDAGE", "EGY", EST), 1) + " in " + EST + ", Türkiye " + fmt(val("MEDAGE", "TUR", EST), 1) + ", South Africa " + fmt(val("MEDAGE", "ZAF", EST), 1) + ". The gap shows Egypt is still young, but the direction is the same across the region.")
    };
  }});

ana({ sec: "age", inds: ["A014", "A1564", "A65P", "POP"],
  t: P("فحص الاتساق: مجموع الفئات يساوي الإجمالي|Consistency check: the age groups add up to the total"),
  s: P("مقارنة مجموع الفئات العمرية بالإجمالي المنشور في كل الدول وكل السنين.|The sum of the age groups against the published total, for every country and every year."),
  ex: X("بيجمع الفئات العمرية الثلاث ويقارنها بالإجمالي المنشور، ويطلع أكبر فرق.|It adds the three age groups, compares the sum with the published total and reports the largest difference.",
        "زي ما تجمع أوزان أفراد عيلة وتقارنها بوزنهم على الميزان: لازم يتطابقوا.|Like adding up a family's individual weights and comparing with the scale: they must match.",
        "لأن أي فرق كبير معناه إن الفئات العمرية والإجمالي مش من نفس الإصدار، وساعتها كل نسبة محسوبة منهم مشكوك فيها.|Because a large difference would mean the age groups and the total come from different vintages, and every share computed from them would be suspect."),
  run: function () {
    var worst = { d: 0, rel: 0, c: "", y: 0 }, n = 0;
    ALLC.forEach(function (c) {
      for (var y = Y0; y <= Y1; y++) {
        var a = val("A014", c, y), b = val("A1564", c, y), e = val("A65P", c, y), p = val("POP", c, y);
        if (a === null || b === null || e === null || p === null) continue;
        n++;
        var d = Math.abs(a + b + e - p);
        if (d > worst.d) worst = { d: d, rel: d / p, c: c, y: y };
      }
    });
    return {
      html: figs([fCalc(t("خانات مفحوصة", "Cells checked"), n, t("خانة", "cells")),
        fCalc(t("أكبر فرق مطلق", "Largest absolute gap"), worst.d, t("ألف نسمة", "thousand people")),
        fCalc(t("أكبر فرق نسبي", "Largest relative gap"), worst.rel * 100, "%"),
        [t("مكان أكبر فرق", "Where"), worst.c + " " + worst.y, "", cname(worst.c)]]),
      f: "check: A014(y) + A1564(y) + A65P(y) == POP(y)  for every country and year\nmax |difference| = " + fmt(worst.d, 4) + " thousand at " + worst.c + " " + worst.y + "\nrelative = " + fmt(worst.rel * 100, 6) + "%",
      as: T("الفرق المتوقع هو تقريب في الأرقام العشرية فقط. أي فرق أكبر من واحد في المليون يستاهل مراجعة.|The expected difference is decimal rounding only. Anything above one part in a million would deserve a review."),
      cn: T("المجموع بيطابق الإجمالي المنشور في " + n + " خانة، وأكبر فرق " + fmt(worst.d, 3) + " ألف نسمة عند " + cname(worst.c) + " سنة " + worst.y + "، وده تقريب عشري. الفئات العمرية والإجمالي من نفس الإصدار.|The sum matches the published total across " + n + " cells, with a largest gap of " + fmt(worst.d, 3) + " thousand people at " + cname(worst.c) + " in " + worst.y + ", which is decimal rounding. The age groups and the total come from the same release.")
    };
  }});

ana({ sec: "age", inds: ["A014", "A1564", "A65P"],
  t: P("أي فئة عمرية هتكبر أكتر بين " + PRJ + " و2050؟|Which age group grows most between " + PRJ + " and 2050?"),
  s: P("التغير المطلق في كل فئة من الفئات الثلاث، ونسبته.|The absolute change in each of the three groups, and its relative size."),
  ex: X("بيحسب الفرق بين " + PRJ + " و2050 لكل فئة عمرية، ويقارن الفروق المطلقة.|It computes the difference between " + PRJ + " and 2050 for each age group and compares the absolute changes.",
        "زي ما تقارن نمو عدد الأطفال ونمو عدد الشيوخ في نفس الفترة: الاتنين بيكبروا، بس بمعدلات مختلفة تماماً.|Like comparing the growth of children and of older people over the same period: both grow, at very different rates.",
        "لأن الفئة الأسرع نمواً هي اللي هتحدد نوع الإنفاق المطلوب: مدارس ولا رعاية.|Because the fastest-growing group decides what kind of spending is needed: schools or care."),
  run: function () {
    var set = [["A014", t("0–14", "0–14")], ["A1564", t("15–64", "15–64")], ["A65P", t("65+", "65+")]];
    var rows = set.map(function (s) {
      var a = val(s[0], "EGY", PRJ), b = val(s[0], "EGY", 2050);
      return { k: s[0], l: s[1], d: (a === null || b === null) ? null : b - a, a: a, b: b, rel: (a && b) ? (b - a) / a * 100 : null };
    });
    var top = rows.slice().sort(function (x, y) { return (y.rel || -9e9) - (x.rel || -9e9); })[0];
    return {
      html: figs(rows.map(function (r) { return [r.l, r.d === null ? "—" : sgn(disp(r.k, r.d), 1), t("مليون نسمة", "million people"), r.rel === null ? "" : sgn(r.rel, 1) + "%"]; })) +
        tbl([t("الفئة", "Group"), t(PRJ + " (مليون)", PRJ + " (million)"), t("2050 (مليون)", "2050 (million)"), t("التغير", "Change"), t("النسبة", "%")],
          rows.map(function (r) { return row([esc(r.l), { html: fmt(disp(r.k, r.a), 1) }, { html: fmt(disp(r.k, r.b), 1) }, { html: sgn(disp(r.k, r.d), 1) }, { html: sgn(r.rel, 1) + "%" }]); })),
      f: "change = A(g, 2050) − A(g, " + PRJ + ")\nrelative = change ÷ A(g, " + PRJ + ") × 100",
      as: T("التغير المطلق والنسبي بيقولا حاجتين مختلفتين: فئة صغيرة ممكن تنمو أسرع بكتير من فئة كبيرة. القيم توقعات.|Absolute and relative change say different things: a small group can grow much faster than a large one. The values are projections."),
      cn: T("أسرع فئة نمواً نسبياً هي " + top.l + " بنسبة " + fmt(top.rel, 1) + "%، والتغير المطلق الأكبر في فئة " +
        rows.slice().sort(function (x, y) { return (y.d || -9e9) - (x.d || -9e9); })[0].l + ". لازم تقرا الرقمين مع بعض عشان تعرف نوع الإنفاق المطلوب.|The fastest-growing group is " + top.l + " at " + fmt(top.rel, 1) + "%, while the largest absolute change is in " + rows.slice().sort(function (x, y) { return (y.d || -9e9) - (x.d || -9e9); })[0].l + ". Read both figures together to know what kind of spending is needed.")
    };
  }});
