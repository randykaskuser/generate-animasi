# Removes flat chroma-green (#00FF00) or chroma-magenta (#FF00FF) background from a painted layer and writes a transparent PNG.
# usage: python3 key-chroma.py <in.png> <out.png> [--color green|magenta] [--threshold float] [--softness float]
import argparse
import numpy as np
from PIL import Image, ImageFilter

parser = argparse.ArgumentParser(description="Chroma keying for AI painted layers")
parser.add_argument("source", help="Source image path")
parser.add_argument("target", help="Target transparent PNG path")
parser.add_argument("--color", choices=["green", "magenta"], default="green", help="Chroma background color (default: green)")
parser.add_argument("--threshold", type=float, default=None, help="Excess threshold where transparency begins")
parser.add_argument("--softness", type=float, default=None, help="Fade width across the border")
args = parser.parse_args()

im_pil = Image.open(args.source).convert("RGB")
im = np.asarray(im_pil).astype(np.float32)
r, g, b = im[..., 0], im[..., 1], im[..., 2]

if args.color == "green":
    thresh = 28.0 if args.threshold is None else args.threshold
    soft = 60.0 if args.softness is None else args.softness
    excess = g - np.maximum(r, b)
    alpha = np.clip(1.0 - (excess - thresh) / soft, 0.0, 1.0)
    alpha_img = (
        Image.fromarray((alpha * 255).astype(np.uint8))
        .filter(ImageFilter.MinFilter(3))
        .filter(ImageFilter.GaussianBlur(0.8))
    )
    g_despill = np.minimum(g, np.maximum(r, b) * 0.9)
    out = np.dstack([r, g_despill, b, np.asarray(alpha_img, dtype=np.float32)]).astype(np.uint8)

elif args.color == "magenta":
    # Mathematical magenta/pink excess: in magenta or pink, R and B are high, G is low.
    # excess = min(R, B) - G
    corner_patch = im[:min(5, im.shape[0]), :min(5, im.shape[1])]
    corner_bg = np.median(corner_patch.reshape(-1, 3), axis=0)
    corner_excess = float(np.minimum(corner_bg[0], corner_bg[2]) - corner_bg[1])

    # Fully transparent where excess >= thresh + soft. Keep that point below the
    # background's own excess (at 80%), so pale or desaturated magenta keys as
    # cleanly as pure #FF00FF. Strong backgrounds keep thresh 20 / soft 35.
    if corner_excess < 12:
        import sys
        print(
            f"warning: corner colour {corner_bg.astype(int).tolist()} is barely magenta "
            f"(excess {corner_excess:.0f}); the background may not key",
            file=sys.stderr,
        )
    auto_soft = max(4.0, min(35.0, corner_excess * 0.4))
    auto_thresh = max(0.0, min(20.0, corner_excess * 0.8 - auto_soft))
    thresh = auto_thresh if args.threshold is None else args.threshold
    soft = auto_soft if args.softness is None else args.softness

    excess = np.minimum(r, b) - g
    alpha = np.clip(1.0 - (excess - thresh) / soft, 0.0, 1.0)

    # Edge despill: only despill where excess is positive
    despill_weight = np.clip(excess / 45.0, 0.0, 1.0)
    r_clean = r - (r - g) * despill_weight * 0.75
    b_clean = b - (b - g) * despill_weight * 0.75

    alpha_img = (
        Image.fromarray((alpha * 255).astype(np.uint8))
        .filter(ImageFilter.MinFilter(3))
        .filter(ImageFilter.GaussianBlur(0.6))
    )
    out = np.dstack([r_clean, g, b_clean, np.asarray(alpha_img, dtype=np.float32)]).astype(np.uint8)

Image.fromarray(out).save(args.target)
print(f"keyed {args.source} -> {args.target} (color={args.color})")
