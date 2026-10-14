/* Разбор скила 4 — impeccable. 2:16, 1920×1080, 30 к/с.
   С window.SHORT (s4s.html) — короткая версия на 40 секунд из тех же демо. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init(window.SHORT ? { duration: 40, seed: 54, hud: { from: .2, to: 33.6, code: 'SKILL 04', section: '[ impeccable за 40 секунд ]' } } : {
    duration: 136, seed: 54,
    hud: { from: 4, to: 126, code: 'SKILL 04', section: '[ проблема ]', sections: [[4, '[ проблема ]'], [24, '[ скил 04 / 05 · impeccable ]'], [112, '[ в чём силён ]'], [120, '[ как вызвать ]']] },
    music: { bpm: 120, key: 64, prog: 'pulse', end: 134 },
  });

  const mix = (a, b, t) => { const pa = a.match(/\w\w/g).map(x => parseInt(x, 16)), pb = b.match(/\w\w/g).map(x => parseInt(x, 16)); return `rgb(${pa.map((v, i) => Math.round(lerp(v, pb[i], t))).join(',')})`; };

  // ── Карточка тарифа 560×420. set({f, bold, quiet, distill, w}) — f: 0 с ошибками → 1 исправлено
  function ui(parent, x, y, s = 1) {
    const outer = h('div', 'abs', parent, null, `left:${x}px;top:${y}px`);
    const c = h('div', 'abs', outer, null, `left:0;top:0;width:560px;height:420px;transform:scale(${s});transform-origin:0 0;border-radius:18px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5)`);
    const badge = h('div', 'abs mono', c, 'популярный', 'top:28px;padding:6px 12px;border-radius:999px;font-size:13px');
    const ti = h('div', 'abs', c, 'Тариф Pro', 'font-weight:700;white-space:nowrap');
    const pr = h('div', 'abs', c, '29 €<span style="font-size:.35em;opacity:.7"> / мес</span>', 'font-family:var(--f-disp);font-weight:600;white-space:nowrap');
    const li = ['до 10 проектов', 'командный доступ', 'экспорт без водяного знака'].map(t => h('div', 'abs', c, '✓ ' + t, 'white-space:nowrap'));
    const bt = h('div', 'abs center', c, 'Подключить', 'font-weight:600;border-radius:10px');
    const set = (o = {}) => {
      const f = o.f ?? 0, b = o.bold || 0, q = o.quiet || 0, d = o.distill || 0, w = o.w ?? 560;
      c.style.width = w + 'px';
      c.style.background = q ? mix('0F1A17', '161B1A', q) : mix('2B8C86', '0F1A17', f);
      const txt = mix('9DB5B2', 'E8F5F0', f);
      const pad = lerp(24, 32, f);
      Object.assign(badge.style, { left: lerp(400, w - 150, f) + 'px', background: mix('C9D6D4', '12E29A', f), color: '#04100C', opacity: (1 - d) * (1 - q * .6) * clamp((w - 380) / 80) });
      Object.assign(ti.style, { left: pad + 'px', top: lerp(30, 28, f) + 'px', fontSize: (lerp(22, 30, f) + b * 14 - q * 4) + 'px', color: txt, fontFamily: f > .5 ? 'var(--f-disp)' : 'var(--f-body)', textTransform: f > .5 ? 'uppercase' : 'none', letterSpacing: f > .5 ? '.02em' : '0' });
      Object.assign(pr.style, { left: pad + 'px', top: lerp(66, 76, f) + 'px', fontSize: (lerp(24, 64, f) + b * 26 - q * 14) + 'px', color: f > .5 ? (q ? '#B9C9C4' : '#12E29A') : txt });
      const offs = [24, 31, 19], gaps = [0, 22, 52];
      li.forEach((e, i) => Object.assign(e.style, { left: lerp(offs[i], pad, f) + 'px', top: (lerp(130, 176, f) + lerp(gaps[i], i * 40, f) + b * 18) + 'px', fontSize: lerp(15, 21, f) + 'px', color: txt, opacity: i === 0 ? 1 : 1 - d }));
      Object.assign(bt.style, { left: lerp(300, pad, f) + 'px', top: lerp(320, 330, f) + 'px', width: lerp(140, w - pad * 2, f) + 'px', height: lerp(36, 58 + b * 8, f) + 'px', fontSize: lerp(14, 20 + b * 3, f) + 'px', background: q ? 'transparent' : mix('8FB8B4', '12E29A', f), color: q ? '#B9C9C4' : '#04100C', border: q ? '2px solid #3A4A45' : 'none', boxShadow: b ? `0 0 ${30 * b}px rgba(18,226,154,.5)` : 'none' });
    };
    set({});
    return { el: outer, card: c, set, parts: { ti, pr, li, bt, badge } };
  }

  const HOW = (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:150px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:190px;font-size:90px');
    const tcs = split(tt, 'Одна команда — *24 действия*');
    const core = h('div', 'abs center mono', R, '/impeccable', 'left:810px;top:570px;width:300px;height:110px;border-radius:55px;background:var(--em);color:var(--ink);font-size:32px;font-weight:600');
    const cmds = ['craft', 'init', 'document', 'extract', 'shape', 'critique', 'audit', 'polish', 'bolder', 'quieter', 'distill', 'harden', 'onboard', 'animate', 'colorize', 'typeset', 'layout', 'delight', 'overdrive', 'clarify', 'adapt', 'optimize', 'live', 'generate'];
    const chipsC = cmds.map(c => h('div', 'chip abs', R, c, 'font-size:22px;left:0;top:0'));
    const cx = 960, cy = 625;
    S.cue(1, 'pop'); S.cue(1.4, 'swell', { d: 1.6, v: .4 });
    return lt => {
      scramble(lab, '[ как это работает ]', lt, .2, .5);
      chars(tcs, lt, .3, { stagger: .02 });
      const cp = P(lt, 1, 1.5, 'outBack'); op(core, clamp(cp)); core.style.transform = `scale(${lerp(.5, 1, clamp(cp))})`;
      chipsC.forEach((c, i) => {
        const a = i / cmds.length * Math.PI * 2 + lt * .08 - Math.PI / 2;
        const p = P(lt, 1.4 + i * .06, 2 + i * .06, 'outExpo');
        const rx = lerp(0, 700, p), ry = lerp(0, 290, p);
        const w = c.offsetWidth;
        tf(c, cx + Math.cos(a) * rx - w / 2, cy + Math.sin(a) * ry - 22); op(c, p);
        c.classList.toggle('on', lt > 5 && ['audit', 'polish', 'critique', 'distill', 'adapt'].includes(cmds[i]));
      });
    };
  };


  // 1 · init → PRODUCT.md
  const D1 = (S, A) => {
    const qa = [['Кто пользуется?', 'фрилансеры и маленькие студии'], ['Зачем приходят?', 'собрать ролик без монтажёра'], ['Каким голосом говорим?', 'на «ты», коротко, без канцелярита']];
    const chat = h('div', 'card abs', A, null, 'left:0;top:0;width:960px;padding:26px 30px;display:flex;flex-direction:column;gap:10px');
    const ms = qa.flatMap(([q, a], i) => [h('div', 'msg in', chat, q, 'font-size:22px'), h('div', 'msg out', chat, '', 'font-size:22px;min-width:60px')].map((e, k) => [e, i, k, a]));
    const md = K.code(A, { x: 0, y: 470, w: 960, fs: 20, title: 'PRODUCT.md', lines: [
      { t: 6.4, s: '# Продукт' },
      { t: 6.7, s: '## Аудитория — фрилансеры и маленькие студии' },
      { t: 7.0, s: '## Цель — ролик без монтажёра за вечер' },
      { t: 7.3, s: '## Голос — на «ты», коротко, без канцелярита' },
      { t: 7.6, s: '## Ограничения — тёмная тема, один акцент' },
    ] });
    qa.forEach(([, a], i) => { S.cue(1 + i * 1.7, 'ping', { v: .4 }); S.typeCues(1.6 + i * 1.7, a, 28, 3); });
    S.cue(8, 'success', { v: .6 });
    return lt => {
      op(chat, P(lt, .4, .8));
      ms.forEach(([e, i, k, a]) => {
        const t = 1 + i * 1.7 + k * .6;
        e.style.display = lt < t ? 'none' : '';
        const p = P(lt, t, t + .35, 'outBack'); op(e, clamp(p * 2)); e.style.transform = `scale(${lerp(.7, 1, clamp(p))})`;
        if (k === 1) type(e, a, lt, t, 28, false);
      });
      md(lt);
    };
  };

  // 2 · audit
  const D2 = (S, A) => {
    const u = ui(A, 0, 0, .95);
    const scan = h('div', 'abs', A, null, 'left:-10px;width:552px;height:4px;background:var(--em);box-shadow:0 0 24px 6px rgba(18,226,154,.5)');
    const gs = [['доступность', 62], ['скорость', 71], ['адаптив', 48]].map(([n, v], i) => {
      const g = h('div', 'abs', A, null, `left:600px;top:${i * 135}px;width:360px`);
      h('div', 'mono', g, n, 'font-size:20px;color:var(--muted)');
      const num = h('div', 'disp', g, '0', 'font-size:64px');
      const b = h('div', 'abs', g, null, 'left:130px;top:60px;width:230px;height:10px;border-radius:5px;background:rgba(255,255,255,.08)');
      const f = h('div', 'abs', b, null, 'left:0;top:0;bottom:0;border-radius:5px');
      return [num, f, v];
    });
    const iss = [['доступность', 'контраст 2,1 : 1 — нужно от 4,5 : 1', 'текст тарифа'], ['скорость', 'картинка 2,4 МБ без сжатия', 'фон шапки'], ['адаптив', 'на 360 px кнопка вылезает за край', 'карточка']];
    const list = iss.map(([a, b, c], i) => h('div', 'card abs', A, `<div class="row"><span class="mono" style="font-size:16px;color:var(--amber);width:150px">${a}</span><span style="font-size:23px">${b}</span></div><div class="mono" style="font-size:16px;color:var(--muted);margin:6px 0 0 150px">где: ${c}</div>`, `left:0;top:${440 + i * 118}px;width:960px;padding:18px 24px`));
    list.forEach((_, i) => S.cue(4 + i * .6, 'hit', { v: .4 }));
    return lt => {
      op(u.el, P(lt, .3, .7));
      const k = P(lt, 1, 3.6, 'io'); tf(scan, 0, k * 400); op(scan, PIO(lt, .9, 3.6, .2));
      gs.forEach(([n, f, v], i) => { const p = P(lt, 1.5 + i * .3, 3.6 + i * .3, 'outQuint'); n.textContent = Math.round(p * v); f.style.width = (p * v) + '%'; f.style.background = v < 60 ? 'var(--red)' : 'var(--amber)'; n.style.color = v < 60 ? 'var(--red)' : 'var(--amber)'; });
      list.forEach((l, i) => { const p = P(lt, 4 + i * .6, 4.5 + i * .6, 'outExpo'); op(l, p); tf(l, lerp(60, 0, p), 0); });
    };
  };

  // 3 · critique
  const D3 = (S, A) => {
    const u = ui(A, 40, 40, 1.2);
    const pts = [[2, [580, 120], [170, 150]], [3, [140, 120], [190, 250]], [1, [380, 420], [400, 460]]];
    const dots = pts.map(([n]) => h('div', 'abs center disp', A, '', 'width:58px;height:58px;border-radius:50%;background:var(--amber);color:var(--ink);font-size:30px;box-shadow:0 0 0 8px rgba(255,181,71,.25)'));
    const cm = [['главная кнопка теряется — взгляд уходит на бейдж', 2.4], ['цена и название одного размера — нет иерархии', 3.4]].map(([t, a], i) => [h('div', 'msg in abs', A, '💬 ' + t, `left:${i ? 40 : 300}px;top:${i ? 600 : 560}px;font-size:22px;max-width:620px;background:#2a2316;border:1px solid rgba(255,181,71,.4)`), a]);
    const fixL = h('div', 'chip on abs', A, '✓ порядок взгляда: цена → кнопка → детали', 'left:40px;top:740px;font-size:22px');
    S.cue(1.2, 'pop'); S.cue(2.4, 'ping', { v: .4 }); S.cue(3.4, 'ping', { v: .4 }); S.cue(6.4, 'success', { v: .6 });
    return lt => {
      op(u.el, P(lt, .3, .7));
      const fx = P(lt, 5.4, 6.4, 'io');
      u.set({ f: fx });
      dots.forEach((d, i) => {
        const [n, a, b] = pts[i];
        const p = P(lt, 1.2 + i * .25, 1.6 + i * .25, 'outBack2');
        op(d, clamp(p)); d.style.transform = `scale(${clamp(p)})`;
        tf(d, lerp(a[0], b[0], fx), lerp(a[1], b[1], fx), clamp(p));
        d.textContent = fx > .5 ? [1, 2, 3][i] : n;
        d.style.background = fx > .5 ? 'var(--em)' : 'var(--amber)';
      });
      cm.forEach(([c, a]) => { const p = P(lt, a, a + .4, 'outBack'); op(c, clamp(p) * (1 - P(lt, 5.2, 5.6))); c.style.transform = `scale(${lerp(.7, 1, clamp(p))})`; });
      const fp = P(lt, 6.4, 6.8, 'outBack'); op(fixL, clamp(fp)); tf(fixL, 0, lerp(20, 0, clamp(fp)));
    };
  };

  // 4 · polish
  const D4 = (S, A) => {
    const u = ui(A, 120, 60, 1.25);
    const guides = [0, 1, 2, 3, 4, 5].map(i => h('div', 'abs', A, null, `left:${120 + 40 + i * 120}px;top:30px;width:1px;height:600px;background:rgba(18,226,154,.35)`));
    const labs = [['24', '31', '19'], ['32', '32', '32']];
    const tags = [0, 1, 2].map(i => h('div', 'chip abs', A, '', `left:10px;top:${245 + i * 50}px;font-size:18px;padding:4px 12px`));
    const done = h('div', 'chip on abs', A, '✓ отступы по 8-пиксельной сетке · кнопка во всю ширину · иерархия', 'left:0;top:700px;font-size:22px');
    S.cue(2.6, 'swell', { d: 1.2, v: .4 }); S.cue(4, 'success', { v: .6 });
    return lt => {
      op(u.el, P(lt, .3, .7));
      const f = P(lt, 2.6, 4, 'outBack');
      u.set({ f: clamp(f) });
      guides.forEach((g, i) => op(g, P(lt, 1 + i * .1, 1.4 + i * .1) * (1 - P(lt, 6, 6.6) * .7)));
      tags.forEach((t, i) => { t.textContent = (lt > 3.2 ? labs[1][i] : labs[0][i]) + ' px'; t.style.color = lt > 3.2 ? 'var(--em)' : 'var(--amber)'; t.style.borderColor = lt > 3.2 ? 'var(--line-2)' : 'var(--amber)'; op(t, P(lt, 1.4, 1.8)); });
      const dp = P(lt, 4.4, 4.9, 'outBack'); op(done, clamp(dp)); tf(done, 0, lerp(20, 0, clamp(dp)));
    };
  };

  // 5 · bolder / quieter / distill
  const D5 = (S, A) => {
    const u = ui(A, 120, 60, 1.25);
    const modes = [['/impeccable bolder', 1.4], ['/impeccable quieter', 4.6], ['/impeccable distill', 7.8]];
    const lab = h('div', 'chip on abs mono', A, '', 'left:120px;top:640px;font-size:24px;padding:12px 24px');
    modes.forEach(([, t]) => S.cue(t, 'whoosh', { d: .5, v: .35 }));
    return lt => {
      op(u.el, P(lt, .3, .7));
      const b = PIO(lt, 1.6, 4.4, .7, 'io'), q = PIO(lt, 4.8, 7.6, .7, 'io'), d = P(lt, 8, 8.7, 'io');
      u.set({ f: 1, bold: b, quiet: q, distill: d });
      let cur = ''; modes.forEach(([m, t]) => { if (lt >= t) cur = m; });
      lab.textContent = cur; op(lab, lt > 1.4 ? 1 : 0);
      const k = modes.findIndex(([, t], i) => lt >= t && (!modes[i + 1] || lt < modes[i + 1][1]));
      if (k >= 0) { const p = P(lt, modes[k][1], modes[k][1] + .3, 'outBack'); lab.style.transform = `scale(${lerp(.8, 1, clamp(p))})`; }
    };
  };

  // 6 · adapt и harden
  const D6 = (S, A) => {
    const u = ui(A, 0, 0, 1);
    const cases = [['длинное имя', '<span class="nm" style="display:block;width:300px;white-space:nowrap;overflow:hidden;font-size:22px">Константин Константинопольский-Рождественский</span>'], ['пустой список', '<span style="font-size:20px;color:var(--muted)">Проектов пока нет · <span class="em">создать первый →</span></span>'], ['ошибка сети', '<span style="font-size:20px;color:var(--red)">Не удалось сохранить · <span style="text-decoration:underline">повторить</span></span>']];
    const cs = cases.map(([a, b], i) => h('div', 'card abs', A, `<div class="mono" style="font-size:16px;color:var(--muted);margin-bottom:8px">harden · ${a}</div>${b}`, `left:600px;top:${i * 150}px;width:360px;padding:20px 24px;height:130px`));
    const nm = cs[0].querySelector('.nm');
    const dl = h('div', 'abs', A, null, 'left:0;top:450px;height:3px;background:var(--em)');
    const dlab = h('div', 'mono abs', A, '', 'left:0;top:470px;font-size:22px;color:var(--em)');
    cs.forEach((_, i) => S.cue(5 + i * .7, 'pop', { v: .5 }));
    S.cue(1.2, 'swell', { d: 1.4, v: .35 });
    return lt => {
      op(u.el, P(lt, .3, .7));
      const w = lerp(560, 320, P(lt, 1.2, 3, 'io'));
      u.set({ f: 1, w });
      const px = Math.round(lerp(1440, 360, P(lt, 1.2, 3, 'io')));
      dl.style.width = w + 'px'; dlab.textContent = `adapt · экран ${px} px` + (px <= 360 ? ' · телефон' : '');
      op(dl, P(lt, 1, 1.3)); op(dlab, P(lt, 1, 1.3));
      cs.forEach((c, i) => { const p = P(lt, 5 + i * .7, 5.5 + i * .7, 'outExpo'); op(c, p); tf(c, lerp(60, 0, p), 0); });
      nm.style.textOverflow = lt > 7.6 ? 'ellipsis' : 'clip';
      nm.style.color = lt > 7.6 ? 'var(--text)' : 'var(--red)';
    };
  };


  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // ── Короткая версия: хук → название → 24 команды → 3 главные возможности → команда
  function SHORT_TIMELINE() {
    K.hook(0, 5.6, [
      { t: .15, d: 2.6, text: 'Интерфейс готов,\nно что-то *не так*', size: 104, w: 950, y: 340, kicker: '[ impeccable за 40 секунд ]' },
      { t: 2.9, d: 3.6, text: 'Что именно —\n*не объяснить*', size: 116, w: 950, y: 340 },
    ], { drift: .07, extra: (S, R) => {
      const u = ui(R, 1180, 280, 1.08);
      const mk = (x, y, t) => h('div', 'abs', R, `<span style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;background:var(--red);box-shadow:0 0 0 6px rgba(255,90,78,.3)"></span><span class="chip" style="position:absolute;left:20px;top:-18px;background:var(--red);border-color:var(--red);color:#fff;font-size:18px;white-space:nowrap">${t}</span>`, `left:${x}px;top:${y}px`);
      const ms = [mk(1220, 455, 'отступы 24 / 31 / 19'), mk(1480, 400, 'серый на цветном'), mk(1530, 650, 'кнопка теряется')];
      ms.forEach((_, i) => S.cue(.9 + i * .4, 'hit', { v: .4 }));
      return lt => {
        const p = P(lt, .1, .6, 'outExpo'), out = 1;   // уходит вместе с переходом, без пустого кадра
        op(u.el, p * out); tf(u.el, lerp(80, 0, p), 0);
        ms.forEach((m, i) => { const q = P(lt, .9 + i * .4, 1.2 + i * .4, 'outBack'); op(m, clamp(q) * out); m.style.transform = `scale(${lerp(.5, 1, clamp(q))})`; });
      };
    } });
    K.title(5.6, 4, { num: '04', label: '[ скил для claude code ]', name: 'impeccable', size: 200, barY: 640, tagline: 'Дизайн-ревьюер: находит проблемы в интерфейсе и сам их исправляет.', tin: 'zoom', td: .7 });
    K.fastScene(9.6, 6, { tin: 'slide', td: .7, drift: .03 }, 1.5, HOW);
    K.feature(15.6, 6, { n: 1, of: 3, title: 'audit —\nтехническая\nпроверка', desc: 'Доступность, скорость, адаптив — с местом и способом исправить.', tin: 'blur', speed: 1.5 }, D2);
    K.feature(21.6, 6, { n: 2, of: 3, title: 'polish —\nфинальный\nпроход', desc: 'Сетка, отступы, иерархия — доводит до запуска.', tin: 'slide', speed: 1.5 }, D4);
    K.feature(27.6, 6, { n: 3, of: 3, title: 'bolder · quieter\n· distill', size: 80, desc: 'Смелее, тише или проще — одной командой.', tin: 'blur', speed: 1.7 }, D5);
    K.outroShort(33.6, 6.4, { cmd: '/impeccable audit', install: 'npx impeccable install', tin: 'zoom' });
  }

  if (!window.SHORT) {
    K.intro(0, 4, 'скилы для claude code · разбор');

    // ── 4–16 хук
    K.hook(4, 12, [
      { t: .25, d: 3.6, text: 'Интерфейс готов.\nНо что-то *не так*', size: 116, w: 950, y: 330, kicker: '[ проблема ]' },
      { t: 4, d: 3.8, text: 'Отступы скачут,\nтекст *не читается*', size: 108, w: 950, y: 330 },
      { t: 8, d: 4.2, text: 'А что именно —\n*не объяснить*', size: 116, w: 950, y: 330 },
    ], { tin: 'zoom', td: .7, extra: (S, R) => {
      const u = ui(R, 1180, 280, 1.08);
      const mk = (x, y, t) => { const m = h('div', 'abs', R, `<span style="position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;background:var(--red);box-shadow:0 0 0 6px rgba(255,90,78,.3)"></span><span class="chip" style="position:absolute;left:20px;top:-18px;background:var(--red);border-color:var(--red);color:#fff;font-size:18px;white-space:nowrap">${t}</span>`, `left:${x}px;top:${y}px`); return m; };
      const ms = [mk(1220, 455, 'отступы 24 / 31 / 19'), mk(1480, 400, 'серый на цветном'), mk(1530, 650, 'кнопка теряется')];
      ms.forEach((_, i) => S.cue(4.3 + i * .5, 'hit', { v: .4 }));
      return lt => {
        const p = P(lt, .5, 1.1, 'outExpo'), out = 1 - P(lt, 11.3, 11.9);
        op(u.el, p * out); tf(u.el, lerp(80, 0, p), 0);
        ms.forEach((m, i) => { const q = P(lt, 4.3 + i * .5, 4.7 + i * .5, 'outBack'); op(m, clamp(q) * out); m.style.transform = `scale(${lerp(.5, 1, clamp(q))})`; });
      };
    } });

    // ── 16–24 проблема: лупа с замерами
    E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
      const u = ui(R, 300, 200, 1.5);
      const meas = [[330, 420, '24 px'], [330, 500, '31 px'], [330, 580, '19 px'], [860, 470, 'контраст 2,1 : 1'], [860, 760, 'кнопка 36 px']].map(([x, y, t]) => h('div', 'chip abs', R, t, `left:${x + 600}px;top:${y}px;font-size:24px;border-color:var(--amber);color:var(--amber)`));
      const lines = meas.map((_, i) => h('div', 'abs', R, null, `left:${[400, 410, 390, 900, 1000][i]}px;top:${[442, 522, 602, 492, 782][i]}px;height:2px;background:var(--amber);width:0`));
      const big = h('div', 'disp abs', R, null, 'left:0;top:380px;width:1920px;text-align:center;font-size:130px;line-height:1.02');
      const bcs = split(big, 'Мелочи, которые\n*видит клиент*');
      meas.forEach((_, i) => S.cue(.6 + i * .55, 'tick', { v: 1 }));
      S.cue(4.3, 'impact', { v: .8 });
      return lt => {
        const dim = P(lt, 4, 4.4);
        op(u.el, P(lt, 0, .3) * (1 - .88 * dim));
        meas.forEach((m, i) => { const p = P(lt, .6 + i * .55, 1 + i * .55, 'outBack'); op(m, clamp(p) * (1 - dim)); m.style.transform = `scale(${lerp(.6, 1, clamp(p))})`; lines[i].style.width = (P(lt, .5 + i * .55, .9 + i * .55, 'outExpo') * ([520, 510, 530, 360, 290][i])) + 'px'; op(lines[i], 1 - dim); });
        chars(bcs, lt, 4.3, { stagger: .02, dur: .6 });
      };
    });

    K.title(24, 6, { num: '04', label: '[ скил 04 / 05 ]', name: 'impeccable', size: 200, barY: 640,
      tagline: 'Дизайн-ревьюер: находит проблемы в готовом интерфейсе и исправляет их.', tin: 'bars', td: .9 });

    // ── 30–40 одна команда — 24 действия
    E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, HOW);
    F(1, 40, { title: 'init —\nконтекст продукта', desc: 'Один раз спрашивает, для кого продукт и каким голосом он говорит, и записывает это в PRODUCT.md.', size: 84, tin: 'diag' }, D1);
    F(2, 52, { title: 'audit —\nтехническая\nпроверка', desc: 'Доступность, скорость, адаптив. Каждая проблема — с местом и тем, как исправить.', tin: 'push' }, D2);
    F(3, 64, { title: 'critique —\nиерархия\nи ясность', desc: 'Смотрит как человек: куда падает взгляд, что спорит за внимание, понятно ли, что делать дальше.', tin: 'iris' }, D3);
    F(4, 76, { title: 'polish —\nфинальный\nпроход', desc: 'Выравнивает всё по сетке, приводит отступы к одной системе, доводит детали перед запуском.', tin: 'up' }, D4);
    F(5, 88, { title: 'bolder · quieter\n· distill', desc: 'Скучно — сделает смелее. Кричит — приглушит. Перегружено — оставит только суть.', size: 80, tin: 'wipe' }, D5);
    F(6, 100, { title: 'adapt\nи harden', desc: 'Подгоняет под телефон и планшет, а потом проверяет на крайние случаи: длинные имена, пустые списки, ошибки.', tin: 'bars', td: .8 }, D6);
    K.versus(112, 8, { title: 'Где impeccable *силён*', good: ['общий словарь с ИИ: polish, distill, bolder', 'ловит то, что не видно на глаз', 'не только ругает — исправляет', 'бан на «ИИ-приёмы»: Inter, серый на цветном'], bad: ['нужен готовый интерфейс или код', 'без init советы получаются общими', 'последнее слово — всё равно за тобой'] });

    K.terminal(120, 6, { cmds: [[1.2, 'npx impeccable install', 'установщик сам найдёт Claude Code'], [2.6, '/impeccable init', 'контекст продукта → PRODUCT.md'], [3.6, '/impeccable audit шапка сайта', 'доступность, скорость, адаптив'], [5, '/impeccable pin audit', 'появится короткая команда /audit']] });

    K.outro(126, 10, { cta: 'Какой скил разобрать\n*следующим?*', sub: 'Пиши в комментариях — сделаю разбор.', btn: 'Больше разборов — в Telegram', handle: 't.me/bontik911', switchT: 5.4, tag: 'скилы для claude code · разбор' });

  } else {
    SHORT_TIMELINE();
  }

  E.ready();
})();
