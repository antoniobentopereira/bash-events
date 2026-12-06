"""Turn a picked photo or an AI image into the WebP files the Platform bundles (ticket 26).

Photos get the one warm grade and two sizes, 640 and 1280 px wide, each at most 200 KB:
    python scripts/webp.py photo <downloaded file> <stem>
    -> src/assets/photos/<stem>-640.webp and <stem>-1280.webp
    (stem: the supplier id, or <venue id>-<n> for a venue's gallery; then add its credit to
    src/visuals/credits.ts)

AI images keep their own colour and get one 1280 px file:
    python scripts/webp.py ai <file> <id>      (id: ana, juliana, sofia-moodboard, decoration-concept-1 ...)
    -> src/assets/ai/<id>.webp

Needs Python 3 with Pillow (pip install pillow). Not part of the build: the WebP files are committed.
"""

import sys
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

ROOT = Path(__file__).resolve().parent.parent
MAX_BYTES = 200 * 1024


def warm_grade(image: Image.Image) -> Image.Image:
    """The one grade every photo shares: a little warmer, softer blacks, slightly richer colour."""
    r, g, b = image.split()
    r = r.point(lambda v: min(255, round(v * 1.04 + 4)))
    g = g.point(lambda v: min(255, round(v * 1.01 + 3)))
    b = b.point(lambda v: round(v * 0.92 + 6))
    graded = Image.merge("RGB", (r, g, b))
    graded = ImageEnhance.Contrast(graded).enhance(0.95)
    return ImageEnhance.Color(graded).enhance(1.05)


def save_webp(image: Image.Image, width: int, target: Path) -> int:
    """Resize to the width (never up) and save at the best quality under 200 KB."""
    if image.width > width:
        image = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
    for quality in range(84, 40, -4):
        buffer = BytesIO()
        image.save(buffer, "WEBP", quality=quality, method=6)
        if buffer.tell() <= MAX_BYTES:
            target.write_bytes(buffer.getvalue())
            return buffer.tell()
    # Too busy to fit even at low quality: a little smaller, then try again.
    return save_webp(image, round(image.width * 0.9), target)


def main() -> None:
    if len(sys.argv) != 4 or sys.argv[1] not in ("photo", "ai"):
        sys.exit(__doc__)
    kind, source, stem = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
    image = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
    if kind == "photo":
        image = warm_grade(image)
        for width in (640, 1280):
            target = ROOT / "src/assets/photos" / f"{stem}-{width}.webp"
            print(f"{target.relative_to(ROOT)}: {save_webp(image, width, target) // 1024} KB")
    else:
        target = ROOT / "src/assets/ai" / f"{stem}.webp"
        print(f"{target.relative_to(ROOT)}: {save_webp(image, 1280, target) // 1024} KB")


if __name__ == "__main__":
    main()
