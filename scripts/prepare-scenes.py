"""
Prepare scene images for the website.

Reads the original artwork from design-source/scenes/ (kept out of public/ so it is never deployed)
and writes web-ready files to public/scenes/ under the names the site looks up.

    python scripts/prepare-scenes.py

Re-run it whenever an original is replaced. It also:
  - removes the dark halo left around grow-3 and grow-4,
  - lines the five growth stages up on the same soil mound,
  - aligns the bird frames on the bird's orange breast so the wingbeat does not jump,
  - writes the site icon, the logo mark, the social sharing image and the loading image,
  - finds the glowing fruit in project-tree and saves their positions for the project tree.
Requires Pillow and NumPy.
"""

import json
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "design-source", "scenes")
OUT = os.path.join(ROOT, "public", "scenes")
os.makedirs(OUT, exist_ok=True)


def src(name):
    """Find an original by its base name, ignoring doubled extensions like .jpg.png."""
    for f in os.listdir(SRC):
        if f.lower().startswith(name.lower() + "."):
            return Image.open(os.path.join(SRC, f))
    raise FileNotFoundError(name)


def save_webp(im, name, quality=80, max_w=None):
    if max_w and im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    path = os.path.join(OUT, name + ".webp")
    if im.mode == "RGBA":
        im.save(path, "WEBP", quality=quality, method=6, alpha_quality=90)
    else:
        im.convert("RGB").save(path, "WEBP", quality=quality, method=6)
    print(f"  {name}.webp  {im.width}x{im.height}  {os.path.getsize(path) // 1024} KB")
    return im


def trim(im, pad=0):
    box = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not box:
        return im
    l, t, r, b = box
    return im.crop((max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad)))


# ---------- halo removal for growth stages ----------

def box_mean(arr, r):
    k = 2 * r + 1
    p = np.pad(arr, r + 1, mode="edge").astype(np.float64)
    c = p.cumsum(0).cumsum(1)
    s = c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]
    return (s / (k * k))[: arr.shape[0], : arr.shape[1]]


def dehalo(im):
    """Keep textured soil and green leaves plus what they enclose; drop the smooth dark halo."""
    a = np.asarray(im.convert("RGBA")).astype(np.float32)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    L = 0.299 * r + 0.587 * g + 0.114 * b
    m = box_mean(L, 4)
    std = np.sqrt(np.clip(box_mean(L * L, 4) - m * m, 0, None))
    v = np.maximum(np.maximum(r, g), b)
    leaf = ((g - r) > 18) & (g > 70)
    textured = (std > 9) & (v > 60) & ((r - b) > 25)
    mask = (((textured | leaf) & (al > 40)) * 255).astype(np.uint8)
    mi = Image.fromarray(mask).filter(ImageFilter.MaxFilter(15)).filter(ImageFilter.MinFilter(15))
    w, h = mi.size
    inv = mi.point(lambda x: 255 if x < 128 else 0)
    border = Image.new("L", (w + 2, h + 2), 255)
    border.paste(inv, (1, 1))
    ImageDraw.floodfill(border, (0, 0), 128)
    outside = np.asarray(border)[1:-1, 1:-1] == 128
    solid = Image.fromarray(np.where(outside, 0, 255).astype(np.uint8))
    solid = solid.filter(ImageFilter.MinFilter(9)).filter(ImageFilter.MaxFilter(9))
    solid = solid.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(2.5))
    newa = np.minimum(al, np.asarray(solid).astype(np.float32))
    res = Image.fromarray(a[..., :3].astype(np.uint8))
    res.putalpha(Image.fromarray(newa.astype(np.uint8)))
    return res


# ---------- bird frame alignment ----------

def breast(im):
    """Centroid and area of the bird's orange breast."""
    a = np.asarray(im.convert("RGBA")).astype(np.int32)
    r, g, b, al = a[..., 0], a[..., 1], a[..., 2], a[..., 3]
    m = (r > 170) & (g > 60) & (g < 165) & (b < 90) & ((r - g) > 55) & (al > 200)
    ys, xs = np.nonzero(m)
    return xs.mean(), ys.mean(), len(xs)


