"""Hochskalierte Arbeitskopien der Original-Fotos fuer Creatives und Hero.

Die Originale in bilder/ sind nur 481 x 384 px und bleiben unveraendert.
Hier entstehen 2,25-fach vergroesserte Kopien (Lanczos + leichte
Nachschaerfung) - besser als das Hochskalieren im Browser.

    python3 creatives/fotos_vorbereiten.py
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
FOTOS = {"streicherplast-einrichter.png": "einrichter-2x.jpg",
         "streicherplast-gebaeude.png": "gebaeude-2x.jpg"}
for src, dst in FOTOS.items():
    im = Image.open(ROOT / "bilder" / src).convert("RGB")
    big = im.resize((round(im.width * 2.25), round(im.height * 2.25)), Image.LANCZOS)
    big = big.filter(ImageFilter.UnsharpMask(radius=1.6, percent=65, threshold=2))
    out = ROOT / "creatives" / "fotos" / dst
    big.save(out, quality=92, optimize=True, progressive=True)
    print(out.relative_to(ROOT), big.size)
