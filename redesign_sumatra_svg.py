from pathlib import Path
from xml.etree import ElementTree as ET
import sys

BASE_DIR = Path(__file__).resolve().parent
HERO_DIR = BASE_DIR / "src" / "lib" / "assets" / "hero"

filename = (
    Path(sys.argv[1]).name
    if len(sys.argv) > 1
    else "sumatra-riau-hero.svg"
)

source = HERO_DIR / filename
target = HERO_DIR / "sumatra-riau-hero-polished.svg"

if not source.is_file():
    raise FileNotFoundError(f"SVG tidak ditemukan: {source}")

if source.resolve() == target.resolve():
    raise ValueError("File sumber dan output tidak boleh sama.")

original = source.read_text(encoding="utf-8")

palette = {
    "#0C3B66": "#103B63",
    "#1E5B88": "#3279A4",
    "#042342": "#214D73",
    "#8CE2FF": "#A6F1FF",
    "#58C7F4": "#65D6F5",
    "#01AFEE": "#159CCB",
    "#0D6AA3": "#0E5B86",
}

redesigned = original

for old_color, new_color in palette.items():
    count = redesigned.count(old_color)

    redesigned = redesigned.replace(old_color, new_color)

    print(f"[COLOR] {old_color} -> {new_color}: {count}")

def geometry(xml):
    root = ET.fromstring(xml)

    return [
        (
            element.tag,
            element.get("id"),
            element.get("d"),
            element.get("points"),
            element.get("transform"),
            element.get("clip-path"),
        )
        for element in root.iter()
        if element.tag.rsplit("}", 1)[-1]
        in {"g", "path", "polygon", "clipPath"}
    ]

original_geometry = geometry(original)
redesigned_geometry = geometry(redesigned)

if original_geometry != redesigned_geometry:
    raise ValueError("Geometri berubah. Proses dihentikan.")

ET.fromstring(redesigned)

target.write_text(redesigned, encoding="utf-8")

print("\n" + "=" * 60)
print("SVG REDESIGN SUCCESS")
print("=" * 60)
print(f"Source   : {source}")
print(f"Output   : {target}")
print(f"Geometry : {len(original_geometry)} elements")
print(f"Size     : {target.stat().st_size / 1024:.2f} KB")
print("XML      : VALID")
print("Geometry : PRESERVED")