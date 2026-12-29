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
    if (S.diff !== 'story') S.units.push(u('j9', 'scout', 'jackal', 'e', 17, 6, { ai: 'raid' }));
    S.save = save; S.flags = { barley: S.terr.flat().filter(t => t === 'b').length, trampled: 0, crushed: [] }; S.flags.total = S.flags.barley;
    return S;
  }
  const intro = () => [
    radio('카르덴 징발대장', '올드라이트 주민은 들으시오. 우리는 카르덴군 징발대요. 곡식 40자루를 내놓으시오.'),
    say('libby', '그건 우리가 겨울에 먹을 식량이야! 못 줘!', null), say('reed', '카르덴군을 모두 쓰러뜨리거나, 물러가게 하면 돼요. 다들 준비됐죠?'), say('grant', '적은 서쪽 창고를 노릴 겁니다. 창고를 빼앗기면 집니다.'),
    say('libby', '보리밭은 밟지 말고 길로 다녀!'),
  ];
  function free(S, x, y) { const c = []; for (let r = 0; r < 6; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (Math.abs(dx) + Math.abs(dy) === r) c.push({ x: x + dx, y: y + dy }); return c.find(p => p.x >= 0 && p.y >= 0 && p.x < S.w && p.y < S.h && C.terr(S, p.x, p.y).cost < 9 && !C.at(S, p.x, p.y)); }
  function spawn(S, id, p, m, side, x, y, o) { const c = free(S, x, y), u = D.build(C, S.save, p, m, { id, side, x: c.x, y: c.y, ...o }); S.units.push(u); return u; }

  function turn(S) {
    const ev = [], f = S.flags;
    if (S.turn === 2) ev.push(say('echo', '동쪽 길에서 적이 더 와. 이번엔 무거운 기체야!', 'down'), say('reed', '우리 셋으로 막을 수 있을까?'), say('echo', '…어려워. 도와줄 사람이 있으면 좋겠는데.', 'down'));
    if (S.turn === 3) {
      for (const [x, y] of [[4, 9], [5, 9], [4, 10], [5, 10]]) S.terr[y][x] = '_'; f.barn = 1;
      spawn(S, 'gus', 'gus', 'piledriver', 'p', BARN.x, BARN.y - 1, { will: 108 });
      const n = S.diff === 'story' ? 1 : 2; for (let i = 0; i < n; i++) spawn(S, 'b' + i, 'gunner', 'boar', 'e', 17 - i, 7);
      ev.push({ t: 'scene', id: 'barn' }, say('gus', '늦어서 미안하네! 나는 거스야. 둑 쌓던 로봇 파일드라이버로 도와주지!'), say('colt', '저도 탔어요! 거스 할아버지 옆자리예요!'), say('reed', '위험해요! 아이가 왜 타고 있어요!', 'shout'), say('gus', '내리라고 해도 말을 안 들어. 내가 잘 지킬 테니 걱정 말게!'), { t: 'join', id: 'gus' });
    }
    if (S.turn === 4) {
      spawn(S, 'boss', 'requis', 'boar_boss', 'e', 17, 8, { boss: 1 }); spawn(S, 'j5', 'scout', 'jackal', 'e', 16, 6, { ai: 'raid' });
      ev.push(say('requis', '내가 징발대장이오! 곡식만 내놓으면 아무도 다치게 하지 않겠소!'), say('libby', '그걸 다 주면 우리 31명이 굶어 죽어! 절대 못 줘!'));
    }
    if (S.turn === 5) {
      for (const [x, y] of [[9, 4], [10, 4], [9, 5], [10, 5]]) S.terr[y][x] = '_'; f.risen = 1;
      spawn(S, 'tally', 'tally', 'beacon', 'p', LIGHT.x, LIGHT.y, { will: 115 });
      const more = S.diff === 'story' ? 3 : 5;
      for (let i = 0; i < more; i++) spawn(S, 'k' + i, i === 3 ? 'gunner' : 'scout', i === 3 ? 'boar' : 'jackal', 'e', i % 2 ? 13 : 17, i % 2 ? 11 : 7, { ai: i % 2 ? 'raid' : 'seek' });
      ev.push(say('amos', '탤리! 안 된다! 등대에서 내려와라!'), { t: 'scene', id: 'rise' }, say('tally', '할아버지, 죄송해요! 하지만 마을이 위험하잖아요!'), say('reed', '등대가 일어섰어! 등대가 로봇이었어?!', 'shout'), say('echo', '적도 놀라서 멈췄어. 지금이 기회야!'), say('tally', '제가 도울게요! 남은 적을 모두 몰아내요!'), { t: 'join', id: 'tally' });
    }
    return ev;
  }
  function moved(S, u, path) {
    let n = 0; for (const c of path) if ((S.terr[c.y] || [])[c.x] === 'b') { S.terr[c.y][c.x] = '_'; n++; S.flags.crushed.push(c.y * S.w + c.x); }
    S.flags.barley -= n; S.flags.trampled += n; if (u.side === 'p') S.flags.ours = (S.flags.ours || 0) + n;
    if (u.side === 'p' && n >= 3 && !S.flags.scolded) { S.flags.scolded = 1; return [say('libby', '거기 보리밭이야! 밟지 마!'), say('reed', '죄송합니다! 길로 다닐게요!', 'shout')]; }
    return [];
  }
  function fought(S, res) {
    const ev = [], f = S.flags, b = S.units.find(u => u.id === 'boss');
    if (b && !f.half && b.hp > 0 && b.hp <= b.mhp / 2) { f.half = 1; b.will = Math.min(150, b.will + 10); ev.push(say('requis', '물러날 수 없소! 내 고향에서 3천 명이 물과 식량을 기다리고 있단 말이오!'), say('reed', '사정은 알겠어요. 그래도 이 마을 사람들을 굶길 수는 없어요!', 'shout')); }
    if (b && b.hp <= 0 && !f.bossOut) { f.bossOut = 1; b.gone = 1; ev.push(say('requis', '졌소… 나는 물러나겠소. 망가뜨린 것은 적어 두고, 나중에 꼭 갚겠소.')); }
    return ev;
  }
  const left = S => S.units.filter(u => u.side === 'e' && C.alive(u)).length;
  function check(S) {
    if (S.units.find(u => u.id === 'granary').hp <= 0) return { lose: '곡식 창고를 빼앗겼다' };
    if (S.units.find(u => u.id === 'reed').hp <= 0) return { lose: '리드가 쓰러졌다' };
    return S.turn >= 5 && S.flags.risen && !left(S) ? { win: true } : null;
  }
  const goal = S => ({ main: '징발대를 모두 물리친다', sub: '창고를 빼앗기면 진다. 보리밭을 덜 밟으면 부품을 더 얻는다', hud: [{ k: '남은 적', v: left(S) + (S.turn < 4 ? '+' : '') }, { k: '성한 밭', v: `${S.flags.barley}/${S.flags.total}` }] });
  function result(S) {
    const f = S.flags, keep = f.barley / f.total;
    return { parts: 4 + Math.ceil(S.parts) + (keep >= 0.75 ? 4 : keep >= 0.6 ? 2 : 0), note: `곡식 창고를 지켰다. 보리밭 ${f.total}칸 중 ${f.barley}칸이 무사하다.`, flags: { barley: f.barley, barleyTotal: f.total, trampled: f.trampled, ours: f.ours || 0, gift: 'shell' }, item: 'receipt' };
  }
  const props = S => [
    { img: 'house_red', x: 1, y: 2, w: 2, h: 2 }, { img: 'granary', x: 1, y: 5, w: 1, h: 2, big: 1 }, { img: 'house_grey', x: 1, y: 9, w: 1, h: 2, big: 1 },
    { img: S.flags.barn ? 'hull_wreck' : 'hull_barn', x: 4, y: 9, w: 2, h: 2, flat: S.flags.barn },
    S.flags.risen ? { img: 'pit', x: 9, y: 4, w: 2, h: 2, flat: 1 } : { img: 'lighthouse', x: 9, y: 4, w: 2, h: 2, tall: 1 }];
  const api = { id: 3, gift: 'receipt', gift2: 'shell', look: 'barley', music: 'field', MAP, props, create, intro, turn, moved, fought, check, goal, marks: () => [], result, left };
  if (node) module.exports = api; else (root.Battles = root.Battles || {})[3] = api;
})(typeof window !== 'undefined' ? window : globalThis);
