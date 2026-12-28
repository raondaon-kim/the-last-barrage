// 6화 「다리만 쏘는 저격수」: 안개 속에서 총소리로 자리를 좁힌다
Kit.add(6, {
  title: '다리만 쏘는 저격수', en: 'Three Shots to the Leg', when: '조약 87년 12월', where: '안개 언덕', thumb: 'fog_hill',
  mood: { before: 'night', after: 'night', prep: 'night' },
  before: `
= 조약 87년 12월 11일 : 안개 언덕 방면, 통행에 지장 없음.
~ fog_hill 0 0 1.04 0 4 1.14
<<radio 통신 기록, 에코 린
12월 8일 | 정지 4대. 모두 왼쪽 다리.
12월 9일 | 정지 5대. 모두 왼쪽 다리.
12월 10일 | 정지 2대. 모두 왼쪽 다리.
죽은 사람 | 없음
다친 사람 | 1. 내리다가 발목을 삠.
! 실수로 안 죽이는 사람은 없다. 이건 일부러다.
! 그래서 더 무섭다.
>>
---
[리드 l, 에코 r]
리드: 다리만 쏘면 좋은 사람 아니야?
에코: 열한 번 쏴서 열한 번 다리야. 안개 속에서.
리드: 그러니까.
에코: 마음만 바꾸면 열한 번 다 머리라는 뜻이야.

리드는 무의식중에 고개를 숙였다. 막사 안이었다.
---
[리드 l, 그랜트 r]
그랜트는 헤론의 다리를 천으로 감고 있었다. 천은 식당에서 쓰던 행주였다.

그랜트: 저격수는 셋을 셉니다. 쏘고, 옮기고, 기다리고. 셋째에서 배가 고파집니다.
리드: 배요?
그랜트: 엎드려 있으면 아침을 못 먹습니다. 사흘째면 아주 못 먹었을 겁니다.

그랜트는 보온병 하나를 더 챙겼다. 누구 것이냐고 묻자 넉넉히 끓였다고 했다.
---
[]
언덕에는 멈춘 기체 열한 대가 그대로 서 있었다. 안개 속에서 보면 사람들이 줄을 서서 무언가를 기다리는 것 같았다.

[리드 l, 에코 r]
에코: 총소리가 나면 말해 줄게. 방향이랑 간격. 나머지는 네가 걸어.
리드: 왜 내가 걸어?
에코: 네 다리가 제일 싸.

리드의 플로버는 왼쪽 다리에 식당 문짝을 달고 있었다. 틀린 말은 아니었다.`,

  after: `
~ fog_nest 0 0 1.06 4 2 1.18
바위 밑에 자리가 있었다. 접은 담요, 줄 맞춰 놓은 탄피 열한 개, 빈 물통. 탄피는 총구 방향으로 가지런했다.

[리드 l, 아이리스 r]
아이리스: 열한 발. 다리 열한 개. 사람은 없음.

스무 살이라고 했다. 아이리스 베일, 카르덴 하사. 손을 들지도 않고 내리지도 않았다. 그랜트가 보온병을 건네자 냄새를 먼저 맡았다.

그랜트: 보리차입니다. 독은 비쌉니다.
---
[리드 l, 아이리스 r]
리드: 왜 다리만 쐈어요?
아이리스: 보이는 것만 쏘기로 했어.
리드: 언제부터요?
아이리스: 사월 구일.

안개가 바위에 닿아 물방울이 되었다. 물방울이 탄피에 떨어졌다. 리드는 그 소리를 세었다.

아이리스: 나는 제3포대 관측수였어. 그날 우리는 숫자를 받았어. 숫자대로 쐈어. 저녁에 거기가 훈련장이라는 걸 들었어.
리드(down): …솔트필드요.
아이리스: 다음 날 저격대로 보내 달라고 했어. 보고 쏘는 데로.
---
아이리스: 경고를 보냈다고 들었는데.
리드(down): 무슨 경고요?
아이리스: 쏘기 전에. 그쪽 본부로. 사람을 빼라고.

리드는 대답을 하지 않았다. 적은 늘 그렇게 말한다고 배웠다. 훈련 셋째 주에 배웠고, 시험에도 나왔다.

[]
바위 뒤에서 자갈이 한 번 굴렀다. 돌아보니 에코가 통신기를 어깨에 메고 있었다. 언제부터 거기 있었는지는 말하지 않았다.
---
~ fog_hill 4 0 1.2 -2 0 1.1
[리드:down l, 아이리스 r]
아이리스: 정해. 나는 저녁까지 여기 있을 거야.
? 솔트필드를 쏜 포대의 관측수를 어떻게 할까
> iris=forgive | 용서한다고 말한다 | 그날 숫자를 정한 것은 이 사람이 아니다
> iris=trial | 재판에 넘긴다고 말한다 | 내가 정할 일이 아니다
> iris=wait | 아직 모르겠다고 말한다 | 정말로 모르겠다
---
#if iris=forgive
리드(down): 용서…할게요. 할 거예요.
아이리스: 그런 말은 네가 하고 싶을 때 하는 거야. 내가 들을 준비가 됐을 때가 아니라.
리드(down): 준비 안 됐어요?
아이리스: 안 됐어.
#elif iris=trial
리드(down): 길이 열리면 본부로 보낼게요. 재판은 거기서 해요.
아이리스: 알았다.
리드(down): 도망 안 가요?
아이리스: 다리를 다 쏴 놨는데 뭘 타고 가.
#else
리드(down): 모르겠어요. 진짜로요. 내일도 모를 것 같아요.
아이리스: 그 대답은 처음 듣는다.
리드(down): 나쁜 대답이에요?
아이리스: 사실인 대답이야.
#end
---
[]
그날 밤 눈이 왔다. 사흘을 내렸고, 길이 막혔다. 어떻게 정했든 겨울은 같이 나야 했다.

아이리스는 창고 구석에서 잤다. 아침마다 탤리의 대야 줄 맨 끝에 섰다. 리비가 설탕에 졸인 감을 하나 주었다. 아이리스는 그것을 이틀 동안 먹었다.

~ fog_hill 0 0 1.3 0 0 1.4 dusk slow
[리드 l, 에코 r]
에코: 그 사람이 무슨 말 했어?
리드: 아니. 별말 안 했어.
에코: …그래.

[]
에코는 공책에 그날의 정지 대수를 적었다. 영. 그 밑에 한 줄을 더 쓰려다가 연필을 귀에 꽂았다.`,

  battle: {
    look: 'fog', ground: 'g06', tree: ['deadtree', 'pines'], base: '.', music: 'night', item: 'casing', dmg: 1,
    map: [
      'tt..RR....t...RR..tt',
      't.........tt......^t',
      '..^^...R......^^...t',
      '..^^......t...^^....',
      '.......tt...R.......',
      'R...R.......t.....RR',
      '......^^.........^^.',
      '..t...^^...R.....^^.',
      '..tt.........t......',
      '.........R..tt...t..',
      'R..1.1......^^......',
      '..1.1.1.....^^...R.t',
      't.....g.........t.tt'],
    party: { must: ['reed', 'echo', 'grant'], pick: ['tally', 'gus', 'cash'], n: 4 },
    foes: [
      ['lynx_foe', 'ranger', [15, 2], { id: 'iris0', name: '저격수', who: 'iris', boss: 1, ai: 'hold', quiet: 1 }],
      ['jackal', 'scout', [9, 5], { ai: 'hold' }], ['jackal', 'scout', [3, 4], { ai: 'hold' }], ['jackal', 'scout', [16, 9], { ai: 'hold' }]],
    hard: [['jackal', 'scout', [11, 3], { ai: 'hold' }]],
    rules: [
      Kit.R.soft(),
      Kit.R.fog(2, { first: '리드(shout): 있다! 어, 아니다, 바위… 아니, 있다!' }),
      { // 저격수: 해마다가 아니라 턴마다 쏘고, 세 번 쏘면 옮긴다. 소리로 방향을 안다
        init: S => { S.flags.nest = 0; S.flags.shots = 0; S.flags.leg = 0; },
        before: S => { const C = Core, e = Kit.get(S, 'iris0'); for (const u of S.units) u.slow = 0; if (!e || !C.alive(e)) return []; const P = [[15, 2], [18, 6], [7, 6], [2, 2]], ev = []; const near = Kit.ours(S).slice().sort((a, b) => C.dist(a, e) - C.dist(b, e)), t = near[S.turn % Math.min(3, near.length)] || near[0];
          S.flags.shots++; const d = Math.round(t.mhp * (S.diff === 'hard' ? 0.2 : S.diff === 'story' ? 0.09 : 0.14)); const hit = !(t.buff && t.buff.wit) && C.dist(t, e) > 2; if (hit) { t.hp = Math.max(1, t.hp - d); S.flags.leg++; t.slow = 2; ev.push({ t: 'snipe', from: { x: e.x, y: e.y }, id: t.id, dmg: d }); } else ev.push({ t: 'snipe', from: { x: e.x, y: e.y }, id: t.id, dmg: 0 });
          const dx = e.x - t.x, dy = e.y - t.y, dir = (Math.abs(dy) > 2 ? (dy < 0 ? '북' : '남') : '') + (Math.abs(dx) > 2 ? (dx < 0 ? '서' : '동') : ''), n = C.dist(t, e); ev.push(...Kit.talk(`*에코(down): ${dir || '바로 옆'}쪽. ${n > 12 ? '한참 멀어' : n > 7 ? '일곱 칸보다 멀어' : n > 3 ? '일곱 칸 안이야' : '코앞이야'}.`));
          if (S.flags.shots % 3 === 0) { S.flags.nest = (S.flags.nest + 1) % P.length; const [x, y] = P[S.flags.nest], c = Kit.free(S, x, y); e.x = c.x; e.y = c.y; ev.push(...Kit.talk(`*에코: 세 발. 자리를 옮겼어.`)); } return ev; },
        menu: (S, u) => { const e = Kit.get(S, 'iris0'); return e && Core.alive(e) && Core.dist(u, e) <= 1 && !e.unseen ? [{ id: 'catch', label: '총구를 잡는다', desc: '저격수를 붙든다', ico: 'hatch' }] : []; },
        act: (S, u, id) => { if (id !== 'catch') return null; const e = Kit.get(S, 'iris0'); e.gone = 1; S.flags.caught = 1; S.flags.by = u.id; return Kit.talk('아이리스: 잡혔다. 사실이다.'); },
        fought: (S, res) => { const e = Kit.get(S, 'iris0'); if (e && e.hp <= 0) S.flags.caught = 1; return []; },
        marks: S => { const e = Kit.get(S, 'iris0'); return e && Core.alive(e) && !e.unseen ? [{ kind: 'near', x: e.x, y: e.y }] : S.quietNest || [[15, 2], [18, 6], [7, 6], [2, 2]].map(([x, y], i) => ({ kind: 'nest', x, y, n: i })); },
        hud: S => [{ k: '들은 총소리', v: S.flags.shots }, { k: '다음 이동까지', v: 3 - S.flags.shots % 3 + '발' }], check: S => S.flags.caught ? { win: 1 } : null },
    ],
    on: { 2: `그랜트: 지금 장전합니다. 하나, 둘.\n리드: 셋은요?\n그랜트: 셋은 저쪽이 셉니다.`, 4: `리드: 저기요! 저희 보리차 있어요!\n*에코: …그걸 왜 소리쳐.\n그랜트: 좋은 방법입니다. 사흘째면 들릴 겁니다.` },
    intro: `
*에코: 여기서부터 안개야. 두 칸 앞만 보여.
리드: 저쪽은 우리가 보여?
*에코: 열한 대가 멈췄어. 어떻게 생각해?
그랜트: 셋 쏘면 옮깁니다. 옮기기 전에 다가가야 합니다.`,
    goal: ['저격수를 찾아 곁으로 다가간다', '총소리의 방향을 듣는다. 세 발마다 자리를 옮긴다. 넷 가운데 하나에 있다'],
    result: S => ({ parts: S.flags.leg <= 3 ? 3 : 0, note: `총소리 ${S.flags.shots}번 만에 찾았다` }),
  },
});
