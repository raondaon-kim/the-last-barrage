// 둑 46화 「파일드라이버」: 무전에서 노래가 한 줄씩 들린다. 열 줄이 끝나기 전에 아이들을 내려보낸다. 21화에 가르친 것이 여기서 답한다
{
const SONG = ['하나 박고 물러가라', '둘 박고 돌아보지 마라', '셋 박으니 보리 난다', '넷 박으니 밥이 된다', '다섯 박고 한잔하자', '여섯부터는 못 센다', '일곱은 내 아들 이름', '부딪치면 불이 날까 봐', '여덟은 네가 박아라', '아비가 등을 댔으니'];
const GAP = [[18, 0], [18, 9], [18, 2], [18, 7], [18, 1], [18, 8], [18, 3], [18, 6]], yes = S => S.save.flags.teach === 'yes', KID = ['k1', 'k2', 'k3'];
Kit.add('d46', {
  title: '파일드라이버', en: 'Piledriver', when: '조약 99년 6월', where: '고립된 능선', thumb: 'ridge_pile',
  mood: { before: 'night', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 99년 6월 21일 : 북부 능선, 소대 하나 연락 중. // 연락이 아니라 노래임
~ radio_room 0 0 1.05 4 0 1.12 night
심장이 모두 둑으로 간 뒤에 허수아비들은 섰다. 비어 버린 자리를 사람으로 메웠다. 북쪽 능선에 간 것은 콜트의 소대였다. 콜트와 훈련소에서 갓 나온 열두 명이었다.

그 능선이 사흘째 둘러싸여 있었다. 무전에서는 노래만 들렸다. 거스의 노래였다. 음정이 전부 반 칸씩 틀렸다.
---
[슬론 l, 리드 r]
<<verdict 센트리. 시험 판단 제41호
구할 사람 | 13
예상 손실 | 17
권고 | **구조하지 않음**
걸린 시간 | 0.2초
~ 사령부 작전과가 따로 계산한 답과 같음
>>

슬론: 두 시 십일 분입니다. 작전과의 계산은 네 시간 걸렸습니다. 답은 같습니다.

쏜의 의자가 있던 자리에는 아무것도 없었다. 다른 말을 할 사람이 없었다.
---
[엠버 l, 리드 r]
엠버가 들어왔다. 잠옷 위에 외투를 입고 있었다. 깃에 바늘이 꽂혀 있었다.

엠버: 숫자 다 읽었으면 비켜. 나는 간다.
리드: 불허한다. 손실이—
엠버: 쟤 음정 틀리는 거 들었어? 숨이 차서 그래. 뭘 하면서 부르고 있는 거야.

무전기에서 쿵, 소리가 났다. 노래가 한 박자 쉬었다가 다시 이어졌다. 말뚝을 박는 박자였다.
---
[에코 l, 리드 r]
사령관은 종이를 접었다. 네 번 접으니 더 접히지 않았다. 그것을 주머니에 넣지 않고 난로에 넣었다.

리드: 내가 갈게.

에코는 이미 신발을 신고 있었다. 왼쪽 끈만 묶으면 되었다. 에코가 끈을 묶다가 고개를 들었다. '간다'가 아니라 '갈게'였다.`,
  after: `
#if teach=yes
~ ridge_pile 0 0 1.05 4 0 1.12
^ d46b wide 50 50 1.03
[콜트 l, 리드 r]
열두 명이 내려왔다. 서로 어깨를 걸고 있었다. 콜트가 맨 뒤에서 걸었다. 얼굴에 흙이 묻어서 눈만 보였다.

콜트: 확인. 열둘. 다시 확인. …열셋입니다. 저까지요.
리드: 파일드라이버는.
콜트: 두고 왔습니다. 골짜기에 등을 대고 세워 놨어요. 무너뜨리는 건 두 번이고 쌓는 건 세 번이라고 배워서요. 세 번째에 물러났습니다.

사령관은 콜트의 어깨를 잡았다. 스물세 살의 어깨였다. 견장이 헐거웠다. 그것을 떼었다.

리드: 제대다. 지금. 여기서.
콜트: 명령입니까?
리드: …부탁이야.
---
[콜트:down l, 리드 r]
콜트(down): 저 할 줄 아는 게 이거밖에 없는데요.
리드: 돌담 쌓을 줄 알잖아. 내가 봤어.

콜트는 능선을 돌아보았다. 확인이라고 말하지 않았다. 고개만 끄덕였다. 그러고는 훈련생들의 수첩에 하나씩 이름을 적어 주었다. 올드라이트, 플린트의 집, 문은 안 잠근다.

엠버가 콜트를 앉혔다. 외투 단추가 다섯 개 다 없었다. 엠버는 바늘을 깃에서 뽑았다. 그날 밤에 다섯 개를 다 달았다.
---
~ name_office 0 0 1.05 4 0 1.12 night
[에코 l, 리드 r]
이름의 방에 목수가 와 있었다. 전에 가져간 나무로 서랍을 하나 미리 짜 두었다고 했다. 에코는 그것을 받지 않았다.

에코: 도로 가져가세요. 이번에는 안 써요.
#else
~ ridge_pile 0 0 1.05 4 0 1.12
[리드 l]
노래는 여덟에서 멈추었다. 능선은 조용했다. 새가 먼저 울었다.

^ d46c wide 50 50 1.03
열두 명이 내려왔다. 맨 뒤에서 걸어온 것은 훈련생 주노였다. 두 손에 나무토막을 들고 있었다. 네 번 고쳐 단 발판이었다.

훈련생: 떼어 주셨어요. 이제 발이 닿는다고요. 다음 사람한테 달아 주래요.
리드: 콜트는.
훈련생: 물러서는 건 못 배웠다고 하셨어요. 그래서 저희한테는 가르쳐 준다고요. 뒤를 보지 말고, 왼발부터래요.
---
~ name_office 0 0 1.05 4 0 1.12 night
[에코 l, 리드:down r]
이름의 방에 종이가 한 장 왔다. 아흔아홉 장 가운데 하나였다. 에코는 그것을 쓰지 않았다. 칸을 비운 채 사령관 앞에 놓았다. 이름은 연필로 귀퉁이에만 적혀 있었다.

사령관은 종이를 들었다. 입을 열었다가 닫았다.

리드(down): …확인했다.
에코: 읽어.
리드(down): 확인했다고 했다.
에코(shout): 읽어! 네가 읽어!

에코가 소리친 것은 열두 해 만이었다. 등불의 유리가 울렸다.
---
[리드:down r]
리드(down): 콜트.
리드(down): …콜트 필즈.

네 글자였다. 다 읽는 데 오래 걸렸다. 에코는 서랍에 새 이름표를 끼웠다. 발판은 서랍에 들어가지 않았다. 의자 밑에 놓았다. 에코의 발이 닿는 높이였다.
#end
---
~ ridge_pile 4 0 1.12 0 0 1.05 dusk
^ d46a wide 50 50 1.03
[]
파일드라이버는 아직 그 능선에 서 있다. 옆에 말뚝이 한 줄로 박혀 있다. 
#if teach=yes
세어 보면 여섯 개다. 일곱 번째는 구멍만 파여 있다.
#else
세어 보면 여덟 개다. 여덟 번째는 반만 들어가 있다.
#end`,
  battle: {
    look: 'plateau', ground: 'gd46', base: ',', music: 'elegy', item: 'coltnote',
    map: [
      'RRRR^^^RRRR^^^^RRR,,,2',
      'RR,,,,,,,,,,,,,,^R,,,2',
      ',,,,,h,,,,,R,,,,,,,,,,',
      '1,1,,,,,4,,,,,,,,,,,,2',
      ',1,,,,R,,,,,5,,,,,,,,2',
      '1,1,,,,,,,5,,,,,,,,,,2',
      ',1,,,,,4,,,,,,,,,,,,,2',
      ',,,,h,,,,,,R,,,,,,,,,,',
      'RR,,,,,,,,,,,,,,^R,,,2',
      'RRRR^^^RRRR^^^^RRR,,,2'],
    marks: '1245', start: '1',
    party: { must: ['reed', 'echo', 'ember'], pick: ['newt', 'kit', 'chase', 'joy', 'sunny', 'sloane', 'lexi'], not: ['colt'], n: 7 },
    foes: [['wolverine', 'elder', '4', { name: '케인의 산악대' }], ['jackal', 'raider', '4', { name: '케인의 산악대' }], ['badger', 'raider', '5', { name: '케인의 산악대' }], ['cutter', 'ranger', '5', { name: '케인의 산악대' }], ['jackal', 'ranger', '2', { name: '케인의 산악대' }], ['badger', 'elder', '2', { name: '케인의 산악대' }]],
    hard: [['cutter', 'ranger', '5', { name: '케인의 산악대' }], ['badger', 'elder', '2', { name: '케인의 산악대' }]],
    props: [{ img: 'rock', x: 5, y: 2 }, { img: 'deadtree', x: 9, y: 1, tall: 1 }, { img: 'deadtree', x: 13, y: 8, tall: 1 }],
    preload: ['folk'],
    setup(S, k) {
      const c = k.spawn(S, 'colt', 'colt', 'piledriver', 'n', 17, 4, { ...k.D.gear(S.save, 'colt', 'd46'), hpK: { story: 1.8, normal: 1.25, hard: 1.05 }[S.diff] }); c.x = 17; c.y = 4; c.guest = 1; c.tag = '말뚝 박는 중'; c.tagC = '#F0BE3C'; S.stk = 0; S.left0 = 0;
      [['k1', '주노 분대', 16, 3], ['k2', '토마 분대', 16, 5], ['k3', '릴라 분대', 15, 4]].forEach(([id, n, x, y], i) => { const u = k.spawn(S, id, 'none', 'folk', 'n', x, y, { hpK: { story: 5, normal: 4, hard: 3.4 }[S.diff] }); u.name = n; u.go = [2, 4, 6][i]; u.tag = '대기'; u.tagC = '#CFE6D6'; });
      const e = Kit.get(S, 'ember'); e.mv0 = e.mv; e.mv += 3;
    },
    rules: [
      { turn: S => {
          const ev = []; if (S.turn <= 10) ev.push({ t: 'sound', id: 'radio' }, ...Kit.talk(`*콜트: ♪ ${SONG[S.turn - 1]}`));
          if (S.turn === 1) ev.push(...Kit.talk('엠버: 나 먼저 간다. 뒤에 바짝 붙어.')); if (S.turn === 2) { const e = Kit.get(S, 'ember'); e.mv = e.mv0; }
          if (S.turn === 3) ev.push(...Kit.talk('*센트리: 권고. 귀환. 성공률 삼십일 퍼센트.\n리드: 계속 가.')); if (S.turn === 5) ev.push(...Kit.talk('*센트리: 권고. 귀환. 성공률 십일 퍼센트.\n리드: 누가 저것 좀 꺼.\n슬론: 껐습니다. 두 시 사십 분입니다.'));
          const c = Kit.get(S, 'colt'); if (S.turn === 7 && yes(S)) { c.walk = 1; c.tag = '물러서는 중'; ev.push(...Kit.talk('콜트: 여섯부터는 못 센다! 그러니까 여섯에서 물러섭니다! 배운 대로요!\n에코: …잘 가르쳤네.')); }
          if (S.turn === 7 && !yes(S)) ev.push(...Kit.talk('리드: 콜트! 내려와! 여섯까지 박았잖아!\n*콜트: 다들 준비된 거 맞죠? …저 이다음을 몰라요. 박는 것까지만 봤거든요. 밤에요. 창고에서요.'));
          return ev; },
        before: S => {
          const ev = [], c = Kit.get(S, 'colt'), cells = [];
          if (!c.walk && !c.gone && S.stk < GAP.length) for (let i = 0; i < 1; i++) { const [x, y] = GAP[S.stk]; if (!Core.at(S, x, y)) { S.terr[y][x] = 'p'; cells.push({ x, y }); } S.stk++; }
          if (cells.length) ev.push({ t: 'sound', id: 'hammer' }, { t: 'shake', ms: 260 }, { t: 'terr', cells, sound: 'hammer' });
          for (const id of KID) { const u = Kit.get(S, id); if (u.gone || u.hp <= 0 || S.turn < u.go) continue; if (S.turn === u.go) { u.tag = '내려가는 중'; if (id === 'k1') ev.push(...Kit.talk('*콜트: 첫 분대 내려갑니다! 뒤 보지 말고! 왼발부터!')); } ev.push(...Kit.walk(S, u, { x: 0, y: 4 }, 4)); if (u.x <= 1) { u.gone = 1; S.left0++; ev.push({ t: 'leave', id }, ...Kit.talk(['훈련생: 네 명 내려왔습니다! 위에 여덟 명 남았습니다!', '훈련생: 네 명 더요! 교관님이 노래를 안 멈추세요!', '훈련생: 마지막 분대입니다! 교관님은… 뒤에 오신다고 했습니다!'][S.left0 - 1])); } }
          if (c.walk && !c.gone) { ev.push(...Kit.walk(S, c, { x: 0, y: 4 }, 6)); if (c.x <= 1) { c.gone = 1; ev.push({ t: 'leave', id: 'colt' }); } }
          return ev; },
        menu: (S, u) => { const out = []; if (u.id === 'ember') { const p = KID.map(i => Kit.get(S, i)).find(p => !p.gone && p.hp > 0 && p.hp < p.mhp && Core.dist(p, u) <= 1); if (p) out.push({ id: 'sew', label: '꿰매 준다', desc: `${p.name}의 HP 절반을 채운다`, ico: 'mend' }); } const c = Kit.get(S, 'colt'); if (u.id === 'reed' && !yes(S) && !c.gone && Core.dist(c, u) <= 1 && !S.used.beg) out.push({ id: 'beg', label: '내려가자고 한다', desc: '콜트가 대답한다', ico: 'mic' }); if (c.hp > 0 && c.hp < c.mhp && !c.gone && Core.dist(c, u) <= 1) out.push({ id: 'patch', label: '파일드라이버를 받쳐 준다', desc: '콜트의 HP를 20% 채운다', ico: 'wrench' }); return out; },
        act: (S, u, id) => {
          if (id === 'sew') { const p = KID.map(i => Kit.get(S, i)).find(p => !p.gone && p.hp > 0 && p.hp < p.mhp && Core.dist(p, u) <= 1), n = Math.min(p.mhp - p.hp, Math.round(p.mhp / 2)); p.hp += n; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: p.id, text: '+' + n, c: '#CFE6D6' }, ...(Kit.once(S, 'sew') ? Kit.talk('엠버: 가만있어. 실은 많아. 천천히 써도 돼.') : [])]; }
          if (id === 'patch') { const c = Kit.get(S, 'colt'), n = Math.min(c.mhp - c.hp, Math.round(c.mhp * 0.2)); c.hp += n; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: 'colt', text: '+' + n, c: '#CFE6D6' }]; }
          if (id === 'beg') { S.used.beg = 1; return Kit.talk('리드: 콜트. 같이 가자. 다들 준비된 거 맞지?\n콜트: 그 말이요. 제가 애들한테도 했어요. 마흔일곱 명한테요.\n리드: 내려가자니까.\n콜트: 제가 내려가면 여기가 열려요. 애들 등이 저쪽이고요. …대장이 가르쳐 준 거 아니에요. 제가 그냥 본 거예요. 대장은 삽 배우라고 했어요.\n리드: …\n콜트: 삽도 잘해요, 저.'); }
          return null; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && KID.includes(s.d)) { S.hurtK = (S.hurtK || 0) + 1; ev.push(...Kit.talk('*콜트: 업어! 두고 오지 마! 업고 가!')); } return ev; },
        hud: S => { const c = Kit.get(S, 'colt'); return [{ k: '노래', v: `${Math.min(10, S.turn)}/10줄` }, { k: '내려온 분대', v: `${S.left0}/3` }, ...(c.gone ? [] : [{ k: '파일드라이버', v: Math.round(c.hp / c.mhp * 100) + '%' }])]; },
        marks: S => [...[3, 4, 5].map(y => ({ kind: 'line', x: 0, y })), ...GAP.slice(S.stk, S.stk + 1).map(([x, y]) => ({ kind: 'spot', x, y, n: '다음 말뚝', soft: 1 }))],
        check: S => { const c = Kit.get(S, 'colt'); if (c.hp <= 0) return { lose: '노래가 멈추었다' }; if ((S.hurtK || 0) > 1) return { lose: '훈련생들이 내려오지 못했다' }; if (KID.every(i => { const u = Kit.get(S, i); return u.gone || u.hp <= 0; }) && (!yes(S) || c.gone)) return { win: 1 }; return S.turn > 13 ? { lose: '길이 다시 막혔다' } : null; } },
      Kit.R.waves({
        3: { foes: [['jackal', 'raider', '2', { name: '케인의 산악대' }], ['wolverine', 'raider', '2', { name: '케인의 산악대' }]], say: '*케인의 산악대: 저놈 아직도 불러? 사흘째야!\n*산악대: 노래가 안 멈추니까 총을 어디다 쏴야 될지 모르겠어!' },
        5: { foes: [['jackal', 'ranger', '4', { name: '케인의 산악대' }], ['stray', 'raider', '5', { name: '케인의 산악대' }]], hard: [['wolverine', 'elder', '4', { name: '케인의 산악대' }]] },
        6: { foes: [['badger', 'raider', '2', { name: '케인의 산악대' }], ['cutter', 'elder', '2', { name: '케인의 산악대' }]], hard: [['jackal', 'ranger', '2', { name: '케인의 산악대' }]] },
      }),
    ],
    intro: `
*콜트: ♪ 하나 박고… 아, 안테나 켜져 있었네. 사령부, 안 오셔도 됩니다. 확인만 하세요. 열둘, 멀쩡합니다.
리드: 콜트. 들리지?
*콜트: …어? 대장이다. 진짜 대장 목소리다.
리드: 의자 당겨 앉아 있어. 금방 갈게. 다들 준비된 거 맞지?
에코: 오랜만에 듣네. 그 말.`,
    goal: S => ['열두 명을 능선에서 내려보낸다', '콜트가 한 턴에 말뚝 하나로 뒤쪽을 막는다. 훈련생 분대는 둘째, 넷째, 여섯째 턴에 내려오기 시작해 왼쪽 끝까지 걷는다. 길을 열고 콜트가 쓰러지지 않게 한다'],
    result: S => ({ parts: S.left0 === 3 ? 5 : 2, note: `내려온 분대 ${S.left0} / 3`, dead: yes(S) ? [] : ['colt'], flags: { coltLive: yes(S) ? 'yes' : 'no' } }),
    outro: S => yes(S) ? '콜트: 열둘! …열셋! 다 내려왔습니다!\n엠버: 앉아. 앉으라고. 단추가 하나도 없네, 얘가.' : '훈련생: 열두 명, 다 내려왔습니다!\n*콜트: ♪ 여덟은… 네가… 박아라. …아. 여기 높아서 바다도 보이네요. 대장.\n리드: 콜트. 콜트?\n에코(down): …무전기는 켜져 있어. 바람 소리만 나.',
  },
});
}
