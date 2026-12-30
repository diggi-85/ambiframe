#!/usr/bin/env python3
"""Baut custom_components/ambiframe/places.tsv.gz aus GeoNames cities1000.txt (CC BY 4.0, https://www.geonames.org).

python3 scripts/build-places.py cities1000.txt
"""
import gzip
import sys
from pathlib import Path

OUT = Path(__file__).parent.parent / "custom_components" / "ambiframe" / "places.tsv.gz"
rows = []
for line in Path(sys.argv[1]).read_text(encoding="utf-8").splitlines():
    f = line.split("\t")
    # Stadtteile, aufgegebene und historische Orte sind keine Ortsnamen für ein Foto
    if f[7] in ("PPLX", "PPLQ", "PPLW", "PPLH", "PPLCH"):
        continue
    rows.append((round(float(f[4]), 3), round(float(f[5]), 3), int(f[14] or 0), f[8], f[1]))
rows.sort()
OUT.write_bytes(gzip.compress("".join("\t".join(map(str, r)) + "\n" for r in rows).encode(), 9, mtime=0))
print(len(rows), "Orte,", OUT.stat().st_size // 1024, "KB")
