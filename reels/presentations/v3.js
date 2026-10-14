/* Ролик 3 — «ИИ-агенты и автоматизация». 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init({
    duration: 136, seed: 33,
    hud: { from: 4, to: 126, code: 'AUTO', section: '[ знакомо? ]', sections: [[4, '[ знакомо? ]'], [24, '[ 03 / ии-агенты и автоматизация ]'], [112, '[ отзыв клиента ]'], [120, '[ цена ]']] },
    music: { bpm: 120, key: 62, prog: 'dream', end: 134, arp: [0, 2, 4, 2, 1, 3, 4, 3],
      sections: [[0, 'intro'], [4, 'hook'], [22, 'build'], [24, 'main'], [30, 'break'], [38, 'build'], [40, 'main'], [64, 'main2'], [88, 'main'], [100, 'main2'], [112, 'break'], [118, 'build'], [120, 'main'], [126, 'outro']] },
  });
  E.bg({ grid: 1 });

  K.intro(0, 4, 'сайты · боты · автоматизация · ai-видео');

  // ── 4–16 хук: одна заявка = пять ручных дел
  K.hook(4, 12, [
    { t: .25, d: 3.3, text: 'Заявка\n*пришла*', size: 160, w: 900, y: 330, kicker: '[ знакомо? ]' },
    { t: 3.6, d: 4, text: 'Её надо внести,\nответить, *напомнить*', size: 116, w: 1000, y: 340 },
    { t: 7.8, d: 4.2, text: 'И так *каждый день*.\nВручную.', size: 128, w: 1000, y: 340 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const box = h('div', 'card abs', R, null, 'left:1180px;top:240px;width:600px;padding:34px 38px');
    h('div', 'label', box, 'одна заявка — это:', 'margin-bottom:18px;font-size:18px');
    const todo = ['внести в таблицу', 'ответить клиенту', 'поставить напоминание', 'написать через месяц', 'посчитать, откуда пришёл'];
    const rows = todo.map(t => h('div', 'row', box, `<span style="width:30px;height:30px;border:2px solid var(--muted);border-radius:6px;margin-right:18px;flex:none"></span><span style="font-size:28px">${t}</span>`, 'margin:14px 0'));
    const cnt = h('div', 'disp abs', R, '', 'left:1180px;top:700px;width:600px;font-size:44px;color:var(--red)');
    const T = [3.8, 4.4, 5, 5.6, 6.2];
    T.forEach(t => S.cue(t, 'pop', { v: .5 }));
    S.cue(.5, 'ping');
    return lt => {
      const bp = P(lt, .5, 1, 'outExpo'); op(box, bp * (1 - P(lt, 11.3, 11.9))); tf(box, lerp(60, 0, bp), 0);
      rows.forEach((r, i) => { const p = P(lt, T[i], T[i] + .4, 'outBack'); op(r, clamp(p)); tf(r, lerp(40, 0, clamp(p)), 0); });
      const n = T.filter(t => lt >= t).length;
      cnt.textContent = n ? `${n} ${n === 1 ? 'дело' : n < 5 ? 'дела' : 'дел'} вручную` : '';
      op(cnt, 1 - P(lt, 11.3, 11.9));
      if (lt > 8) tf(box, Math.sin(lt * 40) * 3 * PIO(lt, 8, 8.4, .05), 0);
    };
  } });

  // ── 16–24 проблема: данные гоняются между чатом и таблицей
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const chat = h('div', 'card abs', R, `<div class="label" style="font-size:18px">чаты</div><div style="margin-top:20px;font-size:24px;line-height:2;color:var(--muted)">Анна: хочу на пятницу<br>Олег: сколько стоит?<br>Ирина: можно перенести?</div>`, 'left:160px;top:250px;width:520px;height:330px;padding:34px');
    const sheet = h('div', 'card abs', R, `<div class="label" style="font-size:18px">таблица</div>${[0, 1, 2, 3].map(() => '<div style="height:36px;border-bottom:1px solid var(--line);margin-top:12px"></div>').join('')}`, 'left:1240px;top:250px;width:520px;height:330px;padding:34px');
    const chips = ['Анна', 'пт 19:00', '+48 512…', 'Олег', 'массаж 90', 'Ирина', 'перенос'].map(t => h('div', 'chip abs', R, t, 'left:0;top:0'));
    const clock = h('div', 'disp abs', R, '', 'left:0;top:600px;width:1920px;text-align:center;font-size:90px;color:var(--amber)');
    const big = h('div', 'disp abs', R, null, 'left:0;top:740px;width:1920px;text-align:center;font-size:120px');
    const bcs = split(big, 'Рутина съедает *вечера*');
    chips.forEach((_, i) => S.cue(.4 + i * .5, 'whoosh', { d: .45, v: .25, pan: i % 2 ? -.5 : .5 }));
    S.cue(4.6, 'impact', { v: .7 });
    return lt => {
      op(chat, P(lt, .1, .5)); op(sheet, P(lt, .1, .5));
      chips.forEach((c, i) => {
        const t = .4 + i * .5, k = P(lt, t, t + .7, 'io'), dir = i % 2;
        const x0 = dir ? 1300 : 300, x1 = dir ? 300 : 1300;
        show(c, k > 0 && k < 1);
        tf(c, lerp(x0, x1, k), 440 - Math.sin(k * Math.PI) * 180 + (i % 3) * 20);
      });
      const hrs = Math.min(3, Math.floor(P(lt, .4, 4.2, 'lin') * 3.99));
      clock.textContent = `+${lerp(0, 3, P(lt, .4, 4.2, 'lin')).toFixed(1).replace('.', ',')} ч в день`;
      op(clock, P(lt, .5, .9)); void hrs;
      chars(bcs, lt, 4.6, { stagger: .025, dur: .6 });
    };
  });

  // ── 24–30 титул
  K.title(24, 6, { num: '03', label: '[ услуга 03 / 04 ]', name: 'ИИ-агенты\nи автоматизация', size: 150, barY: 700,
    tagline: 'Рутина, которая делается сама: заявка пришла — дальше всё едет без тебя.', clip: 'cache/hero', clipOff: 13, tin: 'bars', td: .9 });

  // ── 30–40 врезка
  K.interlude(30, 10, { clip: 'cache/hero', clipOff: 15, rate: .7, text: 'Ты задаёшь правила —\n*система делает остальное*', size: 104, y: 700, kicker: '[ без кода с твоей стороны ]', tin: 'zoom', td: .8 });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);
  const icon = (sym, bg) => `<span class="center" style="width:64px;height:64px;border-radius:18px;background:${bg};font-size:30px;flex:none">${sym}</span>`;

  // 1 · Заявка → карточка
  F(1, 40, { title: 'Заявка\n→ карточка', desc: 'Из формы, директа и бота — в одно место. Ничего не теряется в переписках.', tin: 'diag' }, (S, A) => {
    const src = [['🌐', 'форма на сайте', '#1E8E8A'], ['📷', 'директ Instagram', '#B4458F'], ['✈️', 'Telegram-бот', '#2AABEE']];
    const srcs = src.map(([s, t, bg], i) => h('div', 'card abs row', A, icon(s, bg) + `<span style="margin-left:18px;font-size:26px">${t}</span>`, `left:0;top:${110 + i * 230}px;width:380px;padding:22px 26px`));
    const card = h('div', 'card hl abs', A, null, 'left:540px;top:200px;width:420px;padding:34px 36px');
    h('div', 'label', card, 'карточка заявки #128', 'font-size:16px;margin-bottom:18px');
    const fields = [['имя', 'Анна'], ['услуга', 'Массаж 60 мин'], ['источник', 'Instagram'], ['статус', 'новая']].map(([a, b]) => {
      const r = h('div', null, card, `<div class="mono" style="font-size:16px;color:var(--muted);letter-spacing:.1em">${a}</div><div class="v" style="font-size:30px;font-weight:600;margin-top:4px">${b}</div>`, 'margin:14px 0');
      return r;
    });
    const st = fields[3].querySelector('.v'); st.style.color = 'var(--em)';
    const svgL = E.svg(A, 960, 860, [0, 1, 2].map(i => `<path d="M380,${160 + i * 230} C470,${160 + i * 230} 460,420 540,420" fill="none" stroke="rgba(18,226,154,.4)" stroke-width="3" stroke-dasharray="6 8"/>`).join(''), 'left:0;top:0');
    const paths = [...svgL.querySelectorAll('path')];
    const dots = paths.map(() => h('div', 'abs', A, null, 'width:18px;height:18px;border-radius:50%;background:var(--em);box-shadow:0 0 20px 6px rgba(18,226,154,.6)'));
    [0, 1, 2].forEach(i => S.cue(2 + i * .8, 'ping', { v: .35 }));
    fields.forEach((_, i) => S.cue(2.9 + i * .6, 'tick', { v: 1 }));
    S.cue(5.4, 'success', { v: .6 });
    return lt => {
      srcs.forEach((s, i) => { const p = P(lt, .5 + i * .15, 1.1 + i * .15, 'outExpo'); op(s, p); tf(s, lerp(-60, 0, p), 0); s.classList.toggle('hl', lt > 2 + i * .8 && lt < 2.8 + i * .8); });
      op(svgL, P(lt, 1, 1.5));
      const cp = P(lt, 1.2, 1.8, 'outExpo'); op(card, cp); tf(card, lerp(60, 0, cp), 0);
      fields.forEach((f, i) => { const p = P(lt, 2.9 + i * .6, 3.3 + i * .6, 'outExpo'); op(f, .15 + .85 * p); tf(f, lerp(20, 0, p), 0); });
      paths.forEach((pa, i) => { const k = P(lt, 2 + i * .8, 2.8 + i * .8, 'io'); show(dots[i], k > 0 && k < 1); if (k > 0 && k < 1) { const pt = pa.getPointAtLength(k * pa.getTotalLength()); tf(dots[i], pt.x - 9, pt.y - 9); } });
      tf(card, 0, 0, 1 + .03 * PIO(lt, 5.4, 5.55, .08));
    };
  });

  // 2 · Ответ за секунду — ночью
  F(2, 52, { title: 'Ответ\nза секунду', desc: 'Первое сообщение уходит мгновенно — даже если ты спишь.', tin: 'push' }, (S, A) => {
    const night = h('div', 'abs', A, null, 'left:0;top:40px;width:960px;height:180px');
    h('div', 'abs', night, null, 'left:20px;top:20px;width:110px;height:110px;border-radius:50%;box-shadow:-26px 10px 0 0 #E8F5F0;transform:rotate(-20deg)');
    const clk = h('div', 'disp abs', night, '03:12', 'left:190px;top:0;font-size:150px;font-weight:500');
    h('div', 'mono abs', night, 'ты спишь · система — нет', 'left:200px;top:160px;font-size:22px;color:var(--muted);letter-spacing:.14em');
    const ph = K.tgPhone(A, { x: 0, y: 270, s: .62, sub: 'онлайн', name: 'Студия · заявки', msgs: [
      { t: 2, side: 'out', html: 'Здравствуйте! Можно записаться на завтра?', tm: '03:12' },
      { t: 2.8, side: 'in', html: 'Привет! Спасибо, что написали 🙌 Вот свободное время на завтра и прайс 👇', tm: '03:12' },
      { t: 3.0, kb: ['10:00', '12:30', '18:00', 'Прайс'] },
    ] }, S);
    const sw = h('div', 'card abs', A, null, 'left:400px;top:330px;width:560px;padding:40px 44px');
    h('div', 'label', sw, 'время ответа', 'font-size:18px;margin-bottom:10px');
    const sec = h('div', 'disp em', sw, '0,0 с', 'font-size:170px;line-height:1');
    const cmp = h('div', 'mono', sw, '', 'font-size:22px;color:var(--muted);margin-top:16px;line-height:1.6');
    S.cue(2.85, 'success', { v: .6 });
    return lt => {
      op(night, P(lt, .4, .9)); op(ph.el, P(lt, .8, 1.3)); ph(lt);
      op(sw, P(lt, 1.4, 1.9)); tf(sw, lerp(60, 0, P(lt, 1.4, 2.1, 'outExpo')), 0);
      const s = clamp(lt - 2, 0, .8);
      sec.textContent = s.toFixed(1).replace('.', ',') + ' с';
      tf(sec, 0, 0, 1 + .06 * PIO(lt, 2.8, 2.95, .06));
      cmp.innerHTML = lt > 4 ? 'вручную было бы: <span style="color:var(--amber)">утром, через 6 часов</span>' : '';
      op(cmp, P(lt, 4, 4.5));
      clk.textContent = lt > 2 ? '03:12' : '03:11';
    };
  });

  // 3 · Напоминания и возвраты — петля
  F(3, 64, { title: 'Напоминания\nи возвраты', desc: '«Прошёл месяц с визита» — сообщение уходит само и возвращает клиента.', tin: 'iris' }, (S, A) => {
    const cx = 300, cy = 430, Rr = 250;
    const ring = E.svg(A, 960, 860, `<circle cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="rgba(65,201,190,.15)" stroke-width="4"/><circle class="arc" cx="${cx}" cy="${cy}" r="${Rr}" fill="none" stroke="#12E29A" stroke-width="4" transform="rotate(-90 ${cx} ${cy})"/>`, 'left:0;top:0');
    const arc = ring.querySelector('.arc');
    const nodes = [['визит', 'пт 19:00', 0], ['+1 день', '«Как самочувствие?»', .25], ['+30 дней', '«Прошёл месяц — записать снова?»', .5], ['новая запись', 'пт 19:00 ✓', .75]];
    const ns = nodes.map(([a, b, k], i) => {
      const ang = k * Math.PI * 2 - Math.PI / 2, x = cx + Math.cos(ang) * Rr, y = cy + Math.sin(ang) * Rr;
      const d = h('div', 'abs', A, null, `left:${x - 16}px;top:${y - 16}px;width:32px;height:32px;border-radius:50%;background:var(--ink);border:4px solid var(--em)`);
      const lab = h('div', 'card abs', A, `<div class="label" style="font-size:16px">${a}</div><div style="font-size:24px;margin-top:6px;line-height:1.3">${b}</div>`, `left:620px;top:${140 + i * 160}px;width:340px;padding:18px 22px;transform-origin:left center`);
      return [d, lab, k];
    });
    const runner = h('div', 'abs', A, null, 'width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 0 30px 10px rgba(18,226,154,.7)');
    const mid = h('div', 'abs center col', A, `<div class="disp" style="font-size:64px">∞</div><div class="mono" style="font-size:20px;color:var(--muted);letter-spacing:.1em">само по себе</div>`, `left:${cx - 120}px;top:${cy - 80}px;width:240px;height:160px`);
    nodes.forEach(([, , k], i) => S.cue(1.2 + k * 8, i === 3 ? 'success' : 'ping', { v: .5 }));
    return lt => {
      op(ring, P(lt, .5, 1));
      const k = P(lt, 1.2, 9.2, 'lin');
      drawPath(arc, k);
      const ang = k * Math.PI * 2 - Math.PI / 2;
      tf(runner, cx + Math.cos(ang) * Rr - 14, cy + Math.sin(ang) * Rr - 14); op(runner, P(lt, 1, 1.3) * (1 - P(lt, 9.4, 9.8)));
      ns.forEach(([d, lab, kk]) => { const on = k >= kk; d.style.background = on ? 'var(--em)' : 'var(--ink)'; const p = P(lt, 1.2 + kk * 8, 1.7 + kk * 8, 'outBack'); op(lab, clamp(p)); lab.style.transform = `scale(${lerp(.7, 1, clamp(p))})`; lab.classList.toggle('hl', on && k < kk + .2); });
      op(mid, P(lt, 1.5, 2.2)); mid.style.transform = `rotate(${0}deg) scale(${1 + .05 * Math.sin(lt * 3)})`;
    };
  });

  // 4 · Учёт заявок и источников
  F(4, 76, { title: 'Видно, откуда\nклиенты', desc: 'Сколько заявок пришло и откуда — без ручных подсчётов и «вроде реклама работает».', tin: 'up' }, (S, A) => {
    const card = h('div', 'card abs', A, null, 'left:0;top:40px;width:960px;height:720px;padding:40px');
    h('div', 'label', card, 'заявки за месяц · по источникам', 'font-size:18px');
    const tot = h('div', 'disp', card, '0', 'font-size:120px;margin-top:10px');
    const data = [['Instagram', 42, '#B4458F'], ['реклама', 27, '#FFB547'], ['сайт', 31, '#12E29A'], ['бот', 18, '#2AABEE']];
    const max = 42;
    const bars = data.map(([n, v, c], i) => {
      const r = h('div', 'row abs', card, `<span style="width:180px;font-size:26px">${n}</span><span class="b" style="height:46px;background:${c};display:block"></span><span class="mono v" style="margin-left:18px;font-size:26px">0</span>`, `left:40px;top:${290 + i * 90}px;width:880px`);
      return [r.querySelector('.b'), r.querySelector('.v'), v, r];
    });
    const sum = data.reduce((a, d) => a + d[1], 0);
    bars.forEach((_, i) => S.cue(1.6 + i * .25, 'pop', { v: .5 }));
    return lt => {
      const cp = P(lt, .4, 1, 'outExpo'); op(card, cp); tf(card, 0, lerp(60, 0, cp));
      count(tot, lt, 1.2, 3.6, 0, sum);
      bars.forEach(([b, v, val, r], i) => { const p = P(lt, 1.6 + i * .25, 3.2 + i * .25, 'outExpo'); b.style.width = (p * val / max * 560) + 'px'; v.textContent = Math.round(p * val); op(r, P(lt, 1.4 + i * .25, 1.8 + i * .25)); });
      // подсветка лидера
      bars[0][3].style.filter = lt > 5 ? `drop-shadow(0 0 ${12 * PIO(lt, 5, 7, .3)}px #B4458F)` : '';
    };
  });

  // 5 · ИИ-консультант на твоих текстах
  F(5, 88, { title: 'ИИ-консультант\nна твоих текстах', desc: 'Отвечает по прайсу и описанию услуг, а не выдумывает. Сложное — передаёт человеку.', chip: 'от 790 €', size: 72, tin: 'wipe' }, (S, A) => {
    const docs = [['прайс.pdf', '📄'], ['услуги.docx', '📝'], ['FAQ · 30 вопросов', '❓']].map(([n, i], k) => h('div', 'card abs row', A, `<span style="font-size:34px;margin-right:16px">${i}</span><span class="mono" style="font-size:22px">${n}</span>`, `left:0;top:${40 + k * 120}px;width:330px;padding:20px 24px`));
    const core = h('div', 'abs center', A, `<svg viewBox="0 0 76 76" width="90" height="90" class="logo-svg" style="overflow:visible">${E.LOGO}</svg>`, 'left:440px;top:120px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(18,226,154,.25),rgba(18,226,154,.02));border:2px solid var(--em)');
    const beams = E.svg(A, 960, 400, [0, 1, 2].map(k => `<path d="M330,${80 + k * 120} C390,${80 + k * 120} 380,210 440,210" fill="none" stroke="#12E29A" stroke-width="3" opacity=".6"/>`).join(''), 'left:0;top:0');
    const bp = [...beams.querySelectorAll('path')];
    const chat = h('div', 'card abs', A, null, 'left:0;top:440px;width:960px;height:400px;padding:30px 34px;display:flex;flex-direction:column;gap:14px');
    const q = h('div', 'msg out', chat, 'Сколько стоит массаж 90 минут? Можно в субботу?', 'font-size:26px;align-self:flex-end');
    const a = h('div', 'msg in', chat, '', 'font-size:26px;max-width:88%;min-height:50px');
    const src = h('div', 'chip', chat, '📎 источник: прайс · п. 2 · график', 'align-self:flex-start;font-size:20px');
    const ans = 'Массаж 90 мин — 55 €. В субботу работаем с 10:00 до 16:00, есть окно в 12:30. Записать? 📅';
    S.cue(3.6, 'pop'); S.typeCues(5, ans, 34, 3); S.cue(8, 'pop', { v: .5 });
    return lt => {
      docs.forEach((d, i) => { const p = P(lt, .5 + i * .2, 1.1 + i * .2, 'outExpo'); op(d, p); tf(d, lerp(-60, 0, p), 0); });
      bp.forEach((p, i) => drawPath(p, P(lt, 1.4 + i * .2, 2.2 + i * .2, 'io')));
      const cp = P(lt, 1.8, 2.4, 'outBack'); op(core, clamp(cp)); core.style.transform = `scale(${lerp(.5, 1, clamp(cp)) * (1 + .05 * Math.sin(lt * 4))})`;
      core.style.boxShadow = `0 0 ${40 + 30 * Math.sin(lt * 4)}px rgba(18,226,154,.4)`;
      op(chat, P(lt, 3, 3.4));
      const qp = P(lt, 3.6, 4, 'outBack'); op(q, clamp(qp)); q.style.transform = `scale(${lerp(.7, 1, clamp(qp))})`;
      op(a, P(lt, 4.4, 4.7));
      if (lt < 5) a.innerHTML = '<span style="color:var(--muted)">ищет в материалах</span> ' + '•'.repeat(1 + Math.floor(lt * 4) % 3);
      else type(a, ans, lt, 5, 34, lt < 8);
      const sp = P(lt, 8, 8.4, 'outBack'); op(src, clamp(sp)); src.style.transform = `scale(${lerp(.6, 1, clamp(sp))})`;
    };
  });

  // 6 · ИИ-агент с действиями
  F(6, 100, { title: 'ИИ-агент\nс действиями', desc: 'Разбирает заявку, заносит данные и готовит ответ. Отправляет — только после твоего «ок».', chip: 'от 1 290 €', tin: 'bars', td: .8 }, (S, A) => {
    const inbox = h('div', 'card abs', A, null, 'left:0;top:20px;width:960px;padding:28px 32px');
    h('div', 'label', inbox, '1 · читает заявку', 'font-size:16px;margin-bottom:14px');
    const msg = h('div', null, inbox, 'Добрый день! Меня зовут <b class="e1">Мария</b>, хочу <b class="e2">массаж 90 минут</b> на <b class="e3">субботу после обеда</b>. Мой номер <b class="e4">+48 601 220 118</b>', 'font-size:28px;line-height:1.5;color:var(--text)');
    const ents = [...msg.querySelectorAll('b')];
    const ecol = ['#12E29A', '#41C9BE', '#FFB547', '#8DF0DC'];
    const tbl = h('div', 'card abs', A, null, 'left:0;top:250px;width:960px;padding:24px 32px');
    h('div', 'label', tbl, '2 · заносит в таблицу', 'font-size:16px;margin-bottom:12px');
    const row = h('div', 'row mono', tbl, ['Мария', 'Массаж 90', 'сб, после 14:00', '+48 601…'].map((v, i) => `<span class="c" style="flex:1;padding:12px 10px;border:1px solid var(--line);font-size:22px;color:${ecol[i]}">${v}</span>`).join(''), 'gap:0');
    const cells = [...row.querySelectorAll('.c')];
    const draft = h('div', 'card abs', A, null, 'left:0;top:440px;width:960px;padding:24px 32px;height:270px');
    h('div', 'label', draft, '3 · готовит ответ', 'font-size:16px;margin-bottom:12px');
    const dtext = h('div', null, draft, '', 'font-size:26px;line-height:1.45;min-height:76px');
    const acts = h('div', 'row', draft, null, 'gap:16px;margin-top:16px');
    const ok = h('div', 'btn', acts, 'Отправить', 'font-size:22px;padding:12px 28px');
    h('div', 'chip', acts, 'Изменить', 'font-size:20px');
    const lab4 = h('div', 'label', acts, '4 · ждёт твоего «ок»', 'font-size:16px;margin-left:auto;color:var(--amber)');
    const sent = h('div', 'chip on abs', A, '✓ Ответ отправлен · запись в календаре', 'left:180px;top:745px;font-size:24px;padding:14px 26px');
    const rep = 'Мария, здравствуйте! В субботу есть 14:30 и 16:00 на массаж 90 мин (55 €). Какое время удобно?';
    ents.forEach((_, i) => S.cue(1.4 + i * .35, 'tick', { v: 1 }));
    cells.forEach((_, i) => S.cue(3.2 + i * .25, 'pop', { v: .4 }));
    S.typeCues(4.8, rep, 40, 3);
    const cur = cursor(A, [[7.2, 600, 820], [8.2, 112, 610, 1], [9, 220, 720]], S);
    S.cue(8.4, 'success');
    return lt => {
      op(inbox, P(lt, .4, .9)); tf(inbox, 0, lerp(40, 0, P(lt, .4, 1, 'outExpo')));
      ents.forEach((e, i) => { const p = P(lt, 1.4 + i * .35, 1.7 + i * .35); e.style.background = `linear-gradient(${ecol[i]}33,${ecol[i]}33) no-repeat 0 0 / ${p * 100}% 100%`; e.style.color = p > .5 ? ecol[i] : ''; e.style.borderBottom = `2px solid ${p > 0 ? ecol[i] : 'transparent'}`; });
      op(tbl, P(lt, 2.8, 3.2)); tf(tbl, 0, lerp(40, 0, P(lt, 2.8, 3.4, 'outExpo')));
      cells.forEach((c, i) => { const p = P(lt, 3.2 + i * .25, 3.6 + i * .25, 'outExpo'); op(c, p); });
      op(draft, P(lt, 4.3, 4.7)); tf(draft, 0, lerp(40, 0, P(lt, 4.3, 4.9, 'outExpo')));
      type(dtext, rep, lt, 4.8, 40, lt < 7.5);
      op(acts, P(lt, 7, 7.4));
      ok.style.background = lt > 8.2 ? '#fff' : ''; ok.textContent = lt > 8.2 ? '✓ Отправлено' : 'Отправить';
      op(lab4, lt > 8.2 ? 0 : 1);
      const sp = P(lt, 8.5, 9, 'outBack'); op(sent, clamp(sp)); tf(sent, 0, lerp(30, 0, clamp(sp)));
      cur(lt);
    };
  });

  // ── 112–120 отзыв
  K.review(112, 8, { photo: '../../assets/rev-alexander.jpg', name: 'Александр', role: 'Автоматизация и бот',
    text: 'Бот уже не раз доказал свою эффективность: команда перестала копировать данные между таблицами и чатами, стало больше времени на работу, которую не заменить автоматизацией.',
    result: 'Покажу 3–5 точек, где ты прямо сейчас теряешь время. Без обязательств.', resultLabel: 'бесплатно на старте', resultT: 4.6, readEnd: 6, tin: 'iris' });

  // ── 120–126 цена
  K.price(120, 6, { price: 790, meta: ['срок 7–10 дней', 'аудит бесплатно'], limitsTitle: 'честно',
    limits: ['ИИ отвечает по твоим материалам, а не выдумывает', 'сложные вопросы передаёт человеку', 'агент действует только по согласованию', 'модель и сервер — на твоих аккаунтах'],
    note: 'ИИ-агент с действиями — от 1 290 €, после того как разберём твой процесс.' });

  K.outro(126, 10, { cta: 'Покажу, где ты теряешь время —\n*бесплатно*', sub: 'Созвон 20 минут. Уйдёшь с планом, даже если не закажешь.', handle: 't.me/bontik911', switchT: 5.4 });

  E.ready();
})();
