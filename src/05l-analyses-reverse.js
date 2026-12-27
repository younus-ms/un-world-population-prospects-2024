/* ============================================================================
   Part 4l — section 12: sensitivity and reverse arithmetic (95–102)
   Every figure here is this app's arithmetic on published values, never data.
   ========================================================================== */
sec("rev", "الحساسية والحساب العكسي", "Sensitivity and reverse arithmetic");

ana({ sec: "rev", inds: ["POP", "GROW"],
  t: P("الحساب العكسي: المعدل اللي بيوصل مصر لـ 150 مليون سنة 2050|Reverse: the rate that takes Egypt to 150 million by 2050"),
  s: P("المعدل السنوي المركب المطلوب للوصول لهدف 150 مليون، مقابل معدل الأمم المتحدة الضمني ومعدل " + EST + " المنشور.|The compound annual rate needed to reach a 150 million target, against the UN's implied rate and the published " + EST + " rate."),
  ex: X("بياخد سكان " + EST + " كأساس، ويحسب المعدل اللي بيوصلهم للهدف في عدد السنين المتاح، ثم يقارنه بمعدل التوقع.|It takes the " + EST + " population as the base, computes the rate that reaches the target in the years available, then compares it with the projection's own rate.",
        "زي ما تحسب الفايدة اللي محتاجها عشان رصيدك يوصل رقم معين في تاريخ معين، وتقارنها بالفايدة اللي بتاخدها فعلاً.|Like computing the interest you would need for your balance to reach a target by a date, and comparing it with the interest you actually get.",
        "لأن المقارنة بتقول إذا كان الهدف واقعي بالمعدلات الجارية ولا محتاج تغيير كبير.|Because the comparison shows whether the target is realistic at current rates or needs a large change."),
  run: function () {
    var base = val("POP", "EGY", EST), tgt = 150000, n = 2050 - EST;
    var need = Math.pow(tgt / base, 1 / n) - 1;
    var wpp = Math.pow(val("POP", "EGY", 2050) / base, 1 / n) - 1;
    var pub = val("GROW", "EGY", EST) / 100;
    return {
      html: figs([fAt("POP", "EGY", EST, t("الأساس " + EST, "Base " + EST)),
        fN(t("المعدل المطلوب", "Rate needed"), need * 100, t("%/سنة", "%/year"), 3),
        fN(t("معدل الأمم المتحدة الضمني", "UN implied rate"), wpp * 100, t("%/سنة", "%/year"), 3),
        fN(t("الفرق", "Gap"), (need - wpp) * 100, t("نقطة مئوية", "percentage points"), 3)]),
      f: "r = (target ÷ base)^(1/n) − 1\n= (150,000 ÷ " + fmt(base, 1) + ")^(1/" + n + ") − 1 = " + fmt(need * 100, 3) + "% per year" +
        "\nUN implied = (" + fmt(val("POP", "EGY", 2050), 1) + " ÷ " + fmt(base, 1) + ")^(1/" + n + ") − 1 = " + fmt(wpp * 100, 3) + "%\npublished " + EST + " rate = " + fmt(pub * 100, 3) + "%",
      as: T("الهدف 150 مليون رقم افتراضي للتوضيح، مش رقم من المصدر. المعادلة بتفترض معدل ثابت طول الفترة، والواقع إن المعدل بينزل تدريجياً.|The 150 million target is an illustrative number, not a source figure. The formula assumes a constant rate throughout, while in reality the rate declines gradually."),
      cn: T("للوصول لـ150 مليون سنة 2050 محتاج معدل " + fmt(need * 100, 3) + "% سنوياً، مقابل " + fmt(wpp * 100, 3) + "% ضمنياً في توقع الأمم المتحدة و" + fmt(pub * 100, 3) + "% منشور في " + EST + ". الهدف محتاج معدلاً " + (need > wpp ? "أعلى" : "أقل") + " من التوقع بـ " + fmt(Math.abs((need - wpp) * 100), 3) + " نقطة.|Reaching 150 million by 2050 needs " + fmt(need * 100, 3) + "% a year, against " + fmt(wpp * 100, 3) + "% implied by the UN projection and " + fmt(pub * 100, 3) + "% published in " + EST + ". The target needs a rate " + fmt(Math.abs((need - wpp) * 100), 3) + " points " + (need > wpp ? "above" : "below") + " the projection.")
    };
  }});

