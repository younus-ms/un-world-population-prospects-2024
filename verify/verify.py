#!/usr/bin/env python3
"""
Independent verification.

Reads the raw WPP2024 extracts that were downloaded from population.un.org and
recomputes a sample of figures from scratch. It shares no code with the app:
different language, different parser, different formulas written from the
definitions in the source's own documentation.

Output: verify/expected.json  — the figures the app must print.
The companion script verify/check_dom.mjs reads them back out of the rendered
page (a real Chrome window) and compares.
"""
import csv, json, os, statistics, math

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EX = os.path.join(ROOT, "data", "raw_extract")
DI = os.path.join(EX, "WPP2024_Demographic_Indicators_Medium_extract.csv")
AG = os.path.join(EX, "WPP2024_PopulationByAge5GroupSex_Medium_extract.csv")
OUT = os.path.join(ROOT, "verify", "expected.json")

EST = 2023
# every location used by the app, keyed by ISO3 (aggregates have no ISO3, so they are keyed by LocID)
COUNTRIES = ["EGY","SAU","MAR","JOR","TUR","ZAF","ETH","SDN","DZA","IRQ","YEM","SYR","TCD","NER","ISR","LBY",
             "TUN","ARE","SSD","PSE","LBN","OMN","KWT","QAT","BHR","ERI"]
AGG_LOCID = {"WLD": 900, "NAF": 912, "WAS": 922, "AFR": 903}

def load_di():
    rows = {}
    with open(DI, encoding="utf-8", newline="") as fh:
        for r in csv.DictReader(fh):
            iso = r["ISO3_code"].strip()
            key = iso if iso else "loc" + r["LocID"].strip()
            rows[(key, int(r["Time"]))] = r
    return rows

def f(v):
    v = (v or "").strip()
    return float(v) if v else None

