"""Lossless WebP copies of the site's pictures (tools/img/**/*.png -> .webp beside each), for the page to load first;
the PNGs stay for the README and notes and as the page's fallback. Only missing or older copies are made, so a rerun is quick.

    python tools/webp.py
"""
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image

IMG = Path(__file__).resolve().parent / "img"


def convert(png):
    webp = png.with_suffix(".webp")
    if webp.exists() and webp.stat().st_mtime >= png.stat().st_mtime:
        return 0
    with Image.open(png) as im:
        im.save(webp, "WEBP", lossless=True, quality=100, method=6)
    return 1


def main():
    pngs = sorted(IMG.rglob("*.png"))
    for webp in IMG.rglob("*.webp"):   # a picture that was removed takes its copy with it
        if not webp.with_suffix(".png").exists():
            webp.unlink()
    with ProcessPoolExecutor() as pool:
        made = sum(pool.map(convert, pngs, chunksize=8))
    print("webp: %d made, %d up to date" % (made, len(pngs) - made))


if __name__ == "__main__":
    main()
