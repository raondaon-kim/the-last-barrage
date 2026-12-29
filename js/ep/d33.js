// 둑 33화 「아흐레」: 지도 세 장을 이어 달린다. 한 턴이 하루다. 쓰러뜨린 수가 아니라 지나간 거리로 셈한다
{
const C = (mech, pilot, at, q) => [mech, pilot, at, { name: '카르덴 전초', ...q }], KM = 4;
const col = (S, u) => (S.stage || 0) * S.w + u.x;
Kit.add('d33', {
  title: '아흐레', en: 'Nine Days', when: '조약 96년 7월', where: '동부 전선', thumb: 'advance',
  mood: { before: 'wind', after: 'route_d', prep: 'mock' },
  before: `
= 조약 96년 7월 9일 : 동부 전선, 아흐레 만에 200킬로미터 전진. // 리드가 직접 씀. 고쳐 쓰지 않은 첫 발표문
~ map_room 0 0 1.05 4 0 1.12
<<plan 작전 '긴 걸음'. 여덟 달
첫째 달 | 포격
둘째 달부터 일곱째 달 | 포격하며 전진
여덟째 달 | 고원 밑 도착
예상 손실 | **4만**
! 전부 지움. 아래에 새로
1일에서 3일 | 참호를 지나친다. 싸우지 않는다
4일에서 6일 | 강을 건넌다. 다리는 끊지 않는다
7일에서 9일 | 고원 밑. 멈춘다
예상 손실 | 4천. **그래도 4천**
>>

[대시 l, 리드 r]
리드는 '그래도'라는 말을 연필로 썼다가 펜으로 다시 썼다.

대시: 저는 원래 뛰는 걸 싫어합니다만. 여덟 달을 걷느니 아흐레를 뛰겠습니다.
리드: 뛰면 지나치는 사람이 많아집니다. 지나치면 안 죽습니다. 저쪽도, 우리도요.
체이스: 멈추면 죽고. 안 그래?
리드: 그러니까 멈추지 말고. 다들 따라올 수 있겠습니까?
---
~ silver_dock 0 0 1.05 4 0 1.12
[서니 l, 리드 r]
새 기체는 검었다. 어깨에서 허리까지 접힌 날개가 있었다. 서니가 휠을 돌리자 날개가 펴졌다. 공장 바닥의 절반이 어두워졌다.

서니: 블랙헤론이에요. 날개 밑에 있으면 위에서 안 보여요. 열도 안 보이고요. 한 부대를 통째로 숨길 수 있어요.
리드(down): 저 혼자 숨는 게 아니네요.
서니: 네. 혼자 숨으면 날개가 아까워요. 농담이에요. 아니, 진담이에요.
---
[리드 l]
이그렛은 창고로 들어갔다. 다섯 해를 같이 걸은 기체다. 무릎에 쟁기를 끈 자국이 있었다. 리드는 창고 문을 닫고 두 번 당겨 보았다.

[플린트 l, 콜트 r]
밖에는 군복을 입은 플린트가 서 있었다. 소매가 손목 위로 한 뼘 올라가 있었다.

콜트: 형, 군대 싫다면서.
플린트: 하나가 남는대서.
콜트: 안 맞는데.
플린트(down): 그래서 남았대.`,
  after: `
~ advance 0 0 1.05 4 0 1.12
^ d33a wide 50 50 1.04
아흐레째 저녁에 멈추었다. 멈추라고 한 자리에서 멈춘 것이 더 놀라웠다고 기자들이 썼다. 뒤에는 지나쳐 온 참호가 있었다. 참호의 병사들은 자기들이 포위된 줄도 몰랐다가 손을 들고 나왔다. 아침을 먹고 있었다고 했다.

<<ledger 이름의 방. 7월 1일에서 9일
헤이븐 | 이름 311
카르덴 | 이름 402
**예상** | 8천
~ 에코 린. 두 번 셈
>>
---
~ village_road 0 0 1.05 3 0 1.1
[콜트 l, 플린트 r]
지나온 마을에서 사람들이 나왔다. 길가에 서서 모자를 흔들었다. 아이 하나가 콜트에게 사과를 던졌다. 콜트가 받았다. 환호가 났다.

콜트는 스무 살이었다. 파일드라이버의 어깨에 서서 그 소리를 오래 들었다. 사과는 먹지 않고 주머니에 넣었다.

플린트(down): 저거 먹어. 상해.
콜트: 형도 들었지? 방금 거.
플린트(down): 들었어. 배고픈 사람들이 내는 소리야. 내가 알아.
---
[이든 l, 리드 r]
이든이 수첩을 들고 왔다. 물어볼 것이 많았는데 하나만 물었다.

이든: 기분이 어때요?
리드: 좋습니다.

대답이 바로 나왔다. 사실이었다. 이든이 사진을 찍었다. 스물두 살 때의 사진과 같은 얼굴이라고 다들 말했다. 그 사진을 아는 사람은 이제 열 명이 안 되었다.
---
~ name_office 0 0 1.05 3 0 1.1 night
^ d33b wide 50 50 1.03
[에코 l]
<<newspaper 헤이븐 일보. 7월 11일
**아흐레의 사령관**
"기분이 좋습니다." 위트록 사령관, 고원 밑에서 멈추다
본지는 '대리'라는 말을 오늘부터 쓰지 않기로 함
>>

에코가 사진을 오려 이름의 방 벽에 붙였다. 서랍장 위의 빈자리였다. 한 발 물러서서 보았다. 밑에는 아흐레 동안 온 이름이 쌓여 있었다. 에코는 의자에 올라가 사진을 도로 떼었다. 압정 구멍이 네 개 남았다.

석 달이라는 말은 그해 가을까지 아무도 하지 않았다. 가을에는 잊어버렸다.`,
  battle: {
    look: 'trench', ground: 'gd33', base: ',', music: 'march', item: 'photo',
    map: [
      '1,,,,,T,,,,,,T,,,,,,',
      '1,,,,TT,,,,,TT,,,^,,',
      '11,,,T,,,,,,T,,,^^,,',
      '11,,,T,,rr,,T,,,,,,,',
      '11,,,TT,,,,,TT,,,,,,',
      'gggggggggggggggggggg',
      '11,,,,T,,,,,,T,,,,,,',
      '11,,,TT,,,,,TT,,rr,,',
      '1,,,,T,,,,,,T,,,,,,,',
      '1,,,,TT,,,,,TT,,,,,,',
      ',,,,,,T,,,,,,T,,,,,,'],
    stages: [
      { ground: 'gd33x', base: 'g', text: '넷째 날', sub: '강이 보인다. 다리는 끊지 않는다',
        map: ['1bbb,,,,WWW,,,,bbbb,', '1bbb,,,,WWW,,,,bbbb,', '11bb,,,,WWW,,,,bbbb,', '11,,,,,,===,,,,,,,,,', '11,,,,,,WWW,,,,,,,,,', 'ggggggg,WWW,gggggggg', '11,,,,,,WWW,,,,,,,,,', '11bbb,,,===,,,,,,,,,', '1bbbb,,,WWW,,,bbbbb,', '1bbbb,,,WWW,,,bbbbb,', ',,,,,,,,WWW,,,,,,,,,'],
        foes: [C('wolverine', 'raider', [9, 3], { ai: 'hold' }), C('ibex', 'vet', [9, 7], { ai: 'hold' }), C('jackal', 'scout', [13, 4]), C('jackal', 'scout', [14, 8]), C('ibex', 'gunner', [17, 5], { ai: 'hold' })], hard: [C('wolverine', 'raider', [12, 6]), C('ibex', 'vet', [18, 3], { ai: 'hold' })] },
      { ground: 'gd33y', base: 'g', text: '일곱째 날', sub: '고원 밑. 바람이 말라 있다',
        map: ['1,,,,,^^,,,,,,RR,,,,', '1,,,,,^,,,,,,,R,,,,,', '11,,,,,,,^^,,,,,,,,,', '11,,RR,,,,^,,,,^^,,,', '11,,R,,,,,,,,,,,^,,,', 'gggggggggggggggggggg', '11,,,,,,^,,,,,,,,,,,', '11,,,,,^^,,,RR,,,,,,', '1,,,,,,,,,,,R,,,,,,,', '1,,^^,,,,,,,,,,^^,,,', ',,,^,,,,RR,,,,,,^,,,'],
        foes: [C('grizzly', 'vet', [15, 5], { ai: 'hold', name: '산악 연대' }), C('wolverine', 'raider', [9, 5]), C('ibex', 'gunner', [12, 2], { ai: 'hold' }), C('ibex', 'gunner', [12, 9], { ai: 'hold' }), C('jackal', 'scout', [16, 7]), C('wolverine', 'raider', [17, 3])], hard: [C('grizzly', 'vet', [17, 7], { ai: 'hold', name: '산악 연대' }), C('wolverine', 'raider', [11, 6])] }],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'chase'], pick: ['dash', 'colt', 'flint', 'newt', 'cash', 'joy', 'ember', 'iris', 'basil'], n: 8 },
    foes: [C('jackal', 'scout', [7, 5]), C('badger', 'scout', [6, 2], { ai: 'hold' }), C('badger', 'scout', [6, 8], { ai: 'hold' }), C('ibex', 'gunner', [13, 4], { ai: 'hold' }), C('wolverine', 'raider', [15, 6])],
    hard: [C('ibex', 'gunner', [13, 8], { ai: 'hold' }), C('jackal', 'scout', [10, 3])],
    props: S => (S.stage ? [] : [{ img: 'netrack', x: 8, y: 1 }]),
    setup(S) { S.stage = 0; S.kn = 0; },
    rules: [
      Kit.R.limit(16, '보급이 끊어졌다', { k: '보급이 닿는 날' }),
      { // 날개 그늘: 턴이 시작될 때 리드의 세 칸 안에 있으면 두 칸 더 가고, 멀리서 쏜 총이 잘 안 맞는다
        turn: S => { const L = Kit.get(S, 'reed'); for (const u of Kit.ours(S)) { u.mv0 = u.mv0 || u.mv; u.eva0 = u.eva0 || u.eva; const on = Core.dist(u, L) <= 3; u.mv = u.mv0 + (u.id === 'reed' ? 1 : on ? 2 : 0); u.eva = u.eva0 + (on ? 12 : 0); u.tag = on && u.id !== 'reed' ? '그늘' : u.id === 'reed' ? '날개' : ''; u.tagC = '#CDD3E6'; } return []; },
        marks: S => { const L = Kit.get(S, 'reed'); return [{ kind: 'zone', x: L.x, y: L.y, r: 3 }, ...Kit.line(Array.from({ length: S.h }, (_, y) => [S.w - 1, y]), 'exit')]; },
        menu: (S, u) => u.id === 'reed' && u.x >= S.w - 1 ? [{ id: 'next', label: S.stage < 2 ? '멈추지 않고 지나간다' : '여기서 멈춘다', desc: S.stage < 2 ? '부대가 모두 다음 땅으로 넘어간다. 뒤에 남은 적은 두고 간다' : '정한 자리다', ico: 'line' }] : [],
        act: (S, u, id, k) => { if (id !== 'next') return null; S.flags.left = (S.flags.left || 0) + Kit.foes(S).length; if (S.stage >= 2) { S.flags.end = 1; S.flags.day = S.turn; return [{ t: 'done', x: u.x, y: u.y }]; } const ev = k.stage(S, S.stage, []); for (const v of Kit.ours(S)) { v.acted = true; const d = Math.round(v.mhp * 0.25); v.hp = Math.min(v.mhp, v.hp + d); v.en = v.men; } ev.push(...Kit.talk(S.stage === 1 ? '콜트: 저 사람들 아직 아침 먹고 있어요! 우리 지나간 거 모르나 봐요!\n리드: 놔둬. 다 먹게.' : '캐시: 다리 두 개 멀쩡하고, 통행료도 안 냈고. 장사 잘하네, 사령관 나리.\n체이스: 이틀 남았어. 더 빨리 갈 수 있어. 안 그래?')); return ev; },
        fought: (S, res) => { for (const s of res.steps) if (s.kill && Kit.get(S, s.d).side === 'e') S.kn++; return []; },
        hud: S => { const L = Kit.get(S, 'reed'), n = Math.min(200, Math.round(col(S, L) / (S.w * 3 - 1) * 200)); return [{ k: '지나온 거리', v: `${n}킬로미터` }, { k: '날짜', v: `${S.turn}일째` }, { k: '싸운 적', v: S.kn }]; },
        check: S => S.flags.end ? { win: 1 } : null },
    ],
    on: {
      2: `
에코: 왼쪽 참호는 우리를 봤어. 근데 안 믿어. 지도에 없는 데서 왔거든.
리드: 믿기 전에 지나가자.`,
      5: `
대시: 사령관님! 저는 원래 이런 말 안 합니다만, 이거 재미있는데요!
리드: 저도요. …적지 마세요, 이든 씨.`,
    },
    intro: `
리드: 싸우러 가는 게 아닙니다. 지나가는 겁니다. 제 날개 밑에 붙어 있으면 두 걸음을 더 갈 수 있습니다.
체이스: 그럼 다 같이 네 옆에서 뛰라고? 그거 재미있네, 위트록.
리드: 다들 준비된 거 맞죠? 아흐레입니다. 가요!`,
    goal: ['아흐레 안에 지도 세 장을 지나 정한 자리에서 멈춘다', '한 턴이 하루다. 리드가 오른쪽 끝에 닿으면 부대가 모두 넘어간다. 차례가 시작될 때 리드의 세 칸 안에 있으면 두 칸을 더 가고 덜 맞는다. 리드도 한 칸을 더 간다. 적은 다 물리치지 않아도 된다'],
    result: S => ({ parts: Math.max(3, 16 - (S.flags.day || 16)), note: `${S.flags.day || S.turn}일째에 도착. 싸우지 않고 지나친 적 ${S.flags.left || 0}대`, flags: { nine: (S.flags.day || 13) <= 9 ? 1 : 0 } }),
    outro: `
리드: 여기. 멈춰!
체이스: 더 갈 수 있는데.
리드: 응. 그래서 멈추는 거야.
에코: …방금 그 말, 적어 둘게.`,
  },
});
}
