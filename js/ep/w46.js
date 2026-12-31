// 물길 46화 「마지막 수확」: 적이 없다. 마을이 바닷물에 잠기기 전에 보리를 베고, 안 나온 어르신을 기다리고, 오리를 모은다
{
const WIDE = ['tally', 'skye', 'lexi', 'lefty', 'paige', 'magnus'], cut = u => WIDE.includes(u.id) ? [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]] : u.id === 'colt' ? [[0, 0], [1, 0], [2, 0], [-1, 0], [-2, 0]] : [[0, 0], [1, 0], [-1, 0], [0, -1]];
const crop = (S, u) => cut(u).map(([a, b]) => ({ x: u.x + a, y: u.y + b })).filter(c => S.terr[c.y] && S.terr[c.y][c.x] === 'b');
const GOAL = { story: 60, normal: 84, hard: 98 };
const OLD = [
  ['maud', '모드 할머니', 3, 9, 2, ['모드 할머니: 재촉하지 마라. 나는 아직 떠날 마음이 안 섰어.', '모드 할머니: 자꾸 말 시키면 안 갈 거다!'], '모드 할머니: 기다려 줘서 고맙다. 이제 됐어. 가자.'],
  ['bill', '빌 영감', 14, 8, 2, ['빌 영감: 창문을 어제 새로 갈았단 말이야! 아까워서 못 가!', '빌 영감: 그만 좀 재촉해!'], '빌 영감: 그래, 창문보다 사람이 먼저지. 나가자.'],
  ['edie', '에다와 이디', 7, 6, 3, ['에다: 이디가 일어나면 나도 일어날게요.', '이디: 언니가 먼저 일어나야 나도 가지!'], '에다: 이디, 우리 같이 일어나자. 하나, 둘!'],
];
Kit.add('w46', {
  title: '마지막 수확', en: 'The Last Harvest', when: '조약 99년 7월', where: '올드라이트', thumb: 'leaving',
  mood: { before: 'route_w', after: 'route_w', prep: 'route_w' },
  before: `
@상황
+ 지난 이야기 | 카르덴 고원에 물을 보내려면 올드라이트 마을이 바다에 잠겨야 한다. 주민들은 2년 전 투표로 찬성했다.
+ 지금 | 오늘 둑의 첫 번째 문이 열렸다. 바닷물이 마을로 들어오고, 주민 221명이 이사를 간다.
+ 할 일 | 적은 없다. 밭이 잠기기 전에 마지막 보리를 거두고, 남은 사람을 모두 데리고 나온다.
~ oldlight 0 0 1.05 4 0 1.12
@곳 올드라이트 마을 | 조약 99년 7월 11일 아침
[콜트 l, 리드 r]
콜트: 대장, 바닷물이 남쪽 밭 끝까지 왔어요! 아침 6시부터 들어오고 있어요!
리드: 페이지 씨가 둑의 첫 번째 문을 열었으니까. 저녁이면 마을이 다 잠길 거야.
콜트: 저는 여기서 컸잖아요. 우리 집이 물에 잠긴다니까 이상해요.
리드(down): 미안해, 콜트. 고원에 물을 보낼 길이 여기밖에 없었어.
콜트: 대장이 왜 미안해요. 투표로 다 같이 정한 거잖아요.
콜트: 고원 사람 40만 명이 물을 마실 수 있게 되는 거고요. 저는 잘한 결정이라고 생각해요.
---
[리비 l, 플린트 r]
플린트: 리비 할머니, 짐이 의자 하나뿐이야? 그릇이나 사진은?
리비: 무거운 건 두고 갈 거야. 새 마을에 가서 앉을 의자 하나면 돼.
플린트: 새 마을은 운하 제3공구 옆 언덕이야. 아직 집도 몇 채 없어.
리비: 집은 다시 지으면 돼. 사람이 다 같이 가니까 괜찮아.
플린트: 학교 애들도 짐 다 쌌어. 24명 모두 데리고 갈게.
---
~ oldlight 4 0 1.12 0 0 1.05
^ w46a wide 50 50 1.03
[탤리 l, 리드 r]
탤리: 리드 씨, 물이 벌써 보리밭에 들어왔어요. 한 시간에 한 줄씩 올라와요.
리드: 보리는 꼭 거둬야 해요?
탤리: 네. 새 마을에는 아직 밭이 없어요. 이 보리가 없으면 겨울에 다 굶어요.
리드: 알았어요. 잠기기 전에 최대한 많이 베요. 사람들은 다 나왔어요?
탤리(down): 세 집이 아직 안 나왔어요. 모드 할머니, 빌 영감님, 에다와 이디 자매예요.
리드: 제가 가서 얼른 나오시라고 말할까요?
탤리: 아니요. 재촉하면 더 안 일어나세요. 옆에 가만히 서서 기다려 주세요.
탤리(down): 저도 투표 때 반대했어요. 떠나기 싫은 마음, 저는 알아요.
리드: …그럴게요. 옆에서 기다릴게요.
---
[스카이 l, 탤리 r]
스카이: 탤리 언니, 오리도 데려가야 해요! 40마리가 밭에 흩어져 있어요.
탤리: 등대 쪽으로 몰아 줘. 거기는 언덕이라서 안 잠겨.
[스카이 l, 리드 r]
스카이: 웰스프링은 보리를 한 번에 넓게 벨 수 있어요. 비컨도요!
스카이: 배는 해가 지기 전에 떠난대요. 그때까지 다 실어야 해요.
리드: 좋아요. 오늘은 싸울 적이 없어요. 총은 두고 낫을 들고 가요!`,
  after: `
~ duck_pond 0 0 1.05 4 0 1.12 dusk
@곳 올드라이트 마을 | 저녁
[콜트 l, 리드 r]
콜트: 대장, 보리 {sack}단을 다 실었어요! 이제 겨울에 안 굶어도 돼요!
리드: 고생했어. 안 나오시던 어르신들도 배에 타셨지?
콜트: 네! 한 명도 안 빠졌어요. 대장만 타면 돼요. 어디 가요?
리드: 헛간 문만 닫고 올게.
---
[리비 l, 리드 r]
리비: 곧 물에 잠길 헛간인데 문은 왜 닫아?
리드(down): 12년 전 솔트필드에서 도망쳐 왔을 때, 거스 아저씨가 빌려주신 곳이에요. 정이 들어서요.
리비: 기억난다. 셋 다 지쳐서 서 있지도 못했지.
리드(down): 그때 받아 주셔서 고마웠어요. 그런데 제가 마을을 잃게 했네요. 죄송해요.
리비: 네가 뺏은 게 아니야. 우리가 투표로 내준 거지. 그만 미안해하고 배에 타.
---
~ leaving 0 0 1.05 4 0 1.12 dusk
@곳 마을을 떠나는 배 | 해 질 무렵
^ w46b wide 50 50 1.04
[올리 l, 에코 r]
올리: 보급병 올리입니다! 담요 받으세요! 한 사람에 한 장입니다! 밤에는 배 위가 춥습니다!
에코: 올리, 몇 장 가져왔어?
올리: 221장입니다. 주민 수대로 가져왔습니다. …방금 마지막 한 장을 드렸습니다.
에코(down): 솔트필드 때는 47장 가운데 45장이 남았지. 덮을 사람이 다 죽어서.
올리: 네. 그래서 오늘도 남을까 봐 무서웠습니다.
에코: 이번에는 딱 맞아. 배에 탄 221명이 다 살아 있으니까. 고마워, 올리.
---
[리드 l, 에코 r]
리드: 마을은 잃었지만 사람은 다 지켰어. 이제 운하에 물을 보내는 일만 남았네.
에코: 하나 더 있어. 두 나라 조약이 12월 31일에 끝나. 그 전에 새 약속을 해야 해.
리드: 9월에 트리티 브리지에서 두 나라 대표가 만나기로 했어. 우리도 가자.
---
~ leaving 4 0 1.12 0 0 1.05 night
@곳 올드라이트 등대 앞 | 밤
[탤리 l, 리드 r]
리드: 탤리, 정말 등대에 혼자 남을 거예요?
탤리: 네. 등대는 안 잠기니까요. 이제 여기로 배가 다닐 거예요. 불을 켜 줘야 해요.
탤리: 할아버지는 평생 일지에 '지나간 배 없음'이라고 적으셨어요. 바다가 없었으니까요.
리드: 이제는 다르게 적을 수 있겠네요.
탤리: 네! 오늘은 이렇게 적을래요.
@ write 등대 일지에 적는다 | 바다가 돌아왔음. 내일부터 배가 지나갈 것임.`,
  battle: {
    late: 0, easy: 1,
    look: 'barley', ground: 'gw46', base: 'b', music: 'field', item: 'log',
    map: [
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,##,,,,,##,,,,',
      'bbbb,,,##,,,,,##bbbb',
      'bbbbbbbggbbbbbbbbbbb',
      'bbbbbbbggbbbbbbbbbbb',
      'gggggggggggggggggggg',
      'bbbbb##ggbbbbbbbbbbb',
      'bbbbb##ggbbb##bbbbbb',
      'bbbbbbbggbbb##bbbbbb',
      'b##bbbbggbbbbbbbbbbb',
      'b##bbbbggbbbbbbb##bb',
      'bbbbbbbggbbbbbbb##bb'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'tally', 'colt', 'flint', 'skye'], pick: ['newt', 'joy', 'basil', 'sunny', 'dash', 'kit', 'ember'], n: 7 },
    props: S => [{ img: 'lighthouse', x: 7, y: 0, w: 2, h: 3, tall: 1 }, { img: 'shed', x: 14, y: 1, w: 2, h: 2 }, { img: 'house_red', x: 5, y: 6, w: 2, h: 2 }, { img: 'house_grey', x: 12, y: 7, w: 2, h: 2 }, { img: 'stone_house', x: 1, y: 9, w: 2, h: 2 }, { img: 'pumphouse', x: 16, y: 10, w: 2, h: 2 }, ...(S && S.turn > 1 ? [{ img: 'sailboat', x: 10, y: Math.max(3, 13 - S.turn), tall: 1 }, { img: 'boat', x: 4, y: Math.max(3, 13 - S.turn) }] : [])],
    preload: ['folk', 'ducks'],
    setup(S, k) {
      const P = { reed: [9, 9], echo: [6, 9], tally: [11, 10], colt: [14, 10], flint: [4, 8], skye: [10, 7] }, Q = [[6, 11]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.sack = 0; S.old = OLD.map(([id, name, x, y, need, say, up]) => { const u = k.spawn(S, id, 'none', 'folk', 'n', x, y, { hpK: 2 }); Object.assign(u, { name, need: need + (S.diff === 'hard' ? 1 : 0), say, up, prop: 'chairelder', n: 0, tag: '앉아 있다' }); return u; });
      S.duck = [[2, 11], [18, 9], [11, 4], [17, 3]].map(([x, y], j) => { const u = k.spawn(S, 'duck' + j, 'none', 'folk', 'n', x, y, {}); u.name = '오리 열 마리'; u.prop = 'ducks'; u.mv = 3; u.tag = ''; return u; });
      S.total = S.terr.flat().filter(c => c === 'b').length;
    },
    rules: [
      Kit.R.flood(Object.fromEntries(Array.from({ length: 9 }, (_, i) => [i + 2, [[0, 11 - i, 19, 11 - i, 'W']]])), { dmg: 0 }),
      Kit.R.tool([[15, 10, '대야']], { id: 'basin', near: 1, label: '대야를 챙긴다', desc: '펌프장에 걸려 있다. 챙기면 보상이 늘어난다', ico: 't_basin', use: () => Kit.talk('플린트: 물을 나눠 쓸 때 쓰던 대야네. 아직 멀쩡해. 새 마을에서도 쓰자.') }),
      Kit.R.tool([[14, 8, '문짝']], { id: 'door', near: 1, label: '문짝을 뗀다', desc: '콜트네 집의 문. 챙기면 보상이 늘어난다', ico: 't_door', use: (S, h, u) => Kit.talk(u.id === 'colt' ? '콜트: 제가 자란 집 문이에요. 새집에 달 거예요!' : '*콜트: 우리 집 문을 떼 주셨네요! 고맙습니다! 새집에 달게요!') }),
      Kit.R.tool([[6, 8, '오토의 지도']], { id: 'map', near: 1, label: '지도를 떼어 온다', desc: '오토가 만든 지뢰 지도. 챙기면 보상이 늘어난다', ico: 't_paper', use: () => Kit.talk('에코: 오토가 만든 지뢰 지도야. 찾은 지뢰는 줄을 그어 놨어. 전부 그어져 있어.\n리드: 오토 씨가 끝까지 다 찾아 준 거예요. 꼭 가져가요.') }),
      { menu: (S, u) => { const L = [], n = crop(S, u).length; if (n) L.push({ id: 'reap', label: '보리를 벤다', desc: `여기서 ${n}단을 거둔다. 비컨과 웰스프링은 넓게, 파일드라이버는 길게 벤다`, ico: 'plough' }); for (const o of S.old) if (!o.gone && !o.go && Core.dist(u, o) <= 1) L.push({ id: 'ask:' + o.id, label: `${o.name}에게 가자고 한다`, desc: '재촉하면 일어나는 데 더 오래 걸린다', ico: 'mic' }); for (const d of S.duck) if (!d.gone && Core.dist(u, d) <= 1) L.push({ id: 'duck:' + d.id, label: '오리를 몬다', desc: '오리 10마리를 등대 쪽으로 보낸다', ico: 't_feather' }); return L; },
        act: (S, u, id) => { if (id === 'reap') { const c = crop(S, u); for (const q of c) S.terr[q.y][q.x] = ','; S.sack += c.length; return [{ t: 'terr', cells: c, sound: 'cloth' }, { t: 'pop', id: u.id, text: `${c.length}단`, c: '#F0BE3C' }]; }
          if (id.startsWith('ask:')) { const o = Kit.get(S, id.slice(4)); o.need = Math.min(4, o.need + 1); return [{ t: 'pop', id: o.id, text: '안 일어난다', c: '#FF9C86' }, ...Kit.talk(o.say[Math.min(o.n++, o.say.length - 1)]), ...(Kit.once(S, 'ask1') ? Kit.talk('*탤리: 재촉하면 더 늦어져요! 말하지 말고 옆에 서 계세요!') : [])]; }
          if (id.startsWith('duck:')) { const d = Kit.get(S, id.slice(5)); d.gone = 1; S.flags.ducks = (S.flags.ducks || 0) + 10; return [{ t: 'sound', id: 'duck' }, { t: 'leave', id: d.id }, ...(Kit.once(S, 'dk1') ? Kit.talk('*페이지: 오리 10마리 이동을 확인했습니다. 남은 오리도 데려와 주십시오.\n콜트: 페이지 아줌마, 무전으로 오리도 세요?') : [])]; } return null; },
        before: S => { const ev = [], wl = 12 - S.turn; // 다음 턴에 잠기는 줄
          for (const o of S.old) { if (o.gone) continue; if (o.go) { ev.push(...Kit.walk(S, o, { x: 9, y: 1 }, 5)); if (Core.dist(o, { x: 9, y: 1 }) <= 1) { o.gone = 1; ev.push({ t: 'leave', id: o.id }); } continue; } if (Kit.near(S, o, 1, 'p').length) { o.need--; o.tag = o.need > 0 ? '망설인다' : '일어선다'; ev.push({ t: 'pop', id: o.id, text: o.need > 0 ? '망설인다' : '일어섰다', c: '#BFE8C8' }); if (o.need <= 0) { o.go = 1; o.mv = 4; S.flags.elder = (S.flags.elder || 0) + 1; ev.push(...Kit.talk(o.up)); } } if (!o.go && o.y >= wl) { o.go = 1; o.mv = 4; S.flags.wet = (S.flags.wet || 0) + 1; o.tag = '물에 젖었다'; ev.push(...Kit.talk(`${o.name.split('와')[0]}: 앗, 차가워! 물이 여기까지 왔네! 갈게, 간다고!`)); } }
          for (const d of S.duck) { if (d.gone) continue; const p = Kit.ours(S).sort((a, b) => Core.dist(a, d) - Core.dist(b, d))[0]; const t = { x: Math.max(0, Math.min(19, d.x + (d.x >= p.x ? 3 : -3))), y: Math.max(0, d.y - (d.y >= wl - 1 ? 3 : S.r() < 0.5 ? 1 : 0)) }; ev.push(...Kit.walk(S, d, t, 3)); } return ev; },
        hud: S => [{ k: '거둔 보리', v: `${S.sack}/${GOAL[S.diff]}단` }, { k: '오리', v: `${S.flags.ducks || 0}/40` }, { k: '남은 턴', v: Math.max(0, 11 - S.turn) }],
        check: S => S.turn > 10 ? (S.sack >= GOAL[S.diff] ? { win: 1 } : { lose: `${GOAL[S.diff] - S.sack}단이 모자랐다. 겨울을 날 보리가 없다` }) : S.sack >= GOAL[S.diff] && S.old.every(o => o.gone || o.go) && S.duck.every(d => d.gone) ? { win: 1 } : null },
    ],
    on: {
      2: `
콜트: 물은 남쪽에서 올라와요! 아래쪽 보리부터 베세요!
플린트: 10년 동안 싸웠는데, 낫질이 싸움보다 더 힘드네.`,
      4: `
스카이: 이거 진짜 바닷물이에요! 할머니가 젊었을 때 퍼냈던 바다가 돌아왔어요!
탤리: 윌로우 할머니도 보셨으면 좋아하셨을 거야.
스카이: 네. 할머니가 타던 기체로 제가 대신 보고 있어요.`,
      7: `
*리비: 물이 우물까지 왔구나. 내가 평생 물을 긷던 우물이야.
리드: 많이 서운하시죠.
*리비: 서운하지. 그래도 굶을 수는 없어. 보리부터 마저 베라.`,
      9: `
에코: 우리가 살던 헛간 앞까지 물이 왔어. 이제 남은 밭이 얼마 없어!
리드: 마지막이야! 벨 수 있는 건 다 베자!`,
    },
    intro: `
탤리: 물은 한 턴에 한 줄씩 올라와요! 표시된 줄이 다음에 잠겨요!
탤리: 보리밭에 서서 "보리를 벤다"를 고르세요. 물에 잠기면 못 베요!
스카이: 저랑 탤리 언니는 넓게, 콜트 오빠는 길게 벨 수 있어요!
탤리: 앉아 계신 어르신한테는 재촉하지 마세요. 옆에 두세 턴 서 있으면 일어나세요.
리드: 오리는요?
탤리: 오리는 옆에 붙어서 몰면 돼요. 그럼 시작해요!`,
    goal: S => [`물이 차기 전에 보리를 ${GOAL[S.diff]}단 거둔다`, '적은 없다. 보리밭에 서서 "보리를 벤다"를 고른다. 앉은 어르신은 옆에 서 있으면 일어나고, 재촉하면 늦어진다. 오리와 물건을 챙기면 보상이 늘어난다'],
    result: S => { const got = ['basin', 'door', 'map'].filter(k => S.flags['use_' + k]).length; return { parts: 2 + (S.flags.elder || 0) + Math.floor((S.flags.ducks || 0) / 20) + got, note: `보리 ${S.sack}단, 오리 ${S.flags.ducks || 0}마리`, flags: { sack: S.sack, ducks: S.flags.ducks || 0 } }; },
    outro: `
콜트: 보리 다 벴어요! 다들 고생하셨어요!
탤리: 이만큼이면 겨울을 날 수 있어요! 이제 모두 배에 타세요!
리드: 저는 남은 사람이 없는지 한 번 더 보고 갈게요.`,
  },
});
}
