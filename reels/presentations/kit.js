/* Общие сцены для всех четырёх роликов: заставка, хук, титул услуги,
   шаблон «возможность + демо», отзыв, цена, финал. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, split, chars, scramble, count, lerp, clamp, rnd, logoSvg, clip, clipAt } = E;
  const K = {};

  // ── Заставка: знак собирается из трёх узлов, вылетает слово
  K.intro = (t0, dur, sub) => E.scene(t0, dur, { drift: .02 }, (S, R) => {
    const line = h('div', 'abs', R, null, `left:${W / 2}px;top:${H / 2 - 60}px;height:2px;background:var(--em);box-shadow:0 0 20px var(--em)`);
    const grp = h('div', 'abs center', R, null, `left:0;top:0;width:${W}px;height:${H}px;flex-direction:column`);
    const lg = logoSvg(grp, 220, 'position:relative');
    const burst = h('div', 'abs', R, null, `border:3px solid var(--em);border-radius:50%`);
    const word = h('div', 'disp', grp, null, 'font-size:132px;margin-top:20px;font-weight:600;text-transform:none;letter-spacing:.01em');
    const wc = split(word, 'bontik911');
    const subEl = h('div', 'mono', grp, null, 'font-size:26px;color:var(--muted);margin-top:22px;letter-spacing:.2em;height:34px');
    S.cue(.05, 'riser', { d: 1.2 }); S.cue(1.25, 'impact');
    [.35, .47, .59].forEach(t => S.cue(t, 'pop'));
    S.typeCues(1.9, sub, 40, 3);
    return lt => {
      const lw = P(lt, 0, .5, 'outExpo') * 700 * (1 - P(lt, .5, .9, 'in'));
      line.style.width = lw + 'px'; line.style.marginLeft = (-lw / 2) + 'px';
      lg.anim(lt, .35);
      const b = P(lt, 1.25, 2.1, 'outExpo'), R0 = 60 + b * 700;
      Object.assign(burst.style, { left: (W / 2 - R0) + 'px', top: (H / 2 - 150 - R0) + 'px', width: 2 * R0 + 'px', height: 2 * R0 + 'px', opacity: lt > 1.25 ? (1 - b) : 0 });
      lg.style.filter = `drop-shadow(0 0 ${30 * PIO(lt, 1.2, 1.5, .1)}px var(--em))`;
      chars(wc, lt, 1.2, { stagger: .04, dur: .7 });
      scramble(subEl, sub, lt, 1.9, .9);
      tf(grp, 0, 0, 1 + P(lt, dur - .6, dur, 'inExpo') * .4);
    };
  });

  // ── Хук: крупные фразы сменяют друг друга по биту
  // items: [{t, text, d, size, kind, kicker}]
  K.hook = (t0, dur, items, o = {}) => E.scene(t0, dur, { tin: o.tin, td: o.td, drift: o.drift ?? .05 }, (S, R) => {
    let img = null, dark = null;
    if (o.clip) {
      img = clip(R, o.clip, `left:0;top:0;width:${W}px;height:${H}px;`);
      dark = h('div', 'full', R, null, `background:linear-gradient(90deg,rgba(4,16,12,.85),rgba(4,16,12,.35) 70%),linear-gradient(0deg,rgba(4,16,12,.7),transparent 50%)`);
    }
    const eu = o.extra ? o.extra(S, R) : null;
    const blocks = items.map(it => {
      const box = h('div', 'abs', R, null, `left:${it.x ?? 140}px;top:${it.y ?? 300}px;width:${it.w ?? 1640}px;text-align:${it.align || 'left'}`);
      let kk = null;
      if (it.kicker) kk = h('div', 'label', box, it.kicker, 'margin-bottom:26px');
      const el = h('div', 'disp', box, null, `font-size:${it.size || 150}px;line-height:1.0`);
      const cs = split(el, it.text);
      S.cue(it.t, it.sfx || 'hit', { v: it.v ?? .8 });
      return { it, cs, kk, box };
    });
    return lt => {
      if (img) clipAt(img, (o.clipOff || 0) + lt * (o.clipRate || 1), o.clipN);
      blocks.forEach(({ it, cs, kk }) => {
        const out = it.t + it.d;
        chars(cs, lt, it.t, { kind: it.kind || 'up', stagger: it.st ?? .02, dur: .6, out: out - .25, outStagger: .008, outDur: .3 });
        if (kk) { op(kk, PIO(lt, it.t - .1, out - .3, .3)); }
      });
      if (eu) eu(lt);
    };
  });

  // ── Титул услуги
  K.title = (t0, dur, o) => E.scene(t0, dur, { tin: o.tin || 'bars', td: o.td || .9, drift: .04 }, (S, R) => {
    let img = null;
    if (o.clip) {
      img = clip(R, o.clip, `left:0;top:0;width:${W}px;height:${H}px;`);
      h('div', 'full', R, null, 'background:linear-gradient(90deg,rgba(4,16,12,.95) 25%,rgba(4,16,12,.45) 75%,rgba(4,16,12,.7))');
    }
    let still = null;
    if (o.img) {
      still = h('img', null, R, null, `position:absolute;left:0;top:0;width:${W}px;height:${H}px;object-fit:cover;` + (o.imgCss || ''));
      still.src = o.img;
      h('div', 'full', R, null, 'background:linear-gradient(90deg,rgba(4,16,12,.97) 30%,rgba(4,16,12,.55) 80%,rgba(4,16,12,.75))');
    }
    const num = h('div', 'disp abs', R, o.num, `left:90px;top:40px;font-size:760px;line-height:1;color:transparent;-webkit-text-stroke:3px rgba(18,226,154,.35)`);
    const lab = h('div', 'label abs', R, null, 'left:150px;top:330px');
    const nm = h('div', 'disp abs', R, null, `left:146px;top:380px;font-size:${o.size || 168}px;width:1700px`);
    const ncs = split(nm, o.name);
    const bar = h('div', 'abs', R, null, `left:150px;top:${o.barY || 720}px;height:8px;background:var(--em)`);
    const tg = h('div', 'abs', R, null, `left:150px;top:${(o.barY || 720) + 40}px;width:1200px;font-size:40px;line-height:1.3;color:var(--text);font-weight:500`);
    const tcs = split(tg, o.tagline, false);
    S.cue(.35, 'impact', { v: .9 });
    return lt => {
      if (img) clipAt(img, (o.clipOff || 0) + lt, o.clipN);
      if (still) tf(still, lerp(60, 0, P(lt, 0, dur, 'lin')), 0, 1.08);
      tf(num, lerp(-160, 0, P(lt, 0, 1.6, 'outExpo')), 0); op(num, P(lt, .1, .8));
      scramble(lab, o.label, lt, .3, .6);
      chars(ncs, lt, .35, { stagger: .03, dur: .8 });
      bar.style.width = (P(lt, .8, 1.6, 'outExpo') * (o.barW || 520)) + 'px';
      chars(tcs, lt, 1.1, { kind: 'blur', stagger: .012, dur: .6 });
    };
  });

  // ── Возможность: текст слева, демо справа
  // demo(S, area) → update(lt)
  K.feature = (t0, dur, o, demo) => E.scene(t0, dur, { tin: o.tin || 'wipe', td: o.td || .7, drift: o.drift ?? .025 }, (S, R) => {
    const side = o.side || 'left';
    const tx = side === 'left' ? 130 : 1200;
    const col = h('div', 'abs', R, null, `left:${tx}px;top:${o.ty || 250}px;width:${o.tw || 640}px`);
    const idx = h('div', 'row', col, null, 'gap:18px;margin-bottom:36px');
    const n1 = h('div', 'disp', idx, null, 'font-size:64px;color:var(--em);font-weight:600');
    const rule = h('div', null, idx, null, 'height:2px;background:var(--line-2);width:0');
    const n2 = h('div', 'mono', idx, null, 'font-size:22px;color:var(--muted)');
    const tt = h('div', 'disp', col, null, `font-size:${o.size || 96}px;line-height:1.0;margin-bottom:34px`);
    const tcs = split(tt, o.title);
    const ds = h('div', null, col, null, 'font-size:32px;line-height:1.42;color:var(--muted);font-weight:400');
    const dcs = split(ds, o.desc, false);
    let extra = null;
    if (o.chip) extra = h('div', 'chip on', col, o.chip, 'margin-top:40px;font-size:24px');
    const area = h('div', 'abs', R, null, side === 'left' ? `left:840px;top:110px;width:960px;height:860px` : `left:120px;top:110px;width:960px;height:860px`);
    const du = demo(S, area) || (() => { });
    S.cue(.25, 'pop', { v: .6 });
    return lt => {
      n1.textContent = String(o.n).padStart(2, '0');
      op(n1, P(lt, .2, .5)); tf(n1, 0, lerp(30, 0, P(lt, .2, .7, 'outExpo')));
      rule.style.width = (P(lt, .35, 1.1, 'outExpo') * 120) + 'px';
      scramble(n2, `${String(o.n).padStart(2, '0')} / ${String(o.of).padStart(2, '0')}`, lt, .4, .5);
      chars(tcs, lt, .35, { stagger: .022, dur: .7, out: dur - .2, outStagger: .004 });
      chars(dcs, lt, .9, { kind: 'fade', stagger: .008, dur: .5 });
      if (extra) { op(extra, P(lt, 1.6, 2)); tf(extra, lerp(-30, 0, P(lt, 1.6, 2.1, 'outExpo')), 0); }
      du(lt);
    };
  });

  // ── Отзыв: слова загораются по мере «чтения»
  K.review = (t0, dur, o) => E.scene(t0, dur, { tin: o.tin || 'iris', td: o.td || .8, drift: .03 }, (S, R) => {
    h('div', 'label abs', R, o.label || '[ что говорят клиенты ]', 'left:160px;top:170px');
    const q = h('div', 'disp abs em', R, '“', 'left:120px;top:150px;font-size:420px;line-height:1;opacity:.18');
    const txt = h('div', 'abs', R, null, 'left:160px;top:260px;width:1500px;font-size:54px;line-height:1.3;font-weight:500');
    const words = o.text.split(' ').map((w, i) => h('span', null, txt, w + ' ', 'display:inline'));
    const who = h('div', 'abs row', R, null, 'left:160px;top:780px;gap:28px');
    const ph = h('div', null, who, null, `width:120px;height:120px;border-radius:50%;background:url("${o.photo}") center/cover;box-shadow:0 0 0 4px var(--em)`);
    const nm = h('div', 'col', who, `<b style="font-size:40px;font-family:var(--f-disp);font-weight:600;letter-spacing:.02em">${o.name}</b><span class="mono" style="font-size:24px;color:var(--muted);margin-top:6px">${o.role}</span>`);
    const res = o.result ? h('div', 'abs card', R, `<div class="label" style="font-size:18px;margin-bottom:12px">${o.resultLabel || 'результат'}</div><div style="font-size:30px;line-height:1.3;font-weight:500">${o.result}</div>`, 'left:1180px;top:740px;width:600px;padding:30px 36px') : null;
    S.cue(.4, 'pop'); if (res) S.cue(o.resultT || 5, 'pop');
    const rate = (o.readEnd || dur - 3) - 1;
    return lt => {
      tf(q, 0, lerp(-60, 0, P(lt, .1, 1, 'outExpo'))); op(q, .18 * P(lt, .1, .8));
      const k = (lt - 1) / rate * words.length;
      words.forEach((w, i) => { const a = clamp(k - i + 1); w.style.color = `rgba(232,245,240,${.18 + .82 * a})`; });
      op(who, P(lt, .5, 1)); tf(who, lerp(-40, 0, P(lt, .5, 1.2, 'outExpo')), 0);
      ph.style.transform = `scale(${P(lt, .5, 1.1, 'outBack2')})`;
      if (res) { const p = P(lt, o.resultT || 5, (o.resultT || 5) + .7, 'outExpo'); op(res, p); tf(res, lerp(80, 0, p), 0); }
    };
  });

  // ── Цена и границы
  K.price = (t0, dur, o) => E.scene(t0, dur, { tin: o.tin || 'push', td: o.td || .7, drift: .03 }, (S, R) => {
    h('div', 'label abs', R, o.label || '[ сколько стоит ]', 'left:160px;top:190px');
    const from = h('div', 'disp abs muted', R, 'от', 'left:160px;top:250px;font-size:80px;font-weight:500');
    const num = h('div', 'disp abs em', R, '0', 'left:150px;top:330px;font-size:300px;line-height:1');
    const meta = h('div', 'abs row', R, null, 'left:160px;top:680px;gap:18px');
    const chipsA = o.meta.map(m => h('div', 'chip', meta, m, 'font-size:26px;padding:12px 24px'));
    const box = h('div', 'abs card', R, null, 'left:1060px;top:240px;width:720px;padding:44px 48px');
    h('div', 'label', box, o.limitsTitle || 'границы честно', 'margin-bottom:26px;color:var(--amber)');
    const lis = o.limits.map(l => h('div', 'row', box, `<span style="color:var(--amber);font-family:var(--f-mono);margin-right:16px">—</span><span>${l}</span>`, 'font-size:28px;line-height:1.35;margin:12px 0;color:var(--text);align-items:flex-start'));
    let note = null;
    if (o.note) note = h('div', 'abs', R, o.note, 'left:160px;top:800px;width:800px;font-size:28px;line-height:1.4;color:var(--muted)');
    S.cue(.3, 'riser', { d: 1.0 }); S.cue(1.3, 'impact', { v: .7 });
    o.limits.forEach((_, i) => S.cue(2.4 + i * .5, 'pop', { v: .4 }));
    return lt => {
      op(from, P(lt, .2, .6));
      count(num, lt, .3, 1.4, 0, o.price, { post: ' €', ease: 'outQuint' });
      tf(num, 0, 0, 1 + .05 * PIO(lt, 1.3, 1.45, .08));
      chipsA.forEach((c, i) => { const p = P(lt, 1.5 + i * .15, 2 + i * .15, 'outBack'); op(c, clamp(p)); tf(c, 0, lerp(30, 0, p)); });
      const bp = P(lt, 1.8, 2.5, 'outExpo'); op(box, bp); tf(box, lerp(100, 0, bp), 0);
      lis.forEach((l, i) => { const p = P(lt, 2.4 + i * .5, 2.9 + i * .5, 'outExpo'); op(l, p); tf(l, lerp(40, 0, p), 0); });
      if (note) op(note, P(lt, 3.5, 4.2));
    };
  });

  // ── Финал: призыв + логотип
  K.outro = (t0, dur, o) => E.scene(t0, dur, { tin: o.tin || 'zoom', td: o.td || .8, drift: .02 }, (S, R) => {
    const cta = h('div', 'disp abs', R, null, 'left:0;top:250px;width:1920px;text-align:center;font-size:110px;line-height:1.02');
    const ccs = split(cta, o.cta);
    const sub = h('div', 'abs', R, o.sub || '', 'left:0;top:520px;width:1920px;text-align:center;font-size:34px;color:var(--muted)');
    const btn = h('div', 'abs btn', R, o.btn || 'Написать в Telegram', 'left:50%;top:620px;font-size:36px;padding:26px 52px');
    const handle = h('div', 'abs mono', R, '', 'left:0;top:760px;width:1920px;text-align:center;font-size:34px;color:var(--em);letter-spacing:.06em');
    const grp = h('div', 'abs center', R, null, `left:0;top:0;width:${W}px;height:${H}px;flex-direction:column`);
    const lg = logoSvg(grp, 180, 'position:relative');
    const word = h('div', 'disp', grp, null, 'font-size:112px;margin-top:18px;font-weight:600;text-transform:none;letter-spacing:.01em');
    const wc = split(word, 'bontik911');
    const tag = h('div', 'mono', grp, null, 'font-size:24px;color:var(--muted);margin-top:22px;letter-spacing:.2em;height:30px');
    const black = h('div', 'full', R, null, 'background:#000;opacity:0');
    const sw = o.switchT || dur - 4.2;
    S.cue(1.6, 'pop'); S.cue(sw + .1, 'impact', { v: .8 }); [0, .12, .24].forEach(d => S.cue(sw + .2 + d, 'pop', { v: .5 }));
    S.typeCues(2.1, o.handle, 30, 2);
    return lt => {
      const out = P(lt, sw - .5, sw, 'inExpo');
      chars(ccs, lt, .3, { stagger: .018, dur: .7, out: sw - .6, outStagger: .004 });
      op(sub, P(lt, 1, 1.5) * (1 - out));
      const bp = P(lt, 1.5, 2.1, 'outBack'); op(btn, clamp(bp) * (1 - out));
      btn.style.transform = `translateX(-50%) scale(${lerp(.6, 1, bp) * (1 + .04 * Math.sin(lt * 5) * P(lt, 2.5, 3))})`;
      scramble(handle, o.handle, lt, 2.1, .8); op(handle, 1 - out);
      op(grp, P(lt, sw, sw + .1));
      lg.anim(lt, sw + .1);
      chars(wc, lt, sw + .55, { stagger: .04, dur: .7 });
      scramble(tag, o.tag || 'сайты · боты · автоматизация · ai-видео', lt, sw + 1.1, .9);
      op(black, P(lt, dur - 1, dur - .05, 'io'));
    };
  });

  // ── Пауза-врезка: футаж + одна мысль крупно
  K.interlude = (t0, dur, o) => E.scene(t0, dur, { tin: o.tin || 'flash', td: o.td || .5, drift: .06 }, (S, R) => {
    const img = clip(R, o.clip, `left:0;top:0;width:${W}px;height:${H}px;` + (o.imgCss || ''));
    h('div', 'full', R, null, o.shade || 'background:linear-gradient(0deg,rgba(4,16,12,.92),rgba(4,16,12,.1) 60%)');
    const el = h('div', 'disp abs', R, null, `left:${o.x ?? 140}px;top:${o.y ?? 760}px;width:1640px;font-size:${o.size || 110}px;text-align:${o.align || 'left'}`);
    const cs = split(el, o.text);
    let kk = null;
    if (o.kicker) kk = h('div', 'label abs', R, o.kicker, `left:${o.x ?? 140}px;top:${(o.y ?? 760) - 56}px`);
    S.cue(o.textT ?? .4, 'hit', { v: .6 });
    return lt => {
      clipAt(img, (o.clipOff || 0) + lt * (o.rate || 1), o.clipN);
      chars(cs, lt, o.textT ?? .4, { stagger: .02, dur: .7 });
      if (kk) scramble(kk, o.kicker, lt, (o.textT ?? .4) - .2, .5);
    };
  });

  // ── Телефон с чатом Telegram. msgs: [{t, side:'in'|'out', html, tm} | {t, kb:[...], on, onT}]
  K.tgPhone = (parent, o, S) => {
    const ph = h('div', 'phone', parent, '<div class="notch"></div><div class="scr"></div>', `left:${o.x}px;top:${o.y}px;transform:scale(${o.s || 1});transform-origin:top left`);
    const scr = ph.querySelector('.scr');
    const head = h('div', 'tg-head', scr, `<div class="tg-ava"><svg viewBox="0 0 76 76" width="34" height="34" style="overflow:visible"><g style="--em:#04100C" class="logo-svg">${E.LOGO}</g></svg></div><div><div class="tg-name">${o.name || 'Студия · запись'}</div><div class="tg-sub">бот</div></div>`);
    const sub = head.querySelector('.tg-sub');
    const body = h('div', 'tg-body', scr);
    const items = o.msgs.map(m => {
      let el;
      if (m.kb) { el = h('div', 'kb', body); m.kb.forEach(k => h('span', null, el, k)); if (m.onT != null) S.cue(m.onT, 'click'); }
      else { el = h('div', 'msg ' + m.side, body, m.html + (m.tm ? `<span class="tm">${m.tm}</span>` : '')); S.cue(m.t, m.side === 'in' ? 'ping' : 'pop', { v: m.side === 'in' ? .4 : .5 }); }
      el.style.display = 'none';
      return { el, m };
    });
    const u = lt => {
      items.forEach(({ el, m }) => {
        const vis = lt >= m.t;
        el.style.display = vis ? '' : 'none';
        if (vis) { const p = P(lt, m.t, m.t + .4, 'outBack'); el.style.opacity = clamp(p * 2); el.style.transform = `scale(${lerp(.7, 1, clamp(p))})`; }
        if (m.kb && m.on != null) [...el.children].forEach((c, i) => { c.classList.toggle('on', i === m.on && lt >= m.onT); c.style.transform = i === m.on ? `scale(${1 - .08 * PIO(lt, m.onT - .1, m.onT + .05, .08)})` : ''; });
      });
      let typing = false;
      items.forEach(({ m }) => { if (m.side === 'in' && lt >= m.t - 1 && lt < m.t) typing = true; });
      sub.textContent = typing ? 'печатает…' : (o.sub || 'бот');
      sub.style.color = typing ? 'var(--tg)' : '';
    };
    u.el = ph;
    return u;
  };

  // ── Чек-лист шагов, загорающихся по очереди: steps [[t, text]]
  K.steps = (parent, o) => {
    const box = h('div', 'abs col', parent, null, `left:${o.x}px;top:${o.y}px;gap:${o.gap || 34}px`);
    const rows = o.steps.map(([t, txt], i) => {
      const r = h('div', 'row', box, `<div class="dot center mono" style="width:56px;height:56px;border-radius:50%;border:2px solid var(--line-2);font-size:22px;margin-right:22px">${i + 1}</div><div style="font-size:30px">${txt}</div>`);
      return [r, t, r.querySelector('.dot')];
    });
    h('div', 'abs', box, null, `left:27px;top:56px;width:2px;height:${(o.steps.length - 1) * (56 + (o.gap || 34)) - 56}px;background:var(--line-2);z-index:-1`);
    return lt => {
      rows.forEach(([r, t, d], i) => {
        const on = lt >= t, p = P(lt, t, t + .4, 'outBack');
        op(r, .35 + .65 * (on ? 1 : 0) * clamp(p));
        d.style.background = on ? 'var(--em)' : 'transparent'; d.style.color = on ? 'var(--ink)' : 'var(--muted)';
        d.style.transform = `scale(${on ? lerp(1.3, 1, clamp(p)) : 1})`;
        d.textContent = on && lt > t + .3 ? '✓' : String(i + 1);
      });
      op(box, P(lt, o.steps[0][0] - 1, o.steps[0][0] - .5));
    };
  };

  window.K = K;
})();
