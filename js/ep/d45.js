// 둑 45화 「광장」: 우리끼리 싸운다. 턴마다 한 사람이 이유를 묻는다. 대답은 갈수록 길어지고, 대답하지 않으면 그 사람은 내린다
{
const ASK = {
  newt: '뉴트: 저 사람들 우리 옷 입었는데요?', ember: '엠버: 저 애들 단추, 내가 달아 준 거야. 알고 쏘라는 거야?', kit: '키트: 여기 이기면 뭐가 되는데? 뭐가 되느냐고.', sunny: '서니: 이거 끝나면 우리는 어디로 돌아가요? 농담 아니에요.',
  colt: '콜트: 확인…하고 싶은 게 있습니다. 왜 여깁니까?', joy: '조이: 환자가 다 우리 환자야. 양쪽 다. 이거 어떻게 적어?', basil: '바질: 저쪽 애들도 우리 식당에서 먹었어. 오늘 저녁은 어디다 차려?', sloane: '슬론: 열한 시 사십 분입니다. 의회에 군대가 들어가는 시각으로 적습니까?', lexi: '렉시: 정면을 보시면 의사당입니다. 입장권이… 없습니다. 저희가 왜 들어갑니까?' };
const ANS = ['리드: 둑이 새고 있다.', '리드: 둑이 새고 있다. 지금 흩어지면 막을 사람이 없다.', '리드: 둑이 새고, 국경이 비고, 지금 흩어지면 막을 사람이 없다. 의회는 그것을 모른다. 모르는 사람들이 정하게 둘 수는 없다.', '리드: 둑이 새고 국경이 비었다. 의회는 모른다. 알릴 수도 없다. 알리면 삼십만 명이 한꺼번에 뛴다. 그래서 석 달만, 아니, 확인이 끝날 때까지만, 이번만이다.'];
const cost = S => 12 + 12 * S.ans, LEAVE = { newt: '뉴트(down): 죄송해요. 저는 여기까지 할게요.', ember: '엠버: 바늘이나 가지러 갈게. 끝나면 다 꿰매야 되잖아.', kit: '키트: 대답 없네. 그럼 나도 없어.', sunny: '서니: 저는 좀 앉아 있을게요. 저 사람들 옆에요.', colt: '콜트: …미확인입니다. 내리겠습니다.', joy: '조이: 의사는 원래 가운데에 있는 거야. 간다.', basil: '바질: 밥은 해 놓을게. 양쪽 다.', sloane: '슬론: 열한 시 사십오 분. 정지합니다.', lexi: '렉시: 오늘은 휴관입니다.' };
Kit.add('d45', {
  title: '광장', en: 'Parliament Square', when: '조약 99년 4월', where: '헤이븐포트 광장', thumb: 'parliament_night',
  mood: { before: 'title', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 99년 4월 17일 : 의회, 보수 공사로 휴회. // 고장 난 데는 없었음
~ courtroom 0 0 1.05 4 0 1.12
<<paper 의사록. 99년 4월 16일
의장 | 군대를 해산합시다.
의원 | 언제 말입니까.
의장 | 내일 정오요.
의원 | 의장께서는 이 자리에서 전쟁을 승인하셨습니다.
의장 | 그렇소. 그래서 이 자리에서 하는 거요.
>>

[몬트로즈 l, 대시 r]
의장 몬트로즈는 책상 서랍을 열었다. 열두 해 전에 넣어 둔 연설문을 찾았다. 서랍은 비어 있었다.

방청석에서 소령 한 사람이 일어섰다. 네 조각으로 해진 종이를 들고 있었다.

대시: 저는 원래 남의 서랍은 안 엽니다만.
---
<<letter 반대 연설문. 조약 87년 4월 10일
친애하는 의원 여러분.
저는 오늘 전쟁에 반대합니다.
이유는 하나입니다. 제게는 스무 살 난 아들이 있습니다.
**여러분에게도 있습니다.**
~ 다음 줄은 다른 색 잉크로 "찬성합니다"
>>

몬트로즈는 끝까지 읽었다. 마지막 줄은 읽지 않고 펜으로 그었다. 투표는 이튿날 정오로 정해졌다.
---
~ hq_office 0 0 1.05 4 0 1.12 night
[쏜 l, 리드 r]
쏜: 결론부터 말하겠습니다. 내일 정오가 지나면 사령관님께는 지휘할 군대가 없습니다.
리드: 불허한다.
쏜: 의회에 대고 하실 말씀입니까.
리드: 둑이 샌다. 국경에는 아직 케인이 있다. 정오 전에 의사당 문을 닫는다. 보수 공사라고 발표해.

체이스가 창가에서 돌아섰다. 이미 장갑을 끼고 있었다.

체이스: 우리가 안 하면 누가 해. 안 그래?
---
~ hq_office 4 0 1.12 0 0 1.05 night
[에코 l]
작전참모의 자리는 비어 있었다. 대시의 책상에 지도가 한 장 펴져 있었다. 의사당 앞 광장이었다.

대시의 지도에는 늘 빨간 선이 있었다. 달아날 길이었다. 화장실 가는 지도에도 두 개는 있었다. 에코는 종이를 뒤집어 보았다.

이 지도에는 하나도 없었다.`,
  after: `
~ court_spring 0 0 1.05 4 0 1.12
[대시 l, 리드 r]
킹피셔는 계단에 주저앉아 있었다. 대시가 내려와 계단 맨 윗단에 섰다. 비킨 것은 기계뿐이었다.

대시: 하얀 깃발의 밤에도 명령을 거부하셨잖아요. 그때하고 뭐가 달라요?
---
[리드 l]
리드: 그때는 총 앞에 사람이 있었다.
리드: 지금도 있다. 둑 밑에 있고 국경에 있다.
리드: 의회는 그 숫자를 모른다. 사령부는 안다.
리드: 안다고 다 말할 수는 없다. 말하면 사람들이 뛴다. 뛰면 다친다.
리드: 그래서 순서를 정하는 것이다. 먼저 지키고, 그다음에 알린다.
리드: 영원히가 아니다. 확인이 끝날 때까지다.

[대시 l, 에코 r]
대시는 끝까지 들었다. 하품도 하지 않았다.

대시(down): 그날은 한 줄이었어요. "저기 셔츠 보이시죠."
에코(down): 맞아. 내가 들었어.
---
^ d45a wide 50 50 1.03
[몬트로즈 l, 대시 r]
수갑이 모자랐다. 헌병은 한 개로 두 사람을 묶었다. 의장의 오른손과 소령의 왼손이었다. 두 사람은 나란히 걷는 것이 서툴렀다. 발이 자꾸 엇갈렸다.

몬트로즈: 다친 데는.
대시: 없어요.
몬트로즈: 발은.
대시(down): …괜찮아요. 오늘은 안 뛰었거든요.
---
~ hq_office 0 0 1.05 4 0 1.12
[쏜 l, 리드 r]
저녁에 쏜이 봉투를 하나 가져왔다. 봉투 안에 한 줄이 들어 있었다.

<<card 사직서
저는 그만두겠습니다.
~ 이유는 셋이었으나 하나로 줄임. 말로 하겠음
>>

쏜(down): 제 자리는 듣기 싫은 말을 하는 자리입니다. 이제 듣지 않으시니까요.
리드(down): 의자는.
쏜(down): 두고 가겠습니다. 다음에 앉을 사람이 있으면 좋겠습니다.

의자는 책상 맞은편에 있었다. 이튿날 누가 치웠다. 사령관이 시킨 것은 아니었다.
---
~ radio_room 0 0 1.05 4 0 1.12 night
[스텔라 l]
<<radio 밤의 방송. 4월 17일
오늘 들어온 이름은 없습니다. 신문도 오늘로 쉽니다.
이 방송도 그렇다고 합니다. 잠은 원래 라디오 없이도 자는 겁니다.
**안녕히 주무세요.**
>>

스텔라는 마이크를 집에 가져갔다. 줄이 달려 있지 않았다.
---
[이든 l, 스텔라 r]
이든은 부엌 식탁에서 쓰기 시작했다. 첫 장의 제목은 정하지 못했다. 한 장을 쓰면 스텔라가 마이크 앞에서 소리 내어 읽었다. 듣는 사람은 둘이었다. 읽는 사람까지 쳐서였다.

^ d45b wide 50 50 1.03
가스 불 위에서 국이 끓어 넘쳤다. 셋째 문단이었다. 아무도 일어나지 않았다.`,
  battle: {
    look: 'city', ground: 'gd45', base: ',', music: 'parade', item: 'resign',
    map: [
      '######,fffff,#######',
      '######,fffff,#######',
      ',,,,,,,,2,,,,,,,,,,,',
      ',3,,,,2,,,2,,,,,,,3,',
      ',,,,h,,,,,,,,h,,,,,,',
      ',,,,,,,,2,,,,,,,,,,,',
      '3,,h,,,,,,,,,,,h,,,3',
      ',,,,,,,,,,,,,,,,,,,,',
      'gggggggggggggggggggg',
      ',,,,1,1,1,1,1,1,,,,,',
      ',,,,,,1,,1,,1,,,,,,,'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'chase'], pick: ['newt', 'colt', 'ember', 'kit', 'sunny', 'joy', 'sloane', 'basil', 'lexi'], not: ['dash'], n: 8 },
    foes: [['sandpiper', 'guardman', '2', { name: '의회 경비대' }], ['sandpiper', 'guardman', '2', { name: '의회 경비대' }], ['sandpiper', 'guardman', '2', { name: '의회 경비대' }], ['sandpiper', 'guardman', '3', { name: '의회 경비대' }], ['sandpiper', 'guardman', '3', { name: '의회 경비대' }]],
    hard: [['cormorant', 'guardman', '2', { name: '의회 경비대' }]],
    props: [{ img: 'streetlamp', x: 5, y: 5, tall: 1 }, { img: 'streetlamp', x: 14, y: 5, tall: 1 }, { img: 'bench', x: 2, y: 9 }, { img: 'bench', x: 17, y: 9 }, { img: 'parliament', x: 0, y: 0, w: 5, h: 2 }],
    preload: ['folk'],
    setup(S, k) {
      const d = k.foe(S, ['kingfisher', 'dash', [8, 1], { id: 'dash2', name: '대시', boss: 1, key: 1, ai: 'hold', hpK: { story: 1.9, normal: 2.7, hard: 3 }[S.diff] }]); d.x = 8; d.y = 1; S.ans = 0; S.gone = 0;
      S.sit = [[6, 4], [10, 4], [8, 6], [5, 7], [11, 7]].map(([x, y], i) => { const u = k.spawn(S, 'sit' + i, 'none', 'folk', 'n', x, y, {}); u.name = '앉아 있는 사람들'; u.calm = 1; u.tag = '비킬 생각 없음'; u.tagC = '#F4EBD3'; return u; });
      const e = Kit.get(S, 'echo'); e.weapons = []; e.bare = 1;
    },
    rules: [
      Kit.R.soft(),
      { turn: S => {
          if (S.turn < 2) return []; const L = Kit.ours(S).filter(u => ASK[u.id] && !u.asked); if (!L.length) return []; const u = L[Math.floor(S.r() * L.length)]; u.asked = 1; u.asking = 1; u.acted = true; u.tag = '묻는 중'; u.tagC = '#FFE9A8'; S.asking = u.id;
          return [{ t: 'look', id: u.id }, ...Kit.talk(ASK[u.id]), ...(Kit.once(S, 'askn') ? [{ t: 'note', text: '리드가 대답하지 않으면 이 턴이 끝날 때 내린다' }] : [])]; },
        before: S => { const u = Kit.ours(S).find(u => u.asking); if (!u) return []; u.asking = 0; u.gone = 1; S.gone++; return [...Kit.talk(LEAVE[u.id]), { t: 'leave', id: u.id }]; },
        menu: (S, u) => {
          if (u.id === 'reed') { const a = Kit.ours(S).find(v => v.asking); return a ? [{ id: 'reply', label: '대답한다', desc: `${a.name}이(가) 다시 움직인다. SP ${cost(S)}${u.sp < cost(S) ? ' (모자란다)' : ''}. 대답은 갈수록 길어진다`, ico: 'mic' }] : []; }
          if (u.id === 'echo') { const g = Kit.foes(S).find(f => f.id !== 'dash2' && Core.dist(f, u) <= 1 && f.hp <= f.mhp * 0.6); return g ? [{ id: 'aside', label: '비켜 달라고 말한다', desc: '많이 다친 경비대를 싸움터에서 내보낸다', ico: 'candle' }] : []; }
          return []; },
        act: (S, u, id) => {
          if (id === 'reply') { u.acted = false; const a = Kit.ours(S).find(v => v.asking), c = cost(S); if (u.sp < c) return [{ t: 'note', text: '말이 나오지 않는다' }]; u.sp -= c; a.asking = 0; a.acted = false; a.tag = null; const l = ANS[Math.min(S.ans, ANS.length - 1)]; S.ans++; return [...Kit.talk(l), ...(S.ans === 3 ? Kit.talk('에코: 길어졌네.') : [])]; }
          if (id === 'aside') { const g = Kit.foes(S).find(f => f.id !== 'dash2' && Core.dist(f, u) <= 1 && f.hp <= f.mhp * 0.6); g.gone = 1; S.aside = (S.aside || 0) + 1; return [...(Kit.once(S, 'as') ? Kit.talk('에코: 다쳤잖아. 앉아 있어. 네가 진 거 아니야.\n*의회 경비대: …대위님은 왜 저쪽에 계십니까.\n에코: 세려고.') : []), { t: 'leave', id: g.id }]; }
          return null; },
        moved: (S, u) => u.side === 'p' && S.sit.some(s => Core.dist(s, u) <= 1) && Kit.once(S, 'sit') ? Kit.talk('*앉아 있는 사람: 돌아가세요. 여기는 원래 앉는 데예요.\n체이스: 옆으로 돌아. 밟지 마. …밟지 말라고.') : [],
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (d && d.id === 'dash2' && d.hp > 0 && d.hp <= d.mhp / 2 && Kit.once(S, 'dhalf')) ev.push(...Kit.talk('*대시: 저는 원래 이쯤에서 배가 아픕니다만.\n체이스: 그럼 비켜, 대시. 부탁이야.\n*대시: 안 비킵니다.')); if (s.kill && d && d.id === 'dash2') { S.dash = 1; ev.push(...Kit.talk('*대시: 킹피셔, 정지. …저는 아직 서 있어요. 지나가려면 저를 밟으셔야 돼요.\n에코(down): 리드. 대시야.')); } } return ev; },
        hud: S => [{ k: '내린 사람', v: S.gone + '명' }, { k: '다음 대답', v: 'SP ' + cost(S) }], },
      Kit.R.exit([[7, 0], [8, 0], [9, 0], [10, 0]], { only: ['reed'], need: 1, when: S => S.dash, label: '의사당 문을 닫는다', desc: '정오 전에 끝난다', k: '의사당 문' }),
      Kit.R.limit(12, '정오가 되었다. 의회가 군대를 해산했다', { k: '정오까지' }),
      Kit.R.waves({
        3: { foes: [['sandpiper', 'guardman', '3', { name: '의회 경비대' }], ['cormorant', 'guardman', '3', { name: '의회 경비대' }]], say: '*의회 경비대: 저희는 지금 명령을 어기는 겁니까, 지키는 겁니까!\n*대시: 몰라요! 저도 처음이에요!' },
        5: { foes: [['sandpiper', 'haven', '3', { name: '제3대대' }], ['sandpiper', 'haven', '3', { name: '제3대대' }]], hard: [['cormorant', 'haven', '3', { name: '제3대대' }]], say: '*제3대대: 제3대대, 의회 쪽에 섭니다. 사령관님, 죄송합니다.\n체이스(shout): 너희까지 왜 이래!' },
      }),
    ],
    intro: `
리드: 정오 전에 의사당 문을 닫는다. 다치는 사람은 없게 한다.
에코: 나는 안 쏴. 다친 사람 셀게.
*대시: 저는 대시 몬트로즈 소령입니다. 비켜 서지 않습니다. 저 지금 명령을 어기는 겁니다. 어기는 거 맞죠?
체이스: …어디서 듣던 말이네.`,
    goal: ['대시를 멈추고, 리드가 의사당 문을 닫는다', '둘째 턴부터 한 사람씩 이유를 묻는다. 리드가 대답하면 다시 움직이고, 대답하지 않으면 턴이 끝날 때 내린다. 대답에 드는 SP는 갈수록 늘어난다. 에코는 싸우지 않는다'],
    result: S => ({ parts: S.gone ? 2 : 5, note: `대답 ${S.ans}번 · 내린 사람 ${S.gone}명`, flags: { squareGone: S.gone, squareAns: S.ans } }),
    outro: `체이스: 닫았어. 열한 시 오십 분이야. 이겼어. …이긴 거 맞지?\n에코: 쓰러진 사람 다 앉혔어. 다 우리 애들이야.`,
  },
});
}
