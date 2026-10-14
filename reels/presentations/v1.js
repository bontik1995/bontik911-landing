/* Ролик 1 — «Сайты и лендинги». 2:16, 1920×1080, 30 к/с. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;
  const SITE = 'cache/site';

  E.init({
    duration: 136, seed: 11,
    hud: { from: 4, to: 126, code: 'SITE', section: '[ знакомо? ]', sections: [[4, '[ знакомо? ]'], [24, '[ 01 / сайты и лендинги ]'], [112, '[ отзыв клиента ]'], [120, '[ цена ]']] },
    music: { bpm: 120, key: 57, prog: 'epic', end: 134, arp: [0, 2, 1, 3, 2, 4, 1, 2],
      sections: [[0, 'intro'], [4, 'hook'], [22, 'build'], [24, 'main'], [56, 'main2'], [88, 'main'], [100, 'main2'], [112, 'break'], [118, 'build'], [120, 'main'], [126, 'outro']] },
  });

  // ── 0–4 заставка
  K.intro(0, 4, 'сайты · боты · автоматизация · ai-видео');

  // ── 4–16 хук: ссылка на Instagram вместо сайта
  K.hook(4, 12, [
    { t: .25, d: 3.6, text: 'Кидаешь клиенту\nссылку на *Instagram*', size: 128, w: 1050, y: 330, kicker: '[ знакомо? ]' },
    { t: 4, d: 3.8, text: 'и каждый раз\nнемного *неловко*', size: 128, w: 1050, y: 330 },
    { t: 8, d: 4.2, text: 'Серьёзный клиент\nсудит *по ссылке*', size: 128, w: 1050, y: 330 },
  ], { tin: 'zoom', td: .7, extra: (S, R) => {
    const box = h('div', 'abs col', R, null, 'left:1230px;top:300px;width:560px;gap:14px');
    const b1 = h('div', 'msg in', box, 'Скинь что-нибудь посмотреть 👀<span class="tm">23:12</span>', 'font-size:26px;max-width:100%');
    const b2 = h('div', 'msg out', box, '<span style="color:#8fd3ff">instagram.com/my.studio</span><span class="tm">23:14</span>', 'font-size:26px');
    const b3 = h('div', 'msg in', box, 'А сайт есть? Где цены посмотреть?<span class="tm">23:20</span>', 'font-size:26px;max-width:100%');
    const b4 = h('div', 'msg in', box, 'Ладно, подумаю…<span class="tm">23:31</span>', 'font-size:26px');
    const seen = h('div', 'mono', box, 'был(а) в сети недавно', 'font-size:20px;color:var(--dim);align-self:center;margin-top:10px');
    const bs = [[b1, .6], [b2, 2.0], [b3, 4.6], [b4, 8.4]];
    bs.forEach(([b, t]) => S.cue(t, 'ping', { v: .6 }));
    return lt => {
      bs.forEach(([b, t]) => { const p = P(lt, t, t + .5, 'outBack'); op(b, clamp(p * 2)); b.style.transform = `scale(${lerp(.6, 1, p)})`; b.style.display = lt < t - .01 ? 'none' : ''; });
      op(seen, P(lt, 9.5, 10)); seen.style.display = lt < 9.4 ? 'none' : '';
      tf(box, 0, 0, 1 - .03 * P(lt, 0, 12, 'lin'));
      op(box, 1 - P(lt, 11.3, 11.9));
    };
  } });

  // ── 16–24 проблема: конструктор грузится, клиент закрывает вкладку
  E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
    const top = h('div', 'disp abs', R, null, 'left:160px;top:150px;font-size:64px;width:1600px;color:var(--muted)');
    const tcs = split(top, 'Сайт на тяжёлом конструкторе грузится…');
    const br = h('div', 'browser', R, `<div class="bar"><i></i><i></i><i></i><div class="url">my-studio.site-builder.com</div></div><div class="vp"></div>`, 'left:160px;top:270px;width:1100px;height:620px');
    const vp = br.querySelector('.vp');
    const prog = h('div', 'abs', vp, null, 'left:0;top:0;height:5px;background:var(--amber)');
    const spin = h('div', 'abs', vp, null, 'left:510px;top:230px;width:80px;height:80px;border-radius:50%;border:7px solid rgba(255,255,255,.08);border-top-color:var(--amber)');
    const sk = [];
    [[60, 60, 420, 40], [60, 130, 760, 24], [60, 170, 680, 24], [60, 260, 300, 200], [400, 260, 300, 200], [740, 260, 300, 200]].forEach(([x, y, w, hh]) => sk.push(h('div', 'abs', vp, null, `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border-radius:8px;background:rgba(255,255,255,.05)`)));
    const timer = h('div', 'disp abs', R, '0,0 с', 'left:1340px;top:330px;font-size:230px;color:var(--text)');
    const tl = h('div', 'mono abs', R, 'загрузка', 'left:1350px;top:300px;font-size:24px;color:var(--muted);letter-spacing:.2em');
    const big = h('div', 'disp abs', R, null, 'left:160px;top:420px;width:1600px;font-size:150px;line-height:1');
    const bcs = split(big, 'Клиент ушёл\nна *четвёртой секунде*');
    const cur = cursor(R, [[1.0, 1500, 900], [3.6, 1240, 300], [4.15, 1236, 296, 1], [5, 1236, 296]], S);
    const x = h('div', 'abs center', R, '✕', 'left:1215px;top:278px;width:40px;height:36px;border-radius:6px;color:var(--muted);font-size:22px');
    S.cue(4.7, 'hit', { v: 1 });
    S.cue(.2, 'typing', { d: 1.2, v: .4 });
    return lt => {
      chars(tcs, lt, .1, { kind: 'fade', stagger: .02, out: 4.2 });
      const lp = Math.min(4.1, lt);
      prog.style.width = (Ease.out(clamp(lp / 9)) * 1100) + 'px';
      spin.style.transform = `rotate(${lt * 400}deg)`;
      sk.forEach((s, i) => op(s, .5 + .5 * Math.sin(lt * 4 - i)));
      timer.textContent = lp.toFixed(1).replace('.', ',') + ' с';
      timer.style.color = lp > 3 ? 'var(--red)' : 'var(--text)';
      tf(timer, 0, 0, 1 + .06 * PIO(lt, 3, 3.15, .05) + .06 * PIO(lt, 4, 4.15, .05));
      const gone = P(lt, 4.2, 4.7, 'inExpo');
      op(br, 1 - gone); tf(br, 0, gone * 60, 1 - gone * .2);
      op(timer, 1 - gone); op(tl, 1 - gone); op(x, 1 - gone);
      x.style.background = lt > 3.6 && lt < 4.2 ? 'rgba(255,90,78,.8)' : 'transparent'; x.style.color = lt > 3.6 ? '#fff' : 'var(--muted)';
      chars(bcs, lt, 4.75, { stagger: .025, dur: .6 });
      cur(lt);
    };
  });

  // ── 24–30 титул
  K.title(24, 6, { num: '01', label: '[ услуга 01 / 04 ]', name: 'Сайты\nи лендинги', size: 170, barY: 740,
    tagline: 'Сайт, на который не стыдно вести клиента. Не конструктор и не шаблон — собираю вручную.', img: `${SITE}/desktop_top.jpg`, tin: 'bars', td: .9 });

  // ── 30–40 витрина: настоящий лендинг в браузере и телефоне
  E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:130px');
    const ttl = h('div', 'disp abs', R, null, 'left:160px;top:170px;font-size:72px');
    const tcs = split(ttl, 'Вот так выглядит *сайт вручную*');
    const persp = h('div', 'abs', R, null, 'left:0;top:0;width:1920px;height:1080px;perspective:2200px');
    const br = h('div', 'browser', persp, `<div class="bar"><i></i><i></i><i></i><div class="url">bontik911.vercel.app</div></div><div class="vp"></div>`, 'left:160px;top:300px;width:1180px;height:700px;transform-origin:left center');
    const im = h('img', null, br.querySelector('.vp'), null, 'position:absolute;left:0;top:0;width:1180px');
    im.src = `${SITE}/desktop_full.jpg`;
    const ph = h('div', 'phone', persp, '<div class="notch"></div><div class="scr"></div>', 'left:1440px;top:250px;transform-origin:right center');
    const mim = h('img', null, ph.querySelector('.scr'), null, 'position:absolute;left:0;top:0;width:398px');
    mim.src = `${SITE}/mobile_full.jpg`;
    const tags = ['один файл', 'без конструктора', '4 языка', 'анимация при скролле'].map((t, i) => h('div', 'chip abs', R, t, `left:${160 + i * 0}px;top:0;visibility:hidden`));
    S.cue(1.2, 'swell', { d: 1.2 });
    return lt => {
      scramble(lab, '[ так выглядит мой лендинг ]', lt, .2, .6);
      chars(tcs, lt, .3, { stagger: .02 });
      const e = P(lt, 0, 3, 'outExpo');
      br.style.transform = `rotateY(${lerp(25, 9, e)}deg) rotateX(${lerp(8, 3, e)}deg) translateZ(${lerp(-300, 0, e)}px)`;
      ph.style.transform = `rotateY(${lerp(-35, -12, e)}deg) translateZ(${lerp(-400, 0, e)}px) scale(.82)`;
      // плавная прокрутка с паузами на блоках
      const sp = Ease.io(P(lt, 1.2, 4.2, 'lin')) * .38 + Ease.io(P(lt, 5, 9.6, 'lin')) * .5;
      tf(im, 0, -sp * (im.naturalHeight * 1180 / 1440 - 648));
      const mp = Ease.io(P(lt, 1.5, 9.6, 'lin'));
      tf(mim, 0, -mp * 0.42 * (mim.naturalHeight * 398 / 780 - 820));
      tags.forEach((t, i) => {
        const a = 2 + i * 1.6, p = PIO(lt, a, a + 2.6, .4, 'outBack');
        show(t, lt > a - .1 && lt < a + 3.1);
        Object.assign(t.style, { left: [1080, 1120, 1000, 1060][i] + 'px', top: [420, 560, 700, 840][i] + 'px', opacity: clamp(p) });
        t.style.transform = `scale(${lerp(.6, 1, clamp(p))})`;
        if (i === 0) {} // метки идут по одной
      });
    };
  });
  [32, 33.6, 35.2, 36.8].forEach(t => E.CUES.push({ t, type: 'pop', v: .5 }));

  // ── Шесть возможностей
  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // 1 · Открывается мгновенно — гонка загрузки
  F(1, 40, { title: 'Открывается\nмгновенно', desc: 'Одна страница без тяжёлых движков. Никто не уходит на четвёртой секунде.', tin: 'diag' }, (S, A) => {
    const mk = (y, label, url) => {
      const c = h('div', 'browser', A, `<div class="bar"><i></i><i></i><i></i><div class="url">${url}</div></div><div class="vp"></div>`, `left:0;top:${y}px;width:960px;height:370px`);
      const vp = c.querySelector('.vp');
      const pr = h('div', 'abs', vp, null, 'left:0;top:0;height:5px');
      const lb = h('div', 'chip abs', A, label, `left:20px;top:${y - 58}px`);
      const tm = h('div', 'disp abs', A, '0,0 с', `left:770px;top:${y - 70}px;font-size:56px;width:190px;text-align:right`);
      const sk = [[40, 40, 360, 30], [40, 90, 600, 18], [40, 124, 520, 18], [40, 180, 260, 120], [330, 180, 260, 120], [620, 180, 260, 120]].map(([x, yy, w, hh]) => h('div', 'abs', vp, null, `left:${x}px;top:${yy}px;width:${w}px;height:${hh}px;border-radius:6px;background:rgba(255,255,255,.05)`));
      return { c, vp, pr, lb, tm, sk };
    };
    const slow = mk(70, 'конструктор', 'site-builder.com/my-studio');
    const fast = mk(530, '<span style="color:var(--em)">●</span> bontik911 · один файл', 'my-studio.com');
    fast.lb.classList.add('on');
    const shot = h('img', null, fast.vp, null, 'position:absolute;left:0;top:0;width:960px;opacity:0');
    shot.src = `${SITE}/desktop_top.jpg`;
    const stamp = h('div', 'disp abs center', A, 'вкладку закрыли', 'left:260px;top:200px;width:440px;height:100px;border:6px solid var(--red);color:var(--red);font-size:52px;transform:rotate(-8deg);opacity:0');
    S.cue(2.4, 'success'); S.cue(5.6, 'hit', { v: .7 });
    return lt => {
      const tS = clamp(lt - 1.4, 0, 4.2), tF = clamp(lt - 1.4, 0, .9);
      slow.pr.style.cssText += `;width:${Ease.out(clamp(tS / 9)) * 960}px;background:var(--amber)`;
      fast.pr.style.cssText += `;width:${Ease.io(clamp(tF / .9)) * 960}px;background:var(--em)`;
      slow.tm.textContent = tS.toFixed(1).replace('.', ',') + ' с'; slow.tm.style.color = tS > 3 ? 'var(--red)' : 'var(--text)';
      fast.tm.textContent = tF.toFixed(1).replace('.', ',') + ' с'; fast.tm.style.color = 'var(--em)';
      slow.sk.forEach((s, i) => op(s, .5 + .5 * Math.sin(lt * 4 - i)));
      fast.sk.forEach(s => op(s, 1 - P(lt, 2.3, 2.5)));
      op(shot, P(lt, 2.3, 2.7)); tf(shot, 0, lerp(20, 0, P(lt, 2.3, 3, 'outExpo')));
      const sp = P(lt, 5.6, 6, 'outBack2'); op(stamp, clamp(sp)); stamp.style.transform = `rotate(-8deg) scale(${lerp(2, 1, clamp(sp))})`;
      op(slow.c, 1 - .55 * P(lt, 5.6, 6));
      [slow, fast].forEach((b, i) => { const p = P(lt, .6 + i * .2, 1.3 + i * .2, 'outExpo'); op(b.lb, p); op(b.tm, p); if (!(i === 0 && lt > 5.6)) op(b.c, p); tf(b.c, lerp(120, 0, p), 0); });
    };
  });

  // 2 · Телефон = компьютер — браузер превращается в телефон
  F(2, 52, { title: 'Телефон\n= компьютер', desc: '80% клиентов зайдут с телефона. Проверяю на реальных устройствах, а не только в браузере.', tin: 'push' }, (S, A) => {
    const dev = h('div', 'abs', A, null, 'overflow:hidden;background:#0b0f0e;box-shadow:0 30px 100px rgba(0,0,0,.6),0 0 0 2px #26332f');
    const d1 = h('img', null, dev, null, 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;object-position:left top');
    d1.src = `${SITE}/desktop_top.jpg`;
    const d2 = h('img', null, dev, null, 'position:absolute;left:0;top:0;width:100%;object-position:left top;opacity:0');
    d2.src = `${SITE}/mobile_top.jpg`;
    const ring = E.svg(A, 360, 360, `<circle cx="180" cy="180" r="150" fill="none" stroke="rgba(65,201,190,.14)" stroke-width="26"/><circle class="arc" cx="180" cy="180" r="150" fill="none" stroke="#12E29A" stroke-width="26" stroke-linecap="round" transform="rotate(-90 180 180)"/>`, 'left:560px;top:120px');
    const arc = ring.querySelector('.arc');
    const pct = h('div', 'disp abs center', A, '0%', 'left:560px;top:120px;width:360px;height:360px;font-size:110px');
    const cap = h('div', 'abs', A, 'клиентов открывают<br>сайт с телефона', 'left:580px;top:510px;width:340px;font-size:28px;line-height:1.3;color:var(--muted);text-align:center');
    const devs = ['iPhone', 'Android', 'iPad', 'ноутбук'].map((t, i) => h('div', 'chip abs', A, '<span style="color:var(--em)">✓</span> ' + t, `left:${560 + (i % 2) * 190}px;top:${640 + Math.floor(i / 2) * 70}px`));
    S.cue(3, 'swell', { d: .9 }); S.cue(5.5, 'impact', { v: .5 }); devs.forEach((_, i) => S.cue(7 + i * .35, 'pop', { v: .5 }));
    return lt => {
      const m = P(lt, 3, 4.4, 'ioExpo');
      const w = lerp(940, 340, m), hh = lerp(560, 720, m), x = lerp(10, 120, m), y = lerp(150, 70, m), r = lerp(14, 48, m);
      Object.assign(dev.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: hh + 'px', borderRadius: r + 'px', border: `${lerp(0, 12, m)}px solid #0b0f0e` });
      op(d1, 1 - P(lt, 3.6, 4.2)); op(d2, P(lt, 3.6, 4.2));
      const ip = P(lt, .6, 1.2, 'outExpo'); op(dev, ip); tf(dev, 0, lerp(80, 0, ip));
      const rp = P(lt, 5, 6.6, 'outQuint') * .8;
      drawPath(arc, rp); op(ring, P(lt, 4.6, 5)); op(pct, P(lt, 4.6, 5)); op(cap, P(lt, 5.2, 5.8));
      pct.textContent = Math.round(rp * 100) + '%';
      devs.forEach((d, i) => { const p = P(lt, 7 + i * .35, 7.5 + i * .35, 'outBack'); op(d, clamp(p)); d.style.transform = `scale(${lerp(.5, 1, clamp(p))})`; });
    };
  });

  // 3 · Языковые версии — заголовок меняет язык
  F(3, 64, { title: 'Языковые\nверсии', desc: 'UA · RU · EN · DE по твоим готовым переводам — один сайт вместо четырёх.', chip: 'от 100 € за язык', tin: 'iris' }, (S, A) => {
    const card = h('div', 'card', A, null, 'left:0;top:110px;width:960px;height:600px;padding:50px 56px');
    const sw = h('div', 'row abs', card, null, 'left:56px;top:46px;gap:8px');
    const L = ['RU', 'UA', 'EN', 'DE'];
    const chipsL = L.map(l => h('div', 'chip', sw, l, 'padding:8px 18px;font-size:20px'));
    h('div', 'label abs', card, 'bontik911 · hero', 'right:56px;top:58px;font-size:16px;color:var(--muted)');
    const texts = ['Пока ты спишь,\nклиент уходит *к другому*', 'Поки ти спиш,\nклієнт іде *до іншого*', 'While you sleep,\nyour client *goes elsewhere*', 'Während Sie schlafen,\ngeht Ihr Kunde *zur Konkurrenz*'];
    const heads = texts.map(t => { const el = h('div', 'disp abs', card, null, 'left:56px;top:150px;width:860px;font-size:82px;line-height:1.02'); return split(el, t); });
    const sub = h('div', 'abs', card, null, 'left:56px;top:400px;width:820px;font-size:26px;line-height:1.4;color:var(--muted)');
    const subs = ['Заявка приходит в 23:40. Ты открываешь телефон в 9 утра…', 'Заявка приходить о 23:40. Ти відкриваєш телефон о 9 ранку…', 'The enquiry lands at 23:40. You pick up your phone at 9 a.m.…', 'Die Anfrage kommt um 23:40. Sie schauen um 9 Uhr aufs Handy…'];
    const btn = h('div', 'btn abs', card, '→', 'left:56px;top:490px;font-size:26px;padding:14px 30px');
    const T = [1.2, 3.6, 6.0, 8.4];
    const cur = cursor(A, [[2.6, 400, 820], [3.25, 160, 176, 1], [5.65, 232, 176, 1], [8.05, 304, 176, 1], [9.5, 304, 176]], S);
    T.forEach(t => S.cue(t, 'whoosh', { d: .4, v: .4 }));
    return lt => {
      const cp = P(lt, .5, 1.1, 'outExpo'); op(card, cp); tf(card, 0, lerp(60, 0, cp));
      let cur_i = 0; T.forEach((t, i) => { if (lt >= t - .2) cur_i = i; });
      heads.forEach((cs, i) => chars(cs, lt, T[i], { kind: 'flip', stagger: .012, dur: .5, out: i < 3 ? T[i + 1] - .45 : null, outStagger: .004, outDur: .3 }));
      chipsL.forEach((c, i) => c.classList.toggle('on', i === cur_i));
      sub.textContent = subs[cur_i]; op(sub, PIO(lt, T[cur_i] + .3, cur_i < 3 ? T[cur_i + 1] - .5 : 99, .3));
      cur(lt);
    };
  });

  // 4 · Заявки в Telegram — форма → уведомление → таблица
  F(4, 76, { title: 'Заявки\nв Telegram', desc: 'Форма отправлена — уведомление у тебя за секунду. Копия падает в Google-таблицу.', tin: 'up' }, (S, A) => {
    const form = h('div', 'card', A, null, 'left:0;top:20px;width:470px;height:520px;padding:40px');
    h('div', 'disp', form, 'Записаться', 'font-size:44px;margin-bottom:26px');
    const field = (lab) => { h('div', 'mono', form, lab, 'font-size:16px;color:var(--muted);letter-spacing:.12em;margin:14px 0 8px'); return h('div', null, form, '', 'height:56px;border:1px solid var(--line-2);padding:14px 16px;font-size:24px;background:rgba(0,0,0,.25)'); };
    const f1 = field('ИМЯ'), f2 = field('ТЕЛЕФОН'), f3 = field('УСЛУГА');
    const sb = h('div', 'btn', form, 'Отправить заявку', 'margin-top:28px;width:100%;font-size:24px');
    const ph = h('div', 'phone', A, '<div class="notch"></div><div class="scr"></div>', 'left:640px;top:-40px;transform:scale(.68);transform-origin:top left');
    const scr = ph.querySelector('.scr');
    h('div', 'abs', scr, null, 'inset:0;background:radial-gradient(circle at 50% 30%,#123a30,#06120e)');
    h('div', 'disp abs', scr, '23:41', 'left:0;right:0;top:120px;text-align:center;font-size:110px;font-weight:500');
    const toast = h('div', 'toast', scr, `<div class="tg-ava" style="width:56px;height:56px;background:var(--tg)"><svg width="28" height="28" viewBox="0 0 24 24"><path fill="#fff" d="M2 11.5 21 4l-3 16-6-4.5-3 3v-5l9-8-11 6.5z"/></svg></div><div><b>Новая заявка · сайт</b><small>Анна · Массаж 60 мин · +48 512…</small></div>`, 'left:14px;right:14px;top:330px');
    const dot = h('div', 'abs', A, null, 'width:26px;height:26px;border-radius:50%;background:var(--em);box-shadow:0 0 30px 10px rgba(18,226,154,.6)');
    const tb = h('div', 'tbl card', A, null, 'left:0;top:600px;width:960px;padding:10px 0');
    const cols = [200, 230, 220, 140, 170];
    const row = (vals, cls = '') => { const r = h('div', 'tr ' + cls, tb); vals.forEach((v, i) => h('div', 'td', r, v, `width:${cols[i]}px`)); return r; };
    row(['имя', 'телефон', 'услуга', 'откуда', 'время'], 'th').querySelectorAll('.td').forEach(e => e.classList.add('th'));
    row(['Олег', '+48 601…', 'Массаж 90', 'сайт', '19:02']);
    row(['Ирина', '+48 733…', 'Растяжка', 'бот', '21:15']);
    const nr = row(['Анна', '+48 512…', 'Массаж 60', 'сайт', '23:41']);
    S.typeCues(1.6, 'Анна', 12, 1); S.typeCues(2.4, '+48 512 340 204', 18, 2); S.cue(3.8, 'pop');
    S.cue(5.6, 'ping'); S.cue(7.3, 'success', { v: .7 });
    const cur = cursor(A, [[1.0, 300, 700], [1.4, 200, 210, 1], [2.25, 200, 308, 1], [3.6, 200, 406, 1], [4.4, 235, 496, 1], [5, 330, 600]], S);
    return lt => {
      const fp = P(lt, .5, 1.1, 'outExpo'); op(form, fp); tf(form, lerp(-60, 0, fp), 0);
      type(f1, 'Анна', lt, 1.6, 12, lt < 2.3 && lt > 1.4);
      type(f2, '+48 512 340 204', lt, 2.4, 18, lt < 3.5 && lt > 2.25);
      f3.textContent = lt > 3.8 ? 'Массаж 60 мин  ▾' : '';
      const sent = lt > 4.45;
      sb.textContent = sent ? '✓ Отправлено' : 'Отправить заявку';
      const pp = P(lt, .8, 1.4, 'outExpo'); op(ph, pp);
      const fl = P(lt, 4.5, 5.5, 'io');
      show(dot, lt > 4.5 && lt < 5.6);
      const x = lerp(235, 790, fl), y = lerp(497, 260, fl) - Math.sin(fl * Math.PI) * 220;
      tf(dot, x - 13, y - 13, 1 + Math.sin(fl * Math.PI) * .6);
      const tp = P(lt, 5.5, 6.1, 'outBack'); op(toast, clamp(tp * 2)); tf(toast, 0, lerp(-80, 0, tp), lerp(.8, 1, clamp(tp)));
      const tbp = P(lt, 6.6, 7.2, 'outExpo'); op(tb, tbp); tf(tb, 0, lerp(60, 0, tbp));
      const rp = P(lt, 7.2, 7.7, 'outExpo'); op(nr, rp); nr.style.background = `rgba(18,226,154,${.18 * rp * (1 - P(lt, 9, 11))})`; tf(nr, lerp(-40, 0, rp), 0);
      cur(lt);
    };
  });

  // 5 · Запись прямо на сайте — календарь
  F(5, 88, { title: 'Запись прямо\nна сайте', desc: 'Клиент выбирает время сам — без переписки «а когда вам удобно?».', tin: 'wipe' }, (S, A) => {
    const cal = h('div', 'card', A, null, 'left:0;top:40px;width:560px;height:620px;padding:36px 40px');
    h('div', 'row', cal, '<span class="disp" style="font-size:40px">Октябрь 2026</span><span class="mono" style="margin-left:auto;color:var(--muted);font-size:22px">‹ ›</span>', 'margin-bottom:24px');
    const grid = h('div', null, cal, null, 'display:grid;grid-template-columns:repeat(7,1fr);gap:8px');
    ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'].forEach(d => h('div', 'mono center', grid, d, 'font-size:18px;color:var(--muted);height:36px'));
    const cells = {};
    for (let i = 0; i < 3; i++) h('div', null, grid);
    for (let d = 1; d <= 31; d++) {
      const off = d < 13;
      cells[d] = h('div', 'center', grid, d, `height:60px;font-size:24px;font-family:var(--f-mono);border-radius:10px;${off ? 'color:var(--dim)' : 'background:rgba(18,226,154,.07)'}`);
    }
    const slots = h('div', 'abs', A, null, 'left:600px;top:40px;width:360px');
    h('div', 'label', slots, 'пт, 16 октября', 'margin-bottom:20px');
    const times = ['10:00', '12:30', '15:00', '18:00', '19:30'];
    const sl = times.map(t => h('div', 'chip', slots, t, 'display:flex;justify-content:center;margin-bottom:14px;font-size:26px;padding:16px'));
    const go = h('div', 'btn', slots, 'Записаться', 'width:100%;margin-top:16px');
    const ok = h('div', 'card hl abs', A, `<div style="font-size:64px;color:var(--em);line-height:1">✓</div><div class="disp" style="font-size:44px;margin:14px 0 8px">Вы записаны</div><div style="font-size:26px;color:var(--muted);line-height:1.4">Пятница, 16 октября · 18:00<br>Массаж 60 мин · напомним за день</div>`, 'left:200px;top:220px;width:560px;padding:40px 44px');
    const chat = h('div', 'msg in abs', A, 'А когда вам удобно? 🙂', 'left:20px;top:720px;font-size:26px');
    const strike = h('div', 'abs', A, null, 'left:10px;top:746px;height:5px;background:var(--red)');
    const cur = cursor(A, [[1.2, 500, 760], [2.2, 350, 350, 1], [3.4, 780, 350, 1], [4.6, 780, 523, 1], [5.6, 780, 560], [6.2, 600, 420]], S);
    // день 16 = пятница, колонка 4, строка 3
    S.cue(6.4, 'success'); S.cue(8.6, 'hit', { v: .5 });
    return lt => {
      const cp = P(lt, .5, 1.1, 'outExpo'); op(cal, cp); tf(cal, 0, lerp(60, 0, cp));
      cells[16].style.background = lt > 2.2 ? 'var(--em)' : 'rgba(18,226,154,.07)'; cells[16].style.color = lt > 2.2 ? 'var(--ink)' : '';
      sl.forEach((s, i) => { const p = P(lt, 2.4 + i * .08, 2.9 + i * .08, 'outExpo'); op(s, p); tf(s, lerp(40, 0, p), 0); s.classList.toggle('on', i === (lt > 3.4 && lt < 4.6 ? 3 : -1) || (i === 3 && lt > 3.4)); });
      op(slots.firstChild, P(lt, 2.3, 2.6)); op(go, P(lt, 3.6, 4)); go.style.background = lt > 4.6 ? '#fff' : '';
      const okp = P(lt, 6.2, 6.8, 'outBack'); op(ok, clamp(okp)); ok.style.transform = `scale(${lerp(.7, 1, clamp(okp))})`;
      op(cal, cp * (1 - .7 * P(lt, 6.2, 6.6))); op(slots, 1 - .7 * P(lt, 6.2, 6.6));
      const chp = P(lt, 7.4, 7.9, 'outBack'); op(chat, clamp(chp)); chat.style.transform = `scale(${lerp(.7, 1, clamp(chp))})`;
      strike.style.width = (P(lt, 8.5, 8.9, 'outExpo') * 340) + 'px';
      op(chat, clamp(chp) * (1 - .5 * P(lt, 8.6, 9)));
      cur(lt);
    };
  });

  // 6 · Готов к рекламе — аналитика и событие заявки
  F(6, 100, { title: 'Готов\nк рекламе', desc: 'Аналитика с событием отправки заявки — видно, что реклама сработала, а не «вроде работает».', tin: 'bars', td: .8 }, (S, A) => {
    const dash = h('div', 'card', A, null, 'left:0;top:40px;width:960px;height:640px');
    h('div', 'label abs', dash, 'аналитика · 14 дней', 'left:40px;top:34px;font-size:18px');
    const k = [['визиты', 1284], ['заявки', 37], ['из рекламы', 21]];
    const kp = k.map(([l, v], i) => { const b = h('div', 'abs', dash, `<div class="mono" style="font-size:18px;color:var(--muted);letter-spacing:.1em">${l}</div><div class="disp num" style="font-size:72px;margin-top:6px">0</div>`, `left:${40 + i * 300}px;top:80px`); return [b, b.querySelector('.num'), v]; });
    const ch = E.svg(dash, 880, 300, `<defs><linearGradient id="g1" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#12E29A" stop-opacity=".35"/><stop offset="1" stop-color="#12E29A" stop-opacity="0"/></linearGradient></defs>
      <g stroke="rgba(65,201,190,.1)">${[0, 1, 2, 3].map(i => `<line x1="0" x2="880" y1="${30 + i * 80}" y2="${30 + i * 80}"/>`).join('')}</g>
      <path class="area" fill="url(#g1)"/><path class="ln" fill="none" stroke="#12E29A" stroke-width="5" stroke-linejoin="round"/>`, 'left:40px;top:250px');
    const pts = []; for (let i = 0; i < 14; i++) pts.push([i * 880 / 13, 260 - (40 + i * 13 + 30 * Math.sin(i * 1.3) + rnd(i) * 30)]);
    const dP = 'M' + pts.map(p => p.join(',')).join(' L');
    ch.querySelector('.ln').setAttribute('d', dP);
    ch.querySelector('.area').setAttribute('d', dP + ' L880,300 L0,300 Z');
    const lnEl = ch.querySelector('.ln'), arEl = ch.querySelector('.area');
    const feed = h('div', 'abs col', A, null, 'left:560px;top:720px;width:400px;gap:10px');
    const ev = ['page_view', 'scroll_75%', 'form_submit ✓'].map((e, i) => h('div', 'mono', feed, `<span style="color:${i === 2 ? 'var(--em)' : 'var(--muted)'}">● </span>${e}`, `font-size:24px;${i === 2 ? 'color:var(--em)' : ''}`));
    const pix = ['Google Analytics', 'Meta Pixel'].map((t, i) => h('div', 'chip abs', A, '<span style="color:var(--em)">✓</span> ' + t, `left:${i * 290}px;top:740px`));
    ev.forEach((_, i) => S.cue(6 + i * .7, i === 2 ? 'success' : 'tick', { v: 1 }));
    pix.forEach((_, i) => S.cue(4.6 + i * .3, 'pop'));
    return lt => {
      const dp = P(lt, .5, 1.1, 'outExpo'); op(dash, dp); tf(dash, 0, lerp(60, 0, dp));
      kp.forEach(([b, n, v], i) => count(n, lt, 1.2 + i * .2, 3.6 + i * .2, 0, v));
      drawPath(lnEl, P(lt, 1.2, 3.8, 'io')); op(arEl, P(lt, 2.5, 4));
      pix.forEach((p, i) => { const q = P(lt, 4.6 + i * .3, 5.1 + i * .3, 'outBack'); op(p, clamp(q)); p.style.transform = `scale(${lerp(.5, 1, clamp(q))})`; });
      ev.forEach((e, i) => { const q = P(lt, 6 + i * .7, 6.4 + i * .7, 'outExpo'); op(e, q); tf(e, lerp(30, 0, q), 0); });
    };
  });

  // ── 112–120 отзыв
  K.review(112, 8, { photo: '../../assets/rev-dmitry.jpg', name: 'Дмитрий', role: 'Recovery Studio · массаж, Варшава',
    text: 'Всё понятно, удобно и без лишней информации — и сразу можно перейти к записи. Клиенты уже несколько раз отдельно говорили, что сайт выглядит профессионально.',
    result: 'Клиент выбирает время сам — переписка «когда вам удобно» ушла целиком.', resultT: 4.6, readEnd: 6, tin: 'iris' });

  // ── 120–126 цена
  K.price(120, 6, { price: 590, meta: ['срок 5–7 дней', 'концепт за 2 дня', 'код твой'], limitsTitle: 'не делаю',
    limits: ['магазины на 500 товаров', 'личные кабинеты', 'SEO-продвижение', 'правки чужого сайта на конструкторе'],
    note: 'Хостинг бесплатный. Из расходов — только домен, около 12 € в год, на твоё имя.' });

  // ── 126–136 финал
  K.outro(126, 10, { cta: 'Опиши задачу —\nпришлю *план и точную цену*', sub: 'Смета за 24 часа. Без давления и продаж.', handle: 't.me/bontik911', switchT: 5.4 });

  E.ready();
})();
