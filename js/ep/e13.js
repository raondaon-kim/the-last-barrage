// 13화 「빌린 이름」: 비가 와서 턴마다 진흙이 깊어진다. 판자를 깔며 보충병들과 버틴다
Kit.add(13, {
  title: '빌린 이름', en: 'Borrowed Names', when: '조약 89년 10월', where: '그레이마시 참호', thumb: 'trench_rain',
  mood: { before: 'night', after: 'night', prep: 'night' },
  before: `
= 조약 89년 10월 14일 : 그레이마시 전선, 순조롭게 전진 중. // 넉 달 동안 이백 미터
~ trench_rain 0 0 1.05 4 0 1.14 rain
<<ledger 보충병 인식표 대장
0711 | 베이커 | 만 18세
0712 | 달튼 | 만 19세
0713 | 로리 | 만 18세
0714 | 뉴트 파커 | 만 18세
0715 | 핀, 휴이, 샘, 오즈 | 만 18세
~ 위 여덟 명, 소대 배치 끝
>>

리드가 대장에 서명했다. 여덟 명이 왔다. 이름을 외우는 데 이틀이 걸렸다. 싸움은 사흘째에 있었다.
---
[뉴트 l, 리드 r]
뉴트: 중위님! 이 전쟁 금방 끝난대요!
리드: 누가 그래?
뉴트: 앞 부대에서요. 그 앞 부대에서 들었대요.
리드: 그 앞 부대는?
뉴트: 어, 거기는 이제 없대요.
---
[에코 l, 리드 r]
신병들 사이에 미신이 돌았다. 인식표를 바꿔 달면 죽음이 찾아왔다가 주소를 못 찾고 돌아간다는 것이다. 베이커의 표를 로리가 달고, 로리의 표를 샘이 달았다.

에코: 다시 바꾸라고 해.
리드: 했어. 바꿨대.
에코: 제대로?
리드: …한 번 더 바꿨을 수도 있어.
---
[엠버 l, 아이리스 r]
이등병 엠버 헤이즈는 서류에 서른다섯 살이라고 적었다. 마흔일곱이었다. 대피호 앞에 앉아서 신병들의 단추를 달아 주었다. 실이 모자라 한 사람에 한 색씩 썼다.

엠버: 이리 와 봐. 팔 들고. 그렇지. 너는 파란 실이다.
아이리스: 색이 다르면 규정에 걸린다.
엠버: 우리 토비도 단추를 그렇게 씹어 놔. 실이 남아나질 않아.
아이리스: …토비가 누군가.
엠버: 아들. 솔트필드에 있어.

아이리스는 바늘에 실을 꿰어 건넸다. 저격수라 한 번에 꿰었다. 두 사람은 그날부터 옆자리를 썼다. 리드는 대피호 입구에서 그 말을 다 들었다. 토비 헤이즈는 에코의 공책 스물한 번째 줄이었다.
---
[이든 l, 그랜트 r]
종군 기자가 참호에 와 있었다. 이든 할로. 인식표 이야기를 기사로 쓰고 싶다고 했다. 그랜트가 국을 들고 가다가 멈추었다.

이든: 무섭지 않으세요? 저는 무서운데요.
뉴트: 하나도요! 금방 끝난대요!
이든: …원사님은 저한테 하실 말씀 없어요?
그랜트: 식기 전에 드십시오, 기자님.

그랜트의 성도 할로였다.`,
  after: `
~ trench_rain 4 0 1.14 0 0 1.05 rain
버텼다. 여덟 명이 모두 제 발로 참호에 돌아왔다. 리드는 두 번 세었다.

한 시간 뒤에 포격이 있었다. 겨냥하고 쏜 것이 아니라 남은 포탄을 버리듯 쏜 것이었다. 스물두 발이었다. 여덟 가운데 일곱이 대피호에 들어가 있었다.

[뉴트:down l]
뉴트는 바깥에 있었다. 단추가 떨어져서 엠버를 찾으러 나온 참이었다. 손에 노란 실이 감겨 있었다.

뉴트(down): 저 방금 나왔는데요. 방금요.
---
~ lamp_room_bare 0 0 1.05 3 0 1.12
[에코 l, 리드 r]
인식표는 일곱 개를 다 찾았다. 그래서 더 알 수가 없었다. 베이커의 표를 단 사람은 베이커가 아니었다. 로리의 표도, 샘의 표도 그랬다.

에코: 이름을 잘못 부르면 집에 다른 편지가 가.
리드: 뉴트한테 물어볼까. 누가 누구랑 바꿨는지.
에코: 물었어. 네 번 바꿨대.
---
~ buttons 0 0 1.05 0 0 1.14
^ k13a wide 50 55 1.05
[엠버:down l, 에코 r]
새벽 두 시에 엠버가 왔다. 등을 하나 들고 앉더니, 옷깃을 뒤집어 단추를 하나씩 보았다.

엠버(down): 이건 파란 실. 베이커야. 왼손잡이라 셋째 단추가 닳았어.
에코: 베이커. …불리는 이름은요?
엠버(down): 비스킷. 단것만 먹는다고.
---
[엠버:down l, 에코 r]
빨간 실은 달튼이었다. 초록은 로리, 흰색은 핀. 에코가 받아 적었다. 이름을 찾은 사람 앞에 표를 하나씩 돌려놓았다. 일곱 개가 제자리에 놓이는 데 네 시간이 걸렸다.

문가에서 아이리스가 등을 들고 있었다. 팔이 떨릴 때가 되었는데 내리지 않았다.
---
[이든 l, 그랜트 r]
이든은 기사를 쓰지 않았다. 종이를 접어 주머니에 넣고, 그랜트가 놓고 간 국을 먹었다. 다 식어 있었다. 끝까지 먹었다.

[뉴트:down l, 리드 r]
아침에 뉴트가 줄 맨 앞에 섰다. 줄은 한 명이었다.

리드: 뉴트 파커.
뉴트(down): 네.
리드: 표는 네 거야?
뉴트(down): 네. 제 거예요. 이제요.

[]
엠버가 뉴트의 단추를 달았다. 매듭을 두 번 묶었다. 하나가 남아서 리드의 소매에도 달아 주었다. 색이 하나만 달랐다.`,
  battle: {
    look: 'trench', ground: 'g13', base: 'm', music: 'night', item: 'button', wind: 0,
    map: [
      'mommmmmmmommmmmmmmom',
      'mmmmmommmmmmmommm4mm',
      'mmmmmmmmmmommmmmmmm4',
      'TTTTTmmmmmmmmmmomm4m',
      'm1mmTTTmmommmmmmmmmm',
      '1m_1mmTTmmmmmmmommm4',
      'm1__mmmTmmmommmmmm4m',
      '1m_1mmTTmmmmmmmmmmmm',
      'm1mmTTTmmmmmmmommm4m',
      'TTTTTmmmmommmmmmmmmm',
      'mmmmmmmommmmmmmmo4mm',
      'mommmmmmmmmommmmmmmm'],
    party: { must: ['reed', 'echo', 'grant', 'ember', 'newt'], pick: ['iris', 'dash', 'basil'], n: 6 },
    foes: [['badger', 'scout', '4'], ['badger', 'scout', '4'], ['badger', 'scout', '4'], ['boar', 'gunner', [18, 5], { ai: 'hold' }]],
    hard: [['badger', 'scout', '4']],
    props: [{ img: 'sandbags', x: 5, y: 4, w: 1, h: 1 }, { img: 'sandbags', x: 7, y: 5, w: 1, h: 1 }, { img: 'sandbags', x: 7, y: 7, w: 1, h: 1 }, { img: 'sandbags', x: 5, y: 8, w: 1, h: 1 }, { img: 'wire', x: 10, y: 3, w: 1, h: 1, flat: 1 }, { img: 'wire', x: 10, y: 9, w: 1, h: 1, flat: 1 }, { img: 'stump', x: 13, y: 6, w: 1, h: 1, flat: 1 }],
    preload: ['plankway'],
    setup(S, k) { S.sink = (u, x, y) => u.side !== 'e' && 'mo'.includes(S.terr[y][x]) ? Math.min(3, Math.floor(S.turn / 2)) : 0;
      ['베이커', '로리', '샘'].forEach((n, i) => { const u = k.spawn(S, 'rec' + i, 'haven', 'sandpiper', 'p', 4, 5 + i, { hpK: 0.75 }); u.name = n; u.guest = 1; u.real = ['로리', '샘', '베이커'][i]; }); },
    rules: [
      Kit.R.survive(7),
      Kit.R.waves({ 2: { foes: [['badger', 'scout', '4'], ['badger', 'scout', '4']], say: `뉴트: 저쪽은 안 빠지는데요? 왜 우리만 빠져요?\n그랜트: 저쪽은 파고 다닙니다. 우리는 걷습니다.` }, 4: { foes: [['wolverine', 'nighter', '4'], ['badger', 'scout', '4'], ['badger', 'scout', '4']], hard: [['wolverine', 'nighter', '4']], say: `*에코: 비가 더 와. 다음 턴부터 한 걸음도 비싸.\n리드: 판자 위로 다녀. 판자 없으면 깔고.` }, 6: { foes: [['badger', 'scout', '4'], ['wolverine', 'nighter', '4']], say: `뉴트: 금방 끝난대요! 거의요! 거의 다요!` } }),
      { // 판자: 서 있는 자리와 앞뒤 두 칸에 깐다. 판자 위에서는 빠지지 않는다
        menu: (S, u) => 'mo'.includes(S.terr[u.y][u.x]) ? [{ id: 'plank', label: '판자를 깐다', desc: '서 있는 자리와 좌우 두 칸. 그 위에서는 빠지지 않는다', ico: 'ladder' }] : [],
        act: (S, u, id) => { if (id !== 'plank') return null; const c = []; for (let i = -1; i <= 2; i++) if (Kit.inside(S, u.x + i, u.y) && 'mo'.includes(S.terr[u.y][u.x + i])) { S.terr[u.y][u.x + i] = '='; c.push({ x: u.x + i, y: u.y }); } S.flags.planks = (S.flags.planks || 0) + c.length; return [{ t: 'terr', cells: c, sound: 'heavy' }, ...(Kit.once(S, 'pk') ? Kit.talk('엠버: 그렇지. 발밑부터. 싸움은 그다음이야.') : [])]; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && String(s.d).startsWith('rec')) { const d = Kit.get(S, s.d); S.flags.fell = (S.flags.fell || 0) + 1; ev.push(...Kit.talk([`${d.name}: 기체 버립니다! 저 괜찮아요! 어, 저 ${d.real}예요!`, `*에코: 방금 누구야? 인식표가 달라.\n${d.name}: 바꿨어요! 헤엄쳐 갈게요!`, `엠버: 걸어서 돌아와! 단추 떨어뜨리지 말고!`][(S.flags.fell - 1) % 3])); } return ev; },
        hud: S => [{ k: '진흙', v: ['발목', '발목', '정강이', '정강이', '무릎', '무릎', '허리', '허리'][Math.min(7, S.turn - 1)] }] },
    ],
    on: { 3: `로리: 중위님, 저 베이커 아니고 로리예요.\n리드: 인식표가 베이커잖아.\n로리: 그러니까 안 죽는 거예요.`, 5: `엠버: 누가 단추 잃어버렸니. 여기 하나 떠 있다.\n그랜트: 끝나고 국 있습니다. 끝날 때까지만 서 있으십시오.` },
    intro: `
*에코: 비가 계속 와. 턴마다 더 깊이 빠져.
엠버: 판자를 깔고 다녀. 애들 발 젖는다.
뉴트: 이거 금방 끝난대요!
리드: 일곱 턴. 일곱 턴만 서 있으면 교대다. …이름이 뭐라고? 아니, 진짜 이름.`,
    goal: ['일곱 턴을 버틴다', '진흙은 턴마다 깊어진다. 판자를 깔면 그 위에서는 빠지지 않는다'],
    result: S => ({ parts: S.flags.fell ? 0 : 4, note: '여덟 명이 모두 참호로 돌아왔다' }),
    outro: `*에코: 물러났어. 여덟 명 다 응답해.\n뉴트: 거봐요! 금방 끝난다니까요!\n그랜트: 대피호로 가십시오. 국이 있습니다.\n리드: …다 있네. 다 있어.`,
  },
});