def align_frames(names, out_names, width):
    frames = [src(n).convert("RGBA") for n in names]
    stats = [breast(f) for f in frames]
    ref_area = stats[1][2]
    placed = []
    for f, (cx, cy, area) in zip(frames, stats):
        s = (ref_area / area) ** 0.5
        f2 = f.resize((round(f.width * s), round(f.height * s)), Image.LANCZOS)
        placed.append((f2, cx * s, cy * s))
    # union bounds around the shared anchor (the breast centroid)
    lefts, tops, rights, bottoms = [], [], [], []
    for f2, ax, ay in placed:
        l, t, r, b = f2.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
        lefts.append(l - ax); tops.append(t - ay); rights.append(r - ax); bottoms.append(b - ay)
    L, T, R, B = min(lefts), min(tops), max(rights), max(bottoms)
    W, H = int(R - L) + 4, int(B - T) + 4
    for (f2, ax, ay), out in zip(placed, out_names):
        canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        canvas.paste(f2, (round(-L - ax) + 2, round(-T - ay) + 2), f2)
        save_webp(canvas, out, quality=82, max_w=width)
    return W, H


# ---------- glowing fruit detection ----------

def find_fruit(im, max_n=24):
    small = im.convert("RGB").resize((im.width // 4, im.height // 4), Image.BILINEAR)
    a = np.asarray(small).astype(np.int32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    m = (r > 235) & (g > 170) & (b < 150) & ((r - b) > 110)
    mask = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3))
    arr = np.asarray(mask).copy()
    h, w = arr.shape
    blobs = []
    for y in range(h):
        for x in range(w):
            if arr[y, x] == 255:
                stack, pts = [(x, y)], []
                arr[y, x] = 0
                while stack:
                    px, py = stack.pop()
                    pts.append((px, py))
                    for nx, ny in ((px + 1, py), (px - 1, py), (px, py + 1), (px, py - 1)):
                        if 0 <= nx < w and 0 <= ny < h and arr[ny, nx] == 255:
                            arr[ny, nx] = 0
                            stack.append((nx, ny))
                if 12 <= len(pts) <= 900:
                    xs, ys = zip(*pts)
                    span = max(max(xs) - min(xs), max(ys) - min(ys))
                    blobs.append({"x": round(sum(xs) / len(xs) / w * 100, 2), "y": round(sum(ys) / len(ys) / h * 100, 2), "d": round(span / w * 100, 2), "n": len(pts)})
    blobs.sort(key=lambda bl: -bl["n"])
    return blobs[:max_n]


def main():
    print("Photographs")
    for name, out in [
        ("hero-back", "hero-back"),
        ("mobile-hero", "hero-mobile"),
        ("forest-floor", "forest-floor"),
        ("about-roots", "roots"),
        ("service-tree", "service-tree"),
        ("mobile-services", "services-mobile"),
        ("project-tree", "project-tree"),
        ("mobile-projects", "projects-mobile"),
        ("tech-network", "tech-network"),
        ("forest-clearing", "forest-clearing"),
        ("contact-seed", "seed-sunrise"),
        ("about-hero", "page-about"),
        ("services-hero", "page-services"),
        ("projects-hero", "page-projects"),
        ("careers-hero", "page-careers"),
        ("contact-hero", "page-contact"),
    ]:
        save_webp(src(name), out, quality=80)

    print("Cut-outs")
    save_webp(src("hero-front").convert("RGBA"), "hero-tree", quality=82)  # the ancient tree layer
    save_webp(src("Lush Forest Floor Border").convert("RGBA"), "hero-front", quality=82, max_w=1800)
    save_webp(trim(src("bird-perched").convert("RGBA"), 4), "bird-perched", quality=82, max_w=700)
    save_webp(trim(src("seed").convert("RGBA"), 4), "seed", quality=82, max_w=400)
    fruit = trim(src("fruit").convert("RGBA"), 2)
    save_webp(fruit, "fruit", quality=82, max_w=360)
    save_webp(trim(src("loading-screen").convert("RGBA"), 4), "loading", quality=82, max_w=520)

    print("Bird frames (aligned on the breast)")
    size = align_frames(["bird-1", "bird-2", "bird-3"], ["bird-1", "bird-2", "bird-3"], 640)
    size_seed = align_frames(["bird-seed-1", "bird-seed-2", "bird-seed-3"], ["bird-seed-1", "bird-seed-2", "bird-seed-3"], 640)

    print("Growth stages (halo removed, aligned on the mound)")
    stages = []
    for i in range(1, 6):
        im = src(f"grow-{i}").convert("RGBA")
        if i in (3, 4):
            im = dehalo(im)
        stages.append(trim(im))
    target_w = 1000
    scaled = [s.resize((target_w, round(s.height * target_w / s.width)), Image.LANCZOS) for s in stages]
    canvas_h = max(s.height for s in scaled)
    for i, s in enumerate(scaled, 1):
        c = Image.new("RGBA", (target_w, canvas_h), (0, 0, 0, 0))
        c.paste(s, (0, canvas_h - s.height), s)
        save_webp(c, f"grow-{i}", quality=82)

    print("Brand")
    mark = trim(src("favicon").convert("RGBA"), 6)
    side = max(mark.size)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2), mark)
    sq.resize((512, 512), Image.LANCZOS).save(os.path.join(ROOT, "src", "app", "icon.png"))
    bg = Image.new("RGBA", (180, 180), (247, 245, 238, 255))
    small = sq.resize((150, 150), Image.LANCZOS)
    bg.paste(small, (15, 15), small)
    bg.convert("RGB").save(os.path.join(ROOT, "src", "app", "apple-icon.png"))
    os.makedirs(os.path.join(ROOT, "public", "brand"), exist_ok=True)
    m2 = mark.resize((round(mark.width * 160 / mark.height), 160), Image.LANCZOS)
    m2.save(os.path.join(ROOT, "public", "brand", "mark.webp"), "WEBP", quality=90, method=6)
    og = src("og-image").convert("RGB")
    og = og.resize((1200, round(og.height * 1200 / og.width)), Image.LANCZOS)
    top = (og.height - 630) // 2
    og.crop((0, top, 1200, top + 630)).save(os.path.join(ROOT, "public", "og-image.jpg"), quality=86)
    fav = os.path.join(ROOT, "src", "app", "favicon.ico")
    sq.resize((64, 64), Image.LANCZOS).save(fav, sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print("  icon.png, apple-icon.png, favicon.ico, brand/mark.webp, og-image.jpg")

    print("Measurements")
    fruit_box = np.asarray(fruit)
    a = fruit_box[..., 3] > 200
    gold = a & (fruit_box[..., 0] > 200) & (fruit_box[..., 1] > 110) & (fruit_box[..., 2] < 120)
    ys, xs = np.nonzero(gold)
    meta = {
        "birdFrame": {"w": size[0], "h": size[1]},
        "birdSeedFrame": {"w": size_seed[0], "h": size_seed[1]},
        # where the fruit body sits inside fruit.webp, so logos land on the fruit's face
        "fruitFace": {
            "x": round(xs.mean() / fruit.width * 100, 1),
            "y": round(ys.mean() / fruit.height * 100, 1),
            "d": round((xs.max() - xs.min()) / fruit.width * 100, 1),
        },
        "fruitAspect": round(fruit.width / fruit.height, 4),
        "glowingFruit": find_fruit(src("project-tree")),
    }
    with open(os.path.join(ROOT, "src", "data", "scene-meta.json"), "w") as fh:
        json.dump(meta, fh, indent=1)
    print("  src/data/scene-meta.json")


if __name__ == "__main__":
    sys.exit(main())
