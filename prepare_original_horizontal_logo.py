from pathlib import Path
from PIL import Image

src = Path('/home/ubuntu/webdev-static-assets/dfit-logo-original/logohorizontal.png')
out = Path('/home/ubuntu/webdev-static-assets/dfit-logo-original/logohorizontal-transparent.png')
im = Image.open(src).convert('RGBA')
pix = im.load()
for y in range(im.height):
    for x in range(im.width):
        r, g, b, a = pix[x, y]
        # Fundo branco do PDF: preservar apenas a marca vinho e suas bordas antialiased.
        darkness = 255 - min(r, g, b)
        if r > 225 and g > 225 and b > 225:
            pix[x, y] = (r, g, b, 0)
        elif r > 190 and g > 190 and b > 190:
            alpha = min(255, max(0, int((255 - min(r, g, b)) * 4)))
            pix[x, y] = (r, g, b, alpha)

bbox = im.getbbox()
if bbox:
    pad = 24
    im = im.crop((max(0, bbox[0]-pad), max(0, bbox[1]-pad), min(im.width, bbox[2]+pad), min(im.height, bbox[3]+pad)))
im.thumbnail((1600, 900), Image.Resampling.LANCZOS)
im.save(out, 'PNG', optimize=True)
print(out)
