// 1화 「노란 선」 전장: 모의전 → 포격 탈출
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', C = node ? require('../core.js') : root.Core, D = node ? require('./data.js') : root.Data;
  const { say, radio, banner } = D;
  const MAP = [
    '.............', '.............', '..h.......h..', '.............', '....h........', '.........h...', '..c..........', '.......c.....', '.............', '###.......###',
    '###.......###', '.............', '..c.......c..', '....c........', '.............', '.c.........c.', '....h........', '.............', '...c.....c...', '.............'];
  const COL = [7, 7, 7, 7, 6, 6, 5, 5, 5, 6, 6, 7, 8, 8, 8, 7, 7, 7, 6, 6]; // 행마다 노란 선의 열
  const LINE = [];
  for (let y = 19; y >= 0; y--) {
    LINE.push({ x: COL[y], y });
    for (let x = COL[y]; y && x !== COL[y - 1];) { x += Math.sign(COL[y - 1] - x); LINE.push({ x, y }); }
  }
  const isLine = (x, y) => LINE.some(c => c.x === x && c.y === y);
  const CLOCK = ['05:32', '05:36', '05:40', '05:44', '05:48', '05:52', '05:56'];
  const LAMPS = [47, 44, 36, 23, 11, 5, 3, 2, 2, 2];

  function zone(S) { const t = S.turn; const top = t <= 2 ? 14 : Math.max(9, 14 - (t - 2) * 2); return LINE.filter(c => c.y >= top && c.y <= top + 5); }
  const front = (S, k) => 19 - Math.round((S.diff === 'hard' ? 3.6 : 3) * k);

  function create(save, seed) {
    const u = (p, x, y, side, o) => D.build(C, save, p, 'plover_paint', { id: p, side, x, y, ...o });
    const S = C.mkState({ ep: 1, map: MAP, diff: save.diff, seed, units: [u('reed', 6, 18, 'p'), u('echo', 8, 18, 'p'), u('chase', 7, 9, 'e', { boss: 1, tag: '라이벌' }), u('abby', 3, 11, 'e'), u('aiden', 10, 11, 'e')] });
    S.flags = { mock: 1, phase: 'A', score: 100, lamps: 47 };
    const IMG = { echo: 'plover_echo', chase: 'plover_chase' }; S.units.forEach(v => { v.img = IMG[v.id] || 'plover_plain'; });
    if (S.diff === 'story') S.units.forEach(v => { if (v.side === 'e') v.hp = v.mhp = Math.round(v.mhp * 0.8); });
    return S;
  }

  const intro = () => [
    say('grant', '지금부터 모의전을 시작합니다. 탄은 물감탄이라 맞아도 다치지 않습니다.'),
    say('chase', '위트록! 지는 쪽이 아침 설거지다. 안 그래?', 'shout'),
    radio('레인', '여기는 통신실, 레인이야. 바닥에 노란 안내선 보이지? 선 옆으로 움직여. 벗어나면 감점이야.'),
    say('echo', '레인? 오늘 통신 당번은 리드 아니었어?'), say('reed', '어, 그게… 나중에 말해 줄게.', 'down'), say('echo', '…알았어. 난 리드 편에서 싸울게. 체이스를 이기면 끝이야.'),
  ];

  function turn(S) {
    const f = S.flags, ev = [];
    if (f.phase === 'B') { f.k++; aimShells(S); f.lamps = LAMPS[Math.min(f.k, LAMPS.length - 1)];
      if (f.k === 2) ev.push({ t: 'radio-cut', name: '체이스', text: '…먼저 가…' }, say('reed', '체이스? 어디야! 먼저 가라고?', 'shout'));
      if (f.k === 3) ev.push(say('echo', '통신실! 레인! 대답해!', 'shout'), say('reed', '에코, 멈추지 마! 노란 선 위로는 포탄이 안 떨어져!', 'shout'));
      if (f.k === 4) ev.push(say('reed', '이 선, 훈련장 밖까지 이어져 있어!', 'shout'), say('echo', '지도에 없는 길이야. 그래도 따라가!', 'shout'));
      return ev; }
    if (S.turn === 2) ev.push(radio('레인', '잘하고 있어. 그대로 북쪽으로 계속 와.'));
    if (S.turn === 3) ev.push(radio('레인', '안내선을 북쪽으로 더 늘렸어. 노란 선을 따라와.'), say('reed', '훈련 구역은 여기까지인데? 더 가도 돼?'), radio('레인', '괜찮아. 계획이 바뀌었어. 더 북쪽으로 와.'));
    if (S.turn === 4) ev.push(radio('레인', '리드, 서둘러 줘. 북쪽으로 조금만 더.'));
    if (S.turn === 5) ev.push(say('abby', '레인, 오늘 왜 이렇게 재촉해? 무슨 일 있어?'), radio('레인', '…아니야. 그냥 빨리 와 줘. 부탁이야.'));
    if (S.turn === 6) ev.push(radio('레인', '시간이 없어. 더 북쪽으로!'));
    if (S.turn >= 8) { ev.push(say('chase', '시간 다 됐네. 이번엔 네가 이긴 걸로 해 줄게.'), circle(S)); return startBarrage(S, ev); }
    return ev;
  }

  function circle(S) { S.units.find(u => u.id === 'reed').img = 'plover_reed'; return { t: 'note', text: '체이스가 리드의 훈련기 가슴에 이겼다는 표시로 동그라미를 그렸다' }; }
  function beforeEnemy(S) {
    const f = S.flags, ev = [];
    if (f.phase === 'A') {
      const z = zone(S), off = S.units.filter(u => u.side === 'p' && !z.some(c => C.dist(c, u) <= 1));
      if (off.length) { f.score = Math.max(0, f.score - 5 * off.length); ev.push({ t: 'note', text: `노란 선에서 벗어남: ${off.map(u => u.name).join(', ')} −${5 * off.length}점` });
        if (!f.warned) { f.warned = 1; ev.push(radio('레인', '선에서 너무 멀어. 안내선 옆으로 붙어.')); } }
      return ev;
    }
    const cells = f.shells || [], hits = [];
    for (const c of cells) {
      const u = C.at(S, c.x, c.y);
      if (u) { const d = C.soak(u, Math.round(1200 * ({ story: 0.6, hard: 1.2 }[S.diff] || 1)), { late: 1 }); u.hp = Math.max(0, u.hp - d); hits.push({ id: u.id, dmg: d }); }
      S.terr[c.y][c.x] = 'o';
    }
    f.shells = []; f.wrecked = S.terr.map((r, y) => r.map((t, x) => t === 'o' ? y * S.w + x : -1)).flat().filter(v => v >= 0);
    return [{ t: 'barrage', cells, hits }];
  }

  function aimShells(S) {
    const f = S.flags, y0 = front(S, f.k), out = [];
    for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) {
      if (y >= y0) { out.push({ x, y }); continue; }
      if (isLine(x, y) || y < 1) continue;
      if (y >= y0 - 9 && S.r() < 0.42) out.push({ x, y });
    }
    f.shells = out;
  }

  function startBarrage(S, ev) {
    const f = S.flags; if (f.phase === 'B') return ev || [];
    f.phase = 'B'; f.k = 0; f.mock = 0; f.won = f.won || 0; f.hold = 1; S.turn = 8; // hold: 하늘이 하얘질 때까지 화면은 모의전 그대로 둔다
    S.units.forEach(u => { if (u.side === 'e') { u.linger = !u.gone || u.id === 'chase'; u.gone = 1; } else { u.hp = u.mhp; u.acted = false; u.moved = 0; u.focus = 0; u.buff = {}; } });
    S.side = 'p'; f.k = 1; aimShells(S); f.lamps = LAMPS[1];
    return [...(ev || []), { t: 'scene', id: 'white' }, banner('06:00 포격', '노란 선을 따라 북쪽 끝까지 달린다'), say('reed', '진짜 포탄이야! 누가 훈련장을 쏘고 있어!', 'shout'), say('echo', '리드, 뛰어! 노란 선을 따라 북쪽으로!', 'shout')];
  }

  function fought(S, res) {
    const ev = [], f = S.flags; if (f.phase !== 'A') return ev;
    for (const s of res.steps) if (s.down) {
      const d = S.units.find(u => u.id === s.d); if (d.gone) continue;
      if (d.id === 'chase') { f.won = 1; ev.push(say('chase', '으악, 졌다! 위트록, 언제 이렇게 늘었어?'), say('reed', '너랑 하도 많이 싸워서 그렇지.'), say('chase', '인정. 이리 와. 네 기체에 이긴 표시 그려 줄게.'), circle(S), radio('레인', '리드, 멈추지 마! 북쪽으로 더 와! 제발!')); d.gone = 1; return startBarrage(S, ev); }
      if (d.side === 'e') { d.gone = 1; ev.push(d.id === 'abby' ? say('abby', '맞았다. 난 여기까지. 막사에 먼저 가 있을게.') : say('aiden', '졌네! 어머니께 편지로 네가 이겼다고 써야겠다.')); }
      else { d.hp = Math.round(d.mhp * 0.5); d.acted = true; f.score = Math.max(0, f.score - 20); ev.push({ t: 'note', text: `${d.name} 격파 판정: −20점, 체력 절반으로 다시 시작` }, say('grant', `${d.name} 소위님, 격파 판정입니다. 다시 시작하십시오.`)); }
    }
    return ev;
  }

  function moved(S, u) {
    if (S.flags.phase === 'B' && u.side === 'p' && u.y === 0) { u.gone = 1; u.out = 1; return [{ t: 'note', text: `${u.name}, 훈련장을 벗어났다` }]; }
    return [];
  }
  function check(S) {
    if (S.flags.phase !== 'B') return null;
    const p = S.units.filter(u => u.side === 'p'); if (p.some(u => u.hp <= 0)) return { lose: '포격을 벗어나지 못했다' };
    return p.every(u => u.out) ? { win: true } : null;
  }
  function goal(S) {
    const f = S.flags;
    return f.phase === 'A' || f.hold ? { main: '체이스를 이긴다', sub: '노란 선의 밝은 부분 옆에서 턴을 마친다. 벗어나면 감점', hud: [{ k: '시각', v: f.hold ? '05:59' : CLOCK[Math.min(S.turn, 7) - 1] }, { k: '훈련 점수', v: f.score }] }
      : { main: '노란 선을 따라 맨 위 칸까지 탈출한다', sub: '빨간 원이 있는 칸에는 턴을 마칠 때 포탄이 떨어진다', hud: [{ k: '시각', v: '06:0' + Math.min(9, f.k - 1) }, { k: '통신망', v: f.lamps, lamps: 47 }] };
  }
  function marks(S) {
    const f = S.flags, out = LINE.map(c => ({ ...c, kind: 'line', dead: (f.wrecked || []).includes(c.y * S.w + c.x) }));
    if (f.phase === 'A' || f.hold) zone(S).forEach(c => out.push({ ...c, kind: 'zone' })); else (f.shells || []).forEach(c => out.push({ ...c, kind: 'shell' }));
    return out;
  }
  const result = S => ({ parts: 2 + (S.flags.won ? 1 : 0) + Math.floor(S.flags.score / 50), note: `모의전 점수 ${S.flags.score}점. 리드와 에코, 훈련장 탈출`, flags: { mockWon: !!S.flags.won, score: S.flags.score } });

  const props = [{ img: 'barracks', x: 0, y: 9, w: 3, h: 2 }, { img: 'barracks', x: 10, y: 9, w: 3, h: 2 }];
  const api = { id: 1, look: 'salt', music: 'wind', shots: ['ep1_shells', 'ep1_dive', 'ep1_hit', 'ep1_run'], MAP, LINE, props, create, intro, turn, beforeEnemy, fought, moved, check, goal, marks, result, isLine, front };
  if (node) module.exports = api; else (root.Battles = root.Battles || {})[1] = api;
})(typeof window !== 'undefined' ? window : globalThis);
