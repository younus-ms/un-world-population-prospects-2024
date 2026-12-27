/* ============================================================================
   Part 2 — plain-language explanations.
   EX  : screens, charts, tables and controls.
   IEX : one explanation per indicator (what it measures, an analogy, where the
         number comes from, why it matters).
   Every entry is [Arabic, English] and both are written out in full.
   ========================================================================== */
var EX = {
"screen:overview": {
  what: ["الصفحة دي بتعرض أحدث رقم تقديري منشور لمصر في أربعة مؤشرات أساسية، وتحتها رسم بياني لسكان مصر من 1950 لـ 2100، وجدول يقول كل مؤشر بيغطي أي سنين وفيه كام سنة ناقصة.",
         "This screen shows Egypt's latest published estimate for four core indicators, then a chart of Egypt's population from 1950 to 2100, and a table that says which years each indicator covers and how many years are missing."],
  ana: ["زي لوحة عدادات عربية: كل عداد له اسم ووحدة قياس وتاريخ قراءة، مش رقم واحد مبهم في نص الصفحة.",
        "Like the dashboard of a car: every gauge has a name, a unit and a reading date, not one mysterious number in the middle of the page."],
  where: ["كل الأرقام من الأمم المتحدة — التوقعات السكانية العالمية 2024، السيناريو المتوسط. تحت كل كارت مكتوب كود المؤشر والسنة وهل الرقم تقدير ولا توقع.",
          "Every number comes from the United Nations World Population Prospects 2024, medium variant. Under each card the indicator code, the year and whether the value is an estimate or a projection are written out."],
  why: ["عشان تاخد صورة سريعة في نص دقيقة، وفي نفس الوقت تقدر تتأكد من أي رقم بنفسك من صفحة المصادر.",
        "So you get a quick picture in half a minute while still being able to check any number yourself on the sources screen."]
},
"screen:series": {
  what: ["الصفحة دي بتعرض المؤشر اللي تختاره سنة بسنة لأي مجموعة من الدول تحددها. الرسم بيوضح الشكل، والجدول بيعرض كل سنة برقمها، والفرق بين التقدير والتوقع باين في الرسم والجدول.",
         "This screen shows the indicator you pick year by year for any set of countries you choose. The chart shows the shape, the table gives every year with its value, and the difference between estimates and projections is visible in both."],
  ana: ["زي كشف حساب: الرسم بيوريك الاتجاه، والجدول بيوريك كل حركة بتاريخها. الاتنين من نفس البيانات.",
        "Like a bank statement: the chart shows the trend, the table shows every entry with its date. Both come from the same data."],
  where: ["من ملفات المصدر مباشرة بلا أي تعديل. لو المصدر مش ناشر رقم لسنة معينة، الخلية تبقى «—» والخط يقف عند السنة دي ويكمل بعدها؛ مش بنملأ الفراغ.",
          "Straight from the source files with no adjustment. If the source published no value for a year, the cell shows a dash and the line stops there and resumes after the gap; gaps are never filled."],
  why: ["الاتجاه أهم من رقم سنة واحدة. الرسم بيوريك هل المؤشر بيتحسن بسرعة ولا ببطء، والجدول بيديك الرقم اللي تنقله أو تحسب بيه.",
        "The trend matters more than a single year. The chart shows whether the indicator is moving quickly or slowly, and the table gives you the number to quote or compute with."]
},
"screen:compare": {
  what: ["نفس المؤشر في كل الدول المختارة جانب بعض في سنة واحدة تحددها. الرسم أفقي عشان الأسماء تتقرأ، والجدول تحتيه فيه الرقم وسنته وهل هو تقدير ولا توقع.",
         "The same indicator for every selected country side by side in the year you choose. The chart is horizontal so the names stay readable, and the table below gives the value, its year, and whether it is an estimate or a projection."],
  ana: ["زي ما تحط عربيات على ميزان واحد، كل واحدة بقراءتها، وتكتب جنب كل قراءة تاريخ القياس.",
        "Like putting several cars on one scale, each with its reading, and writing the date of each reading next to it."],
  where: ["من المصدر، مؤشر واحد لكل الدول، والسنة اللي تختارها. لو دولة معينة مش عندها رقم في السنة دي، بتظهر بشرطة ومش بتتحول لسنة تانية من غير ما تقول.",
          "From the source, one indicator for all countries, in the year you choose. If a country has no value in that year it appears with a dash rather than being silently moved to another year."],
  why: ["عشان تعرف موقع مصر الحقيقي بالنسبة لدول شبهها، بدل ما تشوف رقمها لوحده من غير مرجع.",
        "So you can see where Egypt really stands next to comparable countries instead of reading its number with no reference point."]
},
"screen:simulate": {
  what: ["القسم ده بياخد آخر رقم مقاس ويطبّق عليه معدل تغيير تختاره أنت، لسنين جاية. ده مش بيانات: ده حساب ظاهر بالمعادلة، ومكتوب عليه «محاكاة» في كل مكان، وجنبه توقع الأمم المتحدة نفسه للمقارنة.",
         "This section takes the latest measured value and applies a rate of change you choose, forward in time. It is not data: it is arithmetic with the formula shown, labelled a simulation everywhere, and set next to the UN's own projection for comparison."],
  ana: ["زي ما تحسب فلوسك في البنك بفايدة ثابتة: الرقم بتاعك أنت، مش كشف البنك. والكشف الأصلي جنبه عشان تشوف الفرق.",
        "Like working out your savings at a fixed interest rate: the result is your own arithmetic, not the bank's statement. The bank's statement is shown next to it so you can see the difference."],
  where: ["نقطة البداية رقم منشور من المصدر، والمعدل من اختيارك، والنتيجة حساب هذا البرنامج. توقع الأمم المتحدة مرسوم بخط منقّط منفصل لأنه رقم المصدر.",
          "The starting point is a published value, the rate is your choice, and the result is this app's own arithmetic. The UN projection is drawn as a separate dashed line because that one is the source's number."],
  why: ["عشان تشوف حساسية الرقم: لو النمو فضل زي ما هو، ولا لو نزل شوية، السكان يوصلوا كام؟ ده سؤال سياسات، والرقم اللي بيتغير بيه الجواب هو المعدل.",
        "So you can see the sensitivity of the number: if growth stays as it is, or falls a little, where does the population land? That is a policy question, and the rate is what changes the answer."]
},
"screen:analyses": {
  what: ["القسم ده فيه تحليلات مرقّمة، كل واحد بيحسب أرقام من البيانات المنشورة، ويعرض المعادلة اللي استخدمها، والافتراض اللي واقف عليه، وخلاصة مكتوبة بلغة عادية.",
         "This section holds numbered analyses. Each one computes figures from the published data, shows the formula it used, states the assumption behind it, and ends with a conclusion in plain language."],
  ana: ["زي تقرير محاسب: كل رقم وراه ورقة عمل فيها المعادلة والمدخلات، فتقدر تتحقق منه بدل ما تثق فيه على العميان.",
        "Like an accountant's report: every figure has a working paper behind it with the formula and the inputs, so you can check it instead of trusting it blindly."],
  where: ["كل الأرقام من المصدر المنشور؛ الحسابات (فروق، نسب، مراتب، ارتباطات) من هذا البرنامج ومعادلاتها مكتوبة في كل تحليل.",
          "Every input is a published value; the arithmetic (differences, shares, ranks, correlations) is this app's and its formula is printed in each analysis."],
  why: ["عشان الرقم لوحده مش معلومة. اللي بيفرق هو الرقم + وحدته + سنته + المعادلة اللي جابته + حدود اللي يقدر يقوله.",
        "Because a number on its own is not information. What matters is the number, its unit, its year, the formula that produced it, and the limits of what it can tell you."]
},
"screen:sources": {
  what: ["الصفحة دي بتقول المصدر بالضبط: مين نشره، أي إصدار، أي سيناريو، الملفات اللي اتنزلت وحجمها وبصمتها، الترخيص وشروطه، وتعريف كل مؤشر والعمود اللي جاء منه، وكام خانة ناقصة في كل مؤشر.",
         "This screen states the source exactly: who published it, which edition, which variant, the files that were downloaded with their size and checksum, the licence and its terms, the definition of every indicator and the column it came from, and how many cells are missing per indicator."],
  ana: ["زي الملصق على علبة دواء: المادة الفعالة، التركيز، الشركة، تاريخ الانتهاء، والتحذيرات. من غير الملصق مش عارف إيه اللي بتاخده.",
        "Like the label on a medicine box: the active ingredient, the strength, the maker, the expiry date and the warnings. Without the label you do not know what you are taking."],
  where: ["من صفحات المصدر الرسمية نفسها: صفحة التنزيل، وملف الترخيص المرافق لها، وتقرير المنهجية. الروابط مكتوبة صريحة.",
          "From the source's own official pages: the download page, the licence metadata that page serves, and the methodology report. The links are written out."],
  why: ["عشان تقدر تعيد نفس الأرقام بنفسك بعد سنة، وتعرف بالضبط إيه المسموح وإيه الممنوع في الاستخدام، وإيه اللي البيانات دي مش بتقوله.",
        "So you can reproduce the same numbers yourself a year from now, know exactly what is permitted and what is not, and know what these data do not say."]
},
"chart:line": {
  what: ["رسم خطي: المحور الأفقي سنين، والرأسي قيمة المؤشر بوحدته. الخط المتصل تقدير منشور، والخط المنقّط توقع. لو فيه فراغ في البيانات الخط بيقف ويرجع يكمل، مش بيوصل النقطتين.",
         "A line chart: years across the bottom, the indicator's value in its own unit up the side. A solid line is a published estimate, a dashed line is a projection. Where the data have a gap the line stops and restarts instead of joining across it."],
  ana: ["زي رسم الحرارة على مدار السنة: الخط المتصل قياسات فعّلية، والمنقّط توقع الأرصاد. لو الجهاز اتفصل يوم، الخط بيقف مش بيتخيل الرقم.",
        "Like a year of temperature readings: the solid line is what was measured, the dashed part is the forecast. If the sensor dropped out for a day the line stops rather than inventing the value."],
  where: ["القيم من المصدر كما هي. الحد الفاصل بين التقدير والتوقع مرسوم بخط رأسي عند 2023/2024 لأنه حد المصدر نفسه: 1950–2023 تقديرات و2024–2100 توقعات.",
          "The values are the source's own. The estimate/projection boundary is drawn at 2023/2024 because that is the source's own line: 1950–2023 are estimates, 2024–2100 are projections."],
  why: ["عشان ماتخلطش أبداً رقم اتقاس برقم متوقع. الخلط بينهم هو أشهر غلطة في قراءة أرقام السكان.",
        "So a measured number is never mistaken for a projected one. Mixing the two is the most common error in reading population figures."]
},
"chart:bars": {
  what: ["أعمدة أفقية: كل عمود دولة، وطوله قيمة المؤشر في السنة المكتوبة. الأسماء على الشمال عشان تتقرأ، والرقم مكتوب عند نهاية كل عمود.",
         "Horizontal bars: one bar per country, its length the indicator's value in the stated year. Names sit at the start of each bar and the value is written at its end."],
  ana: ["زي ما تصفّ طلبة على مسطرة واحدة بدل ما تقرا كل درجة لوحدها.",
        "Like lining a class up against one ruler instead of reading each score on its own."],
  where: ["من المصدر، مؤشر واحد وسنة واحدة لكل الدول. مفيش ترتيب بيغيّر الأرقام؛ الترتيب مجرد عرض.",
          "From the source, one indicator and one year for every country. Sorting only changes the display, never the values."],
  why: ["المقارنة هي اللي بتدي الرقم معنى. «24 سنة» مش كتير ولا قليل إلا لما تشوف الدول التانية جنبه.",
        "Comparison is what gives a number meaning. \"24 years\" is neither high nor low until the other countries sit next to it."]
},
"ctl:indicator": {
  what: ["قائمة المؤشرات المتاحة. كل مؤشر بوحدته، والمؤشرات اللي بتتقاس بالألف بتظهر هنا بوحدة المصدر نفسه.",
         "The list of available indicators. Each carries its own unit, and indicators the source publishes in thousands keep that unit."],
  ana: ["زي ما تختار العمود اللي تقراه في جدول كبير.",
        "Like choosing which column of a large table to read."],
  where: ["كل مؤشر مربوط بعمود واحد في ملف المصدر، والعمود مكتوب في صفحة المصادر.",
          "Every indicator maps to one column of the source file, and that column is named on the sources screen."],
  why: ["عشان تعرف بالضبط إيه اللي بتقيسه، بدل ما تفترض إن كل الأرقام عن نفس الحاجة.",
        "So you know exactly what is being measured instead of assuming every number means the same thing."]
},
"ctl:countries": {
  what: ["أزرار الدول. كل زر بيضيف أو يشيل دولة من الرسم والجدول. مصر محددة دايماً في البداية، ومعاها مجموعة المقارنة المستخدمة في المشاريع المشابهة.",
         "Country buttons. Each one adds or removes a country from the chart and the table. Egypt starts selected, together with the peer set used in the sibling projects."],
  ana: ["زي ما تختار مين يقعد على الطربيزة: اللي تختاره هو اللي هتشوف أرقامه.",
        "Like choosing who sits at the table: whoever you pick is whose numbers you see."],
  where: ["قائمة الدول ثابتة في البرنامج: مصر، ومجموعة المقارنة، ثم دول الجوار. الأرقام من المصدر لكل دولة على حدة.",
          "The country list is fixed in the app: Egypt, the peer set, then neighbouring countries. Values come from the source country by country."],
  why: ["عشان تقدر تحط مصر في سياقها الإقليمي في ثانية، من غير ما تدور على أرقام كل دولة لوحدها.",
        "So you can put Egypt in its regional context in a second without hunting down each country's figures separately."]
},
"ctl:yearrange": {
  what: ["سنين البداية والنهاية للرسم. بتغيّر المدى المعروض بس، مش الأرقام.",
         "The first and last year drawn. This changes the window shown, not the values."],
  ana: ["زي ما تقرّب على جزء من خريطة.",
        "Like zooming into part of a map."],
  where: ["المدى الكامل المتاح هو 1950–2100، وده كل اللي المصدر بينشره.",
          "The full range available is 1950–2100, which is everything the source publishes."],
  why: ["فترة طويلة بتوضح الاتجاه، وفترة قصيرة بتوضح التفاصيل. الاتنين محتاجين.",
        "A long window shows direction, a short one shows detail. You need both."]
},
"ctl:year": {
  what: ["السنة اللي بتتقارن فيها الدول. السنين لغاية 2023 تقديرات، واللي بعدها توقعات، والبرنامج بيقولك أي واحدة بتقراها.",
         "The year the countries are compared in. Years up to 2023 are estimates, later years are projections, and the app tells you which one you are reading."],
  ana: ["زي ما تختار تاريخ معين من كشف حساب وتقارن فيه كل الحسابات.",
        "Like picking one date from a statement and comparing every account on that date."],
  where: ["من المصدر. لو المؤشر مش منشور لدولة في السنة دي، الخلية بتظهر بشرطة.",
          "From the source. If the indicator is not published for a country in that year the cell shows a dash."],
  why: ["المقارنة في سنة واحدة بس هي اللي عادلة؛ كل دولة في سنة مختلفة بيبقى مقارنة مش مضبوطة.",
        "Only a single-year comparison is fair; comparing each country in a different year is not a like-for-like comparison."]
},
"ctl:rate": {
  what: ["المعدل السنوي اللي بتطبقه المحاكاة على المؤشر. النسبة اللي تكتبها هي اللي بتحدد شكل المنحنى.",
         "The annual rate the simulation applies to the indicator. The percentage you type is what shapes the curve."],
  ana: ["زي ما تحدد فايدة البنك بنفسك وتشوف الفلوس هتبقى كام بعد عشر سنين.",
        "Like setting the bank's interest rate yourself and seeing what the money becomes in ten years."],
  where: ["المعدل من اختيارك أنت، مش من المصدر. المصدر ليه مساره الخاص المرسوم جنبه.",
          "The rate is your choice, not the source's. The source has its own path, drawn next to it."],
  why: ["عشان تشوف بأم عينك إن الجواب بيتغير بالكامل لما المعدل يتغير بنقطة واحدة.",
        "So you can see for yourself that the answer changes completely when the rate moves by one point."]
},
"ctl:horizon": {
  what: ["السنة اللي المحاكاة بتقف عندها.",
         "The year the simulation runs to."],
  ana: ["زي ما تحدد ميعاد السفر وتشوف الطريق لغاية هناك.",
        "Like fixing a destination date and looking at the road up to it."],
  where: ["المدى المتاح للعرض هو مدى المصدر نفسه: لغاية 2100.",
          "The available range is the source's own: up to 2100."],
  why: ["كل ما الأفق أبعد، كل ما الافتراض «معدل ثابت» بيبقى أضعف، ولازم تقول ده صريح.",
        "The further the horizon, the weaker a \"constant rate\" assumption becomes, and that has to be said plainly."]
},
"tbl:series": {
  what: ["جدول سنوي: أول عمود السنة، وبعده عمود لكل دولة مختارة. كل خلية رقم منشور أو شرطة لو الرقم مش منشور.",
         "A year-by-year table: the year in the first column, then one column per selected country. Each cell is a published value or a dash where none was published."],
  ana: ["زي دفتر حسابات: كل سنة في سطر، تقدر تشاور على رقم واحد بالعين.",
        "Like a ledger: one row per year, so you can point at a single value by eye."],
  where: ["من المصدر مباشرة. السنة والوحدة مكتوبين في رأس الجدول.",
          "Straight from the source. The year and unit are in the table header."],
  why: ["الرسم بيوضح الشكل، والجدول هو اللي تنقل منه رقم بالضبط. الاتنين لازم يكونوا موجودين.",
        "The chart shows the shape; the table is what you copy an exact number from. Both have to be there."]
},
"tbl:compare": {
  what: ["جدول المقارنة: كل دولة في سطر، ومعاها القيمة والسنة وهل الرقم تقدير ولا توقع، وكام سنة متاحة للمؤشر ده في الدولة دي.",
         "The comparison table: one row per country with the value, its year, whether it is an estimate or a projection, and how many years the indicator covers for that country."],
  ana: ["زي قائمة مراجعة: كل بند وقراءته وتاريخه.",
        "Like a checklist: each item with its reading and its date."],
  where: ["من المصدر. عدد السنين المتاحة محسوب من البيانات نفسها عشان تشوف لو فيه فراغات.",
          "From the source. The count of available years is computed from the data itself so you can see whether there are gaps."],
  why: ["عشان تعرف لو الرقم مبني على سلسلة كاملة ولا على سنة واحدة بس.",
        "So you know whether a value rests on a full series or on a single year."]
},
"ana:figs": {
  what: ["صناديق الأرقام: كل صندوق فيه اسم الرقم، قيمته، وحدته، وتحته سطر بيقول المؤشر والسنة ومصدره.",
         "The figure boxes: each holds the name of the number, its value, its unit, and a line underneath naming the indicator, the year and the source."],
  ana: ["زي بطاقة قياس على جهاز: القراءة والوحدة وتاريخ القياس في مكان واحد.",
        "Like a gauge card on a machine: the reading, the unit and the reading date in one place."],
  where: ["القيمة محسوبة في هذا التحليل من أرقام المصدر، والسطر الصغير بيقول من أي مؤشر وأي سنة.",
          "The value is computed in this analysis from source figures, and the small line says from which indicator and which year."],
  why: ["عشان أي رقم في التقرير تقدر ترجعه لمصدره في ثانية.",
        "So any figure in the report can be traced back to its source in a second."]
},
"ana:formula": {
  what: ["المعادلة المكتوبة بالحرف اللي اتستخدمت في الحساب، بالأرقام الحقيقية اللي دخلت فيها.",
         "The formula used, written out literally, with the real numbers that went into it."],
  ana: ["زي ورقة العمل في المحاسبة: الطرح والناتج مكتوبين، مش مخفيين.",
        "Like a working paper in accounting: the subtraction and the result are written down, not hidden."],
  where: ["المعادلة من هذا البرنامج، والمدخلات أرقام المصدر. مفيش خطوة مخفية.",
          "The formula is this app's; the inputs are the source's values. No step is hidden."],
  why: ["لو المعادلة مش مكتوبة، الرقم بيبقى رأي. لما تتكتب، تقدر تعترض على الطريقة نفسها.",
        "Without a formula a figure is an opinion. Written out, you can disagree with the method itself."]
},
"badge:proj": {
  what: ["وسم بيقول إن الرقم ده توقع، مش تقدير. السنين 2024 وطالع كلها توقعات في سيناريو متوسط.",
         "A tag saying the value is a projection, not an estimate. Every year from 2024 on is a projection under the medium variant."],
  ana: ["زي علامة «تقديري» على فاتورة الكهرباء: الرقم متوقع مش مقروء من العداد.",
        "Like the word \"estimated\" on a utility bill: the figure is modelled, not read off the meter."],
  where: ["حدود التقدير/التوقع من المصدر نفسه: 1950–2023 تقديرات، 2024–2100 توقعات.",
          "The estimate/projection boundary is the source's own: 1950–2023 estimates, 2024–2100 projections."],
  why: ["التوقع بيعتمد على افتراضات عن الخصوبة والوفاة والهجرة. لو الافتراضات اتغيرت، الرقم بيتغير.",
        "A projection rests on assumptions about fertility, mortality and migration. If the assumptions move, the number moves."]
}
};