ana({ sec: "rev", inds: ["POP", "GROW"],
  t: P("معدل التوقع الضمني مقابل المعدل المنشور سنة " + EST + "|The projection's implied rate against the published " + EST + " rate"),
  s: P("المعدل السنوي المركب اللي بيفرضه توقع 2050، ومقارنته بالمعدل المنشور في " + EST + ".|The compound annual rate the 2050 projection implies, compared with the published " + EST + " rate."),
  ex: X("بيحسب المعدل المركب من رقمين منشورين، ويقارنه بالمعدل السنوي المنشور.|It computes the compound rate between two published values and compares it with the published annual rate.",
        "زي ما تحسب متوسط سرعتك من المسافة والزمن، وتقارنها بعداد السرعة في أول الطريق.|Like computing your average speed from distance and time and comparing it with the speedometer at the start.",
        "لأن الفرق بينهم هو مقدار التباطؤ اللي التوقع بيفترضه، وهو أهم افتراض في المسار كله.|Because the gap is the slowdown the projection assumes, and that is the most important assumption in the whole path."),
  run: function () {
    var a = val("POP", "EGY", PRJ), b = val("POP", "EGY", 2050), n = 2050 - PRJ;
    var imp = Math.pow(b / a, 1 / n) - 1, pub = val("GROW", "EGY", EST) / 100;
    return {
      html: figs([fN(t("المعدل الضمني", "Implied rate"), imp * 100, t("%/سنة", "%/year"), 3),
        fN(t("المنشور " + EST, "Published " + EST), pub * 100, t("%/سنة", "%/year"), 3),
        fN(t("الفرق", "Gap"), (pub - imp) * 100, t("نقطة مئوية", "percentage points"), 3),
        fN(t("نص الفرق", "Half the gap"), (pub - imp) * 100 / 2, t("نقطة مئوية", "percentage points"), 3)]),
      f: "implied = ( POP(2050) ÷ POP(" + PRJ + ") )^(1/" + n + ") − 1\n= (" + fmt(b, 1) + " ÷ " + fmt(a, 1) + ")^(1/" + n + ") − 1 = " + fmt(imp * 100, 3) + "%" +
        "\npublished " + EST + " = " + fmt(pub * 100, 3) + "%",
      as: T("المعدل الضمني متوسط مركب على 26 سنة، والمعدل المنشور معدل سنة واحدة. الفرق بينهم مش خطأ، لكن مقدار التباطؤ اللي التوقع بيفترضه.|The implied rate is a compound average over 26 years; the published rate is a single year. The gap is not an error but the slowdown the projection assumes."),
      cn: T("توقع 2050 بيفرض معدلاً ضمنياً " + fmt(imp * 100, 3) + "% سنوياً، أقل من " + fmt(pub * 100, 3) + "% المنشور في " + EST + " بـ " + fmt((pub - imp) * 100, 3) + " نقطة. يعني التوقع مبني على استمرار التباطؤ، مش على ثبات المعدل.|The 2050 projection implies " + fmt(imp * 100, 3) + "% a year, " + fmt((pub - imp) * 100, 3) + " points below the " + fmt(pub * 100, 3) + "% published in " + EST + ". The projection therefore rests on continued slowing, not on a constant rate.")
    };
  }});

