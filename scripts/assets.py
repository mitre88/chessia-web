"""Prepares the images of the site from the app's own material.

Usage: python3 scripts/assets.py <app repository>
"""
import pathlib, sys
import numpy as np
from PIL import Image, ImageFilter, ImageDraw

APP = pathlib.Path(sys.argv[1])
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img"
SHOTS = APP / "AppStoreAssets/raw/en-borde/iphone-17-pro"
SETS = APP / "ChessIA/Resources/Assets.xcassets"
OUT.mkdir(parents=True, exist_ok=True)

def webp(im, name, q=84):
    im.save(OUT / f"{name}.webp", quality=q, method=6)

# /img is cached for a day: give a file a new name when its picture changes
for src, name in dict(inicio="home", rivales="rivals", victoria="victory", ajustes="settings").items():
    im = Image.open(SHOTS / f"{src}.png").convert("RGB")
    webp(im.resize((720, round(720 * im.height / im.width)), Image.LANCZOS), f"screen-{name}-2")

# Details, cut straight from the same screenshots
webp(Image.open(SHOTS / "partida.png").convert("RGB").crop((15, 823, 1191, 1999)), "detail-board-2", 86)
webp(Image.open(SHOTS / "jaque.png").convert("RGB").crop((0, 356, 1206, 1130)), "detail-check", 86)
webp(Image.open(SHOTS / "entrenador.png").convert("RGB").crop((0, 356, 1206, 876)), "detail-tip-2", 86)
webp(Image.open(SHOTS / "rivales-nube.png").convert("RGB").crop((0, 636, 1206, 2470)).resize((960, 1460), Image.LANCZOS), "detail-cloud-2", 84)

for piece in "king queen rook bishop knight pawn".split():
    for color in ("white", "black"):
        webp(Image.open(SETS / f"Board/{piece}-{color}.imageset/{piece}-{color}.png").convert("RGBA"), f"{piece}-{color}", 88)

# Shadow a piece leaves on the board, away from the lamp
w = 384
m = Image.new("L", (w, w), 0)
d = ImageDraw.Draw(m)
d.ellipse((96, 296, 330, 372), fill=150)
m = m.filter(ImageFilter.GaussianBlur(15))
c = Image.new("L", (w, w), 0)
ImageDraw.Draw(c).ellipse((92, 306, 292, 368), fill=210)
c = c.filter(ImageFilter.GaussianBlur(6))
alpha = Image.fromarray(np.maximum(np.asarray(m), np.asarray(c)))
sh = Image.new("RGBA", (w, w), (14, 7, 3, 0)); sh.putalpha(alpha)
webp(sh, "piece-shadow", 80)

# The two kings that close the page: the black one has fallen in front of the white one
def king(color): return Image.open(SETS / f"Board/king-{color}.imageset/king-{color}.png").convert("RGBA")
kings = Image.new("RGBA", (640, 420), (0, 0, 0, 0))
floor = Image.new("L", kings.size, 0)
d = ImageDraw.Draw(floor)
d.ellipse((70, 318, 330, 396), fill=200)
d.ellipse((235, 330, 590, 402), fill=200)
shade = Image.new("RGBA", kings.size, (8, 4, 2, 0)); shade.putalpha(floor.filter(ImageFilter.GaussianBlur(16)))
kings.alpha_composite(shade)
kings.alpha_composite(king("white"), (0, 4))
fallen = king("black").rotate(-84, resample=Image.BICUBIC, expand=True)
fallen = fallen.crop(fallen.getbbox())
kings.alpha_composite(fallen, (262, 398 - fallen.height))
webp(kings, "kings", 88)

# Walnut from the frame of the board, for the shelf under the pieces
surface = Image.open(SETS / "Board/surface.imageset/surface.jpg").convert("RGB")
webp(surface.crop((120, 1478, 1416, 1514)), "walnut", 82)

icon = Image.open(SETS / "AppIcon.appiconset/AppIcon-1024.png").convert("RGB")
webp(icon.resize((256, 256), Image.LANCZOS), "app-icon", 90)
icon.resize((512, 512), Image.LANCZOS).save(ROOT / "src/app/icon.png")
icon.resize((180, 180), Image.LANCZOS).save(ROOT / "src/app/apple-icon.png")

# Share images. Fonts: Gloock and Hanken Grotesk (OFL), passed as extra arguments
if len(sys.argv) > 3:
    from PIL import ImageFont
    display, text = sys.argv[2:4]
    scene = Image.open(sys.argv[4]).convert("RGB")
    for lang, title, tag in (("en", "Can you beat the AI?", "Chess meets AI"), ("es", "¿Puedes vencer a la IA?", "Ajedrez con IA")):
        og = scene.copy()
        d = ImageDraw.Draw(og)
        size = 112
        while ImageFont.truetype(display, size).getlength(title) > 1080: size -= 1
        d.text((60, 118), title, font=ImageFont.truetype(display, size), fill="#F5F5F5", anchor="lm")
        bold = ImageFont.truetype(text, 40); bold.set_variation_by_axes([800])
        d.text((60, 560), "Chess", font=bold, fill="#F5F5F5", anchor="lm")
        d.text((60 + bold.getlength("Chess"), 560), "IA", font=bold, fill="#C9A84C", anchor="lm")
        plain = ImageFont.truetype(text, 28); plain.set_variation_by_axes([500])
        d.text((60, 210), tag, font=plain, fill="#C9A84C", anchor="lm")
        og.save(OUT / f"og-{lang}.jpg", quality=88)
