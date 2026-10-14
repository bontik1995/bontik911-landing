/* Разбор скила 5 — скилы Эмиля Ковальски. 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init({
    duration: 136, seed: 55,
    hud: { from: 4, to: 126, code: 'SKILL 05', section: '[ проблема ]', sections: [[4, '[ проблема ]'], [24, '[ скил 05 / 05 · emil kowalski ]'], [112, '[ в чём силён ]'], [120, '[ как вызвать ]']] },
    music: { bpm: 120, key: 59, prog: 'epic', end: 134 },
  });

  // зацикленная анимация: доля [0..1] внутри цикла длиной period с паузой
  const loop = (lt, t0, period, dur) => { if (lt < t0) return 0; const k = (lt - t0) % period; return clamp(k / dur); };

  // всплывающее окно-модалка
  const modal = (parent, x, y, s = 1) => h('div', 'abs', parent, `<div class="disp" style="font-size:30px">Удалить проект?</div><div style="font-size:19px;color:var(--muted);margin:10px 0 22px">Это действие нельзя отменить.</div><div class="row" style="gap:10px"><span class="chip" style="font-size:17px">Отмена</span><span class="chip on" style="font-size:17px;background:var(--red);border-color:var(--red);color:#fff">Удалить</span></div>`, `left:${x}px;top:${y}px;width:${400 * s}px;padding:30px;border-radius:16px;background:#13201C;border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,0,0,.6)`);

  K.intro(0, 4, 'скилы для claude code · разбор');

  // ── 4–16 хук
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Анимация вроде есть.\nНо ощущается *дёшево*', size: 100, w: 950, y: 330, kicker: '[ проблема ]' },
    { t: 4, d: 3.8, text: 'Медленно.\nНе та *кривая*', size: 124, w: 950, y: 330 },
    { t: 8, d: 4.2, text: 'Вся разница —\nв *деталях*', size: 108, w: 950, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const m = modal(R, 1240, 360);
    const tag = h('div', 'chip abs', R, '', 'left:1240px;top:640px;font-size:20px');
    return lt => {
      const good = lt > 8;
      // плохо: из нуля, ease-in, 0,6 с; хорошо: от 0.95, ease-out, 0,2 с
      const k = good ? loop(lt, 8, 1.6, .22) : loop(lt, .6, 1.8, .6);
      const e = good ? Ease.outQuint(k) : Ease.in(k);
      m.style.transform = `scale(${good ? lerp(.95, 1, e) : e})`; m.style.transformOrigin = 'center';
      op(m, (good ? e : 1) * (1 - P(lt, 11.3, 11.9)) * P(lt, .4, .6));
      tag.innerHTML = good ? '✓ ease-out · 200 мс · от 0.95' : '✕ ease-in · 600 мс · из нуля';
      tag.style.color = good ? 'var(--em)' : 'var(--red)'; tag.style.borderColor = good ? 'var(--line-2)' : 'var(--red)';
      op(tag, P(lt, .8, 1.2) * (1 - P(lt, 11.3, 11.9)));
    };
  } });

  // ── 16–24 проблема: два меню рядом
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const mk = (x, lab, bad) => {
      const b = h('div', 'chip abs', R, 'Меню ▾', `left:${x}px;top:200px;font-size:26px;padding:14px 28px`);
      const m = h('div', 'card abs', R, ['Профиль', 'Настройки', 'Выйти'].map(t => `<div style="padding:14px 22px;font-size:24px">${t}</div>`).join(''), `left:${x}px;top:270px;width:320px;padding:8px 0;transform-origin:top left`);
      const l = h('div', 'mono abs', R, lab, `left:${x}px;top:520px;font-size:24px;color:${bad ? 'var(--red)' : 'var(--em)'}`);
      return [m, l, bad];
    };
    const ms = [mk(360, '✕ ease-in · 600 мс', true), mk(1180, '✓ ease-out · 180 мс', false)];
    const big = h('div', 'disp abs', R, null, 'left:0;top:640px;width:1920px;text-align:center;font-size:96px;line-height:1.05');
    const bcs = split(big, 'Пользователь не скажет почему —\nон просто *почувствует*');
    S.cue(4.4, 'impact', { v: .7 });
    return lt => {
      ms.forEach(([m, l, bad]) => {
        const k = bad ? loop(lt, .4, 2, .6) : loop(lt, .4, 2, .18);
        const e = bad ? Ease.in(k) : Ease.outQuint(k);
        m.style.transform = `scale(${lerp(.9, 1, e)})`; op(m, e);
        op(l, P(lt, .4, .8));
      });
      chars(bcs, lt, 4.4, { stagger: .018, dur: .6 });
    };
  });

  K.title(24, 6, { num: '05', label: '[ скил 05 / 05 ]', name: 'Скилы Эмиля\nКовальски', size: 150, barY: 720,
    tagline: 'Правила анимаций от автора библиотеки Sonner: правильные кривые, длительность, отклик на нажатие.', tin: 'bars', td: .9 });

  // ── 30–40 редактор кривых
  E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:150px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:190px;font-size:90px');
    const tcs = split(tt, '15 скилов про *движение и детали*');
    const g = h('div', 'card abs', R, null, 'left:160px;top:330px;width:700px;height:620px');
    const curve = f => { const pts = []; for (let i = 0; i <= 60; i++) { const x = i / 60; pts.push([60 + x * 580, 560 - f(x) * 480]); } return 'M' + pts.map(p => p.join(',')).join(' L'); };
    const cs = [[Ease.in, '#FF5A4E', 'ease-in'], [x => x, '#5E7A72', 'linear'], [Ease.outQuint, '#12E29A', 'ease-out']];
    const sv = E.svg(g, 700, 620, `<line x1="60" y1="560" x2="640" y2="560" stroke="rgba(65,201,190,.3)"/><line x1="60" y1="80" x2="60" y2="560" stroke="rgba(65,201,190,.3)"/>` + cs.map(([f, c]) => `<path d="${curve(f)}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`).join(''), 'left:0;top:0');
    const paths = [...sv.querySelectorAll('path')];
    const dots = cs.map(([, c]) => h('div', 'abs', g, null, `width:22px;height:22px;border-radius:50%;background:${c};box-shadow:0 0 16px ${c}`));
    const leg = h('div', 'abs col', R, null, 'left:940px;top:360px;gap:26px');
    const ls = [['ease-in', 'медленный старт — кажется, что тормозит', '#FF5A4E'], ['linear', 'механично, неживое', '#5E7A72'], ['ease-out', 'быстрый отклик, мягкая остановка', '#12E29A']].map(([a, b, c]) => h('div', 'row', leg, `<span style="width:40px;height:6px;background:${c};border-radius:3px;margin-right:22px"></span><span><b class="mono" style="font-size:26px;color:${c}">${a}</b><br><span style="font-size:26px;color:var(--muted)">${b}</span></span>`));
    const note = h('div', 'chip on abs', R, 'главный скил — /emil-design-eng', 'left:940px;top:780px;font-size:26px;padding:14px 28px');
    S.cue(7.2, 'pop');
    return lt => {
      scramble(lab, '[ как это работает ]', lt, .2, .5);
      chars(tcs, lt, .3, { stagger: .02 });
      op(g, P(lt, .8, 1.2));
      paths.forEach((p, i) => drawPath(p, P(lt, 1.2 + i * .3, 2.4 + i * .3, 'io')));
      const k = loop(lt, 3, 2.2, 1.6);
      dots.forEach((d, i) => { const y = cs[i][0](k); tf(d, 60 + k * 580 - 11, 560 - y * 480 - 11); op(d, lt > 3 ? 1 : 0); });
      ls.forEach((l, i) => { const p = P(lt, 1.6 + i * .4, 2.1 + i * .4, 'outExpo'); op(l, p); tf(l, lerp(40, 0, p), 0); });
      const np = P(lt, 7.2, 7.6, 'outBack'); op(note, clamp(np)); tf(note, 0, lerp(20, 0, clamp(np)));
    };
  });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // 1 · Правильная кривая — гонка шариков
  F(1, 40, { title: 'Правильная\nкривая', desc: 'Появление — ease-out: элемент сразу откликается и мягко встаёт на место. ease-in на входе кажется тормозом.', tin: 'diag' }, (S, A) => {
    const lanes = [['ease-in', Ease.in, '#FF5A4E'], ['linear', x => x, '#5E7A72'], ['ease-out', Ease.outQuint, '#12E29A']];
    const ls = lanes.map(([n, f, c], i) => {
      const lane = h('div', 'card abs', A, `<span class="mono" style="position:absolute;left:24px;top:20px;font-size:20px;color:${c}">${n}</span>`, `left:0;top:${60 + i * 190}px;width:960px;height:160px`);
      const b = h('div', 'abs', lane, null, `left:40px;top:66px;width:60px;height:60px;border-radius:50%;background:${c};box-shadow:0 0 24px ${c}`);
      const tr = h('div', 'abs', lane, null, `left:70px;top:95px;height:2px;background:${c};opacity:.3`);
      return [b, tr, f];
    });
    const slow = h('div', 'mono abs', A, 'замедлено в 4 раза · одинаковая длительность', 'left:0;top:660px;font-size:22px;color:var(--muted)');
    const ok = h('div', 'chip on abs', A, '✓ появление — ease-out', 'left:0;top:720px;font-size:24px;padding:14px 26px');
    S.cue(7.6, 'success', { v: .6 });
    return lt => {
      const k = loop(lt, 1.4, 2.4, 1.6);
      ls.forEach(([b, tr, f], i) => { op(b.parentNode, P(lt, .4 + i * .15, .8 + i * .15)); const x = f(k) * 820; tf(b, x, 0); tr.style.width = x + 'px'; });
      op(slow, P(lt, 1.4, 1.8));
      const op_ = P(lt, 7.6, 8, 'outBack'); op(ok, clamp(op_)); tf(ok, 0, lerp(20, 0, clamp(op_)));
    };
  });

  // 2 · Длительность
  F(2, 52, { title: 'Короткая\nдлительность', size: 76, desc: 'Интерфейс должен отвечать быстро: меню и всплывашки укладываются примерно в 150–300 мс.', tin: 'push' }, (S, A) => {
    const sc = h('div', 'card abs', A, null, 'left:0;top:40px;width:960px;height:220px;padding:30px');
    const bar = h('div', 'abs', sc, null, 'left:40px;right:40px;top:90px;height:30px;border-radius:15px;overflow:hidden;display:flex');
    [[150, '#1E8E8A'], [150, '#12E29A'], [200, '#FFB547'], [300, '#FF5A4E']].forEach(([w, c]) => h('div', null, bar, null, `flex:${w};background:${c};opacity:.75`));
    [0, 200, 400, 600, 800].forEach(v => h('div', 'mono abs', sc, v + ' мс', `left:${40 + v / 800 * 880 - 24}px;top:136px;font-size:17px;color:var(--muted)`));
    h('div', 'mono abs', sc, 'зона интерфейса', `left:${40 + 150 / 800 * 880}px;top:52px;font-size:18px;color:var(--em)`);
    const mark = h('div', 'abs', sc, null, 'top:76px;width:4px;height:58px;background:#fff;box-shadow:0 0 10px #fff');
    const mk = (x, ms, c) => {
      const b = h('div', 'chip abs', A, 'Меню ▾', `left:${x}px;top:320px;font-size:24px`);
      const m = h('div', 'card abs', A, ['Профиль', 'Настройки', 'Выйти'].map(t => `<div style="padding:12px 20px;font-size:22px">${t}</div>`).join(''), `left:${x}px;top:384px;width:300px;padding:6px 0;transform-origin:top left`);
      h('div', 'disp abs', A, ms + ' мс', `left:${x}px;top:600px;font-size:60px;color:${c}`);
      return [m, ms];
    };
    const ms = [mk(0, 200, 'var(--em)'), mk(500, 600, 'var(--red)')];
    return lt => {
      op(sc, P(lt, .4, .8));
      const v = lerp(600, 200, P(lt, 1.2, 3, 'io'));
      mark.style.left = (40 + v / 800 * 880 - 2) + 'px';
      ms.forEach(([m, d]) => { const k = loop(lt, 3.2, 1.6, d / 1000); const e = Ease.outQuint(k); m.style.transform = `scale(${lerp(.92, 1, e)})`; op(m, e * P(lt, 3, 3.2)); });
    };
  });

  // 3 · Отклик на нажатие
  F(3, 64, { title: 'Отклик\nна нажатие', desc: 'Кнопка чуть сжимается, пока её держат. Мелочь — но интерфейс начинает «отвечать».', tin: 'iris' }, (S, A) => {
    const btn = h('div', 'btn abs', A, 'Оформить заказ', 'left:180px;top:120px;width:600px;height:130px;font-size:44px');
    const code = K.code(A, { x: 0, y: 440, w: 960, fs: 24, title: 'button.css', lines: [
      { t: 1, s: '.button {' },
      { t: 1.2, s: '  transition: transform 160ms ease-out;' },
      { t: 1.4, s: '}' },
      { t: 1.6, s: '.button:active {' },
      { t: 1.8, s: '  transform: scale(0.97);' },
      { t: 2, s: '}' },
    ], hlT: [[3, 9, 4]] });
    const presses = [3, 4.4, 5.8, 7.2];
    const cur = cursor(A, [[2.2, 700, 400], ...presses.map(t => [t, 480, 190, 1]), [8.4, 480, 190]], S);
    const sc = h('div', 'mono abs', A, '', 'left:180px;top:280px;width:600px;text-align:center;font-size:24px;color:var(--muted)');
    return lt => {
      op(btn, P(lt, .4, .8));
      let s = 1; presses.forEach(t => { if (lt >= t - .05 && lt < t + .45) { const k = lt - t + .05; s = k < .16 ? lerp(1, .97, Ease.out(k / .16)) : lerp(.97, 1, Ease.outQuint(clamp((k - .3) / .16))); } });
      btn.style.transform = `scale(${s})`;
      sc.textContent = `scale(${s.toFixed(3)})`; op(sc, P(lt, 2.8, 3.2));
      code(lt); cur(lt);
    };
  });

  // 4 · Не из нуля
  F(4, 76, { title: 'Не из нуля', desc: 'Ничто в жизни не появляется из точки. Всплывашка стартует с 0.95 и прозрачности — и растёт от кнопки, которая её вызвала.', tin: 'up' }, (S, A) => {
    const mk = (x, bad) => {
      const t = h('div', 'chip abs', A, '⋯ Ещё', `left:${x}px;top:120px;font-size:24px`);
      const p = h('div', 'card abs', A, ['Переименовать', 'Дублировать', 'Удалить'].map(t => `<div style="padding:12px 20px;font-size:22px">${t}</div>`).join(''), `left:${x}px;top:184px;width:300px;padding:6px 0;transform-origin:${bad ? 'center center' : 'top left'}`);
      h('div', 'abs', A, bad ? '<div class="mono" style="color:var(--red);font-size:22px">✕ scale(0) · из центра</div>' : '<div class="mono" style="color:var(--em);font-size:22px">✓ scale(0.95) + opacity · от кнопки</div>', `left:${x}px;top:420px;width:440px`);
      return [p, bad];
    };
    const ps = [mk(0, true), mk(500, false)];
    const code = K.code(A, { x: 0, y: 520, w: 960, fs: 22, lines: [
      { t: 3, s: '.popover { transform-origin: var(--trigger-origin); }' },
      { t: 3.3, s: '.popover[data-enter] { opacity: 0; transform: scale(0.95); }' },
    ] });
    return lt => {
      ps.forEach(([p, bad]) => {
        const k = loop(lt, 1, 1.8, bad ? .35 : .22), e = Ease.outQuint(k);
        p.style.transform = `scale(${bad ? e : lerp(.95, 1, e)})`; op(p, bad ? 1 * (k > 0 ? 1 : 0) : e);
      });
      code(lt);
    };
  });

  // 5 · Ревью анимаций
  F(5, 88, { title: 'Ревью\nанимаций', desc: '/review-animations проверяет код по правилам автора. По умолчанию — придирается: одобрение надо заслужить.', tin: 'wipe' }, (S, A) => {
    const code = K.code(A, { x: 0, y: 0, w: 960, fs: 24, title: 'modal.css', lines: [
      { t: .6, s: '.modal {' },
      { t: .8, s: '  transition: all 0.5s ease-in;' },
      { t: 1, s: '  transform: scale(0);' },
      { t: 1.2, s: '}' },
    ] });
    const notes = [['all — анимирует лишнее, перечисли свойства', 2.2], ['ease-in на появлении → ease-out', 3], ['0,5 с — долго для модалки, ~200–250 мс', 3.8], ['scale(0) — стартуй с 0.95 и прозрачности', 4.6]];
    const ns = notes.map(([t, a], i) => [h('div', 'card abs row', A, `<span style="color:var(--red);font-family:var(--f-mono);margin-right:14px">✕</span>${t}`, `left:0;top:${300 + i * 78}px;width:960px;padding:16px 22px;font-size:24px;border-color:rgba(255,90,78,.4)`), a]);
    const fix = K.code(A, { x: 0, y: 640, w: 960, fs: 21, title: 'исправлено', lines: [
      { t: 6.2, s: '  transition: transform 220ms cubic-bezier(.23, 1, .32, 1),' },
      { t: 6.4, s: '              opacity 220ms ease-out;' },
      { t: 6.6, s: '  transform: scale(0.95); opacity: 0;' },
    ] });
    ns.forEach(([, a]) => S.cue(a, 'hit', { v: .4 })); S.cue(7, 'success', { v: .6 });
    return lt => {
      code(lt);
      ns.forEach(([n, a]) => { const p = P(lt, a, a + .4, 'outExpo'); op(n, p * (1 - .6 * P(lt, 5.8, 6.2))); tf(n, lerp(60, 0, p), 0); });
      fix(lt);
    };
  });

  // 6 · Ещё 14 скилов
  F(6, 100, { title: 'Ещё 14\nскилов', desc: 'Не только анимации: принципы Apple, мобильный веб, стресс-тест интерфейса, прототипы и тосты Sonner.', tin: 'bars', td: .8 }, (S, A) => {
    const sk = [['/animate', 'анимация с нуля: кривая, длительность'], ['/improve-animations', 'аудит и план исправлений'], ['/find-animation-opportunities', 'где движение уместно, а где нет'], ['/animation-performance', 'убирает просадки кадров'], ['/apple-design', 'принципы Apple, переведённые на веб'], ['/mobile-native', 'сайт ведёт себя как приложение'], ['/break-ui', 'проверка худшими данными'], ['/prototype', 'несколько версий с переключателем'], ['/ask-sonner', 'всё про тосты Sonner'], ['/animate-expo', 'React Native и Expo']];
    const cards = sk.map(([a, b], i) => h('div', 'card abs', A, `<div class="mono" style="font-size:20px;color:var(--em)">${a}</div><div style="font-size:21px;color:var(--muted);margin-top:6px">${b}</div>`, `left:${(i % 2) * 486}px;top:${Math.floor(i / 2) * 156}px;width:474px;height:140px;padding:24px 26px`));
    cards.forEach((_, i) => S.cue(1 + i * .22, 'tick', { v: 1 }));
    return lt => cards.forEach((c, i) => { const p = P(lt, 1 + i * .22, 1.5 + i * .22, 'outExpo'); op(c, p); tf(c, 0, lerp(40, 0, p)); c.classList.toggle('hl', lt > 4 && Math.floor((lt - 4) / .55) % 10 === i); });
  });

  K.versus(112, 8, { title: 'Где скилы Эмиля *сильны*', good: ['интерфейс ощущается дороже', 'ИИ перестаёт ставить ease-in и 600 мс', 'строгое ревью по чётким правилам', 'есть версии для React Native и Swift'], bad: ['про движение и детали, не про структуру', 'правила для интерфейсов, не для кино-моушна', 'плохой UX анимацией не спасти'] });

  K.terminal(120, 6, { cmds: [[1.2, 'npx -y skills add emilkowalski/skills --agent claude-code', '15 скилов в .claude/skills'], [3, '/emil-design-eng', 'главный: анимации и дизайн'], [3.9, '/animate модалка подтверждения', 'анимация с нуля'], [5.1, '/review-animations', 'строгое ревью']] });

  K.outro(126, 10, { cta: 'Какой скил разобрать\n*следующим?*', sub: 'Пиши в комментариях — сделаю разбор.', btn: 'Больше разборов — в Telegram', handle: 't.me/bontik911', switchT: 5.4, tag: 'скилы для claude code · разбор' });

  E.ready();
})();
