// 전투 규칙. 화면을 모르는 순수 함수만 둔다. 브라우저와 tools/ 가 함께 쓴다.
(function (root) {
  'use strict';

  // 지형: 이동 비용(9는 못 지나감), 회피, 방어(0~1)
  const TERR = {
    '.': { name: '소금 땅', cost: 1, avoid: 0, def: 0 },
    'g': { name: '길', cost: 1, avoid: 0, def: 0 },
    'b': { name: '보리밭', cost: 1, avoid: 10, def: 0 },
    '_': { name: '밟힌 밭', cost: 1, avoid: 0, def: 0 },
    'c': { name: '나무 상자', cost: 2, avoid: 10, def: 0.1 },
    'h': { name: '소금 더미', cost: 2, avoid: 10, def: 0.15 },
    'o': { name: '포탄 구덩이', cost: 2, avoid: 10, def: 0.1 },
    't': { name: '나무', cost: 2, avoid: 20, def: 0.1 },
    '#': { name: '건물', cost: 9, avoid: 0, def: 0 },
    ',': { name: '빈 땅', cost: 1, avoid: 0, def: 0 },
    'm': { name: '진흙', cost: 2, avoid: -5, def: 0 },
    'T': { name: '참호', cost: 2, avoid: 10, def: 0.25 },
    's': { name: '눈밭', cost: 1, avoid: 0, def: 0 },
    'S': { name: '깊은 눈', cost: 2, avoid: 5, def: 0 },
    'r': { name: '잔해', cost: 2, avoid: 15, def: 0.15 },
    '^': { name: '언덕', cost: 2, avoid: 15, def: 0.1 },
    'R': { name: '바위', cost: 9, avoid: 0, def: 0 },
    '=': { name: '다리', cost: 1, avoid: 0, def: 0 },
    'f': { name: '바닥', cost: 1, avoid: 0, def: 0 },
    'w': { name: '얕은 물', cost: 2, avoid: -10, def: 0 },
    'W': { name: '깊은 물', cost: 9, avoid: 0, def: 0 },
    'v': { name: '빈 하늘', cost: 9, avoid: 0, def: 0 },
    'a': { name: '사과나무', cost: 2, avoid: 20, def: 0.1 },
    'k': { name: '벽', cost: 9, avoid: 0, def: 0 },
    'p': { name: '보강한 둑', cost: 1, avoid: 0, def: 0.2 },
  };

  const SIZE = { S: { hit: -5, dmg: 0.95 }, M: { hit: 0, dmg: 1 }, L: { hit: 20, dmg: 1.05 } };

  const SPIRITS = {
    aim: { name: '필중', sp: 15, desc: '이번 턴의 공격이 반드시 맞는다' },
    calm: { name: '집중', sp: 10, desc: '다음 내 턴까지 명중 +30, 회피 +30' },
    wit: { name: '섬광', sp: 10, desc: '다음 공격 한 번을 반드시 피한다' },
    guard: { name: '철벽', sp: 20, desc: '다음 내 턴까지 받는 피해가 절반이 된다' },
    might: { name: '열혈', sp: 30, desc: '다음 공격의 피해가 1.5배가 된다' },
    dash: { name: '가속', sp: 5, desc: '이번 턴 이동 +3' },
    grit: { name: '근성', sp: 20, desc: 'HP를 30% 되찾는다' },
    vow: { name: '기합', sp: 25, desc: '투지 +10' },
    luck: { name: '행운', sp: 30, desc: '다음에 물리친 적에게서 부품을 3개 더 얻는다' },
    again: { name: '재행동', sp: 45, desc: '이번 턴에 한 번 더 움직인다. 전투마다 한 번' },
    mend: { name: '수리', sp: 20, desc: '바로 옆 동료의 HP를 25% 되돌린다', side: 1 },
    cheer: { name: '격려', sp: 25, desc: '두 칸 안 동료의 투지 +5', side: 1 },
  };

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const dist = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  const alive = u => u.hp > 0 && !u.gone;

  function rng(seed) {
    let s = seed >>> 0;
    const next = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; next.at = v => (v == null ? s : (s = v >>> 0)); return next; // at: 지금 어디까지 굴렸는지 읽거나 그 자리로 돌린다
  }

  // 싸우던 전투를 글자로 담고(pack), 같은 화를 새로 연 상태 위에 되살린다(unpack). 휴대폰이 쪽을 다시 열어도 그 자리에서 이어진다.
  // 함수, 저장(save), 화의 규칙(rules)은 담지 않는다. 되살릴 때는 새로 연 상태의 물건을 그대로 두고 속만 바꾼다. 화의 규칙이 그 물건을 붙잡고 있기 때문이다
  // 적는 법: 물건은 번호 [n]으로 가리킨다. {u}는 없음, {f}는 함수, {s}는 저장, {n}은 끝없는 수
  const BARE = { r: 1, save: 1, rules: 1 };
  function pack(S) {
    const at = new Map(), all = [], enc = v => {
      if (v === undefined) return { u: 1 }; if (typeof v === 'function') return { f: 1 }; if (typeof v === 'number' && !isFinite(v)) return { n: String(v) }; if (v === null || typeof v !== 'object') return v; if (v === S.save) return { s: 1 };
      if (at.has(v)) return [at.get(v)]; const i = all.length; at.set(v, i); all.push(0);
      all[i] = Array.isArray(v) ? ['a', ...v.map(enc)] : v instanceof Set ? ['s', ...[...v].map(enc)] : v instanceof Map ? ['m', ...[...v].flat().map(enc)] : ['o', Object.keys(v).filter(k => v !== S || !BARE[k]).map(k => [k, enc(v[k])])]; return [i];
    }; enc(S); return JSON.stringify({ r: S.r.at(), all });
  }
  function unpack(S, text) {
    const { r, all } = JSON.parse(text), made = new Map(), taken = new Set(), seat = new Map(); let lost = 0;
    const kind = o => (Array.isArray(o) ? 'a' : o instanceof Set ? 's' : o instanceof Map ? 'm' : 'o'), idOf = q => { const n = Array.isArray(q) && all[q[0]]; const e = n && n[0] === 'o' && n[1].find(e => e[0] === 'id'); return e && typeof e[1] === 'string' ? e[1] : null; };
    const dec = (q, old) => { if (Array.isArray(q)) return build(q[0], old); if (q === null || typeof q !== 'object') return q; if (q.f) { if (typeof old !== 'function') lost++; return old; } return q.s ? S.save : q.n ? +q.n : undefined; };
    // 기체는 어디서 먼저 만나든 같은 기체여야 하므로 자리를 미리 짝지어 둔다. 기체에 딸린 것(정신 목록 따위)은 모든 전투가 함께 쓰는 표일 수 있어 고치지 않고 새로 만든다
    const list = all[0][1].find(e => e[0] === 'units'); for (const q of all[list[1][0]].slice(1)) { const id = idOf(q), u = id && S.units.find(u => u.id === id); if (u) seat.set(q[0], u); }
    function build(i, old) {
      if (made.has(i)) return made.get(i); old = seat.get(i) || old; const n = all[i], unit = n[0] === 'o' && n[1].some(e => e[0] === 'weapons'), ok = old && typeof old === 'object' && old !== S.save && kind(old) === n[0] && !taken.has(old), o = ok ? old : n[0] === 'a' ? [] : n[0] === 's' ? new Set() : n[0] === 'm' ? new Map() : {}; made.set(i, o); taken.add(o);
      if (n[0] === 'o') { const was = { ...o }; for (const k in was) if (o !== S || !BARE[k]) delete o[k]; for (const [k, q] of n[1]) o[k] = dec(q, unit && typeof was[k] !== 'function' ? undefined : was[k]); return o; }
      const L = n.slice(1); if (n[0] === 'a') { const was = o.slice(); o.length = 0; L.forEach((q, j) => { const id = idOf(q); o.push(dec(q, id ? was.find(w => w && w.id === id) : was[j])); }); return o; }
      const V = L.map(q => dec(q)); o.clear(); if (n[0] === 's') V.forEach(v => o.add(v)); else for (let j = 0; j < V.length; j += 2) o.set(V[j], V[j + 1]); return o;
    }
    build(0, S); S.r.at(r); if (lost) throw new Error('되살리지 못한 규칙이 있다: ' + lost); return S;
  }

  // 물건, 갈래 개조가 주는 덤을 한데 모은다
  const merge = l => { const f = {}; for (const o of l || []) for (const k in o) f[k] = typeof o[k] === 'number' ? (f[k] || 0) + o[k] : o[k]; return f; };
  const hv = (u, k) => (u.hab && u.hab[k]) || 0;

  // 조종사 + 기체 + 배치 → 전투 유닛
  function mkUnit(pilot, mech, o) {
    const up = o.up || {}, lv = o.lv || pilot.lv || 1;
    const grow = lv - 1, fx = merge(o.fx), E = o.era || 1;
    const u = {
      id: o.id, side: o.side, x: o.x, y: o.y, pilot: pilot.id, mech: mech.id, name: pilot.name, mname: mech.name, lv, exp: o.exp || 0,
      melee: pilot.melee + grow, shoot: pilot.shoot + grow, def: pilot.def + grow, hit: pilot.hit + grow, eva: pilot.eva + grow, skill: pilot.skill + grow,
      mhp: Math.round(mech.hp * E * (1 + 0.08 * (up.hp || 0) + (fx.hpP || 0) / 100)), arm: Math.round(mech.arm * E) + 80 * (up.arm || 0) + (fx.arm || 0), mob: mech.mob + 2 * (up.mob || 0) + (fx.mob || 0), men: mech.en + (fx.en || 0), mv: mech.mv + (fx.mv || 0) + (o.hab && o.hab.run >= 2 ? 1 : 0), size: mech.size,
      weapons: mech.weapons.map(w => { const far = w.type === 'shoot' && w.max > 1; return { ...w, pow: Math.round(w.pow * E) + 100 * (up.wpn || 0) + ((w.fin ? fx.finPow : w.type === 'melee' ? fx.melPow : fx.shoPow) || 0), max: w.max + (far ? (fx.rng || 0) + (o.hab && o.hab.far >= 3 ? 1 : 0) : 0), heavy: w.heavy && !fx.light ? 1 : 0, ammo: w.ammo ? Math.round(w.ammo * (1 + (fx.ammoP || 0) / 100)) : 0, left: w.ammo ? Math.round(w.ammo * (1 + (fx.ammoP || 0) / 100)) : 0 }; }),
      msp: pilot.sp + grow * 2 + (fx.sp || 0), spirits: pilot.spirits || [], will: (o.will || 100) + (fx.will || 0), fx, hab: o.hab || {}, rt: o.route || '', used: {}, cov: 0, prop: mech.prop, buff: {}, focus: 0, acted: false, moved: 0, sup: 1,
      ai: o.ai || 'seek', cover: mech.cover || 0, pack: mech.pack || 0, wary: mech.wary || 0, hunt: mech.hunt || 0, casts: 0, foot: !!mech.foot, still: !!mech.still, mover: !!mech.mover, boss: !!o.boss, tag: o.tag,
    };
    u.hp = o.hp || u.mhp; u.en = u.men; u.sp = u.msp;
    return u;
  }

  function mkState(o) {
    const terr = o.map.map(r => r.split(''));
    return { ep: o.ep, w: terr[0].length, h: terr.length, terr, units: o.units, turn: 1, side: 'p', diff: o.diff || 'normal', r: rng(o.seed || 1), flags: {}, kills: {}, parts: 0 };
  }

  const at = (S, x, y) => S.units.find(u => alive(u) && u.x === x && u.y === y);
  const terr = (S, x, y) => TERR[(S.terr[y] || [])[x]] || TERR['#'];
  const foes = (S, u) => u.side === 'n' ? [] : S.units.filter(v => alive(v) && !v.foot && !v.calm && !v.unseen && (u.side === 'p' ? v.side === 'e' : v.side !== 'e'));
  const near = (S, u, r) => S.units.filter(v => v !== u && alive(v) && v.side === u.side && dist(v, u) <= r);

  // 갈 수 있는 칸. 아군은 지나가지만 그 위에 서지는 못한다
  function reach(S, u, mv) {
    const max = mv != null ? mv : Math.max(1, u.mv + (u.buff.dash ? 3 : 0) - (u.slow || 0)), best = {}, k = (x, y) => y * S.w + x, q = [{ x: u.x, y: u.y, c: 0, p: null }];
    best[k(u.x, u.y)] = q[0];
    while (q.length) {
      q.sort((a, b) => a.c - b.c); const n = q.shift();
      if (best[k(n.x, n.y)] !== n) continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = n.x + dx, y = n.y + dy; if (x < 0 || y < 0 || x >= S.w || y >= S.h) continue;
        const t0 = terr(S, x, y), t = u.float && S.terr[y][x] === 'W' ? { ...t0, cost: 1 } : t0; if (t.cost >= 9) continue; // 배는 깊은 물을 지난다
        const o = at(S, x, y); if (o && o.side !== u.side) continue;
        const c = n.c + (u.foot || (u.fx && u.fx.sure) ? 1 : t.cost + (S.sink && !u.foot ? S.sink(u, x, y) : 0)); if (c > max) continue;
        const b = best[k(x, y)]; if (b && b.c <= c) continue;
        const m = { x, y, c, p: n }; best[k(x, y)] = m; q.push(m);
      }
    }
    return Object.values(best).filter(n => { const o = at(S, n.x, n.y); return !o || o === u; });
  }
  function pathTo(node) { const p = []; for (let n = node; n; n = n.p) p.unshift({ x: n.x, y: n.y }); return p; }

  // 무기를 지금 쓸 수 있나. 못 쓰면 까닭을 돌려준다
  function blocked(u, w, moved) {
    if (w.ammo && !w.left) return '탄 없음';
    if (w.en && u.en < w.en) return 'EN 부족';
    if (w.will && u.will < w.will) return `투지 ${w.will}`;
    if (moved && w.heavy) return '이동 후 불가';
    if (w.joint && !(w.mate && alive(w.mate) && dist(u, w.mate) <= 3)) return `${w.withName} 세 칸 안`;
    if (w.joint && w.mate.will < w.will) return `${w.withName} 투지 ${w.will}`;
    if (w.joint && w.spent) return '전투마다 한 번';
    return '';
  }
  const inRange = (w, d) => d >= w.min && d <= w.max;
  const usable = (u, d, moved) => u.weapons.filter(w => !blocked(u, w, moved) && inRange(w, d));

  function hitRate(S, a, d, w, resp) {
    if (d.still) return 100;
    if (d.buff.wit) return 0;
    if (a.buff.aim) return 100;
    let v = 70 + a.hit - d.eva + (w.acc || 0) - d.mob + SIZE[d.size].hit - terr(S, d.x, d.y).avoid + 5 * d.focus;
    v += (a.fx.hit || 0) - (d.fx.eva || 0); if (w.type === 'shoot' && dist(a, d) >= 4) v += 5 * hv(a, 'far'); if (hv(a, 'wait') && !a.moved) v += 5 * hv(a, 'wait');
    if (hv(d, 'listen')) v -= [0, 5, 8, 12][hv(d, 'listen')]; if (d.side !== 'e') for (const q of near(S, d, 1)) if (hv(q, 'listen') && q.rt === 'w') v -= 5;
    if (a.buff.calm) v += 30;
    if (d.buff.calm) v -= 30;
    if (a.side === 'e' && S.diff === 'hard') v += 10;
    v = clamp(v, 0, 100);
    return Math.round(resp === 'evade' ? v / 2 : v);
  }
  // 화면의 확률보다 실제가 조금 유리하다. 50 이하는 그대로 둔다
  const trueRate = p => p <= 50 ? p : Math.min(100, p + (p - 50) * (100 - p) / 50 * 0.8);

  function damage(S, a, d, w, o) {
    o = o || {};
    const stat = w.type === 'melee' ? a.melee : a.shoot;
    const atk = (stat + a.will) / 200 * w.pow, def = (d.def + d.will) / 200 * d.arm * Math.max(0.4, 1 - 0.05 * d.focus);
    let m = 1; if (a.buff.might) m *= 1.5; if (o.crit) m *= 1.25; m = Math.min(2, m);
    m *= 1 + (w.type === 'melee' ? [0, 6, 10, 15][hv(a, 'close')] : 0) / 100 + (d.hp < d.mhp / 2 ? [0, 6, 10, 15][hv(a, 'finish')] : 0) / 100 + (o.counter ? [0, 10, 15, 20][hv(a, 'counter')] : 0) / 100 + (o.support ? [0, 15, 25, 35][hv(a, 'support')] : 0) / 100 + (hv(a, 'alone') && a.rt === 'd' && !near(S, a, 2).length ? 0.05 * hv(a, 'alone') : 0) + (a.fx.dmgP || 0) / 100;
    m *= 1 - ((d.fx.cutP || 0) + (hv(d, 'alone') && !near(S, d, 2).length ? 5 * hv(d, 'alone') : 0) + (d.hp < d.mhp / 4 ? 8 * hv(d, 'last') : 0) + (hv(d, 'wait') && !d.moved ? 3 * hv(d, 'wait') : 0)) / 100;
    let v = Math.max(atk * 0.15, atk - def) * SIZE[d.size].dmg * (1 - terr(S, d.x, d.y).def) * m;
    if (o.resp === 'guard') v /= 2; if (d.buff.guard) v /= 2; if (o.support) v /= 2;
    if (a.side === 'e' && S.diff === 'story') v *= 0.65;
    return Math.max(10, Math.round(v));
  }
  const critRate = (a, d, w) => clamp(5 + (a.skill - d.skill) / 2 + (w.crit || 0) + (a.fx.crit || 0), 0, 60);

  function spend(u, w) { if (w.ammo) w.left--; if (w.en) u.en -= w.en; if (w.joint) { w.spent = 1; w.mate.en = Math.max(0, w.mate.en - (w.en || 0)); w.mate.weapons.forEach(q => { if (q.joint === w.joint) q.spent = 1; }); } }
  const count = (S, u, k, n) => { if (!u || u.side !== 'p' || u.pilot === 'none') return; const t = (S.habit = S.habit || {}), m = (t[u.pilot] = t[u.pilot] || {}); m[k] = (m[k] || 0) + (n || 1); };
  const bond = (S, a, b, n) => { if (!a || !b || a === b || a.side !== 'p' || b.side !== 'p') return; const k = [a.pilot, b.pilot].sort().join('+'); (S.bonds = S.bonds || {})[k] = (S.bonds[k] || 0) + n; };
  function addWill(u, v) { u.will = clamp(u.will + v, 50, 150 + (u.fx && u.fx.maxWill || 0)); }

  /* ───────── 30화 뒤 적의 새 행동 ───────── */
  // 적이 얼마나 영리하게 싸우나. 0이면 30화까지와 같다. 이야기 난이도는 끝까지 0이다
  const witsAt = (order, diff) => order <= 30 || diff === 'story' ? 0 : (order <= 40 ? 1 : 2) + (diff === 'hard' ? 1 : 0);
  // 옆에 붙은 엄호 기체가 대신 맞는다: 쓰러질 공격이거나 대장이 맞을 때, 기체마다 한 턴에 한 번
  function coverer(S, a, d, w, o) {
    if (!S.wits || d.side !== 'e' || d.still || d.foot || d.calm) return null; const q = near(S, d, 1).filter(v => v.cover && v.cov < v.cover && !v.calm && !v.unseen && !v.quiet && !(v.stun > 0) && v.hp > v.mhp * 0.25).sort((p, q) => q.hp - p.hp)[0];
    return q && (d.boss || damage(S, a, d, w, { resp: o.resp, support: o.kind === 'support' }) >= d.hp) ? q : null;
  }
  // 적의 대응. HP가 절반 아래로 떨어진 기체는 방어하면 살 수 있을 때 방어한다. 한 턴에 한 번
  function foeResp(S, d, a, w) {
    const cw = counterWeapon(S, d, a) ? 'counter' : null; if (!S.wits || d.side !== 'e' || !(d.wary || d.boss) || d.grd || d.still || d.calm || d.hp > d.mhp / 2) return cw;
    const s = !w.joint && supporter(S, a, d), all = resp => damage(S, a, d, w, { resp }) + (s ? damage(S, s.u, d, s.w, { resp, support: 1 }) : 0); return all(null) >= d.hp && all('guard') < d.hp ? 'guard' : cw;
  }
  // 지휘관의 정신: 이번 차례 끝에 알리고(foeThink), 다음 차례에 쓴다(foeCast)
  function foeCast(S, u) { const id = u.next; if (!id || !alive(u) || u.calm || u.stun > 0) return null; delete u.next; u.casts--; (u.cast = u.cast || {})[id] = 1; u.buff[id] = 1; return id; }
  function foeThink(S, u) {
    if (!S.wits || !(u.casts > 0) || u.next || !alive(u) || u.calm || u.quiet || u.unseen) return null; const did = u.cast || {}, T = foes(S, u).filter(t => !t.still);
    if (!T.some(t => dist(t, u) <= u.mv + 5)) return null; const id = u.hp < u.mhp * 0.75 && !did.guard ? 'guard' : !did.aim ? 'aim' : !did.might ? 'might' : null; if (id) u.next = id; return id;
  }

  function strike(S, a, d, w, o) {
    // 옆 사람이 대신 맞는다: 이대로면 쓰러질 때만 나선다
    let shield = null; const own = d; if (d.side === 'p' && !d.still) { const q = near(S, d, 1).find(v => hv(v, 'shield') && v.cov < (v.rt === 'w' && hv(v, 'shield') > 1 ? 2 : 1) && !v.foot && !v.still); if (q && damage(S, a, d, w, { resp: o.resp, support: o.kind === 'support' }) >= d.hp && q.hp > q.mhp * 0.15) { shield = q; q.cov++; d = q; } }
    if (d.ward && !shield) { const q = S.units.filter(v => v.side === 'p' && alive(v) && !v.still && !v.foot && dist(v, d) === 1 && v.cov < d.ward && v.hp > v.mhp * 0.2).sort((p, q) => q.hp / q.mhp - p.hp / p.mhp)[0]; if (q) { shield = q; q.cov++; d = q; } }
    if (!shield && o.kind !== 'counter') { const q = coverer(S, a, d, w, o); if (q) { shield = q; q.cov++; d = q; } }
    const rate = hitRate(S, a, d, w, shield ? null : o.resp), hit = S.r() * 100 < trueRate(rate), crit = hit && S.r() * 100 < critRate(a, d, w);
    const st = { kind: o.kind, a: a.id, d: d.id, w: w.id, rate, hit, crit, dmg: 0, resp: shield ? 'guard' : o.resp, from: d.hp, shield: shield ? own.id : null, joint: w.joint };
    if (hit) { st.dmg = damage(S, a, d, w, { crit, resp: shield ? 'guard' : o.resp, support: o.kind === 'support', counter: o.kind === 'counter' }); d.hp = Math.max(0, d.hp - st.dmg); if (d.hp <= 0 && !d.used.save && (d.fx.save || hv(d, 'last') >= 3)) { d.used.save = 1; d.hp = Math.min(st.from, Math.round(d.mhp * 0.1)); st.saved = d.fx.save ? 'item' : 'habit'; } addWill(a, 2); addWill(d, 1); }
    else addWill(d, 1);
    if (d.buff.wit) delete d.buff.wit;
    delete a.buff.might; d.focus++; spend(a, w); st.to = d.hp; st.kill = d.hp <= 0;
    if (st.kill) {
      if (S.flags.mock) { d.hp = 1; st.kill = false; st.to = 1; st.down = true; }
      else { st.soft = !!(S.flags.soft || d.soft); S.kills[a.id] = (S.kills[a.id] || 0) + 1; count(S, a, st.soft ? 'spare' : 'finish'); if (hv(a, 'finish') && a.rt === 'd') addWill(a, 3); addWill(a, 5); S.units.forEach(v => { if (alive(v) && v.side === a.side && v !== a) addWill(v, 1); }); if (d.side === 'e') { let n = (d.boss ? 3 : 0.5) + (a.fx.parts || 0) / 2 + (st.soft && hv(a, 'spare') >= 2 ? 0.5 : 0); if (a.buff.luck) { n += 3; delete a.buff.luck; } /* 적 둘마다 부품 하나, 이름 있는 적은 셋 */ S.parts += n; } }
    }
    // 버릇은 싸우는 방식에서 자란다
    if (hit) { if (o.kind === 'counter') count(S, a, 'counter'); if (o.kind === 'support') count(S, a, 'support', 2); if (w.type === 'melee') count(S, a, 'close'); if (w.type === 'shoot' && dist(a, d) >= 4) count(S, a, 'far'); }
    if (o.kind !== 'support' && !a.moved && a.side === 'p') count(S, a, 'wait'); if (a.side === 'p' && a.moved >= 4) count(S, a, 'run');
    if (d.side === 'p') { if (shield) count(S, d, 'shield', 3); else if (o.resp === 'guard') count(S, d, 'shield', 2); if (!hit && o.resp === 'evade') count(S, d, 'listen', 2); else if (!hit) count(S, d, 'listen'); if (!near(S, d, 2).length) count(S, d, 'alone', 2); if (d.hp > 0 && d.hp < d.mhp / 4) count(S, d, 'last', 2); }
    return st;
  }

  // 가장 좋은 반격 무기
  function counterWeapon(S, d, a) {
    if (d.still) return null;
    const l = usable(d, dist(a, d), false).filter(w => !w.fin && !w.joint);
    return l.sort((x, y) => damage(S, d, a, y) * hitRate(S, d, a, y) - damage(S, d, a, x) * hitRate(S, d, a, x))[0] || null;
  }
  function supporter(S, a, d) {
    for (const v of S.units) {
      if (v === a || !alive(v) || v.side !== a.side || v.sup < 1 || v.foot || v.still || v.calm || dist(v, a) !== 1) continue;
      const w = usable(v, dist(v, d), true).filter(w => !w.fin && !w.joint).sort((x, y) => y.pow - x.pow)[0];
      if (w) return { u: v, w };
    }
    return null;
  }

  // 한 번의 교전. resp: 'counter' | 'guard' | 'evade'
  // 약한 상대에게서는 적게 배우고 강한 상대에게서는 많이 배운다. 한 사람만 앞서 크지 않게 한다
  const learn = (u, v) => Math.max(0.2, Math.min(2, 1 + 0.16 * ((v.lv || 1) - u.lv)));
  function resolve(S, a, d, w, resp, noSup) {
    const out = [], cw = resp === 'counter' ? counterWeapon(S, d, a) : null;
    if (resp === 'guard' && d.side === 'e') d.grd = 1;
    const s = !noSup && !w.joint && supporter(S, a, d); if (s) bond(S, a, s.u, 2); if (w.joint) bond(S, a, w.mate, 1); if (a.side === 'p') near(S, a, 1).forEach(v => bond(S, a, v, 1));
    if (s) { s.u.sup--; out.push(strike(S, s.u, d, s.w, { kind: 'support', resp: resp === 'guard' ? 'guard' : null })); }
    if (alive(d) && !(S.flags.mock && d.hp <= 1)) out.push(strike(S, a, d, w, { kind: 'main', resp: resp === 'counter' ? null : resp }));
    if (alive(d) && cw && !w.joint && alive(a) && !(S.flags.mock && d.hp <= 1)) out.push(strike(S, d, a, cw, { kind: 'counter' }));
    const gain = [];
    for (const u of [a, s && s.u, d]) if (u && u.side === 'p' && !u.foot) {
      let e = 0; out.forEach(t => { if (t.a === u.id) { e += t.hit ? 12 : 4; if (t.kill) e += 34; } }); e = Math.round(e * learn(u, u === d ? a : d));
      if (e) { u.exp += e; if (u.exp >= 100) { u.exp -= 100; u.lv++; for (const k of ['melee', 'shoot', 'def', 'hit', 'eva', 'skill']) u[k]++; u.msp += 2; u.sp += 2; if (u.fx.learn) u.exp += u.fx.learn; gain.push({ id: u.id, lv: u.lv }); } }
    }
    return { steps: out, a: a.id, d: d.id, w: w.id, gain };
  }

  // S를 주면 도울 동료가 있는지도 본다
  function castable(u, id, S) {
    const s = SPIRITS[id]; if (!s || u.sp < s.sp) return false; if (id === 'again') return !u.used.again; const top = v => 150 + (v.fx && v.fx.maxWill || 0);
    if (id === 'mend') return !S || near(S, u, 1).some(v => v.hp < v.mhp); if (id === 'cheer') return !S || near(S, u, 2).some(v => !v.still && v.will < top(v));
    if (id === 'grit') return u.hp < u.mhp; if (id === 'vow') return u.will < top(u); if (id === 'dash') return !u.moved && !u.buff.dash;
    return !u.buff[id];
  }
  function cast(u, id, S) {
    if (!castable(u, id, S)) return false; u.sp -= SPIRITS[id].sp;
    if (id === 'again') { u.used.again = 1; u.more = 1; return true; } if (id === 'mend') { near(S, u, 1).forEach(v => { v.hp = Math.min(v.mhp, v.hp + Math.round(v.mhp * 0.25)); }); return true; } if (id === 'cheer') { near(S, u, 2).forEach(v => addWill(v, 5)); return true; }
    if (id === 'grit') u.hp = Math.min(u.mhp, u.hp + Math.round(u.mhp * 0.3)); else if (id === 'vow') addWill(u, 10); else u.buff[id] = 1;
    return true;
  }

  // 화의 사건이 주는 피해(포탄, 저격, 물살). 철벽은 절반으로 줄이고, 섬광은 노리고 쏜 것을 한 번 피한다.
  // late: 내 턴이 시작될 때 떨어진 것이라 지난 턴에 쓴 철벽이 듣는다. env: 물살이나 바람처럼 피할 수 없는 것
  function soak(u, d, o) {
    o = o || {}; if (!o.env && u.buff && u.buff.wit) { delete u.buff.wit; return 0; }
    return ((o.late ? u.last : u.buff) || {}).guard ? Math.round(d / 2) : d;
  }

  function startPhase(S, side) {
    S.side = side;
    S.units.forEach(u => {
      if (u.side !== side) return;
      u.acted = false; u.moved = 0; u.more = 0; u.cov = 0; u.grd = 0; u.sup = 1 + (S.wits && u.pack ? u.pack : 0) + (u.fx.sup || 0) + (hv(u, 'support') && u.rt === 'w' ? 1 : 0); u.focus = 0; u.last = u.buff; u.buff = {}; for (const k of ['wit', 'luck', 'might']) if (u.last[k]) u.buff[k] = 1; /* "다음에" 듣는 정신은 쓰일 때까지 남는다 */ u.en = Math.min(u.men, u.en + 5 + (u.fx.enRegen || 0)); if (u.fx.regen && S.turn > 1) u.hp = Math.min(u.mhp, u.hp + Math.round(u.mhp * u.fx.regen / 100)); if (u.fx.spRegen && S.turn > 1) u.sp = Math.min(u.msp, u.sp + u.fx.spRegen); if (hv(u, 'alone') && u.rt === 'w' && S.turn > 1) near(S, u, 2).forEach(v => addWill(v, 1));
    });
    S.units.forEach(u => { if (u.side !== side) u.focus = 0; });
  }

  // 적(그리고 자동 대전의 아군)의 행동을 고른다. 상태를 바꾸지 않는다
  function aiPlan(S, u, o) {
    o = o || {}; let T = foes(S, u); if (u.lock && T.some(t => t.id === u.lock)) T = T.filter(t => t.id === u.lock); if (!T.length || u.still) return null;
    const cells = u.ai === 'hold' && !u.angry ? [{ x: u.x, y: u.y, c: 0, p: null }] : reach(S, u); let best = null;
    for (const c of cells) {
      const moved = c.x !== u.x || c.y !== u.y;
      if (o.avoid && o.avoid(c)) continue;
      const pal = S.wits && u.side === 'e' && S.units.some(q => q !== u && alive(q) && q.side === 'e' && dist(q, c) === 1 && (u.cover || q.cover || q.pack && q.sup > 0)); // 엄호할 동료, 함께 칠 동료 곁에 선다
      for (const t of T) {
        const dd = dist(c, t);
        for (const w of u.weapons) {
          if (blocked(u, w, moved) || !inRange(w, dd)) continue;
          const p = hitRate(S, u, t, w) / 100, dm = damage(S, u, t, w); let v = Math.min(dm, t.hp) * p;
          if (dm >= t.hp) v += 1500 * p;
          if (S.diff === 'story') v = 3000 - dist(u, t) * 60 - t.focus * 400 + p;
          if (S.diff === 'normal' && u.side === 'e') v -= t.focus * [260, 140, -60][S.wits || 0]; // 보통은 나눠 치다가, 뒤로 갈수록 한 사람을 함께 노린다
          if (S.wits && u.side === 'e') { v += (1 - t.hp / t.mhp) * ((S.diff === 'normal' && S.wits > 1 ? 500 : 0) + (u.hunt ? 500 : 0)); if (pal) v += 150; }
          if (S.diff === 'hard') v += (1 - t.hp / t.mhp) * 900;
          if (t.still) v *= u.ai === 'raid' ? 1.6 : 0.5;
          if (w.fin) v -= 200; if (w.joint) v -= 400; if (t.fx && t.fx.quiet && !t.moved && T.length > 1) v -= 900; if (t.mover) v *= u.ai === 'raid' ? 1.5 : 0.7;
          v += terr(S, c.x, c.y).def * 400 + terr(S, c.x, c.y).avoid * 8 - c.c * 6 + dd * 12;
          if (!best || v > best.v) best = { v, cell: c, target: t.id, w: w.id };
        }
      }
    }
    if (best) return { path: pathTo(best.cell), target: best.target, w: best.w };
    if (u.ai === 'hold' && !u.angry) return null;
    const g = (u.ai === 'raid' && T.some(t => t.still || t.mover) ? T.filter(t => t.still || t.mover) : T).slice().sort((a, b) => dist(a, u) - dist(b, u))[0];
    const far = reach(S, u, 60), end = far.filter(n => dist(n, g) <= 1).sort((a, b) => a.c - b.c)[0] || far.sort((a, b) => dist(a, g) - dist(b, g) || a.c - b.c)[0];
    const around = new Set(cells.map(c => c.y * S.w + c.x)); let n = end;
    while (n && !(around.has(n.y * S.w + n.x))) n = n.p;
    const c = n && cells.find(c => c.x === n.x && c.y === n.y);
    return c ? { path: pathTo(c) } : null;
  }

  const api = { pack, unpack, merge, near, hv, bond, count, TERR, SIZE, SPIRITS, clamp, dist, alive, rng, mkUnit, mkState, at, terr, foes, reach, pathTo, blocked, inRange, usable, hitRate, trueRate, damage, critRate, strike, counterWeapon, supporter, witsAt, coverer, foeResp, foeCast, foeThink, resolve, castable, cast, soak, startPhase, aiPlan, addWill };
  if (typeof module !== 'undefined') module.exports = api; else root.Core = api;
})(typeof window !== 'undefined' ? window : globalThis);
