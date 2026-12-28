// 물길 40화 「이길 수 있는데」: 상대는 어제까지의 동료다. 다음에 할 일이 미리 보인다. 저쪽에게도 우리 버릇이 보인다
{
const got = S => S.units.filter(u => u.side === 'e' && u.id !== 'hunt' && (u.hp <= 0 || u.gone)).length, goalN = S => ({ story: 4, normal: 7, hard: 9 }[S.diff]);
const plan = S => { S.plan = {}; for (const u of Kit.foes(S)) { u.lock = null; if (u.stun) continue; const p = Core.aiPlan(S, u); if (!p) continue; if (p.target) { const t = Kit.get(S, p.target); S.plan[u.id] = { id: t.id, tx: t.x, ty: t.y, path: p.path, w: p.w }; } else S.plan[u.id] = 0; } };
const HP = 1.5;
Kit.add('w40', {
  title: '이길 수 있는데', en: 'We Could Win', when: '조약 98년 5월', where: '빅타이드 포대', thumb: 'bigtide_gun',
  mood: { before: 'route_w', after: 'elegy', prep: 'route_w' },
  before: `
= 조약 98년 5월 17일 : 노맨스타운, 오늘은 읽을 사람이 없음. // 확성기에서 바람 소리만 났음
~ nomans_wall 0 0 1.05 4 0 1.12
벽에 종이가 붙었다. 규칙은 열네 개까지 늘어 있었는데 종이는 그 위에 붙었다. 서명이 삼백 개였다. 엄지 도장이 스물두 개 섞여 있었다.

<<letter 노맨스타운 병사 삼백 명의 탄원서
우리에게는 걷는 콜로서스가 열여섯 대 있습니다. 두 나라에는 없습니다.
빅타이드는 지키는 사람이 마흔 명입니다.
한 달이면 두 나라를 다 이깁니다. **그러면 정말로 끝납니다.**
물길도 우리가 정한 데로 낼 수 있습니다. 아무도 허락받으러 다니지 않아도 됩니다.
~ 이기고 나서 총을 버리겠습니다
>>
---
[뉴트 l, 리드 r]
리드는 그 종이를 네 번 읽었다. 틀린 말을 찾고 있었다. 맞춤법은 두 군데 틀렸다. 다른 데는 틀린 말이 없었다.

뉴트: 재판관님. 저도 어젯밤에 반쯤 서명할 뻔했어요. 한 달이래요. 금방 끝난대요.
리드: …그 말, 뉴트가 하던 말이잖아요.
뉴트: 네. 그래서 안 했어요. 제가 그 말 믿고 몇 년 있었는지 아니까요.
---
^ w40a wide 50 50 1.03
[플린트 l, 에코 r]
그날 밤 삼백 명이 나갔다. 총을 벽에서 도로 가져갔다. 벽에 못 자국 삼백 개가 남았다. 새벽에 빅타이드 쪽에서 전화가 왔다. 포대를 접수했다고 했다. 다친 사람은 없다고 했다. 목소리는 헌터였다.

에코: 헌터야. 페리네 창고 불침번 표가 비었더라.
플린트: 걔가? 걔는 파리도 못 쏘는데.
에코: 그래서 갔을 거야. 아무도 안 쏘고 끝낼 수 있다고 적혀 있었으니까.
---
[레프티 l, 리드 r]
레프티가 연장 가방을 멨다. 자기가 부은 대포라 길을 안다고 했다. 포문은 두 개, 폐쇄기는 하나. 폐쇄기가 없으면 저것은 그냥 큰 관이라고 했다.

리드: 다들 우리 편이에요. 저쪽도요. 부순 다음에 태워서 와야 해요. 집으로요.
플린트: 한 가지만 묻자. 너는 안 흔들렸어?
리드: 이따가 말할게요.

걸어서 이틀이었다. 우리는 서로의 걸음 소리를 알았다. 저쪽도 알 것이다. 어느 쪽 무릎이 삐걱거리는지 안다. 누가 왼쪽부터 쏘는지, 누가 겁이 나면 말이 많아지는지도 안다. 다 가르쳐 준 것이다. 같이 먹으면서.`,
  after: `
~ bigtide_gun 0 0 1.05 4 0 1.12 dusk
[플린트 l]
플린트는 총을 땅에 놓고 걸어 들어갔다. 삼백 명이 흉벽 위에 앉아 있었다. 플린트가 선생이었던 사람이 그 가운데 열한 명이었다. 받아쓰기를 했던 사람들이다.

플린트: 나는 명령을 어겨서 도망친 게 아니야. 다들 그렇게 알더라. 아니야. 쏘라고 해서 쐈어. 쏘고 나서 도망쳤어.
플린트: 스물한 명이 부모가 없어진 다음에. 그러고 나서 책가방을 사 줬어.

아무도 말하지 않았다. 파도 소리가 났다.

플린트: 너희는 순서를 바꿔. 도망을 먼저 쳐. 쏘는 건, 그다음에 생각해. 생각해 보면 안 하게 돼. …받아쓰기는 여기까지.
---
^ w40b wide 50 50 1.04
[리드 l, 헌터:down r]
리드는 하려던 말이 있어서 앞으로 나갔다. 목소리가 작아서 뒤에서는 안 들렸다. 헌터가 따라 말해 주었다.

리드: 저도 읽었어요. 네 번이요. 두 번째 읽을 때는, 맞다고 생각했어요. 우리가 이기면 되잖아요. 우리는 착하니까요.
리드: 세 번째 읽을 때 생각났어요. 그 말, 전에 들었어요. 웨이트가 했어요. 지금 아끼면 나중에 더 살릴 수 있다고요. 그 사람도 틀린 말은 안 해요.
리드: 네 번째는… 그냥 읽었어요. 어떻게 해야 할지 저도 잘 몰라요. 집에 갈까요?

[헌터:down l]
헌터가 먼저 총을 내려놓았다. 하얀 깃발의 밤에 첫 발을 쏜 사람이다. 첫 번째로 내려놓는 사람이 되는 데 여덟 해가 걸렸다. 총은 소리 없이 놓였다. 그다음 사람은 소리를 냈다. 그 소리가 길게 이어졌다.
---
~ bigtide_gun 4 0 1.12 0 0 1.05 dusk
[레프티:down l]
레프티는 빅타이드의 포신을 쓸어 보고 있었다. 오른손으로 만지고, 왼손이 있던 자리로도 만졌다. 열 해 전 겨울에 부은 쇠다. 그때 레프티는 이것이 세상에서 제일 잘 만든 물건이라고 생각했다. 지금도 그렇게 생각한다.

레프티: 그놈 참 잘 빠졌어. 흠이 하나도 없어. 흠이 하나라도 있었으면, 내가 덜 미웠을 텐데.

레프티는 폐쇄기를 뺐다. 아기만 한 쇳덩이였다. 외투로 싸서 품에 안았다.
---
~ salt_road 0 0 1.05 4 0 1.12
[뉴트 l, 에코 r]
삼백 명 가운데 스물두 명은 돌아오지 않고 북쪽으로 갔다. 붙잡지 않았다. 뉴트가 빵 스물두 덩이를 쥐여 주었다. 배가 고프면 말하는 것이 규칙이라고 했다.

에코는 떠나는 사람의 이름을 물어 공책에 적었다. 죽은 사람의 칸이 아니었다. 새 장을 폈다. 제목을 한참 생각하다가 "간 사람"이라고 썼다.

확성기는 이틀 만에 다시 켜졌다. 헌터가 읽었다. 읽을 것은 많지 않았다. 창고 앞에 의자 두 개가 놓였고, 하나에는 페리가 먼저 앉아 있었다.`,
  battle: {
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
    foes: [['sandpiper', 'haven', '2', { name: '왼쪽부터 쏘는 도일', hpK: HP }], ['jackal', 'gunner', '2', { name: '말 많은 베크', hpK: HP }], ['sandpiper', 'haven', '2', { name: '늦잠 자는 핀', hpK: HP }], ['jackal', 'scout', '3', { name: '무릎 나쁜 오슬로', hpK: HP }], ['badger', 'vet', '3', { name: '국 두 그릇 라르스', hpK: HP }]],
    hard: [['cormorant', 'haven', '2', { name: '내기 좋아하는 그레그', hpK: HP }], ['boar', 'gunner', '3', { name: '큰 소리 치는 모나', hpK: HP }]],
    props: [{ img: 'bigtide', x: 7, y: 0, w: 4, h: 3, tall: 1 }, { img: 'barracks', x: 1, y: 0, w: 2, h: 2 }, { img: 'barracks', x: 15, y: 0, w: 2, h: 2 }, { img: 'sandbags', x: 6, y: 3 }, { img: 'sandbags', x: 11, y: 3 }],
    setup(S, k) {
      const P = { reed: [9, 9], echo: [8, 10], flint: [10, 9], lefty: [9, 10], newt: [8, 9] }, Q = [[10, 10]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const h = k.foe(S, ['sandpiper', 'hunter', [9, 4], { id: 'hunt', name: '헌터', ai: 'hold', boss: 1, hpK: { story: 1.6, normal: 2, hard: 2.4 }[S.diff] }]); h.quiet = 1; S.plan = {}; S.last = {}; S.foil = 0;
    },
    rules: [
      { // 저쪽의 다음 할 일이 보인다. 노린 자리를 비우면 허를 찔려 다음 턴에 잘 맞는다
        turn: S => { for (const u of Kit.foes(S)) { u.arm0 = u.arm0 || u.arm; u.arm = Math.round(u.arm0 * (u.open === S.turn ? 0.75 : 1.55)); if (u.open === S.turn) u.focus = 5; } plan(S); for (const u of Kit.ours(S)) { const l = S.last[u.id]; for (const w of u.weapons) { if (w.acc0 == null) w.acc0 = w.acc || 0; w.acc = w.acc0 - (l && l.w === w.id && l.t >= S.turn - 1 ? 35 : 0); } } return []; },
        enemy: (S, u) => { const p = S.plan[u.id]; if (p === 0) return null; if (!p) return []; const t = Kit.get(S, p.id); if (t && Core.alive(t) && t.x === p.tx && t.y === p.ty) { u.lock = p.id; return null; } const ev = [], c = p.path && p.path[p.path.length - 1]; if (c && !Core.at(S, c.x, c.y) && p.path.length > 1) { u.x = c.x; u.y = c.y; ev.push({ t: 'move', id: u.id, path: p.path }); } u.open = S.turn + 1; S.foil++; ev.push({ t: 'pop', id: u.id, text: '빈자리를 쐈다', c: '#CFE3FF' }); if (Kit.once(S, 'foil1')) ev.push(...Kit.talk('*왼쪽부터 쏘는 도일: 어? 방금까지 거기 있었잖아!\n뉴트: 형이 왼쪽부터 쏘는 거 다 알거든요!\n리드: 자리를 비우면 저쪽이 흔들려요. 그때 붙어요.')); return ev; },
        fought: (S, res) => { const s = res.steps[0], a = Kit.get(S, s.a); if (a && a.side === 'p') S.last[a.id] = { w: s.w, t: S.turn }; return []; },
        marks: S => Kit.foes(S).filter(u => S.plan[u.id]).map(u => ({ kind: 'intent', x: u.x, y: u.y, tx: S.plan[u.id].tx, ty: S.plan[u.id].ty })),
        hud: S => [{ k: '붙잡은 동료', v: `${got(S)}/${goalN(S)}` }, { k: '허를 찌른 횟수', v: S.foil }] },
      Kit.R.parley({ hunt: { who: ['flint', 'reed'], label: '헌터에게 말을 건다', when: S => got(S) >= goalN(S), say: '플린트: 헌터. 불침번 표에 네 이름 비었더라.\n헌터: …아무도 안 쏘고 끝낼 수 있다고 했습니다.\n플린트: 그럼 지금 끝내면 되겠네. 아직 아무도 안 죽었잖아. 지금이 제일 적게 틀린 데야.\n헌터: 사격 중지. 다들, 총구 내려요. 제가 먼저 내리겠습니다.', then: S => { S.flags.lay = 1; return Kit.foes(S).filter(u => u.id !== 'hunt').map(u => { u.calm = 1; return { t: 'pop', id: u.id, text: '총을 내렸다', c: '#F0BE3C' }; }); } } }),
      { check: S => S.flags.lay ? { win: 1 } : S.turn > 14 ? { lose: '두 나라의 군대가 포성을 듣고 왔다' } : null, marks: S => got(S) >= goalN(S) && !S.flags.lay ? [{ kind: 'near', x: Kit.get(S, 'hunt').x, y: Kit.get(S, 'hunt').y }] : [] },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'haven', [3, 2], { name: '코 고는 테드', hpK: HP }], ['jackal', 'gunner', [15, 2], { name: '노래 잘하는 유리', hpK: HP }]], opt: 1, say: '*말 많은 베크: 뉴트 형! 우리가 맞잖아요! 한 달이면 되잖아요!\n뉴트: 맞는 것 같지! 나도 그래! 그래서 무서운 거야!' },
        5: { foes: [['cormorant', 'haven', [6, 2], { name: '페리네 분대장', hpK: HP }], ['badger', 'vet', [12, 2], { name: '장기 잘 두는 할보르', hpK: HP }]], opt: 1 } }),
    ],
    on: {
      2: `
에코: 다들 버릇이 있어. 저쪽도 우리 버릇을 알아. 같은 무기를 두 번 이어 쓰면 읽혀.
레프티: 그럼 번갈아 두드려야지. 망치질이 원래 그래.`,
      4: `
*늦잠 자는 핀: 플린트 선생님! 받아쓰기 숙제 아직 안 했어요!
플린트: 그럼 왜 여기 있어! 내려와서 해!`,
    },
    intro: `
에코: 화살표가 저쪽이 노리는 자리야. 어제까지 같이 훈련했잖아. 뻔히 보여.
리드: 그 자리를 비우면 되겠네요. 헛쏘고 나면 빈틈이 생길 거예요.
뉴트: 저쪽도 우리가 뭐 할지 아는 거죠? 이거, 오래 걸리겠는데요.
플린트: 다치게 하지 마. 내일 아침에 같은 솥에서 밥 먹을 애들이야.`,
    goal: S => got(S) >= goalN(S) ? ['플린트나 리드가 헌터에게 걸어가 말을 건다', '헌터의 옆 칸에 선다'] : [`동료를 ${goalN(S)}명 붙잡는다`, '화살표는 상대가 다음에 노리는 자리다. 버릇을 아는 사이라 정면에서는 잘 막는다. 노린 자리를 비우면 허를 찔려 다음 턴에 약해진다. 우리도 같은 무기를 두 번 이어 쓰면 잘 안 맞는다'],
    result: S => ({ parts: Math.min(6, 1 + Math.floor(S.foil / 2)), note: `허를 찌른 횟수 ${S.foil}` }),
    outro: `
헌터: …여덟 해 전에 이 순서로 했어야 했습니다.
레프티: 다들 포신에서 떨어져. 이놈 이빨 뽑는다.`,
  },
});
}
