from pathlib import Path
from PIL import Image, ImageFilter

src = Path('/home/ubuntu/webdev-static-assets/dfit-monogram_original.png')
out = Path('/home/ubuntu/webdev-static-assets/dfit-logo-transparent.png')
img = Image.open(src).convert('RGBA')
pix = img.load()
for y in range(img.height):
    for x in range(img.width):
        r, g, b, a = pix[x, y]
        # Fundo chroma verde: remove com margem para eliminar o halo fluorescente.
        green_strength = g - max(r, b)
        if g > 120 and green_strength > 24 and g > r * 1.18 and g > b * 1.18:
            pix[x, y] = (r, g, b, 0)
        elif g > 90 and green_strength > 6 and g > r * 1.04 and g > b * 1.04:
            alpha = max(0, int(255 - green_strength * 16))
            pix[x, y] = (r, g, b, min(a, alpha))

# Remover pequenos resíduos verdes nas bordas com um desfoque alpha mínimo.
a = img.getchannel('A').filter(ImageFilter.GaussianBlur(radius=0.45))
img.putalpha(a)
bbox = img.getbbox()
if bbox:
    pad = 18
    left = max(0, bbox[0] - pad); top = max(0, bbox[1] - pad)
    right = min(img.width, bbox[2] + pad); bottom = min(img.height, bbox[3] + pad)
    img = img.crop((left, top, right, bottom))
img.save(out, 'PNG', optimize=True)
print(out)
