# Banánlevelek a rendezvény részhez: muapi (flux-dev) fekete háttéren -> kivágás, sötétebb, kevésbé harsány zöld, WebP alfával.
# Forrás: ~/Downloads/cafe-flow-levelek/cf-banan1.png, cf-banan2.png (nem a repóban).
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
src = sys.argv[1]
for k, name in enumerate(['cf-banan1.png', 'cf-banan2.png'], 1):
    im = np.asarray(Image.open(f'{src}/{name}').convert('RGB')).astype(np.float32)
    mx = im.max(2)
    a = np.clip((mx - 14) / 26, 0, 1)
    m = nd.binary_opening(a > .5, iterations=2)
    lab, n = nd.label(m); sizes = nd.sum(m, lab, range(1, n + 1)); big = np.argmax(sizes) + 1
    keep = nd.binary_dilation(lab == big, iterations=6)
    a = a * keep
    core = nd.binary_erosion(nd.binary_fill_holes(a > .5), iterations=3)
    a = np.maximum(a, nd.gaussian_filter(core.astype(np.float32), 1.2)); a = nd.gaussian_filter(a, .6)
    rgb = np.clip(im / np.maximum(a[..., None], .06), 0, 255)
    # éjszakai tónus: kevésbé telített, sötétebb, kicsit kékebb árnyék
    g = rgb.mean(2, keepdims=True); rgb = g + (rgb - g) * .78
    rgb = rgb * np.array([.74, .8, .84])
    ys, xs = np.nonzero(a > .02); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    out = Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)[y0:y1, x0:x1], 'RGBA')
    h = 900; w = round(out.width * h / out.height)
    out = out.resize((w, h), Image.LANCZOS)
    out.save(f'site/img/lf/banan{k}.webp', quality=82, method=6)
    # a szár töve (forgáspont) százalékban: az alsó 3% legsűrűbb oszlopa
    al = np.asarray(out)[..., 3] > 128; rows = al[int(h * .97):]; col = rows.sum(0)
    print(name, out.size, 'stem x%', round(100 * (np.argmax(col)) / w, 1))