/* ---------- per-indicator explanations ---------- */
var IEX = {
POP: {
  what: ["إجمالي عدد السكان في 1 يوليو من السنة، بالألف كما ينشره المصدر.",
         "The total number of people on 1 July of the year, in thousands as the source publishes it."],
  ana: ["زي عدد السكان اللي في تعداد، بس لسنة معينة ومحددة التاريخ.",
        "Like the count from a census, but for one named year on a fixed date."],
  where: ["عمود TPopulation1July في ملف المؤشرات الديموغرافية. لغاية 2023 تقدير، ومن 2024 توقع.",
          "The TPopulation1July column of the demographic indicators file. Up to 2023 an estimate, from 2024 a projection."],
  why: ["هو الرقم اللي بيتبني عليه كل حاجة تانية: نصيب الفرد، والإسكان، والمدارس، والمياه.",
        "It is the denominator behind per-person figures, housing, schools and water."]
},
POPJAN: {
  what: ["إجمالي السكان في 1 يناير من السنة، بنفس وحدة المصدر (بالألف).",
         "Total population on 1 January of the year, in the source's unit (thousands)."],
  ana: ["نفس عداد السكان لكن مقروء في أول السنة بدل نصها.",
        "The same population counter read at the start of the year instead of mid-year."],
  where: ["عمود TPopulation1Jan. الفرق بينه وبين رقم 1 يوليو هو نصف سنة من النمو تقريباً.",
          "The TPopulation1Jan column. Its difference from the 1 July figure is roughly half a year of growth."],
  why: ["بعض الجهات بتستخدم 1 يناير في حساباتها، فمهم تعرف أي تاريخ بتقارن بيه.",
        "Some institutions work from 1 January, so it matters which date you are comparing against."]
},
POPM: {
  what: ["عدد الذكور في 1 يوليو من السنة.",
         "The number of males on 1 July of the year."],
  ana: ["نص السكان الذكوري، مقروء لوحده.",
        "The male half of the population, read on its own."],
  where: ["عمود TPopulationMale1July. مع عمود الإناث بيكوّنوا الإجمالي.",
          "The TPopulationMale1July column. With the female column it adds up to the total."],
  why: ["الفرق بين الذكور والإناث بيشرح جزء من سوق العمل والزواج والهجرة.",
        "The male–female difference explains part of what happens in the labour market, marriage and migration."]
},
POPF: {
  what: ["عدد الإناث في 1 يوليو من السنة.",
         "The number of females on 1 July of the year."],
  ana: ["نص السكان الأنثوي، مقروء لوحده.",
        "The female half of the population, read on its own."],
  where: ["عمود TPopulationFemale1July. مع عمود الذكور بيكوّنوا الإجمالي.",
          "The TPopulationFemale1July column. With the male column it adds up to the total."],
  why: ["عدد الإناث في سن الإنجاب هو اللي بيحدد عدد المواليد بعدين، مش معدل الخصوبة لوحده.",
        "The number of women of childbearing age is what sets future births, not the fertility rate alone."]
},
DENS: {
  what: ["عدد السكان مقسوماً على مساحة الدولة بالكيلومتر المربع.",
         "Population divided by the country's area in square kilometres."],
  ana: ["زي ما تحسب كام واحد في شقة: نفس عدد السكان في مساحة أصغر بيبقى زحمة أكتر.",
        "Like counting how many people share a flat: the same number in a smaller space is more crowded."],
  where: ["عمود PopDensity، محسوب من المصدر على مساحة الدولة الكلية، بما فيها الصحراء غير المأهولة.",
          "The PopDensity column, computed by the source over the country's total area, including uninhabited desert."],
  why: ["بيوضح الضغط على الأرض، بس لازم تفتكر إن المساحة الكلية بتخفي إن الناس عايشين على شريط صغير.",
        "It shows pressure on land, but the total-area denominator hides the fact that people live on a narrow strip of it."]
},
SEXR: {
  what: ["عدد الذكور لكل 100 أنثى في نفس السنة.",
         "The number of males per 100 females in the same year."],
  ana: ["ميزان بين الجنسين: 100 معناها تعادل، وأعلى من 100 معناها ذكور أكتر.",
        "A balance between the sexes: 100 is parity, above 100 means more males."],
  where: ["عمود PopSexRatio. بينعكس في الخليج بفعل العمالة الوافدة، وفي مصر بفعل الهجرة.",
          "The PopSexRatio column. It swings in the Gulf because of migrant labour, and in Egypt because of migration."],
  why: ["انحراف الرقم عن 100 بيقول حاجة عن الهجرة أو عن التركيبة العمرية، مش عن «طبيعة» السكان.",
        "A departure from 100 says something about migration or age structure, not about the \"nature\" of a population."]
},
MEDAGE: {
  what: ["العمر اللي نص السكان أصغر منه ونصهم أكبر منه.",
         "The age that splits the population in half: half are younger, half are older."],
  ana: ["زي ما تقف في طابور طويل وتدور على الشخص اللي في النص بالظبط: عمره هو العمر الوسيط.",
        "Like standing in a long queue and finding the person exactly in the middle: their age is the median age."],
  where: ["عمود MedianAgePop، محسوب من التوزيع العمري الكامل لكل سنة.",
          "The MedianAgePop column, computed from the full age distribution for each year."],
  why: ["هو أسرع مؤشر بيقول إن المجتمع بيشيب: بيرتفع حتى لو عدد السكان ثابت.",
        "It is the quickest signal that a society is ageing: it rises even when the population stops growing."]
},
GROW: {
  what: ["نسبة الزيادة السنوية في عدد السكان، في المية، محسوبة من فرق السكان بين سنة واللي قبلها.",
         "The annual percentage increase in population, computed from the change between one year and the year before."],
  ana: ["زي عداد سرعة العربية: مش المسافة اللي قطعتها، لكن السرعة اللي ماشي بيها دلوقتي.",
        "Like a car's speedometer: not the distance covered, but how fast you are going now."],
  where: ["عمود PopGrowthRate. بيشمل المواليد والوفيات وصافي الهجرة مع بعض.",
          "The PopGrowthRate column. It includes births, deaths and net migration together."],
  why: ["معدل 1% معناه إن السكان بيتضاعفوا كل ~70 سنة؛ النزول من 2% لـ 1% بيغيّر كل حساب طويل المدى.",
        "A rate of 1% doubles a population in about 70 years; falling from 2% to 1% changes every long-run calculation."]
},
NAT: {
  what: ["المواليد ناقص الوفيات في السنة، بالألف. مش بيشمل الهجرة.",
         "Births minus deaths in the year, in thousands. Migration is not included."],
  ana: ["زي ميزان العيادة: اللي اتولد ناقص اللي مات، من غير اللي دخل ولا خرج من البلد.",
        "Like a clinic's ledger: births in minus deaths out, ignoring anyone who entered or left the country."],
  where: ["عمود NatChange. الفرق بينه وبين التغير الكلي في السكان هو صافي الهجرة.",
          "The NatChange column. Its difference from total population change is net migration."],
  why: ["التغير الطبيعي هو المحرك الأساسي لأي بلد كبير؛ الهجرة بتبقى ملح، مش الأصل.",
        "Natural change is the main engine for a large country; migration is the seasoning, not the dish."]
},
NATRT: {
  what: ["التغير الطبيعي لكل 1000 نسمة في السنة، عشان تقدر تقارن دول بأحجام مختلفة.",
         "Natural change per 1,000 people in the year, so countries of different sizes can be compared."],
  ana: ["زي ما تحول الأمتار لكيلومترات عشان تقارن مسافتين.",
        "Like converting metres to kilometres so two distances can be compared."],
  where: ["عمود NatChangeRT، محسوب من المصدر.",
          "The NatChangeRT column, computed by the source."],
  why: ["الرقم المطلق للدولة الكبيرة بيبقى كبير دايماً؛ المعدل هو اللي بيقول النمو سريع ولا بطيء.",
        "A large country always has a large absolute number; the rate is what says whether growth is fast or slow."]
},
POPCHG: {
  what: ["التغير السنوي الكلي في عدد السكان، بالألف: التغير الطبيعي زائد صافي الهجرة.",
         "The total annual change in population, in thousands: natural change plus net migration."],
  ana: ["زي صافي الحساب في البنك بعد ما تضيف وتخصم كل الحركات.",
        "Like the closing balance after adding and subtracting every movement."],
  where: ["عمود PopChange، ولازم يساوي NatChange + NetMigrations.",
          "The PopChange column, which must equal NatChange + NetMigrations."],
  why: ["بيفضح الحالات اللي الهجرة فيها بتغطي فرق المواليد، أو بتعكسه.",
        "It exposes the cases where migration covers the birth–death gap, or reverses it."]
},
DOUB: {
  what: ["عدد السنين اللي السكان محتاجينها ليتضاعفوا لو المعدل الحالي فضل ثابت.",
         "The number of years the population needs to double if the current rate stayed constant."],
  ana: ["زي ما تسأل: لو الفلوس بتزيد 2% كل سنة، هتحتاج كام سنة لتبقى الضعف؟",
        "Like asking: if the money grows 2% a year, how long until it doubles?"],
  where: ["عمود DoublingTime. فاضي في السنين اللي النمو فيها صفر أو سالب، لأن التضاعف مش بيحصل؛ الفراغ ده معناه «مش منطبق»، مش «ناقص».",
          "The DoublingTime column. It is empty for years where growth is zero or negative, because doubling does not occur; that empty cell means \"not applicable\", not \"missing\"."],
  why: ["بيخلي سرعة النمو محسوسة: معدل 1% معناه تضاعف في ~70 سنة، وده رقم يفهمه أي حد.",
        "It makes a growth rate tangible: 1% means a doubling in about 70 years, a number anyone can picture."]
},
BIRTHS: {
  what: ["عدد المواليد في السنة، بالألف.",
         "The number of births in the year, in thousands."],
  ana: ["زي عداد المواليد في مستشفى، بس على مستوى البلد كله.",
        "Like a maternity ward's counter, scaled to the whole country."],
  where: ["عمود Births، محسوب من معدلات الخصوبة حسب العمر وعدد النساء في كل عمر.",
          "The Births column, computed from age-specific fertility rates and the number of women at each age."],
  why: ["عدد المواليد هو اللي بيحدد حجم المدارس والمستشفيات بعد 6 و60 سنة، وبيتأثر بعدد الأمهات أكتر من معدل الخصوبة.",
        "Births set the size of schools in 6 years and of hospitals in 60, and they follow the number of mothers more than the fertility rate."]
},
CBR: {
  what: ["عدد المواليد لكل 1000 نسمة في السنة.",
         "Births per 1,000 people in the year."],
  ana: ["زي ما تقول: من كل ألف واحد في البلد، كام طفل اتولد السنة دي.",
        "Like saying: out of every thousand people in the country, how many babies were born this year."],
  where: ["عمود CBR، مقسوم على إجمالي السكان، فبيتأثر بتركيبة السكان مش بالخصوبة بس.",
          "The CBR column, divided by the total population, so it reflects the age structure and not fertility alone."],
  why: ["سهل الحساب، بس مضلل: لو عدد كبار السن زاد، المعدل بينزل حتى لو كل أم بتولد نفس العدد.",
        "Easy to compute but easy to misread: as older people become a bigger share, the rate falls even if each mother has the same number of children."]
},
TFR: {
  what: ["متوسط عدد الأطفال اللي بتخلفهم المرأة لو عاشت لعمر انتهاء الخصوبة بالمعدلات الحالية.",
         "The average number of children a woman would have if she lived through her childbearing years at today's age-specific rates."],
  ana: ["زي ما تسأل: لو كل أم في البلد خلفت بنفس معدل النهارده، كل واحدة هتخلص بكام طفل؟",
        "Like asking: if every mother in the country kept today's pattern, how many children would each finish with?"],
  where: ["عمود TFR، محسوب من معدلات الخصوبة حسب العمر. رقم افتراضي لمرأة «افتراضية»، مش عدد أطفال أسرة حقيقية.",
          "The TFR column, computed from age-specific fertility rates. It describes a synthetic woman, not the children of any real family."],
  why: ["2.1 هو مستوى الإحلال تقريباً. النزول تحته معناه إن الأجيال هتبدأ تقل بعد فترة، حتى لو السكان لسه بيكبروا.",
        "About 2.1 is replacement level. Below it, generations start shrinking after a lag, even while the total population is still growing."]
},
NRR: {
  what: ["متوسط عدد البنات اللي بتوصل لسن الأمومة لكل امرأة، بعد حساب الوفاة.",
         "The average number of daughters a woman leaves who survive to childbearing age, after allowing for mortality."],
  ana: ["زي TFR بس بيعد البنات اللي هيعيشوا ويكبروا، مش كل المواليد.",
        "Like the TFR but counting only daughters who survive and grow up, not every birth."],
  where: ["عمود NRR. الرقم 1 هو التعادل: كل جيل بيخلف نفسه بالظبط.",
          "The NRR column. A value of 1 is exact replacement: each generation replaces itself."],
  why: ["هو أدق من TFR في سؤال «هل الجيل الجديد هيبقى أكبر ولا أصغر؟» لأنه بياخد الوفاة في الحساب.",
        "It answers \"will the next generation be bigger or smaller?\" more accurately than the TFR because it accounts for mortality."]
},
DEATHS: {
  what: ["عدد الوفيات في السنة، بالألف.",
         "The number of deaths in the year, in thousands."],
  ana: ["زي سجل الوفيات في الأحوال المدنية، مجموع على مستوى البلد.",
        "Like the civil registry's death records, totalled for the country."],
  where: ["عمود Deaths، محسوب من معدلات الوفاة حسب العمر وعدد الناس في كل عمر.",
          "The Deaths column, computed from age-specific mortality rates and the number of people at each age."],
  why: ["عدد الوفيات بيرتفع مع الشيب حتى لو الصحة بتتحسن، لأن عدد كبار السن نفسه بيزيد.",
        "Deaths rise as a population ages even when health improves, because there are simply more old people."]
},
CDR: {
  what: ["عدد الوفيات لكل 1000 نسمة في السنة.",
         "Deaths per 1,000 people in the year."],
  ana: ["زي ما تقول: من كل ألف واحد، كام واحد اتوفى السنة دي.",
        "Like saying: out of every thousand people, how many died this year."],
  where: ["عمود CDR، مقسوم على إجمالي السكان. لاحظ إنه بيرتفع في الدول الشايبة رغم تحسن الصحة.",
          "The CDR column, divided by total population. Note that it rises in ageing countries even as health improves."],
  why: ["بيبان بسيط لكنه مضلل: بيقيس تركيبة السكان بقدر ما يقيس الصحة.",
        "It looks simple but misleads: it measures the age structure as much as it measures health."]
},
LEX: {
  what: ["عدد السنين اللي يتوقعها المولود يعيشها لو مر بمعدلات الوفاة الحالية طول عمره.",
         "The number of years a newborn would live if they went through today's age-specific death rates for their whole life."],
  ana: ["زي ما تقول: الطفل اللي اتولد النهارده، لو الظروف فضلت زي ما هي، هيعيش لحد كام سنة في المتوسط؟",
        "Like asking: the baby born today, if conditions stayed as they are, what age would they reach on average?"],
  where: ["عمود LEx. رقم افتراضي عن جدول حياة السنة دي، مش عن أشخاص حقيقيين ولا عن عمر أقصى.",
          "The LEx column. It is a period life-table figure for this year, not about real individuals and not a maximum lifespan."],
  why: ["أهم مؤشر مفرد لصحة السكان، لأنه بيلخص الوفاة في كل الأعمار في رقم واحد.",
        "The single most useful summary of a population's health, because it folds mortality at every age into one number."]
},
LEXM: {
  what: ["نفس متوسط العمر المتوقع، لكن للذكور فقط.",
         "Life expectancy at birth for males only."],
  ana: ["زي نفس الرقم بس على نص السكان.",
        "The same measure applied to half the population."],
  where: ["عمود LExMale.",
          "The LExMale column."],
  why: ["الفرق بين الذكور والإناث بيقول حاجة عن أسباب الوفاة: إصابات وعمل وسلوك عند الرجال، وأسباب أطول أجلاً عند النساء.",
        "The male–female gap says something about causes of death: injuries, work and behaviour among men, longer-acting causes among women."]
},
LEXF: {
  what: ["نفس متوسط العمر المتوقع، لكن للإناث فقط.",
         "Life expectancy at birth for females only."],
  ana: ["زي نفس الرقم بس على نص السكان.",
        "The same measure applied to half the population."],
  where: ["عمود LExFemale.",
          "The LExFemale column."],
  why: ["الفرق بين الإناث والذكور مؤشر على جودة الرعاية الصحية في سن الإنجاب وعلى العنف والإصابات.",
        "The female–male gap reflects the quality of health care in the childbearing years as well as violence and injuries."]
},
LE15: {
  what: ["عدد السنين الإضافية اللي يتوقعها من وصل 15 سنة.",
         "The additional years a 15-year-old is expected to live."],
  ana: ["زي ما تسأل واحد عنده 15 سنة: متوقع تعيش كام سنة كمان؟",
        "Like asking a 15-year-old: how many more years can you expect?"],
  where: ["عمود LE15، محسوب من نفس جدول الحياة لكن من سن 15.",
          "The LE15 column, from the same life table but starting at age 15."],
  why: ["بيعزل الوفاة في الطفولة؛ الفرق بينه وبين LEx بيقول كم سنة بتضيع قبل سن 15.",
        "It isolates childhood mortality: the gap between it and LEx says how many years are lost before age 15."]
},
LE65: {
  what: ["عدد السنين الإضافية اللي يتوقعها من وصل 65 سنة.",
         "The additional years a 65-year-old is expected to live."],
  ana: ["زي ما تسأل جدّك عنده 65: لسه متوقع تعيش كام سنة؟",
        "Like asking a 65-year-old grandparent: how many more years are expected?"],
  where: ["عمود LE65، من نفس جدول الحياة لكن من سن 65.",
          "The LE65 column, from the same life table but starting at 65."],
  why: ["هو الرقم اللي بيحدد كلفة المعاشات: كم سنة معاش هتتدفع فعلاً لكل متقاعد.",
        "It is the number behind pension cost: how many years of pension each retiree actually draws."]
},
LE80: {
  what: ["عدد السنين الإضافية اللي يتوقعها من وصل 80 سنة.",
         "The additional years an 80-year-old is expected to live."],
  ana: ["زي ما تسأل واحد عنده 80: متوسط السنين الباقية كام؟",
        "Like asking an 80-year-old: what is the average number of years left?"],
  where: ["عمود LE80، من نفس جدول الحياة لكن من سن 80.",
          "The LE80 column, from the same life table but starting at 80."],
  why: ["مع زيادة أعداد الثمانينيين، الرقم ده بيحدد حجم الرعاية طويلة الأمد المطلوبة.",
        "As the number of people over 80 grows, this figure sets the size of the long-term care need."]
},
IMR: {
  what: ["عدد وفيات الأطفال تحت سنة لكل 1000 مولود حي في السنة.",
         "Deaths of children under one year per 1,000 live births in the year."],
  ana: ["من كل ألف طفل بيتولدوا، كام واحد مش بيكمل السنة الأولى.",
        "Out of every thousand babies born, how many do not reach their first birthday."],
  where: ["عمود IMR. مع Q5 بيكوّنوا صورة وفاة الأطفال: الأولى عن السنة الأولى، والتانية عن الخمس سنين.",
          "The IMR column. Together with Q5 it gives the child-mortality picture: the first covers the first year, the second the first five."],
  why: ["من أحساس المؤشرات على جودة الصحة والمياه والتغذية، وبينزل بسرعة لما الخدمات تتحسن.",
        "One of the most sensitive measures of health care, water and nutrition, and it falls quickly when services improve."]
},
Q5: {
  what: ["احتمال وفاة الطفل قبل ما يكمل خمس سنين، لكل 1000 مولود حي.",
         "The probability that a child dies before reaching age five, per 1,000 live births."],
  ana: ["من كل ألف طفل، كام واحد مش بيكمل عيد ميلاده الخامس.",
        "Out of every thousand children, how many do not reach a fifth birthday."],
  where: ["عمود Q5، محسوب من معدلات وفاة الأطفال حسب العمر.",
          "The Q5 column, computed from age-specific child mortality rates."],
  why: ["هو مؤشر التنمية المستدامة الرسمي لوفاة الأطفال، وأي تغيير فيه بيبان في متوسط العمر بعد سنين.",
        "It is the official child-survival indicator in the SDGs, and a change here shows up in life expectancy years later."]
},
Q0060: {
  what: ["احتمال إن واحد عنده 15 سنة يموت قبل ما يكمل 60، لكل 1000.",
         "The probability that a 15-year-old dies before reaching 60, per 1,000."],
  ana: ["من كل ألف شاب عنده 15 سنة، كام واحد مش بيكمل الستين.",
        "Out of every thousand 15-year-olds, how many do not reach 60."],
  where: ["عمود Q0060. بيركز على وفاة الكبار في سن العمل، مش الأطفال.",
          "The Q0060 column. It focuses on adult deaths in working age, not children."],
  why: ["بيقول حاجة عن الإصابات وأمراض القلب والسرطان، وده اللي بيأثر على الأسر اللي بتفقد عائلها.",
        "It speaks to injuries, heart disease and cancer, the deaths that take a family's earner."]
},
INFDEATHS: {
  what: ["عدد وفيات الأطفال تحت سنة في السنة، بالألف.",
         "The number of deaths of children under one year in the year, in thousands."],
  ana: ["نفس معدل وفيات الرضع بس مضروب في عدد المواليد، فبيطلع عدد حالات فعلي.",
        "The infant mortality rate multiplied by the number of births, which gives an actual count of cases."],
  where: ["عمود InfantDeaths.",
          "The InfantDeaths column."],
  why: ["المعدل بيقول النسبة، والعدد بيقول كام أسرة فعلاً؛ الاتنين بيفيدوا في قرارات مختلفة.",
        "The rate gives the proportion, the count gives how many families; the two inform different decisions."]
},
U5DEATHS: {
  what: ["عدد وفيات الأطفال دون الخامسة في السنة، بالألف.",
         "The number of deaths of children under five in the year, in thousands."],
  ana: ["زي عداد في مستشفى أطفال، بس على مستوى البلد كله.",
        "Like a children's hospital's counter, scaled to the whole country."],
  where: ["عمود Under5Deaths.",
          "The Under5Deaths column."],
  why: ["بيخلي حجم المشكلة محسوس: النسبة الصغيرة على عدد مواليد كبير بتطلع آلاف حالات.",
        "It makes the scale of the problem tangible: a small rate against a large birth cohort is thousands of cases."]
},
MIG: {
  what: ["صافي الهجرة في السنة: الوافدون ناقص المغادرون، بالألف. الرقم السالب معناه خروج صافي.",
         "Net migration in the year: arrivals minus departures, in thousands. A negative number is net outflow."],
  ana: ["زي ما تعد اللي دخلوا البلد واللي سابوها في سنة، والفرق بينهم هو الرقم.",
        "Like counting who entered the country and who left in a year; the difference is the figure."],
  where: ["عمود NetMigrations، وهو تقدير من المصدر لغاية 2023 وتوقع بعده.",
          "The NetMigrations column, an estimate by the source up to 2023 and a projection after."],
  why: ["في دول الخليج الهجرة بتفسر معظم النمو، وفي مصر بتفسر جزءاً صغيراً، ومهم تعرف أي حالة أنت فيها.",
        "In the Gulf, migration explains most growth; in Egypt only a small part. It matters which case you are in."]
},
MIGRT: {
  what: ["صافي الهجرة لكل 1000 نسمة في السنة.",
         "Net migration per 1,000 people in the year."],
  ana: ["نفس رقم الهجرة لكن مقسوم على حجم السكان عشان تقدر تقارن دول بأحجام مختلفة.",
        "The same migration figure divided by population so countries of different sizes can be compared."],
  where: ["عمود CNMR (معدل صافي الهجرة الخام) في ملف المصدر.",
          "The CNMR column (crude net migration rate) in the source file."],
  why: ["الدولة الصغيرة ممكن يبقى عندها رقم هجرة صغير بالعدد لكن ضخم بالنسبة لسكانها.",
        "A small country can have a small absolute migration number that is huge relative to its population."]
},
A014: {
  what: ["عدد السكان من سن 0 لـ 14 سنة، وهو مجموع الفئات الخمسية الثلاث الأولى من ملف الأعمار.",
         "The population aged 0 to 14, the sum of the first three five-year age groups in the age file."],
  ana: ["عدد الأطفال في البلد، اللي بيدخلوا المدارس بعد كام سنة.",
        "The country's children, the ones who will fill schools in a few years."],
  where: ["محسوب في هذا البرنامج بجمع فئات الأعمار 0-4 و5-9 و10-14 من عمود PopTotal. المجموع مطابق للإجمالي المنشور، والفرق الأقصى مسجل في صفحة المصادر.",
          "Computed in this app by adding the 0-4, 5-9 and 10-14 age groups of the PopTotal column. The sum matches the published total, and the largest discrepancy is recorded on the sources screen."],
  why: ["حجم الأطفال هو اللي بيحدد احتياج المدارس واللقاحات بعد 5 لـ 15 سنة، ومش بيتغير بسرعة.",
        "The size of the child population sets the need for schools and vaccination over the next 5 to 15 years, and it cannot change quickly."]
},
A1564: {
  what: ["عدد السكان في سن العمل من 15 لـ 64 سنة.",
         "The population of working age, 15 to 64."],
  ana: ["عدد الإيدين اللي متاحة للشغل، مش عدد الوظايف.",
        "The number of pairs of hands available for work, not the number of jobs."],
  where: ["محسوب في هذا البرنامج بجمع الفئات الخمسية من 15-19 لـ 60-64 من عمود PopTotal.",
          "Computed in this app by adding the five-year groups from 15-19 through 60-64 of the PopTotal column."],
  why: ["هو مقام أي نسبة إعالة، وأي «فرصة سكانية» بتتحسب منه.",
        "It is the denominator of every dependency ratio, and of any demographic dividend calculation."]
},
A65P: {
  what: ["عدد السكان 65 سنة وأكثر.",
         "The population aged 65 and over."],
  ana: ["عدد المتقاعدين المحتملين، مش كلهم بيقبضوا معاش بس كلهم في السن ده.",
        "The pool of potential retirees: not all draw a pension, but all are at that age."],
  where: ["محسوب بجمع الفئات من 65-69 لغاية 100+ من عمود PopTotal.",
          "Computed by adding the groups from 65-69 through 100+ of the PopTotal column."],
  why: ["الرقم ده هو اللي بيحدد كلفة الصحة والمعاشات بعد 20 سنة، وبيزيد بسرعة في كل المنطقة.",
        "This number sets health and pension costs 20 years out, and it is rising fast across the region."]
},
A80P: {
  what: ["عدد السكان 80 سنة وأكثر.",
         "The population aged 80 and over."],
  ana: ["الفئة اللي بتحتاج رعاية يومية أكتر من أي حد تاني.",
        "The group that needs daily care more than any other."],
  where: ["محسوب بجمع الفئات من 80-84 لغاية 100+ من عمود PopTotal.",
          "Computed by adding the groups from 80-84 through 100+ of the PopTotal column."],
  why: ["التكلفة الصحية بتتضاعف تقريباً مع كل عقد من العمر بعد 80، فحجم الفئة دي مهم للموازنة.",
        "Health cost roughly doubles with each decade of age past 80, so the size of this group matters to the budget."]
},
A014F: {
  what: ["عدد الإناث من سن 0 لـ 14 سنة.",
         "The number of females aged 0 to 14."],
  ana: ["البنات اللي هيكبروا ويدخلوا سن الإنجاب بعد 10 لـ 20 سنة.",
        "The girls who will grow into childbearing age in 10 to 20 years."],
  where: ["محسوب بجمع عمود PopFemale للفئات 0-4 و5-9 و10-14.",
          "Computed by adding the PopFemale column for the 0-4, 5-9 and 10-14 groups."],
  why: ["بيقول حجم الأمهات المحتملات بعد جيل، وده بيحدد المواليد بعدين أكتر من معدل الخصوبة.",
        "It sizes the future pool of mothers, which shapes later births more than the fertility rate does."]
},
A65F: {
  what: ["عدد الإناث 65 سنة وأكثر.",
         "The number of females aged 65 and over."],
  ana: ["الفئة اللي بتحتاج رعاية أطول، لأن النساء بيعيشوا أطول من الرجال.",
        "The group needing care longest, because women live longer than men."],
  where: ["محسوب بجمع عمود PopFemale للفئات من 65-69 لغاية 100+.",
          "Computed by adding the PopFemale column from the 65-69 group through 100+."],
  why: ["النساء الأكبر سناً بيعيشوا لوحدهم أكتر، وده بيفرق في سياسات الرعاية والمعاش.",
        "Older women are more likely to live alone, which changes care and pension policy."]
}
};
