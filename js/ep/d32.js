// 둑 32화 「이름의 방」: 단서 셋으로 집 여섯 가운데 하나를 고른다. 잘못 열면 매복이고, 맞게 열면 다섯 사람을 태워 나온다
{
const HS = [ // 이름, 칸, 우물, 사과나무, 길가
  ['방앗간 옆집', 4, 3, 1, 0, 1], ['언덕 밑집', 9, 1, 1, 1, 0], ['세 갈래 집', 15, 3, 0, 1, 1], ['둑길 끝집', 5, 10, 0, 0, 0], ['돌담집', 12, 11, 1, 0, 0], ['숲가 집', 19, 10, 0, 1, 0]];
const CL = [ // 단서 자리와 말
  [8, 7, '빈 통조림', h => h[3] ? '통조림 다섯 개. 깨끗이 씻었어. 물을 아끼지 않은 거야. 우물이 있는 집이야.' : '통조림 다섯 개. 눈을 녹여 먹은 자국이 있어. 우물이 없는 집이야.', h => (h[3] ? '우물 있음' : '우물 없음')],
  [17, 6, '나무 십자가', h => h[4] ? '무덤 표시에 사과나무 가지를 썼어. 새로 꺾은 거야. 집에 사과나무가 있어.' : '무덤 표시가 문짝 널빤지야. 둘레에 나무가 없는 집이라는 뜻이지.', h => (h[4] ? '사과나무 있음' : '사과나무 없음')],
  [11, 8, '끊긴 전화선', h => h[5] ? '선을 끊은 게 아니라 옮겼어. 길 쪽으로. 지나가는 차 소리를 세고 있었던 거야. 길가 집이야.' : '선이 길에서 멀어지는 쪽으로 끌려갔어. 길에서 떨어진 집이야.', h => (h[5] ? '길가' : '길에서 떨어짐')]];
const load = u => (u.id === 'joy' ? 2 : 1), who = ['데이비', '중사 할런', '일병 모', '취사병 게일', '들것의 덱스'];
Kit.add('d32', {
  title: '이름의 방', en: 'The Name Office', when: '조약 96년 4월', where: '참모본부 4층과 전선 너머', thumb: 'name_office',
  mood: { before: 'wind', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 96년 4월 2일 : 북부 전선, 특이 사항 없음. 전사 0명 추가. // 0명은 셀 수 없었다는 뜻
~ name_office 0 0 1.05 4 0 1.12
<<letter 전사 통지서. **반송됨**
데이비 모건 상병은 95년 12월 북부 전선에서 용감하게 전사하였음
유품 | 손목시계 1점
~ 참모본부
! 뒷면에 적힌 글: 제 아들은 왼손잡이입니다. 시계를 오른쪽에 찹니다. 왼쪽 손목에 시계 자국이 있는 이 사람은 제 아들이 아닙니다.
! 이분 어머니도 기다리고 계실 겁니다. 빨리 알려 드리세요.
>>
---
[에코 l, 리드 r]
사령관 대리가 되고 석 달이 지났다. 끝나는 날이라는 말을 꺼낸 사람은 없었다. 리드가 먼저 한 일은 양식을 바꾸는 것이었다. 전사 보고서의 첫 칸에 숫자를 적게 되어 있었다. 그 칸을 지우고 이름을 적게 했다.

리드: 다섯 명이면 이름 다섯 개를 적어 주십시오. 오백 명이면 오백 개를 적고요.
퀼: 종이가 모자랍니다.
리드: 종이는 제가 구하겠습니다.

4층 기록실의 문패가 바뀌었다. 에코가 연필로 썼다. "이름의 방." 책상 하나, 서랍 마흔네 개짜리 장 하나로 시작했다.
---
[쏜 l, 리드 r]
첫 손님은 이름을 찾으러 온 사람이 아니었다. 군복에 단추가 다섯 개였다.

쏜: 벌을 받으러 왔습니다. 이유는 셋입니다. 첫째, 하얀 깃발을 쏘라고 했습니다. 둘째, 무죄를 받았습니다. 셋째, 잠을 잡니다.
리드(down): 벌은 제가 줄 게 없습니다.
쏜: 그럼 일을 주십시오. 북부 전선 너머의 길을 압니다. 그 상병이 있던 데입니다. 저도 거기서 석 달을 숨어 있었습니다.

에코가 통지서를 뒤집었다. 시계 자국이라는 말 밑에 손가락을 댔다.

에코: 시신이 다른 사람이면, 이 사람은 어디 있는데?
---
~ map_room 0 0 1.05 3 0 1.1
[헌터 l, 리드 r]
<<map 전선 너머의 빈집 여섯 채
방앗간 옆집 | 우물. 길가
언덕 밑집 | 우물. 사과나무
세 갈래 집 | 사과나무. 길가
둑길 끝집 | 아무것도 없음
돌담집 | 우물
숲가 집 | 사과나무
! 다섯 명이 석 달을 살았으면 자국이 남는다
>>

헌터: 틀린 문을 열면 저쪽도 듣습니다.
리드: 셋만 확인하면 됩니다. 우물, 나무, 길. 그러면 한 집이 남습니다.
에코: 너 방금 총장님처럼 말했다.
리드: 그래? 나는 문을 열 거야. 다 확인하고 나서.
에코: 응. 그건 다르네.`,
  after: `
~ camp 0 0 1.05 4 0 1.12 night
[데이비 l, 에코 r]
다섯이 다 왔다. 수염이 자라서 누가 누구인지 알아보기 어려웠다. 에코가 한 사람씩 이름을 물었다. 마지막 사람은 시계를 오른쪽에 차고 있었다. 시계는 없고 자국만 있었다.

데이비: 추워서 옆 사람한테 채워 줬어요. 손이 자꾸 찬다고 해서요. 그 친구, 이름은 레너드예요. 레너드 콥. 저 말고 그 친구 집에 편지가 가야 돼요.
에코: 알아. 어머니가 그렇게 쓰셨어.
데이비: 우리 엄마가요?
---
~ name_office 4 0 1.12 0 0 1.05
^ d32a wide 50 50 1.04
어머니는 이틀 걸려서 왔다. 이름의 방의 긴 의자에 앉지 않고 서 있었다. 문이 열렸을 때 어머니가 먼저 본 것은 얼굴이 아니라 손목이었다. 오른쪽이었다. 그다음에 얼굴을 보았다.
---
[에코:down l]
에코가 장부를 폈다. 전사자 명부였다. 여덟째 장, 스물두째 줄. 자를 대고 선을 그었다. 이 방이 생기고 처음으로 이름을 하나 지웠다. 그 밑에 다른 이름을 하나 적었다.

자를 든 손이 멈추었다. 어깨가 두 번 움직였다. 솔트필드에서도, 다리에서도, 비석 앞에서도 그런 적이 없었다. 우리는 창밖을 보았다. 볼 것은 없었다.
---
~ hq_lobby 0 0 1.05 -3 0 1.1
[헌터 l, 리드 r]
헌터: 통지서 말입니다. 우편으로 보내지 마십시오.
리드(down): 그럼 어떻게 보냅니까?
헌터: 제가 걸어서 가져가겠습니다. 문 앞에서 읽어 드리고, 물으시면 대답하고. 때리시면 맞고요.
리드(down): 이번 달에 이백십사 통입니다.
헌터: 신발을 한 켤레 더 주시면 됩니다.
---
[쏜 l, 리드 r]
쏜은 다시 벌을 달라고 했다. 리드는 의자를 하나 내주었다. 자기 책상의 맞은편이었다.

리드(down): 제가 듣기 싫어할 말을 해 주십시오. 매일요.
쏜: 그게 벌입니까.
리드: 네.
쏜(down): 더 큰 벌이군요. 서로에게요.
---
~ hq_dawn 0 0 1.05 4 0 1.12
[]
<<order 참모본부 공시
전사 통지는 사람이 직접 전한다
보고서의 첫 칸에는 이름을 적는다
**숫자만 적힌 보고서는 돌려보낸다**
~ 사령관 대리 리드 위트록
>>

병사들이 벽 앞에 서서 그것을 오래 읽었다. 떼어 가는 사람이 있어서 세 번 다시 붙였다. 헌터의 새 신발은 그해 여름을 넘기지 못했다.`,
  battle: {
    look: 'stubble', ground: 'gd32', base: ',', music: 'wind', item: 'notice',
    map: [
      '^^,,,,,,,,,,,,,,,,,,^^',
      '1,,,,,,,,,,,,,,,,,,,,2',
      '11,,,,,,,,,,,,,,,,,,,2',
      '11,,,,,,,,,tt,,,,,,,,,',
      '11,,,,,,,,,,t,,,,,,,,,',
      'gggggggggggggggggggggg',
      '1,,,,,,,,,,,,,,,,,,,,3',
      ',,,tt,,,,,,,,,,,,,,,,3',
      ',,,,,,,,,,,,,,,,tt,,,,',
      ',,,,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,^^,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,,,',
      '^,,,,,,,,,,,,,,,,,,,,^'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo'], pick: ['joy', 'iris', 'newt', 'ember', 'dash', 'colt', 'flint', 'cash', 'basil', 'tally'], n: 7 },
    foes: [['jackal', 'scout', [9, 5], { name: '순찰대' }], ['badger', 'scout', [14, 6], { name: '순찰대' }], ['wolverine', 'raider', [17, 3], { name: '순찰대' }], ['jackal', 'scout', [12, 9], { name: '순찰대' }]],
    hard: [['ibex', 'vet', [19, 6], { name: '순찰대' }]],
    preload: ['house_grey', 'house_red'],
    props: () => [...HS.map((h, i) => ({ img: i % 2 ? 'house_red' : 'house_grey', x: h[1], y: h[2] - 1, w: 1, h: 2, tall: 1 })), ...HS.filter(h => h[3]).map(h => ({ img: 'well', x: h[1] + 1, y: h[2] })), ...HS.filter(h => h[4]).map(h => ({ img: 'appletree', x: h[1] - 1, y: h[2] })), { img: 'silo', x: 2, y: 3, tall: 1 }],
    setup(S, k) { S.ans = Math.floor(S.r() * 6); S.clue = {}; S.open = {}; S.inn = 0; S.out = 0; for (const h of HS) S.terr[h[2]][h[1]] = '#'; const t = k.spawn(S, 'thorne', 'thorne', 'skua', 'p', 2, 6, { hpK: 1.3 }); t.guest = 1; },
    rules: [
      Kit.R.limit(16, '새벽이 왔다. 순찰대가 온 길을 막았다', { k: '날 밝기까지' }),
      Kit.R.keep('thorne', '길을 아는 쏜이 쓰러졌다'),
      { // 단서
        menu: (S, u) => { const o = []; CL.forEach((c, i) => { if (!S.clue[i] && Core.dist(u, { x: c[0], y: c[1] }) <= 1) o.push({ id: 'clue:' + i, label: '자국을 살펴본다', desc: c[2], ico: 't_paper' }); }); if (u.id === 'thorne' && !S.used.thorne && Object.keys(S.clue).length < 3) o.push({ id: 'recall', label: '숨어 있던 때를 떠올린다', desc: '가지 않고 단서 하나를 안다. 한 번뿐이다', ico: 'watch' });
          if (!S.found) HS.forEach((h, i) => { if (!S.open[i] && Core.dist(u, { x: h[1], y: h[2] }) <= 1) o.push({ id: 'open:' + i, label: '문을 두드린다', desc: h[0], ico: 't_door' }); }); else { const h = HS[S.ans]; if (S.inn > 0 && !u.load && Core.dist(u, { x: h[1], y: h[2] }) <= 1 && u.id !== 'thorne') o.push({ id: 'load', label: '태운다', desc: `남은 사람 ${S.inn}명. 태운 기체는 걸음이 한 칸 준다`, ico: 'stretcher' }); if (u.load && u.x <= 1) o.push({ id: 'drop', label: '내려 준다', desc: '우리 편 쪽이다', ico: 'line' }); } return o; },
        act: (S, u, id) => { const h = HS[S.ans]; const tell = i => { S.clue[i] = CL[i][4](h); return Kit.talk((u.id === 'echo' ? '에코: ' : u.id === 'thorne' ? '쏜: ' : u.name + ': ') + CL[i][3](h)); };
          if (id.startsWith('clue:')) { const i = +id.slice(5); return [{ t: 'done', x: CL[i][0], y: CL[i][1] }, ...tell(i)]; }
          if (id === 'recall') { S.used.thorne = 1; const i = [0, 1, 2].find(i => !S.clue[i]); return [...Kit.talk('쏜: 결론부터 말씀드리겠습니다. 저라면 이렇게 숨습니다.'), { t: 'note', text: `${CL[i][2]}에 가지 않고 알았다: ${S.clue[i] = CL[i][4](h)}` }]; }
          if (id.startsWith('open:')) { const i = +id.slice(5); S.open[i] = 1; if (i === S.ans) { S.found = 1; S.inn = 5; const ev = [{ t: 'sound', id: 'clap' }, ...Kit.talk('*데이비: …암구호.\n리드: 몰라. 석 달 전 거야. 데이비 모건, 시계는 오른쪽에 차지?\n*데이비: …문 열어. 우리 편이야. 우리 엄마를 아는 사람이야.\n에코: 다섯. 다 있어.')]; for (const f of [['jackal', 'scout', '2'], ['wolverine', 'raider', '3'], ...(S.diff === 'hard' ? [['ibex', 'vet', '2']] : [])]) { const v = Battles.d32.foe(S, [...f, { name: '추격대' }]); ev.push({ t: 'look', id: v.id }); } return ev; } S.flags.wrong = (S.flags.wrong || 0) + 1; const a = Battles.d32.foe(S, ['badger', 'raider', [HS[i][1], HS[i][2] + 1], { name: '매복' }]), b = Battles.d32.foe(S, ['jackal', 'scout', [HS[i][1] + 1, HS[i][2] + 1], { name: '매복' }]); return [{ t: 'sound', id: 'alert' }, { t: 'look', id: a.id }, ...Kit.talk('*카르덴 병사: 누구냐!\n리드: 아니야, 이 집이 아니야! 물러나!')]; }
          if (id === 'load') { const n = Math.min(S.inn, load(u)); u.load = n; S.inn -= n; u.mv = Math.max(3, u.mv - 1); u.tag = `태운 사람 ${n}`; return [{ t: 'pop', id: u.id, text: '태웠다', c: '#BFE8C8' }, ...(Kit.once(S, 'load') ? Kit.talk('*중사 할런: 다친 놈부터. 덱스부터 태워 줘.\n조이: 예약하신 분, 순서대로 모실게요!'.replace('조이', u.id === 'joy' ? '조이' : u.name)) : [])]; }
          if (id === 'drop') { S.out += u.load; const nm = who.slice(S.out - u.load, S.out).join(', '); u.load = 0; u.mv++; u.tag = ''; return [{ t: 'pop', id: u.id, text: `${S.out}/5`, c: '#BFE8C8' }, { t: 'note', text: `돌아온 사람: ${nm}` }]; } return null; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.load) { S.inn += d.load; d.load = 0; ev.push({ t: 'note', text: '태웠던 사람은 집으로 되돌아갔다' }); } } return ev; },
        marks: S => S.found ? [...Kit.line([[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 2], [1, 3], [1, 4], [1, 5]], 'exit'), ...(S.inn ? [{ kind: 'spot', x: HS[S.ans][1], y: HS[S.ans][2], n: `${S.inn}명`, near: 1 }] : [])] : [...CL.map((c, i) => ({ kind: 'spot', x: c[0], y: c[1], n: c[2], done: !!S.clue[i], near: 1 })), ...HS.map((h, i) => S.open[i] ? null : { kind: 'near', x: h[1], y: h[2], n: h[0] }).filter(Boolean)],
        hud: S => S.found ? [{ k: '돌아온 사람', v: `${S.out}/5` }] : [{ k: '단서', v: Object.values(S.clue).join(' · ') || '없음' }],
        check: S => S.out >= 5 ? { win: 1 } : null },
      Kit.R.waves({
        4: { foes: [['badger', 'scout', '2', { name: '순찰대' }], ['jackal', 'scout', '3', { name: '순찰대' }]], opt: 1 },
        8: { foes: [['wolverine', 'raider', '3', { name: '순찰대' }]], hard: [['jackal', 'scout', '2', { name: '순찰대' }]], opt: 1 },
        11: { foes: [['ibex', 'vet', '2', { name: '추격대' }]], opt: 1 } }),
    ],
    on: {
      3: `
쏜: 석 달째에는 총보다 신발이 먼저 떨어집니다. 다섯 명 다 맨발일 겁니다.
리드: 신발도 가져왔습니다.
쏜: …그걸 먼저 물으실 줄은 몰랐습니다.`,
    },
    intro: `
리드: 집이 여섯 채입니다. 자국을 셋 보면 하나가 남습니다. 다 안 봐도 열 수는 있지만, 틀리면 저쪽이 듣습니다.
에코: 통조림, 십자가, 전화선. 세 군데야.
쏜: 저는 한 군데를 안 가도 압니다. 살아 본 사람이니까요.`,
    goal: S => S.found ? ['다섯 사람을 태워 서쪽 끝으로 나온다', '한 대가 한 사람을 태운다. 조이의 펠리컨은 두 사람을 태운다. 태운 기체가 쓰러지면 사람은 집으로 되돌아간다'] : ['단서를 모아 분대가 숨은 집을 찾는다', '우물, 사과나무, 길. 지도의 집과 맞춰 본다. 틀린 집을 열면 매복이 있다'],
    result: S => ({ parts: Math.max(2, 7 - (S.flags.wrong || 0) * 2), note: S.flags.wrong ? `잘못 두드린 문 ${S.flags.wrong}개` : '한 번에 찾았다', flags: { davy: 1 } }),
    outro: `
에코: 데이비 모건. 할런 웹. 모 핀치. 게일 우드. 덱스 로스웰. 다섯 명. 다 왔어.
리드: 다시 한 번 불러 줘.
에코: 응.`,
  },
});
}
