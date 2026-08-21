#!/usr/bin/env python3
"""Generate the 1Shifo brand assets (app icon, splash, adaptive icon, favicon).

The container has no image libraries, so this renders RGBA buffers by hand and
encodes them as PNG with zlib. Shapes are supersampled 4x4 for antialiasing.

Usage: python3 scripts/generate_assets.py
"""

from __future__ import annotations

import math
import os
import struct
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS = os.path.join(ROOT, "assets")

TEAL_DARK = (5, 122, 110)
TEAL = (14, 159, 142)
TEAL_LIGHT = (45, 199, 176)
WHITE = (255, 255, 255)

SS = 4  # supersampling factor per axis


def rounded_rect(x: float, y: float, w: float, h: float, r: float):
    """Return a predicate testing whether a point is inside a rounded rect."""
    x0, y0, x1, y1 = x, y, x + w, y + h
    r = min(r, w / 2, h / 2)

    def inside(px: float, py: float) -> bool:
        if px < x0 or px > x1 or py < y0 or py > y1:
            return False
        cx = min(max(px, x0 + r), x1 - r)
        cy = min(max(py, y0 + r), y1 - r)
        return (px - cx) ** 2 + (py - cy) ** 2 <= r * r

    return inside


def thick_polyline(points, width: float):
    """Return a predicate for a stroked polyline with round joins and caps."""
    half = width / 2

    def inside(px: float, py: float) -> bool:
        for (ax, ay), (bx, by) in zip(points, points[1:]):
            dx, dy = bx - ax, by - ay
            seg = dx * dx + dy * dy
            t = 0.0 if seg == 0 else ((px - ax) * dx + (py - ay) * dy) / seg
            t = min(1.0, max(0.0, t))
            qx, qy = ax + t * dx, ay + t * dy
            if (px - qx) ** 2 + (py - qy) ** 2 <= half * half:
                return True
        return False

    return inside


def union(*preds):
    return lambda px, py: any(p(px, py) for p in preds)


def subtract(base, *holes):
    return lambda px, py: base(px, py) and not any(h(px, py) for h in holes)


def coverage(pred, px: int, py: int) -> float:
    """Fraction of the pixel covered by the shape, via supersampling."""
    hits = 0
    for sy in range(SS):
        fy = py + (sy + 0.5) / SS
        for sx in range(SS):
            if pred(px + (sx + 0.5) / SS, fy):
                hits += 1
    return hits / (SS * SS)


class Canvas:
    def __init__(self, size: int):
        self.size = size
        self.px = [[(0, 0, 0, 0) for _ in range(size)] for _ in range(size)]

    def fill(self, pred, color, gradient=None) -> None:
        """Composite `color` (or a vertical `gradient` pair) through `pred`."""
        for y in range(self.size):
            row = self.px[y]
            for x in range(self.size):
                a = coverage(pred, x, y)
                if a <= 0:
                    continue
                if gradient:
                    top, bottom = gradient
                    t = y / max(1, self.size - 1)
                    src = tuple(round(top[i] + (bottom[i] - top[i]) * t) for i in range(3))
                else:
                    src = color
                dr, dg, db, da = row[x]
                sa = a
                out_a = sa + da * (1 - sa)
                if out_a == 0:
                    row[x] = (0, 0, 0, 0)
                    continue
                row[x] = (
                    round((src[0] * sa + dr * da * (1 - sa)) / out_a),
                    round((src[1] * sa + dg * da * (1 - sa)) / out_a),
                    round((src[2] * sa + db * da * (1 - sa)) / out_a),
                    round(out_a * 255) if out_a <= 1 else 255,
                )

    def to_png(self, path: str) -> None:
        raw = bytearray()
        for row in self.px:
            raw.append(0)  # filter type 0 (None)
            for r, g, b, a in row:
                raw += bytes((r, g, b, a))

        def chunk(tag: bytes, data: bytes) -> bytes:
            return (
                struct.pack(">I", len(data))
                + tag
                + data
                + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)
            )

        ihdr = struct.pack(">IIBBBBB", self.size, self.size, 8, 6, 0, 0, 0)
        png = (
            b"\x89PNG\r\n\x1a\n"
            + chunk(b"IHDR", ihdr)
            + chunk(b"IDAT", zlib.compress(bytes(raw), 9))
            + chunk(b"IEND", b"")
        )
        with open(path, "wb") as fh:
            fh.write(png)
        print(f"  {os.path.relpath(path, ROOT)}  {self.size}x{self.size}  {len(png) / 1024:.1f} KB")


