"""Rendszer-kurzor képek (1x + 2x PNG) a régi DOM-kurzor formájában.
A böngésző maga rajzolja őket, így pontosan olyan gyors, mint a sima egérmutató.
Futtatás: python3 forras/kurzor.py  -> site/img/kurzor/*.png
"""
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter

OUT = os.path.join(os.path.dirname(__file__), '..', 'site', 'img', 'kurzor')
os.makedirs(OUT, exist_ok=True)

CREAM = (246, 243, 236)
INK = (23, 32, 56)
BLUE = (91, 140, 255)
RING = (240, 244, 255)


def disc(n, s, r):
    """Élsimított korong alfája, n px-es vásznon, s = nagyítás, r = sugár CSS px-ben."""
    c = n / 2.0
    y, x = np.mgrid[0:n, 0:n] + 0.5
    d = np.hypot(x - c, y - c)
    return np.clip(r * s - d + 0.5, 0, 1)


def ring(n, s, r, w):
    c = n / 2.0
    y, x = np.mgrid[0:n, 0:n] + 0.5
    d = np.hypot(x - c, y - c)
    outer = np.clip(r * s - d + 0.5, 0, 1)
    inner = np.clip((r - w) * s - d + 0.5, 0, 1)
    return outer - inner, inner


def over(layers, n):
    """Rétegek (rgb, alfa) egymásra, alulról felfelé; nem előszorzott RGBA-t ad vissza."""
    acc = np.zeros((n, n, 3)); a = np.zeros((n, n))
    for rgb, al in layers:
        col = np.array(rgb, float)[None, None, :] / 255.0
        acc = col * al[..., None] + acc * (1 - al[..., None])
        a = al + a * (1 - al)
    rgb = np.where(a[..., None] > 0, acc / np.maximum(a[..., None], 1e-6), 0)
    img = np.dstack([rgb * 255, a * 255]).round().clip(0, 255).astype(np.uint8)
    return Image.fromarray(img, 'RGBA')


def glow(alpha, s, blur, op):
    # CSS box-shadow blur -> szigma = blur / 2
    return np.clip(gaussian_filter(alpha, blur / 2.0 * s) * op, 0, 1)


def make(name, size, fn):
    for s, suf in ((1, ''), (2, '@2x')):
        n = size * s
        fn(n, s).save(os.path.join(OUT, name + suf + '.png'), optimize=True)


# alap: 7 px krémszínű pont, halvány kék fénnyel (sötét részeken)
def dot(n, s):
    a = disc(n, s, 3.5)
    return over([(BLUE, glow(a, s, 6, .55)), (CREAM, a)], n)


# világos részeken: tintakék pont, fény nélkül
def dot_ink(n, s):
    return over([(INK, disc(n, s, 3.5))], n)


# link fölött: kicsi, halványabb pont
def link(n, s):
    return over([(CREAM, disc(n, s, 2.0) * .55)], n)


def link_ink(n, s):
    return over([(INK, disc(n, s, 2.0) * .55)], n)


# fotón: nagyobb, kicsit áttetsző pont
def photo(n, s):
    a = disc(n, s, 6.0)
    return over([(BLUE, glow(a, s, 6, .55) * .75), (CREAM, a * .75)], n)


# a párás kirakatüvegen: 30 px-es üveggyűrű
def glass(n, s):
    rim, inside = ring(n, s, 15.0, 1.0)
    full = rim + inside
    # a box-shadow külső fénye csak a gyűrűn kívül látszik
    return over([(BLUE, glow(full, s, 14, .35) * (1 - full) * .9), (RING, inside * .1 * .9), (RING, rim * .55 * .9)], n)


# Chrome a teljes képnek a nézetben kell lennie, különben a lista következő elemére vált:
# ezért minden fényes képnek van egy szoros, fény nélküli párja (-k), ami a széleken is megmarad.
def dot_k(n, s):
    return over([(CREAM, disc(n, s, 3.5))], n)


def photo_k(n, s):
    return over([(CREAM, disc(n, s, 6.0) * .75)], n)


def glass_k(n, s):
    rim, inside = ring(n, s, 15.0, 1.0)
    return over([(RING, inside * .1 * .9), (RING, rim * .55 * .9)], n)


make('pont', 24, dot)
make('pont-k', 8, dot_k)
make('pont-tinta', 8, dot_ink)
make('link', 6, link)
make('link-tinta', 6, link_ink)
make('foto', 32, photo)
make('foto-k', 14, photo_k)
make('uveg', 64, glass)
make('uveg-k', 32, glass_k)
print('ok', sorted(os.listdir(OUT)))