ana({ sec: "rev", inds: ["GROW", "DOUB"],
  t: P("زمن التضاعف عند ثلاثة معدلات|Doubling time at three rates"),
  s: P("كام سنة يحتاج السكان ليتضاعفوا بمعدل " + EST + "، وبمعدل 2050، وبمعدل " + Y1 + ".|How many years the population needs to double at the " + EST + ", 2050 and " + Y1 + " rates."),
  ex: X("بيطبّق معادلة التضاعف على ثلاثة معدلات مختلفة من نفس السلسلة.|It applies the doubling formula to three different rates from the same series.",
        "زي ما تحسب في كام سنة رصيدك هيتضاعف لو الفايدة 10%، وبعدين لو بقت 3%.|Like computing in how many years your balance doubles at 10% interest, and then at 3%.",
        "لأن التضاعف بيسرّع الإحساس بالحجم: 1% مش رقم كبير، لكنه بيضاعف في 70 سنة.|Because doubling makes size tangible: 1% does not sound large, yet it doubles in 70 years."),
  run: function () {
    var g23 = val("GROW", "EGY", EST), g50 = val("GROW", "EGY", 2050), g100 = val("GROW", "EGY", Y1);
    function dt(g) { return (isNum(g) && g > 0) ? Math.log(2) / Math.log(1 + g / 100) : null; }
    return {
      html: figs([fN(t("بمعدل " + EST, "At the " + EST + " rate"), dt(g23), t("سنة", "years"), 1),
        fN(t("بمعدل 2050", "At the 2050 rate"), dt(g50), t("سنة", "years"), 1),
        fN(t("بمعدل " + Y1, "At the " + Y1 + " rate"), dt(g100), t("سنة", "years"), 1),
        fN(t("الفرق بين الأول والأخير", "First against last"), (dt(g100) === null || dt(g23) === null) ? null : dt(g100) - dt(g23), t("سنة", "years"), 0)]),
      f: "doubling = ln(2) ÷ ln(1 + g/100)\n" + EST + ": ln(2) ÷ ln(1 + " + fmt(g23, 3) + "/100) = " + fmt(dt(g23), 1) + " years" +
        "\n2050: " + fmt(dt(g50), 1) + " years\n" + Y1 + ": " + fmt(dt(g100), 1) + " years",
      as: T("المعادلة بتفترض معدل ثابت ومفيش تغير في التركيبة العمرية. المعدلات المنشورة بتتغير كل سنة، فالرقم بيوصف اللحظة مش المستقبل.|The formula assumes a constant rate and an unchanged age structure. Published rates change every year, so the figure describes the moment, not the future."),
      cn: T("بمعدل " + EST + " السكان بيتضاعفوا في " + fmt(dt(g23), 1) + " سنة، وبمعدل 2050 في " + fmt(dt(g50), 1) + " سنة، وبمعدل " + Y1 + " في " + fmt(dt(g100), 1) + " سنة. نزول المعدل من " + fmt(g23, 2) + "% لـ " + fmt(g100, 2) + "% بيطوّل زمن التضاعف " + fmt(dt(g100) / dt(g23), 0) + " مرة، لأن زمن التضاعف بيتناسب عكسياً مع المعدل.|At the " + EST + " rate the population doubles in " + fmt(dt(g23), 1) + " years; at the 2050 rate in " + fmt(dt(g50), 1) + " years; at the " + Y1 + " rate in " + fmt(dt(g100), 1) + " years. The rate falling from " + fmt(g23, 2) + "% to " + fmt(g100, 2) + "% lengthens doubling time " + fmt(dt(g100) / dt(g23), 0) + " times, because doubling time is inversely proportional to the rate.")
    };
  }});

