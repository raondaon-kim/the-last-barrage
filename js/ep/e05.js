// 5화 「물 도둑」: 물통을 엎지르지 않고 길만 막는다
Kit.add(5, {
  title: '물 도둑', en: 'The Water Thief', when: '조약 87년 10월', where: '올드라이트 펌프장', thumb: 'pump_house',
  mood: { before: 'night', after: 'field', prep: 'night' },
  before: `
= 조약 87년 10월 9일 : 국경 지대, 피난민 이동 없음.
~ pump_house 0 0 1.05 -4 2 1.16
<<ledger 펌프장 야간 점검표
날짜 | 저녁 눈금 | 아침 눈금 | 줄어든 양
10월 5일 | 940 | 928 | 12통
10월 6일 | 940 | 928 | 12통
10월 7일 | 940 | 928 | 12통
10월 8일 | 940 | 928 | 12통
! 도둑이면 이렇게 똑같이 안 훔침. 탤리
>>

[탤리 l, 거스 r]
탤리: 나흘 동안 열두 통이요. 한 바가지도 안 틀려요.
거스: 욕심 없는 도둑이네.
탤리: 욕심이 없으면 도둑을 왜 해요?
---
[]
동쪽 국경 너머에서 사람들이 내려온다는 말이 돌았다. 고원의 우물이 말랐다고 했다. 발표에는 그런 말이 없었다. 리비가 달걀을 팔러 갔다가 듣고 왔다.

[리드 l, 리비 r]
리비: 우물 바닥에 사람이 내려가서 숟가락으로 뜬다네.
리드: 숟가락이요?
리비: 바가지가 안 들어간대. 좁아서.
---
[리드 l, 그랜트 r]
다섯째 밤에는 모두 펌프장 뒤에 숨었다. 그랜트는 주먹밥을 가져왔다. 숨어 있는 사람이 먹기에는 소리가 나지 않는 음식이라고 했다.

그랜트: 단무지는 뺐습니다. 소리가 납니다.

[탤리 l, 에코 r]
탤리: 물통은 못 쏴요. 펌프장 앞에서 엎어지면 다 진흙이 돼요.
에코: 쏠 생각 없어. 바퀴 소리가 이상해.
탤리: 어떻게요?
에코(down): 가벼워. 어른이 끄는 소리가 아니야.
---
[]
자정이 지나서 물수레가 왔다. 여섯 대였다. 그 옆에서 고물 워커 세 대가 절룩거렸다. 짝이 안 맞는 다리로 걷고 있었다.

맨 앞에서 누가 지팡이를 짚고 걸었다. 지팡이가 아니라 렌치였다.`,

  after: `
~ basins 0 0 1.04 4 0 1.14
[윌로우 r]
우두머리는 일흔한 살이었다. 이름은 윌로우 데일. 렌치를 내려놓고 두 손을 내밀었다. 묶으라는 뜻이었다.

[리드 l, 윌로우 r]
윌로우: 문은 안 부쉈어요. 자물쇠는 기름칠도 해 놨고요. 뻑뻑하더라고요.
리드: 왜 열두 통이에요?
윌로우: 열두 집이라서요.
---
[탤리 l, 윌로우 r]
탤리는 바닥에 쪼그리고 앉아 막대기로 숫자를 썼다. 마을 서른한 명, 고원 쉰여섯 명, 펌프가 하루에 뽑는 물. 줄을 긋고 다시 썼다.

탤리: 집마다 하루에 큰 대야로 하나. 그러면 겨울까지 돼요. 빨래는 이레에 한 번이고요.
윌로우(down): 우리 몫까지 넣은 건가요?
탤리: 안 넣으면 답이 안 맞아요.
---
[거스 l, 윌로우 r]
윌로우는 마을 한가운데 무릎을 꿇은 등대를 보았다. 한참 보다가 무릎 쪽을 가리켰다.

윌로우: 왼쪽 무릎 물막이 볼트는 반대로 조여야 해요. 저 아이만 그래요.
거스: 그걸 어떻게 아시우?
윌로우(down): …옛날에 어디서 봤어요.

거스는 더 묻지 않았다. 밤에 가서 볼트를 반대로 조여 보았다. 석 달 새던 물이 멎었다.
---
[]
#if spill>0
엎질러진 물통이 {spill:han} 개 있었다. 리비가 진흙을 떠서 화분에 담았다. 버리면 벌받는다고 했다.
#else
물통은 하나도 엎어지지 않았다. 리비는 펌프장 앞의 마른 땅을 밟아 보고 고개를 끄덕였다.
#end

~ basins -4 0 1.2 4 0 1.1
^ k05a a 50 60 1.05
^ k05b b 55 40 1.1
이튿날 아침 펌프장 앞에 대야가 줄지어 있었다. 놋대야, 양은 대야, 이가 빠진 사발, 군모 하나. 누가 줄을 세운 것은 아니었다. 모두 서른여덟 개였다.

[스카이 r]
윌로우의 손녀가 제 대야를 두 팔로 안고 서 있었다. 아홉 살이라고 했다. 펌프에서 물이 떨어지자 스카이는 고개를 기울였다.

스카이: 여기 물은 소리가 나네.

[탤리 l, 스카이 r]
탤리: 너희 집 물은 안 나?
스카이: 숟가락으로 뜨면 안 나.

[]
탤리는 줄 맨 끝에 가서 제 대야를 놓았다. 서른아홉 개째였다.`,

  battle: {
    look: 'night', ground: 'g05', base: ',', music: 'night', item: 'basin',
    map: [
      'tt,,,,,,,,,,,tttt',
      't,,,,,,,,,,,,,,tt',
      ',,,,,,cc,,,,,,,,4',
      ',,##,,,,,,ggggggg',
      ',,##1,,,ggg,,,,,,',
      'gggggg1gg,,,cc,,,',
      ',,,1,g,,,,,,,,,,5',
      ',c,,1ggggggggggggg'.slice(0, 17),
      ',,,,1,,,,,,,,,,,,',
      't,,,,,,cc,,,,,,,6',
      'tt,,,,,,,,ggggggg',
      'ttt,,,,ggggg,,,tt'],
    party: { must: ['reed', 'echo'], pick: ['tally', 'grant', 'gus', 'cash'], n: 5 },
    foes: [
      ['watercart', 'elder', [16, 3], { id: 'w0', side: 'e', name: '물수레', ai: 'run', tk: 0 }], ['watercart', 'elder', [16, 7], { id: 'w1', name: '물수레', ai: 'run' }], ['watercart', 'elder', [16, 10], { id: 'w2', name: '물수레', ai: 'run' }],
      ['jackal', 'elder', [14, 4], { id: 'j0', name: '고물 워커' }], ['jackal', 'elder', [14, 6], { id: 'j1', name: '고물 워커' }], ['jackal', 'elder', [14, 9], { id: 'j2', name: '고물 워커' }]],
    hard: [['jackal', 'elder', [15, 5], { name: '고물 워커' }]],
    props: [{ img: 'pumphouse', x: 2, y: 3, w: 2, h: 2 }],
    preload: ['cart_water', 'pumphouse'],
    rules: [
      Kit.R.soft(),
      { // 물수레는 물을 길어 돌아가려고만 한다. 네 방향이 막히면 멈춘다
        init: S => { S.flags.spill = 0; S.flags.stop = 0; },
        enemy: (S, u) => { if (u.mech !== 'watercart') return null; const C = Core, goal = { x: 5, y: 4 }; const blocked = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const x = u.x + a, y = u.y + b; if (!Kit.inside(S, x, y) || C.terr(S, x, y).cost >= 9) return true; const v = C.at(S, x, y); return v && v.side === 'p'; }).length;
          if (blocked >= 2 || S.units.filter(v => v.side === 'p' && C.alive(v) && C.dist(v, u) === 1).length >= 2) { return stop5(S, u); }
          const r = C.reach(S, u).sort((a, b) => C.dist(a, goal) - C.dist(b, goal))[0]; if (!r || r.x === u.x && r.y === u.y) return []; const path = C.pathTo(r); u.x = r.x; u.y = r.y; if (C.dist(u, goal) <= 1) S.flags.full = (S.flags.full || 0) + 1, u.full = 1; return [{ t: 'move', id: u.id, path }]; },
        menu: (S, u) => S.units.some(v => v.mech === 'watercart' && Core.alive(v) && !v.calm && Core.dist(u, v) === 1) ? [{ id: 'stop5', label: '길을 막고 말을 건다', desc: '물수레가 멈춘다', ico: 'candle' }] : [],
        act: (S, u, id) => { if (id !== 'stop5') return null; const v = S.units.find(v => v.mech === 'watercart' && Core.alive(v) && !v.calm && Core.dist(u, v) === 1); return stop5(S, v); },
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (d.mech === 'watercart' && s.hit) { S.flags.spill++; if (Kit.once(S, 'sp' + d.id)) ev.push(...Kit.talk(S.flags.spill === 1 ? `물수레 노인: 물통이! 아이고, 물통이!\n리드(shout): 쏘지 마세요! 물통에 맞잖아요!` : `스카이: 물이 땅으로 들어가요!`)); } } return ev; },
        hud: S => [{ k: '멈춘 수레', v: `${S.flags.stop}/${S.units.filter(u => u.mech === 'watercart').length}` }, { k: '엎지른 통', v: `${S.flags.spill}/3` }],
        check: S => S.flags.spill >= 3 ? { lose: '물통이 엎어졌다. 땅이 다 마셨다' } : (S.flags.full || 0) >= 3 ? { lose: '물수레가 모두 물을 싣고 떠났다' } : S.units.filter(u => u.mech === 'watercart').every(u => u.calm || u.hp <= 0) ? { win: 1 } : null,
        marks: S => S.units.filter(u => u.mech === 'watercart' && !u.calm).map(u => ({ kind: 'near', x: u.x, y: u.y })) },
      Kit.R.waves({ 3: { foes: [['watercart', 'elder', [15, 2], { id: 'w3', name: '물수레', ai: 'run' }], ['watercart', 'elder', [15, 9], { id: 'w4', name: '물수레', ai: 'run' }]], say: `*에코(down): 더 와. 이번에도 바퀴가 가벼워.\n그랜트: 주먹밥을 더 할 걸 그랬습니다.` },
        5: { foes: [['watercart', 'elder', [12, 0], { id: 'w5', name: '물수레' }], ['jackal', 'elder', [15, 6], { name: '고물 워커' }], ['jackal', 'elder', [11, 1], { name: '고물 워커' }]], hard: [['watercart', 'elder', [9, 11], { id: 'w6', name: '물수레' }]], say: `탤리: 여섯 대째요. 한 집에 한 통씩이면… 열두 집.\n거스: 도둑이 아니라 심부름꾼들이구먼.` } }),
    ],
    on: { 2: `*에코: 저 워커, 안에서 노래하고 있어.\n리드: 노래?\n*에코: 무서우면 부르는 노래. 애들이야.` },
    intro: `
탤리: 물통 하나가 한 집 하루예요. 엎으면 안 돼요!
리드: 때리지도 말고, 엎지도 말고, 보내지도 말고요?
거스: 길을 막아. 물은 막으면 서.
에코: 워커는 멈추게만 해. 안에 사람이 작아.`,
    goal: ['물수레를 모두 멈춰 세운다', '옆에 가서 말을 걸거나 둘이서 길을 막는다. 물통을 세 번 엎지르면 진다'],
    result: S => ({ parts: S.flags.spill ? 0 : 3, flags: { spill: S.flags.spill }, note: S.flags.spill ? '물수레가 멈췄다. 땅이 조금 젖었다' : '물통이 하나도 엎어지지 않았다' }),
    outro: `윌로우: 그만하자. 얘들아, 노래 그만해도 돼.`,
  },
});
function stop5(S, v) { v.calm = 1; v.side = 'n'; v.mv = 0; S.flags.stop++; return [{ t: 'done', x: v.x, y: v.y }, ...Kit.talk([`물수레 노인: 열두 통만 가져가려고 했소. 정말로 열두 통만.`, `물수레 아이: 쏘지 마세요. 저 안 울어요.`, `리드: 바퀴에 돌 괴어 놓을게요. 굴러가면 안 되니까.`, `탤리: 다섯 살이요? 수레를 다섯 살이 끌어요?`, `물수레 노인: 물맛이 달더이다. 미안하오.`][(S.flags.stop - 1) % 5])]; }