def mark(size: int, scale: float = 1.0, offset: float = 0.0):
    """The 1Shifo mark: a medical cross with a heartbeat traced through it.

    `scale` is the mark width as a fraction of the canvas; `offset` nudges it
    down (used by the adaptive icon, which has extra padding at the top).
    """
    u = size * scale / 100.0  # one design unit
    cx, cy = size / 2, size / 2 + offset * size

    arm = 26 * u  # cross arm length from centre
    thick = 21 * u
    radius = 6 * u

    vertical = rounded_rect(cx - thick / 2, cy - arm, thick, arm * 2, radius)
    horizontal = rounded_rect(cx - arm, cy - thick / 2, arm * 2, thick, radius)
    cross = union(vertical, horizontal)

    # Heartbeat traced across the cross, carved out as negative space.
    pulse_w = 5.0 * u
    span = 30 * u
    pts = [
        (cx - span, cy),
        (cx - span * 0.46, cy),
        (cx - span * 0.26, cy - 11.5 * u),
        (cx - span * 0.04, cy + 12.5 * u),
        (cx + span * 0.18, cy - 7 * u),
        (cx + span * 0.34, cy),
        (cx + span, cy),
    ]
    pulse = thick_polyline(pts, pulse_w)
    return subtract(cross, pulse), pulse, cross


def build_icon(size: int, path: str) -> None:
    c = Canvas(size)
    c.fill(rounded_rect(0, 0, size, size, 0), None, gradient=(TEAL_LIGHT, TEAL_DARK))
    shape, _pulse, _cross = mark(size, scale=1.0)
    c.fill(shape, WHITE)
    c.to_png(path)


def build_rounded_icon(size: int, path: str) -> None:
    c = Canvas(size)
    radius = size * 0.22
    c.fill(rounded_rect(0, 0, size, size, radius), None, gradient=(TEAL_LIGHT, TEAL_DARK))
    shape, _pulse, _cross = mark(size, scale=0.94)
    c.fill(shape, WHITE)
    c.to_png(path)


def build_mark_only(size: int, path: str, color=WHITE, scale: float = 1.0, offset: float = 0.0) -> None:
    c = Canvas(size)
    shape, _pulse, _cross = mark(size, scale=scale, offset=offset)
    c.fill(shape, color)
    c.to_png(path)


def build_adaptive_background(size: int, path: str) -> None:
    c = Canvas(size)
    c.fill(rounded_rect(0, 0, size, size, 0), None, gradient=(TEAL_LIGHT, TEAL_DARK))
    c.to_png(path)


def main() -> None:
    os.makedirs(ASSETS, exist_ok=True)
    print("Generating 1Shifo brand assets...")
    build_icon(512, os.path.join(ASSETS, "icon.png"))
    build_adaptive_background(432, os.path.join(ASSETS, "android-icon-background.png"))
    # Adaptive foregrounds live inside a 66% safe zone.
    build_mark_only(432, os.path.join(ASSETS, "android-icon-foreground.png"), WHITE, scale=0.62)
    build_mark_only(432, os.path.join(ASSETS, "android-icon-monochrome.png"), WHITE, scale=0.62)
    build_mark_only(288, os.path.join(ASSETS, "splash-icon.png"), WHITE, scale=0.92)
    build_rounded_icon(64, os.path.join(ASSETS, "favicon.png"))
    print("Done.")


if __name__ == "__main__":
    main()
