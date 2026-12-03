#!/usr/bin/env python3
"""Generate Android launcher and launch-screen resources from SchoolNet artwork."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
RES = ROOT / "android/app/src/main/res"
ASSETS = ROOT / "assets"
GREEN = (23, 107, 91, 255)
PALE = (234, 242, 235, 255)

mark = Image.open(ASSETS / "schoolnet-mark.png").convert("RGBA")
# Keep an inset safe zone so adaptive icon masks do not trim the symbol.
mark.thumbnail((640, 640), Image.Resampling.LANCZOS)

def save_icon(size: int, name: str):
    canvas = Image.new("RGBA", (size, size), GREEN)
    symbol = mark.copy()
    symbol.thumbnail((int(size * .66), int(size * .66)), Image.Resampling.LANCZOS)
    canvas.alpha_composite(symbol, ((size-symbol.width)//2, (size-symbol.height)//2))
    canvas.save(name, optimize=True)

for density, px in {"mdpi":48,"hdpi":72,"xhdpi":96,"xxhdpi":144,"xxxhdpi":192}.items():
    folder = RES / f"mipmap-{density}"
    folder.mkdir(parents=True, exist_ok=True)
    save_icon(px, folder / "ic_launcher.png")
    save_icon(px, folder / "ic_launcher_round.png")
    foreground = Image.new("RGBA", (px, px), (0,0,0,0))
    symbol = mark.copy(); symbol.thumbnail((int(px*.66), int(px*.66)), Image.Resampling.LANCZOS)
    foreground.alpha_composite(symbol, ((px-symbol.width)//2, (px-symbol.height)//2))
    foreground.save(folder / "ic_launcher_foreground.png", optimize=True)

# Adaptive icon with a clean solid background and a safely inset foreground mark.
(RES/"mipmap-anydpi-v26").mkdir(parents=True, exist_ok=True)
(RES/"mipmap-anydpi-v26/ic_launcher.xml").write_text('''<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background" />\n    <foreground android:drawable="@drawable/ic_launcher_foreground" />\n</adaptive-icon>\n''')
(RES/"mipmap-anydpi-v26/ic_launcher_round.xml").write_text('''<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n    <background android:drawable="@color/ic_launcher_background" />\n    <foreground android:drawable="@drawable/ic_launcher_foreground" />\n</adaptive-icon>\n''')
(RES/"drawable-v24").mkdir(parents=True, exist_ok=True)
# A real transparent bitmap keeps the adaptive icon foreground crisp and avoids
# retaining Capacitor's generated grid-vector placeholder.
v24_foreground = RES/"drawable-v24/ic_launcher_foreground.xml"
if v24_foreground.exists():
    v24_foreground.unlink()
foreground_dir = RES/"drawable-nodpi"
foreground_dir.mkdir(parents=True, exist_ok=True)
fg = Image.new("RGBA", (432,432), (0,0,0,0))
fg_mark = mark.copy(); fg_mark.thumbnail((276,276), Image.Resampling.LANCZOS)
fg.alpha_composite(fg_mark, ((432-fg_mark.width)//2, (432-fg_mark.height)//2))
fg.save(foreground_dir/"ic_launcher_foreground.png", optimize=True)
# Replace the scaffold's decorative grid background with the brand green.
(RES/"values/ic_launcher_background.xml").write_text('''<?xml version="1.0" encoding="utf-8"?>\n<resources><color name="ic_launcher_background">#176B5B</color></resources>\n''')

# Generate a branded, locally bundled splash bitmap and replace all template variants.
splash = Image.new("RGBA", (1080, 1920), PALE)
draw = ImageDraw.Draw(splash)
# Soft decorative corner shapes echo the landing-page palette.
draw.ellipse((760, -230, 1320, 340), fill=(218, 235, 221, 255))
draw.ellipse((-260, 1480, 320, 2060), fill=(219, 237, 224, 255))
logo = mark.copy(); logo.thumbnail((430, 430), Image.Resampling.LANCZOS)
splash.alpha_composite(logo, ((1080-logo.width)//2, 650))
try:
    font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 72)
except OSError:
    font = ImageFont.load_default()
text = "SchoolNet"
bounds = draw.textbbox((0,0), text, font=font)
draw.text(((1080-(bounds[2]-bounds[0]))//2, 1110), text, fill=(25,65,52,255), font=font)
try:
    small = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 28)
except OSError:
    small = ImageFont.load_default()
sub = "A brighter way to learn together"
b = draw.textbbox((0,0), sub, font=small)
draw.text(((1080-(b[2]-b[0]))//2, 1210), sub, fill=(92,119,103,255), font=small)
splash.save(ASSETS/"schoolnet-splash.png", optimize=True)
for folder in [RES/"drawable"] + sorted(RES.glob("drawable-port-*")) + sorted(RES.glob("drawable-land-*")):
    folder.mkdir(parents=True, exist_ok=True)
    if "land" in folder.name:
        oriented = splash.rotate(90, expand=True)
        oriented.thumbnail((1920,1080), Image.Resampling.LANCZOS)
        oriented.save(folder/"splash.png", optimize=True)
    elif folder.name == "drawable":
        splash.save(folder/"splash.png", optimize=True)
    else:
        scaled=splash.copy(); scaled.thumbnail((1080,1920), Image.Resampling.LANCZOS); scaled.save(folder/"splash.png", optimize=True)
print("SchoolNet launcher and splash resources generated")