ana({ sec: "rev", inds: ["POP"],
  t: P("حساسية " + Y1 + " لنصف نقطة في المعدل|Sensitivity of " + Y1 + " to half a percentage point"),
  s: P("سكان " + Y1 + " بمعدل " + EST + " زائد أو ناقص 0.25 نقطة، وعرض النطاق الناتج.|The " + Y1 + " population at the " + EST + " rate plus or minus 0.25 points, and the width of the resulting range."),
  ex: X("بيطبّق ثلاثة معدلات على نفس الأساس ويحسب الفرق في " + Y1 + ".|It applies three rates to the same base and computes the spread in " + Y1 + ".",
        "زي ما تجرب مشوار طويل بسرعة 100 كم/س وبسرعة 100.5: الفرق في الوصول بيبان مع المسافة.|Like running a long trip at 100 km/h and at 100.5: the arrival difference shows up over distance.",
        "لأنه بيحدد كام رقم في المستقبل بيتحرك لما الافتراض الأساسي يتغير بحاجة صغيرة.|Because it shows how much a future figure moves when the core assumption shifts by a little."),
  run: function () {
    var base = val("POP", "EGY", PRJ), g = val("GROW", "EGY", EST), n = Y1 - PRJ;
    function at(gg) { return base * Math.pow(1 + gg / 100, n); }
    var mid = at(g), hi = at(g + 0.25), lo = at(g - 0.25);
    return {
      html: figs([fN(t("معدل " + EST, "Rate " + EST), g, t("%/سنة", "%/year"), 3),
        fN(t("عند −0.25 نقطة", "At −0.25 points"), disp("POP", lo), t("مليون نسمة", "million people")),
        fN(t("عند المعدل", "At the rate"), disp("POP", mid), t("مليون نسمة", "million people")),
        fN(t("عند +0.25 نقطة", "At +0.25 points"), disp("POP", hi), t("مليون نسمة", "million people"))]),
      f: "V(" + Y1 + ") = POP(" + PRJ + ") × (1 + g/100)^" + n + "\n= " + fmt(base, 1) + " × (1 + " + fmt(g, 3) + "/100)^" + n + " = " + fmt(disp("POP", mid), 1) + " million" +
        "\n±0.25 points gives " + fmt(disp("POP", lo), 1) + " to " + fmt(disp("POP", hi), 1) + " million (width " + fmt(disp("POP", hi - lo), 1) + ")",
      as: T("ده حساب هذا البرنامج، مش سيناريو من المصدر. المصدر بينشر سيناريوهات بديلة كاملة، والفرق هنا عرض حساسية حسابية لمعدل ثابت.|This is this app's arithmetic, not a source scenario. The source publishes full alternative variants; the range here is a pure sensitivity of a constant rate."),
      cn: T("نصف نقطة في المعدل بتحرك رقم " + Y1 + " بمقدار " + fmt(disp("POP", hi - lo), 1) + " مليون نسمة، من " + fmt(disp("POP", lo), 1) + " لـ " + fmt(disp("POP", hi), 1) + ". يعني أي رقم لـ " + Y1 + " لازم يتقرأ بنطاق، مش برقم واحد.|Half a point in the rate moves the " + Y1 + " figure by " + fmt(disp("POP", hi - lo), 1) + " million, from " + fmt(disp("POP", lo), 1) + " to " + fmt(disp("POP", hi), 1) + ". Any " + Y1 + " figure should be read as a range, not a single number.")
    };
  }});

ana({ sec: "rev", inds: ["POP"],
  t: P("السيناريو الثابت: لو المعدل ما اتغيرش من " + PRJ + "|The constant scenario: if the rate never changed after " + PRJ),
  s: P("سكان " + Y1 + " بمعدل " + EST + " ثابت، مقابل توقع الأمم المتحدة، والفرق بينهم.|The " + Y1 + " population at a constant " + EST + " rate, against the UN projection, and the gap between them."),
  ex: X("بيطبّق معدل " + EST + " ثابت لحد " + Y1 + "، ويقارنه بتوقع الأمم المتحدة لنفس السنة.|It applies the " + EST + " rate unchanged to " + Y1 + " and compares the result with the UN projection for the same year.",
        "زي ما تسأل: لو ابنك كمل بنفس سرعة الطول بتاعة السنة دي، هيبقى طوله كام بعد 20 سنة؟|Like asking: if your child kept this year's growth rate, how tall would they be in 20 years?",
        "لأن الفرق بين الرقمين هو بالظبط مقدار التباطؤ اللي التوقع بيفترضه، بالفلوس والأشخاص.|Because the gap between the two is exactly the slowdown the projection assumes, counted in people."),
  run: function () {
    var base = val("POP", "EGY", PRJ), g = val("GROW", "EGY", EST), n = Y1 - PRJ;
    var flat = base * Math.pow(1 + g / 100, n), un = val("POP", "EGY", Y1);
    return {
      html: figs([fN(t("بمعدل ثابت " + fmt(g, 2) + "%", "At a constant " + fmt(g, 2) + "%"), disp("POP", flat), t("مليون نسمة", "million people")),
        fAt("POP", "EGY", Y1, t("توقع الأمم المتحدة " + Y1, "UN projection " + Y1)),
        fN(t("الفرق", "Gap"), disp("POP", flat - un), t("مليون نسمة", "million people")),
        fN(t("الفرق نسبياً", "Gap in percent"), (flat - un) / un * 100, "%", 1)]),
      f: "flat = POP(" + PRJ + ") × (1 + " + fmt(g, 3) + "/100)^" + n + " = " + fmt(disp("POP", flat), 1) + " million\ngap = flat − POP(" + Y1 + ") = " + fmt(disp("POP", flat), 1) + " − " + fmt(disp("POP", un), 1) + " = " + fmt(disp("POP", flat - un), 1) + " million",
      as: T("المعدل الثابت لـ 77 سنة افتراض غير واقعي، والغرض منه قياس حجم التباطؤ اللي التوقع بيفترضه، مش اقتراح مسار.|A constant rate for 77 years is unrealistic; the point is to size the slowdown the projection assumes, not to propose a path."),
      cn: T("لو معدل " + EST + " ثبت لحد " + Y1 + " كان العدد وصل " + fmt(disp("POP", flat), 1) + " مليون، بدل " + fmt(disp("POP", un), 1) + " مليون في التوقع، أي فرق " + fmt(disp("POP", flat - un), 1) + " مليون. الفرق ده هو أثر التباطؤ المتوقع في المعدل.|If the " + EST + " rate had held to " + Y1 + " the population would reach " + fmt(disp("POP", flat), 1) + " million instead of the projected " + fmt(disp("POP", un), 1) + ", a gap of " + fmt(disp("POP", flat - un), 1) + " million. That gap is the effect of the expected slowdown.")
    };
  }});

