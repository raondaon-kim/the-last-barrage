// 3화 「바다 없는 등대」 전장: 밭을 아끼며 곡식 창고를 지킨다
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', C = node ? require('../core.js') : root.Core, D = node ? require('./data.js') : root.Data;
  const { say, radio, banner } = D;
  const MAP = [
    'ttbbbbbggbbbbbbbbb', 'tbbbbbbgbbbbbbbbtt', 'b##bbbbgbbbbbbbbbt', 'b##bggggbbbbbbbbbb', 'bbggbbbgb##bbbbbbb', 'b#gbbbbgb##bbbbbbb', 'b#ggggggggggggbbbb', 'bbgbbbbgbbbbbggggg', 'bbgbbbbgbbbbbgbbbb', 'b#gg##bgbbbbbgbbbb', 'b#bb##bgbbbbbgbbbt', 'tbbbbbbggggggggbtt'];
  const LIGHT = { x: 9, y: 5 }, BARN = { x: 5, y: 10 };

  function create(save, seed) {
    const u = (id, p, m, side, x, y, o) => D.build(C, save, p, m, { id, side, x, y, ...o });
    const S = C.mkState({ ep: 3, map: MAP, diff: save.diff, seed, units: [
      u('reed', 'reed', 'plover', 'p', 7, 6), u('echo', 'echo', 'plover_radio', 'p', 7, 4), u('grant', 'grant', 'heron', 'p', 4, 6), u('granary', 'none', 'granary', 'n', 1, 6)] });
    S.units.push(...[[14, 7], [15, 7], [13, 11]].map(([x, y], i) => u('j' + (i + 1), 'scout', 'jackal', 'e', x, y, { ai: i === 2 ? 'raid' : 'seek' })));
    if (S.diff === 'hard') S.units.push(u('j9', 'scout', 'jackal', 'e', 17, 6, { ai: 'raid' }));
    S.save = save; S.flags = { barley: S.terr.flat().filter(t => t === 'b').length, trampled: 0, crushed: [] }; S.flags.total = S.flags.barley;
    return S;
  }
  const intro = () => [
    radio('카르덴 징발관', '올드라이트 주민 여러분. 곡식 마흔 자루를 징발합니다. 영수증은 써 드립니다.'),
    say('libby', '영수증을 씨앗으로 심으면 나나?', null), say('reed', '저기, 다들 준비된 거… 맞죠?'), say('grant', '아침은 다녀와서 드시지요.'),
    say('libby', '소위 양반. 밟은 밭은 가을까지 빈 밭이야. 길로 다녀요.'),
  ];
  function free(S, x, y) { const c = []; for (let r = 0; r < 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.abs(dx) + Math.abs(dy) === r) c.push({ x: x + dx, y: y + dy }); return c.find(p => p.x >= 0 && p.y >= 0 && p.x < S.w && p.y < S.h && C.terr(S, p.x, p.y).cost < 9 && !C.at(S, p.x, p.y)); }
  function spawn(S, id, p, m, side, x, y, o) { const c = free(S, x, y), u = D.build(C, S.save, p, m, { id, side, x: c.x, y: c.y, ...o }); S.units.push(u); return u; }

  function turn(S) {
    const ev = [], f = S.flags;
    if (S.turn === 2) ev.push(say('echo', '길 쪽에 무거운 발소리. 둘 이상.', 'down'), say('reed', '무거운 게 얼마나 무거운데?'), say('echo', '밭이 울려.', 'down'));
    if (S.turn === 3) {
      for (const [x, y] of [[4, 9], [5, 9], [4, 10], [5, 10]]) S.terr[y][x] = '_'; f.barn = 1;
      spawn(S, 'gus', 'gus', 'piledriver', 'p', BARN.x, BARN.y - 1, { will: 108 });
      const n = S.diff === 'hard' ? 2 : 1; for (let i = 0; i < n; i++) spawn(S, 'b' + i, 'gunner', 'boar', 'e', 17 - i, 7);
      ev.push({ t: 'scene', id: 'barn' }, say('gus', '문이 안 열려서 말이야. 헛간 값은 나중에 세자고.'), say('colt', '저도 탔어요! 어깨에요! 다음 달이면 열두 살이에요!'), say('reed', '애가 왜 타고 있어요!', 'shout'), say('gus', '내리라고 했지. 안 내려.'), { t: 'join', id: 'gus' });
    }
    if (S.turn === 4) {
      spawn(S, 'boss', 'requis', 'boar_boss', 'e', 17, 8, { boss: 1 }); spawn(S, 'j5', 'scout', 'jackal', 'e', 16, 6, { ai: 'raid' });
      ev.push(say('requis', '마흔 자루입니다. 마흔 자루면 돌아갑니다.'), say('libby', '우리 겨울이 서른일곱 자루야. 셈은 할 줄 아우?'));
    }
    if (S.turn === 5) {
      for (const [x, y] of [[9, 4], [10, 4], [9, 5], [10, 5]]) S.terr[y][x] = '_'; f.risen = 1;
      spawn(S, 'tally', 'tally', 'beacon', 'p', LIGHT.x, LIGHT.y, { will: 115 });
      const more = S.diff === 'story' ? 3 : S.diff === 'hard' ? 5 : 4;
      for (let i = 0; i < more; i++) spawn(S, 'k' + i, i === 3 ? 'gunner' : 'scout', i === 3 ? 'boar' : 'jackal', 'e', i % 2 ? 13 : 17, i % 2 ? 11 : 7, { ai: i % 2 ? 'raid' : 'seek' });
      ev.push(say('amos', '탤리! 내려와라! 그건 등대다!'), { t: 'scene', id: 'rise' }, say('tally', '알아요! 그래서 안 넘어져요!'), say('reed', '…등대가 일어났는데요.', 'shout'), say('echo', '보고 있어.'), say('tally', `남은 밭이 ${D.hangul(f.barley)} 칸이에요. 길로 갈게요. 팔은 길어요.`), { t: 'join', id: 'tally' });
    }
    return ev;
  }
  function moved(S, u, path) {
    let n = 0; for (const c of path) if ((S.terr[c.y] || [])[c.x] === 'b') { S.terr[c.y][c.x] = '_'; n++; S.flags.crushed.push(c.y * S.w + c.x); }
    S.flags.barley -= n; S.flags.trampled += n; if (u.side === 'p') S.flags.ours = (S.flags.ours || 0) + n;
    if (u.side === 'p' && n >= 3 && !S.flags.scolded) { S.flags.scolded = 1; return [say('libby', '거기 밭이야! 밭!'), say('reed', '죄송합니다! 죄송합니다!', 'shout')]; }
    return [];
  }
  function fought(S, res) {
    const ev = [], f = S.flags, b = S.units.find(u => u.id === 'boss');
    if (b && !f.half && b.hp > 0 && b.hp <= b.mhp / 2) { f.half = 1; b.will = Math.min(150, b.will + 10); ev.push(say('requis', '돌아가면 우물 앞에 삼천 명이 서 있소. 빈손으로는 못 가오.'), say('reed', '…저희도 못 드려요. 진짜로요.', 'down')); }
    if (b && b.hp <= 0 && !f.bossOut) { f.bossOut = 1; b.gone = 1; ev.push(say('requis', '영수증은… 두고 가지요. 갚으러 오겠소.')); }
    return ev;
  }
  const left = S => S.units.filter(u => u.side === 'e' && C.alive(u)).length;
  function check(S) {
    if (S.units.find(u => u.id === 'granary').hp <= 0) return { lose: '곡식 창고를 빼앗겼다' };
    if (S.units.find(u => u.id === 'reed').hp <= 0) return { lose: '리드가 쓰러졌다' };
    return S.turn >= 5 && S.flags.risen && !left(S) ? { win: true } : null;
  }
  const goal = S => ({ main: '징발대를 모두 물리친다', sub: '기체가 지나간 보리밭은 가을까지 빈 밭이 된다', hud: [{ k: '남은 적', v: left(S) + (S.turn < 4 ? '+' : '') }, { k: '성한 밭', v: `${S.flags.barley}/${S.flags.total}` }] });
  function result(S) {
    const f = S.flags, keep = f.barley / f.total;
    return { parts: 4 + S.parts + (keep >= 0.75 ? 4 : keep >= 0.6 ? 2 : 0), note: `보리밭 ${f.total}칸 가운데 ${f.barley}칸이 남았다.`, flags: { barley: f.barley, barleyTotal: f.total, trampled: f.trampled, ours: f.ours || 0 } };
  }
  const props = S => [
    { img: 'house_red', x: 1, y: 2, w: 2, h: 2 }, { img: 'granary', x: 1, y: 5, w: 1, h: 2, big: 1 }, { img: 'house_grey', x: 1, y: 9, w: 1, h: 2, big: 1 },
    { img: S.flags.barn ? 'hull_wreck' : 'hull_barn', x: 4, y: 9, w: 2, h: 2, flat: S.flags.barn },
    S.flags.risen ? { img: 'pit', x: 9, y: 4, w: 2, h: 2, flat: 1 } : { img: 'lighthouse', x: 9, y: 4, w: 2, h: 2, tall: 1 }];
  const api = { id: 3, look: 'barley', music: 'field', MAP, props, create, intro, turn, moved, fought, check, goal, marks: () => [], result, left };
  if (node) module.exports = api; else (root.Battles = root.Battles || {})[3] = api;
})(typeof window !== 'undefined' ? window : globalThis);
