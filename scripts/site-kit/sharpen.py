#!/usr/bin/env python3
"""python3 scripts/site-kit/sharpen.py <photo> <out.webp> [--real <width>] [--width <width>]

A photo of theirs that is too small, made sharper on this machine: free, 3 to 10 seconds, no picture model. It
sharpens what is in the photo and makes nothing up: a blurry face stays blurry, letters stay the same letters. A
fifth of the original is mixed back in, so it does not look painted. For a photo with no larger original (Google
keeps full-size ones: hero-try.mjs fetches them); on a photo 1100 px or wider it does nothing useful.

--real   the width the photo really has, when the file was only stretched from a smaller one
--width  the width to save (1200 by default)

Real-ESRGAN's small model for real photos (models/realesr-general-x4v3.onnx, from
https://github.com/xinntao/Real-ESRGAN, BSD 3-Clause, Copyright (c) 2021 Xintao Wang), run with onnxruntime. The
first run sets up its own small Python environment.
"""
import argparse, os, subprocess, sys
from pathlib import Path

ENV = Path.home() / ".cache" / "site-kit-sharpen"
try:
    import numpy as np, onnxruntime as ort
    from PIL import Image, ImageOps
except ImportError:
    py = ENV / "bin" / "python"
    if Path(sys.executable) == py or os.environ.get("SITE_KIT_SHARPEN"):
        sys.exit("onnxruntime, numpy and pillow could not be loaded.")
    if not py.exists():
        subprocess.run([sys.executable, "-m", "venv", str(ENV)], check=True)
    subprocess.run([str(py), "-m", "pip", "install", "-q", "--disable-pip-version-check", "onnxruntime", "numpy", "pillow"], check=True)
    sys.exit(subprocess.run([str(py), __file__, *sys.argv[1:]], env={**os.environ, "SITE_KIT_SHARPEN": "1"}).returncode)

a = argparse.ArgumentParser(); a.add_argument("photo"); a.add_argument("out"); a.add_argument("--real", type=int); a.add_argument("--width", type=int, default=1200); a = a.parse_args()
im = ImageOps.exif_transpose(Image.open(a.photo)).convert("RGB")
real = min(a.real or im.width, im.width)
if real >= 1100:
    print(f"{im.width}x{im.height} is large enough: use it as it is."); sys.exit(0)
small = im if real == im.width else im.resize((real, round(im.height * real / im.width)), Image.LANCZOS)
net = ort.InferenceSession(str(Path(__file__).parent / "models" / "realesr-general-x4v3.onnx"), providers=["CPUExecutionProvider"])
x = np.asarray(small, np.float32).transpose(2, 0, 1)[None] / 255
h, strips = x.shape[2], []
for y in range(0, h, 300):  # in strips with an overlap, to keep the memory small
    y0, y1 = max(0, y - 12), min(h, y + 312)
    o = net.run(None, {"in": x[:, :, y0:y1]})[0][0]
    strips.append(o[:, (y - y0) * 4 : (min(h, y + 300) - y0) * 4])
big = Image.fromarray((np.concatenate(strips, 1).transpose(1, 2, 0).clip(0, 1) * 255).astype("uint8"))
big = big.resize((a.width, round(im.height * a.width / im.width)), Image.LANCZOS)
Image.blend(big, im.resize(big.size, Image.BICUBIC), 0.18).save(a.out, quality=80, method=5)
print(f"{a.out}: {big.width}x{big.height}, from {real} px. Compare it with the original before you use it.")
