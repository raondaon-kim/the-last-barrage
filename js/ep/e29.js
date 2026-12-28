// 29화 「죽은 사람의 재판」: 막는 사람이 우리 편이라 쏠 수 없다. 밀어내고, 신문을 뿌리고, 빵을 돌려서 선고 전에 계단까지 간다
Kit.add(29, {
  title: '죽은 사람의 재판', en: 'The Trial of a Dead Man', when: '조약 95년 10월', where: '헤이븐포트 대법원', thumb: 'courtroom',
  mood: { before: 'night', after: 'title', prep: 'mock' },
  before: `
= 조약 95년 10월 19일 : 솔트필드의 진상, 마침내 밝혀짐. 책임자는 통신병 1명. // 책임자는 여덟 해 전에 죽었음
~ library 0 0 1.05 4 0 1.12
이든은 아버지의 수첩을 넉 달 동안 읽었다. 감자 몇 개, 소금 얼마. 식단표뿐이었다. 넉 달째에 이든은 식단이 이틀 밀려 있는 장을 찾았다. 87년 4월 9일. 그날은 아침을 못 했으니까 한 줄이 남는 것이 맞았다. 그 한 줄에 다른 것이 적혀 있었다.

<<newspaper 호외. 헤이븐포트 석간
**경고는 있었다**
솔트필드 포격 40분 전, 카르덴의 경고가 통신실에 닿았다. 받은 사람이 있었고, 기다리라고 한 사람이 있었다. 그 위에 한 사람이 더 있었다.
~ 이든 할로 기자
>>

[이든 l, 리드 r]
이든: 읽고 나서 제일 먼저 든 생각이 뭐였는지 아세요? 특종이다, 였어요. 그다음에 아버지 글씨라는 게 보였고요.
리드: …
이든: 순서가 그랬어요. 그것도 쓸 거예요.
---
~ courtroom 0 0 1.05 4 0 1.1
정부는 이튿날 범인을 발표했다. 빨랐다. 확인하는 데 하루가 안 걸렸다.

<<paper 기소장. 대법원 특별부
피고: 레인 애셔. 당시 22세. 사망
죄목: 05시 20분에 받은 경고를 상부에 전하지 아니함
선고: 10월 24일 오전 11시
~ 피고가 출석하지 않아도 재판은 진행함
>>

피고석에는 의자 하나가 놓였다. 의자 위에 이름표를 놓았다. 변호사는 정해지지 않았다. 묻는 사람이 없었기 때문이다.
---
[에코 l, 리드 r]
10월 24일 10시 20분. 에코는 기소장을 두 번 접었다. 펴서 다시 읽지 않았다. 외운 것이다.

에코: 레인은 전했어. 나는 알아.
리드: 어떻게?
에코: 레인이니까.

[리드:down r]
리드는 단추를 끝까지 채웠다. 그러고는 하나를 풀었다가, 다시 채웠다. 법원까지 열두 블록이었다. 선고까지 40분이었다.

^ k29a wide 50 50 1.02
[대시 l, 바질 r]
골목 끝에 헌병대가 줄을 서 있었다. 증인으로 보이는 사람은 모두 돌려보내라는 명령이었다.

대시: 저는 원래 이런 날 배가 아픕니다만, 이 동네 뒷문은 압니다. 여덟 살 때부터 학교를 빠졌거든요.
바질: 빵은 이백 개 구웠어. 저 애들 아침 안 먹었어. 서 있는 모양을 보면 알아.
이든: 호외는 다 찍었어요. 아직 안 말랐지만요.`,
  after: `
~ court_in 0 0 1.05 4 0 1.12
10시 58분에 문이 열렸다. 리드는 숨이 차서 이름을 두 번 말해야 했다.

<<paper 공판 조서. 10월 24일 10시 58분
재판장: 증인은 피고와 어떤 관계입니까.
증인: 같은 막사를 썼습니다.
재판장: 05시 20분에 통신실에 있던 사람은 누구입니까.
증인: 레인 애셔입니다.
재판장: 그럼 증언할 것이 없습니다.
증인: 있습니다. **그날 당번은 저였습니다.**
>>
---
^ k29b wide 55 40 1.04
리드는 공책 한 권 두께의 이야기를 했다. 5분이 걸리지 않았다. 새벽에 모의전을 하고 싶었다. 당번을 바꿔 달라고 했다. 빵 두 개를 주기로 했다. 주지 못했다.

[리드 r]
리드: 표에는 제 이름이 있습니다. 옆에 작게 레인이라고 적혀 있습니다. 지우면 누가 물어볼 거라고 해서요. 여덟 해 동안 아무도 안 물었습니다. 저도 말하지 않았습니다.
리드: 레인은 전했습니다. 두 번 물었습니다. 기다리라고 한 사람들이 있습니다. 의자를 잘못 놓으셨습니다.

방청석에서 누가 일어섰다. 하나가 아니었다. 단추 공장 사람들, 화물선을 타는 언니, 신발 가게 아버지. 마흔네 집이었다. 재판장이 망치를 찾는 동안 서기가 펜을 놓았다.

11시 07분에 재판은 무효가 되었다. 피고석의 의자는 아무도 치우지 않았다.
---
~ court_steps 0 0 1.05 4 0 1.12
[에코 l, 리드:down r]
계단에서 에코가 말했다.

에코: 알고 있었어. 레인이 그날 아침에 말했거든. 바꿔 줬다고. 빵 두 개 받는다고 좋아했어.
리드(down): …왜 말 안 했어.
에코: 네가 말하기를 기다렸어.
리드(down): 여덟 해를?
에코: 응.

리드는 하나를 더 말해야 했다. 하지 않으면 여덟 해가 또 생기기 때문이었다.

리드(down): 그랜트가 말해 줬어. 경고 이야기. 고개에 남기 전에. …네 해 전에.
---
[에코:down l, 리드:down r]
에코는 고개를 돌렸다. 광장의 비둘기를 보았다. 비둘기는 열한 마리였다. 그것을 세고 나서도 돌아보지 않았다.

에코: 마흔네 집을 같이 갔잖아. 네가 운전했어.
리드(down): 응.
에코: 어머니들이 물었어. 아픈 줄 알았느냐고. 미리 알 수 있었느냐고. 너는 신발을 보고 있었고.
리드(down): …응.
에코: 가라고 할 줄 알았지.
리드(down): 네가 갈 줄 알았어.
에코: 가는 게 벌이면 벌써 갔어. 옆에 있을 거야. 그게 더 힘들 테니까.

에코는 계단을 먼저 내려갔다. 세 칸 아래에서 멈추어 기다렸다. 평소에는 한 칸 아래였다.
---
~ court_in 4 0 1.12 0 0 1.05 dusk
[웨이트 l, 리드 r]
가방을 가지러 돌아갔을 때 복도에 웨이트가 서 있었다. 혼자였다. 의자를 보고 있었다.

웨이트: 용기 있는 증언이었네, 위트록 소령.
리드: 40분 동안 뭘 확인하셨어요?
웨이트: 경고가 진짜인지. 진짜라면 뭘 잃는지.
리드: 늦으셨잖아요.
웨이트: 늦기로 한 것도 판단이지. 자네라면 그 자리에서 뭘 했겠나. 아, 자네는 그 자리에 없었지.

웨이트는 모자를 쓰고 나갔다. 걸음이 빠르지도 느리지도 않았다. 리드는 의자 위의 이름표를 집어 주머니에 넣었다. 레인 애셔. 여덟 해 동안 처음으로 제자리가 아닌 데 있던 이름이었다.`,
  battle: {
    look: 'city', ground: 'g29', base: ',', music: 'boss', wind: 0, item: 'mine', soft: 1,
    map: [
      '###,,###,,,,,,######',
      '###,,###,,,,,,######',
      ',,,,,,,,,,,,,,######',
      ',,,,,,,,,,,,,,,,,,,,',
      '##,,###,,,####,,,,##',
      '##,,###,,,####,,,,##',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      '###,,,####,,,###,,##',
      '###,,,####,,,###,,##',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'dash', 'basil'], pick: ['joy', 'cash', 'tally'], n: 5 },
    foes: [],
    props: [{ img: 'court', x: 14, y: 0, w: 6, h: 3 }, { img: 'city_house', x: 0, y: 0, w: 3, h: 2 }, { img: 'city_house', x: 5, y: 0, w: 3, h: 2 }, { img: 'house_grey', x: 0, y: 4, w: 2, h: 2 }, { img: 'city_house', x: 4, y: 4, w: 3, h: 2 }, { img: 'libraryhall', x: 10, y: 4, w: 4, h: 2 }, { img: 'house_red', x: 18, y: 4, w: 2, h: 2 }, { img: 'city_house', x: 0, y: 8, w: 3, h: 2 }, { img: 'city_house', x: 6, y: 8, w: 4, h: 2 }, { img: 'city_house', x: 13, y: 8, w: 3, h: 2 }, { img: 'house_grey', x: 18, y: 8, w: 2, h: 2 }],
    preload: ['folk'],
    setup(S, k) {
      const P = { reed: [1, 10], echo: [2, 11], dash: [3, 10], basil: [2, 10] }; for (const u of S.units) { [u.x, u.y] = P[u.id] || [1, 11]; u.weapons = []; }
      const e = k.spawn(S, 'eden', 'none', 'folk', 'p', 0, 11, { hpK: 5 }); e.name = '이든'; e.guest = 1; e.mv = 5; e.foot = 1; e.who = 'eden'; S.news = 3; S.bread = 2;
      const add = (x, y, o = {}) => { const u = k.spawn(S, 'mp' + S.units.length, 'guardman', 'sandpiper', 'e', x, y, { hpK: 4 }); u.name = '헌병'; u.weapons = []; u.quiet = 1; u.mv = 4; Object.assign(u, o); return u; }; S.mp = add;
      for (const [x, y, l] of [[6, 10, 0], [7, 11, 0], [4, 7, 0], [11, 7, 0], [13, 11, 0], [9, 3, 0], [15, 3, 1], [16, 4, 1], [17, 3, 1]]) if (!(S.diff === 'story' && [13, 9].includes(x))) add(x, y, { line: l }); if (S.diff === 'hard') add(16, 7, { line: 1 });
      S.door = [[[7, 10], [7, 7]], [[5, 6], [5, 3]], [[11, 6], [11, 3]], [[14, 10], [14, 7]]]; S.steps = [[16, 3], [17, 3]]; S.regrip = () => { const r = Kit.get(S, 'reed'); S.grip = Kit.near(S, r, 1, 'e').filter(v => !v.stun).length; r.mv0 = r.mv0 || r.mv; r.mv = Math.max(1, r.mv0 - S.grip * 2); return S.grip; };
      S.shove = (a, t, n) => { let dx = Math.sign(t.x - a.x), dy = Math.sign(t.y - a.y); if (dx && dy) dy = 0; const from = { x: t.x, y: t.y }; let m = 0; while (m < n) { const x = t.x + dx, y = t.y + dy; if (!Kit.inside(S, x, y) || Core.terr(S, x, y).cost >= 9 || Core.at(S, x, y)) break; t.x = x; t.y = y; m++; } if (m < n) { t.stun = 1; t.stunWord = '비틀'; } return [...(m ? [{ t: 'shift', id: t.id, from }] : []), ...(m < n ? [{ t: 'pop', id: t.id, text: '비틀', c: '#CFE3FF' }] : [])]; };
    },
    rules: [
      { // 헌병: 리드에게 다가와 붙잡는다. 줄을 지키는 헌병은 가까이 와야 움직인다
        enemy: (S, u) => { const r = Kit.get(S, 'reed'); if (u.line && Core.dist(u, r) > 5) return []; if (Core.dist(u, r) <= 1) return []; const ev = Kit.walk(S, u, r, u.line ? 2 : u.mv); if (Core.dist(u, r) <= 1 && Kit.once(S, 'grab')) ev.push(...Kit.talk('*헌병: 소령님, 돌아가 주십시오. 명령입니다.\n리드: 비켜 줘요. 다치게 하고 싶지 않아요.\n*헌병: 저희도요. 그래서 잡고 있는 겁니다.')); return ev; },
        turn: S => { const r = Kit.get(S, 'reed'), n = S.regrip(); if (n >= 3) S.held3 = S.turn; return n ? [{ t: 'pop', id: 'reed', text: `붙잡힘. 이동 ${r.mv}`, c: '#FF9C86' }] : []; },
        menu: (S, u) => { const L = [], n = Kit.near(S, u, 1, 'e'), r = Kit.get(S, 'reed'); if (u.id === 'reed' && S.steps.some(c => Core.dist(u, { x: c[0], y: c[1] }) <= 1)) L.push({ id: 'enter', label: '계단을 올라간다', desc: '법정의 문이 저 위에 있다', ico: 'line' }); if (n.length && u.id !== 'eden') L.push({ id: 'shove', label: '밀어낸다', desc: `옆의 헌병 ${n.length}명을 ${u.id === 'basil' ? '세' : '두'} 칸 밀어낸다. 벽이나 사람에 막히면 한 턴 비틀거린다`, ico: 'wrench' });
          if (u.id === 'eden' && S.news) L.push({ id: 'news', label: '호외를 뿌린다', desc: `세 칸 안의 헌병이 두 턴 동안 신문을 읽는다. ${S.news}번 남았다`, ico: 'letter' }); if (u.id === 'basil' && S.bread) L.push({ id: 'bread', label: '빵을 돌린다', desc: `네 칸 안의 헌병이 바질에게 몰려온다. ${S.bread}번 남았다`, ico: 'ladle' });
          if (S.door.some(d => d.some(c => c[0] === u.x && c[1] === u.y)) && Core.alive(Kit.get(S, 'dash'))) L.push({ id: 'door', label: '뒷문으로 빠진다', desc: '대시가 아는 뒷문. 건물 반대쪽으로 나온다', ico: 'line' }); return L; },
        moved: S => { S.regrip(); return []; },
        act: (S, u, id) => { const ev = S.doAct(u, id); S.regrip(); return ev; },
        init: S => { S.doAct = (u, id) => {
          if (id === 'enter') { S.flags.in = 1; return [{ t: 'sound', id: 'bell' }]; }
          if (id === 'shove') { S.flags.push = (S.flags.push || 0) + 1; return [{ t: 'sound', id: 'hit' }, ...Kit.near(S, u, 1, 'e').flatMap(t => S.shove(u, t, u.id === 'basil' ? 3 : 2)), ...(Kit.once(S, 'sh' + u.id) ? Kit.talk({ basil: '바질: 비켜. 뜨거운 거 나간다.', echo: '에코: 실례.', dash: '대시: 어이쿠, 제가 발을 헛디뎠네요.', reed: '리드: 미안! 정말 미안!', tally: '탤리: 밀어요. 셋에 밀어요. 셋.', joy: '조이: 의사가 밀면 다 이유가 있는 거예요!', cash: '캐시: 줄 좀 서. 나는 급해.' }[u.id] || '') : [])]; }
          if (id === 'news') { S.news--; const L = Kit.near(S, u, 3, 'e'); for (const v of L) { v.stun = 2; v.stunWord = '읽는 중'; } S.flags.read = (S.flags.read || 0) + L.length; return [{ t: 'sound', id: 'page' }, ...L.map(v => ({ t: 'pop', id: v.id, text: '읽는 중', c: '#FFF3C4' })), ...Kit.talk([`이든(shout): 호외요! 경고는 있었다! 호외요!\n*헌병: 이거… 우리 형 이름도 있어?\n이든: 네 번째 줄이요.`, `이든(shout): 호외요! 공짜예요! 안 말랐으니까 손 조심하세요!`, `이든: 마지막 뭉치예요. …읽어요. 읽고 나서 막든지 하세요.`][2 - S.news])]; }
          if (id === 'bread') { S.bread--; const L = Kit.near(S, u, 4, 'e'), ev = []; for (const v of L) { ev.push(...Kit.walk(S, v, u, 4)); v.stun = 1; v.stunWord = '먹는 중'; } S.flags.ate = (S.flags.ate || 0) + L.length; return [...ev, ...Kit.talk(S.bread ? '바질: 아침 안 먹었지? 이리 와. 서서 먹어도 돼.\n*헌병: 근무 중에는…\n바질: 규정에 빵은 안 나와. 내가 다 읽어 봤어.' : '바질: 하나씩이다. 두 개 집지 마. 뒤에 애들도 먹어야지.')]; }
          if (id === 'door') { const d = S.door.find(d => d.some(c => c[0] === u.x && c[1] === u.y)), a = d.find(c => c[0] !== u.x || c[1] !== u.y), c = Kit.free(S, a[0], a[1], 3), from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; S.flags.back = (S.flags.back || 0) + 1; return [{ t: 'sound', id: 'click' }, { t: 'shift', id: u.id, from }, ...(Kit.once(S, 'dr') ? Kit.talk('대시: 여기는 세탁소 뒷문입니다. 여덟 살 때는 열려 있었는데… 지금도 열려 있네요.') : [])]; } return null; }; },
        marks: S => [...S.steps.map(c => ({ kind: 'exit', x: c[0], y: c[1] })), ...S.door.flatMap((d, i) => d.map(c => ({ kind: 'spot', x: c[0], y: c[1], n: '뒷문', soft: 1 })))],
        hud: S => [{ k: '시각', v: `10:${20 + (S.turn - 1) * 5}`.replace('10:60', '11:00') }, { k: '선고', v: '11:00' }, { k: '붙잡은 손', v: `${S.grip || 0}/3` }],
        check: S => S.flags.in ? { win: 1 } : S.held3 === S.turn && S.flags.p !== S.turn && S.grip >= 3 && S.units.filter(v => v.side === 'p' && v.id !== 'reed' && !v.guest).every(v => v.acted) ? { lose: '리드가 연행되었다' } : S.turn > (S.diff === 'story' ? 10 : 8) ? { lose: '선고가 내려졌다' } : null },
      { turn: S => { const W = { 3: [[19, 7]], 5: [[13, 3], [19, 10]], 7: [[10, 3]] }[S.turn] || []; if (S.diff === 'story') W.splice(1); for (const [x, y] of W) S.mp(x, y); return []; } },
    ],
    on: { 2: `대시: 뒷문이 네 군데입니다. 노란 표시가 있는 데예요. 건물을 뚫고 반대쪽으로 나갑니다.\n에코: 헌병이 옆에 붙으면 네 걸음이 느려져. 셋이 붙었는데 못 떼어 내면 끝이야.`, 4: `*웨이트: 증인은 들여보내지 말게. 다치게 하지도 말고.\n*헌병: 총장님, 그게 둘 다는…\n*웨이트: 둘 다일세.`, 6: `이든: 10시 45분이에요! 판사가 판결문을 읽기 시작했대요!\n바질: 긴 걸로 썼기를 빌어야지.` },
    intro: `
*헌병: 소령님, 오늘 법원 일대는 통제입니다. 돌아가 주십시오.
리드: 저 증인이에요.
*헌병: 증인 명단에 안 계십니다. 증인 명단이 비어 있습니다.
대시: 비어 있는 게 통제군요.
에코: 쏘지 마. 저쪽은 우리 편이야. 밀기만 해.`,
    goal: ['선고 전에 리드가 법원 계단에 닿는다', '무기는 없다. 헌병을 밀어내고, 이든의 호외와 바질의 빵으로 붙들고, 대시의 뒷문으로 빠진다'],
    result: S => ({ parts: 3 + (S.turn <= 6 ? 3 : 1), note: `호외를 읽은 헌병 ${S.flags.read || 0}명, 빵을 먹은 헌병 ${S.flags.ate || 0}명, 지나온 뒷문 ${S.flags.back || 0}번` }),
    outro: `
*헌병: 소령님! …계단 조심하십시오. 물청소를 해서 미끄럽습니다.
리드: 고마워요.
*헌병: 저희 형이 네 번째 줄에 있었습니다. 읽었습니다.`,
  },
});
