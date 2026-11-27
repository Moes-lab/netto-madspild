"""
Laver alle målinger i data/ om til én flad tabel: export/maalinger.csv
Én række pr. nedsat vare pr. måling. Filen kan åbnes i Tableau eller Excel.

Kør fra projektmappen:   python scripts/lav_csv.py
Scriptet læser kun filerne i data/. Det ændrer og sletter intet.
"""
import csv
import glob
import json
import os
from datetime import datetime

# Gå til projektmappen (mappen over scripts/), så stierne altid passer.
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))

KOLONNER = [
    "measured_at", "dato", "ugedag", "time", "store", "category", "subcategory",
    "product", "product_ean", "offer_ean", "original_price", "new_price",
    "discount_kr", "percent_discount", "rabat_niveau", "stock", "stock_unit",
    "offer_start", "offer_end", "kilde_fil",
]
UGEDAGE = ["mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag", "søndag"]

def rabat_niveau(p):
    """Del rabatten op i tre niveauer, så Tableau kan gruppere dem."""
    if p < 30:
        return "Under 30 %"
    if p < 50:
        return "30-49 %"
    return "50 % og mere"

rækker = []
# Kun data/ÅÅÅÅ-MM-DD/TTMM.json. data/fejl/ springes over (fejlsvar er ikke målinger).
for fil in sorted(glob.glob(os.path.join("data", "*", "*.json"))):
    dagmappe = os.path.basename(os.path.dirname(fil))
    if dagmappe == "fejl":
        continue
    # Tidspunktet for målingen kommer fra mappe og filnavn, fx 2026-11-20/1006.json
    kl = os.path.splitext(os.path.basename(fil))[0][:4]
    målt = datetime.strptime(f"{dagmappe} {kl}", "%Y-%m-%d %H%M")
    with open(fil, encoding="utf-8") as f:
        butikker = json.load(f)
    for butik in butikker:
        for vare in butik.get("clearances", []):
            offer, product = vare["offer"], vare["product"]
            kategori = (product.get("categories", {}).get("da") or "Ukendt").split(">")
            rækker.append({
                "measured_at": målt.strftime("%Y-%m-%d %H:%M"),
                "dato": målt.strftime("%Y-%m-%d"),
                "ugedag": UGEDAGE[målt.weekday()],
                "time": målt.hour,
                "store": butik["store"]["name"],
                "category": kategori[0],
                "subcategory": kategori[1] if len(kategori) > 1 else "",
                "product": product.get("description", ""),
                "product_ean": product.get("ean", ""),
                "offer_ean": offer.get("ean", ""),
                "original_price": offer.get("originalPrice"),
                "new_price": offer.get("newPrice"),
                "discount_kr": offer.get("discount"),
                "percent_discount": offer.get("percentDiscount"),
                "rabat_niveau": rabat_niveau(offer.get("percentDiscount", 0)),
                "stock": offer.get("stock"),
                "stock_unit": offer.get("stockUnit", ""),
                "offer_start": offer.get("startTime", ""),
                "offer_end": offer.get("endTime", ""),
                "kilde_fil": fil.replace("\\", "/"),
            })

os.makedirs("export", exist_ok=True)
# utf-8-sig = UTF-8 med en markør, så Excel også viser æ, ø og å rigtigt.
with open(os.path.join("export", "maalinger.csv"), "w", newline="", encoding="utf-8-sig") as f:
    skriver = csv.DictWriter(f, fieldnames=KOLONNER)
    skriver.writeheader()
    skriver.writerows(rækker)

målinger = len({r["measured_at"] for r in rækker})
print(f"Færdig: {len(rækker)} rækker fra {målinger} målinger gemt i export/maalinger.csv")
