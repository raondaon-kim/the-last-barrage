// 지도 위의 효과: 폭발, 명중, 포탄, 물보라, 정신, 레벨업. 그림은 전투 장면과 같은 효과 시트(assets/fx)를 쓴다
// 효과 하나는 { k: 종류, t0: 시작 시각, life: 길이(초), low: 기체 아래에 그리는가 }이고, 그릴 때마다 지난 시간으로 자리를 셈한다
(function (root) {
  'use strict';
  const { pic, Settings, calm, Dye } = root.UI, INK = '#26242e', TW = 80, TH = 64, TAU = Math.PI * 2;
  let L = [], marks = [], quakes = [], jolts = [], flash = null, punch = null, no = 0;
  const now = () => performance.now(), rate = () => Settings.speed || 1;
  const rnd = s => { const x = Math.sin(s * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
  const age = (e, t) => (t - e.t0) / 1000 * rate();
  const add = (k, o, at) => { const e = { k, life: 0.5, seed: ++no, ...o, t0: now() + (at || 0) / rate() }; L.push(e); if (L.length > 900) L.splice(0, L.length - 900); return e; };
  // 처음 터지는 순간에 그림을 풀면 화면이 걸린다. 전투가 열린 뒤 한 화면에 하나씩 거의 투명하게 그려 미리 풀어 둔다
  const FIRST = ['hit', 'boom', 'smoke', 'dust', 'debris', 'scorch', 'muzzle', 'slash', 'aura', 'dirt', 'fire', 'crackmark', 'incoming', 'chaff', 'splash', 'salt', 'splat']; let cold = [];
  const warm = g => { const n = cold.shift(); if (!n) return; const i = pic('fx/' + n); if (!i.ok) { if (!i.bad) cold.push(n); return; } g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 0.003; g.drawImage(i, 0, 0, 288, 384, 0, 0, 144, 192); g.restore(); };
  const reset = () => { cold = FIRST.filter(n => root.Frames.fx[n]); L = []; marks = []; quakes = []; jolts = []; flash = punch = null; };

  /* ───────── 그리기 ───────── */
  // 색을 입힌 시트. 정신마다 기운의 색이 다르다
  function sheetPic(n, tint) {
    const i = pic('fx/' + n); if (!tint || !i.ok) return i; const id = 'map' + n + tint, old = Dye.get(id); if (old) return old;
    const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = tint; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); return Dye.put(id, c);
  }
  const DRAW = {
    // 여덟 장짜리 시트. 땅에서 솟는 것은 발밑에, 나머지는 가운데에 맞춘다
    sheet(g, e, t) {
      const F = root.Frames.fx[e.n], i = sheetPic(e.n, e.tint); if (!F || !i.width) return; const n = Math.floor(t * (e.fps || 13)) + (e.from || 0), f = e.still != null ? e.still : e.loop ? n % 8 : Math.min(7, n);
      const [cw, ch] = F, r = f >> 2, k = e.w / cw; let a = e.a == null ? 1 : e.a; if (e.fade && t > e.life - e.fade) a *= Math.max(0, (e.life - t) / e.fade);
      g.save(); g.globalAlpha = a; g.translate(e.x + (e.vx || 0) * t, e.y + (e.vy || 0) * t); if (e.rot) g.rotate(e.rot); g.scale(e.dir || 1, e.sy || 1); g.drawImage(i, (f % 4) * cw, r * ch, cw, ch, -e.w / 2 + (e.ox || 0), -F[2 + r] * k, e.w, ch * k); g.restore();
    },
    // 땅 위로 퍼지는 고리: 잉크 선 두 줄 사이에 밝은 띠
    ring(g, e, t) {
      const k = Math.min(1, t / e.life), q = 1 - Math.pow(1 - k, 3), r = (e.r0 || 14) + (e.r - (e.r0 || 14)) * q, w = (e.lw || 26) * (1 - k); if (w < 0.7) return; g.save(); g.globalAlpha = 1 - k * k * 0.6; g.lineWidth = w + 6; g.strokeStyle = INK; g.beginPath(); g.ellipse(e.x, e.y, r, r * (e.flat || 0.5), 0, 0, TAU); g.stroke(); g.lineWidth = w; g.strokeStyle = e.c || '#FFF3CE'; g.stroke(); g.restore();
    },
    // 땅과 기체에 비치는 빛
    glow(g, e, t) {
      const k = t / e.life, a = (e.a || 0.7) * (1 - k) * (1 - k); if (a <= 0.01) return; g.save(); g.globalCompositeOperation = 'lighter'; g.translate(e.x, e.y); g.scale(1, e.flat || 0.62); const q = g.createRadialGradient(0, 0, 0, 0, 0, e.r); q.addColorStop(0, `rgba(${e.c},${a})`); q.addColorStop(0.45, `rgba(${e.c},${a * 0.38})`); q.addColorStop(1, `rgba(${e.c},0)`); g.fillStyle = q; g.beginPath(); g.arc(0, 0, e.r, 0, TAU); g.fill(); g.restore();
    },
    // 파편과 흙덩이: 솟았다가 떨어져 한 번 튄다
    bit(g, e, t) {
      const G = e.g || 900, land = (e.vy + Math.sqrt(e.vy * e.vy + 2 * G * Math.max(0, e.h))) / G; let x = e.x + e.vx * t, y = e.y - e.h - e.vy * t + G * t * t / 2, rot = e.spin * t;
      if (t > land) { const u = t - land, v2 = (G * land - e.vy) * 0.3, back = 2 * v2 / G; x = e.x + e.vx * land + e.vx * 0.35 * Math.min(u, back); y = u < back ? e.y - v2 * u + G * u * u / 2 : e.y; rot = e.spin * land + e.spin * 0.4 * Math.min(u, back); }
      const out = Math.min(1, (e.life - t) / 0.22); if (out <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.scale(out, out);
      if (e.n === 'debris') { const i = pic('fx/debris'), F = root.Frames.fx.debris; if (i.ok) { const s = e.s / 170, f = e.seed % 8; g.drawImage(i, (f % 4) * F[0], (f >> 2) * F[1], F[0], F[1], -F[0] * s / 2, -F[1] * s / 2, F[0] * s, F[1] * s); } }
      else if (e.n === 'drop') { g.fillStyle = e.c; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, e.s * 0.34, e.s * 0.5, 0, 0, TAU); g.stroke(); g.fill(); }
      else { g.fillStyle = e.c; g.strokeStyle = INK; g.lineWidth = 2.2; g.beginPath(); for (let j = 0; j < 5; j++) { const a = j / 5 * TAU, q = e.s * (0.34 + rnd(e.seed + j) * 0.26); g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.stroke(); g.fill(); }
      g.restore();
    },
    // 사방으로 뻗는 불똥 줄기
    dash(g, e, t) {
      const k = t / e.life, q = 1 - Math.pow(1 - k, 2.4), r1 = e.r0 + (e.r - e.r0) * q, r0 = e.r0 + (e.r - e.r0) * Math.max(0, q * 1.5 - 0.5), c = Math.cos(e.ang), s = Math.sin(e.ang) * 0.78; if (r1 - r0 < 2) return; g.lineCap = 'round'; for (const [col, w] of [[INK, e.w + 4], [e.c, e.w]]) { g.strokeStyle = col; g.lineWidth = w * (1 - k * 0.6); g.beginPath(); g.moveTo(e.x + c * r0, e.y + s * r0); g.lineTo(e.x + c * r1, e.y + s * r1); g.stroke(); }
    },
    // 네 갈래 별빛: 정신과 레벨업
    star(g, e, t) {
      const k = t / e.life, s = e.s * Math.sin(Math.min(1, k * 1.05) * Math.PI); if (s < 0.8) return; g.save(); g.translate(e.x + (e.vx || 0) * t, e.y - (e.vy || 0) * t); g.beginPath(); if (e.plus) { const a = s * 0.33, b = s; for (const [px, py] of [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]]) g.lineTo(px * 0.8, py * 0.8); } else for (let j = 0; j < 8; j++) { const a = j / 8 * TAU - Math.PI / 2, q = j % 2 ? s * 0.28 : s; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 3; g.strokeStyle = INK; g.stroke(); g.fillStyle = e.c; g.fill(); g.restore();
    },
    // 위로 솟는 빛기둥
    beam(g, e, t) {
      const k = t / e.life, open = Math.min(1, t / 0.09), w = e.w * open * (1 - k * 0.55), a = (e.a || 0.6) * (1 - k); g.save(); g.globalCompositeOperation = 'lighter'; const q = g.createLinearGradient(0, e.y - e.h, 0, e.y); q.addColorStop(0, `rgba(${e.c},0)`); q.addColorStop(0.7, `rgba(${e.c},${a * 0.6})`); q.addColorStop(1, `rgba(${e.c},${a})`); g.fillStyle = q; for (const m of [1, 0.5]) { g.beginPath(); g.moveTo(e.x - w * m / 2, e.y - e.h); g.lineTo(e.x + w * m / 2, e.y - e.h); g.lineTo(e.x + w * m * 0.42, e.y); g.lineTo(e.x - w * m * 0.42, e.y); g.fill(); } g.restore();
    },
    // 떨어지는 포탄: 불꼬리를 끌고 비스듬히 내리꽂힌다
    fall(g, e, t) {
      const F = root.Frames.fx.incoming, i = pic('fx/incoming'), k = Math.min(1, t / e.life), d = (1 - k) * e.h, x = e.x - d * 0.3, y = e.y - d; if (!F || !i.ok) return; const f = (Math.floor(t * 24) + e.seed) % 8, r = f >> 2, q = e.w / F[0]; g.save(); g.translate(x, y); g.rotate(-0.29); g.drawImage(i, (f % 4) * F[0], r * F[1], F[0], F[1], -e.w / 2, -F[2 + r] * q, e.w, F[1] * q); g.restore();
    },
    // 날아가는 탄: line은 곧게, arc는 포물선으로
    shot(g, e, t) {
      const k = Math.min(1, t / e.life), P = q => [e.x + (e.x1 - e.x) * q, e.y + (e.y1 - e.y) * q - (e.up || 0) * 4 * q * (1 - q)], [x, y] = P(k), [px, py] = P(Math.max(0, k - (e.tail || 0.16)));
      g.lineCap = 'round'; for (const [c, w] of [[INK, e.w + 5], [e.c || '#FFD25A', e.w], ['#FFF8E0', e.w * 0.4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(px, py); if (e.up) { const [mx, my] = P(Math.max(0, k - (e.tail || 0.16) / 2)); g.lineTo(mx, my); } g.lineTo(x, y); g.stroke(); }
      if (e.ball) { g.fillStyle = e.ball; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.arc(x, y, e.w * 1.15, 0, TAU); g.fill(); g.stroke(); }
    },
    // 바람 줄기
    gust(g, e, t) {
      const k = t / e.life, q = Math.min(1, k * 1.5), r = Math.max(0, k * 1.5 - 0.5); g.save(); g.lineCap = 'round'; for (const [c, w] of [['rgba(38,36,46,.45)', 7], ['rgba(248,250,255,.92)', 3.4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let j = 0; j <= 14; j++) { const m = r + (q - r) * j / 14, x = e.x + e.dx * m, y = e.y + e.dy * m + Math.sin(m * 5 + e.seed) * 9; j ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } g.restore();
    },
  };
  function run(g, low) { const t = now(); for (const e of L) { if (!!e.low !== low) continue; const a = age(e, t); if (a < 0 || a > e.life) continue; DRAW[e.k](g, e, a); } }
  function under(g) { for (const m of marks) { const F = root.Frames.fx.scorch, i = pic('fx/scorch'); if (!F || !i.ok) continue; const a = Math.min(1, age(m, now()) / 0.25); if (a <= 0) continue; g.save(); g.globalAlpha = a * (m.a || 0.86); g.drawImage(i, (m.f % 4) * F[0], (m.f >> 2) * F[1], F[0], F[1], m.x - m.w / 2, m.y - m.w * F[1] / F[0] / 2, m.w, m.w * F[1] / F[0]); g.restore(); } run(g, true); }
  function over(g) { run(g, false); const t = now(); L = L.filter(e => age(e, t) <= e.life); }
  // 화면 흔들림, 번쩍임, 확대. 움직임 줄이기를 켜면 모두 멈춘다
  function shift() { if (calm()) return [0, 0]; const t = now(), n = Math.floor(t / 34); let a = 0; quakes = quakes.filter(q => age(q, t) < q.life); for (const q of quakes) { const k = age(q, t); if (k >= 0) a = Math.max(a, q.a * Math.pow(1 - k / q.life, 1.4)); } return a ? [(rnd(n) - 0.5) * 2 * a, (rnd(n + 7) - 0.5) * 1.6 * a] : [0, 0]; }
  function zoom() { if (!punch || calm()) return 1; const k = age(punch, now()) / punch.life; if (k < 0) return 1; if (k >= 1) { punch = null; return 1; } return 1 + punch.a * (1 - k) * (1 - k); }
  function veil(g, w, h) { if (!flash || calm()) return; const k = age(flash, now()) / flash.life; if (k < 0) return; if (k >= 1) { flash = null; return; } g.fillStyle = `rgba(${flash.c},${flash.a * (1 - k)})`; g.fillRect(0, 0, w, h); }
  const quake = (a, ms, at) => quakes.push({ t0: now() + (at || 0) / rate(), life: ms / 1000, a });
  // 폭발에 밀려 옆의 기체가 잠깐 들썩인다
  function hop(cx, cy) { if (calm()) return 0; const t = now(); jolts = jolts.filter(j => age(j, t) < 0.6); let y = 0; for (const j of jolts) { const d = Math.hypot(cx - j.x, (cy - j.y) * 1.25); if (d > j.r || d < 12) continue; const k = (age(j, t) - d / 1500) / 0.24; if (k > 0 && k < 1) y -= Math.sin(k * Math.PI) * j.a * (1 - d / j.r); } return y; }

  /* ───────── 여러 효과를 묶은 것 ───────── */
  // 그 칸의 땅에 맞는 먼지: 물, 보리, 소금과 눈, 흙
  function soil(ch, look) { if (ch === 'w' || ch === 'W' || ch === '~') return 'splash'; if (ch === 'b' || ch === '_') return 'chaff'; if (ch === '.' || ch === 's' || ch === 'S' || ch === 'h' || ['salt', 'snow', 'night'].includes(look)) return 'salt'; if (ch === 'f' || ch === '=' || ch === 'g' || ch === 'k' || ['city', 'dam', 'under', 'harbor'].includes(look)) return 'dust'; return 'dirt'; }
  const CLOD = { salt: '#EEF1F8', dust: '#A9AFC0', dirt: '#6E4A32', chaff: '#D9A93A', splash: '#7FB4D6' };
  const sheet = (n, x, y, w, o, at) => add('sheet', { n, x, y, w, life: 8 / ((o && o.fps) || 13), ...o }, at);
  const spread = (x, y, n, o, at) => { if (calm()) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const s = ++no, a = (o.a0 == null ? 0 : o.a0) + (o.a1 == null ? TAU : o.a1 - o.a0) * ((i + rnd(s) * 0.8) / n); add('dash', { x, y, ang: a, r0: o.r0 || 12, r: (o.r || 90) * (0.6 + rnd(s + 3) * 0.6), c: i % 3 ? o.c || '#FFD25A' : '#FFF8E0', w: (o.w || 5) * (0.6 + rnd(s + 5) * 0.6), life: (o.life || 0.24) * (0.75 + rnd(s + 9) * 0.5) }, at); } };
  const throwBits = (x, y, n, o, at) => { if (calm()) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const s = ++no, v = (o.v || 260) * (0.45 + rnd(s) * 0.75), side = o.dir ? o.dir * (0.25 + rnd(s + 1)) : (rnd(s + 1) - 0.5) * 2; add('bit', { n: o.n, x: x + (rnd(s + 2) - 0.5) * 24, y: y + (rnd(s + 7) - 0.5) * 22, h: o.h == null ? 30 : o.h * rnd(s + 4), vx: side * v, vy: (o.up || 320) * (0.5 + rnd(s + 3) * 0.7), spin: (rnd(s + 5) - 0.5) * 16, s: (o.s || 16) * (0.7 + rnd(s + 6) * 0.7), c: o.c, life: (o.life || 0.95) * (0.8 + rnd(s + 8) * 0.4) }, at); } };
  const stars = (x, y, n, o, at) => { if (calm()) n = Math.ceil(n / 3); for (let i = 0; i < n; i++) { const s = ++no; add('star', { x: x + (rnd(s) - 0.5) * (o.wide || 84), y: y - rnd(s + 1) * (o.tall || 60), vx: (rnd(s + 2) - 0.5) * 20, vy: 40 + rnd(s + 3) * 90, s: (o.s || 11) * (0.6 + rnd(s + 4) * 0.8), c: o.c || '#FFE28A', plus: o.plus, life: (o.life || 0.6) * (0.7 + rnd(s + 5) * 0.6) }, (at || 0) + i * (o.gap == null ? 34 : o.gap)); } };

  const M = {
    TW, TH, reset, warm, under, over, shift, zoom, veil, quake, hop, soil,
    // 발밑의 먼지. big은 1이 한 칸 너비쯤
    puff(x, y, ch, look, big, at) { const n = soil(ch, look), b = big || 1; sheet(n, x, y, 104 * b, { fps: 15 }, at); if (b > 1.1) throwBits(x, y, Math.round(4 * b), { n: n === 'splash' ? 'drop' : 'clod', c: CLOD[n], s: 11, v: 150 * b, up: 260 * b, h: 0, life: 0.7 }, at); },
    // 걸음마다
    step(x, y, ch, look, heavy) { const n = soil(ch, look); if (n === 'dust' && !heavy) return; sheet(n, x, y + 3, heavy ? 96 : n === 'chaff' || n === 'splash' ? 74 : 54, { fps: 18, from: 1, a: 0.95 }); if (heavy) quake(4, 130); },
    // 명중: 번쩍이는 별, 불똥, 튀는 쇳조각
    hit(x, y, o = {}) {
      const d = o.dir || 1, b = o.crit ? 1.45 : o.heavy ? 1.2 : 1; if (o.paint) { sheet('splat', x, y, 128 * b, { fps: 14, tint: o.paint }); throwBits(x, y + 30, 6, { n: 'drop', c: o.paint, s: 12, v: 190, up: 250 }); quake(4, 140); return; }
      if (o.water) { sheet('splash', x, y + 34, 128 * b, { fps: 15 }); throwBits(x, y + 30, 8, { n: 'drop', c: CLOD.splash, s: 13, v: 230, up: 300, dir: d }); quake(5, 160); return; }
      if (o.melee) sheet('slash', x - 8 * d, y, 168 * b, { fps: 16, dir: d }); else sheet(o.heavy ? 'boom' : 'hit', x, y, (o.heavy ? 150 : 116) * b, { fps: 15 });
      add('glow', { low: 1, x, y: y + 24, r: 120 * b, c: '255,190,90', a: 0.55, life: 0.26 }); spread(x, y, Math.round(9 * b), { r: 88 * b, a0: d > 0 ? -1.15 : 2, a1: d > 0 ? 1.15 : 4.3, w: 5 }); throwBits(x, y + 34, Math.round((o.heavy ? 6 : 4) * b), { n: 'debris', s: 15 * b, v: 230 * b, up: 270, dir: d, life: 0.75 }); if (o.crit) add('ring', { low: 1, x, y: y + 30, r: 130, c: '#FFD25A', life: 0.3 }); quake(o.crit ? 13 : o.heavy ? 9 : 6, o.crit ? 300 : 190); if (o.crit && !calm()) punch = { t0: now(), life: 0.24, a: 0.045 };
    },
    // 빗나감: 뒤쪽 땅에 먼지만 인다
    miss(x, y, ch, look, d) { sheet(soil(ch, look), x + 44 * (d || 1), y + 34, 84, { fps: 16 }); },
    // 총과 대포. 돌아오는 값은 맞을 때까지의 밀리초
    fire(x0, y0, x1, y1, o = {}) {
      const d = x1 >= x0 ? 1 : -1, len = Math.hypot(x1 - x0, y1 - y0), rot = Math.atan2(y1 - y0, (x1 - x0) * d) * d; sheet('muzzle', x0, y0, o.heavy ? 132 : 84, { fps: 17, dir: d, rot, ox: (o.heavy ? 132 : 84) / 2 }); add('glow', { low: 1, x: x0, y: y0 + 30, r: o.heavy ? 120 : 80, c: '255,200,110', a: 0.45, life: 0.16 });
      if (o.arc) { const ms = 170 + len * 0.42; add('shot', { x: x0, y: y0, x1, y1, up: 46 + len * 0.2, w: 7, ball: o.ball || '#4A4654', c: '#C9CCD8', tail: 0.2, life: ms / 1000 }); return ms; }
      if (o.heavy) { const ms = 50 + len * 0.16; add('shot', { x: x0, y: y0, x1, y1, w: 8, c: '#FFB23E', tail: 0.42, life: ms / 1000 }); quake(6, 150); return ms; }
      const ms = 40 + len * 0.17; for (let i = 0; i < 3; i++) add('shot', { x: x0, y: y0 + (i - 1) * 4, x1: x1 + (rnd(no + i) - 0.5) * 22, y1: y1 + (rnd(no + i + 4) - 0.5) * 22, w: 4.5, c: '#FFD25A', tail: 0.3, life: ms / 1000 }, i * 46); return ms + 60;
    },
    // 기체가 터진다. boss는 여러 번 작게 터진 뒤 크게. 돌아오는 값은 큰 폭발까지의 밀리초
    destroy(x, y, h, o = {}) {
      const big = o.boss ? 1.5 : o.small ? 0.72 : 1, lead = o.small ? 90 : o.boss ? 780 : 270, n = o.small ? 1 : o.boss ? 6 : 3, ch = o.ch, look = o.look, g = soil(ch, look), wet = g === 'splash', mid = y - h * 0.42;
      for (let i = 0; i < n; i++) { const s = ++no, px = x + (rnd(s) - 0.5) * h * 0.62, py = y - h * (0.18 + rnd(s + 2) * 0.62), at = i * (lead / n); sheet('boom', px, py, 74 + rnd(s + 4) * 34, { fps: 19 }, at); spread(px, py, 5, { r: 60, w: 4 }, at); quake(5, 130, at); }
      sheet('boom', x, mid - 18 * big, 292 * big, { fps: 12.5 }, lead); if (o.boss) { sheet('boom', x - 92, mid + 26, 190, { fps: 12 }, lead + 110); sheet('boom', x + 96, mid + 8, 210, { fps: 12 }, lead + 190); sheet('boom', x + 6, mid - 84, 230, { fps: 11.5 }, lead + 270); }
      sheet(g, x, y + 8, 250 * big, { low: 1, fps: 12 }, lead + 40); add('ring', { low: 1, x, y, r: 250 * big, lw: 38 * big, c: wet ? '#D6ECF8' : '#FFE9B0', life: 0.42 }, lead); if (o.boss) add('ring', { low: 1, x, y, r: 380, lw: 30, c: '#FFD25A', life: 0.55 }, lead + 180);
      add('glow', { low: 1, x, y: y - 10, r: 330 * big, c: '255,150,60', a: 0.85, life: 0.62 }, lead); add('glow', { x, y: mid, r: 210 * big, flat: 1, c: '255,214,140', a: 0.7, life: 0.2 }, lead);
      spread(x, mid, Math.round(18 * big), { r0: 40, r: 210 * big, w: 8, life: 0.32 }, lead); throwBits(x, y + 6, Math.round(13 * big), { n: 'debris', s: 25 * big, v: 330 * big, up: 470, h: h * 0.7, life: 1.5 }, lead); throwBits(x, y + 6, Math.round(9 * big), { n: wet ? 'drop' : 'clod', c: CLOD[g], s: 14, v: 260 * big, up: 380, h: 0, life: 1 }, lead);
      sheet('smoke', x + 14, y - 34 * big, 118 * big, { loop: 1, fps: 9, life: 2.6, fade: 0.9, a: 0.92 }, lead + 420); if (!wet && !o.small) { sheet('fire', x - 16, y + 2, 46 * big, { loop: 1, fps: 12, life: 2.1, fade: 0.4 }, lead + 420); sheet('fire', x + 22, y + 6, 34 * big, { loop: 1, fps: 12, from: 3, life: 1.7, fade: 0.4 }, lead + 480); }
      if (!wet) { marks.push({ x, y: y - 2, w: 142 * big, f: ++no % 8, t0: now() + lead / rate() }); if (marks.length > 40) marks.shift(); }
      quake(o.boss ? 26 : 17 * big, o.boss ? 850 : 480, lead); jolts.push({ t0: now() + lead / rate(), x, y, r: 260 * big, a: 20 }); if (!calm() && !o.small) { flash = { t0: now() + lead / rate(), life: o.boss ? 0.3 : 0.17, a: o.boss ? 0.7 : 0.34, c: '255,244,214' }; punch = { t0: now() + lead / rate(), life: o.boss ? 0.5 : 0.32, a: o.boss ? 0.1 : 0.06 }; } return lead;
    },
    // 하늘에서 떨어지는 포탄 한 발
    shell(x, y, ch, look, full, at) {
      add('fall', { x, y, h: 720, w: full ? 150 : 118, life: 0.2 }, at); at = (at || 0) + 200; sheet('boom', x, y - 30, full ? 178 : 132, { fps: 14 }, at); add('glow', { low: 1, x, y, r: 150, c: '255,160,70', a: 0.6, life: 0.3 }, at); if (!full) return; sheet(soil(ch, look), x, y + 14, 168, { low: 1, fps: 13 }, at + 30); add('ring', { low: 1, x, y, r: 120, lw: 18, life: 0.3 }, at); throwBits(x, y + 6, 5, { n: 'clod', c: CLOD[soil(ch, look)], s: 13, v: 230, up: 400, h: 0 }, at);
    },
    // 저격: 총구, 빛줄기, 명중
    snipe(x0, y0, x1, y1, hit) { const d = x1 >= x0 ? 1 : -1; add('ring', { low: 1, x: x0, y: y0 + 20, r: 70, lw: 12, c: '#FF9C86', life: 0.3 }); sheet('muzzle', x0, y0, 120, { fps: 17, dir: d, ox: 60, rot: Math.atan2(y1 - y0, (x1 - x0) * d) * d }); add('shot', { x: x0, y: y0, x1, y1, w: 9, c: '#FFE28A', tail: 0.8, life: 0.12 }); add('shot', { x: x0, y: y0, x1, y1, w: 3, c: '#FFFFFF', tail: 1, life: 0.26 }, 40); if (hit) setTimeout(() => M.hit(x1, y1, { dir: d, heavy: 1 }), 100 / rate()); },
    // 기운이 솟는다. 색은 정신의 종류에 따라
    aura(x, y, h, tint, rgb, big) { const w = Math.max(118, h * 1.12) * (big || 1); sheet('aura', x, y + 9, w, { fps: 13, tint, sy: Math.max(1, h / 105) }); add('beam', { low: 1, x, y: y + 6, w: w * 0.95, h: h * 2.3, c: rgb, a: 0.5, life: 0.6 }); add('ring', { low: 1, x, y: y + 2, r: w * 0.95, lw: 13, c: tint || '#FFE9A0', life: 0.42 }); stars(x, y - h * 0.2, Math.round(8 * (big || 1)), { c: tint || '#FFE28A', wide: w * 0.95, tall: h * 0.8 }, 120); },
    heal(x, y, h) { stars(x, y - h * 0.15, 8, { c: '#A8E6B0', plus: 1, s: 10, wide: 74, tall: h * 0.7, life: 0.75 }); add('ring', { low: 1, x, y, r: 74, lw: 10, c: '#BFEBC4', life: 0.4 }); add('glow', { low: 1, x, y: y - 10, r: 100, c: '130,230,150', a: 0.42, life: 0.55 }); },
    levelup(x, y, h) { M.aura(x, y, h, null, '255,226,130', 1.28); add('ring', { low: 1, x, y, r: 210, lw: 20, c: '#FFE28A', life: 0.6 }, 190); add('beam', { x, y: y + 6, w: 128, h: h * 3, c: '255,236,170', a: 0.55, life: 0.85 }, 90); stars(x, y, 16, { c: '#FFF1B8', wide: 150, tall: h * 1.1, s: 14, life: 0.85, gap: 40 }, 160); spread(x, y - h * 0.45, 12, { r0: 46, r: 150, c: '#FFE28A', w: 5, life: 0.36 }, 190); },
    // 합류와 떠남
    arrive(x, y, ch, look) { add('ring', { low: 1, x, y, r: 120, lw: 14, c: '#FFE9A0', life: 0.42 }); M.puff(x, y + 6, ch, look, 1.25); stars(x, y, 6, { wide: 90, tall: 80 }); },
    leave(x, y, ch, look) { M.puff(x, y + 6, ch, look, 0.9); },
    done(x, y) { add('ring', { low: 1, x, y, r: 92, lw: 13, c: '#CFE6D6', life: 0.42 }); stars(x, y + 10, 7, { c: '#E4F6DE', wide: 76, tall: 44 }); },
    spot(x, y, c) { add('ring', { low: 1, x, y, r: 96, lw: 14, c: c || '#FF9C86', life: 0.36 }); add('ring', { low: 1, x, y, r: 62, lw: 9, c: '#FFFFFF', life: 0.28 }, 90); },
    gust(x, y, dx, dy, n) { for (let i = 0; i < (n || 9); i++) { const s = ++no; add('gust', { x: x + (rnd(s) - 0.5) * 210 - dx * 0.3, y: y + (rnd(s + 1) - 0.5) * 150, dx: dx * (0.8 + rnd(s + 2) * 0.6), dy: dy * (0.8 + rnd(s + 3) * 0.6), life: 0.42 + rnd(s + 4) * 0.25 }, i * 42); } },
    // 포탄이 떨어질 칸: 땅에 포탄 그림자가 커지고 붉은 테두리가 조여 든다
    target(g, x, y, n) {
      const F = root.Frames.fx.crackmark, i = pic('fx/crackmark'); g.fillStyle = 'rgba(70,24,26,.3)'; g.fillRect(x - TW / 2 + 2, y - TH / 2 + 2, TW - 4, TH - 4); if (!F || !i.ok) return; const f = calm() ? 3 : [0, 0, 1, 2, 3, 3, 4, 4][n % 8], r = f >> 2, w = 76, k = w / F[0]; g.drawImage(i, (f % 4) * F[0], r * F[1], F[0], F[1], x - w / 2, y - F[1] * k / 2, w, F[1] * k);
    },
    // 타고 있는 칸: 시트를 돌리고 땅에 빛을 비춘다
    blaze(g, x, y, n, a) {
      const F = root.Frames.fx.fire, i = pic('fx/fire'); if (!F || !i.ok) return; const f = n % 8, r = f >> 2, w = 58 + 26 * a, k = w / F[0], q = 0.26 + 0.07 * Math.sin(n * 1.7); g.save(); g.globalCompositeOperation = 'lighter'; g.translate(x, y + 14); g.scale(1, 0.55); const c = g.createRadialGradient(0, 0, 0, 0, 0, 86); c.addColorStop(0, `rgba(255,140,50,${q})`); c.addColorStop(1, 'rgba(255,140,50,0)'); g.fillStyle = c; g.beginPath(); g.arc(0, 0, 86, 0, TAU); g.fill(); g.restore();
      const e = (n * 0.045 + rnd(x + y)) % 1; g.fillStyle = `rgba(62,56,70,${0.42 * (1 - e)})`; g.beginPath(); g.arc(x + Math.sin(n * 0.2 + x) * 7 + e * 16, y - 26 - e * 46, 8 + e * 13, 0, TAU); g.fill(); g.drawImage(i, (f % 4) * F[0], r * F[1], F[0], F[1], x - w / 2, y + 22 - F[2 + r] * k, w, F[1] * k);
    },
    get busy() { return L.length; },
  };
  root.MapFx = M;
})(typeof window !== 'undefined' ? window : globalThis);
