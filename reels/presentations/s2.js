/* Разбор скила 2 — Remotion. 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init({
    duration: 136, seed: 52,
    hud: { from: 4, to: 126, code: 'SKILL 02', section: '[ проблема ]', sections: [[4, '[ проблема ]'], [24, '[ скил 02 / 05 · remotion ]'], [112, '[ в чём силён ]'], [120, '[ как вызвать ]']] },
    music: { bpm: 120, key: 60, prog: 'drive', end: 134 },
  });
  E.bg({ grid: .6 });

  const NAMES = ['Анна', 'Олег', 'Ирина', 'Максим', 'Катя', 'Денис', 'Мария', 'Артём', 'Лена', 'Игорь', 'Соня', 'Паша'];
  // мини-карточка «ролика-приглашения»
  const invite = (parent, name, css, k = 0) => h('div', 'abs', parent, `<div class="mono" style="font-size:13px;color:var(--muted)">приглашение · 15 с</div><div class="disp" style="font-size:34px;margin-top:6px">Привет, <span class="em">${name}</span>!</div><div style="font-size:15px;color:var(--muted);margin-top:4px">ждём на открытии 18 октября</div>`, `width:250px;height:140px;padding:18px 20px;border-radius:12px;background:linear-gradient(135deg,#0D2A23,#071A15);border:1px solid var(--line-2);${css}`);

  K.intro(0, 4, 'скилы для claude code · разбор');

  // ── 4–16 хук
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Нужно 50 роликов,\nразница — *только в тексте*', size: 96, w: 940, y: 330, kicker: '[ проблема ]' },
    { t: 4, d: 3.8, text: 'Монтировать\nкаждый *руками?*', size: 112, w: 940, y: 330 },
    { t: 8, d: 4.2, text: 'Или один шаблон —\nи *сто версий*', size: 104, w: 940, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const cards = NAMES.map((n, i) => invite(R, n, `left:${1100 + (i % 3) * 262}px;top:${220 + Math.floor(i / 3) * 160}px`));
    cards.forEach((_, i) => { if (i < 2) S.cue(.6 + i * .5, 'pop', { v: .4 }); });
    S.cue(8.2, 'swell', { d: 1, v: .5 });
    return lt => {
      cards.forEach((c, i) => {
        const t = i < 2 ? .6 + i * .5 : i < 4 ? 4.4 + (i - 2) * 1.4 : 8.2 + (i - 4) * .08;
        const p = P(lt, t, t + .4, 'outBack'); op(c, clamp(p) * (1 - P(lt, 11.3, 11.9))); c.style.transform = `scale(${lerp(.6, 1, clamp(p))})`;
      });
    };
  } });

  // ── 16–24 проблема: копировать-вставить-экспорт
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const ed = h('div', 'card abs', R, null, 'left:160px;top:220px;width:900px;height:420px;padding:34px');
    h('div', 'label', ed, 'видеоредактор', 'font-size:18px;margin-bottom:20px');
    const fld = h('div', 'disp', ed, '', 'font-size:72px;height:90px');
    const exp = h('div', 'abs', ed, null, 'left:34px;right:34px;bottom:40px;height:14px;border-radius:7px;background:rgba(255,255,255,.07)');
    const ef = h('div', 'abs', exp, null, 'left:0;top:0;bottom:0;border-radius:7px;background:var(--amber)');
    const el = h('div', 'mono abs', ed, '', 'left:34px;bottom:70px;font-size:22px;color:var(--muted)');
    const cnt = h('div', 'disp abs', R, '', 'left:1150px;top:250px;font-size:200px;color:var(--amber)');
    const cl = h('div', 'mono abs', R, 'из 50', 'left:1160px;top:470px;font-size:34px;color:var(--muted)');
    const big = h('div', 'disp abs', R, null, 'left:0;top:380px;width:1920px;text-align:center;font-size:130px;line-height:1.02');
    const bcs = split(big, '50 роликов вручную —\n*неделя* скучной работы');
    for (let i = 0; i < 7; i++) S.cue(.3 + i * .55, 'click', { v: .6 });
    S.cue(4.4, 'impact', { v: .8 });
    return lt => {
      const dim = P(lt, 4.1, 4.5);
      op(ed, P(lt, 0, .3) * (1 - .9 * dim)); op(cnt, 1 - dim); op(cl, 1 - dim);
      const k = Math.floor(clamp((lt - .3) / .55, 0, 6.99));
      const f = ((lt - .3) % .55) / .55;
      fld.innerHTML = `Привет, <span style="color:var(--amber)">${NAMES[k].slice(0, Math.ceil(clamp(f * 2) * NAMES[k].length))}</span>!`;
      ef.style.width = (clamp((f - .5) * 2) * 100) + '%';
      el.textContent = f > .5 ? `экспорт priglashenie_${k + 1}.mp4…` : 'правлю текст…';
      cnt.textContent = String(k + 1);
      chars(bcs, lt, 4.4, { stagger: .02, dur: .6 });
    };
  });

  K.title(24, 6, { num: '02', label: '[ скил 02 / 05 ]', name: 'Remotion', size: 200, barY: 640,
    tagline: 'Видео как React-код. Один шаблон — целая серия роликов с разными данными.', tin: 'bars', td: .9 });

  // ── 30–40 как это работает: кадр — функция от времени
  E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:170px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:210px;font-size:96px');
    const tcs = split(tt, 'Кадр — это *функция от времени*');
    const code = K.code(R, { x: 160, y: 380, w: 900, fs: 22, title: 'Invite.tsx', lines: [
      { t: 1, s: 'export const Invite = ({ name }) => {' },
      { t: 1.2, s: '  const frame = useCurrentFrame();' },
      { t: 1.4, s: '  const opacity = interpolate(frame, [0, 30], [0, 1]);' },
      { t: 1.6, s: '  return <h1 style={{ opacity }}>Привет, {name}!</h1>;' },
      { t: 1.8, s: '};' },
    ], hlT: [[3, 9.5, 1], [3, 9.5, 2]] });
    const pv = h('div', 'card abs center', R, null, 'left:1120px;top:380px;width:640px;height:360px;flex-direction:column');
    const hh = h('div', 'disp', pv, 'Привет, <span class="em">Анна</span>!', 'font-size:72px');
    const sl = h('div', 'abs', R, null, 'left:1120px;top:790px;width:640px;height:8px;border-radius:4px;background:rgba(255,255,255,.08)');
    const kn = h('div', 'abs', sl, null, 'top:-8px;width:24px;height:24px;border-radius:50%;background:var(--em)');
    const fr = h('div', 'mono abs', R, '', 'left:1120px;top:820px;font-size:24px;color:var(--muted)');
    return lt => {
      scramble(lab, '[ как это работает ]', lt, .2, .5);
      chars(tcs, lt, .3, { stagger: .02 });
      code(lt);
      op(pv, P(lt, 2.2, 2.6)); op(sl, P(lt, 2.6, 3)); op(fr, P(lt, 2.6, 3));
      let f = clamp((lt - 3) / 3) * 45;
      if (lt > 6.2) f = 22 + 22 * Math.sin((lt - 6.2) * 1.8);
      f = clamp(f, 0, 45);
      op(hh, clamp(f / 30));
      kn.style.left = (f / 45 * 616) + 'px';
      fr.textContent = `frame = ${Math.round(f)}  →  opacity = ${clamp(f / 30).toFixed(2)}`;
    };
  });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // график: точка бежит по кривой, рядом элемент двигается по значению
  const graph = (A, fn, o) => {
    const g = h('div', 'card abs', A, null, `left:0;top:${o.y}px;width:520px;height:420px`);
    const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 60; pts.push([40 + x * 440, 360 - fn(x) * 260]); }
    const sv = E.svg(g, 520, 420, `<line x1="40" y1="360" x2="490" y2="360" stroke="rgba(65,201,190,.3)"/><line x1="40" y1="40" x2="40" y2="360" stroke="rgba(65,201,190,.3)"/><line x1="40" y1="100" x2="490" y2="100" stroke="rgba(65,201,190,.15)" stroke-dasharray="6 6"/><path class="c" d="M${pts.map(p => p.join(',')).join(' L')}" fill="none" stroke="#12E29A" stroke-width="5"/>`, 'left:0;top:0');
    h('div', 'mono abs', g, 'кадр →', 'left:420px;top:376px;font-size:16px;color:var(--muted)');
    h('div', 'mono abs', g, o.yl || 'значение', 'left:52px;top:18px;font-size:16px;color:var(--muted)');
    const dot = h('div', 'abs', g, null, 'width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 0 18px 6px rgba(18,226,154,.7)');
    const path = sv.querySelector('.c');
    return (lt, k) => { drawPath(path, P(lt, o.t0, o.t0 + 1.2, 'io')); const x = clamp(k); tf(dot, 40 + x * 440 - 11, 360 - fn(x) * 260 - 11); op(dot, lt > o.t0 + 1 ? 1 : 0); };
  };

  // 1 · interpolate
  F(1, 40, { title: 'interpolate —\nплавные переходы', desc: 'Превращает номер кадра в любое значение: прозрачность, положение, размер, цвет.', size: 84, tin: 'diag' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 21, lines: [
      { t: .6, s: 'const x = interpolate(frame, [0, 30], [0, 380], {' },
      { t: .8, s: '  extrapolateRight: "clamp",' },
      { t: 1, s: '});' },
    ] });
    const gr = graph(A, x => Ease.io(Math.min(1, x * 1.3)), { y: 240, t0: 1.4, yl: 'x, px' });
    const lane = h('div', 'card abs', A, null, 'left:560px;top:240px;width:400px;height:420px');
    const ball = h('div', 'abs', lane, null, 'left:30px;top:180px;width:60px;height:60px;border-radius:14px;background:var(--em)');
    const lab = h('div', 'mono abs', A, '', 'left:560px;top:690px;font-size:22px;color:var(--muted)');
    return lt => {
      code(lt); op(lane, P(lt, 1.4, 1.8));
      const k = ((lt - 2.6) % 3 + 3) % 3 / 2.2;
      gr(lt, lt > 2.6 ? k : 0);
      const v = Ease.io(Math.min(1, clamp(k) * 1.3));
      tf(ball, lt > 2.6 ? v * 280 : 0, 0);
      lab.textContent = lt > 2.6 ? `кадр ${Math.round(clamp(k) * 30)} → x = ${Math.round(v * 380)} px` : '';
    };
  });

  // 2 · spring
  F(2, 52, { title: 'spring —\nживая пружина', desc: 'Физика пружины вместо ручных кривых: появление с лёгким перелётом, как в живом интерфейсе.', tin: 'push' }, (S, A) => {
    const sp = x => { const t = x * 4; return 1 - Math.exp(-4 * t) * Math.cos(7 * t); };
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 21, lines: [
      { t: .6, s: 'const scale = spring({' },
      { t: .8, s: '  frame, fps,' },
      { t: 1, s: '  config: { damping: 12 },' },
      { t: 1.2, s: '});' },
    ] });
    const gr = graph(A, x => sp(x) / 1.25, { y: 280, t0: 1.6, yl: 'scale' });
    const box = h('div', 'card abs center', A, null, 'left:560px;top:280px;width:400px;height:420px');
    const it = h('div', 'disp center', box, '♥', 'width:150px;height:150px;border-radius:50%;background:var(--em);color:var(--ink);font-size:80px');
    [3, 6].forEach(t => S.cue(t, 'pop', { v: .6 }));
    return lt => {
      code(lt); op(box, P(lt, 1.6, 2));
      const k = ((lt - 3) % 3 + 3) % 3 / 2.4;
      gr(lt, lt > 3 ? k : 0);
      it.style.transform = `scale(${lt > 3 ? sp(clamp(k)) : 0})`;
    };
  });

  // 3 · Sequence
  F(3, 64, { title: 'Sequence —\nсцены по времени', desc: 'Каждая сцена живёт в своём отрезке. Сдвинуть, растянуть, переставить — одна цифра.', size: 84, tin: 'iris' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 20, lines: [
      { t: .5, s: '<Sequence from={0} durationInFrames={60}>' },
      { t: .65, s: '  <Intro name={name} />' },
      { t: .8, s: '</Sequence>' },
      { t: .95, s: '<Sequence from={60} durationInFrames={90}>' },
      { t: 1.1, s: '  <Details city="Варшава" />' },
      { t: 1.25, s: '</Sequence>' },
      { t: 1.4, s: '<Sequence from={150}><Outro /></Sequence>' },
    ], hlT: [[2.4, 4.4, 0], [2.4, 4.4, 1], [4.4, 7.4, 3], [4.4, 7.4, 4], [7.4, 9.6, 6]] });
    const tl = h('div', 'card abs', A, null, 'left:0;top:400px;width:960px;height:140px;padding:20px');
    const TW = 920;
    const blocks = [[0, 60, 'Intro', '#12E29A'], [60, 150, 'Details', '#41C9BE'], [150, 210, 'Outro', '#FFB547']].map(([a, b, t, c]) => h('div', 'abs', tl, `<span style="padding:0 14px;font-size:20px;color:#04100C;font-weight:600">${t}</span>`, `left:${20 + a / 210 * TW}px;top:40px;width:${(b - a) / 210 * TW - 4}px;height:60px;border-radius:8px;background:${c};display:flex;align-items:center`));
    const head = h('div', 'abs', tl, null, 'left:20px;top:20px;width:3px;height:100px;background:#fff;box-shadow:0 0 10px #fff');
    const pv = h('div', 'card abs center', A, null, 'left:0;top:570px;width:960px;height:240px;flex-direction:column');
    const sc = ['Привет, <span class="em">Анна</span>!', 'Открытие · Варшава · 18 октября', 'Ждём тебя ✦'];
    const pt = h('div', 'disp', pv, '', 'font-size:60px;text-align:center');
    return lt => {
      code(lt); op(tl, P(lt, 1.8, 2.2)); op(pv, P(lt, 2, 2.4));
      const k = clamp((lt - 2.4) / 7.2);
      tf(head, k * TW, 0);
      const f = k * 210, i = f < 60 ? 0 : f < 150 ? 1 : 2;
      // момент смены сцены считаем из времени, а не из состояния — кадры рендерятся вразнобой
      const ts = [2.4, 2.4 + 60 / 210 * 7.2, 2.4 + 150 / 210 * 7.2][i];
      if (pt._i !== i) { pt.innerHTML = sc[i]; pt._i = i; }
      const pp = P(lt, ts, ts + .4, 'outExpo'); op(pt, pp); tf(pt, 0, lerp(30, 0, pp));
      blocks.forEach((b, j) => b.style.boxShadow = j === i ? '0 0 26px rgba(255,255,255,.4)' : '');
    };
  });

  // 4 · Шаблон + данные = серия
  F(4, 76, { title: 'Шаблон + данные\n= серия', desc: 'Меняешь только данные — имена, города, цены. Remotion собирает отдельный ролик под каждую строку.', size: 84, tin: 'up' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 400, fs: 19, title: 'guests.json', lines: NAMES.slice(0, 6).map((n, i) => ({ t: .5 + i * .15, s: `{ "name": "${n}" },` })) });
    const cards = NAMES.slice(0, 6).map((n, i) => invite(A, n, `left:${440 + (i % 2) * 270}px;top:${Math.floor(i / 2) * 160}px`));
    const dots = NAMES.slice(0, 6).map(() => h('div', 'abs', A, null, 'width:14px;height:14px;border-radius:50%;background:var(--em);box-shadow:0 0 16px 5px rgba(18,226,154,.6)'));
    const tot = h('div', 'chip on abs', A, '1 шаблон → 6 роликов', 'left:440px;top:520px;font-size:26px;padding:14px 26px');
    cards.forEach((_, i) => S.cue(2.6 + i * .45, 'pop', { v: .5 })); S.cue(5.6, 'success', { v: .6 });
    return lt => {
      code(lt);
      cards.forEach((c, i) => {
        const t = 2.6 + i * .45, p = P(lt, t, t + .4, 'outBack'); op(c, clamp(p)); c.style.transform = `scale(${lerp(.5, 1, clamp(p))})`;
        const k = P(lt, t - .5, t, 'io'); show(dots[i], k > 0 && k < 1);
        tf(dots[i], lerp(380, 440 + (i % 2) * 270 + 125, k) - 7, lerp(80 + i * 31, Math.floor(i / 2) * 160 + 70, k) - 7);
      });
      const tp = P(lt, 5.6, 6, 'outBack'); op(tot, clamp(tp)); tf(tot, 0, lerp(30, 0, clamp(tp)));
    };
  });

  // 5 · Remotion Studio
  F(5, 88, { title: 'Remotion\nStudio', desc: 'Студия в браузере: список роликов, предпросмотр, таймлайн и поля с данными, которые можно менять на лету.', tin: 'wipe' }, (S, A) => {
    const st = h('div', 'abs', A, null, 'left:0;top:40px;width:960px;height:700px;border-radius:14px;overflow:hidden;background:#0b1512;box-shadow:0 30px 90px rgba(0,0,0,.6),0 0 0 1px rgba(65,201,190,.2)');
    const side = h('div', 'abs', st, null, 'left:0;top:0;bottom:0;width:200px;background:#0f1d19;padding:20px;font-family:var(--f-mono);font-size:17px;line-height:2.1;color:var(--muted)');
    side.innerHTML = '<div style="color:var(--text)">композиции</div><div style="color:var(--em)">▸ Invite</div><div>▸ Promo</div><div>▸ Stories</div>';
    const pv = h('div', 'abs center', st, null, 'left:220px;top:20px;width:500px;height:300px;background:linear-gradient(135deg,#0D2A23,#071A15);border-radius:8px;flex-direction:column');
    const ph = h('div', 'disp', pv, '', 'font-size:52px');
    h('div', null, pv, 'ждём на открытии 18 октября', 'font-size:20px;color:var(--muted);margin-top:8px');
    const props = h('div', 'abs', st, null, 'left:740px;top:20px;width:200px;font-size:17px');
    h('div', 'mono', props, 'props', 'color:var(--muted);margin-bottom:10px');
    h('div', 'mono', props, 'name', 'color:var(--muted);font-size:15px');
    const nf = h('div', null, props, '', 'border:1px solid var(--line-2);padding:10px;font-size:20px;margin:6px 0 14px;height:46px');
    h('div', 'mono', props, 'date', 'color:var(--muted);font-size:15px');
    h('div', null, props, '18.10', 'border:1px solid var(--line);padding:10px;font-size:20px;margin-top:6px');
    const tl = h('div', 'abs', st, null, 'left:220px;right:20px;top:350px;bottom:20px;background:#0f1d19;border-radius:8px');
    [0, 1, 2].forEach(i => h('div', 'abs', tl, null, `left:${20 + i * 220}px;top:${30 + i * 70}px;width:${200 + i * 40}px;height:46px;border-radius:6px;background:${['#12E29A', '#41C9BE', '#FFB547'][i]};opacity:.8`));
    const head = h('div', 'abs', tl, null, 'left:20px;top:10px;width:3px;height:300px;background:#fff');
    const cur = cursor(A, [[2.6, 600, 600], [3.4, 840, 160, 1], [6.2, 700, 500]], S);
    S.typeCues(4, 'Мария', 8, 1);
    return lt => {
      const p = P(lt, .5, 1.1, 'outExpo'); op(st, p); tf(st, 0, lerp(50, 0, p));
      const nm = lt < 3.6 ? 'Анна' : lt < 4 ? '' : 'Мария'.slice(0, Math.floor((lt - 4) * 8));
      nf.innerHTML = nm + (lt > 3.4 && lt < 5.2 ? '<span style="color:var(--em)">▍</span>' : '');
      ph.innerHTML = `Привет, <span class="em">${nm || '…'}</span>!`;
      nf.style.borderColor = lt > 3.4 && lt < 5.2 ? 'var(--em)' : 'var(--line-2)';
      tf(head, ((lt * .25) % 1) * 620, 0);
      cur(lt);
    };
  });

  // 6 · Рендер где удобно
  F(6, 100, { title: 'Рендер\nгде удобно', desc: 'Локально одной командой — или в облаке на AWS Lambda, где ролик режется на куски и считается параллельно.', tin: 'bars', td: .8 }, (S, A) => {
    const loc = h('div', 'card abs', A, null, 'left:0;top:20px;width:960px;padding:28px 32px');
    h('div', 'label', loc, 'локально · npx remotion render', 'font-size:16px;margin-bottom:16px');
    const lb = h('div', null, loc, null, 'height:16px;border-radius:8px;background:rgba(255,255,255,.07);position:relative;overflow:hidden');
    const lf = h('div', 'abs', lb, null, 'left:0;top:0;bottom:0;background:var(--em)');
    const lt_ = h('div', 'mono', loc, '', 'font-size:20px;color:var(--muted);margin-top:12px');
    const cl = h('div', 'card abs', A, null, 'left:0;top:260px;width:960px;padding:28px 32px');
    h('div', 'label', cl, 'облако · куски считаются параллельно', 'font-size:16px;margin-bottom:16px');
    const bars = Array.from({ length: 10 }, (_, i) => { const r = h('div', 'row', cl, `<span class="mono" style="width:90px;font-size:16px;color:var(--muted)">кусок ${i + 1}</span>`, 'margin:8px 0'); const b = h('div', null, r, null, 'flex:1;height:14px;border-radius:7px;background:rgba(255,255,255,.07);position:relative;overflow:hidden'); return h('div', 'abs', b, null, 'left:0;top:0;bottom:0;background:#41C9BE'); });
    const done = h('div', 'chip on abs', A, '✓ invite_maria.mp4', 'left:0;top:760px;font-size:24px;padding:14px 26px');
    S.cue(1, 'riser', { d: 2.4, v: .4 }); S.cue(4.2, 'swell', { d: 1, v: .4 }); S.cue(7, 'success', { v: .6 });
    return lt => {
      op(loc, P(lt, .4, .8));
      const lp = P(lt, 1, 9, 'lin'); lf.style.width = (lp * 100) + '%'; lt_.textContent = `кадр ${Math.round(lp * 450)} из 450`;
      op(cl, P(lt, 3.8, 4.2)); tf(cl, 0, lerp(40, 0, P(lt, 3.8, 4.4, 'outExpo')));
      bars.forEach((b, i) => b.style.width = (P(lt, 4.3 + rnd(i) * .3, 6.6 + rnd(i + 9) * .5, 'io') * 100) + '%');
      const dp = P(lt, 7, 7.4, 'outBack'); op(done, clamp(dp)); tf(done, 0, lerp(30, 0, clamp(dp)));
    };
  });

  K.versus(112, 8, { title: 'Где Remotion *силён*', good: ['серии роликов из одного шаблона', 'всё — код: правки, git, переиспользование', 'вся экосистема React и npm', 'параллельный рендер в облаке'], bad: ['нужно понимать основы React', 'компаниям от 4 человек — платная лицензия', 'для разового ролика HTML-подход проще'] });

  K.terminal(120, 6, { cmds: [[1.2, 'npx skills add remotion-dev/skills', 'официальные скилы Remotion'], [2.6, '/remotion-create приглашение на 15 секунд', 'проект и первая композиция'], [4.1, 'npx remotion studio', 'студия в браузере'], [5.0, '/remotion-render', 'рендер в MP4']] });

  K.outro(126, 10, { cta: 'Какой скил разобрать\n*следующим?*', sub: 'Пиши в комментариях — сделаю разбор.', btn: 'Больше разборов — в Telegram', handle: 't.me/bontik911', switchT: 5.4, tag: 'скилы для claude code · разбор' });

  E.ready();
})();
