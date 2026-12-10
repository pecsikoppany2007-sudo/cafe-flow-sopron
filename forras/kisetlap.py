# Kisétlap (főoldali kategóriatábla + /etlap) új képei: muapi seedream-v4.5-edit, a kávézó saját stúdiófotóiból (szürke háttér, ugyanaz a fény).
# Forrás: raw/ai-<nev>.jpg (4080x2720), kimenet: site/img/<nev>-{800,1400,2000}.webp, kis élesítéssel.
import sys
from PIL import Image, ImageFilter
CROP = {  # (x0, y0, x1, y1) a 4080x2720-as forráson; None = teljes kép
  'forro': (900, 400, 4080, 2720),  # a bal felső ablak és a sarok kimarad
  'jeges': None, 'bor': None,
  'koktel': (450, 0, 3830, 2720),  # a két koktél középre kerül
  'salata': (150, 450, 3950, 2720),  # kevesebb üres felső háttér
}
for n in (sys.argv[1:] or CROP):
    im = Image.open('raw/ai-%s.jpg' % n).convert('RGB')
    if CROP.get(n): im = im.crop(CROP[n])
    for w in (800, 1400, 2000):
        r = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.0, 30, 2))
        r.save('site/img/%s-%d.webp' % (n, w), quality=84, method=6)
    print(n, im.size)
