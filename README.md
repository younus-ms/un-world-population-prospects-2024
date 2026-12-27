# توقعات السكان — UN World Population Prospects 2024

![لقطة من البرنامج / Screenshot](shots/01-overview-ar.png)

**أسئلة يجيبها:** متى تبلغ مصر ذروتها؟ وأين تختلف التوقعات بين السيناريوهات؟
**Questions it answers:** When does Egypt peak, and where do the scenarios diverge?


**برنامج واحد، ملف HTML واحد، يعمل بدون إنترنت.** كل رقم فيه من إصدار الأمم المتحدة الرسمي للتوقعات السكانية 2024، السيناريو المتوسط، ومكتوب معه اسم مؤشره وسنته.

**A single offline HTML file.** Every figure comes from the United Nations World Population Prospects 2024, medium variant, and carries its indicator name and year.

---

## العربية

### إيه ده؟
برنامج واحد (`UN-WPP-2024.html`) بيفتح بالدبل كليك، بيشتغل بدون إنترنت، ومفيهوش أي طلب شبكة. جواه لقطة كاملة من بيانات المصدر (26 دولة + 4 تجميعات، 1950–2100)، وستة شاشات: نظرة عامة، السلاسل الزمنية، مقارنة الدول، محاكاة، 71 تحليل مرقّم، والمصادر والمنهج.

### إزاي تفتحه
1. نزّل `UN-WPP-2024.html`.
2. دوس عليه دبل كليك. بيفتح في أي متصفح حديث (Chrome، Edge، Firefox، Safari).
3. مش محتاج إنترنت ولا تثبيت ولا أي ملف تاني.

### الشاشات
| الشاشة | إيه اللي فيها |
|---|---|
| نظرة عامة | أربعة أرقام أساسية لمصر (سكان، عمر وسيط، خصوبة، عمر متوقع)، رسم سكان مصر 1950–2100، ترتيب مصر في المجموعة، وجدول تغطية البيانات |
| السلاسل الزمنية | أي مؤشر من 37 مؤشر، لأي مجموعة دول، من سنة لسنة، برسم وجدول وتنزيل CSV |
| مقارنة الدول | نفس المؤشر لكل الدول في سنة واحدة، مرتب، مع سنة كل رقم وحالته |
| محاكاة | بتاخد آخر رقم منشور وتطبّق عليه معدل نمو تختاره، وتقارنه بتوقع الأمم المتحدة نفسه، ولو حطيت هدف بتحسب المعدل المطلوب للوصول ليه والسنين اللي بيخدها |
| التحليلات | 102 تحليل مرقّم في 12 قسم، كل واحد بأرقامه ومعادلته وافتراضه وخلاصته |
| المصادر والمنهج | الملفات وأحجامها وبصمات MD5، الترخيص وشروطه، تعريف كل مؤشر وعموده، الفراغات، وحدود البيانات |

### اللغة
عربي وإنجليزي. زر اللغة فوق على الشمال، وفيه قائمة «اللغة الافتراضية» اللي بتحدد لغة الفتح في المرة الجاية. الاتجاه بيتقلب RTL/LTR بالكامل مع اللغة.

### الشرح المبسط
كل شاشة، وكل رسم، وكل جدول، وكل مؤشر، وكل تحليل فيه زرار «شرح مبسط / Plain explanation» مقفول. لما تفتحه بتلاقي أربع نقاط: إيه اللي بيقيسه، مثال من الحياة، الأرقام جاية منين، وليه مهم. النص الإنجليزي مكتوب كامل، مش مختصر.

### التقدير والتوقع
- **1950–2023: تقديرات** مبنية على تعدادات وسجلات حيوية ومسوح.
- **2024–2100: توقعات** في السيناريو المتوسط.
الحد ده مرسوم في كل رسم بخط رأسي، ومكتوب في كل جدول بوسم. مفيش رقم مقاس ومتوقع بيتجمعوا في رقم واحد.

### الفراغات
الفراغ بيفضل فراغ: بيظهر «—» في الجدول والرسم بيقف ويكمل، ومفيش تقدير ولا تداخل. الفراغ الوحيد في البيانات هو زمن التضاعف في السنين اللي النمو فيها صفر أو سالب، ومعناه «مش منطبق» مش «ناقص».

### الوحدات
المصدر بينشر السكان بالألف. البرنامج بيعرضهم بالمليون (قسمة على 1000) في كروت ورسومات السكان، وبيسيب المواليد والوفيات والهجرة بالألف زي ما المصدر بينشرهم. كل رقم مكتوب جنبه وحدته، والقسمة دي مذكورة في صفحة المصادر.

### التحقق
- `verify/verify.py` بيعيد حساب 127 رقم من ملفات المصدر الخام بلغة وبرنامج مختلفين تماماً عن البرنامج، بدون أي كود مشترك.
- `verify/check_dom.mjs` بيفتح البرنامج في Chrome حقيقي، ويقرا الأرقام اللي الصفحة طبعتها، ويقارنها بالـ127 رقم. النتيجة: **127 من 127 مطابقة، صفر أخطاء JavaScript**.
- `selftest/selftest.mjs` بيدوس كل شاشة وكل زرار وكل تحليل في اللغتين ويسجل أي خطأ: **صفر أخطاء**.

### الترخيص
بيانات المصدر: **CC BY 3.0 IGO**. الاستخدام التجاري مسموح، وإعادة التوزيع مسموحة، بشرط ذكر المصدر. لا يوجد شرط «غير تجاري» ولا «مشاركة بالمثل».

