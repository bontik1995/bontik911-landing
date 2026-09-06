#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Сборка ролика «6 генераций, ни одна не сработала» из папки с неудачными генерациями.

Раскладка кадра — по образцу рефа 5 (демо-кейс): размытый фон на весь экран,
исходный горизонтальный клип «плеером» по центру со скруглением,
верхняя зона под счётчик попыток, нижняя — под титр-диагноз.
Так не теряется 60% кадра, как было бы при кропе 16:9 → 9:16.

Титры рендерятся в PNG через PIL и накладываются overlay-фильтром:
в этой сборке ffmpeg нет ни drawtext, ни subtitles.

  python3 fails_reel.py -i "<папка с клипами>" -o fails.mp4
"""
import argparse, os, subprocess, sys, tempfile, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1920
FPS = 30
PLAYER_H = 608                      # 1080 * 720/1280, чётное
PLAYER_Y = (H - PLAYER_H) // 2      # 656
FONT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "Montserrat.ttf")

WHITE = (255, 255, 255, 255)
RED   = (255, 59, 48, 255)
DIM   = (255, 255, 255, 140)

# ─────────────────────────────────────────────────────────────────────
# Монтажный лист. src — индекс клипа (по алфавиту), ss — точка входа, d — длина.
# ─────────────────────────────────────────────────────────────────────
EDIT = [
    # ХУК
    dict(src=5, ss=10.5, d=1.55, label=None,
         title=["ЭТО ШЕСТАЯ", "ПОПЫТКА"], accent=1),
    dict(src=2, ss=6.7,  d=1.4, label=None,
         title=["ЗАДАЧА: ПОДЖЕЧЬ", "ГОРУ ДЕНЕГ"], accent=0),
    dict(src=4, ss=0.3,  d=2.6, label=None, prompt=True,
         title=None),

    # ПОПЫТКА 1
    dict(src=0, ss=0.2,  d=2.4, label="ПОПЫТКА 1 / 6", title=None),
    dict(src=0, ss=4.3,  d=2.2, label="ПОПЫТКА 1 / 6",
         title=["ОБЛИЛ.", "ОГНЯ НЕТ"], accent=1),

    # ПОПЫТКА 2
    dict(src=1, ss=4.6,  d=2.4, label="ПОПЫТКА 2 / 6", title=None),
    dict(src=1, ss=7.4,  d=2.2, label="ПОПЫТКА 2 / 6",
         title=["ОГОНЬ ГОРЕЛ", "ЧЕТЫРЕ КАДРА"], accent=1),

    # ПОПЫТКА 3
    dict(src=2, ss=5.6,  d=2.2, label="ПОПЫТКА 3 / 6", title=None),
    dict(src=2, ss=7.2,  d=2.6, label="ПОПЫТКА 3 / 6",
         grid=[7.3, 7.8, 8.3, 8.8],
         title=["ОДНА СЕКУНДА —", "ЧЕТЫРЕ ПОЛОЖЕНИЯ"], accent=0),

    # ПОПЫТКА 4
    dict(src=3, ss=5.6,  d=2.2, label="ПОПЫТКА 4 / 6", title=None),
    dict(src=3, ss=8.6,  d=2.2, label="ПОПЫТКА 4 / 6",
         title=["ТО ЖЕ САМОЕ.", "ДЕНЬГИ ЦЕЛЫ"], accent=1),

    # ПОПЫТКА 5
    dict(src=4, ss=6.5,  d=2.2, label="ПОПЫТКА 5 / 6", title=None),
    dict(src=4, ss=11.0, d=2.2, label="ПОПЫТКА 5 / 6",
         title=["ПРОСТО СТОИТ", "И СМОТРИТ"], accent=1),

    # ПОПЫТКА 6
    dict(src=5, ss=0.3,  d=2.2, label="ПОПЫТКА 6 / 6", title=None),
    dict(src=5, ss=10.7, d=2.4, label="ПОПЫТКА 6 / 6",
         title=["ВЫБРОСИЛ КАНИСТРУ", "И УШЁЛ"], accent=1),

    # ФИНАЛ
    dict(src=0, ss=6.0,  d=2.2, label=None,
         title=["ДЕНЬГИ ТАК И", "НЕ ЗАГОРЕЛИСЬ"], accent=1),
]

STATS = dict(
    head="6 ГЕНЕРАЦИЙ",
    rows=[("72", "секунды рендера"), ("0", "рабочих дублей")],
    tail=["ИИ-ВИДЕО — ЭТО НЕ КНОПКА", "«СДЕЛАТЬ КРАСИВО»"],
    cta="делаю ИИ-ролики под задачу · bontik911",
)

PROMPT_TEXT = [
    "a man in a brown cardigan pours gasoline",
    "from a red jerrycan over a giant mountain",
    "of cash and sets it on fire, warehouse,",
    "cinematic lighting, 35mm film, slow motion",
]


def font(size, weight="ExtraBold"):
    f = ImageFont.truetype(FONT, size)
    try:
        f.set_variation_by_name(weight)
    except Exception:
        pass
    return f


def draw_tracked(d, xy, text, f, fill, tracking=0):
    """Текст с межбуквенным интервалом. Возвращает итоговую ширину."""
    x, y = xy
    for ch in text:
        d.text((x, y), ch, font=f, fill=fill)
        x += d.textlength(ch, font=f) + tracking
    return x - xy[0] - tracking


def tracked_width(d, text, f, tracking=0):
    w = sum(d.textlength(ch, font=f) for ch in text)
    return w + tracking * (len(text) - 1)


def with_shadow(layer, blur=14, alpha=180, offset=(0, 6)):
    """Мягкая тень под уже нарисованным слоем."""
    sh = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    sh.paste((0, 0, 0, alpha), (0, 0), layer.split()[3])
    sh = sh.filter(ImageFilter.GaussianBlur(blur))
    out = Image.new("RGBA", layer.size, (0, 0, 0, 0))
    out.paste(sh, offset, sh)
    out.alpha_composite(layer)
    return out


def rounded_mask(w, h, r):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, w - 1, h - 1], radius=r, fill=255)
    return m



def grid_insert(clip, times, tmpdir):
    """Вставка-разбор: 2×2 из стоп-кадров одной секунды — видно, как объект скачет."""
    cw, chh, gap = 534, 300, 12
    grid = Image.new("RGBA", (cw * 2 + gap, chh * 2 + gap), (0, 0, 0, 0))
    for i, t in enumerate(times):
        fp = os.path.join(tmpdir, f"g_{i}.png")
        run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", clip,
             "-frames:v", "1", "-vf", f"scale={cw}:{chh}", fp])
        cell = Image.open(fp).convert("RGBA")
        cd = ImageDraw.Draw(cell)
        cd.rectangle([0, 0, cw - 1, chh - 1], outline=(255, 255, 255, 60), width=2)
        f = font(26, "ExtraBold")
        cd.ellipse([14, 14, 58, 58], fill=RED)
        n = str(i + 1)
        nw = cd.textlength(n, font=f)
        cd.text((36 - nw / 2, 24), n, font=f, fill=WHITE)
        grid.paste(cell, ((i % 2) * (cw + gap), (i // 2) * (chh + gap)))
    return grid


def overlay_shot(shot, out_png, grid_img=None):
    """Оверлей одного плана: счётчик попыток сверху, титр снизу, вставки."""
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    if grid_img is not None:
        img.alpha_composite(grid_img, ((W - grid_img.width) // 2, PLAYER_Y - 2))
    d = ImageDraw.Draw(img)

    # ── счётчик попыток: тёмная плашка + красная точка
    if shot.get("label"):
        f = font(38, "Bold")
        tw = tracked_width(d, shot["label"], f, 4)
        pad_x, pad_y, dot = 34, 20, 14
        bw = tw + pad_x * 2 + dot + 18
        bh = 78
        bx, by = (W - bw) // 2, 372
        plate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(plate).rounded_rectangle(
            [bx, by, bx + bw, by + bh], radius=bh // 2, fill=(0, 0, 0, 165))
        img.alpha_composite(plate)
        cy = by + bh // 2
        d.ellipse([bx + pad_x, cy - dot // 2, bx + pad_x + dot, cy + dot // 2], fill=RED)
        draw_tracked(d, (bx + pad_x + dot + 18, cy - 27), shot["label"], f, WHITE, 4)

    # ── титр-диагноз внизу: последняя строка может быть красной
    if shot.get("title"):
        lines = shot["title"]
        acc = shot.get("accent", -1)
        size = 76
        f = font(size, "ExtraBold")
        while max(tracked_width(d, l, f, 2) for l in lines) > W - 100 and size > 40:
            size -= 4
            f = font(size, "ExtraBold")
        lh = int(size * 1.16)
        top = 1352
        layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ld = ImageDraw.Draw(layer)
        for i, line in enumerate(lines):
            lw = tracked_width(ld, line, f, 2)
            draw_tracked(ld, ((W - lw) // 2, top + i * lh), line, f,
                         RED if i == acc else WHITE, 2)
        img.alpha_composite(with_shadow(layer, blur=16, alpha=200, offset=(0, 8)))

    # ── вставка: красная рамка на артефакте
    if shot.get("box"):
        bx, by, bw, bh = 300, PLAYER_Y + 250, 330, 300
        d.rounded_rectangle([bx, by, bx + bw, by + bh], radius=14, outline=RED, width=6)
        f = font(30, "Bold")
        cap = "КАНИСТРА"
        cw = tracked_width(d, cap, f, 3)
        d.rounded_rectangle([bx, by - 54, bx + cw + 36, by - 6], radius=10, fill=RED)
        draw_tracked(d, (bx + 18, by - 48), cap, f, WHITE, 3)

    # ── вставка: карточка промпта (реф 5)
    if shot.get("prompt"):
        cx, cy, cw, ch = 60, 1290, W - 120, 330
        card = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ImageDraw.Draw(card).rounded_rectangle(
            [cx, cy, cx + cw, cy + ch], radius=26, fill=(255, 255, 255, 245))
        img.alpha_composite(with_shadow(card, blur=22, alpha=140, offset=(0, 10)))
        fh = font(30, "ExtraBold")
        draw_tracked(d, (cx + 40, cy + 34), "PROMPT", fh, (15, 15, 15, 255), 6)
        d.line([cx + 40, cy + 88, cx + cw - 40, cy + 88], fill=(0, 0, 0, 40), width=2)
        fb = font(27, "Medium")
        for i, line in enumerate(PROMPT_TEXT):
            d.text((cx + 40, cy + 112 + i * 44), line, font=fb, fill=(45, 45, 45, 255))

    img.save(out_png)


def stats_card(out_png):
    """Финальная карточка со статистикой и оффером."""
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)

    f1 = font(96, "Black")
    w1 = tracked_width(d, STATS["head"], f1, 2)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    draw_tracked(ld, ((W - w1) // 2, 560), STATS["head"], f1, WHITE, 2)
    img.alpha_composite(with_shadow(lay, blur=18, alpha=200, offset=(0, 8)))

    y = 760
    for num, cap in STATS["rows"]:
        fn = font(150, "Black")
        fc = font(34, "Medium")
        nw = ld.textlength(num, font=fn)
        cw = tracked_width(d, cap, fc, 3)
        total = nw + 28 + cw
        x = (W - total) / 2
        lay2 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        l2 = ImageDraw.Draw(lay2)
        l2.text((x, y), num, font=fn, fill=RED)
        draw_tracked(l2, (x + nw + 28, y + 96), cap, fc, WHITE, 3)
        img.alpha_composite(with_shadow(lay2, blur=16, alpha=190, offset=(0, 6)))
        y += 200

    f3 = font(60, "ExtraBold")
    lay3 = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    l3 = ImageDraw.Draw(lay3)
    for i, line in enumerate(STATS["tail"]):
        lw = tracked_width(l3, line, f3, 2)
        draw_tracked(l3, ((W - lw) // 2, 1240 + i * 74), line, f3, WHITE, 2)
    img.alpha_composite(with_shadow(lay3, blur=16, alpha=200, offset=(0, 6)))

    f4 = font(34, "Medium")
    cw = tracked_width(d, STATS["cta"], f4, 2)
    bh, bw = 82, cw + 76
    bx, by = (W - bw) // 2, 1440
    plate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(plate).rounded_rectangle(
        [bx, by, bx + bw, by + bh], radius=bh // 2, fill=(255, 59, 48, 235))
    img.alpha_composite(plate)
    draw_tracked(d, (bx + 38, by + 22), STATS["cta"], f4, WHITE, 2)

    img.save(out_png)


def run(cmd):
    p = subprocess.run(cmd, capture_output=True, text=True)
    if p.returncode:
        sys.stderr.write(p.stderr[-3000:] + "\n")
        raise SystemExit("ffmpeg упал: " + " ".join(cmd[:8]) + " …")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("-i", "--input", required=True, help="папка с клипами")
    ap.add_argument("-o", "--output", default="fails.mp4")
    ap.add_argument("-m", "--music", default=None, help="музыка (по умолчанию — звук клипов)")
    a = ap.parse_args()

    clips = sorted(os.path.join(a.input, f) for f in os.listdir(a.input)
                   if f.lower().endswith((".mp4", ".mov", ".m4v")))
    if not clips:
        raise SystemExit("в папке нет видео")
    print(f"клипов найдено: {len(clips)}")

    tmp = tempfile.mkdtemp()
    try:
        mask_p = os.path.join(tmp, "mask.png")
        rounded_mask(W, PLAYER_H, 28).save(mask_p)

        segs = []
        for n, shot in enumerate(EDIT):
            src = clips[shot["src"]]
            ov = os.path.join(tmp, f"ov_{n:02d}.png")
            gi = grid_insert(src, shot["grid"], tmp) if shot.get("grid") else None
            overlay_shot(shot, ov, gi)
            seg = os.path.join(tmp, f"seg_{n:02d}.mp4")

            if gi is not None:
                # план-разбор: вместо плеера — сетка стоп-кадров, она уже в оверлее
                fc = (
                    f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
                    f"gblur=sigma=34,eq=brightness=-0.24:saturation=0.6[bg];"
                    f"[1:v]format=rgba,fade=t=in:st=0:d=0.14:alpha=1[ov];"
                    f"[bg][ov]overlay=0:0:shortest=1,fps={FPS},format=yuv420p[v]"
                )
            else:
                fc = (
                    # фон: клип на весь кадр, размыт и притемнён
                    f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
                    f"gblur=sigma=34,eq=brightness=-0.16:saturation=0.7[bg];"
                    # плеер: исходный кадр целиком, скруглённые углы
                    f"[0:v]scale={W}:{PLAYER_H}[fgs];[2:v]format=gray[mk];"
                    f"[fgs][mk]alphamerge[fg];"
                    f"[bg][fg]overlay=0:{PLAYER_Y}[base];"
                    # титры
                    f"[1:v]format=rgba,fade=t=in:st=0:d=0.14:alpha=1[ov];"
                    f"[base][ov]overlay=0:0:shortest=1,"
                    f"eq=contrast=1.06:saturation=0.95,fps={FPS},format=yuv420p[v]"
                )
            run(["ffmpeg", "-v", "error", "-y",
                 "-ss", str(shot["ss"]), "-t", str(shot["d"]), "-i", src,
                 "-loop", "1", "-i", ov, "-i", mask_p,
                 "-filter_complex", fc, "-map", "[v]", "-map", "0:a?",
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
                 "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2",
                 "-t", str(shot["d"]), seg])
            segs.append(seg)
            print(f"  план {n+1:02d}/{len(EDIT)+1} | {shot['d']}s | {os.path.basename(src)[:26]}")

        # финальная карточка: стоп-кадр последнего клипа, затемнён
        card = os.path.join(tmp, "card.png")
        stats_card(card)
        seg = os.path.join(tmp, "seg_zz.mp4")
        fc = (
            f"[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
            f"gblur=sigma=40,eq=brightness=-0.34:saturation=0.5[bg];"
            f"[1:v]format=rgba,fade=t=in:st=0:d=0.2:alpha=1[ov];"
            f"[bg][ov]overlay=0:0:shortest=1,fps={FPS},format=yuv420p[v]"
        )
        run(["ffmpeg", "-v", "error", "-y",
             "-ss", "6.0", "-t", "3.6", "-i", clips[0],
             "-loop", "1", "-i", card,
             "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
             "-filter_complex", fc, "-map", "[v]", "-map", "2:a",
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "18",
             "-c:a", "aac", "-b:a", "192k", "-t", "3.6", seg])
        segs.append(seg)
        print(f"  план {len(EDIT)+1:02d}/{len(EDIT)+1} | 3.6s | финальная карточка")

        lst = os.path.join(tmp, "list.txt")
        with open(lst, "w") as fh:
            for s in segs:
                fh.write(f"file '{s}'\n")

        joined = os.path.join(tmp, "joined.mp4")
        run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0",
             "-i", lst, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", joined])

        if a.music:
            run(["ffmpeg", "-v", "error", "-y", "-i", joined, "-i", a.music,
                 "-filter_complex",
                 "[0:a]volume=0.35[a0];[1:a]volume=1.0[a1];[a0][a1]amix=inputs=2:duration=first[a]",
                 "-map", "0:v", "-map", "[a]", "-c:v", "copy",
                 "-c:a", "aac", "-b:a", "192k", a.output])
        else:
            run(["ffmpeg", "-v", "error", "-y", "-i", joined,
                 "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
                 "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", a.output])

        dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries",
                              "format=duration", "-of", "csv=p=0", a.output],
                             capture_output=True, text=True).stdout.strip()
        print(f"готово: {a.output} · {float(dur):.1f} с")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
