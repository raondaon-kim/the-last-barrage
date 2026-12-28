// 물길 46화 「마지막 수확」: 적이 없다. 차오르는 물보다 먼저 보리를 베고, 노인을 기다리고, 오리를 모은다
{
const WIDE = ['tally', 'skye', 'lexi', 'lefty', 'paige', 'magnus'], cut = u => WIDE.includes(u.id) ? [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]] : u.id === 'colt' ? [[0, 0], [1, 0], [2, 0], [-1, 0], [-2, 0]] : [[0, 0], [1, 0], [-1, 0], [0, -1]];
const crop = (S, u) => cut(u).map(([a, b]) => ({ x: u.x + a, y: u.y + b })).filter(c => S.terr[c.y] && S.terr[c.y][c.x] === 'b');
const GOAL = { story: 60, normal: 84, hard: 98 };
const OLD = [
  ['maud', '모드 할머니', 3, 9, 2, ['모드 할머니: 나는 이 바다를 봤어. 가는 것도 봤으니 오는 것도 볼 거야.', '모드 할머니: 자꾸 그러면 하루 더 있을 거다.'], '모드 할머니: …왔구나. 발이 차네. 그래, 이 맛이었어. 가자.'],
  ['bill', '빌 영감', 14, 8, 2, ['빌 영감: 창문을 어제 갈았어. 어제! 새 유리야!', '빌 영감: 유리값은 누가 내는데!'], '빌 영감: 창문은 열어 두고 가야겠군. 깨지면 아까우니까.'],
  ['edie', '에다와 이디', 7, 6, 3, ['에다: 얘가 가면 갈게요. 이디: 얘가 가면 갈게요.', '에다: 먼저 가. 이디: 먼저 가.'], '에다: 하나 둘 하면 일어나는 거다. 이디: 하나. 둘.'],
];
Kit.add('w46', {
  title: '마지막 수확', en: 'The Last Harvest', when: '조약 99년 7월', where: '올드라이트', thumb: 'leaving',
  mood: { before: 'route_w', after: 'route_w', prep: 'route_w' },
  before: `
= 조약 99년 7월 11일 : 올드라이트, 오늘 물 들어옴. 신발은 두 켤레 챙길 것. // 등대에서 읽었음. 읽은 사람: 탤리
~ oldlight 0 0 1.05 4 0 1.12
<<ledger 이사 목록. 올드라이트
콜트네 | 문짝. 집은 두고 문만
학교 | 받아쓰기 공책 이백 권
곡식 창고 | 씨보리 열두 자루
다 같이 | 오리 마흔 마리
펌프장 | 대야 하나
오토네 | 벽에 붙은 지도
**리비네** | 의자 하나
~ 가는 곳은 운하 제3공구 옆 언덕. 이름은 아직 없음
>>

[리비 l, 플린트 r]
플린트: 할머니, 의자 하나로 되겠어요?
리비: 앉는 데는 하나면 된다.
플린트: 다른 건요. 그릇이라든가. 사진이라든가.
리비: 무거워.

학교에서는 받아쓰기 시험을 보았다. 마지막 시험이었다. 문제는 하나였다. 우리 마을은 물 밑에 있다. 스물네 명이 다 맞혔다. 플린트는 한참 동안 빨간 연필을 들고 있다가, 틀린 데가 없어서 도로 귀에 꽂았다.
---
^ w46a wide 50 50 1.03
[]
보리는 다 익어 있었다. 심은 것은 거두고 간다고 두 해 전에 정했다. 물은 아침 여섯 시에 남쪽 밭 끝에 닿았다. 소리가 나지 않았다. 보리 밑동이 젖고, 다음 줄이 젖었다. 벌레들이 먼저 북쪽으로 걸어갔다.
---
[탤리 l, 리드 r]
탤리: 한 시간에 한 줄씩 올라와요. 제가 어젯밤에 막대기를 꽂아 놓고 봤어요. 열 시간이면 등대 밑이에요.
리드: 사람들은 다 나왔을까요?
탤리: 세 집이 안 나왔어요. 저 어제 다 가 봤거든요. 설득은 안 할 거예요.
리드: 안 해요?
탤리(down): 네. 옆에 배 대고 기다릴 거예요. 우리 할아버지가 저한테 늘 그랬어요. 다그치면 꼭 하루 더 버텼거든요, 제가.

그날은 총을 가져온 사람이 없었다. 열두 해 만에 처음 있는 일이라 허리가 허전하다는 사람이 많았다. 낫을 하나씩 찼다.`,
  after: `
~ duck_pond 0 0 1.05 4 0 1.12 dusk
{sack}단을 거두었다. 마지막 단은 물에서 건져 올린 것이라 묶을 때 소금물이 떨어졌다. 콜트가 자기 집 문짝을 등에 지고 배에 올랐다. 문패가 그대로 달려 있었다.

[리비 l, 리드 r]
리드는 헛간 문을 닫으러 갔다. 지붕을 두 번 새로 얹은 헛간이다. 열두 해 전 지붕이 반밖에 없던 밤에 거기서 처음 잤다. 누우면 별이 보였다. 빗장을 지르고, 두 번 당겨 보았다. 물이 발목까지 와 있었다.

리비: 뭐 하러 잠그나. 물이 열쇠를 달라더냐.
리드(down): …버릇이에요. 나갈 때는 닫고 나오라고 하셨잖아요.
리비: 그랬지.
---
^ w46b wide 50 50 1.04
[]
배에는 올리가 와 있었다. 머리가 하얗게 세었다. 트럭은 물에 못 들어와서 언덕에 세워 두고, 짐만 배로 옮겼다고 했다. 짐은 담요였다. 올리는 뱃전에 서서 한 사람에 한 장씩 나누어 주었다.

에코가 옆에서 세었다. 이백열여덟. 이백열아홉. 이백스물. 마지막 한 장을 든 올리가 손을 멈추었다. 남은 것이 없는지 바닥을 두 번 보았다.

[올리 l, 에코 r]
올리: 소위님. 안 남았습니다.
에코(down): …응.
올리(down): 한 장도 안 남았어요.
에코: 딱 맞네. 이번엔.
---
[리비 l]
마지막 한 장은 리비의 것이었다. 리비가 의자를 들고 물속을 걸어왔다. 치마가 다 젖었다. 아무 손도 잡지 않고 배에 올라 의자를 놓았다. 마을 쪽으로 등을 돌려 앉았다. 조금 뒤에 의자를 돌려 다시 앉았다.

리비: 뭘 보고들 있어. 가자.
---
~ leaving 4 0 1.12 0 0 1.05 night
배 열아홉 척이 줄을 지어 나갔다. 지붕들이 먼저 잠기고 교회 종이 한 번 울렸다. 물이 줄을 당긴 것이다. 오리 마흔 마리는 배를 타지 않았다. 집이 넓어졌다고 생각하는 것 같았다.

[탤리 l]
탤리는 등대에 남았다. 누가 불을 켜야 한다고 했다. 리드가 같이 있겠느냐고 물었더니 고개를 저었다. 여기는 혼자 있어도 무섭지 않은 데라고 했다. 계단을 올라갔다. 아흔두 칸이었는데 이제 물 위에 남은 것은 일흔 칸이었다.

@ write 일지에 적는다 | 내일부터 배 지나감.`,
  battle: {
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
      Kit.R.tool([[15, 10, '대야']], { id: 'basin', near: 1, label: '대야를 챙긴다', desc: '펌프장 벽에 걸려 있다. 물은 비웠다', ico: 't_basin', use: () => Kit.talk('플린트: 이거 열한 해 전 거야? 아직도 안 샜네.') }),
      Kit.R.tool([[14, 8, '문짝']], { id: 'door', near: 1, label: '문짝을 뗀다', desc: '콜트네 집. 경첩 세 개', ico: 't_door', use: (S, h, u) => Kit.talk(u.id === 'colt' ? '콜트: 할아버지는 문이 안 열려서 헛간을 통째로 입고 나왔는데. 저는 문만 가져가네요.' : '콜트: 그거 제가 떼려고 했는데요! 고맙습니다!') }),
      Kit.R.tool([[6, 8, '오토의 지도']], { id: 'map', near: 1, label: '지도를 떼어 온다', desc: '지뢰 서른한 개가 그려져 있고, 다 지워져 있다', ico: 't_paper', use: () => Kit.talk('에코: 서른한 개. 다 줄이 그어져 있어.\n리드: 이제 물 밑이네요. 다 지운 다음이라 다행이에요.') }),
      { menu: (S, u) => { const L = [], n = crop(S, u).length; if (n) L.push({ id: 'reap', label: '보리를 벤다', desc: `여기서는 ${n}단. 비컨과 웰스프링은 넓게, 파일드라이버는 길게 벤다`, ico: 'plough' }); for (const o of S.old) if (!o.gone && !o.go && Core.dist(u, o) <= 1) L.push({ id: 'ask:' + o.id, label: `${o.name}에게 가자고 한다`, desc: '말로 되면 벌써 갔을 것이다', ico: 'mic' }); for (const d of S.duck) if (!d.gone && Core.dist(u, d) <= 1) L.push({ id: 'duck:' + d.id, label: '오리를 몬다', desc: '열 마리가 등대 쪽으로 줄을 선다', ico: 't_feather' }); return L; },
        act: (S, u, id) => { if (id === 'reap') { const c = crop(S, u); for (const q of c) S.terr[q.y][q.x] = ','; S.sack += c.length; return [{ t: 'terr', cells: c, sound: 'cloth' }, { t: 'pop', id: u.id, text: `${c.length}단`, c: '#F0BE3C' }]; }
          if (id.startsWith('ask:')) { const o = Kit.get(S, id.slice(4)); o.need = Math.min(4, o.need + 1); return [{ t: 'pop', id: o.id, text: '더 깊이 앉았다', c: '#FF9C86' }, ...Kit.talk(o.say[Math.min(o.n++, o.say.length - 1)]), ...(Kit.once(S, 'ask1') ? Kit.talk('탤리: 저기, 말 걸지 마시고요. 그냥 옆에 계세요. 진짜로요.') : [])]; }
          if (id.startsWith('duck:')) { const d = Kit.get(S, id.slice(5)); d.gone = 1; S.flags.ducks = (S.flags.ducks || 0) + 10; return [{ t: 'sound', id: 'duck' }, { t: 'leave', id: d.id }, ...(Kit.once(S, 'dk1') ? Kit.talk('페이지: 무단 점유 열 마리, 자진 이동을 확인했습니다.\n콜트: 페이지 아줌마, 무전으로도 오리를 세요?') : [])]; } return null; },
        before: S => { const ev = [], wl = 12 - S.turn; // 다음 턴에 잠기는 줄
          for (const o of S.old) { if (o.gone) continue; if (o.go) { ev.push(...Kit.walk(S, o, { x: 9, y: 1 }, 5)); if (Core.dist(o, { x: 9, y: 1 }) <= 1) { o.gone = 1; ev.push({ t: 'leave', id: o.id }); } continue; } if (Kit.near(S, o, 1, 'p').length) { o.need--; o.tag = o.need > 0 ? '신발을 본다' : '일어선다'; ev.push({ t: 'pop', id: o.id, text: o.need > 0 ? '물을 본다' : '일어섰다', c: '#BFE8C8' }); if (o.need <= 0) { o.go = 1; o.mv = 4; S.flags.elder = (S.flags.elder || 0) + 1; ev.push(...Kit.talk(o.up)); } } if (!o.go && o.y >= wl) { o.go = 1; o.mv = 4; S.flags.wet = (S.flags.wet || 0) + 1; o.tag = '젖었다'; ev.push(...Kit.talk(`${o.name.split('와')[0]}: 아이고, 차가워. 간다, 가. 간다고.`)); } }
          for (const d of S.duck) { if (d.gone) continue; const p = Kit.ours(S).sort((a, b) => Core.dist(a, d) - Core.dist(b, d))[0]; const t = { x: Math.max(0, Math.min(19, d.x + (d.x >= p.x ? 3 : -3))), y: Math.max(0, d.y - (d.y >= wl - 1 ? 3 : S.r() < 0.5 ? 1 : 0)) }; ev.push(...Kit.walk(S, d, t, 3)); } return ev; },
        hud: S => [{ k: '거둔 보리', v: `${S.sack}/${GOAL[S.diff]}단` }, { k: '오리', v: `${S.flags.ducks || 0}/40` }, { k: '남은 턴', v: Math.max(0, 11 - S.turn) }],
        check: S => S.turn > 10 ? (S.sack >= GOAL[S.diff] ? { win: 1 } : { lose: `${GOAL[S.diff] - S.sack}단이 모자랐다. 겨울이 길 것이다` }) : S.sack >= GOAL[S.diff] && S.old.every(o => o.gone || o.go) && S.duck.every(d => d.gone) ? { win: 1 } : null },
    ],
    on: {
      2: `
콜트: 다들 준비된 거 맞죠? 이거 싸움 아니에요. 허리 조심하세요!
플린트: 십 년을 싸웠는데 낫질에 허리가 나가면, 그건 부상으로 쳐 주나.`,
      4: `
스카이: 염도 3.4퍼센트. 물이 보리 사이로 들어와요. 소리가 달라요, 밭에서는.
탤리: 윌로우 할머니가 들었으면 좋아했을 텐데요.
스카이: …들려요. 저 지금 할머니 의자에 앉아 있거든요.`,
      7: `
*리비: 우물가까지 왔구나. 저 우물에서 내가 열세 해 물을 길었다.
리드: 섭섭하세요?
*리비: 물이 물한테 가는데 뭐가. 보리나 마저 베라.`,
      9: `
에코: 헛간 앞이야. 한 줄 남았어.
리드: …저 자리에서 네가 귀 좋다고 자랑했는데.
에코: 자랑 안 했어. 쥐 소리 난다고 했지.`,
    },
    intro: `
탤리: 물은 한 턴에 한 줄이에요. 파란 줄이 다음에 잠길 데고요. 보리는 잠기기 전에 베야 해요.
스카이: 저하고 비컨은 넓게, 콜트 오빠는 길게 벨 수 있어요.
탤리: 의자에 앉은 분들한테는 말 걸지 마세요. 옆에 서서 기다리면 일어나세요. 두 번이나 세 번쯤 기다리면요.
리드: 오리는요?
탤리: 오리도 말은 안 들어요. 옆에 붙어서 모셔 오세요.`,
    goal: S => [`물이 차기 전에 보리를 ${GOAL[S.diff]}단 거둔다`, '적은 없다. 칸에 서서 "보리를 벤다"를 고른다. 앉은 노인은 옆에 서 있으면 일어서고, 말을 걸면 늦어진다. 오리와 챙길 물건은 덤이다'],
    result: S => { const got = ['basin', 'door', 'map'].filter(k => S.flags['use_' + k]).length; return { parts: 2 + (S.flags.elder || 0) + Math.floor((S.flags.ducks || 0) / 20) + got, note: `보리 ${S.sack}단, 오리 ${S.flags.ducks || 0}마리`, flags: { sack: S.sack, ducks: S.flags.ducks || 0 } }; },
    outro: `
콜트: 허리 폈다! 다들 허리 펴요!
탤리: 됐어요. 이제 배에 타세요. 천천히요. 물은 안 급해요.`,
  },
});
}
