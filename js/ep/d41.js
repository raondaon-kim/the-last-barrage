// 둑 41화 「여드레」: 관중석에서 맨몸으로 시작한다. 가까운 기체에 아무거나 타고 싸운다. 다들 너무 반가워한다
{
const F = (mech, pilot, at, q) => [mech, pilot, at, { name: '습격한 사람들', ai: 'raid', ...q }];
const SEAT = [[3, 9], [5, 9], [7, 9], [9, 9], [11, 9], [13, 9], [15, 9], [17, 9]], PARK = [[2, 7], [17, 7], [5, 1], [14, 1], [9, 7], [11, 7], [1, 2], [18, 2]];
const OWN = {
  colt: '콜트: 저 탑니다! 탔습니다! 다들 준비된 거 맞죠!', sunny: '서니: 다행이… 아니, 큰일이네요! 농담이에요! 가요!', basil: '바질: 도시락은 의자 밑에 있어! 식기 전에 온다!', newt: '뉴트: 금방 끝난대요! …이거 오랜만이다!', chase: '체이스: 여드레 만이다. 안 그래? 안 그래!', flint: '플린트: 하. 이제야 할 일이 생겼네.', joy: '조이: 다치는 분 손 드세요! 두 손 다 들면 못 고쳐요!', cash: '캐시: 행렬 표값은 환불이야!', dash: '대시: 저는 원래 이럴 때 제일 먼저 달아납니다만. 오늘은 앞쪽입니다.', ember: '엠버: 바늘이나 놓고 올걸.', paige: '페이지: 규정상 행렬 중 탑승은 금지입니다. 탑승하겠습니다.', kit: '키트: 보인다! 다 보인다!', sloane: '슬론: 11시 08분. 탑승. 41초. 양호합니다.', echo: '에코: 다들 왜 웃어.', reed: '리드: 좌우로 벌려. 수레를 가운데 두고.',
};
const SWAP = ['뉴트: 어, 이거 누구 거예요?\n콜트: 아무거나 타요! 나중에 바꿔요!', '바질: 의자가 왜 이렇게 앞에 있어. 무릎이 안 들어가네.', '서니: 남의 거 타니까 더 재밌는데요? 농담이에요. 반만요.', '체이스: 의자에 사탕 껍질이 왜 이렇게 많아. 이거 누구 거야!'];
Kit.add('d41', {
  title: '여드레', en: 'Eight Days', when: '조약 98년 4월', where: '헤이븐포트', thumb: 'parade_stand',
  mood: { before: 'route_d', after: 'route_d', prep: 'parade' },
  before: `
= 조약 98년 4월 2일 : 승전 행렬 거행. 시민 십만 명 참가 예정. // 싸움 없이 지낸 날, 오늘로 여드레. 세어 본 것은 처음
~ soup_shop 0 0 1.05 4 0 1.12
전선에서 돌아온 지 여드레가 되었다. 참모본부 식당에 식단표가 붙었다. 바질이 날마다 다른 것을 냈다.

<<menu 승전 기념 식단표
첫날 | 고기
이튿날 | 케이크
사흘 | 고기를 넣은 케이크. 다시는 안 함
나흘 | 국수
닷새 | 생선
엿새 | 고기
이레 | 남은 것
**여드레** | 행렬 구경. 도시락
아흐레 |
~ 간은 다들 좋다고만 함. 재미없음
>>

[콜트 l, 바질 r]
콜트는 식당 의자를 고치고 있었다. 나흘째에 한 번 고치고, 닷새째에 고친 것을 풀어서 다시 고쳤다. 오늘이 세 번째였다.

바질: 그 의자 멀쩡해.
콜트: 확인하는 겁니다.
바질: 어제도 확인했잖아. 앉아서 밥 먹어. 사람이 앉으라고 만든 거야.
콜트(down): …앉으면 뭐 합니까?
---
[서니 l, 에코 r]
서니는 하루에 영화를 네 편 보았다. 같은 극장이었고, 엿새째부터는 같은 영화였다.

에코: 재미있어?
서니: 마지막에 다 같이 손 흔들고 끝나요. 그다음이 안 나와요. 네 번 봐도 안 나와요.
에코: 끝난 거니까.
서니(down): 끝나면 다들 뭐 해요? 농담이에요.
---
~ parade_stand 0 0 1.05 4 0 1.12
[]
여드레째 아침에 우리는 관중석에 앉았다. 군복을 벗고 앉았다. 도시락이 하나씩 있었다. 행렬의 맨 앞은 밀 수레였다. 점령지에서 거둔 첫 밀이라고 방송이 말했다. 사람들이 색종이를 뿌렸다.

[리드 l, 콜트 r]
리드도 앉아 있었다. 총사령관이 된 지 한 달이었다. 무릎에 도시락이 있었고 뚜껑은 닫혀 있었다. 리드는 지붕을 보고 있었다. 하나하나 세는 눈이었다.

콜트: 총사령관님. 저쪽 골목에 시동 소리가 납니다.

콜트가 벌떡 일어섰다. 서니도 일어섰다. 우리도 일어섰다. 도시락이 엎어졌다. 그 순간의 얼굴을 기억한다. 다들 웃고 있었다.`,
  after: `
~ parade_stand 4 0 1.12 0 0 1.05
다친 사람은 열아홉 명이었다. 색종이가 엔진의 열에 말려 올라갔다가 다시 떨어졌다.

[퀼 l, 리드 r]
퀼: 기록상으로는 카르덴 패잔병 열아홉 명입니다.
리드: 기록상으로는?
퀼: 신발이 장화였습니다. 농사지을 때 신는 것입니다. 손에 낫자루 자국이 있었고요. 밀 수레만 노렸습니다. 자기네 밀이었던 것 같습니다.
리드: 패잔병으로 처리해.
---
~ soup_shop 4 0 1.12 0 0 1.05 dusk
^ d41a wide 50 50 1.03
[서니:down l, 바질 r]
저녁에 식당은 시끄러웠다. 다들 자기가 무엇을 탔는지 떠들었다. 서니가 구석에서 의자를 붙들고 앉아 있었다. 얼굴이 풀려 있었다. 물에서 나온 사람 같았다.

바질: 좋으냐.
서니(down): …네. 끝나면 뭐 하지, 했는데. 안 끝나서요.

서니는 말하고 나서 바질을 보았다.

서니(down): 농담이에요. 농담 맞아요.
바질: 그래. 국 더 줄까.
---
~ hq_office 0 0 1.05 4 0 1.12 night
[바질 l, 리드 r]
바질이 종이를 한 장 들고 사령관실에 왔다. 앞치마를 두른 채였다. 앉으라고 하지 않아서 서서 읽었다.

바질: 제1호. 시킨 사람 없음. 내가 씀.
바질: 사령관님은 오늘 지도를 가장 먼저 펴심. 도시락은 안 드심. 다친 사람 열아홉을 숫자로 들으심. 콜트와 서니가 웃었음. 나도 웃었음. 이름은 하루 동안 한 번도 부르지 않으심. 이상.

리드는 서류에서 눈을 들었다.

리드: 사령부는 그런 보고를 요청한 적이 없다.
바질: 알아. 그래서 들고 왔지. …간은 맞아?

대답이 없었다. 바질은 종이를 책상에 놓고 나갔다. 국그릇을 문진 삼아 눌러 놓았다.
---
~ soup_shop 0 0 1.05 4 0 1.12 night
[웨이트 l, 리드 r]
늦은 밤에 리드가 식당에 내려왔다. 구석 자리에 웨이트가 혼자 앉아 국을 먹고 있었다. 물러난 뒤로 날마다 그 자리였다. 이 식당에서 리드의 얼굴을 제일 잘 읽는 사람이었다.

웨이트: 지도부터 폈다면서.
리드(down): 필요한 일입니다.
웨이트: 그렇지. 나도 그랬네. 국 식네. 앉게.

리드는 앉지 않았다. 의자는 하나가 비어 있었다. 콜트가 세 번 고친 것이었다.
---
[]
식단표의 아흐레째 칸은 비어 있었다. 바질이 일부러 비워 둔 것이었다. 이튿날 아침에 보니 누가 연필로 '훈련'이라고 적어 놓았다. 획이 곧은 콜트의 글씨였다.`,
  battle: {
    look: 'city', ground: 'gd41', base: ',', music: 'parade', item: 'report41', soft: 1, lv: -1,
    map: [
      '###,,,,,###,,,,,,###',
      '###,,,,,###,,,,,,###',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      'gggggggggggggggggggg',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,1,1,1,1,1,1,1,1,,',
      ',,,,,,,,,,,,,,,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'colt', 'sunny', 'basil'], pick: ['newt', 'chase', 'flint', 'joy', 'cash', 'dash', 'ember', 'paige', 'kit', 'sloane'], n: 8 },
    foes: [F('jackal', 'raider', [0, 3]), F('jackal', 'raider', [19, 3]), F('badger', 'raider', [5, 0]), F('badger', 'raider', [14, 0])],
    hard: [F('badger', 'raider', [0, 7]), F('jackal', 'raider', [19, 6])],
    props: [{ img: 'city_house', x: 0, y: 0, w: 3, h: 2 }, { img: 'city_house', x: 8, y: 0, w: 3, h: 2 }, { img: 'city_house', x: 17, y: 0, w: 3, h: 2 }, { img: 'flagrow', x: 6, y: 4, tall: 1 }, { img: 'flagrow', x: 13, y: 4, tall: 1 }, { img: 'balloon', x: 3, y: 3, tall: 1 }, { img: 'bench', x: 4, y: 10 }, { img: 'bench', x: 8, y: 10 }, { img: 'bench', x: 12, y: 10 }, { img: 'bench', x: 16, y: 10 }],
    preload: ['cart_grain', 'bench', 'flagrow'],
    setup(S, k) {
      const crew = Kit.ours(S); S.park = [];
      const mix = PARK.map(p => [p, S.r()]).sort((a, b) => a[1] - b[1]).map(p => p[0]);
      crew.forEach((u, i) => { const mech = u.mech, [x, y] = mix[i % mix.length]; const m = k.mk(S, 'pk' + i, 'none', mech, 'n', x, y, {}); m.name = `서 있는 ${(k.D.MECHS[mech] || {}).name || '기체'}`; m.calm = 1; m.own = u.id; m.parked = mech; m.mv = 0; S.units.push(m); S.park.push(m); });
      crew.forEach((u, i) => { const [x, y] = SEAT[i % SEAT.length]; Kit.ride(S, u, 'foot'); u.foot = 1; u.mv = 5; u.x = x; u.y = y; u.pick = 1; });
      const c = k.spawn(S, 'wheat', 'none', 'cart', 'n', 10, 5, { hpK: { story: 6, normal: 4.6, hard: 3.8 }[S.diff] }); c.name = '밀 수레'; c.mv = 0;
    },
    rules: [
      Kit.R.keep('wheat', '밀 수레를 빼앗겼다', { hud: '밀 수레' }),
      Kit.R.rout({ after: 7 }),
      Kit.R.waves({ 2: { foes: [F('stray', 'raider', [0, 7]), F('jackal', 'raider', [19, 6])] }, 4: { foes: [F('badger', 'raider', [4, 0]), F('stray', 'raider', [15, 0]), F('jackal', 'raider', [0, 4])], hard: [F('wolverine', 'vet', [19, 4])], say: '에코: 또 와. 북쪽 골목.\n콜트: 확인! 좋습니다! 아니, 안 좋습니다! 갑니다!' }, 6: { foes: [F('badger', 'raider', [19, 7]), F('wolverine', 'raider', [0, 5]), F('stray', 'raider', [12, 0])], hard: [F('wolverine', 'vet', [6, 0])], say: '*습격한 사람들: 수레만 줘! 수레만! 다른 건 필요 없어!\n리드: 좌익, 막아.' } }),
      { menu: (S, u) => { if (!u.foot) return []; return S.park.filter(m => !m.gone && Core.dist(u, m) <= 1).map(m => ({ id: 'ride:' + m.id, label: `${m.name.replace('서 있는 ', '')}에 탄다`, desc: m.own === u.id ? '내 기체다' : '남의 기체다. 급하니까', ico: 'hatch' })); },
        act: (S, u, id) => { if (!id.startsWith('ride:')) return null; const m = S.park.find(q => 'ride:' + q.id === id), mine = m.own === u.id, who = u.id; m.gone = 1; const at = { x: m.x, y: m.y }; Kit.ride(S, u, m.parked); u.x = at.x; u.y = at.y; u.foot = 0; u.pick = 0; Core.addWill(u, mine ? 25 : 15); u.acted = true; S.rode = (S.rode || 0) + 1; if (!mine) S.swap = (S.swap || 0) + 1; return [{ t: 'sound', id: 'gear' }, { t: 'pop', id: u.id, text: '기력 +' + (mine ? 25 : 15), c: '#FFE9A8' }, ...Kit.talk(mine ? OWN[who] || '' : SWAP[(S.swap - 1) % SWAP.length]), ...(S.rode === 5 ? Kit.talk('에코: 리드. 다들 웃고 있어.\n리드: 사기가 좋은 거야.\n에코: …그런 게 아닌데.') : [])]; },
        marks: S => S.park.filter(m => !m.gone).map(m => ({ kind: 'spot', x: m.x, y: m.y, n: '', near: 1, soft: 1 })),
        hud: S => { const n = Kit.ours(S).filter(u => u.foot).length; return n ? [{ k: '아직 맨몸', v: `${n}명` }] : []; } },
    ],
    intro: `
리드: 기체로 간다. 맨 가까운 것에 타.
체이스: 내 건 저쪽 끝인데!
리드: 아무거나.
서니: 아무거나요? 진짜 아무거나요?`,
    goal: ['밀 수레를 지키고 습격한 사람들을 모두 물리친다', '맨몸으로 시작한다. 서 있는 기체 옆으로 가서 탄다. 남의 기체도 탈 수 있다. 자기 기체에 타면 기력이 더 오른다'],
    result: S => ({ parts: 3 + Math.min(3, S.swap || 0), note: S.swap ? `남의 기체에 탄 사람 ${S.swap}명` : '모두 자기 기체를 찾아 탔다' }),
    outro: `콜트: 끝났습니까? 벌써요?\n서니: …더 없어요?`,
  },
});
}
