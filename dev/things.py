"""Laver billederne til kataloget: python3 dev/things.py (kræver build og webserver på 8765)"""
import subprocess, sys
from pathlib import Path
from PIL import Image
here = Path(__file__).resolve().parent
tmp = here / "dist" / "things.png"
code = (here / "sheet.py").read_text().replace('"([p,c,k])=>sheet(p,c,k.length?k:kinds)"', '"([p,c,k])=>sheet(p,c,k.length?k:kinds,false)"')
subprocess.run([sys.executable, "-c", code, str(tmp), "156", "12"], check=True)
out = here.parent / "custom_components/roommate/frontend/things.webp"
Image.open(tmp).save(out, quality=82, method=6)
print(out.stat().st_size // 1000, "kB")
