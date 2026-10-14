/* Движок покадровой анимации.
   Всё состояние кадра считается из времени t — никаких CSS-анимаций и таймеров,
   поэтому рендер детерминирован: кадр 1873 всегда выглядит одинаково.
   Сцены описываются в v*.js через scene(), звуковые метки — через S.cue(). */
(function () {
  const W = 1920, H = 1080, FPS = 30;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, t) => a + (b - a) * t;
  const Ease = {
    lin: t => t,
    in: t => t * t * t,
    out: t => 1 - Math.pow(1 - t, 3),
    io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    outQuint: t => 1 - Math.pow(1 - t, 5),
    outExpo: t => t >= 1 ? 1 : 1 - Math.pow(2, -10 * t),
    inExpo: t => t <= 0 ? 0 : Math.pow(2, 10 * t - 10),
    ioExpo: t => t <= 0 ? 0 : t >= 1 ? 1 : t < .5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2,
    outBack: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    outBack2: t => { const c1 = 3, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
    outElastic: t => t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI / 3)) + 1,
  };
  // прогресс отрезка [a,b] с изингом
  const P = (t, a, b, e = 'out') => {
    if (b <= a) return t >= a ? 1 : 0;
    const x = clamp((t - a) / (b - a));
    return (typeof e === 'function' ? e : Ease[e])(x);
  };
  // «появился и ушёл»: 0→1 на [a,a+d], 1→0 на [b,b+d]
  const PIO = (t, a, b, d = .4, e = 'out') => P(t, a, a + d, e) * (1 - P(t, b, b + d, 'in'));
  const rnd = i => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  // ── DOM
  function h(tag, cls, parent, html, css) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (html != null) el.innerHTML = html;
    if (css) el.style.cssText += css;
    if (parent) parent.appendChild(el);
    return el;
  }
  function svg(parent, w, h_, inner, css) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    el.setAttribute('viewBox', `0 0 ${w} ${h_}`);
    el.setAttribute('width', w); el.setAttribute('height', h_);
    el.innerHTML = inner || '';
    if (css) el.style.cssText = css;
    el.style.position = el.style.position || 'absolute';
    parent.appendChild(el);
    return el;
  }
  // transform одной строкой
  function tf(el, x = 0, y = 0, s = 1, r = 0, extra = '') {
    el.style.transform = `translate(${x}px,${y}px) scale(${s}) rotate(${r}deg) ${extra}`;
  }
  const op = (el, v) => { el.style.opacity = v; };
  const show = (el, v) => { el.style.visibility = v ? 'visible' : 'hidden'; };

  // ── Текст по буквам. *слово* — акцентный цвет, \n — перенос строки.
  function split(el, text, mask = true) {
    el.innerHTML = '';
    const chars = [];
    let em = false;
    text.split('\n').forEach((line, li) => {
      if (li) h('br', null, el);
      const words = line.split(' ');
      words.forEach((w, wi) => {
        const ww = h('span', mask ? 'wm' : 'w', el);
        for (const c of w) {
          if (c === '*') { em = !em; continue; }
          const s = h('span', 'ch' + (em ? ' em' : ''), ww);
          s.textContent = c;
          chars.push(s);
        }
        if (wi < words.length - 1) el.appendChild(document.createTextNode(' '));
      });
    });
    return chars;
  }
  // анимация букв: kind = up | blur | drop | fade | flip | scale
  function chars(list, lt, t0, o = {}) {
    const st = o.stagger ?? .028, d = o.dur ?? .7, kind = o.kind || 'up', e = o.ease || 'outExpo';
    const out = o.out, so = o.outStagger ?? st * .5, od = o.outDur ?? .45;
    const n = list.length;
    for (let i = 0; i < n; i++) {
      const c = list[i];
      const k = o.reverse ? n - 1 - i : i;
      const p = P(lt, t0 + k * st, t0 + k * st + d, e);
      const q = out == null ? 0 : P(lt, out + i * so, out + i * so + od, 'in');
      let tr = '', opa = 1, fl = '';
      switch (kind) {
        case 'up': tr = `translateY(${(1 - p) * 110 - q * 110}%)`; break;
        case 'down': tr = `translateY(${-(1 - p) * 110 + q * 110}%)`; break;
        case 'blur': tr = `scale(${1.6 - .6 * p + q * .4})`; opa = p * (1 - q); fl = `blur(${(1 - p) * 14 + q * 10}px)`; break;
        case 'drop': tr = `translateY(${-(1 - p) * 90 + q * 60}px) rotate(${(1 - p) * -12}deg)`; opa = Math.min(1, p * 2) * (1 - q); break;
        case 'fade': opa = p * (1 - q); break;
        case 'flip': tr = `perspective(600px) rotateX(${(1 - p) * 90 - q * 90}deg)`; opa = Math.min(1, p * 1.5) * (1 - q); break;
        case 'scale': tr = `scale(${p * (1 - q)})`; break;
      }
      c.style.transform = tr; c.style.opacity = opa; c.style.filter = fl;
    }
  }
  const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&@$/<>*+=';
  function scramble(el, text, lt, t0, dur = .8) {
    if (lt < t0) { el.textContent = ''; return; }
    const n = text.length, k = P(lt, t0, t0 + dur, 'lin') * n, fr = Math.floor(lt * 30);
    let s = '';
    for (let i = 0; i < n; i++) {
      const c = text[i];
      if (c === ' ' || i < k) s += c;
      else if (i < k + 8) s += GLYPHS[Math.floor(rnd(i * 31 + fr * 7) * GLYPHS.length)];
    }
    el.textContent = s;
  }
  // печатная машинка: возвращает число напечатанных символов
  function type(el, text, lt, t0, cps = 22, caret = true) {
    const n = clamp(Math.floor((lt - t0) * cps), 0, text.length);
    const blink = caret && (Math.floor(lt * 2.2) % 2 === 0 || (n > 0 && n < text.length));
    el.innerHTML = esc(text.slice(0, n)) + (caret && lt >= t0 - .5 ? `<span style="opacity:${blink ? 1 : 0};color:var(--em)">▍</span>` : '');
    return n;
  }
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>');
  const fmt = (v, dec = 0) => {
    const s = v.toFixed(dec).split('.');
    s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return s.join(',');
  };
  function count(el, lt, t0, t1, a, b, o = {}) {
    const v = lerp(a, b, P(lt, t0, t1, o.ease || 'outExpo'));
    el.textContent = (o.pre || '') + fmt(v, o.dec || 0) + (o.post || '');
  }

  // ── Сцены, переходы, звуковые метки
  const scenes = [], CUES = [], hooks = [];
  let ROOT, SC, TX, HUD, BG, FX, bgCtx, fxCtx;
  let hudCfg = null, total = 0, cursorT = 0;
  const pending = [];

  function init(cfg) {
    total = cfg.duration;
    window.DURATION = cfg.duration;
    window.MUSIC = cfg.music || {};
    ROOT = h('div', null, document.body); ROOT.id = 'stage';
    BG = h('canvas', null, ROOT); BG.id = 'bg'; BG.width = W; BG.height = H; bgCtx = BG.getContext('2d');
    SC = h('div', null, ROOT); SC.id = 'scenes';
    TX = h('div', null, ROOT); TX.id = 'tx';
    HUD = h('div', null, ROOT); HUD.id = 'hud';
    FX = h('canvas', null, ROOT); FX.id = 'fx'; FX.width = W; FX.height = H; fxCtx = FX.getContext('2d');
    buildBg(cfg.seed || 7);
    buildFx();
    buildHud(cfg.hud || {});
    buildTx();
  }

  // добавить сцену; t0 — абсолютное начало, td — длительность входного перехода
  function scene(t0, dur, opts, build) {
    const wrap = h('div', 'scene', SC);
    const root = h('div', 'full', wrap);
    wrap.style.display = 'none';
    const S = {
      t0, dur, root, wrap, opts,
      cue: (lt, type, o = {}) => CUES.push(Object.assign({ t: +(t0 + lt).toFixed(3), type }, o)),
      typeCues(lt0, text, cps = 22, step = 2) {
        for (let i = 0; i < text.length; i += step) if (text[i] !== ' ') S.cue(lt0 + i / cps, 'tick', { v: .5 + rnd(i) * .5 });
      },
    };
    const tin = opts.tin || 'cut';
    if (tin !== 'cut') CUES.push({ t: +(t0 - (opts.td || .6) * .35).toFixed(3), type: TX_SOUND[tin] || 'whoosh', d: (opts.td || .6) + .3 });
    const u = build(S, root) || (() => { });
    scenes.push({ t0, dur, wrap, root, u, opts });
    return S;
  }
  const TX_SOUND = { blur: 'swell', slide: 'whoosh', wipe: 'whoosh', diag: 'whoosh', push: 'whoosh', zoom: 'swell', iris: 'whoosh', bars: 'whoosh', glitch: 'glitch', flash: 'hit', up: 'whoosh', fade: 'air' };

  function buildTx() {
    TX.edge = h('div', 'abs', TX, null, 'top:-200px;height:1480px;width:22px;background:var(--em);box-shadow:0 0 60px 18px rgba(18,226,154,.55);visibility:hidden');
    TX.ring = h('div', 'abs', TX, null, 'border:10px solid var(--em);border-radius:50%;box-shadow:0 0 60px rgba(18,226,154,.6);visibility:hidden');
    TX.bars = [];
    for (let i = 0; i < 7; i++) TX.bars.push(h('div', 'abs', TX, null, `left:${i * W / 7 - 1}px;width:${W / 7 + 2}px;top:0;height:${H}px;background:${i % 2 ? 'var(--em)' : '#0A211B'};transform-origin:top;visibility:hidden`));
    TX.flash = h('div', 'full', TX, null, 'background:#E8FFF6;opacity:0');
    TX.gl = [];
    for (let i = 0; i < 9; i++) TX.gl.push(h('div', 'abs', TX, null, 'left:0;width:1920px;mix-blend-mode:screen;visibility:hidden'));
  }

  function applyTx(t) {
    show(TX.edge, 0); show(TX.ring, 0); TX.bars.forEach(b => show(b, 0)); op(TX.flash, 0); TX.gl.forEach(g => show(g, 0));
    for (let i = 1; i < scenes.length; i++) {
      const s = scenes[i], prev = scenes[i - 1], o = s.opts, td = o.td || .6, tin = o.tin || 'cut';
      if (tin === 'cut' || t < s.t0 || t >= s.t0 + td) continue;
      const lin = (t - s.t0) / td, p = Ease.ioExpo(lin), A = s.wrap, B = prev.wrap;
      switch (tin) {
        case 'fade': A.style.opacity = Ease.io(lin); break;
        case 'blur': {
          // мягкая смена: старая сцена расплывается и уходит вглубь, новая проявляется из размытия
          const k = Ease.io(lin);
          A.style.opacity = k; A.style.filter = `blur(${(1 - k) * 22}px)`; A.style.transform = `scale(${lerp(1.08, 1, k)})`;
          B.style.filter = `blur(${k * 22}px)`; B.style.transform = `scale(${lerp(1, .94, k)})`;
          break;
        }
        case 'slide': {
          // толчок с размытием движения
          const k = Ease.ioExpo(lin), mb = Math.sin(lin * Math.PI) * 14;
          A.style.transform = `translateX(${(1 - k) * W * .5}px)`; A.style.opacity = Ease.out(Math.min(1, lin * 1.6)); A.style.filter = `blur(${mb}px)`;
          B.style.transform = `translateX(${-k * W * .4}px)`; B.style.opacity = 1 - Ease.in(lin); B.style.filter = `blur(${mb}px)`;
          break;
        }
        case 'wipe': {
          A.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`;
          show(TX.edge, 1); TX.edge.style.left = (p * W - 11) + 'px'; TX.edge.style.transform = '';
          break;
        }
        case 'diag': {
          const X = lerp(-500, W + 500, p);
          A.style.clipPath = `polygon(0 0, ${X + 300}px 0, ${X - 300}px 100%, 0 100%)`;
          show(TX.edge, 1); TX.edge.style.left = (X - 11) + 'px'; TX.edge.style.transform = `rotate(${Math.atan2(600, H) * 180 / Math.PI}deg)`;
          B.style.transform = `translateX(${-p * 160}px)`;
          break;
        }
        case 'iris': {
          const cx = o.cx ?? W / 2, cy = o.cy ?? H / 2, R = Ease.io(lin) * 1180 + Ease.out(lin) * 30;
          A.style.clipPath = `circle(${R}px at ${cx}px ${cy}px)`;
          show(TX.ring, 1); Object.assign(TX.ring.style, { left: (cx - R) + 'px', top: (cy - R) + 'px', width: 2 * R + 'px', height: 2 * R + 'px', opacity: 1 - lin * .6 });
          break;
        }
        case 'zoom': {
          A.style.opacity = Ease.io(lin);
          A.style.transform = `scale(${lerp(1.5, 1, Ease.outExpo(lin))})`;
          A.style.filter = `blur(${(1 - Ease.out(lin)) * 18}px)`;
          B.style.transform = `scale(${lerp(1, 2.2, Ease.inExpo(lin))})`;
          B.style.filter = `blur(${Ease.in(lin) * 22}px)`;
          break;
        }
        case 'push': {
          A.style.transform = `translateX(${(1 - p) * W}px)`;
          B.style.transform = `translateX(${-p * W * .6}px) scale(${1 - p * .15})`;
          B.style.filter = `brightness(${1 - p * .6})`;
          break;
        }
        case 'up': {
          A.style.transform = `translateY(${(1 - p) * H}px)`;
          B.style.transform = `translateY(${-p * H * .5}px) scale(${1 - p * .1})`;
          B.style.filter = `brightness(${1 - p * .6})`;
          break;
        }
        case 'bars': {
          const half = lin < .5;
          TX.bars.forEach((b, k) => {
            show(b, 1);
            const st = k * .045;
            if (half) { b.style.transformOrigin = 'top'; b.style.transform = `scaleY(${Ease.outExpo(clamp((lin - st) / (.5 - .045 * 6)))})`; }
            else { b.style.transformOrigin = 'bottom'; b.style.transform = `scaleY(${1 - Ease.io(clamp((lin - .5 - st) / (.5 - .045 * 6)))})`; }
          });
          A.style.opacity = half ? 0 : 1;
          break;
        }
        case 'flash': {
          op(TX.flash, Math.max(0, 1 - Math.abs(lin - .3) / .7) * .95);
          A.style.opacity = lin < .3 ? 0 : 1;
          if (lin >= .3) A.style.transform = `scale(${lerp(1.12, 1, Ease.outExpo((lin - .3) / .7))})`;
          break;
        }
        case 'glitch': {
          const fr = Math.floor(t * FPS);
          A.style.opacity = lin < .45 ? 0 : 1;
          const tgt = lin < .45 ? B : A;
          tgt.style.transform = `translateX(${(rnd(fr) - .5) * 80}px)`;
          tgt.style.filter = `hue-rotate(${(rnd(fr + 3) - .5) * 160}deg) saturate(1.6)`;
          TX.gl.forEach((g, k) => {
            if (rnd(fr * 11 + k) > .45) {
              show(g, 1);
              const y = rnd(fr * 5 + k * 3) * H, hh = 6 + rnd(fr + k * 7) * 90;
              Object.assign(g.style, { top: y + 'px', height: hh + 'px', background: ['#12E29A', '#FF5A4E', '#2AABEE', '#E8F5F0'][k % 4], opacity: .25 + rnd(fr + k) * .5, transform: `translateX(${(rnd(fr * 3 + k) - .5) * 300}px)` });
            }
          });
          break;
        }
      }
    }
  }

  // ── Фон: частицы с линиями и медленное свечение
  let P_ = [];
  function buildBg(seed) {
    const r = mulberry(seed);
    for (let i = 0; i < 150; i++) P_.push({ x: r() * W, y: r() * H, vx: (r() - .5) * 16, vy: -6 - r() * 18, s: .8 + r() * 2.4, ph: r() * 6.28, z: .3 + r() * .7 });
  }
  let bgCfg = { a: 1, glow: [[.25, .3], [.8, .75]], grid: .0 };
  function drawBg(t) {
    const c = bgCtx;
    c.globalAlpha = 1;
    c.fillStyle = '#04100C'; c.fillRect(0, 0, W, H);
    // свечение
    const g1x = W * (.3 + .12 * Math.sin(t * .13)), g1y = H * (.35 + .1 * Math.cos(t * .11));
    let g = c.createRadialGradient(g1x, g1y, 0, g1x, g1y, 900);
    g.addColorStop(0, 'rgba(18,226,154,.10)'); g.addColorStop(1, 'rgba(18,226,154,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    const g2x = W * (.75 + .1 * Math.cos(t * .09)), g2y = H * (.7 + .1 * Math.sin(t * .15));
    g = c.createRadialGradient(g2x, g2y, 0, g2x, g2y, 800);
    g.addColorStop(0, 'rgba(30,142,138,.13)'); g.addColorStop(1, 'rgba(30,142,138,0)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // сетка
    if (bgCfg.grid > 0) {
      c.strokeStyle = `rgba(65,201,190,${.06 * bgCfg.grid})`; c.lineWidth = 1;
      const off = (t * 12) % 80;
      c.beginPath();
      for (let x = -off; x < W; x += 80) { c.moveTo(x, 0); c.lineTo(x, H); }
      for (let y = -off; y < H; y += 80) { c.moveTo(0, y); c.lineTo(W, y); }
      c.stroke();
    }
    // частицы
    const pts = P_.map(p => {
      let x = (p.x + p.vx * t * p.z) % W; if (x < 0) x += W;
      let y = (p.y + p.vy * t * p.z) % H; if (y < 0) y += H;
      return [x, y, p];
    });
    c.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], d2 = dx * dx + dy * dy;
      if (d2 < 140 * 140) {
        c.strokeStyle = `rgba(65,201,190,${(1 - Math.sqrt(d2) / 140) * .16 * bgCfg.a})`;
        c.beginPath(); c.moveTo(pts[i][0], pts[i][1]); c.lineTo(pts[j][0], pts[j][1]); c.stroke();
      }
    }
    for (const [x, y, p] of pts) {
      const tw = .45 + .55 * Math.sin(t * 2 + p.ph);
      c.fillStyle = `rgba(141,240,220,${tw * .7 * p.z * bgCfg.a})`;
      c.beginPath(); c.arc(x, y, p.s * p.z, 0, 6.283); c.fill();
    }
  }

  // ── Плёнка поверх: зерно + виньетка
  const grain = [];
  function buildFx() {
    const r = mulberry(99);
    for (let k = 0; k < 4; k++) {
      const cv = document.createElement('canvas'); cv.width = cv.height = 256;
      const cx = cv.getContext('2d'), im = cx.createImageData(256, 256);
      for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
      cx.putImageData(im, 0, 0); grain.push(cv);
    }
  }
  function drawFx(t) {
    // зерно меняется раз в 3 кадра: на вид та же плёнка, а файл в разы легче
    const c = fxCtx, fr = Math.floor(t * FPS / 3);
    c.clearRect(0, 0, W, H);
    c.globalAlpha = .032;
    const pat = c.createPattern(grain[fr % 4], 'repeat');
    c.save(); c.translate(rnd(fr) * 256, rnd(fr + 1) * 256); c.fillStyle = pat; c.fillRect(-256, -256, W + 512, H + 512); c.restore();
    c.globalAlpha = 1;
    const g = c.createRadialGradient(W / 2, H / 2, H * .45, W / 2, H / 2, H * 1.05);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.55)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  // ── HUD: логотип, раздел, таймкод, прогресс
  const LOGO = `<line class="ln" x1="28" y1="26" x2="28" y2="54"/><line class="ln" x1="28" y1="26" x2="54" y2="40"/><line class="ln" x1="28" y1="54" x2="54" y2="40"/><circle class="nd" cx="28" cy="26" r="5"/><circle class="nd" cx="28" cy="54" r="5"/><circle class="nd" cx="54" cy="40" r="7"/>`;
  function buildHud(cfg) {
    hudCfg = cfg;
    HUD.tl = h('div', 'hud-tl', HUD, `<svg class="logo-svg" viewBox="0 0 76 76" width="34" height="34" style="overflow:visible">${LOGO}</svg>bontik911`);
    HUD.tr = h('div', 'hud-tr', HUD, cfg.section || '');
    HUD.bl = h('div', 'hud-bl', HUD, '');
    HUD.br = h('div', 'hud-br', HUD, cfg.right || 't.me/bontik911');
    HUD.bar = h('div', 'hud-bar', HUD, '<i></i>');
  }
  function drawHud(t) {
    const a = hudCfg.from ?? 0, b = hudCfg.to ?? total;
    const v = PIO(t, a, b, .6);
    op(HUD, v);
    HUD.style.transform = `translateY(${(1 - v) * 10}px)`;
    const s = Math.floor(t), ff = Math.floor((t - s) * FPS);
    HUD.bl.textContent = `${hudCfg.code || ''}  ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
    HUD.bar.firstChild.style.width = (t / total * 100) + '%';
    // раздел может меняться по ходу ролика
    if (hudCfg.sections) {
      let cur = hudCfg.section;
      for (const [tt, txt] of hudCfg.sections) if (t >= tt) cur = txt;
      if (HUD.tr.textContent !== cur) HUD.tr.textContent = cur;
    }
  }

  // ── Кадр
  async function renderAt(t) {
    drawBg(t);
    for (let i = 0; i < scenes.length; i++) {
      const s = scenes[i], nx = scenes[i + 1];
      const end = nx ? nx.t0 + ((nx.opts.tin && nx.opts.tin !== 'cut') ? (nx.opts.td || .6) : 0) : s.t0 + s.dur;
      const vis = t >= s.t0 && t < end;
      const w = s.wrap;
      w.style.display = vis ? '' : 'none';
      w.style.transform = ''; w.style.clipPath = ''; w.style.opacity = ''; w.style.filter = '';
      if (vis) {
        const lt = t - s.t0;
        if (s.opts.drift !== false) {
          const k = s.opts.drift || .035;
          s.root.style.transform = `scale(${1 + k * clamp(lt / s.dur, 0, 1.2)})`;
        }
        s.u(lt);
      }
    }
    applyTx(t);
    hooks.forEach(f => f(t));
    drawHud(t);
    drawFx(t);
    const ps = pending.splice(0);
    if (ps.length) await Promise.all(ps);
  }

  // ── Кадры видео-исходников: <img>, подменяем src по номеру кадра
  function clip(parent, dir, css) {
    const img = h('img', null, parent, null, 'position:absolute;object-fit:cover;' + (css || ''));
    img._dir = dir; img._cur = -1;
    img.decoding = 'sync';
    return img;
  }
  function clipAt(img, sec, nframes) {
    let i = Math.floor(sec * FPS);
    if (nframes) i = ((i % nframes) + nframes) % nframes;
    i += 1;
    if (img._cur === i) return;
    img._cur = i;
    img.src = `${img._dir}/f_${String(i).padStart(4, '0')}.jpg`;
    pending.push(img.decode().catch(() => { }));
  }

  // ── Мелкие готовые элементы
  const CURSOR = `<svg viewBox="0 0 40 40" width="40" height="40"><path d="M6 3 L6 33 L14 25 L19 37 L24 35 L19 23 L31 23 Z" fill="#fff" stroke="#04100C" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
  // курсор, который ходит по ключевым точкам [[t,x,y,click?],...]
  function cursor(parent, keys, S) {
    const c = h('div', 'cursor', parent, CURSOR);
    const rp = h('div', 'ripple', parent);
    keys.forEach(k => { if (k[3]) S.cue(k[0], 'click'); });
    return lt => {
      let x = keys[0][1], y = keys[0][2];
      for (let i = 0; i < keys.length - 1; i++) {
        const a = keys[i], b = keys[i + 1];
        if (lt >= a[0] && lt < b[0]) {
          const tt = Ease.io((lt - a[0]) / (b[0] - a[0]));
          x = lerp(a[1], b[1], tt); y = lerp(a[2], b[2], tt);
          // дуга, чтобы движение не было линейкой
          y -= Math.sin(tt * Math.PI) * Math.min(80, Math.abs(b[1] - a[1]) * .12);
          break;
        }
        if (lt >= b[0]) { x = b[1]; y = b[2]; }
      }
      let pressed = 0, rip = null;
      keys.forEach(k => { if (k[3] && lt >= k[0] - .08 && lt < k[0] + .5) { rip = (lt - k[0] + .08) / .58; if (lt < k[0] + .12) pressed = 1; } });
      tf(c, x - 6, y - 3, pressed ? .86 : 1);
      op(c, P(lt, keys[0][0] - .3, keys[0][0]) * (1 - P(lt, keys[keys.length - 1][0] + .4, keys[keys.length - 1][0] + .7)));
      if (rip != null) {
        const R = 10 + Ease.outExpo(rip) * 60;
        Object.assign(rp.style, { visibility: 'visible', left: (x - R) + 'px', top: (y - R) + 'px', width: 2 * R + 'px', height: 2 * R + 'px', opacity: 1 - rip });
      } else rp.style.visibility = 'hidden';
      return [x, y];
    };
  }

  function logoSvg(parent, size, css) {
    const s = svg(parent, 76, 76, LOGO, css);
    s.setAttribute('width', size); s.setAttribute('height', size);
    s.classList.add('logo-svg'); s.style.overflow = 'visible';
    const lines = [...s.querySelectorAll('line')], nodes = [...s.querySelectorAll('circle')];
    lines.forEach(l => { const len = Math.hypot(l.x2.baseVal.value - l.x1.baseVal.value, l.y2.baseVal.value - l.y1.baseVal.value); l._len = len; l.style.strokeDasharray = len; });
    nodes.forEach(n => { n.style.transformOrigin = `${n.cx.baseVal.value}px ${n.cy.baseVal.value}px`; n.style.transformBox = 'view-box'; });
    // анимация сборки знака: узлы → линии
    s.anim = (lt, t0) => {
      nodes.forEach((n, i) => { const p = P(lt, t0 + i * .12, t0 + i * .12 + .5, 'outBack2'); n.style.transform = `scale(${p})`; });
      lines.forEach((l, i) => { const p = P(lt, t0 + .35 + i * .1, t0 + .75 + i * .1, 'io'); l.style.strokeDashoffset = l._len * (1 - p); });
    };
    return s;
  }

  // SVG-линия «рисуется»: el — path/polyline
  function drawPath(el, p) {
    if (!el._len) { el._len = el.getTotalLength(); el.style.strokeDasharray = el._len; }
    el.style.strokeDashoffset = el._len * (1 - p);
  }

  // все картинки декодированы, шрифты на месте — можно снимать
  async function ready() {
    await document.fonts.ready;
    await Promise.all([...document.images].filter(i => i.src).map(i => i.decode().catch(() => { })));
    window.READY = true;
  }

  window.E = {
    ready,
    W, H, FPS, clamp, lerp, Ease, P, PIO, rnd, mulberry, h, svg, tf, op, show, split, chars, scramble, type, count, fmt, esc,
    init, scene, renderAt, clip, clipAt, cursor, logoSvg, drawPath, LOGO,
    hook: f => hooks.push(f), bg: cfg => Object.assign(bgCfg, cfg),
    get CUES() { return CUES; },
  };
  window.renderAt = renderAt;
})();