ana({ sec: "rev", inds: ["DEATHS", "POP"],
  t: P("الوفيات: كام ضعف، وبأي معدل نمو؟|Deaths: what multiple, at what growth rate?"),
  s: P("نمو عدد الوفيات بين " + EST + " و" + Y1 + "، ومعدله السنوي المركب، مقابل نمو السكان في نفس الفترة.|The growth in the number of deaths between " + EST + " and " + Y1 + ", its compound annual rate, against population growth over the same period."),
  ex: X("بيحسب مضاعف الوفيات والمعدل المركب اللي بيوصله، ويقارنه بمعدل نمو السكان.|It computes the deaths multiple and the compound rate behind it, and compares it with the population growth rate.",
        "زي ما تلاحظ إن عدد الزوار لمستشفى بيتضاعف أسرع من عدد السكان: الخدمة بتتأثر بالنمو الأسرع مش بالكل.|Like noticing hospital visits double faster than the population: the service feels the faster growth, not the total.",
        "لأن معدل نمو الوفيات هو الرقم اللي بيحدد ضغط المستشفيات والمعاشات، وهو أسرع من نمو السكان.|Because the deaths growth rate is what drives hospital and pension pressure, and it is faster than population growth."),
  run: function () {
    var a = val("DEATHS", "EGY", EST), b = val("DEATHS", "EGY", Y1), n = Y1 - EST;
    var rd = Math.pow(b / a, 1 / n) - 1;
    var pa = val("POP", "EGY", EST), pb = val("POP", "EGY", Y1);
    var rp = Math.pow(pb / pa, 1 / n) - 1;
    return {
      html: figs([fAt("DEATHS", "EGY", EST, t("وفيات " + EST, "Deaths " + EST)), fAt("DEATHS", "EGY", Y1, t("وفيات " + Y1, "Deaths " + Y1)),
        fN(t("مضاعف الوفيات", "Deaths multiple"), b / a, t("مرة", "times"), 2),
        fN(t("معدل نمو الوفيات", "Deaths growth rate"), rd * 100, t("%/سنة", "%/year"), 2)]),
      f: "multiple = " + fmt(b, 1) + " ÷ " + fmt(a, 1) + " = " + fmt(b / a, 2) +
        "\ndeaths rate = (" + fmt(b, 1) + " ÷ " + fmt(a, 1) + ")^(1/" + n + ") − 1 = " + fmt(rd * 100, 2) + "% per year" +
        "\npopulation rate = " + fmt(rp * 100, 2) + "% per year",
      as: T("عدد الوفيات منشور ومتوقع، والمعدل المركب حساب هذا البرنامج على رقمين منشورين. الرقم بيتأثر بحجم الأجيال الكبيرة اللي بتوصل سن الشيخوخة.|The deaths count is published and projected; the compound rate is this app's arithmetic on two published values. It reflects the large cohorts now reaching old age."),
      cn: T("عدد الوفيات بيتضاعف " + fmt(b / a, 1) + " مرة بين " + EST + " و" + Y1 + "، بمعدل " + fmt(rd * 100, 2) + "% سنوياً، مقابل " + fmt(rp * 100, 2) + "% لنمو السكان. الوفيات بتنمو أسرع من السكان بـ " + fmt(rd / rp, 1) + " مرة، وده ضغط مباشر على الصحة والمعاشات.|Deaths multiply " + fmt(b / a, 1) + " times between " + EST + " and " + Y1 + ", at " + fmt(rd * 100, 2) + "% a year against " + fmt(rp * 100, 2) + "% for the population. Deaths grow " + fmt(rd / rp, 1) + " times faster than the population, which puts direct pressure on health care and pensions.")
    };
  }});

