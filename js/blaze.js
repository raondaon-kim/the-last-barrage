// 빛 무대로 연출하는 필살기. 지금은 「노란 선」 하나다. 그리기는 lumen.js, 시간과 카메라 도구는 cutin.js의 것을 쓴다
(function (root) {
  'use strict';
  const X = root.Stagecraft, { Snd, Settings, pic } = root.UI, FR = root.Frames, Cel = root.Cel, { W, H, INK } = Cel; if (!X) return;
  const { EASE, tween, hold, camTo, follow, shake, stop, flash, pose, level, over } = X;
  const K12 = i => ['kick12', i], R8 = i => ['run8', i], has = (img, p) => !!FR.pose[img + '_' + p];
  const have = (d, n) => ((root.Assets || {})[d] || []).includes(n), road = (s, p) => 'road_' + s + (p === 'salt' ? '' : '_' + p);
  const can = (what, a, d, look, place) => what === 'line' && a.img === 'plover_reed' && has(a.img, 'kick12') && have('bt', road('front', place)) && !!root.Finish && root.Lit.can();
  // 이 연출에 필요한 그림. 배경은 싸우는 곳의 것을 쓴다
  function pics(what, img, place) {
    if (what !== 'line' || img !== 'plover_reed' || !have('bt', road('front', place)) || !root.Lit.can()) return []; const cel = ['front1', 'front2', 'front3', 'sole1', 'sole2', 'sole3', 'back1'];
    return [...cel.map(n => 'cel/' + n), ...cel.map(n => 'light/cel_' + n), ...(root.Finish.sky(place) || []).slice(0, 1), root.Finish.dive(place), 'bt/' + road('front', place), 'bt/' + road('back', place), 'shot/eyes1', 'shot/eyes2', ...((root.Assets || {}).light || []).filter(n => n.startsWith('pose_plover_reed') || n.startsWith('pose_jackal')).map(n => 'light/' + n)];
  }

  const { light, wave, dim, FIRE, HOT } = root.Lit, S = () => X.sc;
  // 화면에 고정된 컷(정면, 발바닥, 뒷모습). 카메라와 먼지를 따로 쓰고 끝나면 돌려놓는다
  async function cut(o, fn) { if (over()) return; const sc = S(), keep = { air: sc.air, cam: sc.cam, lights: sc.lights, scars: sc.scars, waves: sc.waves, bars: sc.bars }, hud = sc.hud, air = new root.Lumen.Air(o.seed || 21), base = sc.amb0 || [1, 1, 1], tint = Cel.placeOf(X.place).shade; air.tone = keep.air.tone; air.rock = keep.air.rock; for (const c of o.cels) c.tint = c.tint || tint; Object.assign(sc, { amb: (o.amb || [1, 1, 1]).map((v, i) => v * base[i]), air, cam: { x: 0, y: 0, z: 1, r: 0 }, lights: [], waves: [], shot: { bg: { z: 1.04, x: 0.5, y: 0.5, ...o.bg }, cels: o.cels }, dof: 0 }); if (hud) hud.k = 0; await fn(sc.shot); Object.assign(sc, keep, { shot: null, radial: null, amb: sc.amb0 }); if (hud) hud.k = 1; }

  /* ───────── 노란 선 ───────── */
  // 눈: 어두운 화면에 비스듬한 띠 하나
  async function eyes(ms) {
    if (over()) return; const sc = S(), hud = sc.hud; hud.k = 0; const t0 = sc.t; Snd.play('cut'); let no = 0;
    sc.cut2d = g => { const t = sc.t - t0, k = Math.min(1, t / ms), o = Math.min(1, t / 90), i = pic('shot/' + (t < ms * 0.42 ? 'eyes1' : 'eyes2')), hh = 205 * EASE.out3(o), y = H / 2 - 10, tl = 38, n = Math.floor(sc.t / 42); g.fillStyle = '#1B1A22'; g.fillRect(0, 0, W, H); if (t >= ms * 0.42 && !no) { no = 1; Snd.play('clank'); }
      for (let j = 0; j < 30; j++) { const q = Cel.rnd(j * 3.3 + n * 5.1), l = 500 + Cel.rnd(j + n) * 900, yy = Cel.rnd(j * 8.1 + n) * H, x = q * (W + l) - l; g.fillStyle = j % 5 === 0 ? '#F0B429' : '#33313F'; Cel.taper(x, yy, x + l, yy + l * tl / W * 2 * -1, 2 + Cel.rnd(j * 2 + n) * 7); }
      const quad = p => { g.beginPath(); g.moveTo(-20, y - hh - p + tl); g.lineTo(W + 20, y - hh - p - tl); g.lineTo(W + 20, y + hh + p - tl); g.lineTo(-20, y + hh + p + tl); g.closePath(); }; quad(12); g.fillStyle = '#F0B429'; g.fill(); quad(4); g.fillStyle = INK; g.fill(); g.save(); quad(0); g.clip(); if (i.ok) { const z = W / i.width * (1.08 + 0.10 * k), w = i.width * z, h = i.height * z; g.drawImage(i, W / 2 - w * 0.48 - 30 + 46 * k, y - h * 0.5 + (n % 2 ? 2 : -2), w, h); } g.restore(); };
    await hold(ms); sc.cut2d = null; hud.k = 1;
  }

  async function line(a, d, st, w, q) {
    const K = a.kit, sc = S(), hit = st.hit, kill = st.kill && !st.soft, fling = has(d.img, 'fling'), jump = 1050, x0 = 0, ln = Cel.placeOf(X.place).f === 'barley' ? 'b' : ''; const B = root.Finish.back(), T = root.Finish.sky(); if (X.place === 'salt') sc.sun = [-0.62, 1.25]; a.x = x0; d.x = 3150; sc.front = 0;
    // 1. 세 칸: 조종사, 레버, 선을 밟는 발
    await X.panels(X.THREE({ src: 'pilot/' + a.p.cock, lit: 1, zoom: [1.1, 1.2], focus: [0.3, 0.4], shake: 6 }, { src: 'shot/line1' + ln, zoom: [1.35, 1.2], focus: [0.6, 0.55], snd: 'clank', shake: 6 }, { src: 'shot/line2' + ln, zoom: [1.25, 1.12], focus: [0.5, 1], snd: 'heavy', shake: 26 }), 920, { draw: X.shoutOn(q, 60) }); flash(0.8, 120);
    // 2. 달린다: 노란 선이 발밑에서 앞으로 타들어 간다
    sc.line = { x0: -1400, x1: 420, hot: 0, at: 0 }; sc.speed = { k: 0, c: ['#FFFFFF', '#FFF3D0', '#C9D3EA'] };
    { const z = 1.56; sc.cam = { x: a.x + 60, y: level(z, 776), z, r: -0.035 }; follow(() => [a.x + 210 / z, level(z, 776), z], 0.02); }
    let last = -1; const t0 = sc.t, x1 = d.x - jump; const shots = [150, 310, 500]; let sh = 0;
    await tween(760, (e, k) => {
      a.x = x0 + (x1 - x0) * (0.32 * k + 0.68 * k * k); const n = Math.floor((sc.t - t0) / 61) % 8; pose(a, R8(n)); a.y = n % 4 === 3 ? -20 : n % 4 === 2 ? -6 : 0; sc.line.x1 = a.x + 520 + 1500 * k; sc.line.at = a.x + 1500 * k; sc.line.hot = 0.15 + 0.85 * k; sc.speed.k = 0.1 + 0.55 * k; sc.front = Math.min(1, k * 5); sc.dof = 1.3 * k;
      if (n !== last) { last = n; sc.air.dust(a.x - 60, -4, 2, { s: 0.8 + k * 0.5, vx: -340 - 300 * k, up: 120, back: 0, w: 40 }); if (n % 4 === 0) { Snd.play('step'); shake(5 + 6 * k); sc.air.dust(a.x - 20, 0, 7, { s: 1 + 0.5 * k, vx: -420, up: 190 }); sc.air.rocks(a.x, -4, 5, { v: 620, vx: -320, r: 10 }); } }
      if (sh < shots.length && sc.t - t0 > shots[sh]) { const y = [-250, -120, -330][sh++]; tracer(a, y); }
    }); sc.front = 0; sc.speed = null; sc.dof = 0; a.y = 0;
    // 3. 정면: 카메라로 달려든다
    Snd.play('whoosh'); await cut({ seed: 31, bg: { src: 'bt/' + road('front', X.place), z: 1.06, y: 0.55 }, cels: [{ src: 'cel/front1', u: 0.5, v: 0.98 }] }, async v => {
      const c = v.cels[0], C = S(), D = ['front1', 'front2', 'front3', 'front2'], t1 = C.t, ttl = X.title(w.name, 0.26, 'p'); let ln = -1, kk = 0; const dr = g => ttl(g, kk); C.draws.push(dr); C.sun = null; light({ dir: [-0.5, -0.75, 0.1], c: B.c, k: 0.16 });
      await tween(640, (e, k) => { kk = k; const n = Math.floor((C.t - t1) / 98), f = n % 4; c.src = 'cel/' + D[f]; const g = 0.62 + 0.66 * Math.pow(k, 1.5); c.z = g * (f % 2 ? 0.96 : 1); c.y = 330 + 150 * k + (f % 2 ? 26 : -18); c.x = (f === 0 ? 14 : f === 2 ? -14 : 0) * (1 + k); c.rot = (f === 0 ? 0.018 : f === 2 ? -0.018 : 0); v.bg.z = 1.05 + 0.16 * k; C.radial = { x: 0.5, y: 0.53, k: 0.012 + 0.05 * k * k };
        if (n !== ln) { ln = n; for (const s of [-1, 1]) for (let i = 0; i < 4 + 3 * k; i++) C.air.puff({ x: s * (120 + 130 * g) + C.air.r(-30, 60) * s, y: 360 + 40 * k - C.air.rnd() * 30, z: C.air.r(-50, 50), vx: s * C.air.r(260, 900) * g, vy: -C.air.r(60, 560) * g, r: C.air.r(60, 120) * g, grow: 2.3, life: C.air.r(0.5, 0.85), drag: 1.6, back: +(i % 3 !== 0) }); if (f % 2 === 0) { Snd.play('heavy'); shake(12 + 14 * k); C.air.rocks(c.x, 380, 9, { v: 1300 * g, r: 22 * g, w: 220 }); } } });
      C.draws = C.draws.filter(z => z !== dr);
    });
    await eyes(330);
    // 4. 웅크렸다가 뛰어오른다
    if (T) { sc.sky = T[0]; sc.skyH = T[1]; } sc.line.x1 = d.x + 420; sc.line.at = a.x; sc.line.hot = 0.9; a.x = x1; a.y = 0; pose(a, K12(0)); { const z = 1.55; camTo({ x: a.x + 70, y: level(z, 742), z, r: -0.02 }, 0); camTo({ x: a.x + 40, y: level(1.68, 742), z: 1.68, r: 0.012 }, 300, 'out'); }
    Snd.play('skid'); sc.air.dust(a.x + 60, 0, 12, { s: 1.1, vx: 420, up: 120 }); sc.air.rocks(a.x + 60, -4, 7, { v: 520, vx: 300, r: 11 }); const cx = a.x; await tween(130, e => { a.x = cx - 60 + 60 * e; a.sy = 1.04 - 0.12 * e; a.sx = 1 + 0.05 * e; }, 'out3'); Snd.play('gear'); a.vib = 3; sc.scars.push({ x: a.x + 6, w: 150, d: 60, k: 0.55 });
    tween(200, e => { sc.line.at = a.x - 700 * (1 - e); sc.line.hot = 0.9 + 1.6 * e; }); light({ x: a.x, y: -6, r: 210, c: [1.2, 0.86, 0.3], k: 0.9, life: 420 }); for (let i = 0; i < 4 && !over(); i++) { sc.air.rocks(a.x, -6, 3, { v: 380, a0: -2.0, a1: -1.1, r: 9, w: 120 }); await hold(52); } a.vib = 0; a.sx = a.sy = 1;
    pose(a, K12(1)); Snd.play('slam'); Snd.play('whoosh'); shake(24); wave(a.x, -10, 620, 22); sc.air.ring(a.x, 2, 640, { life: 0.4, c: [1.25, 1.2, 1.1] }); sc.air.dust(a.x, 0, 26, { s: 1.5, v: 620, up: 420, w: 70 }); sc.air.rocks(a.x, -6, 22, { v: 1500, r: 17, w: 60 }); sc.scars.push({ x: a.x, w: 240, d: 90, k: 0.9 }); stop(40); await tween(70, e => { a.x = cx + 46 * e; a.y = -46 * e; });
    pose(a, K12(2)); follow(() => [a.x + 50, a.y - 150, 1.3], 0.05); sc.cam.r = 0.03; for (let i = 0; i < 9; i++) sc.air.puff({ x: a.x + sc.air.r(-40, 40), y: -40 - i * 62, r: 58 - i * 3, vy: -520 + i * 40, vx: sc.air.r(-60, 60), life: 0.55 + 0.05 * i, back: i % 2, t: -i * 0.018 });
    const rx = a.x; await tween(330, (e, k) => { a.x = rx + 300 * k; a.y = -46 - 1180 * e; a.smear = [0.25, -0.97, 90 * (1 - k) + 8]; a.rot = 0.06 * k; }, 'out'); a.smear = null;
    // 꼭대기: 해를 등지고 멈춘 듯이
    pose(a, K12(3)); Snd.play('light'); const sun = { x: a.x + 96, y: a.y - 372 }; light({ dir: [0.62, -0.72, 0.02], c: B.c, k: B.disc ? 1.0 : 0.7 }); if (B.disc) { sc.air.bit({ k: 5, x: sun.x, y: sun.y, r: 560, c: B.halo, life: 0.7, g: 0, drag: 0, behind: 1 }); sc.air.bit({ k: 2, x: sun.x, y: sun.y, w: 58, c: B.disc, life: 0.7, g: 0, drag: 0, behind: 1 }); sc.glow = 0.18; } sc.amb = B.amb;
    { const ax = a.x, ay = a.y; follow(() => [a.x + 40, a.y - 205, 1.62], 0.007); await tween(310, (e, k) => { a.x = ax + 90 * k; a.y = ay - 66 * Math.sin(k * Math.PI * 0.62); a.rot = -0.42 * k; }); }
    pose(a, K12(4)); a.rot = -0.1; await hold(70); sc.glow = null; sc.lights = [];
    // 5. 발바닥
    Snd.play('cut'); await cut({ seed: 41, bg: { src: root.Finish.dive(), z: 1.1, x: 0.2, y: 0.5 }, amb: [0.88, 0.86, 0.96], cels: [{ src: 'cel/sole1', u: 0.5, v: 0.5 }] }, async v => {
      const c = v.cels[0], C = S(), t1 = C.t; light({ dir: [-0.5, -0.8, 0.05], c: B.c, k: 0.3 }); let snd = 0; await tween(490, (e, k) => { const t = C.t - t1, i = t < 132 ? 1 : t < 206 ? 2 : 3; c.src = 'cel/sole' + i; const q = i === 1 ? k / 0.27 : Math.max(0, (k - 0.27) / 0.73); if (i > 1 && !snd) { snd = 1; Snd.play('whoosh'); shake(16); } c.z = i === 1 ? 0.92 + 0.10 * q : 0.86 + 1.15 * Math.pow(q, 2.6); c.x = i === 1 ? 20 - 30 * q : 30 - 420 * Math.pow(q, 2.6); c.y = i === 1 ? 20 : 10 - 40 * Math.pow(q, 2.6); c.rot = i === 1 ? -0.05 : 0.02 * q; v.bg.z = 1.1 + 0.5 * k * k; v.bg.x = 0.2 - 0.06 * k; C.radial = { x: 0.22, y: 0.5, k: 0.02 + 0.13 * k * k * k }; C.focus = { k: 0.8 + 0.5 * k, c: '#FFFFFF', r: 620, at: [W * 0.24, H * 0.5], n: 96 }; }); C.focus = null;
    });
    // 6. 부딪힌다
    sc.sky = null; sc.amb = sc.amb0 || [1, 1, 1]; const reach = K.reach + d.h * 0.10, hx = d.x - d.h * 0.16, hy = -d.h * 0.62; a.rot = 0; pose(a, K12(6)); { const z = 1.5; camTo({ x: d.x - 130, y: level(z, 770), z, r: -0.05 }, 0); } if (!hit) X.dodge(d, st, 460); const fx0 = d.x - reach - 620, fy0 = -470; await tween(105, e => { a.x = fx0 + (d.x - reach - fx0) * e; a.y = fy0 + (-62 - fy0) * e; a.smear = [0.84, 0.54, 190]; }, 'in'); a.smear = null;
    if (!hit) { const y0 = a.y, mx0 = a.x; camTo({ x: mx0 + reach + 200, y: level(1.2), z: 1.2, r: 0 }, 420, 'out'); await tween(230, e => { a.x = mx0 + 130 * e; a.y = y0 * (1 - e); }); pose(a, K12(10)); Snd.play('skid'); sc.air.dust(a.x, 0, 16, { s: 1.2, vx: 380 }); shake(10); const lx = a.x; await tween(260, e => { a.x = lx + 60 * e; }, 'out'); pose(a, K12(11)); await hold(260); sc.cam.r = 0; return back(a, st, 0); }
    pose(a, K12(7)); pose(d, fling ? ['fling', 0] : d.kit.hurt); Snd.play('slam'); Snd.play('hit'); if (!X.calm) { sc.focus = { k: 1, c: '#17161c', r: 300, at: Cel.project(hx, hy), n: 54 }; sc.sil = ['#FFFFFF', '#17161c']; await hold(62); sc.focus.c = '#F0B429'; sc.sil = ['#17161c', '#FFF3CF']; await hold(50); sc.sil = null; sc.focus = null; }
    light({ x: hx, y: hy, r: 330, c: HOT, k: 2.0, life: 420, z: 60 }); dim([0.62, 0.58, 0.76], 90, 420); wave(hx, hy, 760, 46, 460); sc.air.flare(hx, hy, 620, { life: 0.17, n: 13, behind: 1, c: [1.7, 1.05, 0.3] }); sc.air.flare(hx + 20, hy, 190, { life: 0.09, n: 9, c: [1.9, 1.5, 0.7] }); sc.air.sparks(hx, hy, 70, { v: 2700, a0: -1.7, a1: 1.1, w: 1.5 }); sc.air.sparks(hx, hy, 24, { v: 1500, a0: 1.6, a1: 4.6 }); sc.air.rocks(hx, hy, 14, { v: 1500, a0: -1.4, a1: 0.6, r: 15, c: [[0.62, 0.30, 0.24], [0.42, 0.38, 0.42]] }); sc.air.plates(hx, hy, 5, { vx: 500, v: 1200, r: 40, cells: d.img.startsWith('plover') ? [6, 7, 1] : undefined });
    shake(36); d.vib = 9; a.vib = 4; flash(0.55, 120, '#FFF3CF'); stop(150); await X.frame(); await X.frame();
    { const p = d.p.u; p.show = st.to; p.wait = 420; const at = Cel.project(d.x, -d.h - 40); sc.words.push({ v: st.dmg, crit: st.crit, t0: sc.t, at: [Math.max(260, Math.min(W - 260, at[0])), Math.max(280, Math.min(600, at[1]))], note: X.noteOf(st, st.resp === 'guard') }); }
    // 7. 날아가 땅에 박힌다. 리드는 되튀어 내려앉는다
    d.vib = a.vib = 0; const dx0 = d.x, far = kill || st.down ? 900 : 640, land = dx0 + far; const reedLand = land - 520, ax0 = a.x, ay0 = a.y; Snd.play('whoosh'); sc.line.hot = 0.25;
    (async () => { pose(a, K12(8)); await tween(250, (e, k) => { a.x = ax0 + (reedLand - ax0) * 0.45 * k; a.y = ay0 - 120 * Math.sin(k * 2.2); a.rot = -0.10 * k; }); pose(a, K12(9)); a.rot = 0; const mx = a.x, my = a.y; await tween(190, (e, k) => { a.x = mx + (reedLand - mx) * k; a.y = my * (1 - e); }, 'in'); a.y = 0; pose(a, K12(10)); Snd.play('heavy'); shake(14); sc.air.dust(a.x, 0, 16, { s: 1.15, v: 380, up: 150 }); sc.air.ring(a.x, 2, 330, { life: 0.34 }); sc.scars.push({ x: a.x, w: 170, d: 66, k: 0.7 }); a.sy = 0.93; await tween(200, e => { a.sy = 0.93 + 0.07 * e; }, 'back'); })();
    { const z = 1.2; camTo({ x: (land + reedLand) / 2 + 40, y: level(z, 762), z, r: 0.02 }, 520, 'out'); } let n = 0; await tween(330, (e, k) => { d.x = dx0 + (far - 210) * k; d.y = -250 * Math.sin(k * Math.PI); if (fling) { pose(d, ['fling', k < 0.5 ? 1 : 2]); d.rot = k < 0.5 ? 0.2 * k : -0.5 * (k - 0.5); } d.smear = k < 0.8 ? [0.95, -0.3 + 0.6 * k, 70] : null; if (Math.floor(k * 9) > n) { n++; sc.air.sparks(d.x, d.y - 120, 5, { v: 700 }); } for (let i = 0; i < 2; i++) sc.air.puff({ x: d.x - 40 - i * 22 + sc.air.r(-14, 14), y: d.y - 130 + sc.air.r(-16, 16), r: sc.air.r(16, 36), tone: 'smoke', life: sc.air.r(0.35, 0.75), back: 1, heat: 0.5, cool: 2.4, up: 60 }); }); d.smear = null; d.rot = 0; d.y = 0;
    pose(d, fling ? ['fling', 3] : kill || st.down ? d.kit.down : d.kit.stagger); Snd.play('slam'); shake(26); const gx = d.x; sc.air.dust(d.x + 60, 0, 18, { s: 1.25, vx: 520, v: 420, up: 230, back: 1 }); sc.air.dust(d.x, 0, 7, { s: 1, vx: 420, v: 420, up: 60, back: 0 }); sc.air.rocks(d.x, -6, 18, { v: 1100, vx: 420, r: 17 }); sc.air.sparks(d.x, -20, 26, { v: 1300, a0: -2.4, a1: -0.2 }); light({ x: d.x, y: -40, r: 200, c: HOT, k: 1.3, life: 240 });
    { let m = 0; await tween(430, (e, k) => { d.x = gx + 210 * e; d.vib = 6 * (1 - k); if (Math.floor(k * 8) > m) { m++; sc.air.dust(d.x + 70, 0, 4, { s: 1.1 * (1.2 - k), vx: 260, up: 130 }); sc.air.sparks(d.x + 40, -8, 6, { v: 700, a0: -3, a1: -1.4 }); } }, 'out3'); } d.vib = 0; sc.scars.push({ x: (gx + d.x) / 2 - 20, w: 330, d: 56, k: 0.85 });
    if (st.kill && st.soft) { await X.halted(d); st.shown = 1; } else if (kill) { await root.Lit.blow(d, { a }); st.shown = 1; } else { if (!st.down) { await hold(240); pose(d, d.kit.stagger); } await hold(200); }
    sc.cam.r = 0; await back(a, st, kill);
  }
  // 지나가는 적탄: 빛이 기체와 땅을 훑는다
  function tracer(a, y) { const sc = S(), p = { x: a.x + 1500, y, vx: -5600, vy: 0, w: 10, r: 9, c: [3.2, 1.7, 0.5], streak: 1, g: 0, drag: 0, life: 0.55 }; sc.air.bit(p); const b = sc.air.bits[sc.air.bits.length - 1]; sc.lights.push({ get x() { return b.x; }, get y() { return b.y; }, r: 170, z: 60, c: FIRE, t0: sc.t, life: 520, pow: 0.4, k: 1.5 }); hold(235).then(() => { if (S() !== sc) return; const x = a.x - 210; sc.air.dust(x, 0, 9, { s: 1.1, up: 330, vx: -200 }); sc.air.sparks(x, -10, 12, { v: 900, a0: -2.8, a1: -0.4 }); Snd.play('hit'); light({ x, y: -40, r: 170, c: FIRE, k: 1.2, life: 220 }); }); Snd.play('shot'); }

  // 9. 뒷모습: 미끄러져 멈춘 등 너머로 연기가 오른다
  async function back(a, st, burn) {
    Snd.play('skid'); await cut({ seed: 51, bg: { src: 'bt/' + road('back', X.place), z: 1.25, x: 1, y: 0.5 }, cels: [{ src: 'cel/back1', u: 0.5, v: 0.5 }] }, async v => {
      const c = v.cels[0], C = S(), A = C.air; C.scars = []; light({ dir: [-0.5, -0.7, 0.45], c: root.Finish.back().c, k: 0.12 }); const px = -272, py = 34; if (burn) { A.burst(px, py - 16, 0.2, { n: 16, arms: 3 }); light({ x: px, y: py - 14, r: 420, c: FIRE, k: 0.7, life: 1500, pow: 0.8, z: 40, flick: 1 }); } let n = 0;
      await tween(st.hit ? 920 : 560, (e, k) => { const q = EASE.out3(Math.min(1, k * 2.1)); c.z = 1.0 - 0.015 * k; c.x = 330 - 200 * q; c.y = 24 + 4 * k; c.sy = 1 - 0.025 * Math.sin(Math.min(1, k * 2.1) * 3.14); v.bg.x = 1 - 0.04 * e; if (Math.floor((C.t) / 62) !== n) { n = Math.floor(C.t / 62); if (k < 0.42) A.dust(c.x - 560, 372, 4, { s: 1.25 * (1.1 - k * 1.8), vx: -520, up: 150, back: 0 }); if (n % 3 === 0) A.puff({ x: c.x + 116, y: -392, r: 30, vx: 40, vy: -120, life: 0.9, tone: 'steam', up: 40, back: 0, grow: 2 }); if (burn) { A.puff({ x: px + A.r(-9, 9), y: py - 10, r: A.r(9, 21), vx: 22, vy: -A.r(70, 130), up: 26, drag: 0.6, life: 1.5, heat: A.rnd() < 0.4 ? 0.6 : 0.1, cool: 1, tone: 'smoke', back: 1, grow: 2.4 }); if (n % 2) A.embers(0, 200, 1, { w: 800, h: 500, vx: 60 }); } } });
    });
  }
  root.Blaze = { can, pics, line };
})(window);
