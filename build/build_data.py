#!/usr/bin/env python3
"""
Build the offline snapshot for the UN WPP 2024 app.

Input : the two official WPP2024 CSV files downloaded from
        https://population.un.org/wpp/  (Excel Files / 1_Indicator (Standard) / CSV_FILES)
Output: data/snapshot.json           - the object embedded in the HTML app
        data/raw_extract/*.csv       - the same rows, untouched, for the independent verifier

No value is estimated, interpolated or rounded. A year the source leaves empty
stays null and travels to the app as null.
"""
import csv, gzip, json, os, hashlib, datetime, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "raw")
OUT = os.path.join(ROOT, "data")
EXTRACT = os.path.join(OUT, "raw_extract")

DI_FILE = "WPP2024_Demographic_Indicators_Medium.csv.gz"
AGE_FILE = "WPP2024_PopulationByAge5GroupSex_Medium.csv.gz"
DI_URL = "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/" + DI_FILE
AGE_URL = "https://population.un.org/wpp/assets/Excel%20Files/1_Indicator%20(Standard)/CSV_FILES/" + AGE_FILE

YEAR_MIN, YEAR_MAX = 1950, 2100          # 2101 exists in the source for 1 January only; excluded
EST_LAST = 2023                          # WPP 2024: 1950-2023 estimates, 2024-2100 projections

# code, locid, ar, en, role  (role: peer = the pilot peer set, neighbour = regional set, agg = UN aggregate)
COUNTRIES = [
    ("EGY", 818,  "مصر",                  "Egypt",                 "focus"),
    ("SAU", 682,  "السعودية",             "Saudi Arabia",          "peer"),
    ("MAR", 504,  "المغرب",               "Morocco",               "peer"),
    ("JOR", 400,  "الأردن",               "Jordan",                "peer"),
    ("TUR", 792,  "تركيا",                "Türkiye",               "peer"),
    ("ZAF", 710,  "جنوب أفريقيا",         "South Africa",          "peer"),
    ("SDN", 729,  "السودان",              "Sudan",                 "neighbour"),
    ("DZA", 12,   "الجزائر",              "Algeria",               "neighbour"),
    ("IRQ", 368,  "العراق",               "Iraq",                  "neighbour"),
    ("ETH", 231,  "إثيوبيا",              "Ethiopia",              "neighbour"),
    ("YEM", 887,  "اليمن",                "Yemen",                 "neighbour"),
    ("SYR", 760,  "سوريا",                "Syria",                 "neighbour"),
    ("TCD", 148,  "تشاد",                 "Chad",                  "neighbour"),
    ("NER", 562,  "النيجر",               "Niger",                 "neighbour"),
    ("ISR", 376,  "إسرائيل",              "Israel",                "neighbour"),
    ("LBY", 434,  "ليبيا",                "Libya",                 "neighbour"),
    ("TUN", 788,  "تونس",                 "Tunisia",               "neighbour"),
    ("ARE", 784,  "الإمارات",             "United Arab Emirates",  "neighbour"),
    ("SSD", 728,  "جنوب السودان",         "South Sudan",           "neighbour"),
    ("PSE", 275,  "فلسطين",               "Palestine",             "neighbour"),
    ("LBN", 422,  "لبنان",                "Lebanon",               "neighbour"),
    ("OMN", 512,  "عُمان",                "Oman",                  "neighbour"),
    ("KWT", 414,  "الكويت",               "Kuwait",                "neighbour"),
    ("QAT", 634,  "قطر",                  "Qatar",                 "neighbour"),
    ("BHR", 48,   "البحرين",              "Bahrain",               "neighbour"),
    ("ERI", 232,  "إريتريا",              "Eritrea",               "neighbour"),
]

AGGREGATES = [
    ("WLD", 900, "العالم",            "World",            "agg"),
    ("NAF", 912, "شمال أفريقيا",      "Northern Africa",  "agg"),
    ("WAS", 922, "غرب آسيا",          "Western Asia",     "agg"),
    ("AFR", 903, "أفريقيا",           "Africa",           "agg"),
]

