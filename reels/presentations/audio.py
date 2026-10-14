#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Саундтрек ролика: музыка под бит + звуковые эффекты по меткам из таймлайна.

Метки (cues) пишет render.mjs в <ролик>.cues.json: каждое появление текста,
переход, клик курсора и уведомление уже знают свой момент — здесь они
превращаются в звук. Музыка синтезируется с нуля, без сэмплов и лицензий.

  python3 audio.py out/v1.cues.json out/v1.wav            — только эффекты, половина самых значимых
  python3 audio.py out/v1.cues.json out/v1.wav --music    — с музыкой и всеми эффектами
"""
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
rng = np.random.default_rng(911)


def t_arr(n):
    return np.arange(n) / SR


def lp(x, f, order=2):
    return sosfilt(butter(order, min(f, SR / 2 - 100), 'low', fs=SR, output='sos'), x)


def hp(x, f, order=2):
    return sosfilt(butter(order, f, 'high', fs=SR, output='sos'), x)


def bp(x, lo, hi, order=2):
    return sosfilt(butter(order, [lo, min(hi, SR / 2 - 100)], 'band', fs=SR, output='sos'), x)


def mtof(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def saw(f, n, ph=0.0):
    return 2 * ((t_arr(n) * f + ph) % 1.0) - 1


def add(buf, sig, t, gain=1.0, pan=0.0):
    """Вставить моно/стерео сигнал в стерео-буфер с панорамой."""
    i = int(round(t * SR))
    if i >= buf.shape[0] or i + len(sig) <= 0:
        return
    if i < 0:
        sig = sig[-i:]
        i = 0
    n = min(len(sig), buf.shape[0] - i)
    sig = sig[:n] * gain
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        buf[i:i + n, 0] += sig * l * 1.414
        buf[i:i + n, 1] += sig * r * 1.414
    else:
        buf[i:i + n] += sig


def reverb_ir(sec=2.4, damp=5000, seed=1):
    r = np.random.default_rng(seed)
    n = int(sec * SR)
    env = np.exp(-t_arr(n) * 6.5 / sec)
    ir = np.stack([lp(r.standard_normal(n), damp) * env, lp(r.standard_normal(n), damp) * env], 1)
    ir[:int(.01 * SR)] *= np.linspace(0, 1, int(.01 * SR))[:, None]
    return ir / np.sqrt((ir ** 2).sum() / 2)


IR = reverb_ir()


def reverb(x, mix=.25):
    wet = np.stack([fftconvolve(x[:, 0], IR[:, 0])[:len(x)], fftconvolve(x[:, 1], IR[:, 1])[:len(x)]], 1)
    return x * (1 - mix) + wet * mix * .35


# ─────────────────────────── инструменты
def kick(v=1.0):
    n = int(.45 * SR); t = t_arr(n)
    f = 46 + 110 * np.exp(-t * 32)
    ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-t * 7.5)
    s += .35 * hp(rng.standard_normal(n), 3000) * np.exp(-t * 180)
    return np.tanh(s * 1.6) * .9 * v


def clap(v=1.0):
    n = int(.35 * SR); t = t_arr(n)
    nz = bp(rng.standard_normal(n), 900, 5000)
    env = np.zeros(n)
    for d in (0, .011, .022):
        k = int(d * SR); env[k:] += np.exp(-(t[:n - k]) * 60)
    env += .5 * np.exp(-t * 14)
    return nz * env * .45 * v


def hat(v=1.0, open_=False):
    n = int((.32 if open_ else .06) * SR); t = t_arr(n)
    s = hp(rng.standard_normal(n), 7000) * np.exp(-t * (11 if open_ else 70))
    return s * .22 * v


def bass_note(m, dur, v=1.0):
    n = int(dur * SR); t = t_arr(n); f = mtof(m)
    sw = saw(f, n); k = np.exp(-t * 12)          # «вау» фильтра: ярко в атаке, глухо в хвосте
    s = .7 * np.sin(2 * np.pi * f * t) + .45 * (lp(sw, 1300) * k + lp(sw, 380) * (1 - k))
    env = np.minimum(1, t / .005) * np.exp(-t * 2.5)
    env[-int(.02 * SR):] *= np.linspace(1, 0, int(.02 * SR))
    return np.tanh(s * env * 1.3) * .5 * v


def pad_chord(notes, dur, bright=1200, v=1.0):
    n = int((dur + .8) * SR); t = t_arr(n)
    L = np.zeros(n); R = np.zeros(n)
    for m in notes:
        f = mtof(m)
        for k, d in enumerate((-.09, 0, .1)):
            ph = rng.random()
            s = saw(f * (1 + d / 100 * 3), n, ph)
            if k == 0: L += s
            elif k == 2: R += s
            else: L += s * .6; R += s * .6
    env = np.minimum(1, t / .35) * np.where(t > dur, np.exp(-(t - dur) * 5), 1)
    out = np.stack([lp(L, bright, 2), lp(R, bright, 2)], 1) * env[:, None]
    return out * .06 * v / max(1, len(notes) / 3)


def pluck(m, v=1.0, bright=3500):
    n = int(.42 * SR); t = t_arr(n); f = mtof(m)
    s = np.sign(np.sin(2 * np.pi * f * t)) * .5 + saw(f * 1.003, n) * .5
    s = lp(s, bright, 2) * np.exp(-t * 11) * np.minimum(1, t / .003)
    return s * .13 * v


def bell(m, v=1.0):
    n = int(1.4 * SR); t = t_arr(n); f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 6)
    return s * np.exp(-t * 3.2) * np.minimum(1, t / .002) * .12 * v


# ─────────────────────────── звуковые эффекты
def sweep_noise(d, f0, f1, q=1.6, curve='updown'):
    """Шум через полосовой фильтр с плывущей частотой — основа свистов."""
    n = int(d * SR); x = rng.standard_normal(n)
    out = np.zeros(n); blk = 256
    for i in range(0, n, blk):
        p = i / n
        if curve == 'updown': k = np.sin(p * np.pi)
        elif curve == 'up': k = p ** 1.6
        else: k = 1 - p
        fc = f0 * (f1 / f0) ** k
        lo, hi = fc / q, min(fc * q, SR / 2 - 200)
        sos = butter(2, [lo, hi], 'band', fs=SR, output='sos')
        out[i:i + blk] = sosfilt(sos, x[i:i + blk])
    return out


def sfx_whoosh(d=.8, v=1.0):
    d = max(.35, d); n = int(d * SR); t = t_arr(n)
    s = sweep_noise(d, 300, 4500)
    env = np.sin(np.clip(t / d, 0, 1) * np.pi) ** 2
    s = s * env
    pan = np.linspace(-.8, .8, n)
    st = np.stack([s * np.cos((pan + 1) * np.pi / 4), s * np.sin((pan + 1) * np.pi / 4)], 1) * 1.4
    return st * .5 * v


def sfx_swell(d=1.0, v=1.0):
    n = int(d * SR); t = t_arr(n)
    s = sweep_noise(d, 200, 6000, curve='up') * (t / d) ** 2
    tone = sum(np.sin(2 * np.pi * mtof(m) * t) for m in (57, 64, 69)) * (t / d) ** 3 * .08
    return (s * .5 + tone) * v


def sfx_riser(d=1.2, v=1.0):
    n = int(d * SR); t = t_arr(n); p = t / d
    s = sweep_noise(d, 400, 9000, q=1.3, curve='up') * p ** 2 * .6
    f = 180 * (8 ** p)
    s += np.sin(2 * np.pi * np.cumsum(f) / SR) * p ** 2.5 * .12
    return s * v


def sfx_impact(v=1.0):
    n = int(2.2 * SR); t = t_arr(n)
    f = 38 + 70 * np.exp(-t * 14)
    boom = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2.2)
    crash = lp(rng.standard_normal(n), 2500) * np.exp(-t * 4) * .5
    snap = hp(rng.standard_normal(n), 2000) * np.exp(-t * 60) * .6
    return np.tanh((boom + crash + snap) * 1.4) * .8 * v


def sfx_hit(v=1.0):
    n = int(.8 * SR); t = t_arr(n)
    f = 55 + 140 * np.exp(-t * 30)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    s += bp(rng.standard_normal(n), 1500, 7000) * np.exp(-t * 35) * .5
    return np.tanh(s * 1.5) * .6 * v


def sfx_tick(v=1.0):
    n = int(.025 * SR); t = t_arr(n)
    s = bp(rng.standard_normal(n), 2500 + 2500 * v, 9000) * np.exp(-t * 400)
    return s * .35


def sfx_click(v=1.0):
    n = int(.06 * SR); t = t_arr(n)
    s = bp(rng.standard_normal(n), 1800, 8000) * np.exp(-t * 500)
    k = int(.035 * SR); s[k:] += bp(rng.standard_normal(n - k), 1500, 6000) * np.exp(-t[:n - k] * 600) * .6
    s += np.sin(2 * np.pi * 1200 * t) * np.exp(-t * 300) * .3
    return s * .5 * v


def sfx_pop(v=1.0):
    n = int(.12 * SR); t = t_arr(n)
    f = 900 * np.exp(-t * 18) + 250
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * .28 * v


def sfx_ping(v=1.0):
    n = int(.9 * SR); t = t_arr(n); s = np.zeros(n)
    for d, m in ((0, 88), (.085, 93)):
        k = int(d * SR); tt = t[:n - k]
        s[k:] += (np.sin(2 * np.pi * mtof(m) * tt) + .2 * np.sin(4 * np.pi * mtof(m) * tt)) * np.exp(-tt * 7)
    return s * .16 * v


def sfx_success(v=1.0):
    n = int(1.2 * SR); t = t_arr(n); s = np.zeros(n)
    for d, m in ((0, 76), (.07, 81), (.14, 85), (.21, 88)):
        k = int(d * SR); tt = t[:n - k]
        s[k:] += np.sin(2 * np.pi * mtof(m) * tt) * np.exp(-tt * 6)
    return s * .1 * v


def sfx_glitch(d=.4, v=1.0):
    n = int(max(.25, d) * SR); s = np.zeros(n); i = 0
    while i < n:
        L = int(rng.uniform(.01, .05) * SR)
        f = rng.uniform(80, 2000)
        seg = np.sign(np.sin(2 * np.pi * f * t_arr(L))) * rng.uniform(.2, .6)
        if rng.random() < .4: seg = rng.standard_normal(L) * .4
        s[i:i + L] = seg[:max(0, min(L, n - i))]
        i += L + int(rng.uniform(0, .02) * SR)
    s = np.round(s * 6) / 6
    return lp(s, 6000) * .35 * v


def sfx_air(d=.6, v=1.0):
    n = int(d * SR); t = t_arr(n)
    return lp(rng.standard_normal(n), 1800) * np.sin(np.pi * t / d) ** 2 * .2 * v


def sfx_typing(d=1.0, v=1.0):
    n = int(d * SR); s = np.zeros(n)
    t = 0.0
    while t < d:
        add_s = sfx_tick(rng.random())
        k = int(t * SR); m = min(len(add_s), n - k)
        s[k:k + m] += add_s[:m]
        t += rng.uniform(.05, .11)
    return s * v


SFX = dict(whoosh=sfx_whoosh, swell=sfx_swell, riser=sfx_riser, impact=sfx_impact, hit=sfx_hit, tick=sfx_tick,
           click=sfx_click, pop=sfx_pop, ping=sfx_ping, success=sfx_success, glitch=sfx_glitch, air=sfx_air, typing=sfx_typing)
DUR_SFX = {'whoosh', 'swell', 'riser', 'glitch', 'air', 'typing'}


# ─────────────────────────── музыка
SCALES = {'minor': [0, 2, 3, 5, 7, 8, 10]}
PROGS = {
    # ступени минора: i–VI–III–VII и вариации
    'epic': [(0, 'm'), (8, 'M'), (3, 'M'), (10, 'M')],
    'drive': [(0, 'm'), (10, 'M'), (8, 'M'), (10, 'M')],
    'dream': [(0, 'm'), (5, 'm'), (8, 'M'), (7, 'm')],
    'pulse': [(0, 'm'), (8, 'M'), (5, 'm'), (7, 'M')],
}


def chord_notes(root, q):
    return [root, root + (3 if q == 'm' else 4), root + 7]


def build_music(cfg, dur):
    bpm = cfg.get('bpm', 120); beat = 60 / bpm; bar = beat * 4; s16 = beat / 4
    key = cfg.get('key', 57)                # A3
    prog = PROGS[cfg.get('prog', 'epic')]
    arp_pat = cfg.get('arp', [0, 1, 2, 3, 2, 1, 0, 2])
    secs = cfg.get('sections', [[0, 'main']])
    end = cfg.get('end', dur)
    n = int((dur + 2) * SR)
    drums = np.zeros((n, 2)); bass = np.zeros((n, 2)); pads = np.zeros((n, 2)); lead = np.zeros((n, 2))
    side = np.ones(n)

    def sec_at(t):
        cur = secs[0][1]
        for tt, k in secs:
            if t + 1e-6 >= tt: cur = k
        return cur

    nbar = int(np.ceil(end / bar))
    for b in range(nbar):
        tb = b * bar
        if tb >= end: break
        sec = sec_at(tb)
        if sec == 'silence': continue
        deg, q = prog[b % len(prog)]
        root = key + deg
        if root > key + 7: root -= 12
        notes = chord_notes(root, q)
        bright = {'intro': 700, 'hook': 1000, 'main': 1800, 'main2': 2400, 'break': 900, 'build': 1400, 'outro': 1500}.get(sec, 1500)
        padv = {'intro': 1.2, 'hook': 1.0, 'break': 1.3, 'outro': 1.2}.get(sec, .8)
        add(pads, pad_chord([m + 12 for m in notes] + [root], bar, bright, padv), tb)

        for st in range(16):
            t = tb + st * s16
            if t >= end: break
            beat_i, sub = divmod(st, 4)
            if sec in ('main', 'main2', 'outro'):
                if sub == 0:
                    add(drums, kick(), t)
                    k = int(t * SR); L = int(.25 * SR)
                    if k + L < n: side[k:k + L] = np.minimum(side[k:k + L], 1 - .55 * np.exp(-t_arr(L) * 14))
                if sub == 0 and beat_i in (1, 3): add(drums, clap(), t, pan=.05)
                if sub == 2: add(drums, hat(1.0, open_=(sec == 'main2' and beat_i == 3)), t, pan=.25)
                elif sec == 'main2' or sub == 3: add(drums, hat(.45), t, pan=-.2)
                # бас: офбит восьмыми
                if sub == 2: add(bass, bass_note(root - 12, s16 * 1.8), t)
                if sub == 0 and beat_i == 0: add(bass, bass_note(root - 12, s16 * 1.5, .8), t)
            elif sec == 'hook':
                if st in (0, 10): add(drums, kick(.85), t)
                if st == 0:
                    k = int(t * SR); L = int(.25 * SR)
                    if k + L < n: side[k:k + L] = np.minimum(side[k:k + L], 1 - .4 * np.exp(-t_arr(L) * 14))
                if st in (4, 12): add(drums, clap(.55), t)
                if sub == 2: add(drums, hat(.6), t, pan=.25)
                if st in (0, 10): add(bass, bass_note(root - 12, s16 * 3, .8), t)
            elif sec == 'build':
                # дробь с ускорением к концу секции
                rel = (t - tb) / bar
                if (sub == 0) or (rel > .5 and sub == 2) or (rel > .75):
                    add(drums, clap(.25 + .6 * rel), t)
                if sub == 0: add(drums, kick(.7), t)
            # арпеджио
            if sec in ('main', 'main2', 'hook', 'break', 'build') and (sec != 'hook' or st % 2 == 0):
                idx = arp_pat[st % len(arp_pat)]
                m = (notes + [notes[0] + 12, notes[1] + 12])[idx % 5] + (12 if sec == 'main2' else 0) + 12
                v = {'hook': .55, 'break': .5, 'build': .7}.get(sec, .8)
                add(lead, pluck(m, v, 2600 if sec != 'main2' else 4200), t, pan=(.35 if st % 2 else -.35))
        # колокольчик на первую долю в основных частях
        if sec in ('main2', 'break'):
            add(lead, bell(notes[2] + 24, .7), tb, pan=.2)

    # финальный аккорд
    deg, q = prog[0]
    add(pads, pad_chord([m + 12 for m in chord_notes(key + deg, q)] + [key + deg - 12], 2.2, 1400, 1.4), end)
    add(drums, kick(.9), end)
    add(bass, bass_note(key + deg - 24, 1.6, 1.0), end)

    # пинг-понг дилей на арпеджио
    dl = int(beat * .75 * SR)
    ech = np.zeros_like(lead)
    ech[dl:, 1] += lead[:-dl, 0] * .35
    ech[2 * dl:, 0] += lead[:-2 * dl, 1] * .25
    lead = lead + lp(ech.T, 3000).T

    sc = side[:, None]
    mus = drums * .72 + bass * sc * .62 + reverb(pads, .45) * sc * 1.35 + reverb(lead, .3) * sc * 1.25
    return mus[:n]


# насколько эффект важен для смысла кадра: переходы и удары на заголовках — главное,
# тики клавиатуры и мелкие «попы» — первыми под нож
RANK = dict(impact=10, whoosh=9, swell=9, glitch=9, hit=8, success=7, ping=6, click=6, riser=5, air=3, pop=3, typing=2, tick=1)


def pick_cues(cues, keep=.5, gap=.3):
    """Оставить долю `keep` самых значимых эффектов, не ближе `gap` секунд друг к другу."""
    cues = [c for c in cues if c['type'] in SFX]
    target = int(round(len(cues) * keep))
    order = sorted(cues, key=lambda c: (-RANK.get(c['type'], 0), c['t']))
    kept = []
    for c in order:
        if len(kept) >= target:
            break
        if all(abs(c['t'] - k['t']) >= gap for k in kept):
            kept.append(c)
    return sorted(kept, key=lambda c: c['t'])


def main():
    cj, out = sys.argv[1], sys.argv[2]
    with_music = '--music' in sys.argv
    data = json.load(open(cj))
    dur = data['duration']
    n = int((dur + 2) * SR)
    music = build_music(data.get('music', {}), dur) if with_music else np.zeros((n, 2))
    cues = data['cues'] if with_music else pick_cues(data['cues'])
    print(f'  эффектов: {len(cues)} из {len(data["cues"])}' + ('' if with_music else ' · без музыки'))
    fx = np.zeros((n, 2))
    last = {}
    for c in cues:
        typ = c['type']; t = c['t']; v = c.get('v', 1.0)
        if typ not in SFX: continue
        # тики не чаще 30 мс, чтобы не превращались в шум
        if typ == 'tick' and t - last.get('tick', -1) < .03: continue
        last[typ] = t
        fn = SFX[typ]
        sig = fn(c.get('d', .8), v) if typ in DUR_SFX else fn(v)
        pan = c.get('pan', 0.0)
        if typ == 'riser':
            add(fx, sig, t, .8, pan)
        else:
            add(fx, sig, t, 1.0, pan)
    fx = fx + reverb(fx, .5) * .5
    mix = music * .78 + fx * .9 if with_music else fx
    mix[:, 0] = hp(mix[:, 0], 28); mix[:, 1] = hp(mix[:, 1], 28)
    # мастер: мягкий клиппер + нормализация
    mix = np.tanh(mix * 1.15) / np.tanh(1.15)
    mix = mix[:int(dur * SR)]
    fade = int(.04 * SR)
    mix[:fade] *= np.linspace(0, 1, fade)[:, None]
    mix[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR))[:, None]
    mix = mix / (np.abs(mix).max() + 1e-9) * .82   # запас под межсэмпловые пики
    wavfile.write(out, SR, (mix * 32767).astype(np.int16))
    rms = np.sqrt((mix ** 2).mean())
    print(f'  звук: {dur:.1f} с, RMS {20 * np.log10(rms):.1f} dBFS → {out}')


if __name__ == '__main__':
    main()
