// 11화 「훈장의 날」: 실탄이 없는 의장대. 축포와 깃대와 물탱크로 버티다가 넷째 턴에 이그렛에 오른다
Kit.add(11, {
  title: '훈장의 날', en: 'Medal Day', when: '조약 89년 3월', where: '수도 헤이븐포트', thumb: 'capital_day',
  mood: { before: 'field', after: 'elegy', prep: 'field' },
  before: `
= 조약 89년 3월 9일 : 솔트필드의 세 영웅, 오늘 한자리에. 시민은 작은 깃발을 지참할 것. // 비가 와도 진행함
~ capital_day 0 0 1.04 4 0 1.12
<<newspaper 헤이븐 타임스
* 세 영웅, 다시 만나다
솔트필드에서 살아남은 세 사람이 오늘 그랜드 버라지 광장에서 훈장을 받는다.
위트록 중위 : 마을을 끝까지 지켰다. | 린 중위 : 적의 암호를 풀었다.
**스털링 중위 : 동료를 먼저 보내고 혼자 남았다.**
~ 사진 속 인물은 실제와 다를 수 있음
>>

[에코 l, 리드 r]
마을은 구덩이 열한 개가 되었고, 암호는 풀어 본 적이 없었다. 에코는 셋째 줄만 세 번 읽었다.

리드: 체이스가 살아 있대.
에코: 읽었어.
리드: 병원에 있었대. 여섯 달.
에코: 읽었다고.
---
에코가 공책을 폈다. 이름이 마흔다섯 줄이었다. 아홉째 줄에 자를 대고 선을 그었다. 여섯 달을 외운 이름이라 지우는 데도 시간이 걸렸다.

에코: 마흔넷.
---
~ museum_plover 0 0 1.1 5 0 1.02
[그랜트 l, 리드 r]
노란 플로버는 박물관에 있었다. 둘레에 밧줄을 쳤고, "만지지 마시오"라고 적혀 있었다. 식당 문짝에는 "실전용 특수 장갑"이라는 안내판이 붙었다.

그랜트: 국 이름이 아직 적혀 있습니다.
리드: 저 국 맛있었는데요.
그랜트: 짰습니다.
---
~ capital_day 4 0 1.12 0 0 1.04
[체이스 l, 리드 r]
체이스는 단상 위에 서 있었다. 머리를 짧게 깎았고 군복이 몸에 꼭 맞았다. 리드는 계단에서 한 번 발을 헛디뎠다.

체이스: 이번엔 내가 먼저 왔네, 위트록. 안 그래?
리드: …너, 나한테 먼저 가라고 했잖아.
체이스: 내가?
리드: 무전으로. "먼저 가"라고. 그래서 갔어.

체이스는 대답하기 전에 뒤를 보았다. 뒤에는 부관이 서 있었다.

[체이스:down l, 퀼 r]
퀼: 기록상으로는 "먼저 가"입니다. 잡음이 있었습니다만.
체이스(down): …그래. 그랬지.
---
[바질 l, 에코 r]
광장 구석에서 새 취사병이 국을 떠 주고 있었다. 이름은 바질이었다. 의장에게 한 국자, 청소부에게 한 국자를 주었다. 의장이 더 달라고 하자 줄을 가리켰다.

바질: 간은 맞아?
에코: 네.
바질: 영웅이라고 고기 더 주는 거 없어. 다 똑같아.`,
  after: `
~ capital_day 0 0 1.1 0 -4 1.02
습격대는 열여섯 명이었다. 빵 배달차로 들어왔다. 광장의 시민들은 끝까지 행사인 줄 알고 깃발을 흔들었다.

[몬트로즈 l, 리드 r]
연기가 가시자 의장 몬트로즈가 훈장을 걸어 주었다. 준비한 원고를 처음부터 끝까지 읽었다. 십이 분이 걸렸다.

몬트로즈: 어느 나라의 봄이 이보다 노랗겠습니까, 여러분!
리드: 저, 저 뒤에 아직 불이…
몬트로즈: 웃게. 찍고 있네.
---
^ k11a wide 50 50 1
[메이슨 l, 리드 r]
이그렛을 만든 사람은 메이슨이라고 했다. 열쇠를 주는데 리드의 가슴께를 보고 있었다. 훈장이 아니라 그 옆의 이름표였다.

메이슨: 솔트필드에… 계셨다고요.
리드: 네.
메이슨: 시운전을 거기서… 아닙니다. 아무것도.
---
~ hq_lobby 0 0 1.08 3 0 1.02
[웨이트 l, 리드 r]
참모총장 웨이트는 손이 따뜻했다. 두 손으로 리드의 손을 잡고 오래 놓지 않았다.

웨이트: 그날 새벽 당번이었다지. 고생 많았네.

그날 새벽 당번은 레인이었다. 리드가 바꿔 달라고 했다. 공식 당번표에는 바꾸기 전 이름이 적혀 있었다.

리드: …네.
웨이트: 혹시 무전에서 들은 것이 있으면 나에게 먼저 말하게. 언제든.
---
[에코 l, 리드 r]
에코는 두 걸음 뒤에 서 있었다. 통신 장교는 귀가 밝다.

에코: 아까 총장님이 뭐래?
리드: 고생했대.
에코: …그래.
---
~ dam_top 0 0 1.12 0 -5 1.02
[탤리 l]
탤리는 버라지 위에 올라갔다. 태어나서 처음 보는 바다였다. 열아홉 해 동안 날마다 불을 켜 준 바다이기도 했다.

^ k11b wide 50 40 1.04
회색이었다. 생각보다 시끄러웠다. 수평선까지 몇 킬로미터인지 계산하다가 그만두었다. 소매에 보리 냄새가 남아 있었다.

탤리: 배가 한 척 가요. 불도 안 켰는데.

[]
그 주 내내 탤리는 편지를 썼다. "할아버지, 바다는 봤어요." 다음 줄이 비어 있었다. 떠나는 날 아침에 채웠다.

"우리 등대가 더 높아요."`,
  battle: {
    look: 'city', ground: 'g11', base: 'f', music: 'fight', item: 'medal',
    map: [
      '##ffffffffffffff##',
      '#ffffffffffffffff#',
      'ffffffffffffffffff',
      'ffff.ffffffffffff4',
      'fffff..fffffffffff',
      'ff1fffffffffffffff',
      'f1ff1fffffffffffff',
      'ff1fffffffffffffff',
      'fffffffffffffffff4',
      'ffffffffffffffffff',
      '#ffffffffffffffff#',
      '##ffffffffffffff##'],
    party: { must: ['reed', 'echo', 'grant', 'chase', 'basil'], pick: ['tally', 'iris'], n: 5 },
    foes: [['jackal', 'scout', [16, 2]], ['jackal', 'scout', [16, 9]], ['jackal', 'scout', [14, 5]], ['badger', 'scout', [17, 6]]],
    hard: [['jackal', 'scout', [15, 7]]],
    props: [{ img: 'streetlamp', x: 7, y: 1, w: 1, h: 1 }, { img: 'streetlamp', x: 13, y: 1, w: 1, h: 1 }, { img: 'streetlamp', x: 7, y: 10, w: 1, h: 1 }, { img: 'streetlamp', x: 13, y: 10, w: 1, h: 1 }],
    preload: ['stage', 'barrel', 'column', 'stall'],
    setup: (S, k) => { // 의장용: 총은 멋으로 달려 있다. 리드는 흰 칠을 한 훈련기를 탄다
      const r = k.get(S, 'reed'); k.C && Kit.ride(S, r, 'plover_paint'); for (const u of S.units) if (u.side === 'p' && u.id !== 'basil') for (const w of u.weapons) if (w.type === 'shoot') { w.left = 0; w.ammo = w.ammo || 1; }
      const s = k.spawn(S, 'stand', 'none', 'hall', 'n', 1, 4, { hpK: 0.8 }); s.name = '귀빈석'; s.prop = 'stage';
    },
    rules: [
      Kit.R.keep('stand', '귀빈석이 무너졌다', { hud: '귀빈석' }),
      Kit.R.tool([[6, 3, '축포'], [6, 8, '축포'], [11, 2, '축포']], { id: 'salute', label: '축포를 쏜다', desc: '세 칸 안의 적이 한 턴 멈춘다', ico: 'flare', use: (S, h) => { const v = Kit.near(S, h, 3, 'e'); for (const e of v) { e.stun = 1; Core.addWill(e, -10); } return [{ t: 'shake', ms: 300 }, { t: 'sound', id: 'heavy' }, ...v.flatMap(e => [{ t: 'pop', id: e.id, text: '깜짝', c: '#FFE28A' }]), ...Kit.talk(v.length ? ['그랜트: 솜과 화약뿐입니다. 그래도 놀랍니다.', '체이스: 스물한 발 가운데 한 발 썼어. 안 그래?', '에코: 관람석에서 손뼉 치는데.'][(S.flags.use_salute - 1) % 3] : '바질: 아무도 없는 데다 쏘면 비둘기만 놀라.')]; } }),
      Kit.R.tool([[9, 4, '깃대'], [9, 7, '깃대'], [13, 6, '깃대']], { id: 'pole', label: '깃대를 넘어뜨린다', desc: '동쪽 네 칸을 쓸어 넘긴다', ico: 'hatch', use: (S, h) => { const v = S.units.filter(e => e.side === 'e' && Core.alive(e) && Math.abs(e.y - h.y) <= 1 && e.x > h.x && e.x <= h.x + 4); return [{ t: 'shake', ms: 420 }, { t: 'sound', id: 'heavy' }, ...v.flatMap(e => Kit.hurt(S, e, e.boss ? 0.2 : 0.55)), ...Kit.talk(v.length ? ['체이스: 국기를 저렇게 써도 되나?\n리드: 나중에 다시 세울게!', '그랜트: 원래 그러라고 무거운 겁니다.', '에코: 하나 더 남았어.'][(S.flags.use_pole - 1) % 3] : '리드: 어, 너무 빨랐다.')]; } }),
      { // 넷째 턴: 덮개 밑의 새 기체
        turn: S => { const r = Kit.get(S, 'reed'); if (S.turn === 4 && Kit.once(S, 'egret')) { Kit.ride(S, r, 'egret'); r.hp = r.mhp; S.flags.egret = 1; for (const u of S.units) if (u.side === 'p') for (const w of u.weapons) if (w.ammo > 1) w.left = w.ammo; return [...Kit.talk(`메이슨: 저기, 저 덮개 밑에… 움직이는 게 하나 있습니다. 진짜로 쏘는 것이요.\n리드: 타도 돼요?\n메이슨: 오늘 드리려던 겁니다. 열쇠가… 아, 여기.\n리드: 다리가 길어. 땅이 멀어!`), { t: 'sound', id: 'heavy' }, { t: 'join', id: 'reed' }, { t: 'banner', text: '이그렛', sub: '실탄도 왔다. 이제 총을 쏠 수 있다' }]; } return []; } },
      Kit.R.waves({ 3: { foes: [['jackal', 'scout', '4'], ['badger', 'scout', '4']], say: `*퀼: 빵 배달차가 한 대 더 있습니다. 기록에 없는 차입니다.\n바질: 빵은 내가 다 받았는데.` }, 5: { foes: [['boar_boss', 'commander', [17, 5], { id: 'cap', boss: 1, name: '습격대장' }], ['jackal', 'scout', [17, 3]], ['jackal', 'scout', [17, 8]]], hard: [['badger', 'scout', [17, 6]]], say: `습격대장: 표적은 귀빈석이다. 구경꾼은 비켜 가라.\n*몬트로즈: 여러분, 이것은… 예정에 있던 순서입니다!` } }),
      Kit.R.rout({ after: 5 }),
      { hud: S => S.flags.egret ? [] : [{ k: '실탄', v: '없음' }] },
    ],
    on: { 2: `체이스: 진짜 총이면 벌써 끝났어, 위트록. 안 그래?\n리드: 네 것도 가짜잖아.\n체이스: 그러니까 하는 말이야.`, 6: `체이스: 그거 새 기체지? 다음엔 나도 그거 탄다.\n에코: 둘 다 앞 봐.` },
    intro: `
체이스: 의장용이라 총이 비었어. 때리는 건 되지만.
그랜트: 축포가 세 문 있습니다. 소리는 진짜입니다.
에코: 깃대는 쇠야. 한 개에 이백 킬로그램.
바질: 내 솥은 진짜로 뜨거워. 쏟으면 아까운데.
리드: 그럼… 있는 걸로 합시다. 귀빈석만 지키면 돼요.`,
    goal: S => S.flags.egret ? ['습격대를 모두 물리친다', '귀빈석이 무너지면 진다'] : ['귀빈석을 지킨다', '실탄이 없다. 축포와 깃대 옆에 서서 쓴다'],
    result: S => ({ parts: Kit.get(S, 'stand').hp > Kit.get(S, 'stand').mhp * 0.6 ? 4 : 0, note: '귀빈석이 서 있다. 시민들은 아직 깃발을 흔든다' }),
    outro: `습격대장: 물러난다. …저 사람들, 왜 손뼉을 치지?\n에코: 행사인 줄 알아.\n리드: 손 흔들어 줘야 되나?\n체이스: 난 벌써 흔들고 있어.`,
  },
});
