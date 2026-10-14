/* Ролик 2 — «Telegram-боты». 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init({
    duration: 136, seed: 22,
    hud: { from: 4, to: 126, code: 'BOT', section: '[ знакомо? ]', sections: [[4, '[ знакомо? ]'], [24, '[ 02 / telegram-боты ]'], [112, '[ отзыв клиента ]'], [120, '[ цена ]']] },
    music: { bpm: 120, key: 60, prog: 'drive', end: 134, arp: [0, 1, 2, 4, 2, 1, 3, 2],
      sections: [[0, 'intro'], [4, 'hook'], [22, 'build'], [24, 'main'], [30, 'break'], [38, 'build'], [40, 'main'], [64, 'main2'], [88, 'main'], [100, 'main2'], [112, 'break'], [118, 'build'], [120, 'main'], [126, 'outro']] },
  });

  K.intro(0, 4, 'сайты · боты · автоматизация · ai-видео');

  // ── 4–16 хук: заявка в 23:40, ответ в 9 утра
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Клиент пишет\nв *23:40*', size: 140, w: 1000, y: 330, kicker: '[ знакомо? ]' },
    { t: 4, d: 3.8, text: 'Ты отвечаешь\nв *9 утра*', size: 140, w: 1000, y: 330 },
    { t: 8, d: 4.2, text: 'А он уже написал\n*двум другим*', size: 128, w: 1050, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const clk = h('div', 'disp abs', R, '23:40', 'left:1200px;top:230px;width:600px;text-align:center;font-size:200px;font-weight:500;color:var(--text)');
    const moon = h('div', 'mono abs', R, '', 'left:1200px;top:200px;width:600px;text-align:center;font-size:24px;color:var(--muted);letter-spacing:.2em');
    const box = h('div', 'abs col', R, null, 'left:1240px;top:520px;width:520px;gap:12px');
    const b1 = h('div', 'msg in', box, 'Привет! Сколько стоит и есть время завтра?<span class="tm">23:40</span>', 'font-size:26px;max-width:100%');
    const b2 = h('div', 'msg out', box, 'Доброе утро! Да, есть окно в 12:00<span class="tm">09:02 ✓✓</span>', 'font-size:26px');
    const b3 = h('div', 'msg in', box, 'Спасибо, уже записался в другое место 🙏<span class="tm">09:20</span>', 'font-size:26px;max-width:100%');
    S.cue(.7, 'ping'); S.cue(5.4, 'pop'); S.cue(8.6, 'ping'); S.cue(4.1, 'riser', { d: .9, v: .5 });
    return lt => {
      // время прокручивается ночью
      const k = P(lt, 4.1, 5.1, 'io');
      const mins = Math.round(lerp(23 * 60 + 40, 33 * 60 + 2, k)) % (24 * 60);
      clk.textContent = String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0');
      clk.style.color = lt > 5.1 ? 'var(--amber)' : 'var(--text)';
      tf(clk, 0, 0, 1 + .05 * PIO(lt, 5.1, 5.25, .06));
      moon.textContent = lt < 4.5 ? '● ночь · ты спишь' : '● утро · 9 часов спустя';
      [[b1, .7], [b2, 5.4], [b3, 8.6]].forEach(([b, t]) => { const p = P(lt, t, t + .45, 'outBack'); b.style.display = lt < t ? 'none' : ''; op(b, clamp(p * 2)); b.style.transform = `scale(${lerp(.6, 1, clamp(p))})`; });
      op(b1, (lt < .7 ? 0 : 1) * (1 - .5 * P(lt, 8.6, 9)));
      const all = 1 - P(lt, 11.3, 11.9); op(clk, P(lt, .2, .6) * all); op(moon, P(lt, .2, .6) * all); op(box, all);
    };
  } });

  // ── 16–24 проблема: десятый одинаковый вопрос
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const qs = ['Сколько стоит?', 'Где вы находитесь?', 'А завтра есть время?', 'Как оплатить?', 'Сколько длится?', 'Сколько стоит?', 'А в субботу работаете?', 'Где вы находитесь?', 'Сколько стоит?', 'А завтра есть время?', 'Как к вам доехать?', 'Сколько стоит?', 'Есть окно вечером?', 'Сколько стоит?'];
    const r = E.mulberry(5);
    const bs = qs.map((q, i) => {
      const t = .2 + Math.pow(i / qs.length, .75) * 3.6;
      const b = h('div', 'msg in abs', R, q, `left:${120 + r() * 1300}px;top:${110 + r() * 760}px;font-size:${24 + r() * 14}px;max-width:none;width:max-content;white-space:nowrap`);
      S.cue(t, 'ping', { v: .25 + .2 * r(), pan: r() * 1.4 - .7 });
      return [b, t, (r() - .5) * 8];
    });
    const cnt = h('div', 'disp abs em', R, '×1', 'left:1450px;top:130px;font-size:180px');
    const big = h('div', 'disp abs', R, null, 'left:0;top:380px;width:1920px;text-align:center;font-size:124px;line-height:1.02');
    const bcs = split(big, 'Десять одинаковых ответов\n= *час твоей жизни*');
    const sub = h('div', 'mono abs', R, 'каждый день · вручную', 'left:0;top:690px;width:1920px;text-align:center;font-size:30px;color:var(--muted);letter-spacing:.2em');
    S.cue(4.4, 'impact', { v: .8 });
    return lt => {
      const dim = P(lt, 4.2, 4.6);
      bs.forEach(([b, t, rot]) => { const p = P(lt, t, t + .35, 'outBack'); op(b, clamp(p * 2) * (1 - .88 * dim)); b.style.transform = `scale(${lerp(.4, 1, clamp(p))}) rotate(${rot}deg)`; b.style.filter = dim ? `blur(${dim * 4}px)` : ''; });
      const n = bs.filter(([, t]) => lt >= t).length;
      cnt.textContent = '×' + Math.max(1, Math.min(10, n));
      op(cnt, P(lt, .2, .4) * (1 - dim)); tf(cnt, 0, 0, 1 + .08 * Math.max(0, 1 - ((lt - bs[Math.max(0, n - 1)][1]) / .15)));
      chars(bcs, lt, 4.4, { stagger: .018, dur: .6 });
      op(sub, P(lt, 5.4, 5.9));
    };
  });

  // ── 24–30 титул
  K.title(24, 6, { num: '02', label: '[ услуга 02 / 04 ]', name: 'Telegram-\nботы', size: 170, barY: 740,
    tagline: 'Бот записывает клиентов, пока ты работаешь. Не автоответчик с меню из трёх кнопок.', clip: 'cache/bg2', clipN: 181, tin: 'bars', td: .9 });

  // ── 30–40 врезка: футаж с роботом-помощником
  K.interlude(30, 10, { clip: 'cache/bg2', clipN: 181, rate: .6, clipOff: 0, text: 'Ты пьёшь кофе —\n*бот уже записал клиента*', size: 104, y: 700, kicker: '[ 24/7 · без выходных ]', tin: 'zoom', td: .8 });

  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // 1 · Ведёт диалог по шагам
  F(1, 40, { title: 'Ведёт диалог\nпо шагам', desc: 'Спрашивает по одному вопросу, запоминает ответы и доводит до записи. Передумал — можно вернуться назад.', tin: 'diag' }, (S, A) => {
    const ph = K.tgPhone(A, { x: 40, y: -10, s: .98, msgs: [
      { t: 1.3, side: 'out', html: 'Привет, хочу записаться', tm: '18:20' },
      { t: 2.6, side: 'in', html: 'Привет! На какую услугу? 👇', tm: '18:20' },
      { t: 2.9, kb: ['Массаж 60 мин', 'Массаж 90 мин', 'Растяжка', 'Консультация'], on: 0, onT: 4.4 },
      { t: 4.8, side: 'out', html: 'Массаж 60 мин', tm: '18:21' },
      { t: 6.1, side: 'in', html: 'Отлично. Как тебя зовут?', tm: '18:21' },
      { t: 7.4, side: 'out', html: 'Анна', tm: '18:21' },
      { t: 8.6, side: 'in', html: 'Анна, выбери удобное время 👇', tm: '18:21' },
    ] }, S);
    const st = K.steps(A, { x: 560, y: 180, gap: 46, steps: [[1.4, 'привет'], [4.5, 'услуга'], [7.5, 'имя'], [8.8, 'время'], [99, 'готово']] });
    return lt => { const p = P(lt, .5, 1.1, 'outExpo'); op(ph.el, p); ph.el.style.transform = `translateY(${lerp(80, 0, p)}px) scale(.98)`; ph(lt); st(lt); };
  });

  // 2 · Записывает на услугу + уведомление владельцу
  F(2, 52, { title: 'Записывает\nна услугу', desc: 'Показывает свободное время, подтверждает запись и сразу уведомляет тебя.', tin: 'push' }, (S, A) => {
    const ph = K.tgPhone(A, { x: 0, y: -10, s: .98, msgs: [
      { t: .2, side: 'in', html: 'Свободное время на этой неделе:', tm: '18:21' },
      { t: .4, kb: ['Чт 18:00', 'Чт 20:30', 'Пт 12:00', 'Пт 19:00'], on: 3, onT: 2.4 },
      { t: 2.8, side: 'out', html: 'Пт 19:00', tm: '18:22' },
      { t: 4.2, side: 'in', html: 'Записал! ✅<br><b>Пятница, 19:00</b> · массаж 60 мин — 40 €.<br>Напомню завтра вечером 👌', tm: '18:22' },
    ] }, S);
    const own = h('div', 'card hl', A, null, 'left:500px;top:120px;width:460px;padding:30px 32px');
    own.innerHTML = `<div class="label" style="font-size:16px;margin-bottom:14px">тебе · уведомление</div><div style="font-size:30px;font-weight:600;line-height:1.3">🔔 Новая запись</div><div style="font-size:24px;color:var(--muted);margin-top:8px;line-height:1.45">Анна · Массаж 60 мин<br>Пт, 19:00 · 40 €</div>`;
    const cal = h('div', 'card', A, null, 'left:500px;top:430px;width:460px;padding:26px 30px');
    h('div', 'label', cal, 'календарь · пятница', 'font-size:16px;margin-bottom:12px');
    const slots = ['12:00', '15:00', '17:00', '19:00', '20:30'].map((t, i) => h('div', 'row', cal, `<span class="mono" style="width:90px;color:var(--muted);font-size:20px">${t}</span><span class="sl" style="flex:1;height:44px;border-radius:8px;background:rgba(255,255,255,.04)"></span>`, 'margin:8px 0'));
    slots[1].querySelector('.sl').style.background = 'rgba(65,201,190,.25)';
    const target = slots[3].querySelector('.sl');
    target.innerHTML = '<span style="display:block;padding:9px 14px;font-size:20px;color:var(--ink);font-weight:600;white-space:nowrap;overflow:hidden">Анна · массаж 60</span>';
    S.cue(5, 'ping', { v: .6 }); S.cue(6.2, 'success', { v: .6 });
    return lt => {
      const p = P(lt, .3, .9, 'outExpo'); op(ph.el, p); ph(lt);
      const o1 = P(lt, 5, 5.5, 'outBack'); op(own, clamp(o1)); tf(own, lerp(80, 0, clamp(o1)), 0);
      const o2 = P(lt, 5.6, 6.1, 'outExpo'); op(cal, o2); tf(cal, lerp(80, 0, o2), 0);
      const f = P(lt, 6.2, 6.8, 'outExpo'); target.style.background = `rgba(18,226,154,${f})`; target.firstChild.style.opacity = f;
      target.style.clipPath = `inset(0 ${(1 - f) * 100}% 0 0)`;
    };
  });

  // 3 · Напоминает о визите
  F(3, 64, { title: 'Напоминает\nо визите', desc: 'За день и за час до записи бот пишет сам. Неявки падают без единого твоего действия.', tin: 'iris' }, (S, A) => {
    const tl = h('div', 'abs', A, null, 'left:0;top:40px;width:960px;height:150px');
    const base = h('div', 'abs', tl, null, 'left:40px;right:40px;top:60px;height:4px;background:var(--line-2)');
    const fill = h('div', 'abs', tl, null, 'left:40px;top:60px;height:4px;background:var(--em);box-shadow:0 0 16px var(--em)');
    const pts = [['запись', 'пн'], ['за день', 'чт 19:00'], ['за час', 'пт 18:00'], ['визит', 'пт 19:00']];
    const nodes = pts.map(([a, b], i) => {
      const x = 40 + i * 293;
      const n = h('div', 'abs', tl, null, `left:${x - 18}px;top:44px;width:36px;height:36px;border-radius:50%;border:3px solid var(--em);background:var(--ink)`);
      h('div', 'abs', tl, `<div style="font-size:24px;font-weight:600">${a}</div><div class="mono" style="font-size:18px;color:var(--muted)">${b}</div>`, `left:${x - 80}px;top:96px;width:160px;text-align:center`);
      return n;
    });
    const ph = K.tgPhone(A, { x: 40, y: 230, s: .7, msgs: [
      { t: 3.3, side: 'in', html: 'Напоминаю: завтра в 19:00 у тебя массаж 60 минут. Всё в силе?', tm: 'чт 19:00' },
      { t: 3.5, kb: ['Да, приду ✅', 'Нужно перенести'], on: 0, onT: 4.8 },
      { t: 5.2, side: 'out', html: 'Да, приду ✅', tm: 'чт 19:04' },
      { t: 6.6, side: 'in', html: 'Через час ждём! 📍 ул. Пирин 24, второй этаж', tm: 'пт 18:00' },
    ] }, S);
    const ch = h('div', 'card', A, null, 'left:440px;top:300px;width:520px;height:480px;padding:34px');
    h('div', 'label', ch, 'неявки', 'font-size:18px;margin-bottom:10px');
    const bA = h('div', 'abs', ch, null, 'left:80px;bottom:90px;width:130px;background:var(--red);opacity:.85');
    const bB = h('div', 'abs', ch, null, 'left:310px;bottom:90px;width:130px;background:var(--em)');
    h('div', 'abs mono', ch, 'без напоминаний', 'left:30px;bottom:40px;width:230px;text-align:center;font-size:18px;color:var(--muted)');
    h('div', 'abs mono', ch, 'с ботом', 'left:260px;bottom:40px;width:230px;text-align:center;font-size:18px;color:var(--em)');
    S.cue(8.2, 'hit', { v: .5 });
    return lt => {
      const tp = P(lt, .5, 1, 'outExpo'); op(tl, tp);
      const k = P(lt, 1.2, 7, 'lin');
      fill.style.width = (Ease.io(k) * 880) + 'px';
      nodes.forEach((n, i) => { const on = Ease.io(k) * 3 >= i - .01; n.style.background = on ? 'var(--em)' : 'var(--ink)'; n.style.boxShadow = on ? '0 0 20px var(--em)' : ''; });
      op(ph.el, P(lt, 2.6, 3)); ph(lt);
      op(ch, P(lt, 7.6, 8)); tf(ch, lerp(60, 0, P(lt, 7.6, 8.3, 'outExpo')), 0);
      bA.style.height = (P(lt, 7.9, 8.6, 'outExpo') * 280) + 'px';
      bB.style.height = (P(lt, 8.2, 8.9, 'outExpo') * 60) + 'px';
    };
  });

  // 4 · Ведёт базу клиентов
  F(4, 76, { title: 'Ведёт базу\nклиентов', desc: 'Каждый, кто написал боту, сохраняется: когда обращался, что заказывал, на что записан.', tin: 'up' }, (S, A) => {
    const panel = h('div', 'card', A, null, 'left:0;top:30px;width:960px;height:720px;padding:34px 36px');
    const top = h('div', 'row', panel, null, 'gap:16px;margin-bottom:22px');
    h('div', 'disp', top, 'Клиенты', 'font-size:42px');
    const search = h('div', 'mono', top, '', 'margin-left:auto;width:360px;height:52px;border:1px solid var(--line-2);padding:12px 16px;font-size:22px;color:var(--text)');
    const list = h('div', 'tbl', panel, null, 'position:relative;width:100%');
    const cols = [230, 250, 180, 200];
    const data = [['Ирина К.', 'Растяжка', '4 визита', 'ср 10:00'], ['Олег М.', 'Массаж 90', '2 визита', '—'], ['Анна С.', 'Массаж 60', '6 визитов', 'пт 19:00'], ['Мария Л.', 'Массаж 60', '1 визит', 'сб 12:00'], ['Дмитрий', 'Консультация', '3 визита', '—'], ['Катя В.', 'Растяжка', '8 визитов', 'вт 18:30']];
    const hr = h('div', 'tr', list); ['имя', 'услуга', 'история', 'запись'].forEach((v, i) => h('div', 'td th', hr, v, `width:${cols[i]}px`));
    const rows = data.map(d => { const r = h('div', 'tr', list); d.forEach((v, i) => h('div', 'td', r, v, `width:${cols[i]}px`)); return r; });
    const det = h('div', 'card hl abs', A, `<div class="row" style="gap:20px;margin-bottom:20px"><div class="tg-ava" style="width:76px;height:76px;font-family:var(--f-disp);font-size:34px;color:var(--ink)">А</div><div><div class="disp" style="font-size:44px">Анна С.</div><div class="mono" style="font-size:20px;color:var(--muted)">@anna_s · с марта</div></div></div>
      <div style="font-size:24px;line-height:1.75;color:var(--muted)">Визитов: <b style="color:var(--text)">6</b><br>Любимое: <b style="color:var(--text)">массаж 60 мин</b><br>Последний визит: <b style="color:var(--text)">2 октября</b><br>Ближайшая запись: <b style="color:var(--em)">пт, 19:00</b></div>`, 'left:470px;top:250px;width:470px;padding:34px');
    rows.forEach((_, i) => S.cue(1 + i * .15, 'tick', { v: .8 }));
    S.typeCues(3.2, 'Анна', 8, 1); S.cue(5.4, 'pop');
    return lt => {
      const pp = P(lt, .4, 1, 'outExpo'); op(panel, pp); tf(panel, 0, lerp(60, 0, pp));
      rows.forEach((r, i) => { const p = P(lt, 1 + i * .15, 1.5 + i * .15, 'outExpo'); op(r, p * (lt > 4.4 && i !== 2 ? 1 - .7 * P(lt, 4.4, 4.8) : 1)); tf(r, lerp(-40, 0, p), 0); });
      type(search, 'Анна', lt, 3.2, 8, lt > 2.9 && lt < 4.6);
      if (lt < 3.2) search.innerHTML = '<span style="color:var(--dim)">🔍 поиск</span>';
      rows[2].style.background = lt > 4.4 ? `rgba(18,226,154,${.2 * P(lt, 4.4, 4.8)})` : '';
      const dp = P(lt, 5.4, 6.1, 'outExpo'); op(det, dp); tf(det, lerp(80, 0, dp), 0);
    };
  });

  // 5 · Заявки в одном месте
  F(5, 88, { title: 'Заявки\nв одном месте', desc: 'Уведомление тебе и строка в таблице или календаре — что удобнее. Ничего не теряется в переписках.', tin: 'wipe' }, (S, A) => {
    const hub = h('div', 'abs center col', A, `<svg viewBox="0 0 76 76" width="80" height="80" class="logo-svg" style="overflow:visible">${E.LOGO}</svg><div class="mono" style="font-size:20px;margin-top:10px;color:var(--muted)">бот</div>`, 'left:80px;top:310px;width:220px;height:220px;border-radius:50%;border:2px solid var(--line-2);background:rgba(18,226,154,.06)');
    const tg = [['Тебе в Telegram', '🔔 Анна · массаж 60 · пт 19:00'], ['Google-таблица', '+ строка: Анна · 40 € · сайт'], ['Календарь', '▮ пт 19:00 — Анна']];
    const ys = [60, 340, 620];
    const svgL = E.svg(A, 960, 860, ys.map(y => `<path d="M300,420 C450,420 450,${y + 70} 560,${y + 70}" fill="none" stroke="rgba(18,226,154,.35)" stroke-width="3"/>`).join(''), 'left:0;top:0');
    const paths = [...svgL.querySelectorAll('path')];
    const cards = tg.map(([a, b], i) => h('div', 'card', A, `<div class="label" style="font-size:16px;margin-bottom:10px">${a}</div><div style="font-size:24px;line-height:1.35">${b}</div>`, `left:560px;top:${ys[i]}px;width:400px;height:140px;padding:24px 28px`));
    const dots = ys.map(() => h('div', 'abs', A, null, 'width:20px;height:20px;border-radius:50%;background:var(--em);box-shadow:0 0 22px 8px rgba(18,226,154,.6)'));
    const pulse = h('div', 'abs', A, null, 'border:3px solid var(--em);border-radius:50%');
    [0, 1, 2].forEach(i => { S.cue(2.2 + i * .9, 'whoosh', { d: .5, v: .3 }); S.cue(3 + i * .9, i === 0 ? 'ping' : 'pop', { v: .6 }); });
    S.cue(1.4, 'pop');
    return lt => {
      const hp = P(lt, .5, 1.1, 'outBack'); op(hub, clamp(hp)); hub.style.transform = `scale(${lerp(.5, 1, clamp(hp))})`;
      paths.forEach((p, i) => drawPath(p, P(lt, 1 + i * .15, 2 + i * .15, 'io')));
      cards.forEach((c, i) => { const p = P(lt, 1.2 + i * .15, 1.8 + i * .15, 'outExpo'); const lit = P(lt, 3 + i * .9, 3.3 + i * .9); op(c, p * (.45 + .55 * lit)); c.classList.toggle('hl', lt > 3 + i * .9); tf(c, lerp(60, 0, p), 0); });
      dots.forEach((d, i) => {
        const k = P(lt, 2.2 + i * .9, 3 + i * .9, 'io');
        show(d, k > 0 && k < 1);
        if (k > 0 && k < 1) { const pt = paths[i].getPointAtLength(k * paths[i].getTotalLength()); tf(d, pt.x - 10, pt.y - 10); }
      });
      const pk = ((lt - 2) % .9) / .9, R0 = 110 + pk * 80;
      Object.assign(pulse.style, { left: (190 - R0) + 'px', top: (420 - R0) + 'px', width: 2 * R0 + 'px', height: 2 * R0 + 'px', opacity: lt > 2 && lt < 5 ? (1 - pk) * .6 : 0 });
    };
  });

  // 6 · Услуги и цены меняешь сам
  F(6, 100, { title: 'Цены меняешь\nсам', desc: 'Простой способ обновить услуги и цены без программиста. Сохранил — бот уже показывает новое.', tin: 'bars', td: .8 }, (S, A) => {
    const adm = h('div', 'card', A, null, 'left:0;top:60px;width:520px;padding:32px 34px');
    h('div', 'label', adm, 'панель · услуги', 'font-size:16px;margin-bottom:18px');
    const sv = [['Массаж 60 мин', '40 €'], ['Массаж 90 мин', '55 €'], ['Растяжка', '25 €'], ['Консультация', '15 €']];
    const pr = sv.map(([a, b]) => { const r = h('div', 'row', adm, `<span style="font-size:26px;flex:1">${a}</span><span class="mono pv" style="font-size:26px;width:120px;height:52px;display:flex;align-items:center;justify-content:center;border:1px solid transparent">${b}</span>`, 'padding:12px 0;border-bottom:1px solid var(--line)'); return r.querySelector('.pv'); });
    const save = h('div', 'btn', adm, 'Сохранить', 'margin-top:24px;width:100%;font-size:24px');
    const toast = h('div', 'chip on abs', A, '✓ Сохранено · бот обновлён', 'left:60px;top:620px;font-size:24px;padding:14px 26px');
    const ph = K.tgPhone(A, { x: 570, y: 40, s: .82, msgs: [
      { t: .1, side: 'out', html: 'Сколько стоит массаж?', tm: '12:05' },
      { t: .2, side: 'in', html: 'Массаж 60 мин — <b class="price">40 €</b><br>Массаж 90 мин — 55 €', tm: '12:05' },
      { t: 6.6, side: 'out', html: 'А сейчас сколько?', tm: '12:30' },
      { t: 7.8, side: 'in', html: 'Массаж 60 мин — <b style="color:var(--em)">45 €</b><br>Массаж 90 мин — 55 €', tm: '12:30' },
    ] }, S);
    const cur = cursor(A, [[1.4, 300, 700], [2.2, 426, 164, 1], [4.6, 260, 490, 1], [5.4, 300, 580]], S);
    S.typeCues(2.9, '45', 6, 1); S.cue(4.9, 'success', { v: .6 });
    return lt => {
      const ap = P(lt, .4, 1, 'outExpo'); op(adm, ap); tf(adm, lerp(-60, 0, ap), 0);
      op(ph.el, P(lt, .6, 1.1)); ph(lt);
      const ed = lt > 2.2 && lt < 4.6;
      pr[0].style.borderColor = ed ? 'var(--em)' : 'transparent';
      pr[0].style.background = ed ? 'rgba(18,226,154,.08)' : '';
      if (lt < 2.5) pr[0].textContent = '40 €';
      else if (lt < 2.9) pr[0].innerHTML = '<span style="color:var(--em)">▍</span>';
      else { const n = type(pr[0], '45', lt, 2.9, 6, ed); if (!ed) pr[0].textContent = '45 €'; else if (n === 2) pr[0].innerHTML = '45 €<span style="color:var(--em)">▍</span>'; }
      save.style.background = lt > 4.6 && lt < 4.9 ? '#fff' : '';
      const tp = PIO(lt, 4.9, 7.5, .4, 'outBack'); op(toast, clamp(tp)); tf(toast, 0, lerp(30, 0, clamp(tp)));
      cur(lt);
    };
  });

  // ── 112–120 отзыв
  K.review(112, 8, { photo: '../../assets/rev-dasha-bot.jpg', name: 'Даша', role: 'Студия тренировок · бот записи',
    text: 'Клиент может самостоятельно записаться на тренировку и сразу произвести оплату, без лишней переписки. Для меня это значительно упростило работу, а для клиентов всё стало быстрее и понятнее.',
    result: 'Запись к тренеру занимает 30 секунд и проходит без его участия.', resultLabel: 'кейс · бот для тренера', resultT: 4.6, readEnd: 6.2, tin: 'iris' });

  // ── 120–126 цена
  K.price(120, 6, { price: 450, meta: ['срок 5–7 дней', 'сценарий под тебя', 'код твой'],
    limits: ['базовый бот: один бизнес, один язык', 'до пяти услуг и один календарь', 'оплата в боте и рассылки — отдельно', 'несколько специалистов — отдельно'],
    note: 'Отдаю инструкцию с видео-разбором: как менять тексты, смотреть заявки и запускать рассылку.' });

  K.outro(126, 10, { cta: 'Расскажи, как записываешь —\n*соберу сценарий бота*', sub: 'Смета за 24 часа. Без давления и продаж.', handle: 't.me/bontik911', switchT: 5.4 });

  E.ready();
})();
