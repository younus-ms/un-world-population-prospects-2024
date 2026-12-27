#!/usr/bin/env python3
"""Assemble the single-file app: src parts + data/snapshot.json -> dist/UN-WPP-2024.html"""
import json, os, glob, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "src")
DIST = os.path.join(ROOT, "dist")
OUT = os.path.join(DIST, "UN-WPP-2024.html")

def main():
    data = json.load(open(os.path.join(ROOT, "data", "snapshot.json"), encoding="utf-8"))
    # JSON that is safe inside a <script> element
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    parts = sorted(glob.glob(os.path.join(SRC, "*")))
    order = [p for p in parts if os.path.basename(p).startswith(("01-", "02-", "03-", "04-", "05", "06-", "99-"))]
    html = []
    for p in order:
        txt = open(p, encoding="utf-8").read()
        if "__DATA__" in txt:
            txt = txt.replace("__DATA__", blob)
        html.append(txt)
    os.makedirs(DIST, exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as fh:
        fh.write("\n".join(html))
    print("wrote", OUT, round(os.path.getsize(OUT)/1024/1024, 2), "MB")
    print("parts:", [os.path.basename(p) for p in order])

if __name__ == "__main__":
    main()
