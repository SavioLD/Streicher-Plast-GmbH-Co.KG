"""Web-Versionen der Fotos fuer die Karriereseite (kleinere Dateien).

Originale: bilder/fotos/  ->  Web: bilder/web/  (JPEG q80, progressiv)
    python3 bilder/web_versionen.py
"""
from pathlib import Path
from PIL import Image

HERE = Path(__file__).resolve().parent
for src in sorted((HERE / "fotos").glob("*.jpg")):
    im = Image.open(src).convert("RGB")
    out = HERE / "web" / src.name
    im.save(out, quality=80, optimize=True, progressive=True)
    print(out.relative_to(HERE.parent), round(out.stat().st_size / 1024), "KB")
