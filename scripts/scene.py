"""Builds the hero board: the app's board surface seen from the player's chair.

Reads the board and piece renders of the app, projects the board through a
pinhole camera and writes the image plus the position of each square, so the
page can stand every piece on the right spot.

Usage: python3 scripts/scene.py <Board assets folder> [share-background.png]
"""
import json, math, pathlib, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageEnhance

SRC = pathlib.Path(sys.argv[1])
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "img"
W, H = 2400, 1330           # canvas of the scene
SS = 2                      # supersampling
BORDER, HALF = 0.64, 4.64   # in squares
THICK = 0.42
ELEV, YAW, DIST, FOV = math.radians(27), math.radians(-17), 14.5, 1.86
CENTER = (0.51, 0.485)
PIECE = 1.08 * 1.34         # side of the piece image, in squares

ce, se = math.cos(ELEV), math.sin(ELEV)
cy, sy = math.cos(YAW), math.sin(YAW)

def project(x, y, z=0.0):
    """Board coordinates (x to the h file, y away from the player) to canvas pixels."""
    xr, yr = cy * x - sy * y, sy * x + cy * y
    depth = DIST + yr * ce - z * se
    up = yr * se + z * ce
    f = FOV * W / 2
    return (CENTER[0] * W + f * xr / depth, CENTER[1] * H - f * up / depth, f / depth)

def homography(src, dst):
    rows, rhs = [], []
    for (x, y), (u, v) in zip(src, dst):
        rows += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]
        rhs += [u, v]
    return np.linalg.solve(np.array(rows, float), np.array(rhs, float))

surface = Image.open(SRC / "surface.imageset" / "surface.jpg").convert("RGB")
n = surface.width
mask = Image.new("L", (n, n), 0)
ImageDraw.Draw(mask).rounded_rectangle((3, 3, n - 4, n - 4), radius=int(n / 9.28 * 0.30), fill=255)

def layer(z):
    corners = [(-HALF, HALF), (HALF, HALF), (HALF, -HALF), (-HALF, -HALF)]
    dst = [tuple(c * SS for c in project(x, y, z)[:2]) for x, y in corners]
    return homography(dst, [(0, 0), (n, 0), (n, n), (0, n)])

size = (W * SS, H * SS)
scene = Image.new("RGBA", size, (0, 0, 0, 0))
# Side of the board: the outline stacked from the table up
steps = 46
for i in range(steps):
    t = i / (steps - 1)
    m = mask.transform(size, Image.PERSPECTIVE, layer(-THICK * (1 - t)), Image.BILINEAR)
    shade = 0.30 + 0.34 * t
    if 0.80 < t < 0.87: color = (150, 118, 46)      # brass line
    elif t > 0.97: color = (128, 96, 74)
    else: color = tuple(int(c * shade) for c in (104, 72, 54))
    scene.paste(Image.new("RGBA", size, color + (255,)), (0, 0), m)
top = surface.transform(size, Image.PERSPECTIVE, layer(0), Image.BICUBIC)
topm = mask.transform(size, Image.PERSPECTIVE, layer(0), Image.BILINEAR)
scene.paste(top, (0, 0), topm)
scene = scene.resize((W, H), Image.LANCZOS)

# Lamp over the middle of the board, falling off to the corners
yy, xx = np.mgrid[0:H, 0:W]
d = np.hypot((xx / W - 0.47) / 0.50, (yy / H - 0.50) / 0.55)
light = np.clip(1.12 - 0.62 * d ** 1.7, 0.34, 1.12)[..., None]
a = np.asarray(scene).astype(float)
warm = np.array([1.03, 0.98, 0.90])
a[..., :3] = np.clip(a[..., :3] * light * warm, 0, 255)
scene = Image.fromarray(a.astype("uint8"), "RGBA")
scene.save(OUT / "board-scene.webp", quality=86, method=6)

squares = {}
for file in range(8):
    for rank in range(8):
        u, v, s = project(file - 3.5, rank - 3.5)
        squares["abcdefgh"[file] + str(rank + 1)] = [round(u / W * 100, 3), round(v / H * 100, 3), round(s * PIECE / W * 100, 3)]
grid = [[[round(c / d * 100, 3) for c, d in zip(project(x - 4, y - 4)[:2], (W, H))] for x in range(9)] for y in range(9)]
(ROOT / "src" / "scene.json").write_text(json.dumps({"width": W, "height": H, "squares": squares, "grid": grid}, separators=(",", ":")) + "\n")

if len(sys.argv) > 2:
    pos = dict(Kc1="wk", Qb3="wq", Rd1="wr", Bg5="wb", ke8="bk", qe6="bq", nd7="bn", bf8="bb", rh8="br")
    for s in "a2 b2 c2 e4 f2 g2 h2".split(): pos["P" + s] = "wp"
    for s in "a7 e5 f7 g7 h7".split(): pos["p" + s] = "bp"
    names = dict(k="king", q="queen", r="rook", b="bishop", n="knight", p="pawn")
    glow = np.clip(1 - np.hypot((xx / W - 0.55) / 0.55, (yy / H - 0.45) / 0.55), 0, 1)[..., None]
    base = np.array([10, 10, 10]) + glow * np.array([62, 42, 22])
    bg = Image.fromarray(base.astype("uint8"), "RGB").convert("RGBA"); bg.alpha_composite(scene)
    shadow = Image.open(OUT / "piece-shadow.webp").convert("RGBA")
    for key, c in sorted(pos.items(), key=lambda kv: squares[kv[0][1:]][1]):
        u, v, s = squares[key[1:]]
        side = int(s * W / 100)
        name = f"{names[c[1]]}-{'white' if c[0]=='w' else 'black'}"
        im = Image.open(SRC / f"{name}.imageset" / f"{name}.png").convert("RGBA").resize((side, side), Image.LANCZOS)
        bg.alpha_composite(shadow.resize((side, side)), (int(u * W / 100 - side / 2), int(v * H / 100 - side * 0.87)))
        bg.alpha_composite(im, (int(u * W / 100 - side / 2), int(v * H / 100 - side * 0.87)))
    # Share image: the scene pushed to the right, under the headline
    og = Image.new("RGB", (1200, 630), (10, 10, 10))
    small = bg.convert("RGB").resize((1060, round(1060 * H / W)), Image.LANCZOS)
    og.paste(small, (180, 630 - small.height + 40))
    og.save(sys.argv[2])
