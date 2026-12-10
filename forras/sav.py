# v18: teljes szélességű képsávok (kép a háttérben, rajta kevés szöveg).
# A forrásfotók 2560 px szélesek; a 2880-as fokozat Lanczos-nagyítás enyhe élesítéssel (Retina 1440 px-hez),
# ez szebb, mint amit a böngésző nagyít. A fotó tartalmán nem változtatunk, csak a stúdió szélét retusáljuk.
from PIL import Image, ImageFilter, ImageDraw
import numpy as np

R = 'raw/cf-2024-02-'


def save(im, name, widths):
    w0, h0 = im.size
    for s in widths:
        h = round(h0 * s / w0)
        out = im.resize((s, h), Image.LANCZOS)
        if s > w0:
            out = out.filter(ImageFilter.UnsharpMask(radius=1.4, percent=38, threshold=2))
        out.save(f'site/img/{name}-{s}.webp', quality=74 if s <= 1600 else 70, method=6)
    print(name, im.size, widths)


# 1) italok (fekete stúdióháttér, egy sorban az étlap): a stúdió széle (fal, állvány, softbox) feketére retusálva
a = Image.open(R + 'FMZ1067_full-min-scaled.jpg').convert('RGB')
arr = np.asarray(a).astype(np.float32)
bg = arr[300:1100, 1500:2100].reshape(-1, 3)
bgc = tuple(int(v) for v in np.median(bg, 0))
mask = Image.new('L', a.size, 0)
d = ImageDraw.Draw(mask)
d.rectangle((2150, 0, 2560, 1250), fill=255)   # jobb felső: állvány, kék csipesz, keret, softbox
d.rectangle((0, 0, 200, 1290), fill=255)       # bal: a stúdió fala
mask = mask.filter(ImageFilter.GaussianBlur(40))
# kitöltés soronként a szomszédos tiszta háttér színével (a háttér fentről lefelé és a szélek felé sötétedik)
fa = np.zeros_like(arr)
L = np.median(arr[:, 165:245], 1); Rr = np.median(arr[:, 2070:2140], 1)
k = np.ones(61) / 61
L = np.stack([np.convolve(np.pad(L[:, i], 30, mode='edge'), k, 'valid') for i in range(3)], 1)
Rr = np.stack([np.convolve(np.pad(Rr[:, i], 30, mode='edge'), k, 'valid') for i in range(3)], 1)
fa[:, :1300] = L[:, None, :]; fa[:, 1300:] = Rr[:, None, :]
fill = Image.fromarray(np.clip(fa * .92, 0, 255).astype(np.uint8))
a = Image.composite(fill, a, mask)
a = a.crop((60, 0, 2560, 1692))                # alul sárga csík le
save(a, 'sav-italok', [1000, 1600, 2500, 2880])

# 2) csigalépcső a leopárdszoborral: fekvő változat + telefonos álló kivágás
c = Image.open(R + 'FMZ1150_full-min-scaled.jpg').convert('RGB')
save(c, 'sav-csiga', [1000, 1600, 2560, 2880])
save(c.crop((380, 0, 1580, 1707)), 'sav-csiga-p', [800, 1200, 1680])
print('bg', bgc)

# 3) álló kivágás (telefon, álló tablet) az italsorból: latte, spritz, espresso középen, fölötte a fekete háttér a szövegnek
save(a.crop((720, 0, 1920, 1692)), 'sav-italok-p', [800, 1200, 1680])