ana({ sec: "rev", inds: ["POP"],
  t: P("عتبة الـ200 مليون: السنة المتوقعة والمعدل المطلوب|The 200 million mark: the projected year and the rate it would take"),
  s: P("أول سنة متوقعة يوصل فيها الرقم لـ200 مليون، والمعدل اللي كان بيوصلها سنة 2050.|The first projected year the figure reaches 200 million, and the rate that would have reached it by 2050."),
  ex: X("بيدور على أول سنة يوصل فيها الرقم المنشور لـ200 مليون، ويحسب المعدل المطلوب للوصول المبكر.|It finds the first year the published figure reaches 200 million, then computes the rate needed to get there early.",
        "زي ما تحسب إمتى هتوصل لهدف شغلك بالوتيرة الحالية، وتقارنه بالوتيرة اللي كانت هتوصلك بدري.|Like working out when you will hit a work target at the current pace, and comparing it with the pace that would get you there early.",
        "لأن الفرق بين السنتين بيقول كام سنة ممكن تتوفر أو تتأخر بفعل معدل النمو.|Because the gap between the two years shows how many years growth can buy or lose."),
  run: function () {
    var hit = crossYear("POP", "EGY", 200000, PRJ);
    var base = val("POP", "EGY", EST), n = 2050 - EST;
    var need = Math.pow(200000 / base, 1 / n) - 1;
    return {
      html: figs([hit ? fYr2(t("سنة الوصول", "Year reached"), hit.y) : fYr2(t("سنة الوصول", "Year reached"), null),
        fN(t("الرقم في 2050", "Figure in 2050"), disp("POP", val("POP", "EGY", 2050)), t("مليون نسمة", "million people")),
        fN(t("معدل الوصول بحلول 2050", "Rate to reach it by 2050"), need * 100, t("%/سنة", "%/year"), 2),
        fN(t("سنين بعد 2050", "Years after 2050"), hit ? hit.y - 2050 : null, t("سنة", "years"), 0)]),
      f: "first y with POP(y) ≥ 200,000 = " + (hit ? hit.y : "not reached") +
        "\nrate to hit it by 2050 = (200,000 ÷ " + fmt(base, 1) + ")^(1/" + n + ") − 1 = " + fmt(need * 100, 2) + "%",
      as: T("الرقم 200 مليون عتبة افتراضية للتوضيح. الحساب على قيم المصدر المنشورة، ومفيش أي تعديل على المسار.|The 200 million mark is an illustrative threshold. The arithmetic uses published source values with no change to the path."),
      cn: hit ? T("مصر بتوصل 200 مليون سنة " + hit.y + " في السيناريو المتوسط. للوصول سنة 2050 كان محتاج معدل " + fmt(need * 100, 2) + "%، أي أسرع " + (2050 - hit.y) + " سنة من المسار المنشور.|Egypt reaches 200 million in " + hit.y + " under the medium variant. Reaching it by 2050 would have taken " + fmt(need * 100, 2) + "% a year, bringing it forward by " + (2050 - hit.y) + " years.") : T("الرقم ما وصلش 200 مليون داخل المدى.", "The figure does not reach 200 million inside the range.")
    };
  }});

