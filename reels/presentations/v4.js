/* Ролик 4 — «AI-реклама: ролики и фото». 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath, clip, clipAt } = E;

  E.init({
    duration: 136, seed: 44,
    hud: { from: 4, to: 126, code: 'AI·VIDEO', section: '[ знакомо? ]', sections: [[4, '[ знакомо? ]'], [24, '[ 04 / ai-реклама ]'], [112, '[ форматы ]'], [120, '[ цена ]']] },
    music: { bpm: 120, key: 64, prog: 'pulse', end: 134, arp: [0, 4, 2, 4, 1, 4, 2, 3],
      sections: [[0, 'intro'], [4, 'hook'], [22, 'build'], [24, 'main'], [30, 'break'], [38, 'build'], [40, 'main2'], [64, 'main'], [88, 'main2'], [112, 'break'], [118, 'build'], [120, 'main'], [126, 'outro']] },
  });

  K.intro(0, 4, 'сайты · боты · автоматизация · ai-видео');

  // ── 4–16 хук: рилс в телефоне справа
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Знаешь, что нужно\nснимать *видео*', size: 124, w: 1050, y: 330, kicker: '[ знакомо? ]' },
    { t: 4, d: 3.8, text: 'И *не снимаешь*.\nУже полгода', size: 124, w: 1050, y: 330 },
    { t: 8, d: 4.2, text: 'А конкуренты —\n*снимают*', size: 124, w: 1100, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const ph = h('div', 'phone', R, '<div class="notch"></div><div class="scr"></div>', 'left:1330px;top:100px;transform:scale(.98)');
    const scr = ph.querySelector('.scr');
    const im = clip(scr, 'cache/about', 'left:0;top:0;width:100%;height:100%;filter:saturate(.9)');
    h('div', 'abs', scr, null, 'inset:0;background:linear-gradient(0deg,rgba(0,0,0,.6),transparent 40%)');
    const ui = h('div', 'abs', scr, `<div style="font-weight:600;font-size:20px">@competitor.studio</div><div style="font-size:18px;color:#ddd;margin-top:6px">новый ролик каждый день 🔥</div>`, 'left:24px;bottom:40px');
    const side = h('div', 'abs col', scr, null, 'right:18px;bottom:120px;gap:22px;align-items:center;font-size:16px');
    const likes = h('div', 'center col', side, '❤️<b>0</b>');
    h('div', 'center col', side, '💬<b>1,2K</b>');
    h('div', 'center col', side, '↗<b>860</b>');
    const views = h('div', 'mono abs', R, '', 'left:1330px;top:1010px;width:430px;text-align:center;font-size:24px;color:var(--muted)');
    S.cue(8.2, 'success', { v: .5 });
    return lt => {
      const p = P(lt, .4, 1.1, 'outExpo'); op(ph, p * (1 - P(lt, 11.3, 11.9))); ph.style.transform = `translateY(${lerp(100, 0, p)}px) scale(.98) rotate(${lerp(6, 2, p)}deg)`;
      clipAt(im, lt * .9, 241);
      likes.lastChild.textContent = Math.round(lerp(0, 48.3, P(lt, 8, 11, 'outExpo'))).toString() + 'K';
      views.textContent = `▶ ${E.fmt(Math.round(lerp(1200, 412000, P(lt, 7.8, 11.5, 'outExpo'))))} просмотров`;
      op(views, P(lt, 7.8, 8.2) * (1 - P(lt, 11.3, 11.9)));
    };
  } });

  // ── 16–24 проблема: съёмка — это дорого и долго
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    h('div', 'label abs', R, '[ обычная съёмка ]', 'left:160px;top:160px');
    const items = ['съёмочная группа', 'аренда студии', 'актёры и модели', '«перенесём, погода не та»'];
    const rows = items.map((t, i) => {
      const r = h('div', 'abs disp', R, t, `left:160px;top:${230 + i * 120}px;font-size:74px;font-weight:500;color:var(--text)`);
      const s = h('div', 'abs', R, null, `left:150px;top:${280 + i * 120}px;height:8px;background:var(--red)`);
      return [r, s];
    });
    const big = h('div', 'disp abs', R, null, 'left:1200px;top:380px;width:640px;font-size:112px;line-height:1');
    const bcs = split(big, 'Ничего\nиз этого\n*не нужно*');
    items.forEach((_, i) => { S.cue(.3 + i * .4, 'pop', { v: .5 }); S.cue(2.4 + i * .3, 'hit', { v: .35 }); });
    S.cue(4, 'impact', { v: .8 });
    return lt => {
      rows.forEach(([r, s], i) => {
        const p = P(lt, .3 + i * .4, .8 + i * .4, 'outExpo'); op(r, p * (1 - .55 * P(lt, 2.4 + i * .3, 2.7 + i * .3))); tf(r, lerp(-60, 0, p), 0);
        s.style.width = (P(lt, 2.4 + i * .3, 2.7 + i * .3, 'outExpo') * (r.offsetWidth + 20)) + 'px';
      });
      chars(bcs, lt, 4, { stagger: .025, dur: .6 });
    };
  });

  // ── 24–30 титул
  K.title(24, 6, { num: '04', label: '[ услуга 04 / 04 ]', name: 'AI-реклама:\nролики и фото', size: 160, barY: 720,
    tagline: 'Реклама без съёмочной группы и студии. От тебя — только «ок» на сценарий.', clip: 'cache/ai', clipN: 241, tin: 'bars', td: .9 });

  // ── 30–40 врезка
  K.interlude(30, 10, { clip: 'cache/ai', clipN: 241, clipOff: 1, rate: .75, text: 'Сценарий → генерация →\n*монтаж под бит*', size: 104, y: 700, kicker: '[ kling · veo · seedance · higgsfield ]', tin: 'zoom', td: .8 });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // 1 · Рекламный ролик под запуск — монтажный стол
  F(1, 40, { title: 'Ролик\nпод запуск', desc: '15–30 секунд под таргет и Reels: крючок в первые три секунды, оффер, призыв.', tin: 'diag' }, (S, A) => {
    const pv = h('div', 'abs', A, null, 'left:290px;top:0;width:380px;height:560px;border-radius:18px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.6),0 0 0 2px #26332f');
    const im = clip(pv, 'cache/hero', 'left:0;top:0;width:100%;height:100%;object-position:38% center');
    const cap = h('div', 'disp abs', pv, '', 'left:10px;right:10px;bottom:90px;text-align:center;font-size:44px;line-height:1.05;text-shadow:0 4px 18px rgba(0,0,0,.8)');
    const tl = h('div', 'card abs', A, null, 'left:0;top:600px;width:960px;height:240px;padding:20px 24px');
    const tracks = h('div', 'abs', tl, null, 'left:110px;top:24px;right:24px;bottom:20px');
    ['видео', 'титры', 'музыка'].forEach((t, i) => h('div', 'mono abs', tl, t, `left:24px;top:${34 + i * 64}px;font-size:16px;color:var(--muted)`));
    const segs = [['крючок · 0–3 с', 0, .2, '#12E29A'], ['оффер', .2, .7, '#1E8E8A'], ['призыв', .7, 1, '#FFB547']];
    const TW = 826;
    segs.forEach(([t, a, b, c]) => h('div', 'abs', tracks, `<span style="padding:0 12px;font-size:16px;color:#04100C;font-weight:600;white-space:nowrap">${t}</span>`, `left:${a * TW}px;top:0;width:${(b - a) * TW - 4}px;height:46px;background:${c};display:flex;align-items:center;border-radius:6px;overflow:hidden`));
    const capsT = [['ПОКА ТЫ СПИШЬ —', 0, .2], ['КЛИЕНТ УХОДИТ', .2, .45], ['САЙТ И БОТ ОТВЕТЯТ ЗА ТЕБЯ', .45, .7], ['НАПИШИ В TELEGRAM', .7, 1]];
    capsT.forEach(([t, a, b]) => h('div', 'abs', tracks, null, `left:${a * TW}px;top:64px;width:${(b - a) * TW - 4}px;height:40px;border:1px solid var(--line-2);border-radius:6px;background:rgba(18,226,154,.08)`));
    const wv = E.svg(tracks, TW, 46, `<path d="${Array.from({ length: 160 }, (_, i) => { const x = i * TW / 160, a = 6 + 16 * Math.abs(Math.sin(i * .7) * Math.sin(i * .13)) + (i % 8 === 0 ? 8 : 0); return `M${x},${23 - a} L${x},${23 + a}`; }).join(' ')}" stroke="#41C9BE" stroke-width="2.4"/>`, 'left:0;top:128px');
    const head = h('div', 'abs', tracks, null, 'left:0;top:-10px;width:3px;height:196px;background:#fff;box-shadow:0 0 12px #fff');
    const dur = 8.4;
    capsT.forEach(([, a]) => S.cue(1.5 + a * dur, 'hit', { v: .35 }));
    return lt => {
      op(pv, P(lt, .5, 1)); op(tl, P(lt, .7, 1.2)); tf(tl, 0, lerp(40, 0, P(lt, .7, 1.4, 'outExpo')));
      const k = clamp((lt - 1.5) / dur);
      clipAt(im, 4 + k * dur);
      tf(head, k * TW, 0);
      let c = ''; capsT.forEach(([t, a, b]) => { if (k >= a && k < b) c = t; });
      if (cap.textContent !== c) cap.textContent = c;
      const ck = capsT.find(([, a, b]) => k >= a && k < b);
      if (ck) { const lk = (k - ck[1]) * dur; cap.style.transform = `scale(${lerp(1.25, 1, P(lk, 0, .25, 'outBack'))})`; }
      cap.style.color = k >= .7 ? 'var(--em)' : '#fff';
    };
  });

  // 2 · Фото для рекламы без съёмки — генерация
  F(2, 52, { title: 'Фото\nбез съёмки', desc: 'Предметка, фон под товар, обложки и креативы — генерирую вместо фотостудии.', tin: 'push' }, (S, A) => {
    const pr = h('div', 'card abs', A, null, 'left:0;top:0;width:960px;padding:24px 28px');
    h('div', 'label', pr, 'промпт', 'font-size:16px;margin-bottom:10px');
    const ptxt = h('div', 'mono', pr, '', 'font-size:22px;line-height:1.5;min-height:66px;color:var(--text)');
    const prompt = 'cinematic ad shot, dark emerald studio, soft rim light, 35mm, premium, vertical cover';
    const srcs = [['cache/ai', 120], ['cache/hero', 470], ['cache/bg2', 100], ['cache/hero', 300]];
    const grid = srcs.map(([d, f], i) => {
      const c = h('div', 'abs', A, null, `left:${(i % 2) * 486}px;top:${170 + Math.floor(i / 2) * 330}px;width:474px;height:318px;border-radius:10px;overflow:hidden;background:#0a1612`);
      const im = h('img', null, c, null, 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover');
      im.src = `${d}/f_${String(f).padStart(4, '0')}.jpg`;
      const nz = h('div', 'abs', c, null, 'inset:0;background:repeating-radial-gradient(circle at 30% 40%,rgba(255,255,255,.12) 0 1px,transparent 1px 3px),rgba(10,22,18,.7);mix-blend-mode:normal');
      const lab = h('div', 'mono abs', c, '', 'left:12px;bottom:10px;font-size:16px;color:#fff;background:rgba(0,0,0,.5);padding:4px 10px;border-radius:6px');
      return [c, im, nz, lab];
    });
    const fm = ['1:1', '4:5', '9:16', '16:9'];
    S.typeCues(.9, prompt, 40, 3);
    grid.forEach((_, i) => S.cue(3.4 + i * .5, 'swell', { d: .9, v: .35 }));
    S.cue(6, 'success', { v: .6 });
    return lt => {
      op(pr, P(lt, .3, .8));
      type(ptxt, prompt, lt, .9, 40, lt < 3.4);
      grid.forEach(([c, im, nz, lab], i) => {
        const a = 2.6 + i * .5, p = P(lt, a, a + 1.6, 'out');
        op(c, P(lt, 2.4 + i * .1, 2.8 + i * .1));
        im.style.filter = `blur(${(1 - p) * 28}px) saturate(${.4 + .6 * p})`;
        im.style.transform = `scale(${1.15 - .15 * p})`;
        op(nz, 1 - p);
        lab.textContent = p < 1 ? `генерация ${Math.round(p * 100)}%` : fm[i];
        lab.style.color = p >= 1 ? 'var(--em)' : '#fff';
      });
    };
  });

  // 3 · Ролики, которые досматривают — цифры
  F(3, 64, { title: 'Ролики, которые\nдосматривают', desc: 'Пришёл из короткого видео — знаю, что происходит в первые три секунды.', size: 84, tin: 'iris' }, (S, A) => {
    const c1 = h('div', 'card abs', A, null, 'left:0;top:40px;width:960px;padding:40px 44px');
    h('div', 'label', c1, 'один мой ролик', 'font-size:18px');
    const n1 = h('div', 'disp em', c1, '0', 'font-size:190px;line-height:1;margin-top:8px');
    h('div', null, c1, 'просмотров', 'font-size:32px;color:var(--muted)');
    const c2 = h('div', 'card abs', A, null, 'left:0;top:470px;width:960px;height:340px;padding:34px 44px');
    h('div', 'label', c2, 'новый аккаунт · с нуля', 'font-size:18px');
    const n2 = h('div', 'disp', c2, '0', 'font-size:90px;margin-top:6px');
    h('div', 'mono abs', c2, 'за 5 дней', 'left:44px;top:200px;font-size:24px;color:var(--muted)');
    const vals = [12, 48, 120, 260, 400];
    const bars = vals.map((v, i) => { const b = h('div', 'abs', c2, null, `left:${460 + i * 92}px;bottom:60px;width:64px;background:linear-gradient(0deg,var(--em-deep),var(--em));border-radius:6px 6px 0 0`); h('div', 'mono abs', c2, `д${i + 1}`, `left:${460 + i * 92}px;bottom:24px;width:64px;text-align:center;font-size:18px;color:var(--muted)`); return [b, v]; });
    S.cue(1, 'riser', { d: 1.6 }); S.cue(2.6, 'impact', { v: .7 });
    bars.forEach((_, i) => S.cue(5.4 + i * .25, 'pop', { v: .4 }));
    return lt => {
      op(c1, P(lt, .5, 1)); tf(c1, 0, lerp(40, 0, P(lt, .5, 1.2, 'outExpo')));
      count(n1, lt, 1, 2.6, 0, 2000000, { ease: 'inExpo' });
      tf(n1, 0, 0, 1 + .06 * PIO(lt, 2.6, 2.75, .06));
      op(c2, P(lt, 4.6, 5.1)); tf(c2, 0, lerp(40, 0, P(lt, 4.6, 5.3, 'outExpo')));
      count(n2, lt, 5.4, 7, 0, 400000, { post: '' });
      bars.forEach(([b, v], i) => { b.style.height = (P(lt, 5.4 + i * .25, 6 + i * .25, 'outExpo') * v / 400 * 220) + 'px'; });
    };
  });

  // 4 · Подбор нейросети под задачу
  F(4, 76, { title: 'Нейросеть\nпод задачу', desc: 'Где-то важна плавность, где-то реализм, где-то скорость. Модель подбираю под ролик, а не наоборот.', tin: 'up' }, (S, A) => {
    const tasks = ['плавность', 'реализм', 'скорость'];
    const tc = h('div', 'row abs', A, null, 'left:0;top:60px;gap:14px');
    h('div', 'label', tc, 'задача:', 'font-size:18px;margin-right:6px');
    const tchips = tasks.map(t => h('div', 'chip', tc, t));
    const names = ['Kling', 'Veo', 'Seedance', 'Higgsfield'];
    const cards = names.map((n, i) => {
      const c = h('div', 'card abs', A, `<div class="mono" style="font-size:18px;color:var(--muted)">модель 0${i + 1}</div><div class="disp" style="font-size:58px;margin-top:10px;text-transform:none">${n}</div><div class="bars" style="display:flex;gap:6px;margin-top:26px;align-items:flex-end;height:80px"></div>`, `left:${(i % 2) * 486}px;top:${170 + Math.floor(i / 2) * 310}px;width:474px;height:290px;padding:34px 36px`);
      const bw = c.querySelector('.bars');
      const bs = Array.from({ length: 18 }, (_, k) => h('span', null, bw, null, `display:block;width:14px;background:var(--wave-lt);opacity:.5;border-radius:3px`));
      return [c, bs];
    });
    const sel = h('div', 'abs', A, null, 'border:4px solid var(--em);box-shadow:0 0 40px rgba(18,226,154,.5);pointer-events:none');
    const tag = h('div', 'chip on abs', A, '✓ под эту задачу', 'font-size:20px');
    // какая карточка «загорается» под какую задачу — просто иллюстрация перебора
    const pick = [0, 1, 2, 3];
    [2, 4.8, 7.6].forEach((t, i) => { S.cue(t, 'pop'); S.cue(t + 1.4, 'success', { v: .5 }); });
    return lt => {
      cards.forEach(([c, bs], i) => { const p = P(lt, .5 + i * .12, 1.1 + i * .12, 'outExpo'); op(c, p); tf(c, 0, lerp(50, 0, p)); bs.forEach((b, k) => { b.style.height = (20 + 60 * Math.abs(Math.sin(lt * 2.4 + k * .6 + i))) + 'px'; }); });
      op(tc, P(lt, 1, 1.4));
      let ti = -1; [2, 4.8, 7.6].forEach((t, i) => { if (lt >= t) ti = i; });
      tchips.forEach((c, i) => c.classList.toggle('on', i === ti));
      if (ti >= 0) {
        const t0 = [2, 4.8, 7.6][ti], k = P(lt, t0, t0 + 1.4, 'io');
        // рамка пробегает по карточкам и останавливается
        const target = pick[(ti * 3 + 1) % 4];
        const pos = k < 1 ? Math.floor(k * 7) % 4 : target;
        const x = (pos % 2) * 486, y = 170 + Math.floor(pos / 2) * 310;
        Object.assign(sel.style, { left: (x - 6) + 'px', top: (y - 6) + 'px', width: '486px', height: '302px', opacity: 1 });
        show(tag, k >= 1); Object.assign(tag.style, { left: (x + 230) + 'px', top: (y + 230) + 'px' });
        tag.style.transform = `scale(${lerp(.6, 1, P(lt, t0 + 1.4, t0 + 1.8, 'outBack'))})`;
      } else { op(sel, 0); show(tag, 0); }
    };
  });

  // 5 · Съёмка с дрона — HUD поверх кадра
  F(5, 88, { title: 'Съёмка\nс дрона', desc: 'Настоящий зал, студия, локация — то, чего нейросеть не сделает.', tin: 'wipe' }, (S, A) => {
    const fr = h('div', 'abs', A, null, 'left:0;top:60px;width:960px;height:720px;overflow:hidden;border-radius:12px;box-shadow:0 30px 90px rgba(0,0,0,.6)');
    const im = clip(fr, 'cache/hero', 'left:0;top:0;width:100%;height:100%');
    h('div', 'abs', fr, null, 'inset:0;background:radial-gradient(circle,transparent 50%,rgba(0,0,0,.5))');
    const hud = h('div', 'abs', fr, null, 'inset:0;font-family:var(--f-mono);color:#fff;font-size:20px;letter-spacing:.08em');
    const rec = h('div', 'abs row', hud, '<span style="width:16px;height:16px;border-radius:50%;background:#FF3B30;display:block;margin-right:10px"></span>REC', 'left:30px;top:26px');
    const tc = h('div', 'abs', hud, '', 'right:30px;top:26px');
    h('div', 'abs', hud, '4K · 60 FPS · D-LOG', 'left:30px;bottom:26px');
    const alt = h('div', 'abs', hud, '', 'right:30px;bottom:26px;text-align:right;line-height:1.5');
    const cross = E.svg(hud, 160, 160, '<g stroke="#fff" stroke-width="2" fill="none" opacity=".85"><path d="M0,30 L0,0 L30,0 M130,0 L160,0 L160,30 M160,130 L160,160 L130,160 M30,160 L0,160 L0,130"/><circle cx="80" cy="80" r="6"/></g>', 'left:400px;top:280px');
    const hor = h('div', 'abs', hud, null, 'left:330px;top:359px;width:300px;height:2px;background:rgba(255,255,255,.6)');
    const bat = h('div', 'abs', hud, '', 'left:50%;top:26px;transform:translateX(-50%)');
    S.cue(1, 'air', { d: 3, v: .6 });
    return lt => {
      const p = P(lt, .4, 1, 'outExpo'); op(fr, p);
      clipAt(im, 3 + lt * .8);
      im.style.transform = `scale(${1.08 + lt * .015}) translate(${Math.sin(lt * .6) * 8}px,${Math.cos(lt * .5) * 5}px)`;
      op(rec.firstChild, Math.floor(lt * 2) % 2 ? .2 : 1);
      tc.textContent = `00:00:${String(Math.floor(lt)).padStart(2, '0')}:${String(Math.floor((lt % 1) * 30)).padStart(2, '0')}`;
      alt.innerHTML = `ALT ${(12 + lt * 1.6).toFixed(1)} M<br>SPD ${(3.2 + Math.sin(lt) * .4).toFixed(1)} M/S`;
      bat.textContent = `▮▮▮▯ ${92 - Math.floor(lt / 3)}%`;
      hor.style.transform = `rotate(${Math.sin(lt * .7) * 4}deg)`;
      cross.style.transform = `scale(${1 + .05 * Math.sin(lt * 3)})`;
    };
  });

  // 6 · Контент-план на месяц
  F(6, 100, { title: 'Контент-план\nна месяц', desc: 'Не «что снимем в среду», а расписанные форматы в ротации. Ролики приходят партиями.', size: 88, tin: 'bars', td: .8 }, (S, A) => {
    const cal = h('div', 'card abs', A, null, 'left:0;top:40px;width:960px;height:720px;padding:30px 34px');
    h('div', 'row', cal, '<span class="disp" style="font-size:40px">Ноябрь</span><span class="mono" style="margin-left:auto;font-size:20px;color:var(--muted)">8 роликов · 2 в неделю</span>', 'margin-bottom:20px');
    const g = h('div', null, cal, null, 'display:grid;grid-template-columns:repeat(7,1fr);gap:8px');
    ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].forEach(d => h('div', 'mono center', g, d, 'font-size:16px;color:var(--muted);height:30px'));
    const cells = [];
    for (let i = 0; i < 6; i++) h('div', null, g);   // 1 ноября 2026 — воскресенье
    for (let d = 1; d <= 30; d++) cells[d] = h('div', null, g, `<div class="mono" style="font-size:16px;color:var(--dim)">${d}</div>`, 'height:96px;border-radius:8px;background:rgba(255,255,255,.03);padding:8px;position:relative');
    const F_ = [['рилс', '#12E29A'], ['кейс', '#41C9BE'], ['реклама', '#FFB547'], ['отзыв', '#B4458F']];
    const plan = [3, 6, 10, 13, 17, 20, 24, 27];
    const tags = plan.map((d, i) => { const [n, c] = F_[i % 4]; return h('div', null, cells[d], n, `position:absolute;left:6px;right:6px;bottom:8px;font-size:15px;font-weight:600;color:#04100C;background:${c};border-radius:6px;padding:4px 6px;text-align:center`); });
    plan.forEach((_, i) => S.cue(1.6 + i * .35, 'pop', { v: .45 }));
    S.cue(5, 'success', { v: .5 });
    return lt => {
      const cp = P(lt, .4, 1, 'outExpo'); op(cal, cp); tf(cal, 0, lerp(50, 0, cp));
      tags.forEach((t, i) => { const p = P(lt, 1.6 + i * .35, 2 + i * .35, 'outBack'); op(t, clamp(p)); t.style.transform = `scale(${lerp(.4, 1, clamp(p))})`; });
    };
  });

  // ── 112–120 форматы
  E.scene(112, 8, { tin: 'iris', td: .8, drift: .03 }, (S, R) => {
    h('div', 'label abs', R, '[ что делаю ]', 'left:160px;top:170px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:210px;font-size:90px');
    const tcs = split(tt, 'Форматы *под задачу*');
    const fmts = [['Вертикальные 15–30 с', 'Reels, TikTok, Shorts — регулярный контент'], ['Рекламный ролик', 'запуск продукта, реклама с таргетом'], ['Аватар-видео', 'говорящий персонаж без съёмки человека'], ['Дубляж', 'твой ролик на другом языке'], ['Ролик-обложка', 'видео-фон в шапке лендинга'], ['Фото-креативы', 'предметка, фоны, обложки']];
    const cs = fmts.map(([a, b], i) => h('div', 'card abs', R, `<div class="disp" style="font-size:40px;font-weight:600">${a}</div><div style="font-size:24px;color:var(--muted);margin-top:10px;line-height:1.35">${b}</div>`, `left:${160 + (i % 3) * 540}px;top:${370 + Math.floor(i / 3) * 250}px;width:510px;height:220px;padding:32px 34px`));
    cs.forEach((_, i) => S.cue(1 + i * .25, 'pop', { v: .45 }));
    return lt => {
      chars(tcs, lt, .3, { stagger: .02 });
      cs.forEach((c, i) => { const p = P(lt, 1 + i * .25, 1.6 + i * .25, 'outExpo'); op(c, p); tf(c, 0, lerp(60, 0, p)); c.classList.toggle('hl', Math.floor((lt - 3) / .7) % 6 === i && lt > 3); });
    };
  });

  // ── 120–126 цена
  K.price(120, 6, { price: 240, meta: ['3 ролика · разово', '15–30 секунд'],
    limits: ['точное лицо человека — только съёмкой', 'текст в кадре ставлю монтажом', 'реальный товар — снимаем вживую', 'лучше всего — микс AI и живого видео'],
    note: 'Пакеты на месяц: 8 или 15 роликов — контент идёт сам, ты только согласуешь сценарии.' });

  K.outro(126, 10, { cta: 'Пришли продукт —\n*сделаю первые 3 ролика*', sub: 'Сценарий согласуем текстом до производства.', handle: 't.me/bontik911', switchT: 5.4 });

  E.ready();
})();
