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
    say('grant', '모의전입니다. 탄은 물감입니다. 옷은 각자 빱니다.'),
    say('chase', '위트록! 지는 쪽이 아침 설거지다. 안 그래?', 'shout'),
    radio('레인', '통신실이야. 바닥의 노란 선 보이지? 선을 따라와. 벗어나면 감점.'),
    say('echo', '오늘 통신, 레인이네.'), say('reed', '어. …그러게.', 'down'), say('echo', '그러게.', 'down'),
  ];

  function turn(S) {
    const f = S.flags, ev = [];
    if (f.phase === 'B') { f.k++; aimShells(S); f.lamps = LAMPS[Math.min(f.k, LAMPS.length - 1)];
      if (f.k === 2) ev.push({ t: 'radio-cut', name: '체이스', text: '…먼저 가…' }, say('reed', '체이스? 체이스, 어디야! 뭐라고?', 'shout'));
      if (f.k === 3) ev.push(say('echo', '통신실 응답하라. 레인, 응답해. 레인.', 'shout'), say('reed', '에코, 뛰어. 선 따라서 뛰어!', 'shout'));
      if (f.k === 4) ev.push(say('reed', '이 선, 어디까지 가는 거야?', 'shout'), say('echo', '지도에는 없어.', 'shout'));
      return ev; }
    if (S.turn === 2) ev.push(radio('레인', '잘하고 있어. 조금 더. 북쪽으로 조금만 더.'));
    if (S.turn === 3) ev.push(radio('레인', '유도선 옮겼어. 놀라지 말고. 노란 선을 따라와.'), say('reed', '지도에는 여기까지인데?'), radio('레인', '지도가 낡았어. 조금 더.'));
    if (S.turn === 4) ev.push(radio('레인', '리드, 뒤 보지 말고. 북쪽으로 조금만 더.'));
    if (S.turn === 5) ev.push(say('abby', '레인 오늘 말 많네. 졸려서 그런가.'), radio('레인', '안 졸려. 조금만 더 와 줘.'));
    if (S.turn === 6) ev.push(radio('레인', '더. 조금 더.'));
    if (S.turn >= 8) { ev.push(say('chase', '무승부? 됐다, 네가 이긴 걸로 해. 선물이야.'), circle(S)); return startBarrage(S, ev); }
    return ev;
  }

  function circle(S) { S.units.find(u => u.id === 'reed').img = 'plover_reed'; return { t: 'note', text: '체이스가 플로버의 가슴에 분필로 동그라미를 그렸다' }; }
  function beforeEnemy(S) {
    const f = S.flags, ev = [];
    if (f.phase === 'A') {
      const z = zone(S), off = S.units.filter(u => u.side === 'p' && !z.some(c => C.dist(c, u) <= 1));
      if (off.length) { f.score = Math.max(0, f.score - 5 * off.length); ev.push({ t: 'note', text: `노란 선에서 벗어남: ${off.map(u => u.name).join(', ')} −${5 * off.length}점` });
        if (!f.warned) { f.warned = 1; ev.push(radio('레인', '선에서 멀어. 붙어서 와. 부탁이야.')); } }
      return ev;
    }
    const cells = f.shells || [], hits = [];
    for (const c of cells) {
      const u = C.at(S, c.x, c.y);
      if (u) { const d = Math.round(1200 * ({ story: 0.6, hard: 1.2 }[S.diff] || 1)); u.hp = Math.max(0, u.hp - d); hits.push({ id: u.id, dmg: d }); }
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
    return [...(ev || []), { t: 'scene', id: 'white' }, banner('06:00', '노란 선이 끝나는 곳까지 북쪽으로'), say('reed', '이거… 물감 아니지?', 'shout'), say('echo', '북쪽. 빨리.', 'shout')];
  }

  function fought(S, res) {
    const ev = [], f = S.flags; if (f.phase !== 'A') return ev;
    for (const s of res.steps) if (s.down) {
      const d = S.units.find(u => u.id === s.d); if (d.gone) continue;
      if (d.id === 'chase') { f.won = 1; ev.push(say('chase', '…야. 방금 건 해가 눈에 들어와서 그래.'), say('reed', '해는 아직 안 떴는데.'), say('chase', '그러니까. 이리 와. 동그라미 그려 줄게.'), circle(S), radio('레인', '리드. 조금만 더. 제발.')); d.gone = 1; return startBarrage(S, ev); }
      if (d.side === 'e') { d.gone = 1; ev.push(d.id === 'abby' ? say('abby', '졌다. 빨래하러 간다. 살살 좀 쏘지.') : say('aiden', '이거 편지에 쓴다. 네가 이긴 걸로 써 줄게.')); }
      else { d.hp = Math.round(d.mhp * 0.5); d.acted = true; f.score = Math.max(0, f.score - 20); ev.push({ t: 'note', text: `${d.name} 물감 범벅: −20점, 절반만 닦고 다시 시작` }, say('grant', `${d.name} 소위님, 닦고 다시 하십시오.`)); }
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
    return f.phase === 'A' || f.hold ? { main: '체이스를 이긴다', sub: '노란 선 옆에서 턴을 마친다. 벗어나면 감점', hud: [{ k: '시각', v: f.hold ? '05:59' : CLOCK[Math.min(S.turn, 7) - 1] }, { k: '훈련 점수', v: f.score }] }
      : { main: '노란 선을 따라 맨 위 칸까지 달린다', sub: '어두운 칸에는 이번 턴이 끝날 때 포탄이 떨어진다', hud: [{ k: '시각', v: '06:0' + Math.min(9, f.k - 1) }, { k: '통신망', v: f.lamps, lamps: 47 }] };
  }
  function marks(S) {
    const f = S.flags, out = LINE.map(c => ({ ...c, kind: 'line', dead: (f.wrecked || []).includes(c.y * S.w + c.x) }));
    if (f.phase === 'A' || f.hold) zone(S).forEach(c => out.push({ ...c, kind: 'zone' })); else (f.shells || []).forEach(c => out.push({ ...c, kind: 'shell' }));
    return out;
  }
  const result = S => ({ parts: 2 + (S.flags.won ? 1 : 0) + Math.floor(S.flags.score / 50), note: `모의전 점수 ${S.flags.score}점. 채점표를 받아 줄 사람은 없었다.`, flags: { mockWon: !!S.flags.won, score: S.flags.score } });

  const props = [{ img: 'barracks', x: 0, y: 9, w: 3, h: 2 }, { img: 'barracks', x: 10, y: 9, w: 3, h: 2 }];
  const api = { id: 1, look: 'salt', music: 'wind', MAP, LINE, props, create, intro, turn, beforeEnemy, fought, moved, check, goal, marks, result, isLine, front };
  if (node) module.exports = api; else (root.Battles = root.Battles || {})[1] = api;
})(typeof window !== 'undefined' ? window : globalThis);