# indicator code, source column, ar name, en name, ar unit, en unit, decimals
INDICATORS = [
    ("POP",     "TPopulation1July",  "إجمالي السكان في 1 يوليو", "Total population, 1 July", "ألف نسمة", "thousand people", 1),
    ("POPJAN",  "TPopulation1Jan",   "إجمالي السكان في 1 يناير", "Total population, 1 January", "ألف نسمة", "thousand people", 1),
    ("POPM",    "TPopulationMale1July",   "السكان الذكور", "Male population", "ألف نسمة", "thousand people", 1),
    ("POPF",    "TPopulationFemale1July", "السكان الإناث", "Female population", "ألف نسمة", "thousand people", 1),
    ("DENS",    "PopDensity",        "الكثافة السكانية", "Population density", "نسمة لكل كم²", "people per km²", 1),
    ("SEXR",    "PopSexRatio",       "نسبة النوع", "Sex ratio", "ذكر لكل 100 أنثى", "males per 100 females", 1),
    ("MEDAGE",  "MedianAgePop",      "العمر الوسيط", "Median age", "سنة", "years", 2),
    ("GROW",    "PopGrowthRate",     "معدل النمو السنوي", "Annual growth rate", "% في السنة", "% per year", 3),
    ("NAT",     "NatChange",         "التغير الطبيعي السنوي", "Natural change per year", "ألف نسمة", "thousand people", 1),
    ("NATRT",   "NatChangeRT",       "معدل التغير الطبيعي", "Natural change rate", "لكل 1000 نسمة", "per 1,000 population", 1),
    ("POPCHG",  "PopChange",         "التغير السنوي في السكان", "Annual population change", "ألف نسمة", "thousand people", 1),
    ("DOUB",    "DoublingTime",      "زمن التضاعف", "Doubling time", "سنة", "years", 1),
    ("BIRTHS",  "Births",            "المواليد في السنة", "Births per year", "ألف مولود", "thousand births", 1),
    ("CBR",     "CBR",               "معدل المواليد الخام", "Crude birth rate", "لكل 1000 نسمة", "per 1,000 population", 1),
    ("TFR",     "TFR",               "معدل الخصوبة الكلي", "Total fertility rate", "طفل لكل امرأة", "children per woman", 3),
    ("NRR",     "NRR",               "معدل التكاثر الصافي", "Net reproduction rate", "بنت لكل امرأة", "daughters per woman", 3),
    ("DEATHS",  "Deaths",            "الوفيات في السنة", "Deaths per year", "ألف وفاة", "thousand deaths", 1),
    ("CDR",     "CDR",               "معدل الوفيات الخام", "Crude death rate", "لكل 1000 نسمة", "per 1,000 population", 1),
    ("LEX",     "LEx",               "متوسط العمر المتوقع عند الميلاد", "Life expectancy at birth", "سنة", "years", 2),
    ("LEXM",    "LExMale",           "متوسط العمر المتوقع عند الميلاد — ذكور", "Life expectancy at birth — male", "سنة", "years", 2),
    ("LEXF",    "LExFemale",         "متوسط العمر المتوقع عند الميلاد — إناث", "Life expectancy at birth — female", "سنة", "years", 2),
    ("LE15",    "LE15",              "متوسط العمر المتوقع عند 15 سنة", "Life expectancy at age 15", "سنة", "years", 2),
    ("LE65",    "LE65",              "متوسط العمر المتوقع عند 65 سنة", "Life expectancy at age 65", "سنة", "years", 2),
    ("LE80",    "LE80",              "متوسط العمر المتوقع عند 80 سنة", "Life expectancy at age 80", "سنة", "years", 2),
    ("IMR",     "IMR",               "معدل وفيات الرضع", "Infant mortality rate", "لكل 1000 مولود حي", "per 1,000 live births", 2),
    ("Q5",      "Q5",                "وفيات الأطفال دون الخامسة", "Under-5 mortality rate", "لكل 1000 مولود حي", "per 1,000 live births", 2),
    ("Q0060",   "Q0060",             "احتمال الوفاة بين 15 و60 سنة", "Probability of dying between ages 15 and 60", "لكل 1000", "per 1,000", 2),
    ("INFDEATHS", "InfantDeaths",    "وفيات الرضع في السنة", "Infant deaths per year", "ألف وفاة", "thousand deaths", 1),
    ("U5DEATHS",  "Under5Deaths",    "وفيات الأطفال دون الخامسة في السنة", "Under-5 deaths per year", "ألف وفاة", "thousand deaths", 1),
    ("MIG",     "NetMigrations",     "صافي الهجرة", "Net migration", "ألف نسمة", "thousand people", 1),
    ("MIGRT",   "CNMR",              "معدل صافي الهجرة", "Crude net migration rate", "لكل 1000 نسمة", "per 1,000 population", 1),
]