ana({ sec: "rev", inds: ["DEATHS", "POP"],
  t: P("حساسية الوفيات في " + Y1 + " لمعدل نموها|Sensitivity of " + Y1 + " deaths to their own growth rate"),
  s: P("عدد الوفيات في " + Y1 + " لو نمو الوفيات استمر بمعدل 2050 بدل مساره المنشور.|Deaths in " + Y1 + " if the deaths count kept growing at the 2050 rate instead of its published path."),
  ex: X("بيحسب معدل نمو الوفيات بين " + EST + " و2050، ويطبقه ثابت لحد " + Y1 + "، ويقارن بالرقم المنشور.|It computes the deaths growth rate between " + EST + " and 2050, applies it unchanged to " + Y1 + ", and compares with the published figure.",
        "زي ما تسأل: لو عدد الحالات في العيادة كمل بنفس زيادة آخر 25 سنة، هيبقى كام بعد 50 سنة؟|Like asking: if the clinic's case count kept the growth of the last 25 years, where would it be in 50 years?",
        "لأنه بيكشف إذا كان المصدر بيفترض تباطؤاً في نمو الوفيات ولا استمراراً، والفرق بينهم كبير.|Because it reveals whether the source assumes a slowdown in deaths growth or a continuation, and the gap is large."),
  run: function () {
    var a = val("DEATHS", "EGY", EST), m = val("DEATHS", "EGY", 2050), n1 = 2050 - EST, n2 = Y1 - 2050;
    var g = Math.pow(m / a, 1 / n1) - 1;
    var flat = m * Math.pow(1 + g, n2);
    var un = val("DEATHS", "EGY", Y1);
    return {
      html: figs([fN(t("معدل الوفيات " + EST + "–2050", "Deaths rate " + EST + "–2050"), g * 100, t("%/سنة", "%/year"), 2),
        fN(t("بمعدل ثابت في " + Y1, "Constant rate in " + Y1), mln("DEATHS", flat), t("مليون حالة", "million deaths")),
        fN(t("توقع الأمم المتحدة", "UN projection"), mln("DEATHS", un), t("مليون حالة", "million deaths")),
        fN(t("الفرق", "Gap"), mln("DEATHS", flat - un), t("مليون حالة", "million deaths"))]),
      f: "g = (" + fmt(m, 1) + " ÷ " + fmt(a, 1) + ")^(1/" + n1 + ") − 1 = " + fmt(g * 100, 2) + "% per year\nflat(" + Y1 + ") = " + fmt(m, 1) + " × (1 + " + fmt(g, 4) + ")^" + n2 + " = " + fmt(flat, 1) + " thousand" +
        "\nUN(" + Y1 + ") = " + fmt(un, 1) + " thousand",
      as: T("ده حساب هذا البرنامج، مش سيناريو منشور. الوفيات الحقيقية بتتبع تركيبة الأعمار، والتركيبة بتتغير، فالمعدل الثابت تقريب خشن.|This is this app's arithmetic, not a published scenario. Real deaths follow the age structure, which keeps changing, so a constant rate is a rough approximation."),
      cn: T("لو نمو الوفيات استمر بمعدل " + fmt(g * 100, 2) + "% بعد 2050، كان العدد وصل " + fmt(mln("DEATHS", flat), 2) + " مليون حالة سنة " + Y1 + "، مقابل " + fmt(mln("DEATHS", un), 2) + " مليون في التوقع. التوقع بيفترض تباطؤاً واضحاً في نمو الوفيات بعد 2050.|If deaths kept growing at " + fmt(g * 100, 2) + "% after 2050, the count would reach " + fmt(mln("DEATHS", flat), 2) + " million in " + Y1 + " against " + fmt(mln("DEATHS", un), 2) + " million in the projection. The projection assumes a clear slowdown in deaths growth after 2050.")
    };
  }});
