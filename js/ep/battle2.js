// 2화 「마흔일곱 장의 담요」 전장: 불빛과 소리를 덮고 새벽까지 숨는다
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', C = node ? require('../core.js') : root.Core, D = node ? require('./data.js') : root.Data;
  const { say, radio, banner } = D;
  const MAP = [
    '...............', '..h.........h..', '...............', '.....#####.....', '.....#####.....', '.....#####.....', '...............', '..h............', '............h..', '....h..........', '...............'];
  const HOUSE = { x: 7, y: 5 };
  // 새는 곳: 창(불빛)과 엔진(소리). r은 새는 거리
  const SOURCES = [
    { id: 'w1', kind: 'light', x: 6, y: 3, r: 3, name: '북쪽 창' }, { id: 'w2', kind: 'light', x: 8, y: 3, r: 3, name: '북쪽 창' },
    { id: 'w3', kind: 'light', x: 5, y: 4, r: 3, name: '서쪽 창' }, { id: 'w4', kind: 'light', x: 9, y: 4, r: 3, name: '동쪽 창' },
    { id: 'w5', kind: 'light', x: 6, y: 5, r: 3, name: '남쪽 창' }, { id: 'w6', kind: 'light', x: 8, y: 5, r: 3, name: '남쪽 창' },
    { id: 'e1', kind: 'sound', x: 5, y: 7, r: 4, name: '리드의 플로버', mech: 'reed' }, { id: 'e2', kind: 'sound', x: 9, y: 7, r: 4, name: '에코의 플로버', mech: 'echo' },
    { id: 'e3', kind: 'sound', x: 12, y: 5, r: 3, name: '올리의 트럭' }];
  const ROUTE = {
    s1: [[0, 1], [4, 0], [8, 1], [12, 0], [14, 1], [8, 0], [0, 1]],
    s2: [[1, 10], [5, 10], [9, 10], [14, 10], [14, 9], [8, 9], [0, 10]],
    s3: [[14, 2], [14, 5], [13, 7], [14, 9], [14, 4], [12, 1], [14, 0]],
  };
  const T0 = ['02:30', '02:45', '03:00', '03:15', '03:30', '03:45', '04:00', '04:15'];

  function foot(save, id, x, y) { const u = D.build(C, save, D.PILOTS[id] ? id : 'none', 'foot', { id: 'f_' + id, side: 'p', x, y }); u.name = { reed: '리드', echo: '에코', grant: '그랜트', ollie: '올리' }[id]; u.who = id; u.spirits = []; return u; }
  function create(save, seed) {
    const S = C.mkState({ ep: 2, map: MAP, diff: save.diff, seed, units: [foot(save, 'reed', 6, 6), foot(save, 'echo', 8, 6), foot(save, 'grant', 7, 6), foot(save, 'ollie', 11, 5)] });
    S.units.push(D.build(C, save, 'none', 'house', { id: 'house', side: 'n', ...HOUSE }));
    for (const id of ['s1', 's2', 's3']) { const u = D.build(C, save, 'scout', 'jackal', { id, side: 'e', x: ROUTE[id][0][0], y: ROUTE[id][0][1] }); u.quiet = 1; u.leg = 1; S.units.push(u); }
    S.src = SOURCES.map(s => ({ ...s, covered: false })); S.save = save;
    S.flags = { used: 0, found: 0, noise: 0 };
    return S;
  }
  // 벽에 붙은 사람은 그늘에 묻혀 들키지 않는다
  const shade = (S, u) => [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([x, y]) => (S.terr[u.y + y] || [])[u.x + x] === '#');
  const open = S => S.src.filter(s => !s.covered);
  const hears = (S, u) => open(S).filter(s => C.dist(s, u) <= s.r - (S.diff === 'story' ? 1 : 0)).sort((a, b) => C.dist(a, u) - C.dist(b, u))[0];

  const intro = () => [
    say('grant', '적은 세 대입니다. 날이 밝기 전, 새벽 4시 반쯤이면 돌아갈 겁니다.'), say('reed', '창문 여섯 개로 불빛이 새고 있어요. 담요로 다 막아야 해요!'), say('grant', '엔진부터 덮으십시오. 소리가 가장 멀리 들립니다. 들키면 싸울 수밖에 없습니다.'),
    { t: 'note', text: '사람을 창이나 엔진 옆으로 옮기고 "덮는다"를 고른다. 벽에 붙어 있으면 들키지 않는다' },
  ];
  function turn(S) {
    const ev = [], f = S.flags;
    if (S.turn === 2) ev.push(say('ollie', '저는 보급병이라 이런 건 처음이에요!'), say('grant', '잘하고 있습니다. 창문을 하나씩 막으십시오.'));
    if (S.turn === 3) ev.push(say('echo', '적 무전이 들려. 생존자를 찾으면 바로 보고하래.', 'down'), say('reed', '들키면 우리도 끝이라는 거네.'), say('echo', '응. 불빛이랑 소리를 빨리 막자.', 'down'));
    if (S.turn === 5) {
      const w = S.src.find(s => s.id === 'w2'), e = S.src.find(s => s.id === (S.src.find(q => q.id === 'e1').rider ? 'e2' : 'e1')); const blew = [w, e].filter(s => s.covered && !s.rider); blew.forEach(s => { s.covered = false; });
      ev.push(radio('정찰병', '여기가 막사 자리입니다. 구덩이뿐입니다.'), radio('정찰대장', '살아남은 사람은?'), radio('정찰병', '…없습니다. 전부 젊은 훈련생이었나 봅니다.'));
      if (blew.length) ev.push({ t: 'wind', ids: blew.map(s => s.id) }, say('ollie', `바람에 담요가 날아갔어요! ${blew.map(s => s.name).join(', ')}, 다시 덮어야 해요!`));
    }
    if (S.turn === 7 && S.diff !== 'story') { const w = S.src.find(s => s.id === 'w6'); if (w.covered) { w.covered = false; ev.push({ t: 'wind', ids: ['w6'] }, say('grant', '남쪽 창의 담요가 떨어졌습니다. 빨리 다시 덮으십시오!', 'stern')); } }
    if (S.turn === 8) ev.push(say('echo', f.found ? '곧 해가 떠. 조금만 더 버텨!' : '엔진 소리가 멀어져. 세 대 다 돌아가고 있어.', 'down'), say('reed', f.found ? '남은 적만 막으면 돼!' : '안 들켰다… 살았어!'));
    return ev;
  }

  // 정찰대의 턴. 들키지 않은 정찰병은 순찰로를 따라 걷다가 새는 곳을 느끼면 다가온다
  function enemyUnit(S, u) {
    if (!u.quiet) return null;
    const ev = [], sp = S.diff === 'hard' && S.turn > 1 ? 4 : 3;
    let goal = u.heard && S.src.find(s => s.id === u.heard && !s.covered);
    if (u.heard && !goal) { ev.push(radio('정찰병', '잘못 봤나. 순찰을 계속한다.')); u.heard = null; }
    if (!goal) { const h = hears(S, u); if (h) { goal = h; u.heard = h.id; } }
    const path = [{ x: u.x, y: u.y }]; let left = sp;
    const step = t => {
      const near = C.reach(S, u, 40).filter(n => !C.at(S, n.x, n.y) || (n.x === u.x && n.y === u.y));
      const end = near.sort((a, b) => C.dist(a, t) - C.dist(b, t) || a.c - b.c)[0]; if (!end) return false;
      const p = C.pathTo(end); let moved = false;
      for (let i = 1; i < p.length && left > 0; i++) {
        const c = p[i]; if (C.at(S, c.x, c.y)) { if (i === p.length - 1 || left <= 1) break; }
        u.x = c.x; u.y = c.y; path.push(c); left--; moved = true;
        if (!goal) { const h = hears(S, u); if (h) { goal = h; u.heard = h.id; ev.push({ t: 'heard', id: u.id, src: h.id }); return false; } }
      }
      return moved;
    };
    if (goal) step(goal);
    else while (left > 0) { const r = ROUTE[u.id], [x, y] = r[u.leg % r.length]; if (u.x === x && u.y === y) { u.leg++; if (u.leg >= r.length) break; continue; } if (!step({ x, y })) break; }
    // 다른 유닛 위에 멈추지 않는다
    while (path.length > 1 && S.units.some(v => v !== u && C.alive(v) && v.x === u.x && v.y === u.y)) { path.pop(); u.x = path[path.length - 1].x; u.y = path[path.length - 1].y; }
    const out = path.length > 1 ? [{ t: 'move', id: u.id, path }] : [];
    const face = S.units.find(v => C.alive(v) && v.foot && !shade(S, v) && C.dist(v, u) <= 2), src = open(S).find(s => C.dist(s, u) <= 1);
    if (face || src) { out.push(...ev, ...expose(S, u, face ? face.name : src.name)); return out; }
    if (goal && !ev.some(e => e.t === 'heard')) ev.push({ t: 'heard', id: u.id, src: goal.id });
    return [...out, ...ev];
  }
  function expose(S, u, by) {
    if (!u.quiet) return []; u.quiet = 0; u.heard = null; S.flags.found++;
    const ev = [{ t: 'found', id: u.id }, { t: 'say', who: 'scout', text: `찾았다! 여기 사람이 있다! (들킨 곳: ${by})` }];
    if (S.flags.found === 1) ev.push(say('reed', '들켰어! 어떡하지?', 'shout'), say('grant', '훈련기에 타십시오, 소위님! 창고를 지켜야 합니다!', 'stern'));
    return ev;
  }

  function menu(S, u) {
    const out = [];
    if (u.foot) for (const s of open(S)) if (!s.rider && C.dist(s, u) <= 1) out.push({ id: 'cover:' + s.id, label: `덮는다: ${s.name}`, desc: '담요 한 장으로 새지 않게 막는다' });
    if (u.foot && (u.who === 'reed' || u.who === 'echo')) { const s = S.src.find(q => q.mech === u.who); if (s && !s.rider && C.dist(s, u) <= 1) out.push({ id: 'ride', label: '플로버에 탄다', desc: '싸울 수 있지만 엔진 소리가 난다' }); }
    if (!u.foot && u.side === 'p') out.push({ id: 'leave', label: '내린다', desc: '엔진을 끈다. 식는 소리는 담요로 덮어야 한다' });
    return out;
  }
  function act(S, u, id) {
    if (id.startsWith('cover:')) { const s = S.src.find(q => q.id === id.slice(6)); s.covered = true; S.flags.used++; u.acted = true; return [{ t: 'cover', src: s.id }]; }
    if (id === 'ride') {
      const s = S.src.find(q => q.mech === u.who); u.gone = 1; s.covered = false; s.rider = 1;
      const m = D.build(C, S.save, u.who, u.who === 'reed' ? 'plover' : 'plover_radio', { id: u.who, side: 'p', x: s.x, y: s.y }); m.acted = false; S.units = S.units.filter(v => v.id !== m.id); S.units.push(m);
      return [{ t: 'note', text: `${u.name}, 플로버에 올랐다` }];
    }
    if (id === 'leave') {
      const s = S.src.find(q => q.mech === u.id), f = S.units.find(v => v.id === 'f_' + u.id); const c = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(([x, y]) => ({ x: u.x + x, y: u.y + y })).find(p => C.terr(S, p.x, p.y).cost < 9 && !C.at(S, p.x, p.y));
      if (!c) return [{ t: 'note', text: '내릴 자리가 없다' }];
      s.rider = 0; s.x = u.x; s.y = u.y; u.gone = 1; Object.assign(f, { gone: 0, x: c.x, y: c.y, acted: true }); return [{ t: 'note', text: `${u.name}, 엔진을 껐다` }];
    }
    return [];
  }
  function moved(S, u) { const s = S.src.find(q => q.mech === u.id && q.rider); if (s) { s.x = u.x; s.y = u.y; } return []; }
  function fought(S, res) {
    const ev = [];
    for (const s of res.steps) { const d = S.units.find(u => u.id === s.d); if (d.quiet) ev.push(...expose(S, d, '노란 기체')); if (s.kill && d.side === 'e') ev.push(say('echo', '한 대 쓰러뜨렸어!', 'down')); }
    return ev;
  }
  const hostile = S => S.units.filter(u => C.alive(u) && u.side === 'e' && !u.quiet);
  function check(S) {
    const h = S.units.find(u => u.id === 'house'); if (h.hp <= 0) return { lose: '소금 창고가 무너졌다' };
    if (S.units.some(u => u.side === 'p' && !u.foot && !u.gone && u.hp <= 0)) return { lose: '훈련기가 파괴되었다' };
    return S.turn > 8 && !hostile(S).length ? { win: true } : null;
  }
  function goal(S) {
    const n = open(S).length;
    return { main: S.turn > 8 ? '남은 정찰병을 막는다' : '8턴 동안 적에게 들키지 않고 버틴다', sub: hostile(S).length ? '들킨 적은 싸워서 막는다. 창고가 부서지면 진다' : '적은 불빛과 소리가 나는 곳으로 온다. 담요로 창과 엔진을 덮는다',
      hud: [{ k: '시각', v: T0[Math.min(S.turn, 8) - 1] }, { k: '새는 곳', v: n }, { k: '담요', v: `${47 - S.flags.used}장` }] };
  }
  const marks = S => S.src.map(s => ({ x: s.x, y: s.y, r: s.r - (S.diff === 'story' ? 1 : 0), kind: s.kind, covered: s.covered, rider: s.rider, id: s.id, mech: s.mech }));
  function result(S) {
    const lost = S.units.filter(u => u.side === 'e' && u.hp <= 0).length, f = S.flags.found;
    return { parts: f ? 2 : 5, note: f ? `적 정찰병 ${f}명에게 들켰지만 창고를 지켰다.` : '한 번도 들키지 않았다!', flags: { ep2found: f, ep2lost: lost, gift: 'door' }, item: 'blanket' };
  }
  const props = [{ img: 'warehouse', x: 5, y: 3, w: 5, h: 3 }, { img: 'truck', x: 11, y: 4, w: 2, h: 2, soft: 1 }];
  const api = { id: 2, gift: 'blanket', gift2: 'door', look: 'night', music: 'night', MAP, props, create, intro, turn, enemyUnit, menu, act, moved, fought, check, goal, marks, result, hostile, open, shade };
  if (node) module.exports = api; else (root.Battles = root.Battles || {})[2] = api;
})(typeof window !== 'undefined' ? window : globalThis);