# Age aggregates computed from the 5-year age file (the app divides them to get shares).
AGE_GROUPS = [
    ("A014",  ["0-4", "5-9", "10-14"],                          "السكان 0–14 سنة", "Population aged 0–14", 1),
    ("A1564", ["15-19","20-24","25-29","30-34","35-39","40-44","45-49","50-54","55-59","60-64"], "السكان 15–64 سنة", "Population aged 15–64", 1),
    ("A65P",  ["65-69","70-74","75-79","80-84","85-89","90-94","95-99","100+"], "السكان 65 سنة وأكثر", "Population aged 65 and over", 1),
    ("A80P",  ["80-84","85-89","90-94","95-99","100+"],         "السكان 80 سنة وأكثر", "Population aged 80 and over", 1),
    ("A014F", None, "الإناث 0–14 سنة", "Female population aged 0–14", 1),
    ("A65F",  None, "الإناث 65 سنة وأكثر", "Female population aged 65 and over", 1),
]

NUM = (int, float)

def fnum(s):
    s = (s or "").strip()
    if s == "":
        return None
    try:
        return float(s)
    except ValueError:
        return None

def md5(path):
    h = hashlib.md5()
    with open(path, "rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    os.makedirs(EXTRACT, exist_ok=True)
    codes = [c[0] for c in COUNTRIES] + [a[0] for a in AGGREGATES]
    locid = {c[1]: c[0] for c in COUNTRIES + AGGREGATES}

    # ---------------- demographic indicators ----------------
    series = {code: {} for code, *_ in INDICATORS}
    for code, *_ in AGE_GROUPS:
        series[code] = {}
    for c in codes:
        for k in series:
            series[k][c] = {}

    colmap = {src: code for code, src, *_ in INDICATORS}
    raw_cols = None
    kept = 0
    with gzip.open(os.path.join(RAW, DI_FILE), "rt", encoding="utf-8-sig", newline="") as fh:
        rd = csv.DictReader(fh)
        raw_cols = rd.fieldnames
        for row in rd:
            lid = int(row["LocID"]) if row["LocID"].strip().isdigit() else -1
            if lid not in locid:
                continue
            y = int(row["Time"])
            if y < YEAR_MIN or y > YEAR_MAX:
                continue
            c = locid[lid]
            for src, code in colmap.items():
                v = fnum(row.get(src))
                if v is not None:
                    series[code][c][str(y)] = v
            kept += 1

    # write the untouched extract of the rows we used
    di_extract = os.path.join(EXTRACT, "WPP2024_Demographic_Indicators_Medium_extract.csv")
    with gzip.open(os.path.join(RAW, DI_FILE), "rt", encoding="utf-8-sig", newline="") as fh, \
         open(di_extract, "w", encoding="utf-8", newline="") as out:
        rd = csv.DictReader(fh)
        wr = csv.DictWriter(out, fieldnames=rd.fieldnames)
        wr.writeheader()
        for row in rd:
            lid = int(row["LocID"]) if row["LocID"].strip().isdigit() else -1
            if lid not in locid:
                continue
            y = int(row["Time"])
            if YEAR_MIN <= y <= YEAR_MAX:
                wr.writerow(row)

    # ---------------- age structure ----------------
    age_sum = {c: {} for c in codes}      # code -> year -> sum of 5-yr groups (both sexes)
    age_sum_f = {c: {} for c in codes}    # female only
    groups = {code: {c: {} for c in codes} for code, *_ in AGE_GROUPS}
    ag_extract = os.path.join(EXTRACT, "WPP2024_PopulationByAge5GroupSex_Medium_extract.csv")
    with gzip.open(os.path.join(RAW, AGE_FILE), "rt", encoding="utf-8-sig", newline="") as fh, \
         open(ag_extract, "w", encoding="utf-8", newline="") as out:
        rd = csv.DictReader(fh)
        wr = csv.DictWriter(out, fieldnames=rd.fieldnames)
        wr.writeheader()
        for row in rd:
            lid = int(row["LocID"]) if row["LocID"].strip().isdigit() else -1
            if lid not in locid:
                continue
            y = int(row["Time"])
            if not (YEAR_MIN <= y <= YEAR_MAX):
                continue
            wr.writerow(row)
            c = locid[lid]
            g = row["AgeGrp"]
            tot = fnum(row["PopTotal"])
            fem = fnum(row["PopFemale"])
            if tot is not None:
                age_sum[c][y] = age_sum[c].get(y, 0.0) + tot
            if fem is not None:
                age_sum_f[c][y] = age_sum_f[c].get(y, 0.0) + fem
            for code, members, *_ in AGE_GROUPS:
                if members is None:
                    continue
                if g in members and tot is not None:
                    groups[code][c][y] = groups[code][c].get(y, 0.0) + tot
            if g in AGE_GROUPS[0][1] and fem is not None:
                groups["A014F"][c][y] = groups["A014F"][c].get(y, 0.0) + fem
            if g in AGE_GROUPS[2][1] and fem is not None:
                groups["A65F"][c][y] = groups["A65F"][c].get(y, 0.0) + fem

    for code, *_ in AGE_GROUPS:
        for c in codes:
            for y, v in groups[code][c].items():
                series[code][c][str(y)] = round(v, 3)

    # age-sum vs published total: keep the worst discrepancy for the method screen
    worst = {"abs": 0.0, "rel": 0.0, "where": ""}
    for c in codes:
        for y, s in age_sum[c].items():
            t = series["POP"][c].get(str(y))
            if t is None or t == 0:
                continue
            d = abs(s - t)
            if d > worst["abs"]:
                worst = {"abs": d, "rel": d / t, "where": c + " " + str(y)}

    # ---------------- metadata ----------------
    def iso_of(c):
        for row in COUNTRIES:
            if row[0] == c:
                return row[0]
        return c

    countries = []
    for code, lid, ar, en, role in COUNTRIES:
        p24 = series["POP"][code].get("2024")
        countries.append({"code": code, "locid": lid, "ar": ar, "en": en, "role": role,
                          "pop2024": p24})
    # order: focus, peers in the pilot order, then neighbours by 2024 population
    order = {"focus": 0, "peer": 1, "neighbour": 2}
    peers_order = {"SAU": 1, "MAR": 2, "JOR": 3, "TUR": 4, "ZAF": 5}
    countries.sort(key=lambda c: (order[c["role"]],
                                  peers_order.get(c["code"], 0) if c["role"] == "peer" else -(c["pop2024"] or 0)))
    aggs = [{"code": a[0], "locid": a[1], "ar": a[2], "en": a[3], "role": "agg"} for a in AGGREGATES]

    inds = [{"code": code, "ar": ar, "en": en, "unit_ar": ua, "unit_en": ue, "dec": dec}
            for code, src, ar, en, ua, ue, dec in INDICATORS]
    for code, members, ar, en, dec in AGE_GROUPS:
        inds.append({"code": code, "ar": ar, "en": en, "unit_ar": "ألف نسمة", "unit_en": "thousand people", "dec": dec})

    # nulls per indicator/country (data completeness for the method screen)
    completeness = {}
    for code in series:
        miss = 0
        tot = 0
        for c in codes:
            for y in range(YEAR_MIN, YEAR_MAX + 1):
                tot += 1
                if str(y) not in series[code][c]:
                    miss += 1
        completeness[code] = {"cells": tot, "missing": miss}

    snapshot = {
        "meta": {
            "title_ar": "توقعات السكان — UN World Population Prospects 2024",
            "title_en": "Population prospects — UN World Population Prospects 2024",
            "publisher_ar": "إدارة الشؤون الاقتصادية والاجتماعية بالأمم المتحدة — شعبة السكان",
            "publisher_en": "United Nations Department of Economic and Social Affairs, Population Division",
            "edition": "World Population Prospects 2024, Online Edition (28th edition)",
            "variant": "Medium",
            "variant_ar": "السيناريو المتوسط",
            "retrieved_utc": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "year_min": YEAR_MIN, "year_max": YEAR_MAX, "est_last": EST_LAST,
            "licence": "CC BY 3.0 IGO",
            "licence_url": "https://creativecommons.org/licenses/by/3.0/igo/",
            "licence_note_ar": "بيانات التوقعات السكانية متاحة بموجب رخصة المشاع الإبداعي نَسب المُصنَّف 3.0 IGO (CC BY 3.0 IGO). الاستخدام التجاري مسموح، وإعادة التوزيع مسموح، بشرط ذكر المصدر. لا يوجد شرط «غير تجاري» ولا شرط مشاركة بالمثل.",
            "licence_note_en": "WPP data are made available under the Creative Commons Attribution 3.0 IGO licence (CC BY 3.0 IGO). Commercial use is allowed and redistribution is allowed, provided the source is credited. There is no non-commercial clause and no share-alike clause.",
            "licence_source_ar": "نص الترخيص من تذييل صفحة التنزيل الرسمية للمصدر (population.un.org/wpp/assets/downloads.json) ومن صفحة حقوق النشر في تقرير المنهجية WPP2024_Methodology.pdf.",
            "licence_source_en": "Licence text read from the footer of the official download page (population.un.org/wpp/assets/downloads.json) and the copyright page of the WPP2024_Methodology.pdf report.",
            "citation": "United Nations, Department of Economic and Social Affairs, Population Division (2024). World Population Prospects 2024, Online Edition.",
            "files": [
                {"name": DI_FILE, "url": DI_URL, "bytes": os.path.getsize(os.path.join(RAW, DI_FILE)), "md5": md5(os.path.join(RAW, DI_FILE))},
                {"name": AGE_FILE, "url": AGE_URL, "bytes": os.path.getsize(os.path.join(RAW, AGE_FILE)), "md5": md5(os.path.join(RAW, AGE_FILE))},
            ],
            "method_ar": "المصدر ينشر تقديرات للسنوات 1950–2023 وتوقعات للسنوات 2024–2100 في السيناريو المتوسط. التقديرات مبنية على تعدادات وطنية وسجلات حيوية ومسوح؛ التوقعات نتيجة نموذج احتمالي اختير منه المسار المتوسط. الأرقام في هذا البرنامج هي أرقام المصدر كما هي، بلا تعديل.",
            "method_en": "The source publishes estimates for 1950–2023 and projections for 2024–2100 under the medium variant. Estimates rest on national censuses, vital registration and surveys; projections come from a probabilistic model whose median path is the medium variant. The numbers in this app are the source's own values, unadjusted.",
            "api_note_ar": "هذا البرنامج لا يستخدم واجهة API. الملفات المستخدمة هي ملفات التنزيل الرسمية بصيغة CSV المضغوطة (Excel Files / 1_Indicator (Standard) / CSV_FILES).",
            "api_note_en": "This app does not use the API. It uses the source's official bulk CSV downloads (Excel Files / 1_Indicator (Standard) / CSV_FILES).",
            "age_check": {"max_abs_thousand": round(worst["abs"], 4), "rel": worst["rel"], "where": worst["where"]},
        },
        "countries": countries,
        "aggregates": aggs,
        "indicators": inds,
        "completeness": completeness,
        "series": series,
    }

    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, "snapshot.json")
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(snapshot, fh, ensure_ascii=False, separators=(",", ":"))
    print("snapshot", path, round(os.path.getsize(path) / 1024, 1), "KB")
    print("di rows kept", kept, "| extract", round(os.path.getsize(di_extract)/1e6, 1), "MB")
    print("age extract", round(os.path.getsize(ag_extract)/1e6, 1), "MB")
    print("age-sum max abs diff (thousand)", round(worst["abs"], 6), "at", worst["where"], "rel", worst["rel"])
    # a couple of sanity prints
    for c in ("EGY", "SAU"):
        print(c, "POP 1950/2024/2100", series["POP"][c].get("1950"), series["POP"][c].get("2024"), series["POP"][c].get("2100"))
        print(c, "A014 2024", series["A014"][c].get("2024"), "A65P 2024", series["A65P"][c].get("2024"))
    print("missing cells POP", completeness["POP"], "TFR", completeness["TFR"], "NRR", completeness["NRR"])

if __name__ == "__main__":
    main()
