// 셀 무대: 전투 장면을 그리는 도구. 원근 바닥, 배경, 기체 셀, 손그림 효과, 집중선, 글자, 카메라.
// 무엇을 언제 보여 줄지는 cutin.js가 정하고, 여기서는 지금 상태를 한 장 그리기만 한다
(function (root) {
  'use strict';
  const { Bmp } = root.UI, pic = n => Bmp.get(n) || root.UI.pic(n), FR = root.Frames || { pose: {}, fx: {} }, Particles = root.Particles;
  const W = 1600, H = 900, INK = '#26242e', FEET = 150;
  // 장소: f = 발밑의 종류(튀는 흙의 색과 효과), h = 배경 그림에서 지평선의 높이, sky·floor = 그림이 없을 때의 색, shade = 기체에 드리우는 빛
  const PLACES = {
    salt: { f: 'salt', h: 0.624, sky: '#6F93D6', floor: '#D9DFEE' }, night: { f: 'night', h: 0.638, sky: '#13295F', floor: '#5D77BC', shade: 'rgba(34,48,112,.40)' }, barley: { f: 'barley', h: 0.661, sky: '#3F8FDD', floor: '#A9764F' },
    stubble: { f: 'barley', sky: '#93A9C4', floor: '#B79A62' }, plateau: { f: 'earth', sky: '#9FB4CC', floor: '#B98F68' }, trench: { f: 'earth', sky: '#8F98A8', floor: '#85725F', shade: 'rgba(60,62,84,.16)' }, rain: { f: 'earth', sky: '#5E6A80', floor: '#66626A', shade: 'rgba(40,52,88,.28)', rain: 1 }, snow: { f: 'salt', sky: '#AEBBD4', floor: '#E4E9F2', snow: 1 }, fog: { f: 'salt', sky: '#BFC6D2', floor: '#B4BAC4', shade: 'rgba(168,178,196,.26)' }, city: { f: 'stone', sky: '#8D97B0', floor: '#9A9AA6' }, ash: { f: 'stone', sky: '#6B6672', floor: '#6E6970', shade: 'rgba(52,46,58,.26)' }, harbor: { f: 'stone', sky: '#7FA3CE', floor: '#A8A9B2' }, dam: { f: 'stone', sky: '#6E96CC', floor: '#B2B5C0' }, storm: { f: 'salt', sky: '#5A6478', floor: '#A7ADBC', shade: 'rgba(52,62,90,.24)', wind: 1 }, under: { f: 'stone', sky: '#23222C', floor: '#4B4A58', shade: 'rgba(24,24,44,.44)' }, dusk: { f: 'earth', sky: '#D98A5E', floor: '#7E5F62', shade: 'rgba(120,52,52,.20)' }, orchard: { f: 'earth', sky: '#6FA2D6', floor: '#8FA066' }, canal: { f: 'earth', sky: '#6A9BD6', floor: '#AC8B66' }, canalnight: { f: 'night', sky: '#13295F', floor: '#4E5690', shade: 'rgba(34,48,112,.40)' }, snownight: { f: 'night', sky: '#13295F', floor: '#7A8AC2', shade: 'rgba(34,48,112,.36)', snow: 1 } };
  const SHADOW = { salt: 'rgba(70,84,134,.55)', night: 'rgba(18,28,72,.62)', barley: 'rgba(74,44,34,.5)', earth: 'rgba(62,42,42,.5)', stone: 'rgba(44,44,64,.52)' };
  const placeOf = n => PLACES[n] || PLACES.salt;
  const rnd = s => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
  let g = null, sc = null;

  const blank = () => ({ look: 'salt', place: 'salt', dir: 1, t: 0, rt: 0, cam: { x: 0, y: -250, z: 1, r: 0 }, shake: 0, actors: [], fx: [], parts: new Particles(7), speed: null, focus: null, flat: null, line: null, insert: null, pilot: null, panels: null, bars: 0, front: 0, shells: [], beam: null, draws: [], hud: null, band: null, words: [] });

  /* ───────── 배경 ───────── */
  const made = {};
  function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  // 옆으로 끝없이 이어지도록 뒤집은 그림을 붙인다
  function wide(key, i, squash) {
    if (made[key]) return made[key]; if (!i.ok) return null; const h = Math.round(i.height * squash), c = canvas(i.width * 2, squash === 1 ? h : h * 2), x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
    for (let r = 0; r < (squash === 1 ? 1 : 2); r++) for (let k = 0; k < 2; k++) { x.save(); x.translate(k ? i.width * 2 : 0, r ? h * 2 : 0); x.scale(k ? -1 : 1, r ? -1 : 1); x.drawImage(i, 0, 0, i.width, h); x.restore(); }
    return (made[key] = c);
  }
  const mod = (a, n) => ((a % n) + n) % n;
  function strip(c, sy, sh, off, k, dy, dh) { // 원본의 [sy, sh] 줄을 k배로 늘려 화면 너비만큼 이어 그린다
    let sx = mod(off, c.width), x = 0; while (x < W) { const sw = Math.min(c.width - sx, (W - x) / k + 1); g.drawImage(c, sx, sy, sw, sh, x, dy, sw * k, dh); x += sw * k; sx = 0; }
  }
  const groundY = () => H / 2 - sc.cam.y * sc.cam.z;
  const horizonY = () => groundY() - FEET * Math.pow(sc.cam.z, 0.55);
  function backdrop() {
    if (sc.flat) { g.fillStyle = sc.flat; g.fillRect(-W, -H, W * 3, H * 3); return; }
    const L = sc.place, Q = placeOf(L), z = sc.cam.z, cx = sc.cam.x * sc.dir, gy = groundY(), hy = horizonY(), plate = wide('bt' + L, pic('bt/bt_' + L), 1), gn = groundPic(L), floor = gn && wide('gt' + gn, pic('bt/gt_' + gn), 0.42);
    g.fillStyle = Q.sky; g.fillRect(0, 0, W, H); g.fillStyle = Q.floor; g.fillRect(0, hy, W, H - hy + 2);
    if (plate) { const ph = plate.height, h0 = ph * (Q.h || 0.62), k = Math.max(1.04 * (1 + (z - 1) * 0.22), (hy + 6) / h0), sy = Math.max(0, h0 - hy / k); const room = Math.max(0, plate.width / 2 - W / k), far = Math.max(0, Math.min(room, (sc.dir > 0 ? 0 : room) + cx * 0.045)); strip(plate, sy, h0 - sy, far, k, hy - (h0 - sy) * k, (h0 - sy) * k + 1);
      if (!floor) strip(plate, h0, ph - h0, far + cx * 0.6, k, hy, H - hy + 1); else { const s = Math.min(26 * z, H - hy); strip(plate, h0, s / k, far + cx * 0.08, k, hy, s); } }
    if (floor) { const y0 = gy - hy, from = 24 * z; for (let dy = from; hy + dy < H;) { const st = dy < 110 ? 2 : dy < 220 ? 3 : 5, m = dy + st / 2, k = z * m / y0 * 1.15, v = mod(330 * y0 / m, floor.height), dv = Math.min(floor.height - v, Math.max(1, 330 * y0 / (m * m) * st)); strip(floor, v, dv, cx / 1.15 - W / 2 / k, k, hy + dy, st + 0.6); dy += st; } }
  }
  // 땅 그림: 그 장소의 것이 없으면 발밑의 종류가 같은 것을 쓴다
  const HAS = new Set((root.Assets || {}).bt || []); const groundPic = n => HAS.has('gt_' + n) ? n : HAS.has('gt_' + placeOf(n).f) ? placeOf(n).f : null;
  function front() {
    if (!sc.front || sc.flat || !['salt', 'night', 'barley', 'storm'].includes(sc.place)) return; const i = pic('bt/fg_' + (sc.look === 'barley' ? 'barley' : 'salt')), c = wide('fg' + (sc.look === 'barley'), i, 1); if (!c) return; const k = (sc.look === 'barley' ? 0.9 : 0.8) * sc.cam.z, h = c.height * k, y = H - h * 0.62 * sc.front + (groundY() - 700) * 1.3;
    if (y < H) { g.save(); if (sc.look === 'night') g.filter = 'brightness(.62) saturate(1.1)'; strip(c, 0, c.height, sc.cam.x * sc.dir * 1.9 / k, k, y, h); g.restore(); }
  }

  /* ───────── 기체 ───────── */
  function sheet(key, color, skin) {
    const i0 = pic('pose/' + key), i = skin && i0.ok && root.Skin ? root.Skin.get('pose/' + key, i0, skin) : i0; if (!color || !i0.ok) return i; const id = key + color + (skin || ''), old = root.UI.Dye.get(id); if (old) return old;
    const c = canvas(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); return root.UI.Dye.put(id, c);
  }
  // 갈래 색을 입힌 그림을 장면이 시작되기 전에 만들어 둔다
  async function dress(list) { for (const [key, skin] of list) { if (!pic('pose/' + key).ok) continue; sheet(key, '', skin); await new Promise(r => setTimeout(r, 0)); } }
  // 프레임의 어느 자리(가로 u, 세로 v: 0~1)가 세계 좌표로 어디인지
  function spot(a, u, v) { const p = FR.pose[a.img + '_' + a.pose[0]]; if (!p) return [a.x + a.h * (u - 0.5), a.y - a.h * (1 - v)]; const f = p.f[a.pose[1]], k = a.h * p.s, d = a.dir; return [a.x + d * (u * f[2] - f[4]) * k, a.y - rise(a) + (v * f[3] - f[5]) * k]; }
  // 떠다니는 기체는 땅에서 조금 떨어져 있다. 쓰러지면 내려앉는다
  const rise = a => a.kit && a.kit.fly && a.pose !== a.kit.down ? a.h * a.kit.fly + Math.sin(sc.rt / 260) * 9 : 0;
  function actor(a) {
    if (a.hide) return; const p = FR.pose[a.img + '_' + a.pose[0]], n24 = Math.floor(sc.rt / 42);
    const up = rise(a), lift = Math.max(0, -a.y) + up, sw = a.h * 0.42 * Math.max(0.35, 1 - lift / 700);
    if (!sc.flat) { g.fillStyle = (SHADOW[sc.look] || SHADOW.salt); g.beginPath(); g.ellipse(a.x + a.h * 0.03, 8, sw, sw * 0.115, 0, 0, 6.3); g.fill(); }
    g.save(); g.translate(a.x + (a.vib ? (n24 % 2 ? a.vib : -a.vib) : 0), a.y - up); if (a.rot) { g.translate(0, -a.h * 0.45); g.rotate(a.rot * a.dir); g.translate(0, a.h * 0.45); } g.scale(a.dir * (a.sx || 1), a.sy || 1);
    if (!p) { g.fillStyle = a.dir > 0 ? '#F0B429' : '#9E4B3B'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(-a.h * 0.3, -a.h, a.h * 0.6, a.h); g.fill(); g.stroke(); g.restore(); return; }
    const f = p.f[a.pose[1]], k = a.h * p.s, i = sheet(a.img + '_' + a.pose[0], a.flash || a.tint || placeOf(sc.place).shade, a.color); const put = (q, src) => q.drawImage(src, f[0], f[1], f[2], f[3], -f[4] * k, -f[5] * k, f[2] * k, f[3] * k);
    if (!i.ok) { g.restore(); return; }
    if (a.paint.length && !a.flash) { // 물감은 기체 위에만 묻는다
      const S = pic('fx/splat'), c = made.paint || (made.paint = canvas(1000, 1000)), x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 1000, 1000); x.translate(500, 900); put(x, i); x.globalCompositeOperation = 'source-atop';
      for (const q of a.paint) { const n = Math.min(7, Math.floor((sc.t - q.t0) / 95)), d = tint('splat', q.c), cw = S.width / 4, ch = S.height / 2; if (S.ok) x.drawImage(d, (n % 4) * cw, (n >> 2) * ch, cw, ch, q.x - q.r, q.y - q.r * 1.33, q.r * 2, q.r * 2.66); } x.globalCompositeOperation = 'source-over'; g.drawImage(c, -500, -900);
    } else put(g, i);
    g.restore();
  }

  /* ───────── 손그림 효과 ───────── */
  function tint(n, color) { const i = pic('fx/' + n); if (!color || !i.ok) return i; const id = 'fx' + n + color, old = root.UI.Dye.get(id); if (old) return old; const c = canvas(i.width, i.height), x = c.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = color; x.fillRect(0, 0, c.width, c.height); x.globalCompositeOperation = 'destination-in'; x.drawImage(i, 0, 0); return root.UI.Dye.put(id, c); }
  const TONE = { night: { dust: '#93A6E0', salt: '#A9B8EE', smoke: '#9AA6D6', boom: null }, barley: { dust: '#E2C08E', salt: '#D8B58A' }, salt: {}, earth: { dust: '#D2B796', salt: '#B99A7C' }, stone: { dust: '#CFD1DA', salt: '#B2B4C2' } };
  function effect(e) {
    const m = FR.fx[e.n]; if (!m || sc.t < e.t0) return; const n = Math.floor((sc.t - e.t0) / (e.ms || 83)); const k = e.loop ? n % 8 : n; if (k > 7) { e.dead = 1; return; }
    const i = e.c ? tint(e.n, e.c) : tint(e.n, (TONE[sc.look] || TONE.salt)[e.n]); if (!i.ok) return; const [cw, ch, g0, g1] = m, gy = k < 4 ? g0 : g1, x = e.on ? e.on.x + e.x * e.on.dir : e.x, y = e.on ? e.on.y + e.y : e.y;
    g.save(); g.translate(x, y); if (e.rot) g.rotate(e.rot); g.scale((e.flip ? -1 : 1) * e.s, e.s); const ax = e.n === 'muzzle' ? cw * 0.2 : e.n === 'smoke' ? cw * 0.86 : cw / 2, ay = e.n === 'smoke' ? ch * 0.94 : gy; g.drawImage(i, (k % 4) * cw + 1, (k >> 2) * ch + 1, cw - 2, ch - 2, -ax, -ay, cw, ch); g.restore();
  }

  /* ───────── 선과 빛 ───────── */
  const taper = (x0, y0, x1, y1, w) => { const l = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / l * w, ny = (x1 - x0) / l * w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (x1 - x0) * 0.35 + nx, y0 + (y1 - y0) * 0.35 + ny); g.lineTo(x1, y1); g.lineTo(x0 + (x1 - x0) * 0.35 - nx, y0 + (y1 - y0) * 0.35 - ny); g.closePath(); g.fill(); };
  // 빠르게 지나가는 옆줄. k: 진하기(0~1)
  function speedLines() {
    const s = sc.speed; if (!s || s.k <= 0) return; const n = Math.floor(sc.t / 42), N = Math.round(34 * s.k);
    for (let i = 0; i < N; i++) { const q = rnd(i * 3.1 + n * 7.7), y = rnd(i * 5.3 + n) * H, l = 420 + rnd(i + n * 2) * 1100, x = q * (W + l) - l; g.fillStyle = s.c ? s.c[i % s.c.length] : i % 3 ? '#FFFFFF' : '#C9D3EA'; taper(x, y, x + l, y + (rnd(i) - 0.5) * 8, 2 + rnd(i * 9 + n) * 8 * s.k); }
  }
  // 한 점으로 모이는 집중선
  function focusLines(f) {
    if (!f || f.k <= 0) return; const n = Math.floor(sc.t / 83), N = f.n || 46, [cx, cy] = f.at || [W / 2, H / 2]; g.fillStyle = f.c || INK; for (let i = 0; i < N; i++) { const a = (i + rnd(i + n * 3) * 0.8) / N * 6.283, r = (f.r || 330) * (0.85 + rnd(i * 7 + n) * 0.6) / Math.max(0.2, f.k), R = 2300, w = 0.006 + rnd(i * 5 + n) * 0.028; g.beginPath(); g.moveTo(cx + Math.cos(a) * r * 1.25, cy + Math.sin(a) * r * 0.8); g.lineTo(cx + Math.cos(a - w) * R, cy + Math.sin(a - w) * R); g.lineTo(cx + Math.cos(a + w) * R, cy + Math.sin(a + w) * R); g.closePath(); g.fill(); }
  }
  function yellowLine() { const l = sc.line; if (!l) return; const y0 = 16, y1 = 44; g.fillStyle = '#F0B429'; g.beginPath(); const x0 = l.x0, x1 = l.x1; g.moveTo(x0, y0); for (let i = 1; i <= 14; i++) g.lineTo(x0 + (x1 - x0) * i / 14, y0 + rnd(i) * 3); g.lineTo(x1 + 34, (y0 + y1) / 2); g.lineTo(x1, y1); for (let i = 13; i >= 0; i--) g.lineTo(x0 + (x1 - x0) * i / 14, y1 + rnd(i + 30) * 4); g.closePath(); g.fill(); g.fillStyle = '#C98A1E'; for (let i = 0; i < 14; i++) if (i % 2) g.fillRect(x0 + (x1 - x0) * i / 14, y1 - 6, (x1 - x0) / 18, 5); }
  function beam() { const b = sc.beam; if (!b || b.k <= 0) return; const n = Math.floor(sc.t / 83) % 2, w = b.w * b.k, L = b.len; g.fillStyle = '#F4D35E'; g.beginPath(); g.moveTo(b.x, b.y - 26); g.lineTo(b.x + L, b.y2 - w - n * 16); g.lineTo(b.x + L, b.y2 + w + n * 16); g.lineTo(b.x, b.y + 26); g.fill(); g.fillStyle = '#FFF6CF'; g.beginPath(); g.moveTo(b.x, b.y - 14); g.lineTo(b.x + L, b.y2 - w * 0.66); g.lineTo(b.x + L, b.y2 + w * 0.66); g.lineTo(b.x, b.y + 14); g.fill(); }
  // 날아가는 것들
  function shell(s) {
    if (s.hide) return; g.save(); g.translate(s.x, s.y); g.rotate(s.a || 0); g.lineWidth = 5; g.strokeStyle = INK; g.lineJoin = 'round';
    if (s.k === 'tracer') { g.fillStyle = '#F07F2E'; taper(46, 0, -150, 0, 9); g.fillStyle = '#FFF2B8'; taper(42, 0, -80, 0, 5); }
    else if (s.k === 'ball') { g.fillStyle = s.c; g.beginPath(); g.moveTo(24, 0); g.arc(0, 0, 22, -1.1, 1.1); g.quadraticCurveTo(-34, 14, -58, 2); g.quadraticCurveTo(-30, -14, 10, -19); g.closePath(); g.stroke(); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(7, -8, 6, 4, -0.5, 0, 6.3); g.fill(); }
    else if (s.k === 'shell') { const q = s.s || 1; g.scale(q, q); g.fillStyle = '#FFFFFF'; taper(-30, 0, -430, 0, 15); g.fillStyle = '#C9D3EA'; taper(-30, 8, -300, 12, 7); g.fillStyle = '#57545F'; g.beginPath(); g.moveTo(62, 0); g.quadraticCurveTo(34, -20, -8, -20); g.lineTo(-40, -20); g.lineTo(-40, 20); g.lineTo(-8, 20); g.quadraticCurveTo(34, 20, 62, 0); g.closePath(); g.stroke(); g.fill(); g.fillStyle = '#8B8894'; g.beginPath(); g.moveTo(52, -4); g.quadraticCurveTo(30, -15, -8, -15); g.lineTo(-36, -15); g.lineTo(-36, -4); g.closePath(); g.fill(); g.fillStyle = '#D9A93A'; g.fillRect(-26, -19, 9, 38); }
    else if (s.k === 'log') { g.fillStyle = '#7A4F31'; g.beginPath(); g.rect(-120, -27, 224, 54); g.stroke(); g.fill(); g.fillStyle = '#5B3823'; g.fillRect(-120, 6, 224, 20); g.fillStyle = '#4A2D1D'; for (const [x, y, w] of [[-90, -12, 60], [-10, -16, 70], [-50, 0, 44], [40, -4, 40]]) g.fillRect(x, y, w, 4); g.fillStyle = '#D8A368'; g.beginPath(); g.ellipse(104, 0, 15, 27, 0, 0, 6.3); g.stroke(); g.fill(); g.strokeStyle = '#9C6A3A'; g.lineWidth = 3; g.beginPath(); g.ellipse(104, 0, 8, 15, 0, 0, 6.3); g.stroke(); }
    g.restore();
  }

  /* ───────── 글자 ───────── */
  function text(s, x, y, size, o = {}) { g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot); if (o.skew) g.transform(1, 0, o.skew, 1, 0, 0); if (o.sx) g.scale(o.sx, o.sx); g.font = `700 ${size}px ${o.font || '"Plex", sans-serif'}`; g.textAlign = o.align || 'center'; g.lineJoin = 'round'; if (o.w !== 0) { g.lineWidth = o.w || size * 0.2; g.strokeStyle = o.stroke || INK; g.strokeText(s, 0, 0); } g.fillStyle = o.fill || '#FFFFFF'; g.fillText(s, 0, 0); g.restore(); }
  // 피해량: 숫자가 하나씩 튀어 오른다
  function number(w) {
    const t = sc.t - w.t0; if (t < 0) return; g.save(); if (t > 1000) g.translate(0, -(t - 1000) * 0.5); const s = String(w.v), size = w.crit ? 150 : 112, [x, y] = w.at; g.font = `700 ${size}px "Plex", sans-serif`; const adv = size * 0.58, tw = adv * s.length;
    for (let i = 0; i < s.length; i++) { const k = Math.min(1, Math.max(0, (t - i * 42) / 210)), hop = Math.sin(k * 3.14) * 74, q = k < 0.3 ? 1.5 - k : 1; if (k <= 0) continue; text(s[i], x - tw / 2 + adv * (i + 0.5), y - hop, size, { sx: q, skew: -0.12, w: 24, fill: w.crit ? '#FFD45A' : '#FFFFFF' }); }
    if (w.note) text(w.note, x, y - size * 1.05, 50, { w: 13, fill: '#FFE28A' }); g.restore();
  }

  /* ───────── 끼워 넣는 큰 그림 ───────── */
  function insert(v) {
    const i = pic('shot/' + v.id); g.fillStyle = INK; g.fillRect(0, 0, W, H); if (!i.ok) return; const k = v.k, e = k < 0.5 && v.ease !== 'in' ? 1 - Math.pow(1 - k, 3) : v.ease === 'in' ? k * k : 1 - Math.pow(1 - k, 3), m = (a, b) => a + (b - a) * e, z = m(v.from[2], v.to[2]) * Math.max(W / i.width, H / i.height), n24 = Math.floor(sc.t / 42), q = v.shake ? v.shake * (1 - k * 0.6) : 0, sx = (n24 % 2 ? q : -q), sy = (n24 % 3 - 1) * q * 0.7;
    const w = i.width * z, h = i.height * z, x = Math.min(0, Math.max(W - w, -(w - W) * m(v.from[0], v.to[0]) + sx)), y = Math.min(0, Math.max(H - h, -(h - H) * m(v.from[1], v.to[1]) + sy)); g.save(); if (sc.dir < 0 && v.flip) { g.translate(W, 0); g.scale(-1, 1); } g.drawImage(i, x, y, w, h);
    if (v.night) { g.globalCompositeOperation = 'multiply'; g.fillStyle = '#5D74C4'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over'; } g.restore();
    if (v.focus) focusLines({ k: 0.7 + k * 0.5, c: v.focus, r: 430, at: v.at, n: 40 }); if (v.draw) v.draw(g, k);
  }
  // 조종석: 눈꺼풀처럼 열리는 비스듬한 띠
  function pilot(v) {
    const i = pic('pilot/' + v.id), left = v.side === 'p', k = v.k, open = k < 0.13 ? 1 - Math.pow(1 - k / 0.13, 3) * 1 : k > 0.9 ? 1 - (k - 0.9) / 0.1 : 1, over = k < 0.2 && k > 0.09 ? 1.06 : 1, hh = 268 * open * over, tilt = left ? -46 : 46, n = Math.floor(sc.t / 42), y = 410;
    g.fillStyle = left ? '#353A5B' : '#5B2A24'; g.fillRect(0, 0, W, H); for (let j = 0; j < 40; j++) { const q = rnd(j * 3.3 + n * 5.1), l = 500 + rnd(j + n) * 900, yy = rnd(j * 8.1 + n) * H, x = q * (W + l) - l, sl = tilt / W * 2; g.fillStyle = j % 4 === 0 ? (left ? '#F0B429' : '#D9694A') : j % 2 ? (left ? '#4B5178' : '#7E3A30') : (left ? '#6A72A6' : '#9E4B3B'); taper(x, yy, x + l, yy + l * sl, 3 + rnd(j * 2 + n) * 10); }
    if (hh < 4) return; const quad = p => { g.beginPath(); g.moveTo(-20, y - hh - p - tilt); g.lineTo(W + 20, y - hh - p + tilt); g.lineTo(W + 20, y + hh + p + tilt); g.lineTo(-20, y + hh + p - tilt); g.closePath(); };
    quad(22); g.fillStyle = INK; g.fill(); quad(13); g.fillStyle = left ? '#F0B429' : '#C4563C'; g.fill(); quad(4); g.fillStyle = INK; g.fill(); g.save(); quad(0); g.clip();
    if (i.ok) { const z = W / i.width * (1.1 + k * 0.06), w = i.width * z, h = i.height * z, slide = k < 0.16 ? (1 - k / 0.16) * 300 : 0, sh = v.shout && k > 0.2 && k < 0.6 ? (n % 2 ? 4 : -4) : 0; g.translate(W / 2, 0); if (!left) g.scale(-1, 1); g.drawImage(i, -w / 2 - 50 + k * 60 - slide, y - h * 0.45 + sh, w, h); } g.restore();
    if (v.text) { const a = Math.min(1, Math.max(0, (k - 0.18) / 0.1)); if (a > 0) text(v.text, left ? W - 90 + (1 - a) * 260 : 90 - (1 - a) * 260, H - 88, 64, { align: left ? 'right' : 'left', w: 17 }); }
  }

  // 만화 칸: 비스듬히 나눈 칸이 하나씩 꽂힌다. 칸: {src, poly:[[x,y]…], at, from:[dx,dy], zoom:[z0,z1], focus:[u,v], flip}
  function panels(v) {
    const L = v.list, t = sc.t - v.t0, n24 = Math.floor(sc.rt / 42); g.fillStyle = v.bg || '#F4F5F8'; g.fillRect(0, 0, W, H); if (v.lines) { const keep = sc.speed; sc.speed = { k: 0.8, c: v.lines }; speedLines(); sc.speed = keep; }
    for (const p of L) {
      const k = (t - p.at) / 150; if (k <= 0) continue; const e = 1 - Math.pow(1 - Math.min(1, k), 3), hit = k < 1.9 ? (n24 % 2 ? 7 : -7) * (1.9 - k) : 0, i = pic(p.src), xs = p.poly.map(q => q[0]), ys = p.poly.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      g.save(); g.translate((1 - e) * p.from[0] + hit, (1 - e) * p.from[1] - hit * 0.6); const path = o => { const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; g.beginPath(); p.poly.forEach(([x, y], j) => { g[j ? 'lineTo' : 'moveTo'](x + Math.sign(x - cx) * o, y + Math.sign(y - cy) * o); }); g.closePath(); };
      path(0); g.fillStyle = INK; g.fill(); g.save(); g.clip(); if (i.ok) { const life = Math.min(1, (t - p.at) / 1500), z = (p.zoom[0] + (p.zoom[1] - p.zoom[0]) * life) * Math.max((x1 - x0) / i.width, (y1 - y0) / i.height), w = i.width * z, h = i.height * z; if (p.flip) { g.translate(x0 + x1, 0); g.scale(-1, 1); } g.drawImage(i, x0 - (w - (x1 - x0)) * p.focus[0], y0 - (h - (y1 - y0)) * p.focus[1], w, h); if (p.night) { g.globalCompositeOperation = 'multiply'; g.fillStyle = '#5D74C4'; g.fillRect(x0 - 50, y0 - 50, x1 - x0 + 100, y1 - y0 + 100); } } g.restore(); path(0); g.lineWidth = 11; g.lineJoin = 'miter'; g.strokeStyle = INK; g.stroke(); g.restore();
    }
    if (v.draw) v.draw(g, t);
  }

  /* ───────── 정보 띠 ───────── */
  // 도색한 철판을 아홉 조각으로 늘려 그린다
  function plate(n, x, y, w, h, b, s) { const i = pic('ui/' + n); if (!i.ok) { g.fillStyle = INK; g.fillRect(x - 4, y - 4, w + 8, h + 8); g.fillStyle = n === 'plate' ? '#4B5178' : '#7E3A30'; g.fillRect(x, y, w, h); return; } const c = b, d = b * s, sx = [0, c, i.width - c], sw = [c, i.width - 2 * c, c], sy = [0, c, i.height - c], sh = [c, i.height - 2 * c, c], dx = [x, x + d, x + w - d], dw = [d, w - 2 * d, d], dy = [y, y + d, y + h - d], dh = [d, h - 2 * d, d]; for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) g.drawImage(i, sx[q], sy[r], sw[q], sh[r], dx[q], dy[r], dw[q], dh[r]); }
  function hud() {
    const h = sc.hud; if (!h || h.k <= 0) return; for (const [u, right] of [[h.L, 0], [h.R, 1]]) {
      if (!u) continue; const w = 560, x = right ? W - w - 26 : 26, y = 20 - (1 - h.k) * 150; plate(right ? 'plate_red' : 'plate', x, y, w, 104, 60, 0.52); g.textBaseline = 'alphabetic';
      text(u.name || u.mname, x + 34, y + 44, 31, { align: 'left', w: 7 }); g.font = '700 31px "Plex", sans-serif'; const nw = g.measureText(u.name || u.mname).width; if (u.name && u.name !== u.mname) text(u.mname, x + 46 + nw, y + 43, 21, { align: 'left', w: 6, fill: '#DDE3F2' }); text(Math.max(0, Math.round(u.show)) + ' / ' + u.mhp, x + w - 34, y + 44, 27, { align: 'right', w: 7 });
      const k = Math.max(0, u.show) / u.mhp, l = Math.max(k, Math.max(0, u.lag == null ? u.show : u.lag) / u.mhp), bx = x + 34, by = y + 60, bw = w - 68; g.fillStyle = INK; g.fillRect(bx - 4, by - 4, bw + 8, 26); g.fillStyle = '#3B3F55'; g.fillRect(bx, by, bw, 18); g.fillStyle = '#FFFFFF'; g.fillRect(bx, by, bw * l, 18); const c = k > 0.5 ? ['#8FC3F2', '#5B8FD0'] : k > 0.25 ? ['#FFD45A', '#D99A21'] : ['#F08A6A', '#B14A36']; g.fillStyle = c[1]; g.fillRect(bx, by, bw * k, 18); g.fillStyle = c[0]; g.fillRect(bx, by, bw * k, 8);
    }
  }
  // 아래쪽 대사 띠
  function band(b) {
    const left = b.side === 'p', k = Math.min(1, b.k), y = H - 196, off = (1 - (1 - Math.pow(1 - k, 3))) * 900, i = pic('bust/' + b.face), n12 = Math.floor(sc.t / 83); g.save(); if (!left) { g.translate(W, 0); g.scale(-1, 1); } g.translate(-off, 0);
    const poly = (p, q) => { g.beginPath(); g.moveTo(-20, y - p); g.lineTo(1080 + q, y - p); g.lineTo(1010 + q, H + 10); g.lineTo(-20, H + 10); g.closePath(); }; poly(12, 26); g.fillStyle = INK; g.fill(); poly(6, 16); g.fillStyle = left ? '#F0B429' : '#C4563C'; g.fill(); poly(0, 0); g.fillStyle = left ? '#3F4569' : '#6B322A'; g.fill(); g.save(); g.beginPath(); g.moveTo(-20, 330); g.lineTo(520, 330); g.lineTo(420, H + 10); g.lineTo(-20, H + 10); g.clip(); if (i.ok) { const h = 640, w = h * i.width / i.height; g.drawImage(i, 215 - w / 2, y - 178 + (b.talk && n12 % 4 < 2 ? 3 : 0), w, h); } g.restore(); g.restore();
    const a = left ? 'left' : 'right', x = left ? 440 - off : W - 440 + off; text(b.name, x, y + 52, 27, { align: a, w: 7, fill: left ? '#FFD978' : '#F5B9A6' }); let s = b.q; if (b.talk) { const n = Math.floor((sc.t - b.t0) / 11); s = [...b.q].slice(0, n).join(''); } let size = 46; g.font = `700 ${size}px "Plex", sans-serif`; while (g.measureText(b.q).width > 620 && size > 28) { size -= 2; g.font = `700 ${size}px "Plex", sans-serif`; } if (left) text(s, x, y + 118, size, { align: a, w: 10 }); else { const full = g.measureText(b.q).width; text(s, x - full, y + 118, size, { align: 'left', w: 10 }); }
  }

  // 비와 눈: 앞쪽에 몇 줄만 그어 준다
  function weather() {
    const Q = placeOf(sc.place); if (sc.flat || (!Q.rain && !Q.snow && !Q.wind)) return; const n = Math.floor(sc.rt / 42);
    if (Q.rain) { g.strokeStyle = 'rgba(214,224,244,.62)'; for (let i = 0; i < 70; i++) { const x = rnd(i * 3.7 + n) * (W + 300) - 60, y = rnd(i * 5.9 + n * 2) * H, l = 60 + rnd(i) * 90; g.lineWidth = 1.4 + rnd(i * 2) * 2.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x - l * 0.28, y + l); g.stroke(); } }
    if (Q.snow) { g.fillStyle = '#FFFFFF'; for (let i = 0; i < 60; i++) { const s = 0.4 + rnd(i * 9) * 1.2, x = ((rnd(i) * (W + 200) - sc.rt * 0.11 * s + Math.sin(sc.rt / 700 + i) * 26) % (W + 200) + W + 200) % (W + 200) - 100, y = (rnd(i * 4.3) * H + sc.rt * 0.13 * s) % H; g.beginPath(); g.arc(x, y, 2.6 + s * 4, 0, 6.3); g.fill(); } }
    if (Q.wind) { g.fillStyle = 'rgba(236,238,246,.5)'; for (let i = 0; i < 26; i++) { const y = rnd(i * 5.1 + n) * H, l = 260 + rnd(i + n) * 700, x = rnd(i * 2.3 + n * 3) * (W + l) - l; taper(x, y, x + l, y - 18, 1.5 + rnd(i) * 3); } }
  }

  /* ───────── 한 장 그리기 ───────── */
  function render() {
    g.setTransform(1, 0, 0, 1, 0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.textBaseline = 'alphabetic';
    if (sc.cut2d) { sc.cut2d(g); return finish(); } if (sc.panels) { panels(sc.panels); return finish(); } if (sc.pilot) { pilot(sc.pilot); return finish(); } if (sc.insert) { insert(sc.insert); return finish(); }
    if (sc.gl && root.Lumen && root.Lumen.ready()) return lit();
    const n24 = Math.floor(sc.rt / 42), sh = sc.shake, qx = sh ? (n24 % 2 ? sh : -sh) : 0, qy = sh ? ((n24 % 3) - 1) * sh * 0.8 : 0, c = sc.cam, cover = 1 + Math.abs(c.r) * 1.1 + sh / 420;
    g.save(); g.translate(W / 2 + qx, H / 2 + qy); g.rotate(c.r); g.scale(cover, cover); g.translate(-W / 2, -H / 2); backdrop();
    const world = () => { g.translate(W / 2, H / 2); g.scale(c.z * sc.dir, c.z); g.translate(-c.x, -c.y); };
    g.save(); world(); yellowLine(); if (sc.under) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); sc.under(g); g.restore(); } const debris = pic('fx/debris'); sc.parts.draw(g, 0, debris); for (const e of sc.fx) if (e.back) effect(e); const L = sc.actors.slice().sort((a, b) => (a.z || 0) - (b.z || 0)); for (const a of L) actor(a); beam(); for (const s of sc.shells) shell(s); sc.parts.draw(g, 1, debris); for (const e of sc.fx) if (!e.back) effect(e); g.restore();
    front(); g.restore(); weather(); sc.fx = sc.fx.filter(e => !e.dead);
    if (sc.speed) { g.save(); if (sc.speed.v) { g.translate(W / 2, H / 2); g.rotate(sc.speed.v); g.translate(-W / 2, -H / 2); } speedLines(); g.restore(); } focusLines(sc.focus); for (const d of sc.draws) d(g); finish();
  }
  // 빛 무대(lumen.js)로 그린 세계 위에 줄과 글자만 얹는다
  const RELIEF = new Set((root.Assets || {}).light || []);
  const LIT = { pic, FR, placeOf, groundPic, frontOf: s => ['salt', 'night', 'barley', 'storm'].includes(s.place) ? (s.look === 'barley' ? 'barley' : 'salt') : '', sheet: a => a.paint && a.paint.length && !a.flash ? daub(a) : sheet(a.img + '_' + a.pose[0], '', a.color), nrm: k => { const n = k.includes('/') ? k.replace('/', '_') : 'pose_' + k; if (!RELIEF.has(n)) return null; const i = pic('light/' + n); return i.ok ? i : null; } };
  // 물감이 묻은 기체: 자국이 퍼지는 동안에만 그림을 새로 만든다
  function daub(a) {
    const key = a.img + '_' + a.pose[0], i = sheet(key, '', a.color), S = pic('fx/splat'), p = FR.pose[key]; if (!i.ok || !S.ok || !p) return i; const at = q => Math.min(7, Math.max(0, Math.floor((sc.t - q.t0) / 95))), id = key + a.pose[1] + a.paint.map(at).join(''); if (a.dabId === id) return a.dab;
    const c = canvas(i.width, i.height), x = c.getContext('2d'), f = p.f[a.pose[1]], k = a.h * p.s, cw = S.width / 4, ch = S.height / 2; x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-atop'; x.beginPath(); x.rect(f[0], f[1], f[2], f[3]); x.clip(); x.translate(f[0] + f[4], f[1] + f[5]); x.scale(1 / k, 1 / k); for (const q of a.paint) { const n = at(q); x.drawImage(tint('splat', q.c), (n % 4) * cw, (n >> 2) * ch, cw, ch, q.x - q.r, q.y - q.r * 1.33, q.r * 2, q.r * 2.66); } c.ok = true; a.dabId = id; return (a.dab = c);
  }
  function lit() {
    for (const a of sc.actors) a.lift = rise(a);
    let c; try { c = root.Lumen.draw(sc, LIT); } catch (e) { console.warn('빛 무대를 멈추고 예전 방식으로 그린다:', e.message); sc.gl = 0; return render(); } g.drawImage(c, 0, 0, W, H); const V = root.Lumen.view(sc); if (sc.under) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); sc.under(g); g.restore(); }
    if (sc.parts.list.length || sc.fx.length || sc.shells.length) { g.save(); g.setTransform(V.M[0], V.M[1], V.M[2], V.M[3], V.T[0], V.T[1]); const debris = pic('fx/debris'); sc.parts.draw(g, 0, debris); for (const e of sc.fx) effect(e); for (const s of sc.shells) if (s.k !== 'tracer') shell(s); sc.parts.draw(g, 1, debris); g.restore(); sc.fx = sc.fx.filter(e => !e.dead); }
    weather(); if (sc.speed) { g.save(); if (sc.speed.v) { g.translate(W / 2, H / 2); g.rotate(sc.speed.v); g.translate(-W / 2, -H / 2); } speedLines(); g.restore(); } focusLines(sc.focus); for (const d of sc.draws) d(g); finish();
  }
  function finish() {
    if (sc.bars > 0) { g.fillStyle = '#17161c'; g.fillRect(0, 0, W, 66 * sc.bars); g.fillRect(0, H - 66 * sc.bars, W, 67); }
    hud(); if (sc.band) band(sc.band); sc.words = sc.words.filter(w => sc.t - w.t0 < (w.ms || 1150)); if (sc.insert || sc.panels || sc.pilot) { if (sc.white > 0) whiten(); return; } for (const w of sc.words) w.v != null ? number(w) : w.draw(g, sc.t - w.t0); if (sc.white > 0) whiten(); }
  function whiten() { g.fillStyle = sc.whiteC || '#FFFFFF'; g.globalAlpha = Math.min(1, sc.white); g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  const project = (x, y) => [W / 2 + sc.dir * (x - sc.cam.x) * sc.cam.z, H / 2 + (y - sc.cam.y) * sc.cam.z];

  root.Cel = { pic, tidy() { for (const k in made) { made[k].width = made[k].height = 0; delete made[k]; } }, W, H, INK, FR, rnd, blank, PLACES, placeOf, groundPic, use(ctx, scene) { g = ctx; sc = scene; }, render, project, spot, text, taper, dress, focusLines, speedLines };
})(window);
