# контактный лист стоп-кадров для быстрой проверки
import sys, glob
from PIL import Image, ImageDraw
fs = sorted(glob.glob(sys.argv[1] + '/*.jpg')); cols = int(sys.argv[3]) if len(sys.argv) > 3 else 3
w, h = 640, 360
rows = (len(fs) + cols - 1) // cols
sh = Image.new('RGB', (cols * w, rows * h), 'black')
for i, f in enumerate(fs):
    im = Image.open(f).resize((w, h))
    ImageDraw.Draw(im).text((8, 8), f.split('/')[-1], fill=(255, 255, 0))
    sh.paste(im, ((i % cols) * w, (i // cols) * h))
sh.save(sys.argv[2], quality=85)
