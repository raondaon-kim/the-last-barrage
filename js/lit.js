// 빛 효과: 전투 장면이 부르는 효과(총구, 부딪힘, 폭발, 먼지, 파편)를 빛 무대(lumen.js)의 빛, 연기, 불꽃으로 바꾼다.
// 장면의 흐름은 cutin.js와 blaze.js가 정한다. 빛 무대를 쓸 수 없으면 dress()가 아무 일도 하지 않고 예전 그림 효과가 그대로 나온다
(function (root) {
  'use strict';
  const { Snd, Settings } = root.UI, Cel = root.Cel; let X = null; const st = () => X || (X = root.Stagecraft), S = () => st().sc;
  const FIRE = [1.25, 0.56, 0.16], HOT = [1.35, 0.95, 0.45], SUN = [1.1, 0.88, 0.62], MOON = [0.45, 0.62, 1.15];
  // 장소마다의 빛. tone: 먼지의 색, rock: 튀는 흙, sun: 그림자가 눕는 방향, shade: 그림자의 색, key: 늘 비추는 빛
  const ROCK = { salt: [[0.92, 0.92, 0.97], [0.78, 0.80, 0.90]], night: [[0.62, 0.70, 0.90], [0.36, 0.44, 0.68]], barley: [[0.72, 0.53, 0.35], [0.50, 0.35, 0.22]], earth: [[0.66, 0.53, 0.42], [0.44, 0.35, 0.28]], stone: [[0.74, 0.74, 0.79], [0.47, 0.48, 0.55]] };
  const LAND = { salt: {}, night: { amb: [0.90, 0.92, 1.05], shade: [0.46, 0.50, 0.74], sun: [-0.35, 1.5], key: { dir: [-0.45, -0.8, 0.12], c: MOON, k: 0.34 } }, barley: { shade: [0.66, 0.56, 0.60], sun: [-0.4, 1.3] }, earth: { shade: [0.62, 0.55, 0.60] }, stone: { shade: [0.58, 0.58, 0.70] } };
  const SPOT = { dusk: { shade: [0.52, 0.40, 0.52], sun: [-1.1, 0.9], key: { dir: [0.75, -0.35, 0.06], c: [1.2, 0.52, 0.24], k: 0.5 } }, under: { amb: [0.88, 0.88, 0.98], shade: [0.46, 0.46, 0.58] }, fog: { shade: [0.74, 0.75, 0.82] }, rain: { shade: [0.66, 0.66, 0.76] }, trench: { shade: [0.68, 0.66, 0.74] }, storm: { shade: [0.66, 0.68, 0.80] }, ash: { shade: [0.62, 0.60, 0.68] }, snow: { shade: [0.66, 0.72, 0.88] } };
  const can = () => Settings.light !== 'off' && !Lit.slow && !!root.Lumen && root.Lumen.ready();

  /* ───────── 빛의 부품 ───────── */
  const light = o => { const l = { t0: S().t, ...o }; S().lights.push(l); return l; };
  const wave = (x, y, r, k, life) => { if (!st().calm) S().waves = [...S().waves.filter(w => S().t - w.t0 < w.life), { x, y, r, k, life: life || 420, t0: S().t }]; };
  // 주위가 어두워졌다가 돌아온다: 큰 빛이 터지면 나머지는 그늘에 잠긴다
  let dimNo = 0; function dim(c, ms, back) { const no = ++dimNo, sc = S(), base = sc.amb0 || [1, 1, 1], to = c.map((v, i) => v * base[i]); sc.amb = to; st().hold(ms).then(() => st().tween(back || 700, e => { if (no === dimNo && S() === sc) sc.amb = to.map((v, i) => v + (base[i] - v) * e); }, 'io')); }
  // 부딪힌 자리의 별과 빛
  function hit(x, y, s) { const A = S().air; A.flare(x, y, (s > 1.6 ? 270 : 205) * s, { life: s > 1.6 ? 0.15 : 0.11, n: 12, behind: 1, c: [1.7, 1.05, 0.3] }); A.flare(x + 12, y, 96 * s, { life: 0.09, n: 9, c: [1.9, 1.5, 0.7] }); light({ x, y, r: 190 * s, c: HOT, k: 0.9 + 0.5 * s, life: 190 + 110 * s, z: 60 }); }
  function boom(x, y, s) { const sc = S(), A = sc.air; A.burst(x, y, 0.56 * s, { n: 16 + 14 * Math.min(1.2, s), arms: Math.round(2 + 3 * s) }); light({ x, y: Math.min(-20, y + 40), r: 330 * s, c: FIRE, k: 1.1 + 0.7 * s, life: 420 + 420 * s, pow: 1.3, flick: 1 }); light({ x, y, r: 260 * s, c: HOT, k: 1.2, life: 200, z: 60 }); if (s > 1) { wave(x, y, 620 * s, 26, 380); dim([0.72, 0.68, 0.82], 160, 500); } }
  // 총구: 앞으로 뻗는 불길과 별, 그 빛이 기체를 비춘다. rot: 총구가 향한 각도
  function muzzle(x, y, s, rot) { const A = S().air, a = rot || 0, c = Math.cos(a), z = Math.sin(a); A.flare(x + 16 * s * c, y + 16 * s * z, 112 * s, { life: 0.075, n: 9, c: [2.1, 1.25, 0.4] }); A.bit({ k: 2, x: x + 26 * s * c, y: y + 26 * s * z, r: 30 * s, c: [2.4, 2.0, 1.2], life: 0.06, g: 0, drag: 0, grow: 4 }); const n = Math.round(6 + 4 * s); for (let i = 0; i < n; i++) { const q = i / n, v = (120 + 1000 * q) * Math.sqrt(s), w = A.r(-0.1, 0.1); A.puff({ x: x + (8 + 66 * q * s) * c, y: y + (8 + 66 * q * s) * z, vx: Math.cos(a + w) * v, vy: Math.sin(a + w) * v, r: (30 - 17 * q) * A.r(0.8, 1.1) * s, heat: 1.15 - 0.2 * q, cool: 5, life: A.r(0.13, 0.26), grow: 1.3, tone: 'smoke', drag: 7 }); } A.sparks(x + 30 * c, y + 30 * z, Math.round(7 * s), { a0: a - 0.4, a1: a + 0.4, v: 1900, w: 0.9 }); light({ x: x + 50 * c, y: y + 50 * z, r: 230 * s, c: HOT, k: 0.9 + 0.35 * s, life: 110 + 40 * s, z: 90 }); }
  // 부서진 자리에서 오르는 불길과 연기
  function column(x, y, s, ms) { const sc = S(), A = sc.air; let go = 1; const t0 = sc.t; (async () => { while (go && !st().over() && S() === sc && sc.t - t0 < (ms || 4000)) { A.puff({ x: x + A.r(-62, 62) * s, y: y - A.r(0, 52) * s, r: A.r(42, 78) * s, vx: A.r(-40, 40), vy: -A.r(120, 260), up: 60, drag: 1.2, life: A.r(0.9, 1.5), heat: A.rnd() < 0.5 ? 0.75 : 0.2, cool: 1.1, tone: 'smoke', back: +(A.rnd() < 0.6), grow: 2 }); A.embers(x, y, 2, { w: 150 * s, h: 80 }); await st().hold(62); } })(); return { stop() { go = 0; } }; }
  /* 폭발: 작은 불이 번지다가 한 번에 터진다. 곁에 있는 기체와 땅이 불빛을 받는다.
     o.s: 크기, o.quick: 여느 공격의 짧은 마무리, o.a: 함께 화면에 남을 공격한 기체 */
  async function blow(d, o = {}) {
    const T = st(), { hold, tween, camTo, level, shake, flash, stop } = T, sc = S(), A = sc.air, s = (o.s || 1.22) * Math.min(1.35, Math.max(0.85, d.h / 370)), x = d.x, y = -d.h * 0.42 - (d.lift || 0) * 0.5, near = o.a && !o.a.hide && Math.abs(o.a.x - x) < 1000, off = near ? 270 : 40, z0 = Math.min(1.2, 470 / d.h * 0.95); camTo({ x: x - off, y: level(z0, 764), z: z0, r: 0 }, o.quick ? 260 : 420, 'io'); d.vib = 4;
    for (let i = 0; i < (o.quick ? 2 : 3); i++) { const px = x + [-90, 100, 10][i], py = y + [30, -20, -70][i]; A.burst(px, py, (0.34 + 0.07 * i) * s / 1.22, { arms: 2, n: 14 }); light({ x: px, y: py, r: 260, c: FIRE, k: 1.5, life: 300 }); Snd.play('hit'); shake(9); d.flash = i % 2 ? null : '#FFFFFF'; await hold(42); d.flash = null; await hold(o.quick ? 70 : [120, 95, 70][i]); }
    d.vib = 0; Snd.play('boom'); Snd.play('slam'); if (!T.calm) { sc.sil = ['#FFF6DC', '#17161c']; await hold(48); sc.sil = null; }
    flash(o.quick ? 0.7 : 0.9, 210, '#FFF6DC'); A.burst(x, y - 20, s, { n: 40, arms: o.quick ? 7 : 10 }); light({ x, y: y + 70, r: 510 * s, c: FIRE, k: 2.9, life: 2500, pow: 1.2, flick: 1, z: 0 }); light({ x, y, r: 345 * s, c: HOT, k: 1.8, life: 340, z: 60 }); dim([0.50, 0.46, 0.66], o.quick ? 260 : 420, o.quick ? 800 : 1300); wave(x, y, 1230 * s, 40, 420); A.ring(x, 2, 800 * s, { life: 0.5, c: [1.5, 1.15, 0.8] }); A.dust(x, 0, 24, { s: 1.4 * s, v: 900, up: 160, w: 120 }); A.rocks(x, y, 24, { v: 1700, r: 16 * s, c: o.col || shards(d) }); A.plates(x, y, 12, { v: 1900, r: 43 * s, cells: d.img.startsWith('plover') ? [6, 7, 1, 5] : undefined }); sc.scars.push({ x, w: 340 * s, d: 106 * s, k: 1 }); shake(o.quick ? 32 : 40); stop(70); sc.aber = T.calm ? 0 : 0.006; tween(420, e => { sc.aber = T.calm ? 0 : 0.006 * (1 - e); });
    T.pose(d, d.kit.down); d.y = 0; d.tint = 'rgba(28,22,34,.62)'; if (o.a) { const ax = o.a.x; if (near) tween(340, e => { o.a.x = ax - 46 * e; }, 'out3'); } const c = column(x, y, s / 1.22); camTo({ x: x - off - 30, y: level(z0 * 1.08, 764), z: z0 * 1.08, r: -0.012 }, 1250, 'out'); await hold(o.hold || (o.quick ? 620 : 780)); c.stop();
  }
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  // 부서질 때 튀는 조각은 그 기체의 색을 띤다
  const shards = d => (d.kit.col || (d.kit.heavy || d.img === 'jackal' ? ['#A8543F', '#5E3A34'] : ['#F0B429', '#8E6420'])).map(rgb);

  /* ───────── 예전 이름으로 부르는 효과 ───────── */
  const TONE = { dark: 'smoke', white: 'steam' };
  class Parts { // particles.js와 같은 이름을 받는다. 짚과 탄피, 물감 방울은 예전 그림 그대로 쓴다
    constructor(sc) { this.sc = sc; this.old = new root.Particles(7); }
    get list() { return this.old.list; } get air() { return this.sc.air; }
    chunks(x, y, n, look, o = {}) { this.air.rocks(x, Math.min(y, -2), Math.round(n * 1.2), { v: o.v, vx: o.vx, r: o.r, w: o.w, a0: o.a0, a1: o.a1, c: o.color ? o.color.map(rgb) : ROCK[look] }); }
    sparks(x, y, n, o = {}) { this.air.sparks(x, y, Math.round(n * 1.5), { v: o.v, a0: o.a0, a1: o.a1, w: o.r ? o.r / 7 : 1 }); }
    puffs(x, y, n, tone, o = {}) { const A = this.air, t = TONE[tone] || tone; for (let i = 0; i < Math.ceil(n * 1.1); i++) { const an = A.r(o.a0 == null ? -3.14 : o.a0, o.a1 == null ? 0 : o.a1), v = A.r(0.15, 1) * (o.v || 300); A.puff({ x: x + A.r(-1, 1) * (o.w || 40), y: y - A.rnd() * (o.h || 14), z: A.r(-60, 60), vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v * (o.flat || 0.6) - (o.up || 0), r: A.r(0.42, 0.95) * (o.r || 46), grow: A.r(1.4, 2.1), life: A.r(0.5, 1) * (o.life || 1), t: -A.rnd() * (o.spread || 0), drag: 2.6, up: 24, tone: t, back: o.layer == null ? +(A.rnd() < 0.5) : 1 - o.layer }); } }
    straw(...a) { this.old.straw(...a); } casing(...a) { this.old.casing(...a); } drops(...a) { this.old.drops(...a); }
    plates(x, y, n, o = {}) { this.air.plates(x, y, n, { v: o.v, vx: o.vx, cells: o.cells, r: o.r ? o.r * 0.66 : 0 }); }
    ring(x, y, o = {}) { this.air.ring(x, Math.min(2, y), o.r || 420, { life: o.life, flat: o.flat }); }
    clear() { this.old.clear(); } update(dt) { this.old.update(dt); } draw(g, layer, debris) { this.old.draw(g, layer, debris); }
  }
  // 손그림 효과의 이름을 받아 빛으로 바꾼다. 연기만은 멈출 수 있게 돌려준다
  function fx(n, x, y, s, o) {
    const A = S().air; if (n === 'hit') hit(x, y, s); else if (n === 'boom') boom(x, y, s); else if (n === 'muzzle') muzzle(x, y, s, o && o.rot); else if (n === 'smoke') { column(x, y, s * 0.8, 3200); } else { const k = n === 'dust' ? 1 : 1.35; A.dust(x, 0, Math.round(7 * s * k), { s: Math.min(1.7, 0.75 + s * 0.42), up: 150 * k, v: 210 * k, back: o && o.back != null ? o.back : undefined }); if (n !== 'dust') A.rocks(x, -4, Math.round(6 * s), { v: 900 * Math.sqrt(s), r: 11 }); }
    return { t0: S().t };
  }
  // 장면 하나를 빛 무대로 옮긴다
  function dress(sc, o = {}) {
    if (!can() || (o.calm && 0)) return false; const Q = Cel.placeOf(sc.place), E = { ...(LAND[Q.f] || {}), ...(SPOT[sc.place] || {}) };
    sc.gl = 1; sc.air = new root.Lumen.Air(11 + (o.seed || 0) % 90); sc.air.tone = root.Lumen.TONES[Q.f] ? Q.f : 'salt'; sc.air.rock = ROCK[Q.f] || ROCK.salt; Object.assign(sc, { lights: [], waves: [], scars: [], radial: null, dof: 0, amb: E.amb || [1, 1, 1], amb0: E.amb || [1, 1, 1], shade: E.shade || [0.60, 0.62, 0.80], sun: E.sun || [-0.55, 1.15], parts: new Parts(sc) }); if (E.key) sc.lights.push({ ...E.key }); return true;
  }
  // 느린 기기에서는 그리는 크기를 줄이고, 그래도 느리면 예전 방식으로 돌아간다
  const T = []; function probe(ms) { if (ms > 250) return; T.push(ms); if (T.length < 50) return; const m = T.slice().sort((a, b) => a - b)[25]; T.length = 0; if (m < 24) return; const k = root.Lumen.scale(); if (k > 0.55) root.Lumen.scale(k > 0.8 ? 0.72 : 0.5); else if (m > 40) Lit.slow = 1; }

  const Lit = root.Lit = { can, dress, light, wave, dim, hit, boom, muzzle, column, blow, shards, fx, probe, slow: 0, FIRE, HOT, SUN, MOON, ROCK };
})(window);