def main():
    DI_ROWS = load_di()
    def get(code, y, col):
        if code in AGG_LOCID:
            r = DI_ROWS.get(("loc" + str(AGG_LOCID[code]), y))
        else:
            r = DI_ROWS.get((code, y))
        return f(r[col]) if r else None

    # age structure, rebuilt from the five-year groups
    age = {}
    with open(AG, encoding="utf-8", newline="") as fh:
        for r in csv.DictReader(fh):
            iso = r["ISO3_code"].strip()
            key = iso if iso else "loc" + r["LocID"].strip()
            y = int(r["Time"])
            g = r["AgeGrp"]
            tot = f(r["PopTotal"]) or 0.0
            start = int(r["AgeGrpStart"])
            d = age.setdefault((key, y), {"0-14": 0.0, "15-64": 0.0, "65+": 0.0, "80+": 0.0})
            if start <= 10: d["0-14"] += tot
            elif start <= 60: d["15-64"] += tot
            elif start >= 65: d["65+"] += tot
            if start >= 80: d["80+"] += tot

    def A(code, y, k):
        key = "loc" + str(AGG_LOCID[code]) if code in AGG_LOCID else code
        return age.get((key, y), {}).get(k)

    M = 1000.0  # the source publishes population in thousands; the app shows millions

    checks = []
    def add(ana, label, value, tol, note, kind="num"):
        checks.append({"ana": ana, "label": label, "value": value, "tol": tol, "note": note, "kind": kind})

    # ---- analysis 1: the measured path ----
    p50 = get("EGY", 1950, "TPopulation1July")
    p23 = get("EGY", EST, "TPopulation1July")
    add("a-1", "في 1950", p50 / M, 0.05, "population 1950 = TPopulation1July / 1000")
    add("a-1", "في 2023", p23 / M, 0.05, "population 2023")
    add("a-1", "الفرق", (p23 - p50) / M, 0.06, "difference 2023 − 1950")
    add("a-1", "في السنة", (p23 - p50) / M / 73, 0.005, "difference ÷ 73 years")

    # ---- analysis 2: the projected path ----
    add("a-2", "في 2024", get("EGY", 2024, "TPopulation1July") / M, 0.05, "population 2024 (projection)")
    add("a-2", "في 2100", get("EGY", 2100, "TPopulation1July") / M, 0.05, "population 2100 (projection)")

    # ---- analysis 3: the 10-million marks ----
    def first_year_at(code, col, thr):
        for y in range(1950, 2101):
            v = get(code, y, col)
            if v is not None and v >= thr:
                return y
        return None
    add("a-3", "عتبة 100 مليون", first_year_at("EGY", "TPopulation1July", 100000), 0, "first year population ≥ 100 million", "year")
    add("a-3", "الزمن بينهم", first_year_at("EGY", "TPopulation1July", 100000) - first_year_at("EGY", "TPopulation1July", 10000), 0, "years between the 10M and 100M marks", "year")

    # ---- analysis 5: thresholds on the growth rate ----
    def first_below(code, col, thr, start=1960):
        for y in range(start, 2101):
            v = get(code, y, col)
            if v is not None and v < thr:
                return y
        return None
    add("a-5", "تحت 2%", first_below("EGY", "PopGrowthRate", 2.0), 0, "first year growth < 2%", "year")
    add("a-5", "تحت 1%", first_below("EGY", "PopGrowthRate", 1.0), 0, "first year growth < 1%", "year")

    # ---- analysis 6: doubling time ----
    g23 = get("EGY", EST, "PopGrowthRate")
    add("a-6", "زمن التضاعف المنشور", get("EGY", EST, "DoublingTime"), 0.05, "published DoublingTime 2023")
    add("a-6", "من المعدل", math.log(2) / math.log(1 + g23 / 100), 0.05, "ln2 / ln(1+g/100) from PopGrowthRate")

    # ---- analysis 8: decomposition ----
    b23 = get("EGY", EST, "Births"); d23 = get("EGY", EST, "Deaths"); m23 = get("EGY", EST, "NetMigrations")
    add("a-8", "المواليد", b23, 0.06, "Births 2023, thousands (as published)")
    add("a-8", "الوفيات", d23, 0.06, "Deaths 2023, thousands")
    add("a-8", "صافي الهجرة", m23, 0.06, "NetMigrations 2023, thousands")
    add("a-8", "التغير الكلي", get("EGY", EST, "PopChange"), 0.06, "PopChange 2023, thousands")

    # ---- analysis 9: share of world ----
    for y in (1950, EST, 2050, 2100):
        add("a-9", "سنة %d" % y, get("EGY", y, "TPopulation1July") / get("WLD", y, "TPopulation1July") * 100, 0.002, "Egypt ÷ World × 100 in %d" % y)

    # ---- analysis 10: density ----
    for y in (1950, EST, 2100):
        add("a-10", "في %d" % y, get("EGY", y, "PopDensity"), 0.06, "PopDensity %d" % y)

    # ---- analysis 14: fertility ----
    add("a-14", "في 1950", get("EGY", 1950, "TFR"), 0.002, "TFR 1950")
    add("a-14", "في 2023", get("EGY", EST, "TFR"), 0.002, "TFR 2023")

    # ---- analysis 20: fertility against the set median ----
    tfrs = sorted([get(c, EST, "TFR") for c in COUNTRIES if get(c, EST, "TFR") is not None])
    med_tfr = statistics.median(tfrs)
    add("a-20", "مصر", get("EGY", EST, "TFR"), 0.002, "TFR Egypt 2023")
    add("a-20", "الوسيط", med_tfr, 0.002, "median TFR of the 26 countries 2023")
    add("a-20", "الفرق عن الوسيط", get("EGY", EST, "TFR") - med_tfr, 0.002, "Egypt − median")

    # ---- analysis 23: crude death rate ----
    for y in (1950, EST, 2100):
        add("a-23", "في %d" % y, get("EGY", y, "CDR"), 0.06, "CDR %d" % y)

    # ---- analysis 25: infant mortality ----
    add("a-25", "في 1950", get("EGY", 1950, "IMR"), 0.06, "IMR 1950")
    add("a-25", "في 2023", get("EGY", EST, "IMR"), 0.06, "IMR 2023")

    # ---- analysis 26: under-five mortality ----
    add("a-26", "المعدل 1950", get("EGY", 1950, "Q5"), 0.06, "Q5 1950")
    add("a-26", "العدد 1950", get("EGY", 1950, "Under5Deaths"), 0.06, "Under5Deaths 1950, thousands")

    # ---- analysis 30: life expectancy, measured and projected ----
    add("a-30", "في 1950", get("EGY", 1950, "LEx"), 0.06, "LEx 1950")
    add("a-30", "في 2023", get("EGY", EST, "LEx"), 0.06, "LEx 2023")
    add("a-30", "الزيادة المتوقعة", get("EGY", 2100, "LEx") - get("EGY", 2024, "LEx"), 0.06, "LEx 2100 − LEx 2024 (projection period gain)")

    # ---- analysis 32: the sex gap ----
    add("a-32", "الفجوة 2023", get("EGY", EST, "LExFemale") - get("EGY", EST, "LExMale"), 0.06, "LExFemale − LExMale 2023")
    add("a-32", "الفجوة 1950", get("EGY", 1950, "LExFemale") - get("EGY", 1950, "LExMale"), 0.06, "LExFemale − LExMale 1950")

    # ---- analysis 33: life expectancy at 65 ----
    add("a-33", "في 2023", get("EGY", EST, "LE65"), 0.06, "LE65 2023")
    add("a-33", "في 2100", get("EGY", 2100, "LE65"), 0.06, "LE65 2100 (projection)")

    # ---- analysis 34: correlation of IMR and LEx across the set ----
    xs = [(get(c, EST, "IMR"), get(c, EST, "LEx")) for c in COUNTRIES]
    xs = [p for p in xs if p[0] is not None and p[1] is not None]
    n = len(xs); sx = sum(p[0] for p in xs); sy = sum(p[1] for p in xs)
    sxx = sum(p[0] ** 2 for p in xs); syy = sum(p[1] ** 2 for p in xs); sxy = sum(p[0] * p[1] for p in xs)
    r = (n * sxy - sx * sy) / math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy))
    add("a-34", "معامل الارتباط", r, 0.005, "Pearson r of (IMR, LEx) over %d countries" % n)

    # ---- analysis 35: life expectancy against the set ----
    lexs = sorted([get(c, EST, "LEx") for c in COUNTRIES if get(c, EST, "LEx") is not None])
    add("a-35", "مصر", get("EGY", EST, "LEx"), 0.06, "LEx Egypt 2023")
    add("a-35", "الوسيط", statistics.median(lexs), 0.06, "median LEx of the set")

    # ---- analysis 38: share of children ----
    for y in (1950, EST, 2050, 2100):
        add("a-38", "سنة %d" % y, A("EGY", y, "0-14") / get("EGY", y, "TPopulation1July") * 100, 0.06, "0-14 ÷ total × 100 in %d" % y)

    # ---- analysis 39: share of 65+ ----
    for y in (1950, EST, 2050, 2100):
        add("a-39", str(y), A("EGY", y, "65+") / get("EGY", y, "TPopulation1July") * 100, 0.06, "65+ ÷ total × 100 in %d" % y)

    # ---- analysis 40: median age ----
    for y in (1950, EST, 2050, 2100):
        add("a-40", str(y), get("EGY", y, "MedianAgePop"), 0.06, "MedianAgePop %d" % y)

    # ---- analysis 41: total dependency ----
    for y in (1950, EST, 2050, 2100):
        add("a-41", str(y), (A("EGY", y, "0-14") + A("EGY", y, "65+")) / A("EGY", y, "15-64") * 100, 0.06, "(0-14 + 65+) ÷ 15-64 × 100 in %d" % y)

    # ---- analysis 42: old-age dependency ----
    for y in (EST, 2050, 2100):
        add("a-42", str(y), A("EGY", y, "65+") / A("EGY", y, "15-64") * 100, 0.06, "65+ ÷ 15-64 × 100 in %d" % y)

    # ---- analysis 45: the over-80s ----
    add("a-45", "العدد 2023", A("EGY", EST, "80+") / M, 0.01, "80+ count 2023 / 1000")
    add("a-45", "النسبة 2100", A("EGY", 2100, "80+") / get("EGY", 2100, "TPopulation1July") * 100, 0.06, "80+ share 2100")

    # ---- analysis 47: the age groups add up ----
    worst = 0.0
    for c in COUNTRIES:
        for y in range(1950, 2101):
            tot = get(c, y, "TPopulation1July")
            if tot is None:
                continue
            s = (A(c, y, "0-14") or 0) + (A(c, y, "15-64") or 0) + (A(c, y, "65+") or 0)
            worst = max(worst, abs(s - tot))
    add("a-47", "أكبر فرق مطلق", worst, 0.002, "max |sum of age groups − published total| in thousands")

    # ---- analysis 49: cumulative measured migration ----
    cum = sum(get("EGY", y, "NetMigrations") or 0.0 for y in range(1950, EST + 1))
    add("a-49", "المجموع التراكمي", cum, 0.06, "Σ NetMigrations 1950-2023, thousands (as published)")

    # ---- analysis 52: migration's share of change ----
    add("a-52", "النسبة", m23 / get("EGY", EST, "PopChange") * 100, 0.2, "NetMigrations ÷ PopChange × 100")

    # ---- analysis 57: Egypt's share of Africa ----
    for y in (1950, EST, 2100):
        add("a-57", "سنة %d" % y, get("EGY", y, "TPopulation1July") / get("AFR", y, "TPopulation1July") * 100, 0.01, "Egypt ÷ Africa × 100 in %d" % y)

    # ---- analysis 61: the change identity ----
    gap = 0.0
    for c in COUNTRIES + list(AGG_LOCID):
        for y in range(1950, 2101):
            p = get(c, y, "PopChange"); nch = get(c, y, "NatChange"); mg = get(c, y, "NetMigrations")
            if None in (p, nch, mg):
                continue
            gap = max(gap, abs(p - (nch + mg)))
    add("a-92", "أكبر فرق مطلق", gap, 0.05, "max |PopChange − (NatChange + NetMigrations)| over countries and aggregates")

    # ---- analysis 64: males + females ----
    gap2 = 0.0
    for c in COUNTRIES:
        for y in range(1950, 2101):
            mm = get(c, y, "TPopulationMale1July"); ff = get(c, y, "TPopulationFemale1July"); tt = get(c, y, "TPopulation1July")
            if None in (mm, ff, tt):
                continue
            gap2 = max(gap2, abs(mm + ff - tt))
    add("a-95", "أكبر فرق مطلق", gap2, 0.002, "max |male + female − total|")

    # ---- analysis 67: years of zero or negative growth ----
    cnt = sum(1 for y in range(1950, 2101) if (get("EGY", y, "PopGrowthRate") or 1) <= 0)
    add("a-98", "عدد السنين", cnt, 0, "years with PopGrowthRate ≤ 0", "year")

    # ---- analysis 69: series bounds ----
    add("a-100", "أول سنة في البرنامج", 1950, 0, "earliest year in the snapshot", "year")
    add("a-100", "آخر سنة في البرنامج", 2100, 0, "latest year in the snapshot", "year")

    # ---- analysis 71: the four core figures ----
    add("a-102", "السكان", p23 / M, 0.05, "population 2023")
    add("a-102", "العمر الوسيط", get("EGY", EST, "MedianAgePop"), 0.06, "median age 2023")
    add("a-102", "الخصوبة", get("EGY", EST, "TFR"), 0.002, "TFR 2023")
    add("a-102", "العمر المتوقع", get("EGY", EST, "LEx"), 0.06, "LEx 2023")

    # ======================================================================
    # figures added with analyses 61-91 (sections 9-12)
    # every one is recomputed here from the raw extract, from its definition
    # ======================================================================
    def pop_m(c, y):
        return get(c, y, "TPopulation1July") / M

    # ---- a-61: fertility below replacement and the momentum after it ----
    hit_y = next(y for y in range(2024, 2101) if (get("EGY", y, "TFR") or 9) < 2.1)
    add("a-61", "أول سنة تحت الإحلال", get("EGY", hit_y, "TFR"), 0.002, "TFR in the first projected year below 2.1")
    peak_y = max(range(2024, 2101), key=lambda y: get("EGY", y, "TPopulation1July") or 0)
    add("a-61", "الزيادة بعد الإحلال", (get("EGY", peak_y, "TPopulation1July") - get("EGY", hit_y, "TPopulation1July")) / M, 0.06,
        "peak population minus population in the first year below replacement")

    # ---- a-62: births per death ----
    add("a-62", "مولود لكل وفاة", get("EGY", EST, "Births") / get("EGY", EST, "Deaths"), 0.006, "Births / Deaths 2023")

    # ---- a-63: smallest births-minus-deaths margin ----
    margin = min(get("EGY", y, "Births") - get("EGY", y, "Deaths") for y in range(2024, 2101))
    add("a-63", "أصغر فرق", margin / M, 0.06, "min(Births − Deaths) over 2024–2100, in millions")

    # ---- a-64: total dependency ratio ----
    def dep(y):
        return (A("EGY", y, "0-14") + A("EGY", y, "65+")) / A("EGY", y, "15-64") * 100
    add("a-64", "إعالة كلية 2023", dep(EST), 0.06, "(0-14 + 65+) / 15-64 × 100, 2023")
    add("a-64", "في 2050", dep(2050), 0.06, "same ratio in 2050")
    add("a-64", "في 2100", dep(2100), 0.06, "same ratio in 2100")

    # ---- a-65: years from TFR 6 to 3 and 3 to 2 ----
    def span(c, hi, lo):
        a = next(y for y in range(1950, 2101) if (get(c, y, "TFR") or 99) < hi)
        b = next(y for y in range(a, 2101) if (get(c, y, "TFR") or 99) < lo)
        return b - a
    add("a-65", "مصر: 6 → 3", span("EGY", 6, 3), 0, "years for TFR to fall from 6 to 3", "year")

    # ---- a-66: life expectancy gain per calendar year ----
    add("a-66", "مكسب/سنة مقاسة", (get("EGY", EST, "LEx") - get("EGY", 1950, "LEx")) / (EST - 1950), 0.002, "(LEx 2023 − LEx 1950) / 73")
    add("a-66", "مكسب/سنة متوقعة", (get("EGY", 2100, "LEx") - get("EGY", 2024, "LEx")) / 76, 0.002, "(LEx 2100 − LEx 2024) / 76")

    # ---- a-67: decade increases ----
    dec = {}
    for y in range(1950, 2100, 10):
        dec[y] = get("EGY", min(y + 10, 2100), "TPopulation1July") - get("EGY", y, "TPopulation1July")
    total = get("EGY", 2100, "TPopulation1July") - get("EGY", 1950, "TPopulation1July")
    add("a-67", "إجمالي 1950–2100", total / M, 0.06, "population change 1950 to 2100")
    add("a-67", "حصة أكبر عقد", max(dec.values()) / total * 100, 0.06, "largest decade ÷ total change × 100")

    # ---- a-68: infant deaths as a share of all deaths ----
    for y, lab in ((1950, "نصيبها 1950"), (EST, "نصيبها 2023"), (2100, "نصيبها 2100")):
        add("a-68", lab, get("EGY", y, "InfantDeaths") / get("EGY", y, "Deaths") * 100, 0.06, "InfantDeaths / Deaths × 100, " + str(y))

    # ---- a-69: decomposition of the fall in natural growth ----
    b0, d0 = get("EGY", 1950, "CBR"), get("EGY", 1950, "CDR")
    b1, d1 = get("EGY", EST, "CBR"), get("EGY", EST, "CDR")
    fall = (b0 - d0) - (b1 - d1)
    add("a-69", "مساهمة المواليد", (b0 - b1) / fall * 100, 0.06, "(CBR fall) / (total fall) × 100")
    add("a-69", "مساهمة الوفيات", (d0 - d1) / fall * 100, 0.06, "(CDR fall) / (total fall) × 100")

    # ---- a-70: the elderly count ----
    add("a-70", "المضاعف في 2100", A("EGY", 2100, "65+") / A("EGY", EST, "65+"), 0.06, "65+ count 2100 ÷ 65+ count 2023")
    add("a-70", "في 2050", A("EGY", 2050, "65+") / M, 0.06, "65+ count 2050 in millions")

    # ---- a-71: the fourth age ----
    add("a-71", "مضاعف 80+", A("EGY", 2100, "80+") / A("EGY", EST, "80+"), 0.06, "80+ count 2100 ÷ 2023")
    add("a-71", "مضاعف 65+", A("EGY", 2100, "65+") / A("EGY", EST, "65+"), 0.06, "65+ count 2100 ÷ 2023")

    # ---- a-72: working-age population ----
    add("a-72", "في 2050", A("EGY", 2050, "15-64") / M, 0.06, "15-64 count 2050 in millions")

    # ---- a-73: years for the median age to rise five years ----
    target = get("EGY", EST, "MedianAgePop") + 5
    hit = next(y for y in range(EST, 2101) if get("EGY", y, "MedianAgePop") >= target)
    add("a-73", "الزمن", hit - EST, 0, "years from 2023 for the median age to rise five years", "year")

    # ---- a-74: ageing speed ranking ----
    add("a-74", "زيادة مصر", get("EGY", 2050, "MedianAgePop") - get("EGY", EST, "MedianAgePop"), 0.06, "median age 2050 − 2023")
    rises = sorted((get(c, 2050, "MedianAgePop") - get(c, EST, "MedianAgePop")) for c in COUNTRIES)
    add("a-74", "ترتيب مصر", len(rises) - rises.index(get("EGY", 2050, "MedianAgePop") - get("EGY", EST, "MedianAgePop")), 0,
        "rank of Egypt by median-age rise (1 = fastest)", "year")

    # ---- a-75: closest approach of the elderly to the children ----
    cross = next((y for y in range(2024, 2101) if A("EGY", y, "0-14") - A("EGY", y, "65+") <= 0), None)
    if cross is None:
        closest = min(range(2024, 2101), key=lambda y: A("EGY", y, "0-14") - A("EGY", y, "65+"))
        add("a-75", "أقرب سنة", closest, 0, "year of the smallest 0-14 minus 65+ gap", "year")
    else:
        add("a-75", "سنة التقاطع", cross, 0, "first year 65+ count ≥ 0-14 count", "year")

    # ---- a-76: children peak ----
    peak_child = max(get("EGY", y, "TPopulation1July") and A("EGY", y, "0-14") for y in range(2024, 2101))
    add("a-76", "النسبة من القمة", A("EGY", 2100, "0-14") / peak_child * 100, 0.06, "0-14 in 2100 ÷ peak 0-14 × 100")

    # ---- a-77: share of the world increase ----
    de = get("EGY", 2050, "TPopulation1July") - get("EGY", 2024, "TPopulation1July")
    dw = get("WLD", 2050, "TPopulation1July") - get("WLD", 2024, "TPopulation1July")
    add("a-77", "نصيب مصر", de / dw * 100, 0.006, "Egypt's increase ÷ world increase × 100, 2024–2050")

    # ---- a-78: share of Africa, stock against increase ----
    add("a-78", "نصيب المخزون", get("EGY", EST, "TPopulation1July") / get("AFR", EST, "TPopulation1July") * 100, 0.006, "Egypt / Africa 2023 × 100")
    da = get("AFR", 2050, "TPopulation1July") - get("AFR", 2024, "TPopulation1July")
    add("a-78", "نصيب الزيادة", de / da * 100, 0.006, "Egypt's increase ÷ Africa's increase × 100")

    # ---- a-79: rank path ----
    def rank(c, y):
        return 1 + sum(1 for o in COUNTRIES if (get(o, y, "TPopulation1July") or 0) > (get(c, y, "TPopulation1July") or 0))
    add("a-79", "صافي التغير", rank("EGY", 2100) - rank("EGY", 1950), 0, "rank 2100 − rank 1950", "year")

    # ---- a-81: density against the group median ----
    dens = sorted(get(c, EST, "PopDensity") for c in COUNTRIES)
    md = (dens[12] + dens[13]) / 2
    add("a-81", "المضاعف", get("EGY", EST, "PopDensity") / md, 0.06, "Egypt density ÷ median density of the 26 countries")
    add("a-81", "ترتيب مصر", 1 + sum(1 for c in COUNTRIES if get(c, EST, "PopDensity") > get("EGY", EST, "PopDensity")), 0, "density rank, 1 = densest", "year")

    # ---- a-82: sex ratio ----
    add("a-82", "مصر 2023", get("EGY", EST, "PopSexRatio"), 0.06, "PopSexRatio 2023")

    # ---- a-83: life-expectancy gap with the world ----
    add("a-83", "الفجوة 2023", get("EGY", EST, "LEx") - get("WLD", EST, "LEx"), 0.006, "LEx Egypt − LEx world, 2023")

    # ---- a-84: reverse rate to 150 million by 2050 ----
    p23 = get("EGY", EST, "TPopulation1July")
    add("a-84", "المعدل المطلوب", ((150000 / p23) ** (1 / 27) - 1) * 100, 0.0006, "(150,000 ÷ POP2023)^(1/27) − 1")
    add("a-84", "معدل الأمم المتحدة الضمني", ((get("EGY", 2050, "TPopulation1July") / p23) ** (1 / 27) - 1) * 100, 0.0006, "(POP2050 ÷ POP2023)^(1/27) − 1")

    # ---- a-85: the projection's implied rate ----
    add("a-85", "المعدل الضمني", ((get("EGY", 2050, "TPopulation1July") / get("EGY", 2024, "TPopulation1July")) ** (1 / 26) - 1) * 100, 0.0006,
        "(POP2050 ÷ POP2024)^(1/26) − 1")

    # ---- a-86: doubling time at three rates ----
    g23 = get("EGY", EST, "PopGrowthRate")
    add("a-86", "بمعدل 2023", math.log(2) / math.log(1 + g23 / 100), 0.06, "ln2 / ln(1 + g/100) at the 2023 rate")

    # ---- a-87: sensitivity at 2100 ----
    flat = get("EGY", 2024, "TPopulation1July") * (1 + g23 / 100) ** 76
    add("a-87", "عند المعدل", flat / M, 0.06, "POP2024 × (1 + g2023)^76")

    # ---- a-88: constant scenario against the projection ----
    add("a-88", "الفرق", (flat - get("EGY", 2100, "TPopulation1July")) / M, 0.06, "constant-rate value − projected value, 2100")

    # ---- a-89: deaths multiple and rate ----
    d23, d100 = get("EGY", EST, "Deaths"), get("EGY", 2100, "Deaths")
    add("a-89", "مضاعف الوفيات", d100 / d23, 0.006, "Deaths 2100 ÷ Deaths 2023")
    add("a-89", "معدل نمو الوفيات", ((d100 / d23) ** (1 / 77) - 1) * 100, 0.006, "(Deaths2100 ÷ Deaths2023)^(1/77) − 1")

    # ---- a-90: the 200 million mark ----
    add("a-90", "سنة الوصول", next(y for y in range(2024, 2101) if get("EGY", y, "TPopulation1July") >= 200000), 0,
        "first year population ≥ 200 million", "year")

    # ---- a-91: sensitivity of deaths ----
    gd = (get("EGY", 2050, "Deaths") / d23) ** (1 / 27) - 1
    add("a-91", "بمعدل ثابت في 2100", get("EGY", 2050, "Deaths") * (1 + gd) ** 50 / M, 0.06, "Deaths2050 × (1 + g)^50, in millions")
    add("a-91", "الفرق", (get("EGY", 2050, "Deaths") * (1 + gd) ** 50 - d100) / M, 0.06, "constant-rate deaths − projected deaths, 2100")

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        json.dump({"generated_from": [DI, AG], "count": len(checks), "checks": checks}, fh, ensure_ascii=False, indent=1)
    print("checks:", len(checks), "->", OUT)

if __name__ == "__main__":
    main()
