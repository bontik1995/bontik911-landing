/* Разбор скила 3 — taste-skill. 2:16, 1920×1080, 30 к/с.
   С window.SHORT (s3s.html) — короткая версия на 40 секунд из тех же демо. */
(function () {
  const { W, H, P, PIO, Ease, h, tf, op, show, split, chars, scramble, type, count, lerp, clamp, rnd, cursor, drawPath } = E;

  E.init(window.SHORT ? { duration: 40, seed: 53, hud: { from: .2, to: 33.6, code: 'SKILL 03', section: '[ taste-skill за 40 секунд ]' } } : {
    duration: 136, seed: 53,
    hud: { from: 4, to: 126, code: 'SKILL 03', section: '[ проблема ]', sections: [[4, '[ проблема ]'], [24, '[ скил 03 / 05 · taste-skill ]'], [112, '[ в чём силён ]'], [120, '[ как вызвать ]']] },
    music: { bpm: 120, key: 62, prog: 'dream', end: 134 },
  });

  // ── Макет лендинга 640×400: слой A — типичный «ИИ-дизайн», слой B — со вкусом.
  // set({bg, hero, cards, btn}) — каждая часть от 0 (шаблон) до 1 (исправлено)
  function mock(parent, x, y, s = 1) {
    const outer = h('div', 'abs', parent, null, `left:${x}px;top:${y}px;width:${640 * s}px;height:${400 * s}px`);
    const m = h('div', 'abs', outer, null, `left:0;top:0;width:640px;height:400px;transform:scale(${s});transform-origin:0 0;overflow:hidden;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.5);font-family:var(--f-body)`);
    const bgA = h('div', 'full', m, null, 'background:linear-gradient(135deg,#7B5CFF,#C04DFF 60%,#FF6FD8)');
    const bgB = h('div', 'full', m, null, 'background:linear-gradient(#0E1311,#0E1311),#0E1311;background-image:linear-gradient(rgba(65,201,190,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(65,201,190,.06) 1px,transparent 1px);background-size:40px 40px;background-color:#0E1311');
    const navA = h('div', 'abs', m, '✨ Studio &nbsp;·&nbsp; Услуги &nbsp;·&nbsp; Цены &nbsp;·&nbsp; Контакты', 'left:0;right:0;top:18px;text-align:center;font-size:13px;color:rgba(255,255,255,.9)');
    const navB = h('div', 'abs', m, '<b style="font-family:var(--f-disp);font-size:16px;letter-spacing:.04em">CUT/LAB</b><span style="float:right;font-family:var(--f-mono);font-size:11px;color:#8FA9A1">работы · цены · контакт</span>', 'left:26px;right:26px;top:18px;color:#E8F5F0');
    const heroA = h('div', 'abs', m, `<div style="font-size:34px;font-weight:700;color:#fff;line-height:1.15">Революция в вашем<br>монтаже 🚀</div><div style="font-size:14px;color:rgba(255,255,255,.85);margin-top:10px">Мы делаем видео быстро — качественно — надёжно</div><div style="display:inline-block;margin-top:16px;padding:10px 26px;border-radius:999px;background:linear-gradient(90deg,#FF6FD8,#7B5CFF);color:#fff;font-size:14px;font-weight:600">Начать сейчас ✨</div>`, 'left:0;right:0;top:66px;text-align:center');
    const heroB = h('div', 'abs', m, `<div style="font-family:var(--f-mono);font-size:11px;color:#12E29A;letter-spacing:.14em">[ МОНТАЖ ДЛЯ YOUTUBE ]</div><div style="font-family:var(--f-disp);font-weight:700;text-transform:uppercase;font-size:44px;line-height:.98;color:#E8F5F0;margin-top:10px">Монтаж,<br>который<br>досматривают</div>`, 'left:26px;top:62px;width:330px');
    const img = h('div', 'abs', m, null, 'left:372px;top:56px;width:242px;height:200px;border-radius:4px;background:url(cache/hero/f_0330.jpg) center/cover');
    const btnB = h('div', 'abs', m, 'Обсудить ролик →', 'left:26px;top:232px;padding:10px 18px;background:#12E29A;color:#04100C;font-family:var(--f-disp);font-weight:600;font-size:14px;text-transform:uppercase;letter-spacing:.04em');
    const cardsA = h('div', 'abs', m, null, 'left:40px;right:40px;top:262px;display:flex;gap:16px');
    [['🚀', 'Быстро'], ['✨', 'Красиво'], ['💡', 'Умно']].forEach(([e, t]) => h('div', null, cardsA, `<div style="font-size:26px">${e}</div><div style="font-weight:700;font-size:15px;margin-top:6px">${t}</div><div style="font-size:11px;color:#666;margin-top:4px">Лучшее решение для вашего бизнеса</div>`, 'flex:1;background:#fff;border-radius:16px;padding:14px;text-align:center;color:#222;box-shadow:0 10px 30px rgba(0,0,0,.15)'));
    const cardsB = h('div', 'abs', m, null, 'left:26px;right:26px;top:290px;display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px');
    [['48 ч', 'первая версия'], ['3', 'правки'], ['4K', 'экспорт']].forEach(([a, b], i) => h('div', null, cardsB, `<div style="font-family:var(--f-disp);font-size:${i ? 26 : 34}px;color:${i ? '#E8F5F0' : '#12E29A'}">${a}</div><div style="font-family:var(--f-mono);font-size:10px;color:#8FA9A1;margin-top:2px">${b}</div>`, `border-top:1px solid rgba(65,201,190,.35);padding-top:10px`));
    const set = o => {
      const bg = o.bg ?? 0, hero = o.hero ?? 0, cards = o.cards ?? 0, btn = o.btn ?? 0;
      op(bgB, bg); op(navA, 1 - bg); op(navB, bg);
      op(heroA, 1 - hero); tf(heroA, -hero * 60, 0); op(heroB, hero); tf(heroB, (1 - hero) * 40, 0);
      op(img, hero); tf(img, 0, 0, lerp(.9, 1, hero));
      op(cardsA, 1 - cards); tf(cardsA, 0, cards * 30); op(cardsB, cards); tf(cardsB, 0, (1 - cards) * 30);
      op(btnB, btn * hero);
    };
    set({});
    return { el: outer, set };
  }

  // маленькие макеты в разных стилях: minimal | brutal | soft
  function styleMock(parent, kind, x, y) {
    const m = h('div', 'abs', parent, null, `left:${x}px;top:${y}px;width:300px;height:400px;overflow:hidden;border-radius:${kind === 'soft' ? 22 : kind === 'brutal' ? 0 : 6}px;box-shadow:0 24px 60px rgba(0,0,0,.45)`);
    if (kind === 'minimal') m.innerHTML = `<div style="position:absolute;inset:0;background:#F7F6F2;padding:26px;color:#111"><div style="font-family:var(--f-mono);font-size:10px;letter-spacing:.2em;color:#888">STUDIO — 2026</div><div style="font-size:34px;font-weight:500;line-height:1.08;margin-top:56px;letter-spacing:-.02em">Тихий<br>монтаж.<br>Громкий<br>результат.</div><div style="position:absolute;left:26px;right:26px;bottom:70px;height:1px;background:#111"></div><div style="position:absolute;left:26px;bottom:34px;font-size:12px">Смотреть работы ↗</div></div>`;
    if (kind === 'brutal') m.innerHTML = `<div style="position:absolute;inset:0;background:#EDEDED;color:#000;font-family:var(--f-disp);text-transform:uppercase"><div style="border-bottom:4px solid #000;padding:12px 16px;font-size:14px;font-weight:700">CUT/LAB ■ 001</div><div style="font-size:72px;font-weight:700;line-height:.86;padding:14px 16px">МОН<br>ТАЖ<br>БЕЗ<br>ВОДЫ</div><div style="position:absolute;right:0;bottom:0;width:150px;height:110px;background:#FF3B1F;border-left:4px solid #000;border-top:4px solid #000;font-size:22px;padding:12px">ЗАКАЗАТЬ →</div></div>`;
    if (kind === 'soft') m.innerHTML = `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#F5ECE3,#E6D5C4);padding:24px;color:#4A3A2E"><div style="font-size:12px;opacity:.7">студия монтажа</div><div style="font-size:30px;font-weight:600;line-height:1.15;margin-top:40px">Видео, к которым<br>хочется вернуться</div><div style="margin-top:26px;background:rgba(255,255,255,.6);border-radius:18px;padding:16px;box-shadow:0 14px 30px rgba(74,58,46,.15);font-size:13px">Первая версия — через 48 часов</div><div style="margin-top:14px;display:inline-block;background:#4A3A2E;color:#F5ECE3;border-radius:999px;padding:10px 20px;font-size:13px">Написать нам</div></div>`;
    return m;
  }

  const HOW = (S, R) => {
    const lab = h('div', 'label abs', R, '', 'left:160px;top:150px');
    const tt = h('div', 'disp abs', R, null, 'left:160px;top:190px;font-size:90px');
    const tcs = split(tt, 'Тот же бриф — *другой результат*');
    const brief = h('div', 'chip abs', R, '📝 бриф: «лендинг для студии монтажа YouTube-роликов»', 'left:160px;top:310px;font-size:24px');
    const A_ = mock(R, 512, 370, 1.4), B_ = mock(R, 512, 370, 1.4);
    B_.set({ bg: 1, hero: 1, cards: 1, btn: 1 });
    const line = h('div', 'abs', R, null, 'top:360px;width:6px;height:580px;background:#fff;box-shadow:0 0 20px rgba(255,255,255,.6)');
    const l1 = h('div', 'chip abs', R, 'без скила', 'left:512px;top:952px;font-size:22px');
    const l2 = h('div', 'chip on abs', R, 'с taste-skill', 'left:1236px;top:952px;font-size:22px');
    S.cue(2, 'whoosh', { d: 1.2, v: .4 });
    return lt => {
      scramble(lab, '[ что меняется ]', lt, .2, .5);
      chars(tcs, lt, .3, { stagger: .02 });
      op(brief, P(lt, .8, 1.2));
      op(A_.el, P(lt, 1, 1.4)); op(B_.el, P(lt, 1, 1.4));
      let k = P(lt, 2, 4, 'io') * .5;
      if (lt > 4.5) k = .5 + .42 * Math.sin((lt - 4.5) * 1.2);
      k = clamp(k, 0, 1);
      const X = 512 + 896 * (1 - k);
      B_.el.style.clipPath = `inset(0 0 0 ${(1 - k) * 100}%)`;
      line.style.left = (X - 3) + 'px'; op(line, P(lt, 1.8, 2.1));
      op(l1, P(lt, 2.2, 2.6)); op(l2, P(lt, 2.2, 2.6));
    };
  };


  // 1 · Запреты: макет чинится по пунктам
  const D1 = (S, A) => {
    const mk = mock(A, 0, 0, 1.5);
    const bans = ['фиолетовые градиенты', 'всё по центру', 'три одинаковые карточки', 'эмодзи вместо иконок', 'длинные тире в текстах'];
    const T = [2, 3.4, 4.8, 6.2, 7.6];
    const list = bans.map((b, i) => {
      const r = h('div', 'abs row', A, `<span class="x" style="width:34px;height:34px;border-radius:50%;background:var(--red);color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;margin-right:16px">✕</span><span class="t" style="font-size:28px;position:relative">${b}<i style="position:absolute;left:0;top:52%;height:4px;background:var(--red);display:block;width:0"></i></span>`, `left:${(i % 2) * 480}px;top:${640 + Math.floor(i / 2) * 64}px`);
      return [r, r.querySelector('i')];
    });
    T.forEach(t => { S.cue(t, 'hit', { v: .45 }); });
    S.cue(8.6, 'success', { v: .6 });
    return lt => {
      op(mk.el, P(lt, .4, .9));
      mk.set({ bg: P(lt, T[0], T[0] + .7, 'io'), hero: P(lt, T[1], T[1] + .7, 'io'), cards: P(lt, T[2], T[2] + .7, 'io'), btn: P(lt, T[3], T[3] + .7, 'io') });
      list.forEach(([r, i], k) => { const p = P(lt, T[k] - .3, T[k], 'outExpo'); op(r, p); tf(r, lerp(-30, 0, p), 0); i.style.width = (P(lt, T[k] + .1, T[k] + .5, 'outExpo') * 100) + '%'; });
    };
  };

  // 2 · Сначала задача, потом стиль
  const D2 = (S, A) => {
    const br = h('div', 'card abs', A, null, 'left:0;top:20px;width:430px;padding:30px 32px');
    h('div', 'label', br, 'задача', 'font-size:16px;margin-bottom:12px');
    const fields = [['ниша', 'студия монтажа'], ['кто клиент', 'YouTube-блогеры'], ['настроение', 'смело, технично'], ['главное', 'заявка на ролик']].map(([a, b]) => { const r = h('div', null, br, `<div class="mono" style="font-size:15px;color:var(--muted)">${a}</div><div class="v" style="font-size:26px;margin-top:2px;min-height:34px"></div>`, 'margin:12px 0'); return [r.querySelector('.v'), b]; });
    const opts = [['мягкий премиум', 'бежевый, скругления'], ['тёмный технический', 'один акцент, сетка, моно-шрифт'], ['строгий минимализм', 'белый, много воздуха']];
    const oc = opts.map(([a, b], i) => h('div', 'card abs', A, `<div style="font-size:28px;font-weight:600">${a}</div><div class="mono" style="font-size:17px;color:var(--muted);margin-top:6px">${b}</div>`, `left:520px;top:${40 + i * 170}px;width:440px;height:146px;padding:26px 28px`));
    const pick = h('div', 'chip on abs', A, '✓ выбрано под задачу', 'left:700px;top:312px;font-size:18px');
    const arr = h('div', 'abs', A, null, 'left:440px;top:290px;height:4px;background:var(--em);width:0');
    fields.forEach((_, i) => S.typeCues(.8 + i * .9, fields[i][1], 24, 3));
    S.cue(5, 'whoosh', { d: .5, v: .4 }); S.cue(6.6, 'success', { v: .6 });
    return lt => {
      op(br, P(lt, .3, .7));
      fields.forEach(([el, t], i) => type(el, t, lt, .8 + i * .9, 24, lt > .8 + i * .9 && lt < 1.6 + i * .9));
      arr.style.width = (P(lt, 4.6, 5.2, 'io') * 70) + 'px';
      oc.forEach((c, i) => { const p = P(lt, 5 + i * .15, 5.5 + i * .15, 'outExpo'); op(c, p * (lt > 6.4 && i !== 1 ? .35 : 1)); tf(c, lerp(60, 0, p), 0); c.classList.toggle('hl', lt > 6.4 && i === 1); });
      const pp = P(lt, 6.6, 7, 'outBack'); op(pick, clamp(pp)); pick.style.transform = `scale(${lerp(.6, 1, clamp(pp))})`;
    };
  };

  // 3 · Ручки настройки
  const D3 = (S, A) => {
    const names = [['DESIGN_VARIANCE', 'смелость вёрстки'], ['MOTION_INTENSITY', 'движение'], ['VISUAL_DENSITY', 'плотность']];
    const dials = names.map(([n, d], i) => {
      const c = h('div', 'abs', A, null, `left:${i * 330}px;top:0;width:300px;height:330px`);
      const sv = E.svg(c, 300, 230, `<path d="M50,190 A110,110 0 1,1 250,190" fill="none" stroke="rgba(65,201,190,.15)" stroke-width="18" stroke-linecap="round"/><path class="a" d="M50,190 A110,110 0 1,1 250,190" fill="none" stroke="#12E29A" stroke-width="18" stroke-linecap="round"/>`, 'left:0;top:0');
      const v = h('div', 'disp abs center', c, '0', 'left:0;top:70px;width:300px;height:120px;font-size:100px');
      h('div', 'abs', c, `<div class="mono" style="font-size:15px;color:var(--em)">${n}</div><div style="font-size:22px;color:var(--muted);margin-top:4px">${d}</div>`, 'left:0;top:236px;width:300px;text-align:center');
      return [sv.querySelector('.a'), v];
    });
    const lay = h('div', 'card abs', A, null, 'left:0;top:370px;width:960px;height:420px;overflow:hidden');
    const tiles = Array.from({ length: 12 }, () => h('div', 'abs', lay, null, 'border-radius:6px;background:rgba(18,226,154,.18);border:1px solid var(--line-2)'));
    const KEYS = [[1, [8, 6, 4]], [4.5, [3, 2, 9]], [8, [10, 9, 3]]];
    KEYS.forEach(([t]) => S.cue(t, 'tick', { v: 1 }));
    return lt => {
      let vals = [0, 0, 0];
      KEYS.forEach(([t, v], i) => { const prev = i ? KEYS[i - 1][1] : [1, 1, 1]; const p = P(lt, t, t + 1, 'io'); if (lt >= t) vals = prev.map((a, j) => lerp(a, v[j], p)); });
      if (lt < 1) vals = [1, 1, 1];
      dials.forEach(([a, v], i) => { drawPath(a, vals[i] / 10); v.textContent = Math.round(vals[i]); });
      op(lay, P(lt, .8, 1.2));
      const [va, mo, de] = vals, n = Math.round(3 + de);
      const cols = Math.ceil(Math.sqrt(n * 2));
      tiles.forEach((t, i) => {
        if (i >= n) { op(t, 0); return; }
        op(t, 1);
        const c = i % cols, r = Math.floor(i / cols), rows = Math.ceil(n / cols);
        const cw = 900 / cols, rh = 360 / rows;
        const jw = 1 + (rnd(i * 3) - .5) * va * .12, jh = 1 + (rnd(i * 7) - .5) * va * .12;
        const wob = Math.sin(lt * 3 + i) * mo * 2.2;
        Object.assign(t.style, { left: (30 + c * cw) + 'px', top: (30 + r * rh + wob) + 'px', width: Math.max(30, (cw - 14) * jw) + 'px', height: Math.max(30, (rh - 14) * jh) + 'px' });
      });
    };
  };

  // 4 · Стили на выбор
  const D4 = (S, A) => {
    const kinds = [['minimal', '/minimalist-ui'], ['brutal', '/industrial-brutalist-ui'], ['soft', '/high-end-visual-design']];
    const ms = kinds.map(([k, n], i) => { const m = styleMock(A, k, i * 330, 60); const l = h('div', 'mono abs', A, n, `left:${i * 330}px;top:490px;width:300px;font-size:${i ? 17 : 19}px;color:var(--em)`); return [m, l]; });
    ms.forEach((_, i) => S.cue(1 + i * .6, 'pop', { v: .5 }));
    return lt => {
      ms.forEach(([m, l], i) => {
        const p = P(lt, 1 + i * .6, 1.6 + i * .6, 'outExpo'); op(m, p); op(l, p);
        const hi = lt > 4 && Math.floor((lt - 4) / 1.6) % 3 === i;
        m.style.transform = `translateY(${lerp(60, 0, p) - (hi ? 18 : 0)}px) scale(${hi ? 1.04 : 1})`;
        m.style.boxShadow = hi ? '0 0 0 4px #12E29A, 0 30px 70px rgba(0,0,0,.5)' : '0 24px 60px rgba(0,0,0,.45)';
      });
    };
  };

  // 5 · Редизайн готового
  const D5 = (S, A) => {
    const mk = mock(A, 0, 0, 1.2);
    const marks = [[384, 100], [384, 150], [120, 380], [600, 380]].map(([x, y], i) => h('div', 'abs center', A, String(i + 1), `left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;border-radius:50%;background:var(--red);color:#fff;font-family:var(--f-mono);font-size:20px;box-shadow:0 0 0 6px rgba(255,90,78,.25)`));
    const finds = ['заголовок по центру, как у всех', 'системный шрифт по умолчанию', 'одинаковые карточки без иерархии', 'отступы скачут'];
    const fl = h('div', 'card abs', A, null, 'left:0;top:520px;width:960px;padding:26px 30px');
    h('div', 'label', fl, '/redesign-existing-projects · аудит', 'font-size:16px;margin-bottom:12px');
    const rows = finds.map((f, i) => h('div', 'row', fl, `<span class="mono" style="color:var(--red);margin-right:14px">${i + 1}</span><span>${f}</span>`, 'font-size:26px;margin:8px 0'));
    marks.forEach((_, i) => S.cue(1.4 + i * .5, 'pop', { v: .5 }));
    S.cue(5.2, 'swell', { d: 1, v: .4 }); S.cue(6.4, 'success', { v: .6 });
    return lt => {
      op(mk.el, P(lt, .4, .8));
      const fix = P(lt, 5.2, 6.4, 'io');
      mk.set({ bg: fix, hero: fix, cards: fix, btn: fix });
      marks.forEach((m, i) => { const p = P(lt, 1.4 + i * .5, 1.8 + i * .5, 'outBack2'); op(m, clamp(p) * (1 - P(lt, 5, 5.4))); m.style.transform = `scale(${clamp(p)})`; });
      op(fl, P(lt, 1.2, 1.6));
      rows.forEach((r, i) => { op(r, P(lt, 1.4 + i * .5, 1.8 + i * .5)); const done = lt > 6.4; r.firstChild.textContent = done ? '✓' : String(i + 1); r.firstChild.style.color = done ? 'var(--em)' : 'var(--red)'; r.lastChild.style.color = done ? 'var(--muted)' : ''; });
    };
  };

  // 6 · Ещё около десятка скилов
  const D6 = (S, A) => {
    const sk = [['image-to-code', 'код по картинке-референсу'], ['brandkit', 'логотип, палитра, шрифты'], ['imagegen-frontend-web', 'макеты сайтов картинками'], ['imagegen-frontend-mobile', 'экраны приложений'], ['gpt-taste', 'строгая версия для GPT и Codex'], ['stitch-design-taste', 'правила для Google Stitch'], ['full-output-enforcement', 'не даёт бросить код на полпути'], ['redesign-existing-projects', 'аудит и редизайн готового']];
    const cards = sk.map(([a, b], i) => h('div', 'card abs', A, `<div class="mono" style="font-size:20px;color:var(--em)">/${a}</div><div style="font-size:21px;color:var(--muted);margin-top:6px">${b}</div>`, `left:${(i % 2) * 486}px;top:${Math.floor(i / 2) * 190}px;width:474px;height:170px;padding:28px 28px`));
    cards.forEach((_, i) => S.cue(1 + i * .25, 'tick', { v: 1 }));
    return lt => cards.forEach((c, i) => { const p = P(lt, 1 + i * .25, 1.5 + i * .25, 'outExpo'); op(c, p); tf(c, 0, lerp(40, 0, p)); c.classList.toggle('hl', lt > 4 && Math.floor((lt - 4) / .7) % 8 === i); });
  };


  const F = (n, t0, o, demo) => K.feature(t0, 12, Object.assign({ n, of: 6 }, o), demo);

  // ── Короткая версия: хук → название → до/после → 3 главные возможности → команда
  function SHORT_TIMELINE() {
    K.hook(0, 5.6, [
      { t: .15, d: 2.6, text: 'Фиолетовый градиент,\nвсё *по центру*', size: 100, w: 950, y: 340, kicker: '[ taste-skill за 40 секунд ]' },
      { t: 2.9, d: 3.6, text: 'Три карточки\nс *эмодзи*', size: 124, w: 950, y: 340 },
    ], { drift: .07, extra: (S, R) => {
      const mk = mock(R, 1130, 300, 1.05);
      const box = (x, y, w, hh) => h('div', 'abs', R, null, `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border:4px dashed var(--red);border-radius:16px`);
      const b1 = box(1118, 288, 696, 444), b2 = box(1160, 566, 612, 128);
      const vl = h('div', 'abs', R, null, 'left:1464px;top:330px;width:0;height:250px;border-left:4px dashed var(--red)');
      const tag = (x, y, t) => h('div', 'chip abs', R, t, `left:${x}px;top:${y}px;background:var(--red);border-color:var(--red);color:#fff;font-size:20px`);
      const t1 = tag(1130, 240, 'градиент'), t2 = tag(1490, 240, 'по центру'), t3 = tag(1130, 710, '3 одинаковые + эмодзи');
      const K3 = [[b1, t1, .6], [vl, t2, 1.2], [b2, t3, 3.1]];
      K3.forEach(([, , a]) => S.cue(a, 'hit', { v: .4 }));
      return lt => {
        const p = P(lt, .1, .6, 'outExpo'), out = 1;   // уходит вместе с переходом, без пустого кадра
        op(mk.el, p * out); tf(mk.el, lerp(80, 0, p), 0);
        K3.forEach(([b, t, a]) => { const q = P(lt, a, a + .3, 'outBack'); op(b, clamp(q) * out); op(t, clamp(q) * out); t.style.transform = `scale(${lerp(.6, 1, clamp(q))})`; });
      };
    } });
    K.title(5.6, 4, { num: '03', label: '[ скил для claude code ]', name: 'taste-skill', size: 200, barY: 640, tagline: 'Запрещает Claude типичный «ИИ-дизайн» и подбирает стиль под задачу.', tin: 'zoom', td: .7 });
    K.fastScene(9.6, 6, { tin: 'slide', td: .7, drift: .03 }, 1.6, HOW);
    K.feature(15.6, 6, { n: 1, of: 3, title: 'Запреты\nна шаблоны', desc: 'Убирает приёмы, по которым «ИИ-дизайн» видно с первого взгляда.', tin: 'blur', speed: 1.6 }, D1);
    K.feature(21.6, 6, { n: 2, of: 3, title: 'Сначала задача,\nпотом стиль', size: 84, desc: 'Читает бриф и выбирает направление под клиента.', tin: 'slide', speed: 1.55 }, D2);
    K.feature(27.6, 6, { n: 3, of: 3, title: 'Редизайн\nготового', desc: 'Аудит готового сайта — и исправления по пунктам.', tin: 'blur', speed: 1.6 }, D5);
    K.outroShort(33.6, 6.4, { cmd: '/design-taste-frontend', install: 'npx skills add leonxlnx/taste-skill', tin: 'zoom' });
  }

  if (!window.SHORT) {
    K.intro(0, 4, 'скилы для claude code · разбор');

    // ── 4–16 хук: «ИИ-лендинг» собирается справа
    K.hook(4, 12, [
      { t: .25, d: 3.6, text: 'Попроси ИИ\nсделать *лендинг*', size: 116, w: 950, y: 330, kicker: '[ проблема ]' },
      { t: 4, d: 3.8, text: 'Фиолетовый градиент.\nВсё *по центру*', size: 100, w: 950, y: 330 },
      { t: 8, d: 4.2, text: 'Три одинаковые\nкарточки. *Эмодзи*.', size: 108, w: 950, y: 330 },
    ], { tin: 'zoom', td: .7, extra: (S, R) => {
      const mk = mock(R, 1130, 300, 1.05);
      const box = (x, y, w, hh) => h('div', 'abs', R, null, `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border:4px dashed var(--red);border-radius:16px`);
      const b1 = box(1118, 288, 696, 444);
      const vl = h('div', 'abs', R, null, 'left:1464px;top:330px;width:0;height:250px;border-left:4px dashed var(--red)');
      const b2 = box(1160, 566, 612, 128);
      const tag = (x, y, t) => h('div', 'chip abs', R, t, `left:${x}px;top:${y}px;background:var(--red);border-color:var(--red);color:#fff;font-size:20px`);
      const t1 = tag(1130, 240, 'градиент'), t2 = tag(1490, 240, 'по центру'), t3 = tag(1130, 710, '3 одинаковые + эмодзи');
      S.cue(4.3, 'hit', { v: .4 }); S.cue(5.2, 'hit', { v: .4 }); S.cue(8.4, 'hit', { v: .4 });
      return lt => {
        const p = P(lt, .5, 1.1, 'outExpo'), out = 1 - P(lt, 11.3, 11.9);
        op(mk.el, p * out); tf(mk.el, lerp(80, 0, p), 0);
        [[b1, t1, 4.3], [vl, t2, 5.2], [b2, t3, 8.4]].forEach(([b, t, a]) => { const q = P(lt, a, a + .35, 'outBack'); op(b, clamp(q) * out); op(t, clamp(q) * out); t.style.transform = `scale(${lerp(.6, 1, clamp(q))})`; });
      };
    } });

    // ── 16–24 проблема: все сайты одинаковые
    E.scene(16, 8, { tin: 'glitch', td: .35 }, (S, R) => {
      const grid = Array.from({ length: 9 }, (_, i) => mock(R, 160 + (i % 3) * 540, 130 + Math.floor(i / 3) * 290, .78));
      const big = h('div', 'disp abs', R, null, 'left:0;top:380px;width:1920px;text-align:center;font-size:140px;line-height:1.02');
      const bcs = split(big, 'Все сайты от ИИ\nвыглядят *одинаково*');
      grid.forEach((_, i) => S.cue(.2 + i * .3, 'pop', { v: .3 }));
      S.cue(4.2, 'impact', { v: .8 });
      return lt => {
        const dim = P(lt, 3.9, 4.3);
        grid.forEach((g, i) => { const p = P(lt, .2 + i * .3, .6 + i * .3, 'outBack'); op(g.el, clamp(p) * (1 - .85 * dim)); g.el.style.transform = `scale(${lerp(.6, 1, clamp(p))})`; g.el.style.filter = dim ? `blur(${dim * 5}px)` : ''; });
        chars(bcs, lt, 4.2, { stagger: .02, dur: .6 });
      };
    });

    K.title(24, 6, { num: '03', label: '[ скил 03 / 05 ]', name: 'taste-skill', size: 200, barY: 640,
      tagline: 'Запрещает Claude типичный «ИИ-дизайн». Сначала читает задачу — потом выбирает стиль.', tin: 'bars', td: .9 });

    // ── 30–40 тот же бриф — другой результат (шторка «до/после»)
    E.scene(30, 10, { tin: 'zoom', td: .8, drift: .02 }, HOW);
    F(1, 40, { title: 'Запреты\nна шаблоны', desc: 'Скил прямо запрещает приёмы, по которым «ИИ-дизайн» узнают с первого взгляда.', tin: 'diag' }, D1);
    F(2, 52, { title: 'Сначала задача,\nпотом стиль', desc: 'Скил читает, кто клиент и какое нужно настроение, и только потом выбирает направление.', size: 84, tin: 'push' }, D2);
    F(3, 64, { title: 'Ручки\nнастройки', desc: 'Три шкалы от 1 до 10: насколько смелая вёрстка, сколько движения, насколько плотно. Есть в версиях v1 и v2-experimental.', tin: 'iris' }, D3);
    F(4, 76, { title: 'Стили\nна выбор', desc: 'Отдельные скилы под направление: минимализм, брутализм, мягкий премиум — один бриф, разный характер.', tin: 'up' }, D4);
    F(5, 88, { title: 'Редизайн\nготового', desc: 'Сначала аудит существующего сайта, потом исправления: сетка, отступы, иерархия, шрифты.', tin: 'wipe' }, D5);
    F(6, 100, { title: 'Ещё около\n10 скилов', desc: 'Набор растёт: код по картинке, бренд-кит, макеты сайтов и приложений, строгая версия для GPT и Codex.', tin: 'bars', td: .8 }, D6);
    K.versus(112, 8, { title: 'Где taste-skill *силён*', good: ['сайты перестают выглядеть «как от ИИ»', 'стиль под задачу, а не один на всех', 'работает в любом стеке', 'умеет переделать готовый проект'], bad: ['вкус всё равно за тобой — проверяй', 'это про внешний вид, не про логику', 'расплывчатый бриф — расплывчатый стиль'] });

    K.terminal(120, 6, { cmds: [[1.2, 'npx skills add leonxlnx/taste-skill', 'весь набор скилов'], [2.6, '/design-taste-frontend лендинг для студии монтажа', 'основной скил'], [4.2, '/redesign-existing-projects', 'аудит и редизайн готового'], [5.1, '/minimalist-ui', 'один из стилей']] });

    K.outro(126, 10, { cta: 'Какой скил разобрать\n*следующим?*', sub: 'Пиши в комментариях — сделаю разбор.', btn: 'Больше разборов — в Telegram', handle: 't.me/bontik911', switchT: 5.4, tag: 'скилы для claude code · разбор' });

  } else {
    SHORT_TIMELINE();
  }

  E.ready();
})();
