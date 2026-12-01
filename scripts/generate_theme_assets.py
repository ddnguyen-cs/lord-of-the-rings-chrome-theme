#!/usr/bin/env python3
"""
Generate seamless high-DPI / 4K-ready PNG assets for the Middle-earth Chrome Theme
and extension icons using only Python's standard library (zlib + struct).
"""

import math
import os
import struct
import zlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
THEME_IMAGES = os.path.join(ROOT, "theme", "images")
EXT_ICONS = os.path.join(ROOT, "extension", "assets", "icons")


def write_png(path: str, width: int, height: int, rgba_rows: list[bytes]) -> None:
    os.makedirs(os.path.dirname(path), exist_ok=True)

    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    raw = b"".join(b"\x00" + row for row in rgba_rows)
    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    idat = zlib.compress(raw, level=9)
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)


def clamp_byte(v: float) -> int:
    return max(0, min(255, int(round(v))))


def blend(c1: tuple[float, float, float], c2: tuple[float, float, float], t: float) -> tuple[float, float, float]:
    t = max(0.0, min(1.0, t))
    return (
        c1[0] + (c2[0] - c1[0]) * t,
        c1[1] + (c2[1] - c1[1]) * t,
        c1[2] + (c2[2] - c1[2]) * t,
    )


def seamless_wave_texture(
    width: int,
    height: int,
    top_rgb: tuple[float, float, float],
    bot_rgb: tuple[float, float, float],
    gold_rgb: tuple[float, float, float],
    filigree_strength: float = 0.14,
    top_hairline: bool = False,
    bot_hairline: bool = False,
) -> list[bytes]:
    """
    Generate a horizontally seamless (period = width) texture with subtle
    elvish-inspired interlocking vine waves so resizing the browser window
    never introduces horizontal seams between tabs, toolbar, and bookmark bar.
    """
    rows: list[bytes] = []
    two_pi = 2.0 * math.pi
    for y in range(height):
        ty = y / max(1, height - 1)
        base = blend(top_rgb, bot_rgb, ty)
        row = bytearray(width * 4)

        # Crisp 1px burnished gold border alignment lines
        is_top_line = top_hairline and y == 0
        is_top_glow = top_hairline and y == 1
        is_bot_line = bot_hairline and y == height - 1

        for x in range(width):
            phase = two_pi * (x / width)
            # Periodic interlocking elvish wave (period divides width cleanly)
            w1 = math.sin(phase * 4.0 + y * 0.11) * math.cos(phase * 2.0 - y * 0.07)
            w2 = math.sin(phase * 8.0 - y * 0.05) * 0.5
            wave_val = max(0.0, (w1 + w2) * 0.5) ** 2

            # Subtle vertical sheen & filigree highlight
            highlight = wave_val * filigree_strength * (1.0 - 0.35 * ty)
            r, g, b = blend(base, gold_rgb, highlight)

            if is_top_line:
                r, g, b = blend((r, g, b), gold_rgb, 0.55)
            elif is_top_glow:
                r, g, b = blend((r, g, b), gold_rgb, 0.16)
            elif is_bot_line:
                r, g, b = blend((r, g, b), gold_rgb, 0.28)

            idx = x * 4
            row[idx] = clamp_byte(r)
            row[idx + 1] = clamp_byte(g)
            row[idx + 2] = clamp_byte(b)
            row[idx + 3] = 255
        rows.append(bytes(row))
    return rows


