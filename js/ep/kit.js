// 전투 묶음: 화마다 지도와 규칙 조각을 골라 끼우면 battle.js가 쓰는 모양으로 만들어 준다.
// 규칙 조각은 { init, turn, before, enemy, menu, act, moved, fought, check, hud, marks } 가운데 필요한 것만 가진다
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', C = node ? require('../core.js') : root.Core, D = node ? require('./data.js') : root.Data, T = node ? require('./script.js') : root.Script;
  const Battles = node ? (globalThis.Battles = globalThis.Battles || {}) : (root.Battles = root.Battles || {}), Stories = node ? (globalThis.Stories = globalThis.Stories || {}) : (root.Stories = root.Stories || {});
  const get = (S, id) => S.units.find(u => u.id === id), foes = S => S.units.filter(u => u.side === 'e' && C.alive(u) && !u.calm), ours = S => S.units.filter(u => u.side === 'p' && C.alive(u));
  const inside = (S, x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h;
  // 정해진 칸에 무엇을 놓기 전에, 그 칸에 서 있던 기체를 옆의 빈 칸으로 비켜 세운다
  function bump(S, x, y) { const u = C.at(S, x, y); if (!u || u.still) return []; const c = free(S, x, y), from = { x, y }; if (c.x === x && c.y === y) return []; u.x = c.x; u.y = c.y; return [{ t: 'shift', id: u.id, from, dmg: 0 }]; }
  function free(S, x, y, far) { for (let r = 0; r < (far || 7); r++) { const c = []; for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.abs(dx) + Math.abs(dy) === r) c.push({ x: x + dx, y: y + dy }); const p = c.find(p => inside(S, p.x, p.y) && C.terr(S, p.x, p.y).cost < 9 && !C.at(S, p.x, p.y)); if (p) return p; } return { x, y }; }
  // 지도 글자 → 땅. 지도에 없는 표시(숫자와 큰 글자)는 자리 이름으로 쓰고 밑의 땅은 base로 채운다
  function parse(map, base, mark) { const spots = {}; const rows = map.map((r, y) => [...r].map((c, x) => { if (mark.includes(c)) { (spots[c] = spots[c] || []).push([x, y]); return base; } return c; }).join('')); return { rows, spots }; }

  const TIPS = [
    ['wolverine2', '에코: 저 큰 로봇은 아이언 울버린이야. 옆에 있는 적이 쓰러질 것 같으면 대신 맞아 줘.\n에코: 대신 맞는 건 한 턴에 한 번뿐이야. 아이언 울버린부터 치거나, 혼자 떨어져 있는 적을 노려!'],
    ['sandpiper2', '에코: 방패를 든 로봇은 헤비 샌드파이퍼야. 옆에 있는 적을 한 턴에 한 번 대신 막아 줘.\n에코: 자기 HP가 절반 아래로 떨어지면 방어도 해. 그것도 한 턴에 한 번이야. 여럿이 이어서 치자!'],
    ['jackal2', '에코: 검은 자칼이 있어. 블랙 자칼은 옆에 있는 적이 공격할 때 같이 쏴. 한 턴에 두 번이나 해.\n에코: 적하고 붙어 있는 블랙 자칼부터 쓰러뜨리자!'],
    ['cormorant2', '에코: 킹 코모런트가 왔어. 빠르고, HP가 적은 사람부터 노려.\n에코: 다친 사람은 뒤로 빠져!'],
  ];
  const TOLD = {
    aim: '에코: 적 지휘관이 다음 차례에 필중을 쓸 거야! 그러면 공격이 반드시 맞아!\n에코: 그 전에 쓰러뜨리자! 못 쓰러뜨리면 멀리 떨어지거나 방어해!',
    guard: '에코: 적 지휘관이 다음 차례에 철벽을 쓸 거야! 그러면 우리 공격의 피해가 절반이 돼!\n에코: 지금 공격하자! 철벽을 쓴 다음에는 다른 적부터 치는 게 좋아!',
    might: '에코: 적 지휘관이 다음 차례에 열혈을 쓸 거야! 공격 한 번이 1.5배로 아파!\n에코: HP가 적은 사람은 지휘관한테서 떨어져!',
  };
  function add(key, o) {
    const b = o.battle, base = b.base || '.', { rows, spots } = parse(b.map, base, b.marks || '123456789'), rules = b.rules || [], no = D.order(key);
    const each = (S, f, ...a) => rules.flatMap(r => (r[f] ? r[f](S, ...a) || [] : []));
    const flagsOf = S => ({ ...S.save.flags, ...S.flags, diff: S.diff });
    const talk = (S, t) => { if (typeof t === 'function') t = t(S, api) || ''; return Array.isArray(t) ? t : t ? T.talk(t, flagsOf(S)) : []; };
    const mk = (S, id, pilot, mech, side, x, y, q = {}) => { if (q.hpK && typeof q.hpK === 'object') q = { ...q, hpK: q.hpK[S.diff] }; const u = D.build(C, S.save, pilot, mech, { id, side, x, y, ...(side === 'p' ? { ...D.gear(S.save, pilot, key), ...(D.crewAt(key, S.save).includes(pilot) ? {} : { up: D.foeUp(key, S.diff) }) } : { lv: Math.max(1, D.expect(key) + (S.diff === 'hard' ? 1 : 0) + (b.lv || 0)), era: side === 'e' ? D.era(key) * (b.era || 1) : D.era(key), up: D.foeUp(key, S.diff, side) }), ...q }); for (const f in q) if (!(f in u)) u[f] = q[f]; return u; }; // 화마다 붙이는 칸(귀, 나라, 할 일)도 잃지 않는다
    const spawn = (S, id, pilot, mech, side, x, y, q) => { const c = free(S, x, y), u = mk(S, id, pilot, mech, side, c.x, c.y, q); if (S.look0) u.dir = u.side === 'e' ? -1 : 1; S.units.push(u); if (S.ready) lead(S, [u]); return u; };
    // 다음 지도로 넘어간다: 땅을 갈고, 적을 지우고, 살아 있는 우리 편을 새 출발 칸에 세운다
    const stage = (S, i, ev) => { const g = b.stages[i], q = parse(g.map, g.base || base, b.marks || '123456789'); S.stage = i + 1; S.ground = g.ground; S.terr = q.rows.map(r => r.split('')); S.spots = q.spots; S.units = S.units.filter(u => u.side !== 'e' && C.alive(u)); const st = q.spots['1'] || [[1, 1]]; S.units.forEach(u => { u.x = -9; }); S.units.sort((a, c) => (c.id === 'reed') - (a.id === 'reed')).forEach((u, n) => { const [x, y] = st[n] || st[st.length - 1], c = free(S, x, y); u.x = c.x; u.y = c.y; }); for (const f of [...(g.foes || []), ...(S.diff !== 'story' ? g.norm || [] : [])]) foe(S, f); if (S.diff === 'hard') for (const f of g.hard || []) foe(S, f); return [{ t: 'stage', text: g.text, sub: g.sub }, ...(ev || [])]; };
    // 30화 뒤에는 정규군의 기체가 차츰 후기형으로 바뀐다. b.late로 화마다 비율을 정할 수 있고 0이면 그대로다
    const renew = (S, mech, pilot, q) => { const to = D.LATE[mech], r = b.late != null ? b.late : D.lateRate(no); if (!to || !r || (b.old || []).includes(pilot) || q && (q.old || q.side && q.side !== 'e')) return mech; S.lateN = (S.lateN == null ? 0.999 - r : S.lateN) + r; if (S.lateN < 0.999) return mech; S.lateN -= 1; return to; };
    // 지휘관은 정신 커맨드를 쓴다. 한 전투에 쓰는 횟수는 정해져 있고(S.orders) 이름 있는 대장이 먼저 가져간다
    const lead = (S, l) => { for (const u of l) if (S.orders > 0 && u.side === 'e' && u.pilot !== 'auto' && !u.still && !u.foot && u.weapons.length && !u.casts && (u.boss || u.pilot === 'commander' || u.pilot === 'stern')) { u.casts = u.boss || S.wits < 2 ? S.orders : 1; S.orders -= u.casts; } };
    // 이름 있는 대장도 지휘관도 없는 부대에서는 두 번째 턴에 가장 튼튼한 정규군 한 대가 지휘를 맡는다. 무인기와 말을 걸 상대는 빼놓는다
    const chief = S => { if (S.turn !== 2 || S.orders < 1 || S.units.some(u => u.side === 'e' && (u.casts > 0 || u.cast))) return; const u = S.units.filter(u => u.side === 'e' && C.alive(u) && /^(nighter|haven|vet|guardman|gunner|ranger|scout|elder)$/.test(u.pilot) && !u.still && !u.foot && !u.calm && !u.quiet && !u.unseen && !u.gentle && u.ai !== 'hold' && u.weapons.length).sort((p, q) => q.mhp - p.mhp)[0]; if (u) { u.casts = 1; u.chief = 1; S.orders--; } };
    const foe = (S, f) => { const [mech0, pilot, at, q] = f, mech = renew(S, mech0, pilot, q), [x, y] = typeof at === 'string' ? S.spot(at) : at; return spawn(S, (q && q.id) || 'e' + (S.uid = (S.uid || 0) + 1), pilot, mech, (q && q.side) || 'e', x, y, { ai: 'seek', ...q }); };

    function create(save, seed, pick) {
      const S = C.mkState({ ep: key, map: rows, diff: save.diff, seed, units: [] }); S.save = save; S.flags = {}; S.rules = rules; S.used = {}; S.wits = b.easy ? 0 : C.witsAt(no, S.diff); S.orders = S.wits;
      S.cnt = {}; S.spots = spots; S.spot = c => { const cnt = S.cnt, l = S.spots[c[0]] || [[1, 1]], i = c.length > 1 ? +c.slice(1) : (cnt[c] = (cnt[c] == null ? -1 : cnt[c]) + 1); return l[i % l.length]; };
      const crew = D.party(save, key, pick), st = spots[b.start || '1'] || []; crew.forEach((p, i) => { const [x, y] = st[i] || st[st.length - 1] || [1, 1], c = free(S, x, y); S.units.push(mk(S, p, p, D.mechOf(p, key), 'p', c.x, c.y)); });
      if (b.setup) b.setup(S, api); each(S, 'init', api);
      for (const f of [...(b.foes || []), ...(S.diff !== 'story' ? b.norm || [] : [])]) foe(S, f); if (S.diff === 'hard') for (const f of b.hard || []) foe(S, f); if (S.diff === 'story' && b.foes) { const cut = S.units.filter(u => u.side === 'e' && !u.boss && !u.key); if (cut.length > 4) for (const u of cut.slice(-Math.floor(cut.length / 5))) S.units.splice(S.units.indexOf(u), 1); }
      lead(S, S.units.slice().sort((p, q) => (q.boss ? 1 : 0) - (p.boss ? 1 : 0))); S.ready = 1; S.wave = 0; return S;
    }
    // 새 기체를 처음 만나면 에코가 어떻게 싸우는지 알려 준다. 한 번 말한 것은 다시 말하지 않는다
    const tell = (S, k, t) => { const e = get(S, 'echo'), F = S.save.flags; if (F['tip_' + k] || !e || !C.alive(e) || e.side !== 'p') return []; F['tip_' + k] = 1; return T.talk(t, flagsOf(S)); };
    const tips = S => { if (!S.wits) return []; for (const [m, t] of TIPS) { const u = !S.save.flags['tip_' + m] && S.units.find(u => u.mech === m && u.side === 'e' && C.alive(u) && !u.calm && !u.unseen); if (!u) continue; const l = tell(S, m, t); if (l.length) return [{ t: 'look', id: u.id }, ...l]; } return []; };
    function turn(S) { S.fresh = []; const n0 = S.units.length, ev = [...each(S, 'turn', api)]; if (b.on && b.on[S.turn]) ev.push(...talk(S, b.on[S.turn])); if (b.turn) ev.push(...(b.turn(S, api) || [])); if (S.turn > 1 && S.units.length > n0) { const u = S.units[S.units.length - 1]; if (u.side === 'e') ev.unshift({ t: 'look', id: u.id }); } chief(S); ev.push(...tips(S)); return ev; }
    const check = S => { if (b.check) { const r = b.check(S, api); if (r) return r; } let win = false, wait = false; for (const r of rules) { const v = r.check && r.check(S, api); if (!v) continue; if (v.lose) return v; if (v.win) win = true; if (v.wait) wait = true; } if (!wait && win) return { win: true }; const L = get(S, 'reed'); return L && !L.gone && L.hp <= 0 && !b.mortal ? { lose: '리드가 쓰러졌다' } : null; };
    function result(S) { const q = b.result ? b.result(S, api) || {} : {}, f = { ...(q.flags || {}) }; for (const r of rules) if (r.result) Object.assign(f, r.result(S, api)); const base = 2; return { parts: base + Math.ceil(S.parts) + (q.parts || 0), note: q.note || (typeof b.win === 'string' ? b.win : ''), flags: f, item: q.item || b.item, dead: q.dead || [] }; }
    const api = {
      stage, stages: b.stages, id: key, key, look: b.look, tree: b.tree, ground: b.ground, music: b.music || 'fight', wind: b.wind, C, D, free, spawn, foe, mk, talk, get, foes, ours, MAP: rows, spots, rules, tall: b.tall, dmg: b.dmg, soft: b.soft, preload: b.preload || [], foesList: b.foes || [], gift: b.gift || b.item, gift2: b.gift2,
      create, turn, check, result, intro: S => [...each(S, 'intro', api), ...talk(S, b.intro)], outro: S => talk(S, b.outro),
      told: (S, u, id) => tell(S, 'sp_' + id, TOLD[id]),
      beforeEnemy: S => [...each(S, 'before', api), ...(b.before ? b.before(S, api) || [] : [])],
      enemyUnit: (S, u) => { if (u.stun > 0) { u.stun--; return [{ t: 'pop', id: u.id, text: u.stunWord || '멈칫', c: '#CFE3FF' }]; } for (const r of rules) { const v = r.enemy && r.enemy(S, u, api); if (v) return v; } return b.enemy ? b.enemy(S, u, api) : null; },
      menu: (S, u) => [...each(S, 'menu', u, api), ...(b.menu ? b.menu(S, u, api) || [] : [])],
      act: (S, u, id) => { u.acted = true; for (const r of rules) { const v = r.act && r.act(S, u, id, api); if (v) return v; } return b.act ? b.act(S, u, id, api) || [] : []; },
      moved: (S, u, p) => [...each(S, 'moved', u, p, api), ...(b.moved ? b.moved(S, u, p, api) || [] : [])],
      fought: (S, res) => { const ev = [...each(S, 'fought', res, api)]; if (b.fought) ev.push(...(b.fought(S, res, api) || [])); for (const s of res.steps) if (s.kill) { const d = get(S, s.d); if (d.side === 'p' && !S.used['down' + d.id]) { S.used['down' + d.id] = 1; ev.push(...T.talk(D.DOWN[d.pilot] || '', flagsOf(S))); } } return ev; },
      goal: S => { const g = typeof b.goal === 'function' ? b.goal(S, api) : b.goal; const [main, sub] = Array.isArray(g) ? g : [g, b.sub || '']; return { main, sub: sub || '', hud: [...each(S, 'hud', api), ...(b.hud ? b.hud(S, api) : [])] }; },
      marks: S => [...each(S, 'marks', api), ...(b.marksOf ? b.marksOf(S, api) : [])],
      props: S => typeof b.props === 'function' ? b.props(S, api) : b.props || [],
    };
    Battles[key] = api; Stories[key] = { no: D.label(key), title: o.title, en: o.en, when: o.when, where: o.where, thumb: o.thumb, mood: o.mood, before: f => T.story(o.before, f), after: f => T.story(o.after, f), src: o }; return api;
  }

  /* ───────── 규칙 조각 ───────── */
  const once = (S, k) => { if (S.used[k]) return false; S.used[k] = 1; return true; };
  const line = (cells, kind) => cells.map(c => ({ kind, x: c[0], y: c[1] }));
  // 다음 칸 쪽으로 한 걸음. 앞이 트였으면 똑바로 가고, 벽이면 돌아가는 가장 짧은 길로 간다
  function toward(S, x, y, tx, ty) {
    const W = S.w, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], far = new Map([[ty * W + tx, 0]]), q = [[tx, ty]];
    for (let i = 0; i < q.length; i++) for (const [dx, dy] of D4) { const a = q[i][0] + dx, b = q[i][1] + dy, k = b * W + a; if (a < 0 || b < 0 || a >= W || b >= S.h || far.has(k) || C.terr(S, a, b).cost >= 9) continue; far.set(k, far.get(q[i][1] * W + q[i][0]) + 1); q.push([a, b]); }
    const now = far.get(y * W + x); if (now == null) { const sx = Math.sign(tx - x), sy = sx ? 0 : Math.sign(ty - y); return C.terr(S, x + sx, y + sy).cost >= 9 ? [0, 0] : [sx, sy]; }
    const sx = Math.sign(tx - x), sy = Math.sign(ty - y); return [[sx, 0], [0, sy], ...D4].find(([dx, dy]) => (dx || dy) && far.get((y + dy) * W + x + dx) === now - 1) || [0, 0];
  }
  const R = {
    // 적을 모두 물리친다. after: 이 턴이 지나야 끝난다
    rout: (o = {}) => ({ hud: S => [{ k: '남은 적', v: foes(S).filter(u => !u.extra).length + (S.turn < (o.after || 0) ? '+' : '') }], check: S => S.turn >= (o.after || 1) && !foes(S).filter(u => !u.extra).length ? { win: 1 } : null }),
    // n턴을 버틴다
    survive: (n, o = {}) => ({ hud: S => [{ k: o.k || '버틸 턴', v: Math.max(0, n - S.turn + 1) }], check: S => S.turn > n ? { win: 1 } : o.rout && S.turn > o.rout && !foes(S).length ? { win: 1 } : null }),
    limit: (n, why, o = {}) => { const N = S => (typeof n === 'object' ? n[S.diff] : n); return { hud: S => [{ k: o.k || '남은 턴', v: Math.max(0, N(S) - S.turn + 1) }], check: S => S.turn > N(S) ? { lose: why } : null }; },
    // 지켜야 하는 것
    keep: (id, why, o = {}) => ({ hud: S => { const u = get(S, id); return o.hud && u ? [{ k: o.hud, v: Math.round(u.hp / u.mhp * 100) + '%' }] : []; }, check: S => { const u = get(S, id); return u && u.hp <= 0 ? { lose: why } : null; } }),
    // 정한 칸으로 빠져나간다
    exit: (cells, o = {}) => ({
      marks: S => S.turn >= (o.from || 0) && !(o.when && !o.when(S)) ? line(cells, 'exit') : [], hud: S => [{ k: o.k || '빠져나간 기체', v: `${S.flags.out || 0}${o.need && need(S, o) < 90 ? '/' + need(S, o) : ''}` }],
      menu: (S, u) => cells.some(c => c[0] === u.x && c[1] === u.y) && !(o.when && !o.when(S)) && !(o.only && !o.only.includes(u.id)) ? [{ id: 'exit', label: o.label || '빠져나간다', desc: o.desc || '이 기체는 전장을 떠난다', ico: 'line' }] : [],
      act: (S, u, id) => { if (id !== 'exit') return null; u.gone = 1; S.flags.out = (S.flags.out || 0) + 1; return [{ t: 'leave', id: u.id }, ...(o.say ? T.talk(o.say(S, u) || '', S.save.flags) : [])]; },
      check: S => (S.flags.out || 0) >= need(S, o) || (o.must || []).length && o.must.every(m => { const u = get(S, m); return u && u.gone; }) && !o.need ? { win: 1 } : null }),
    // 스스로 길을 따라 움직이는 사람과 수레 (밀려나 벽 앞에 서도 toward가 돌아가는 길을 찾는다). list: [id, 기체, 이름, 길, 옵션]
    convoy: (list, o = {}) => ({
      init: (S, k) => { S.convoy = []; for (const [id, mech, name, path, q = {}] of list) { const u = k.mk(S, id, 'none', mech, 'n', path[0][0], path[0][1], q); u.name = name; u.path = path; u.leg = 0; u.wait = q.wait || 0; u.kind = q.kind; if (u.wait) u.unseen = u.hid = 1; else { bump(S, u.x, u.y); S.units.push(u); } S.convoy.push(u); } },
      before: S => { const ev = []; for (const u of S.convoy) { if (u.gone || u.hp <= 0 || u.stop) continue; if (u.wait) { if (S.turn >= u.wait) { const c = free(S, u.x, u.y, 2); if (C.at(S, u.x, u.y)) { if (C.at(S, c.x, c.y)) continue; u.x = c.x; u.y = c.y; } u.wait = 0; u.unseen = u.hid = 0; S.units.push(u); } else continue; }
        let mv = u.mv, p = [{ x: u.x, y: u.y }], leg = u.leg; while (mv > 0 && leg < u.path.length - 1) { const [tx, ty] = u.path[leg + 1]; let x = p[p.length - 1].x, y = p[p.length - 1].y; if (x === tx && y === ty) { leg++; continue; } const [sx, sy] = toward(S, x, y, tx, ty); if (!sx && !sy) break; const c = C.at(S, x + sx, y + sy); if (c && c !== u && c.side === 'e') break; p.push({ x: x + sx, y: y + sy }); mv--; if (x + sx === tx && y + sy === ty) leg++; }
        while (p.length > 1 && C.at(S, p[p.length - 1].x, p[p.length - 1].y) && C.at(S, p[p.length - 1].x, p[p.length - 1].y) !== u) p.pop(); if (p.length > 1) { const e = p[p.length - 1]; u.x = e.x; u.y = e.y; ev.push({ t: 'move', id: u.id, path: p }); let k = u.leg; while (k < u.path.length - 1 && !(u.path[k][0] === e.x && u.path[k][1] === e.y && k >= u.leg + 1)) { k++; if (u.path[k][0] === e.x && u.path[k][1] === e.y) break; } if (u.path[Math.min(k, u.path.length - 1)][0] === e.x && u.path[Math.min(k, u.path.length - 1)][1] === e.y) u.leg = Math.min(k, u.path.length - 1); else u.leg = leg0(u, e); }
        const z = u.path[u.path.length - 1], held = C.at(S, z[0], z[1]); if ((u.x === z[0] && u.y === z[1]) || (held && held.side === 'p' && C.dist(u, { x: z[0], y: z[1] }) === 1)) { // 우리 기체가 나가는 칸에 서 있어도 바로 앞까지 오면 나간 것으로 친다
          u.gone = 1; S.flags.home = (S.flags.home || 0) + 1; (S.flags.homeIds = S.flags.homeIds || []).push(u.id); ev.push({ t: 'leave', id: u.id }); if (o.arrive) ev.push(...T.talk(o.arrive(S, u) || '', S.save.flags)); } } return ev; },
      fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const u = S.convoy.find(v => v.id === s.d); if (u) { S.flags.lost = (S.flags.lost || 0) + 1; (S.flags.lostIds = S.flags.lostIds || []).push(u.id); if (o.lost) ev.push(...T.talk(o.lost(S, u) || '', S.save.flags)); } } return ev; },
      hud: S => [{ k: o.k || '도착', v: `${S.flags.home || 0}/${list.length}` }],
      check: S => { const lost = S.flags.lost || 0; if (lost > list.length - o.need) return { lose: o.why || '너무 많이 잃었다' }; return S.convoy.every(u => u.gone || u.hp <= 0) ? { win: 1 } : null; },
      marks: S => (S.convoy || []).filter(u => !u.gone && u.hp > 0 && !u.hid).slice(0, 12).map(u => ({ kind: 'path', path: [[u.x, u.y], ...u.path.slice(u.leg + 1)] })) }),
    // 정한 턴에 새 적이 온다. { 턴: { foes:[…], norm:[보통부터 더 오는 적], hard:[어려움에서만], say:'…' } }
    waves: W => ({ uses: Object.values(W).flatMap(w => [...(w.foes || []), ...(w.norm || []), ...(w.hard || [])].map(f => f[0]).concat((w.join || []).map(j => (j[2] && j[2].mech) || '@' + j[0]))), turn: (S, k) => { const w = W[S.turn]; if (!w) return []; for (const f of [...(w.foes || []), ...(S.diff !== 'story' ? w.norm || [] : [])]) k.foe(S, f); if (S.diff === 'hard') for (const f of w.hard || []) k.foe(S, f); for (const [p, at, q] of w.join || []) { const [x, y] = typeof at === 'string' ? S.spot(at) : at; const u = k.spawn(S, p, p, (q && q.mech) || D.mechOf(p, k.key), 'p', x, y, { ...(D.gear(S.save, p, k.key)), ...q }); S.fresh.push(u); } return [...(w.join || []).map(j => ({ t: 'join', id: j[0] })), ...T.talk((typeof w.say === 'function' ? w.say(S, k) : w.say) || '', { ...S.save.flags, ...S.flags })]; }, check: S => Object.keys(W).some(t => +t > S.turn && !W[t].opt) ? { wait: 1 } : null }),
    // 쓰러뜨리지 않는다: 적은 부서지는 대신 물러난다
    soft: o => ({ init: S => { S.flags.soft = 1; }, intro: () => (o ? T.talk(o) : []) }),
    // 우두머리가 정한 만큼 다치면 끝난다
    boss: (id, o = {}) => ({ hud: S => { const u = get(S, id); return u && o.hud !== false ? [{ k: u.name || u.mname, v: Math.round(u.hp / u.mhp * 100) + '%' }] : []; }, fought: (S, res) => { const u = get(S, id); if (!u) return []; const ev = []; if (u.hp > 0 && u.hp <= u.mhp / 2 && once(S, id + 'half')) { C.addWill(u, 10); if (o.half) ev.push(...T.talk(o.half, { ...S.save.flags, ...S.flags })); } if ((u.hp <= 0 || u.hp <= u.mhp * (o.at || 0)) && once(S, id + 'end')) { S.flags.boss = 1; if (o.leave) { u.gone = 1; ev.push({ t: 'leave', id }); } if (o.end) ev.push(...T.talk(o.end, { ...S.save.flags, ...S.flags })); if (o.scatter) for (const v of foes(S)) { v.gone = 1; ev.push({ t: 'leave', id: v.id }); } } return ev; }, check: S => S.flags.boss && !o.only ? { win: 1 } : null }),
    // 안개와 어둠: 가까이 가야 보인다
    fog: (r, o = {}) => ({ init: S => { S.fog = { r, night: o.night }; }, turn: S => { sight(S); return []; }, before: S => { sight(S); return []; }, moved: (S, u) => { const n = sight(S); return n.length ? [{ t: 'found2', ids: n.map(v => v.id) }, ...(once(S, 'fog1') && o.first ? T.talk(o.first, S.save.flags) : [])] : []; }, enemy: (S, u) => { if (!u.unseen) return null; return null; } }),
    // 물이 차오른다. plan: { 턴: [[x,y,x2,y2,'W'|'w'], …] }
    flood: (plan, o = {}) => ({ turn: S => { const ev = [], p = plan[S.turn]; if (p) { const cells = []; for (const [x, y, x2, y2, t] of p) for (let j = y; j <= y2; j++) for (let i = x; i <= x2; i++) if (inside(S, i, j) && S.terr[j][i] !== '#') { S.terr[j][i] = t || 'W'; cells.push({ x: i, y: j }); } ev.push({ t: 'terr', cells, sound: o.sound || 'water' }); for (const u of S.units) if (C.alive(u) && !u.still && C.terr(S, u.x, u.y).cost >= 9) { const c = free(S, u.x, u.y, 14); const from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; const d = C.soak(u, Math.round(u.mhp * (o.dmg == null ? 0.2 : o.dmg)), { late: 1, env: 1 }); if (d && u.side !== 'e' && u.mhp > 200) u.hp = Math.max(1, u.hp - d); ev.push({ t: 'shift', id: u.id, from, dmg: d }); } if (o.say && o.say[S.turn]) ev.push(...T.talk(o.say[S.turn], S.save.flags)); } return ev; }, marks: S => { const p = plan[S.turn + 1]; return p ? p.flatMap(([x, y, x2, y2]) => { const l = []; for (let j = y; j <= y2; j++) for (let i = x; i <= x2; i++) if (inside(S, i, j) && S.terr[j][i] !== '#') l.push({ kind: 'warn', x: i, y: j }); return l; }) : []; } }),
    // 자리 차지하기: 우리 기체가 그 칸 위에 서서 한 턴을 보낸다
    hold: (cells, o = {}) => ({ init: S => { if (o.need && typeof o.need === 'object') o = { ...o, needs: o.need }; if (o.needs) o.need = o.needs[S.diff]; S.flags.held = []; S.hold = cells.map(c => ({ x: c[0], y: c[1], n: 0, name: c[2] || '' })); },
      menu: (S, u) => { const h = S.hold.find(h => !h.done && C.dist(u, h) <= (o.near == null ? 0 : o.near)); return h && !(o.only && !o.only.includes(u.id)) && !(o.can && !o.can(S, h, u)) ? [{ id: 'hold', label: typeof o.label === 'function' ? o.label(S, h) : o.label || '자리를 잡는다', desc: o.desc || (o.need > 1 ? `${h.n + 1} / ${o.need}` : ''), ico: o.ico || 'flare' }] : []; },
      act: (S, u, id) => { if (id !== 'hold') return null; const h = S.hold.find(h => !h.done && C.dist(u, h) <= (o.near == null ? 0 : o.near)); h.n++; if (h.n >= (o.need || 1)) { h.done = 1; S.flags.held.push(h.name || S.flags.held.length + 1); S.flags.heldN = S.flags.held.length; return [{ t: 'done', x: h.x, y: h.y }, ...T.talk((o.say && o.say(S, h, u)) || '', { ...S.save.flags, ...S.flags })]; } return [{ t: 'note', text: `${o.verb || '진행'} ${h.n} / ${o.need}` }]; },
      hud: S => [{ k: o.k || '자리', v: `${S.flags.held.length}/${o.total || cells.length}` }], marks: S => S.hold.filter(h => !h.off).map(h => ({ kind: 'spot', x: h.x, y: h.y, done: h.done, n: h.name, near: o.near })), check: S => S.flags.held.length >= (o.total || cells.length) && !o.only2 ? { win: 1 } : null }),
    // 그 자리의 물건을 한 번 쓴다. cells: [[x, y, 이름], …]  use(S, h, u)가 사건을 돌려준다
    tool: (cells, o) => ({ init: S => { (S.tools = S.tools || []).push(...cells.map(c => ({ x: c[0], y: c[1], n: c[2] || '', k: o.id }))); },
      menu: (S, u) => { const h = S.tools.find(h => h.k === o.id && !h.done && C.dist(u, h) <= (o.near || 0)); return h && !(o.can && !o.can(S, h, u)) ? [{ id: 'tool:' + o.id, label: o.label, desc: o.desc || '', ico: o.ico || 'flare' }] : []; },
      act: (S, u, id) => { if (id !== 'tool:' + o.id) return null; const h = S.tools.find(h => h.k === o.id && !h.done && C.dist(u, h) <= (o.near || 0)); if (!o.keep) h.done = 1; S.flags['use_' + o.id] = (S.flags['use_' + o.id] || 0) + 1; return [...(o.keep ? [] : [{ t: 'done', x: h.x, y: h.y }]), ...(o.use(S, h, u) || [])]; },
      marks: S => S.tools.filter(h => h.k === o.id && !h.done).map(h => ({ kind: 'spot', x: h.x, y: h.y, n: h.n, near: o.near, soft: 1 })) }),
    // 옆에 가서 말을 건다. { id: { label, who, say, then } }
    parley: (M, o = {}) => ({ menu: (S, u) => Object.keys(M).filter(id => { const t = get(S, id), m = M[id]; return t && C.alive(t) && !t.talked && !t.unseen && C.dist(u, t) <= (m.r || 1) && (!m.who || m.who.includes(u.id)) && (!m.when || m.when(S)); }).map(id => ({ id: 'say:' + id, label: M[id].label || '말을 건다', desc: M[id].desc || get(S, id).name || '', ico: 'candle' })), act: (S, u, id, k) => { if (!id.startsWith('say:')) return null; const t = get(S, id.slice(4)), m = M[id.slice(4)]; t.talked = 1; S.flags.talked = (S.flags.talked || 0) + 1; const ev = T.talk(typeof m.say === 'function' ? m.say(S, u) : m.say || '', { ...S.save.flags, ...S.flags, by: u.id }); if (m.then === 'leave') { t.gone = 1; ev.push({ t: 'leave', id: t.id }); } else if (m.then === 'calm') { t.calm = 1; t.side = 'n'; t.mv = 0; } else if (m.then === 'join') { t.side = 'p'; t.acted = false; t.calm = 0; ev.push({ t: 'join', id: t.id }); } else if (typeof m.then === 'function') ev.push(...(m.then(S, u, t, k) || [])); return ev; }, hud: S => o.k ? [{ k: o.k, v: `${S.flags.talked || 0}/${o.need || Object.keys(M).length}` }] : [], check: S => o.need && (S.flags.talked || 0) >= o.need ? { win: 1 } : null }),
    // 한 턴 먼저 보이는 포격. pick(S)가 다음에 떨어질 칸을 고른다
    shells: (pick, o = {}) => ({ shell: 1, turn: (S, k) => { const ev = []; if (S.shell && S.shell.length) { const hits = []; for (const u of S.units) if (C.alive(u) && !u.still && S.shell.some(c => c[0] === u.x && c[1] === u.y)) { const d = Math.min(u.hp - (u.side === 'p' && !o.kill ? 1 : 0), C.soak(u, Math.round(u.mhp * (o.dmg || 0.35)), { late: 1 })); if (d > 0) { u.hp -= d; hits.push({ id: u.id, dmg: d }); } } const cells = S.shell.map(c => ({ x: c[0], y: c[1] })); if (o.crater !== false) for (const c of cells) if (inside(S, c.x, c.y) && C.terr(S, c.x, c.y).cost < 9 && !'=W'.includes(S.terr[c.y][c.x])) S.terr[c.y][c.x] = 'o'; ev.push({ t: 'barrage', cells, hits, quick: 1 }); } S.shell = S.turn >= (o.from || 1) && S.turn <= (o.to || 99) ? pick(S, k).filter(c => inside(S, c[0], c[1])) : []; return ev; }, marks: S => line(S.shell || [], 'shell') }),
    // 시계. 턴마다 분이 간다
    clock: (h, m, step) => ({ hud: S => { const t = h * 60 + m + (S.turn - 1) * step; return [{ k: '시각', v: String(Math.floor(t / 60) % 24).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0') }]; } }),
    // 적이 정한 칸에 닿으면 진다(또는 셈이 준다)
    deny: (cells, o = {}) => ({ marks: S => line(cells, 'deny'), before: S => { const ev = []; for (const u of foes(S)) if (cells.some(c => c[0] === u.x && c[1] === u.y)) { u.gone = 1; S.flags.passed = (S.flags.passed || 0) + 1; ev.push({ t: 'leave', id: u.id }, ...T.talk((o.say && o.say(S, u)) || '', { ...S.save.flags, ...S.flags })); } return ev; }, enemy: null, hud: S => [{ k: o.k || '지나간 적', v: `${S.flags.passed || 0}/${o.max}` }], check: S => (S.flags.passed || 0) >= o.max ? { lose: o.why } : null }),
    // 다치게 하면 안 되는 상대
    spare: (test, o = {}) => ({ fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = get(S, s.d), a = get(S, s.a); if (a.side === 'p' && s.hit && test(S, d)) { S.flags.hurt = (S.flags.hurt || 0) + 1; if (o.say) ev.push(...T.talk(o.say(S, d) || '', S.save.flags)); } } return ev; }, hud: S => [{ k: o.k || '다친 사람', v: `${S.flags.hurt || 0}/${o.max}` }], check: S => (S.flags.hurt || 0) >= o.max ? { lose: o.why } : null }),
    say: M => ({ turn: S => T.talk(M[S.turn] || '', { ...S.save.flags, ...S.flags }) }),
  };
  function need(S, o) { return typeof o.need === 'function' ? o.need(S) : o.need || (o.must ? o.must.length : 1); }
  function leg0(u, e) { let b = u.leg; for (let k = u.leg; k < u.path.length - 1; k++) { const [ax, ay] = u.path[k], [bx, by] = u.path[k + 1]; if (e.x >= Math.min(ax, bx) && e.x <= Math.max(ax, bx) && e.y >= Math.min(ay, by) && e.y <= Math.max(ay, by)) { b = k; break; } } return b; }
  function sight(S) { const eyes = S.units.filter(u => u.side !== 'e' && C.alive(u) && !u.hid), out = []; const f = S.fog; if (!f) { for (const u of S.units) u.unseen = 0; return out; } f.on = new Set(); for (const e of eyes) { const r = f.r + ((e.fx && e.fx.eye) || 0) + (e.pilot === 'echo' ? 1 : 0); for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (Math.abs(x) + Math.abs(y) <= r) f.on.add((e.y + y) * S.w + e.x + x); } for (const l of f.lights || []) for (let y = -l.r; y <= l.r; y++) for (let x = -l.r; x <= l.r; x++) if (Math.abs(x) + Math.abs(y) <= l.r) f.on.add((l.y + y) * S.w + l.x + x); for (const u of S.units) if (u.side === 'e') { const was = u.unseen; u.unseen = !f.on.has(u.y * S.w + u.x) && !u.lit ? 1 : 0; if (was && !u.unseen && C.alive(u)) out.push(u); } return out; }

  const near = (S, c, r, side) => S.units.filter(u => C.alive(u) && !u.still && !u.unseen && u.side === side && C.dist(u, c) <= r);
  // 적의 HP를 비율로 깎는다. 물건이나 이웃이 낸 피해에 쓴다
  const hurt = (S, u, k, floor) => { const d = Math.min(u.hp - (floor ? 1 : 0), Math.round(u.mhp * k)); u.hp -= d; const ev = [{ t: 'pop', id: u.id, text: String(d), c: '#FF9C86' }]; if (u.hp <= 0) ev.push({ t: 'leave', id: u.id }); return ev; };
  // 전투 도중에 다른 기체로 갈아탄다
  const ride = (S, u, mech, q) => { const n = D.build(C, S.save, u.pilot, mech, { id: u.id, side: u.side, x: u.x, y: u.y, ...D.gear(S.save, u.pilot, S.ep), ...q }), keep = { will: Math.max(u.will, n.will), sp: Math.min(n.msp, u.sp + 15), dir: u.dir, acted: u.acted, moved: u.moved, cov: u.cov, exp: u.exp }; for (const k of Object.keys(u)) delete u[k]; Object.assign(u, n, keep); return u; };
  // 스스로 걸어가는 이웃: 목표까지 걸음만큼 다가간다
  const walk = (S, u, t, mv) => { const all = C.reach(S, u, 80).sort((a, b) => C.dist(a, t) - C.dist(b, t) || a.c - b.c); let n = all[0]; while (n && n.c > (mv || u.mv)) n = n.p; while (n && n.p && C.at(S, n.x, n.y) && C.at(S, n.x, n.y) !== u) n = n.p; if (!n || (n.x === u.x && n.y === u.y)) return []; const path = C.pathTo(n); u.x = n.x; u.y = n.y; return [{ t: 'move', id: u.id, path }]; };

  const api = { near, hurt, ride, walk, add, R, Battles, Stories, get, foes, ours, free, bump, sight, once, talk: (s, f) => T.talk(s, f), line, inside, C, D, T };
  if (node) module.exports = api; else root.Kit = api;
})(typeof window !== 'undefined' ? window : globalThis);
