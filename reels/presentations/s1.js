/* Разбор скила 1 — HyperFrames. 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath, clip, clipAt } = E;

  E.init({
    duration: 136, seed: 51,
    hud: { from: 4, to: 126, code: 'SKILL 01', section: '[ проблема ]', sections: [[4, '[ проблема ]'], [24, '[ скил 01 / 05 · hyperframes ]'], [112, '[ в чём силён ]'], [120, '[ как вызвать ]']] },
    music: { bpm: 120, key: 57, prog: 'epic', end: 134 },
  });
  E.bg({ grid: .6 });

  K.intro(0, 4, 'скилы для claude code · разбор');

  // ── 4–16 хук
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Нужен ролик —\nа монтажёра *нет*', size: 128, w: 1000, y: 330, kicker: '[ проблема ]' },
    { t: 4, d: 3.8, text: 'After Effects —\n*месяцы обучения*', size: 128, w: 1000, y: 330 },
    { t: 8, d: 4.2, text: 'А Claude умеет\nписать *HTML*', size: 140, w: 1000, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const b1 = h('div', 'msg in abs', R, 'Смогу взяться только через две недели 🙏<span class="tm">монтажёр</span>', 'left:1180px;top:380px;font-size:28px;max-width:600px');
    const tl = h('div', 'card abs', R, null, 'left:1150px;top:300px;width:640px;height:360px;padding:24px');
    for (let i = 0; i < 6; i++) {
      const tr = h('div', 'abs', tl, null, `left:24px;right:24px;top:${30 + i * 52}px;height:36px;border-radius:6px;background:rgba(255,255,255,.04)`);
      for (let k = 0; k < 9; k++) h('div', 'abs', tr, null, `left:${20 + ((k * 67 + i * 31) % 540)}px;top:11px;width:14px;height:14px;background:var(--amber);transform:rotate(45deg)`);
    }
    const code = K.code(R, { x: 1190, y: 290, w: 640, fs: 20, title: 'index.html', lines: [
      { t: 8.3, s: '<div data-composition-id="promo"' },
      { t: 8.6, s: '     data-width="1920" data-height="1080">' },
      { t: 8.9, s: '  <h1 class="clip" data-start="0"' },
      { t: 9.2, s: '      data-duration="3">Кофе за 2 минуты</h1>' },
      { t: 9.5, s: '  <video class="clip" data-start="3"' },
      { t: 9.8, s: '         src="beans.mp4"></video>' },
      { t: 10.1, s: '</div>' },
    ] });
    S.cue(.6, 'ping'); S.cue(8.3, 'typing', { d: 2, v: .5 });
    return lt => {
      const p = P(lt, .6, 1.1, 'outBack'); op(b1, clamp(p) * (1 - P(lt, 3.6, 3.9))); b1.style.transform = `scale(${lerp(.6, 1, clamp(p))})`;
      const q = P(lt, 4.1, 4.6, 'outExpo'); op(tl, q * (1 - P(lt, 7.6, 7.9))); tf(tl, lerp(60, 0, q), 0);
      code(lt);
    };
  } });

  // ── 16–24 проблема: день ради 30 секунд
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const tl = h('div', 'card abs', R, null, 'left:160px;top:200px;width:1600px;height:420px;padding:30px');
    const tracks = [];
    for (let i = 0; i < 6; i++) tracks.push(h('div', 'abs', tl, null, `left:120px;right:30px;top:${40 + i * 60}px;height:42px;border-radius:6px;background:rgba(255,255,255,.04)`));
    ['титры', 'видео 2', 'видео 1', 'графика', 'музыка', 'эффекты'].forEach((t, i) => h('div', 'mono abs', tl, t, `left:30px;top:${50 + i * 60}px;font-size:18px;color:var(--muted)`));
    const r = E.mulberry(3);
    const kf = Array.from({ length: 140 }, (_, i) => { const d = h('div', 'abs', tracks[i % 6], null, `left:${r() * 1400}px;top:13px;width:16px;height:16px;background:var(--amber);transform:rotate(45deg)`); return [d, .2 + Math.pow(i / 140, .7) * 3.6]; });
    const clk = h('div', 'disp abs', R, '0 ч 00 мин', 'left:160px;top:660px;font-size:110px;color:var(--amber)');
    const cnt = h('div', 'mono abs', R, '', 'left:1200px;top:700px;font-size:30px;color:var(--muted);text-align:right;width:560px');
    const big = h('div', 'disp abs', R, null, 'left:0;top:360px;width:1920px;text-align:center;font-size:130px;line-height:1.02');
    const bcs = split(big, '30 секунд ролика —\n*целый день* в редакторе');
    for (let i = 0; i < 12; i++) S.cue(.3 + i * .3, 'tick', { v: rnd(i) });
    S.cue(4.4, 'impact', { v: .8 });
    return lt => {
      const dim = P(lt, 4.1, 4.5);
      op(tl, P(lt, 0, .4) * (1 - .85 * dim)); op(clk, (1 - dim)); op(cnt, 1 - dim);
      kf.forEach(([d, t]) => op(d, P(lt, t, t + .15)));
      const m = Math.round(lerp(0, 9 * 60 + 40, P(lt, .2, 4, 'in')));
      clk.textContent = `${Math.floor(m / 60)} ч ${String(m % 60).padStart(2, '0')} мин`;
      cnt.textContent = `ключевых кадров: ${kf.filter(([, t]) => lt >= t).length}`;
      chars(bcs, lt, 4.4, { stagger: .02, dur: .6 });
    };
  });

  // ── 24–30 титул
  K.title(24, 6, { num: '01', label: '[ скил 01 / 05 ]', name: 'HyperFrames', size: 190, barY: 640,
    tagline: 'Собирает видео из HTML-анимаций: промо, объяснялки, титры, моушн-графику. Рендерит в MP4.', tin: 'bars', td: .9 });

  // ── 30–40 как это работает
  E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:180px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:220px;font-size:96px');
    const tcs = split(tt, 'Ролик — это *веб-страница*');
    const fl = K.flow(R, { x: 160, y: 420, w: 1600, nw: 350, nh: 230, nodes: [
      [1.2, 'Ты пишешь задачу', '«сделай промо на 15 секунд»'],
      [2.6, 'Claude пишет HTML', 'вёрстка + анимации GSAP'],
      [4.0, 'Chrome снимает кадры', 'каждый кадр отдельно'],
      [5.4, 'FFmpeg собирает MP4', 'готовый ролик'],
    ] });
    const note = h('div', 'chip on abs', R, 'этот разбор собран по тому же принципу: HTML → кадры → MP4', 'left:160px;top:760px;font-size:26px;padding:14px 28px');
    [1.2, 2.6, 4, 5.4].forEach(t => S.cue(t, 'pop', { v: .5 })); S.cue(7, 'success', { v: .6 });
    return lt => {
      scramble(lab, '[ как это работает ]', lt, .2, .5);
      chars(tcs, lt, .3, { stagger: .02 });
      fl(lt);
      const p = P(lt, 7, 7.5, 'outBack'); op(note, clamp(p)); tf(note, 0, lerp(30, 0, clamp(p)));
    };
  });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // 1 · Задача словами → ролик
  F(1, 40, { title: 'Задача словами\n→ готовый ролик', desc: 'Пишешь, что нужно, — скил сам выбирает сценарий, собирает сцены и запускает рендер.', size: 86, tin: 'diag' }, (S, A) => {
    const chat = h('div', 'card abs', A, null, 'left:0;top:0;width:960px;padding:24px 28px');
    h('div', 'label', chat, 'claude code', 'font-size:16px;margin-bottom:10px');
    const pr = h('div', 'mono', chat, '', 'font-size:24px;line-height:1.5;min-height:72px');
    const prompt = '/hyperframes сделай промо на 15 секунд для кофейни «Зерно»';
    const files = h('div', 'abs col', A, null, 'left:0;top:200px;width:330px;gap:8px;font-family:var(--f-mono);font-size:21px');
    const fl = ['📁 zerno-promo/', '   index.html', '   compositions/intro.html', '   assets/beans.jpg', '   hyperframes.json'].map(f => h('div', null, files, f.replace(/ /g, '&nbsp;'), 'color:var(--muted)'));
    const pv = h('div', 'abs', A, null, 'left:360px;top:200px;width:600px;height:338px;border-radius:12px;overflow:hidden;background:radial-gradient(circle at 70% 40%,#5a3a22,#1b0f08);box-shadow:0 30px 80px rgba(0,0,0,.5)');
    const t1 = h('div', 'disp abs', pv, 'ЗЕРНО', 'left:40px;top:70px;font-size:110px;color:#F5E6D3');
    const t2 = h('div', 'abs', pv, 'кофе за 2 минуты · у метро', 'left:44px;top:200px;font-size:26px;color:#E8C9A0');
    const cup = h('div', 'abs', pv, null, 'left:430px;top:90px;width:120px;height:120px;border-radius:50%;border:10px solid #E8C9A0');
    const bar = h('div', 'abs', pv, null, 'left:0;bottom:0;height:5px;background:var(--em)');
    const st = h('div', 'mono abs', A, '', 'left:360px;top:560px;width:600px;font-size:20px;color:var(--muted)');
    const steps = K.steps(A, { x: 0, y: 600, gap: 18, steps: [[4.2, 'сценарий: product-launch'], [5.4, 'сцены и анимации'], [7.6, 'рендер → zerno.mp4']] });
    S.typeCues(1, prompt, 30, 3); fl.forEach((_, i) => S.cue(3.4 + i * .2, 'tick', { v: 1 })); S.cue(9.2, 'success', { v: .6 });
    return lt => {
      op(chat, P(lt, .4, .8));
      type(pr, prompt, lt, 1, 30, lt < 3.4);
      fl.forEach((f, i) => { const p = P(lt, 3.4 + i * .2, 3.7 + i * .2, 'outExpo'); op(f, p); tf(f, lerp(-20, 0, p), 0); f.style.color = i === 1 && lt > 5.4 ? 'var(--em)' : 'var(--muted)'; });
      op(pv, P(lt, 5.2, 5.6));
      const k = ((lt - 5.4) % 3.5 + 3.5) % 3.5;
      tf(t1, lerp(-40, 0, P(k, 0, .6, 'outExpo')), 0); op(t1, P(k, 0, .4) * (1 - P(k, 3.1, 3.4)));
      op(t2, P(k, .5, .9) * (1 - P(k, 3.1, 3.4))); tf(t2, 0, lerp(20, 0, P(k, .5, 1, 'outExpo')));
      cup.style.transform = `scale(${P(k, .8, 1.4, 'outBack2')}) rotate(${k * 30}deg)`;
      bar.style.width = (clamp((lt - 5.4) / 6) * 600) + 'px';
      st.textContent = lt > 9.2 ? '✓ zerno.mp4 · 15 с · 1920×1080' : lt > 7.6 ? `рендер ${Math.round(P(lt, 7.6, 9.2, 'lin') * 100)}%` : lt > 5.4 ? 'предпросмотр' : '';
      st.style.color = lt > 9.2 ? 'var(--em)' : 'var(--muted)';
      steps(lt);
    };
  });

  // 2 · Композиция = HTML
  F(2, 52, { title: 'Композиция —\nобычный HTML', size: 80, desc: 'У каждого элемента есть начало, длительность и дорожка. Видео, титры и звук описываются одинаково.', tin: 'push' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 19, title: 'index.html', lines: [
      { t: .6, s: '<div id="root" data-composition-id="promo"' },
      { t: .75, s: '     data-width="1920" data-height="1080">' },
      { t: .9, s: '  <h1 class="clip" data-start="0" data-duration="3"' },
      { t: 1.05, s: '      data-track-index="1">Зерно</h1>' },
      { t: 1.2, s: '  <video class="clip" data-start="3" data-duration="6"' },
      { t: 1.35, s: '         data-track-index="0" src="beans.mp4"></video>' },
      { t: 1.5, s: '  <audio class="clip" data-start="0" data-duration="9"' },
      { t: 1.65, s: '         data-track-index="2" data-volume="0.5" src="beat.mp3">' },
      { t: 1.8, s: '</div>' },
    ], hlT: [[2.6, 4.2, 2], [2.6, 4.2, 3], [4.2, 5.8, 4], [4.2, 5.8, 5], [5.8, 7.4, 6], [5.8, 7.4, 7]] });
    const tl = h('div', 'card abs', A, null, 'left:0;top:520px;width:960px;height:270px;padding:22px 24px');
    const TW = 780, X0 = 140;
    ['дорожка 0', 'дорожка 1', 'дорожка 2'].forEach((t, i) => h('div', 'mono abs', tl, t, `left:24px;top:${40 + i * 70}px;font-size:16px;color:var(--muted)`));
    const blk = [[1, 0, 3, 'h1 · Зерно', '#12E29A'], [0, 3, 9, 'video · beans.mp4', '#41C9BE'], [2, 0, 9, 'audio · beat.mp3', '#FFB547']].map(([tr, a, b, t, c]) => h('div', 'abs', tl, `<span style="padding:0 12px;font-size:16px;color:#04100C;font-weight:600">${t}</span>`, `left:${X0 + a / 9 * TW}px;top:${30 + tr * 70}px;width:${(b - a) / 9 * TW - 4}px;height:44px;border-radius:6px;background:${c};display:flex;align-items:center;opacity:.35`));
    const head = h('div', 'abs', tl, null, `left:${X0}px;top:18px;width:3px;height:230px;background:#fff;box-shadow:0 0 10px #fff`);
    [2.6, 4.2, 5.8].forEach(t => S.cue(t, 'pop', { v: .5 }));
    return lt => {
      code(lt);
      op(tl, P(lt, 2, 2.4)); tf(tl, 0, lerp(40, 0, P(lt, 2, 2.6, 'outExpo')));
      const act = lt >= 7.4 ? -2 : lt >= 5.8 ? 2 : lt >= 4.2 ? 1 : lt >= 2.6 ? 0 : -1;
      blk.forEach((b, i) => { b.style.opacity = act === -2 ? 1 : i === act ? 1 : .3; b.style.boxShadow = i === act ? '0 0 24px rgba(255,255,255,.35)' : ''; });
      tf(head, clamp((lt - 7.4) / 3.5) * TW, 0); op(head, P(lt, 7.3, 7.5));
    };
  });

  // 3 · Анимация на GSAP
  F(3, 64, { title: 'Анимация\nна GSAP', desc: 'Движение задаётся таймлайном GSAP. Рендер сам перематывает его по кадрам — ничего не скачет.', tin: 'iris' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 20, title: 'анимация', lines: [
      { t: .6, s: 'const tl = gsap.timeline({ paused: true });' },
      { t: .8, s: 'tl.from(".title", { y: 80, opacity: 0, duration: 0.6 })' },
      { t: 1.0, s: '  .from(".sub", { x: -60, opacity: 0 }, "-=0.2")' },
      { t: 1.2, s: '  .to(".logo", { scale: 1.2, ease: "back.out" });' },
      { t: 1.4, s: 'window.__timelines["promo"] = tl;' },
    ], hlT: [[2, 3.4, 1], [3.4, 4.8, 2], [4.8, 6.2, 3], [6.4, 9.6, 4]] });
    const stg = h('div', 'card abs', A, null, 'left:0;top:330px;width:960px;height:400px;overflow:hidden');
    const ti = h('div', 'disp abs', stg, 'Зерно', 'left:60px;top:90px;font-size:120px');
    const sb = h('div', 'abs', stg, 'кофе за 2 минуты', 'left:66px;top:240px;font-size:34px;color:var(--muted)');
    const lg = h('div', 'abs center', stg, '☕', 'left:700px;top:110px;width:170px;height:170px;border-radius:50%;background:rgba(18,226,154,.12);border:3px solid var(--em);font-size:80px');
    const scr = h('div', 'abs', A, null, 'left:0;top:760px;width:960px;height:8px;border-radius:4px;background:rgba(255,255,255,.08)');
    const knob = h('div', 'abs', scr, null, 'top:-8px;width:24px;height:24px;border-radius:50%;background:var(--em)');
    const cap = h('div', 'mono abs', A, 'рендер перематывает таймлайн: кадр 0 … кадр 45', 'left:0;top:790px;font-size:20px;color:var(--muted)');
    S.cue(2, 'whoosh', { d: .4, v: .3 }); S.cue(4.8, 'pop');
    return lt => {
      code(lt);
      op(stg, P(lt, 1.6, 2));
      // время таймлайна: сначала проигрывание, потом «перемотка» туда-обратно
      let g = clamp((lt - 2) / 4.2) * 1.4;
      if (lt > 6.4) g = .7 + .7 * Math.sin((lt - 6.4) * 1.6) * Math.cos((lt - 6.4) * .5);
      g = clamp(g, 0, 1.4);
      const a = clamp(g / .6), b = clamp((g - .4) / .5), c = clamp((g - .9) / .5);
      tf(ti, 0, lerp(80, 0, Ease.out(a))); op(ti, a);
      tf(sb, lerp(-60, 0, Ease.out(b)), 0); op(sb, b);
      lg.style.transform = `scale(${lerp(1, 1.2, Ease.outBack(c))})`;
      op(scr, P(lt, 6.2, 6.6)); op(cap, P(lt, 6.2, 6.6)); knob.style.left = (g / 1.4 * 936) + 'px';
      if (lt > 6.4) cap.textContent = `рендер перематывает таймлайн: кадр ${Math.round(g / 1.4 * 45)} из 45`;
    };
  });

  // 4 · Детерминированный рендер
  F(4, 76, { title: 'Кадр в кадр,\nбез сюрпризов', desc: 'Каждый кадр снимается отдельно в Chrome и склеивается FFmpeg. Тот же код — тот же ролик.', tin: 'up' }, (S, A) => {
    const strip = h('div', 'abs', A, null, 'left:0;top:40px;width:960px;height:220px;overflow:hidden;border-radius:10px');
    const frames = [];
    for (let i = 0; i < 14; i++) {
      const f = h('div', 'abs', strip, null, `left:${i * 250}px;top:0;width:236px;height:220px;background:#000;border:2px solid #26332f;border-radius:8px;overflow:hidden`);
      const im = h('img', null, f, null, 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.85');
      im.src = `cache/hero/f_${String(60 + i * 50).padStart(4, '0')}.jpg`;
      h('div', 'mono abs', f, `кадр ${String(i * 32).padStart(4, '0')}`, 'left:8px;bottom:6px;font-size:15px;background:rgba(0,0,0,.6);padding:2px 8px;border-radius:4px');
      frames.push(f);
    }
    const cnt = h('div', 'disp abs', A, '0000', 'left:0;top:300px;font-size:140px');
    const lab = h('div', 'mono abs', A, 'кадров из 450', 'left:330px;top:370px;font-size:26px;color:var(--muted)');
    const pb = h('div', 'abs', A, null, 'left:0;top:480px;width:960px;height:10px;border-radius:5px;background:rgba(255,255,255,.08)');
    const pf = h('div', 'abs', pb, null, 'left:0;top:0;bottom:0;border-radius:5px;background:var(--em)');
    const outs = [0, 1].map(i => h('div', 'card abs', A, `<div class="label" style="font-size:16px">рендер ${i + 1}</div><div class="disp" style="font-size:40px;margin-top:8px">promo.mp4</div><div class="mono" style="font-size:20px;color:var(--muted);margin-top:6px">md5 7c41…09e2</div>`, `left:${i * 540}px;top:560px;width:420px;padding:24px 28px`));
    const eq = h('div', 'disp abs em center', A, '=', 'left:420px;top:560px;width:120px;height:150px;font-size:110px');
    S.cue(1, 'riser', { d: 3.4, v: .5 }); S.cue(4.5, 'success', { v: .6 }); S.cue(6.4, 'pop'); S.cue(6.8, 'pop'); S.cue(7.2, 'hit', { v: .4 });
    return lt => {
      op(strip, P(lt, .5, 1));
      const sh = P(lt, .8, 4.4, 'io') * 2500;
      frames.forEach((f, i) => tf(f, -sh, 0));
      const n = Math.round(P(lt, 1, 4.4, 'io') * 450);
      cnt.textContent = String(n).padStart(4, '0'); op(cnt, P(lt, .8, 1.1)); op(lab, P(lt, .8, 1.1));
      pf.style.width = (n / 450 * 100) + '%'; op(pb, P(lt, .8, 1.1));
      outs.forEach((o, i) => { const p = P(lt, 6.4 + i * .4, 6.9 + i * .4, 'outBack'); op(o, clamp(p)); o.style.transform = `scale(${lerp(.7, 1, clamp(p))})`; });
      const ep = P(lt, 7.2, 7.6, 'outBack2'); op(eq, clamp(ep)); eq.style.transform = `scale(${lerp(.3, 1, clamp(ep))})`;
    };
  });

  // 5 · Титры и звук
  F(5, 88, { title: 'Титры\nи звук', desc: 'Титры по словам поверх видео, голос и музыка на дорожках — музыка сама тише под голос.', tin: 'wipe' }, (S, A) => {
    const pv = h('div', 'abs', A, null, 'left:0;top:0;width:960px;height:540px;border-radius:12px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)');
    const im = clip(pv, 'cache/hero', 'left:0;top:0;width:100%;height:100%');
    const capBox = h('div', 'disp abs', pv, null, 'left:40px;right:40px;bottom:46px;text-align:center;font-size:62px;line-height:1.05;text-shadow:0 4px 20px rgba(0,0,0,.8)');
    const words = 'ПОКА ТЫ СПИШЬ, КЛИЕНТ УХОДИТ К ДРУГОМУ'.split(' ').map(w => h('span', null, capBox, w, 'margin:0 .13em'));
    const tr = h('div', 'card abs', A, null, 'left:0;top:580px;width:960px;height:220px;padding:20px 24px');
    h('div', 'mono abs', tr, 'голос', 'left:24px;top:46px;font-size:18px;color:var(--muted)');
    h('div', 'mono abs', tr, 'музыка', 'left:24px;top:136px;font-size:18px;color:var(--muted)');
    const N = 90;
    const voice = Array.from({ length: N }, (_, i) => h('div', 'abs', tr, null, `left:${120 + i * 9}px;width:5px;border-radius:3px;background:#12E29A`));
    const music = Array.from({ length: N }, (_, i) => h('div', 'abs', tr, null, `left:${120 + i * 9}px;width:5px;border-radius:3px;background:#FFB547`));
    const head = h('div', 'abs', tr, null, 'left:120px;top:14px;width:3px;height:190px;background:#fff');
    const vOn = i => (i > 15 && i < 50) || (i > 60 && i < 82);
    return lt => {
      op(pv, P(lt, .4, .9)); clipAt(im, 2 + lt * .8);
      const k = clamp((lt - 1.5) / 7.5);
      words.forEach((w, i) => { const a = k * words.length * 1.1 - i; w.style.color = a > 1 ? '#fff' : a > 0 ? 'var(--em)' : 'rgba(255,255,255,.25)'; w.style.display = 'inline-block'; w.style.transform = `scale(${a > 0 && a <= 1 ? 1.12 : 1})`; });
      op(tr, P(lt, 1, 1.4));
      voice.forEach((b, i) => { const amp = vOn(i) ? 8 + 28 * Math.abs(Math.sin(i * 1.7) * Math.sin(i * .4)) : 2; b.style.height = amp + 'px'; b.style.top = (56 - amp / 2) + 'px'; });
      music.forEach((b, i) => { const amp = (vOn(i) ? 7 : 20) + 8 * Math.abs(Math.sin(i * .9)); b.style.height = amp + 'px'; b.style.top = (146 - amp / 2) + 'px'; b.style.opacity = vOn(i) ? .55 : 1; });
      tf(head, k * 810, 0);
    };
  });

  // 6 · Готовые сценарии
  F(6, 100, { title: 'Готовые\nсценарии', desc: 'Главная команда /hyperframes сама выбирает нужный сценарий из десяти.', tin: 'bars', td: .8 }, (S, A) => {
    const wf = [['/product-launch-video', 'промо продукта по ссылке или брифу'], ['/faceless-explainer', 'объяснялка без лица в кадре'], ['/pr-to-video', 'ролик из изменений в коде'], ['/embedded-captions', 'титры на готовое видео'], ['/talking-head-recut', 'перемонтаж «говорящей головы»'], ['/motion-graphics', 'моушн-графика'], ['/music-to-video', 'ролик под трек'], ['/slideshow', 'слайд-шоу из картинок'], ['/remotion-to-hyperframes', 'перенос проекта с Remotion'], ['/general-video', 'всё остальное']];
    const cards = wf.map(([a, b], i) => h('div', 'card abs', A, `<div class="mono" style="font-size:21px;color:var(--em)">${a}</div><div style="font-size:21px;color:var(--muted);margin-top:6px">${b}</div>`, `left:${(i % 2) * 486}px;top:${Math.floor(i / 2) * 156}px;width:474px;height:140px;padding:24px 26px`));
    cards.forEach((_, i) => S.cue(1 + i * .22, 'tick', { v: 1 }));
    return lt => {
      cards.forEach((c, i) => {
        const p = P(lt, 1 + i * .22, 1.5 + i * .22, 'outExpo'); op(c, p); tf(c, 0, lerp(40, 0, p));
        c.classList.toggle('hl', lt > 4 && Math.floor((lt - 4) / .55) % 10 === i);
      });
    };
  });

  // ── 112–120 в чём силён
  K.versus(112, 8, { title: 'Где HyperFrames *силён*', good: ['промо, объяснялки, титры — за минуты', 'правки словами: «заголовок крупнее»', 'тот же код — тот же ролик', 'бесплатный, открытый код (Apache 2.0)'], bad: ['монтаж часов живой съёмки — это к редактору', 'нужны Node.js 22+ и FFmpeg', 'проект молодой — вышел весной 2026'] });

  // ── 120–126 как вызвать
  K.terminal(120, 6, { cmds: [[1.2, 'npx skills add heygen-com/hyperframes', 'ставит набор скилов в Claude Code'], [2.7, '/hyperframes сделай промо на 15 секунд', 'скил сам выберет сценарий'], [4.1, 'npx hyperframes preview', 'живой предпросмотр в браузере'], [5.0, 'npx hyperframes render', 'готовый MP4']] });

  K.outro(126, 10, { cta: 'Какой скил разобрать\n*следующим?*', sub: 'Пиши в комментариях — сделаю разбор.', btn: 'Больше разборов — в Telegram', handle: 't.me/bontik911', switchT: 5.4, tag: 'скилы для claude code · разбор' });

  E.ready();
})();
