import os
from PIL import Image

SRC = r"C:\Users\stoka\rental-kendaraan\app\public\vehicles"

MAX_SIDE = 1000
MAX_BYTES = 130 * 1024
QUALITIES = (78, 70, 62, 55, 48)

before_total = 0
after_total = 0
rows = []

for name in sorted(os.listdir(SRC)):
    if not name.lower().endswith(".jpg"):
        continue
    path = os.path.join(SRC, name)
    before = os.path.getsize(path)
    before_total += before

    with Image.open(path) as im:
        im = im.convert("RGB")
        if max(im.size) > MAX_SIDE:
            ratio = MAX_SIDE / max(im.size)
            im = im.resize(
                (round(im.width * ratio), round(im.height * ratio)),
                Image.LANCZOS,
            )

        tmp = path + ".tmp"
        best_size = None
        for q in QUALITIES:
            im.save(tmp, "JPEG", quality=q, optimize=True, progressive=True)
            size = os.path.getsize(tmp)
            best_size = size
            if size <= MAX_BYTES:
                break

        os.replace(tmp, path)
    after_total += best_size
    rows.append((name, im.width, im.height, before // 1024, best_size // 1024))

for r in rows:
    print(f"{r[0]:28s} {r[1]}x{r[2]:5d}  {r[3]:5d} KB -> {r[4]:4d} KB")

print()
print(f"TOTAL {before_total / 1048576:.2f} MB -> {after_total / 1048576:.2f} MB")