def generate_extension_icon(size: int) -> list[bytes]:
    """
    Generate a crisp LOTR-inspired golden Ring & Star of Eärendil emblem
    on a deep Rivendell emerald shield with rounded corners.
    """
    rows: list[bytes] = []
    cx = (size - 1) / 2.0
    cy = (size - 1) / 2.0
    r_max = size * 0.46
    ring_r = size * 0.27
    ring_w = max(1.4, size * 0.055)

    bg_inner = (20.0, 44.0, 34.0)
    bg_outer = (9.0, 18.0, 14.0)
    gold_hi = (244.0, 213.0, 128.0)
    gold_lo = (182.0, 134.0, 45.0)
    star_col = (255.0, 244.0, 206.0)

    for y in range(size):
        row = bytearray(size * 4)
        for x in range(size):
            dx = x - cx
            dy = y - cy
            dist = math.hypot(dx, dy)

            # Rounded square / medallion alpha
            edge = r_max
            aa = max(0.0, min(1.0, edge + 0.8 - dist))
            if aa <= 0.0:
                continue

            t_bg = min(1.0, dist / r_max)
            rgb = blend(bg_inner, bg_outer, t_bg)

            # Outer subtle gold bezel
            bezel_dist = abs(dist - (r_max - max(1.0, size * 0.04)))
            bezel_w = max(0.9, size * 0.028)
            if bezel_dist < bezel_w:
                bt = 1.0 - bezel_dist / bezel_w
                rgb = blend(rgb, gold_lo, bt * 0.75)

            # The One Ring / Elven Ring motif
            ring_dist = abs(dist - ring_r)
            if ring_dist < ring_w:
                rt = 1.0 - (ring_dist / ring_w) ** 1.6
                # Directional metallic sheen
                sheen = 0.5 + 0.5 * math.cos(math.atan2(dy, dx) + 0.8)
                ring_rgb = blend(gold_lo, gold_hi, sheen)
                rgb = blend(rgb, ring_rgb, min(1.0, rt * 1.15))

            # Four-pointed Star of Eärendil inside the ring
            ax = abs(dx)
            ay = abs(dy)
            star_len = size * 0.17
            if dist < star_len:
                flare_h = math.exp(-ay * (6.5 / max(1.0, size * 0.14))) * max(0.0, 1.0 - ax / star_len)
                flare_v = math.exp(-ax * (6.5 / max(1.0, size * 0.14))) * max(0.0, 1.0 - ay / star_len)
                core = max(0.0, 1.0 - dist / (size * 0.06))
                star_alpha = min(1.0, max(flare_h, flare_v, core))
                rgb = blend(rgb, star_col, star_alpha * 0.92)

            idx = x * 4
            row[idx] = clamp_byte(rgb[0])
            row[idx + 1] = clamp_byte(rgb[1])
            row[idx + 2] = clamp_byte(rgb[2])
            row[idx + 3] = clamp_byte(aa * 255.0)
        rows.append(bytes(row))
    return rows


def main() -> None:
    gold = (212.0, 175.0, 55.0)

    # 1. Chrome Theme seamless horizontal textures
    # Width 512 ensures rich detail without stretching/seaming on 4K displays
    write_png(
        os.path.join(THEME_IMAGES, "theme_frame.png"),
        512,
        120,
        seamless_wave_texture(
            512,
            120,
            top_rgb=(8.0, 16.0, 13.0),
            bot_rgb=(13.0, 26.0, 21.0),
            gold_rgb=gold,
            filigree_strength=0.14,
            top_hairline=False,
            bot_hairline=False,
        ),
    )
    write_png(
        os.path.join(THEME_IMAGES, "theme_frame_inactive.png"),
        512,
        120,
        seamless_wave_texture(
            512,
            120,
            top_rgb=(11.0, 17.0, 15.0),
            bot_rgb=(14.0, 22.0, 19.0),
            gold_rgb=(156.0, 134.0, 68.0),
            filigree_strength=0.07,
        ),
    )
    write_png(
        os.path.join(THEME_IMAGES, "theme_tab_background.png"),
        512,
        120,
        seamless_wave_texture(
            512,
            120,
            top_rgb=(10.0, 20.0, 16.0),
            bot_rgb=(15.0, 29.0, 23.0),
            gold_rgb=gold,
            filigree_strength=0.10,
        ),
    )
    # Toolbar spans active tab + omnibox + bookmark bar vertically.
    # Smooth subtle gradient + 1px gold top accent ensures tab bar & bookmark bar align cleanly.
    write_png(
        os.path.join(THEME_IMAGES, "theme_toolbar.png"),
        512,
        140,
        seamless_wave_texture(
            512,
            140,
            top_rgb=(18.0, 35.0, 28.0),
            bot_rgb=(13.0, 25.0, 20.0),
            gold_rgb=gold,
            filigree_strength=0.08,
            top_hairline=True,
            bot_hairline=True,
        ),
    )

    # 2. Extension icons
    for sz in (16, 48, 128):
        write_png(
            os.path.join(EXT_ICONS, f"icon{sz}.png"),
            sz,
            sz,
            generate_extension_icon(sz),
        )

    print("Generated seamless Chrome theme textures and extension icons.")


if __name__ == "__main__":
    main()