الاستشهاد المطلوب:
> United Nations, Department of Economic and Social Affairs, Population Division (2024). *World Population Prospects 2024, Online Edition*.

### إيه اللي البرنامج مش بيقوله
- التوقع مش تنبؤ. لو الخصوبة أو الهجرة مشيت غير كده، الرقم بيتغير.
- الأرقام وطنية؛ مفيش تفصيل محافظات.
- الكثافة محسوبة على المساحة الكلية، فمصر تبان قليلة الكثافة رغم إن السكان على شريط صغير.
- المؤشرات الخام (مواليد ووفيات لكل ألف) بتتأثر بتركيبة الأعمار، مش مقياس صريح للخصوبة أو الصحة.
- صافي الهجرة في المصدر تقدير متبقي، فبيجمع كل أخطاء القياس.

---

## English

### What it is
One file (`UN-WPP-2024.html`) that opens with a double-click and runs with no internet. It carries a complete snapshot of the source (26 countries plus 4 UN aggregates, 1950–2100) and six screens: overview, series, country comparison, simulation, 71 numbered analyses, and sources & method.

### How to open it
1. Download `UN-WPP-2024.html`.
2. Double-click it. It opens in any modern browser (Chrome, Edge, Firefox, Safari).
3. No internet, no install, no other files.

### Screens
| Screen | What is on it |
|---|---|
| Overview | Four core figures for Egypt (population, median age, fertility, life expectancy), Egypt's population 1950–2100, Egypt's rank in the set, and a data-coverage table |
| Series | Any of 37 indicators, any set of countries, year by year, with chart, table and CSV download |
| Country comparison | One indicator for every country in one year, sorted, with each value's year and status |
| Simulation | Takes the last published value, applies a rate you choose, and sets it against the UN's own projection; with a target it also computes the rate needed to reach it and the years the chosen rate takes |
| Analyses | 102 numbered analyses in 12 sections, each with its figures, formula, assumption and plain conclusion |
| Sources & method | The files with sizes and MD5 checksums, the licence and its terms, every indicator and its source column, the gaps, and the limits |

### Language
Arabic and English. The language switch sits in the header, and a "Default language" select decides which language the file opens in next time. The whole layout flips between RTL and LTR.

### Plain explanations
Every screen, chart, table, indicator and analysis carries a collapsed "شرح مبسط / Plain explanation" control. Opened, it gives four things: what is measured, an everyday analogy, where the numbers come from, and why it matters. The English is written out in full, not abridged.

### Estimates and projections
- **1950–2023: estimates**, built on censuses, vital registration and surveys.
- **2024–2100: projections**, medium variant.
That boundary is drawn on every chart as a vertical line and marked in every table. A measured and a projected figure are never added into one number.

### Gaps
A gap stays a gap: it prints as a dash, the line stops and resumes, and nothing is estimated or interpolated. The only gaps in the data are doubling times in years where growth is zero or negative, which mean "not applicable", not "missing".

### Units
The source publishes population in thousands. The app shows millions (divided by 1,000) in the population cards and charts, and leaves births, deaths and migration in thousands exactly as published. Every figure prints its unit, and the division is stated on the sources screen.

### Verification
- `verify/verify.py` recomputes 127 figures from the raw source files in a different language with different code, sharing nothing with the app.
- `verify/check_dom.mjs` opens the app in a real Chrome window, reads the figures the page printed, and compares them with those 127. Result: **127 of 127 match, zero JavaScript errors**.
- `selftest/selftest.mjs` clicks every screen, every control and every analysis in both languages and records any error: **zero errors**.

### Licence
Source data: **CC BY 3.0 IGO**. Commercial use allowed, redistribution allowed, attribution required. No non-commercial clause, no share-alike clause.

Required citation:
> United Nations, Department of Economic and Social Affairs, Population Division (2024). *World Population Prospects 2024, Online Edition*.

### What the app does not say
- A projection is not a forecast. If fertility or migration move differently, the number moves.
- The figures are national; there is no governorate breakdown.
- Density uses total area, so Egypt looks sparsely settled although its people live on a narrow strip.
- Crude rates (births and deaths per 1,000) are shaped by the age structure, not pure measures of fertility or health.
- Net migration in the source is a residual estimate and absorbs measurement error.

---

## محتويات المجلد / What is in the folder

| الملف / File | إيه ده / What it is |
|---|---|
| `UN-WPP-2024.html` | البرنامج كامل في ملف واحد / the whole app in one file |
| `UN-WPP-2024-source.zip` | البرنامج + كود البناء + البيانات + سكربتات التحقق + الشاشات / app + build + data + verification scripts + screenshots |
| `README.md` | الملف ده / this file |
| `LOG.md` | سجل البناء والقرارات والأخطاء اللي اتصلحت / build log, decisions and the errors that were found and fixed |
| `CODE-GUIDE.md` | شرح كل جزء من الكود / a guide to every part of the code |
| `shots/` | 12 شاشة حقيقية من البرنامج وهو شغال / 12 real screenshots of the running app |

## لينكس / Linux

```bash
bash run.sh
# ثم افتح http://localhost:8000/UN-WPP-2024.html في المتصفح
```

نفس الخطوات من شِل: السكربت يبدأ سيرفر محلي على المنفذ 8000 (غيّره بـ `PORT=9000 bash run.sh`).

```bash
bash run.sh
# then open http://localhost:8000/UN-WPP-2024.html in the browser
```

The same steps from a shell: the script starts a local server on port 8000 (change it with `PORT=9000 bash run.sh`).
