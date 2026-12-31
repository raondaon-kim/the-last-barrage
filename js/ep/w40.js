// 물길 40화 「이길 수 있는데」: 힘으로 전쟁을 끝내겠다며 거대 대포를 빼앗은 동료들을 말린다. 서로 버릇을 알아서 다음에 노릴 자리가 보인다
{
const LATE = S => ({ story: 14, normal: 6, hard: 6 }[S.diff]); // 두 나라 군대가 오기까지
const got = S => S.units.filter(u => u.side === 'e' && u.id !== 'hunt' && (u.hp <= 0 || u.gone)).length, goalN = S => ({ story: 4, normal: 7, hard: 9 }[S.diff]);
const plan = S => { S.plan = {}; for (const u of Kit.foes(S)) { u.lock = null; if (u.stun) continue; const p = Core.aiPlan(S, u); if (!p) continue; if (p.target) { const t = Kit.get(S, p.target); S.plan[u.id] = { id: t.id, tx: t.x, ty: t.y, path: p.path, w: p.w }; } else S.plan[u.id] = 0; } };
const HP = { story: 1.1, normal: 1.4, hard: 1.4 };
Kit.add('w40', {
  title: '이길 수 있는데', en: 'We Could Win', when: '조약 98년 5월', where: '빅타이드 포대', thumb: 'bigtide_gun',
  mood: { before: 'route_w', after: 'elegy', prep: 'route_w' },
  before: `
@상황
+ 지난 이야기 | 노맨스타운은 두 나라의 탈영병이 함께 사는 마을이다. 리드는 이곳의 재판관이다.
+ 지금 | 병사 300명이 전쟁을 힘으로 끝내겠다며 거대 대포 빅타이드를 빼앗았다.
+ 할 일 | 대포를 쏘기 전에 동료들을 말리고, 모두 마을로 데려온다.
~ nomans_wall 0 0 1.05 4 0 1.12
@곳 노맨스타운 | 조약 98년 5월, 아침
[뉴트 l, 리드 r]
뉴트: 리드 씨, 큰일 났어요! 밤새 병사 300명이 총을 들고 나갔어요!
리드: 300명이요? 이 마을에서는 다들 총을 내려놓기로 했잖아요.
뉴트: 벽에 편지를 붙이고 갔어요. 300명이 다 서명했어요.
^ w40a wide 50 50 1.03
<<letter 병사 300명이 남긴 편지
우리에게는 거대 로봇 콜로서스 16대가 있습니다.
헤이븐군의 거대 대포 빅타이드도 빼앗을 수 있습니다.
그러면 한 달 안에 두 나라를 다 이깁니다.
**이겨서 전쟁을 끝내겠습니다.**
총은 그다음에 버리겠습니다.
>>
[리드:down l, 뉴트 r]
리드(down): 다들 전쟁을 끝내고 싶어서 간 거네요.
뉴트: 사실 저도 서명할 뻔했어요. 한 달이면 끝난다고 하니까요.
리드: 그런데 왜 안 했어요?
뉴트: 군대에서도 금방 끝난다고 했거든요. 그 말을 믿고 몇 년이나 싸웠어요.
---
[에코 l, 플린트 r]
에코: 새벽에 무전이 왔어. 빅타이드 포대를 빼앗았대. 아직 죽은 사람은 없고.
플린트: 누가 앞장섰어?
에코: 헌터야. 마을 경비를 맡던 헌터.
플린트: 걔가? 항복하는 사람을 쏜 뒤로 총은 다시 안 쏜다고 했잖아.
에코: 편지 때문일 거야. 대포로 겁만 주면 아무도 안 죽는다고 믿은 거지.
플린트: 도시를 겨누는 대포야. 상대가 안 물러나면 결국 쏘게 돼.
에코: 맞아. 그러니까 첫 발을 쏘기 전에 말려야 해.
---
[레프티 l, 리드 r]
레프티: 빅타이드는 내가 만들었어. 포탄이 90킬로미터를 날아가. 도시도 부술 수 있다.
리드: 한 발이라도 쏘면 두 나라 군대가 다 이 마을로 올 거예요.
레프티: 폐쇄기를 빼면 못 쏜다. 포탄을 넣고 뒤를 막는 부품이야. 내가 빼겠다.
리드: 부탁할게요. 대포는 못 쏘게 만들고, 사람은 다 데려와요.
---
~ salt_road 0 0 1.05 4 0 1.12
@곳 빅타이드로 가는 길 | 이틀 뒤
[에코 l, 뉴트 r]
에코: 상대는 며칠 전까지 같이 훈련한 동료들이야. 누가 어떻게 싸우는지 다 알아.
뉴트: 그럼 저쪽도 우리가 어떻게 할지 다 알겠네요. 쉽지 않겠어요.
[플린트 l, 리드 r]
플린트: 하나만 묻자. 너는 그 편지를 읽고 안 흔들렸어?
리드(down): …흔들렸어요. 가서 다 같이 있을 때 말할게요.
리드: 우선 다치지 않게 기체만 멈춰요. 그런 다음 헌터 씨를 설득해요.
플린트: 서둘러야 해. 두 나라 군대도 대포를 되찾으러 오고 있어.
리드: 여기서 큰 싸움이 나면 다 죽어요. 군대가 오기 전에 끝내요!`,
  after: `
~ bigtide_gun 0 0 1.05 4 0 1.12 dusk
@곳 빅타이드 포대 | 저녁
[헌터 l, 리드 r]
헌터: 모두 총을 내렸습니다. 양쪽 다 죽은 사람은 없습니다.
리드: 고마워요, 헌터 씨. 대포는 아직 안 쐈죠?
헌터: 네. 하지만 아직도 싸우면 이긴다고 믿는 사람이 많습니다. 말씀해 주십시오.
---
^ w40b wide 50 50 1.04
플린트가 총을 땅에 내려놓고 병사들 앞으로 걸어갔다.
[플린트 l, 헌터 r]
플린트: 나는 군인일 때 명령대로 사람을 쐈다. 그래서 아이 21명이 부모를 잃었어.
플린트: 쏘고 나서야 후회했고, 그제야 군대에서 도망쳤다. 그 애들은 내가 데려다 키웠고.
헌터(down): …저도 쏘고 나서 후회했습니다.
플린트: 너희는 아직 아무도 안 죽였어. 지금 그만두면 후회할 일도 없다.
---
[리드 l, 헌터:down r]
리드: 저도 그 편지를 읽고 흔들렸어요. 우리가 이기면 다 끝날 것 같았거든요.
리드: 그런데 참모총장 웨이트도 그랬어요. 나라를 위해서라며 포격 경고를 숨겼어요.
리드: 그래서 솔트필드에서 44명이 죽었어요. 우리도 이기려면 누군가를 죽여야 해요.
헌터(down): …그럼 전쟁은 어떻게 끝냅니까?
리드: 운하를 파요. 카르덴에 물이 생기면 싸울 이유가 없어져요.
리드: 310킬로미터를 파야 해서 일손이 모자라요. 여러분이 필요해요.
헌터: …알겠습니다. 마을로 돌아가겠습니다. 이번에는 땅을 파겠습니다.
---
~ bigtide_gun 4 0 1.12 0 0 1.05 dusk
[레프티 l, 리드 r]
레프티: 폐쇄기를 뺐다. 이제 빅타이드는 못 쏜다.
리드: 새 폐쇄기를 만들면요?
레프티: 깎는 데만 1년 반은 걸려. 그 전에 운하를 끝내자.
레프티(down): 내가 만든 것 중에 제일 잘 만든 대포야. 그래서 더 후회된다.
---
~ nomans_wall 4 0 1.12 0 0 1.05
@곳 노맨스타운 | 이틀 뒤
[에코 l, 뉴트 r]
에코: 278명이 돌아왔어. 22명은 끝까지 싸우겠다며 북쪽으로 떠났고.
뉴트: 왜 안 붙잡았어요?
에코: 여기는 떠나고 싶으면 떠나도 되는 마을이니까. 이름은 다 적어 뒀어.
뉴트: 저는 빵을 하나씩 줬어요. 배고프면 언제든지 돌아오라고요.
[헌터 l, 리드 r]
헌터: 저는 다시 빵 창고를 지키겠습니다. 페리가 먼저 와서 기다리고 있었습니다.
리드: 잘 돌아왔어요. 8월에는 운하 공사를 시작해요. 첫 삽은 하버스엔드에서 떠요!`,
  battle: {
    late: 0,
    look: 'harbor', ground: 'gw40', base: ',', music: 'harbor', item: 'breech', soft: 1, dmg: 0.9,
    map: [
      'WWWWWWWWWWWWWWWWWWWW',
      'W##,,,,####,,,,##WWW',
      ',,,,,,,####,,,,,,,,,',
      ',,2,,2,,,,,,2,,2,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',TTT,,,,,,,,,,,TTT,,',
      ',,,,,3,,,cc,,,3,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,h,,,,,,,,,h,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,111,,,,,,,,,',
      ',,,,,,,,111,,,,,,,,,'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'flint', 'lefty', 'newt'], pick: ['colt', 'tally', 'ember', 'joy', 'dash'], not: ['hunter'], n: 6 },
    foes: [['sandpiper', 'haven', '2', { name: '왼손잡이 도일', hpK: HP }], ['jackal', 'gunner', '2', { name: '수다쟁이 베크', hpK: HP }], ['sandpiper', 'haven', '2', { name: '늦잠꾸러기 핀', hpK: HP }], ['jackal', 'scout', '3', { name: '무릎 아픈 오슬로', hpK: HP }], ['badger', 'vet', '3', { name: '많이 먹는 라르스', hpK: HP }]],
    norm: [['cormorant', 'haven', '2', { name: '내기 좋아하는 그레그', hpK: HP }], ['boar', 'gunner', '3', { name: '목소리 큰 모나', hpK: HP }]],
    hard: [['sandpiper', 'haven', '3', { name: '잠 많은 로리', hpK: HP }], ['jackal', 'gunner', '2', { name: '손 큰 마르코', hpK: HP }]],
    props: [{ img: 'bigtide', x: 7, y: 0, w: 4, h: 3, tall: 1 }, { img: 'barracks', x: 1, y: 0, w: 2, h: 2 }, { img: 'barracks', x: 15, y: 0, w: 2, h: 2 }, { img: 'sandbags', x: 6, y: 3 }, { img: 'sandbags', x: 11, y: 3 }],
    setup(S, k) {
      const P = { reed: [9, 9], echo: [8, 10], flint: [10, 9], lefty: [9, 10], newt: [8, 9] }, Q = [[10, 10]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const h = k.foe(S, ['sandpiper', 'hunter', [9, 4], { id: 'hunt', name: '헌터', ai: 'hold', boss: 1, hpK: { story: 1.6, normal: 2, hard: 2.4 }[S.diff] }]); h.quiet = 1; S.plan = {}; S.last = {}; S.foil = 0;
    },
    rules: [
      { // 저쪽의 다음 할 일이 보인다. 노린 자리를 비우면 허를 찔려 다음 턴에 잘 맞는다
        turn: S => { for (const u of Kit.foes(S)) { u.arm0 = u.arm0 || u.arm; u.arm = Math.round(u.arm0 * (u.open === S.turn ? 0.75 : { story: 1.55, normal: 1.7, hard: 1.8 }[S.diff])); if (u.open === S.turn) u.focus = 5; } plan(S); for (const u of Kit.ours(S)) { const l = S.last[u.id]; for (const w of u.weapons) { if (w.acc0 == null) w.acc0 = w.acc || 0; w.acc = w.acc0 - (l && l.w === w.id && l.t >= S.turn - 1 ? { story: 35, normal: 45, hard: 55 }[S.diff] : 0); } } return []; },
        enemy: (S, u) => { const p = S.plan[u.id]; if (p === 0) return null; if (!p) return []; const t = Kit.get(S, p.id); if (t && Core.alive(t) && t.x === p.tx && t.y === p.ty) { u.lock = p.id; return null; } const ev = [], c = p.path && p.path[p.path.length - 1]; if (c && !Core.at(S, c.x, c.y) && p.path.length > 1) { u.x = c.x; u.y = c.y; ev.push({ t: 'move', id: u.id, path: p.path }); } u.open = S.turn + 1; S.foil++; ev.push({ t: 'pop', id: u.id, text: '헛쐈다', c: '#CFE3FF' }); if (Kit.once(S, 'foil1')) ev.push(...Kit.talk('*왼손잡이 도일: 어? 방금까지 거기 있었는데 어디 갔어?\n뉴트: 형이 어디를 쏠지 다 알거든요!\n리드: 헛쏜 기체는 다음 턴에 약해져요. 그때 공격해요!')); return ev; },
        fought: (S, res) => { const s = res.steps[0], a = Kit.get(S, s.a); if (a && a.side === 'p') S.last[a.id] = { w: s.w, t: S.turn }; return []; },
        marks: S => Kit.foes(S).filter(u => S.plan[u.id]).map(u => ({ kind: 'intent', x: u.x, y: u.y, tx: S.plan[u.id].tx, ty: S.plan[u.id].ty })),
        hud: S => [{ k: '멈춘 동료 기체', v: `${got(S)}/${goalN(S)}` }, { k: '헛쏘게 한 횟수', v: S.foil }] },
      Kit.R.parley({ hunt: { who: ['flint', 'reed'], label: '헌터를 설득한다', when: S => got(S) >= goalN(S), say: '플린트: 헌터, 그만하자. 아직 아무도 안 죽었어. 지금 멈추면 돼.\n헌터: …대포로 겁만 주면 아무도 안 죽이고 끝낼 수 있다고 들었습니다.\n플린트: 대포를 쏘면 사람이 죽어. 그건 네가 잘 알잖아.\n헌터: …맞습니다. 전원 사격 중지! 저부터 총을 내리겠습니다.', then: S => { S.flags.lay = 1; return Kit.foes(S).filter(u => u.id !== 'hunt').map(u => { u.calm = 1; return { t: 'pop', id: u.id, text: '총을 내렸다', c: '#F0BE3C' }; }); } } }),
      { check: S => S.flags.lay ? { win: 1 } : S.turn > LATE(S) ? { lose: '설득하기 전에 두 나라 군대가 도착했다' } : null, marks: S => got(S) >= goalN(S) && !S.flags.lay ? [{ kind: 'near', x: Kit.get(S, 'hunt').x, y: Kit.get(S, 'hunt').y }] : [] },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'haven', [3, 2], { name: '코 고는 테드', hpK: HP }], ['jackal', 'gunner', [15, 2], { name: '노래 잘하는 유리', hpK: HP }]], opt: 1, say: '*수다쟁이 베크: 뉴트 형! 왜 막아요? 한 달이면 전쟁이 끝난다니까요!\n뉴트: 나도 그 말을 믿었어! 그런데 몇 년을 싸워도 안 끝났어!' },
        5: { foes: [['cormorant', 'haven', [6, 2], { name: '페리의 분대장', hpK: HP }], ['badger', 'vet', [12, 2], { name: '장기 잘 두는 비요른', hpK: HP }]], opt: 1 } }),
    ],
    on: {
      2: `
에코: 저쪽도 우리 버릇을 알아. 같은 무기를 두 번 이어 쓰면 잘 안 맞아.
레프티: 그럼 무기를 번갈아 쓰면 되겠군.`,
      4: `
*늦잠꾸러기 핀: 플린트 선생님! 저는 선생님이랑 싸우기 싫어요!
플린트: 나도 싫어! 그러니까 빨리 기체에서 내려!`,
    },
    intro: S => `
에코: 화살표는 저쪽이 다음에 노리는 자리야. 같이 훈련해서 버릇을 다 알아.
리드: 그 자리를 비우면 헛쏘겠네요. 헛쏜 기체는 다음 턴에 약해져요.
플린트: 다치게 하지 마. 기체만 멈춰. 내일이면 같이 밥 먹을 사람들이야.
뉴트: 여러 대를 멈추면 헌터 씨도 말을 들어 줄 거예요. 대포 앞에 있어요!
리드: ${LATE(S)}턴이 지나면 두 나라 군대가 도착해요. 그 전에 끝내요!`,
    goal: S => got(S) >= goalN(S) ? ['플린트나 리드가 헌터를 설득한다', '헌터의 옆 칸에 서서 "헌터를 설득한다"를 고른다'] : [`동료 기체 ${goalN(S)}대를 멈춘다`, '화살표는 상대가 다음에 노리는 자리다. 상대는 평소에 단단하지만, 노린 자리를 비워 헛쏘게 하면 다음 턴에 약해진다. 우리도 같은 무기를 두 번 이어 쓰면 잘 안 맞는다. ' + LATE(S) + '턴 안에 끝낸다'],
    result: S => ({ parts: Math.min(6, 1 + Math.floor(S.foil / 2)), note: `동료들이 총을 내려놓았다. 헛쏘게 한 횟수 ${S.foil}` }),
    outro: `
헌터: 모두 총을 내렸습니다. 제가 틀렸습니다.
리드: 괜찮아요. 아무도 안 죽었잖아요.
레프티: 다들 대포에서 떨어져! 다시는 못 쏘게 만들 거다!`,
  },
});
}
