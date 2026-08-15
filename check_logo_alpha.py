from PIL import Image
from pathlib import Path
p = Path('/home/ubuntu/webdev-static-assets/dfit-logo-transparent.png')
im = Image.open(p).convert('RGBA')
alpha = [a for *_, a in im.getdata()]
rgba = list(im.getdata())
transparent = sum(a == 0 for a in alpha)
semi = sum(0 < a < 255 for a in alpha)
opaque = sum(a == 255 for a in alpha)
green = sum(1 for r,g,b,a in rgba if a > 0 and g > 120 and g > r * 1.18 and g > b * 1.18)
print({'size': im.size, 'transparent': transparent, 'semi': semi, 'opaque': opaque, 'green_residue': green})
