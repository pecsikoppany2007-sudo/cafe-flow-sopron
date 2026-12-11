# Kávé és tea haza: a csomagok kivágva (raw/csomagok-kivagott.png = BiRefNet-general, rembg), alájuk sült árnyék, így a krém "polcon" állnak.
# Kimenet: site/img/polc-{800,1400,2000,<teljes>}.webp (alfa).
import numpy as np
from PIL import Image, ImageFilter
src = Image.open('raw/csomagok-kivagott.png').convert('RGBA')
a = np.asarray(src)[:, :, 3].astype(np.float32) / 255
H, W = a.shape
# talppont oszloponként: a legalsó átlátszatlan sor
op = a > .5
cols = np.where(op.any(0))[0]
base = np.full(W, -1)
for x in cols: base[x] = np.where(op[:, x])[0].max()
# érintkezési árnyék: a sziluett alsó 26 px-e, 5 px-szel lejjebb, elmosva; plusz egy széles, halvány környezeti árnyék
yy = np.arange(H)[:, None]
near = (op & (yy > (base[None, :] - 26))).astype(np.float32)
def shade(m, dy, blur, k):
    im = Image.fromarray((np.roll(m, dy, 0) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(blur))
    return np.asarray(im).astype(np.float32) / 255 * k
sh = 1 - (1 - shade(near, 6, 7, .55)) * (1 - shade(near, 14, 26, .32)) * (1 - shade(near, 22, 60, .16))
sh = np.clip(sh, 0, 1)
col = np.array([58, 42, 26], np.float32)  # meleg barna, a krém háttérhez
rgb = np.asarray(src)[:, :, :3].astype(np.float32)
outA = a + sh * (1 - a)
outRGB = (rgb * a[..., None] + col * (sh * (1 - a))[..., None]) / np.maximum(outA[..., None], 1e-6)
out = Image.fromarray(np.dstack([np.clip(outRGB, 0, 255), outA * 255]).astype(np.uint8), 'RGBA')
x0, y0, x1, y1 = src.getbbox()
out = out.crop((x0 - 30, y0 - 10, x1 + 30, min(H, y1 + 70)))
print('polc', out.size)
for w in (800, 1400, 2000, out.width):
    im = out if w == out.width else out.resize((w, round(out.height * w / out.width)), Image.LANCZOS)
    name = 'site/img/polc-%d.webp' % w
    im.save(name, quality=86, method=6)
    print(name, im.size)
