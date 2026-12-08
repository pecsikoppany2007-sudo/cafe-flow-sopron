"""Pára textúra az oldalváltáshoz (site/img/para.webp): tejes üvegpára sűrűségfoltokkal és finom szemcsével."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
rng = np.random.default_rng(7)
W, H = 480, 300
d = np.zeros((H, W))
for sig, w in [(35, .6), (12, .3), (4, .1)]:
    n = gaussian_filter(rng.standard_normal((H, W)), sig, mode='wrap')
    d += w * (n - n.min()) / (n.max() - n.min())
d = (d - d.min()) / (d.max() - d.min())
a = .6 + .26 * d
rgb = np.zeros((H, W, 3))
rgb[..., 0] = 206 + 10 * d; rgb[..., 1] = 214 + 9 * d; rgb[..., 2] = 228 + 6 * d
# finom szemcse, hogy ne sávosodjon (cseppek nélkül: azok koszpöttyként hatottak)


img = np.dstack([np.clip(rgb, 0, 255), np.clip(a * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(img, 'RGBA').save('/home/user/cafe-flow-sopron/site/img/para.webp', quality=78, method=6)
print('ok')
