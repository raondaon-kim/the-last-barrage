// 둑 36화 「마흔일곱 명」: 1화의 지도. 이번에는 경보가 먼저 울린다. 마흔일곱을 모두 방공호에 넣는다. 마지막 하나는 통신실에 있다
{
const ROOMS = [['a1', '첫째 막사 열둘', 12, [[3, 10], [4, 10], [4, 17]], 2], ['a2', '둘째 막사 열둘', 12, [[9, 10], [8, 10], [8, 17]], 2], ['a3', '셋째 막사 열하나', 11, [[3, 14], [4, 14], [4, 17]], 4], ['a4', '넷째 막사 여덟', 8, [[9, 14], [8, 14], [8, 17]], 4]];
const DOOR = [[3, 18], [9, 18]], HUT = [8, 4], LINE = [[7, 5], [7, 6], [7, 7], [6, 8], [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], [6, 15], [6, 16], [5, 17], [7, 17]], PLANES = ['skye', 'cad1', 'cad2'];
const J = (mech, pilot, at, q) => [mech, pilot, at, { name: '새벽 습격대', ...q }], atDoor = u => DOOR.some(d => Core.dist(u, { x: d[0], y: d[1] }) <= 1);
const inN = S => ROOMS.reduce((n, r) => n + ((S.flags.homeIds || []).includes(r[0]) ? r[2] : 0), 0) + (S.pipIn ? 1 : 0) + PLANES.filter(p => (Kit.get(S, p) || {}).insideN).length;
Kit.add('d36', {
  title: '마흔일곱 명', en: 'Forty-Seven', when: '조약 97년 4월', where: '다시 지은 솔트필드 학교', thumb: 'new_school',
  mood: { before: 'title', after: 'title', prep: 'mock' },
  before: `
= 조약 97년 4월 8일 : 솔트필드 학교 개교. 1기 훈련생 마흔일곱 명. // 정원은 원래 예순이었음. 누가 고쳤는지는 적혀 있지 않음
~ new_school 0 0 1.05 4 0 1.12
막사의 서쪽 벽은 희었다. 첫날 밤에는 거기에 아무 말이나 적어도 된다고 교관이 말했다. 누가 그렇게 정했느냐고 훈련생이 물었다. 콜트는 원래 그렇다고 했다. 콜트는 스물한 살이었다.

<<notebook 막사 서쪽 벽
핍 | 통신 당번 세 번째. 아무도 안 바꿔 줌
주노 | 바꿔 줄 사람 구함. 빵 두 개
토마 | 여기서 방공호까지 열한 걸음. 재 봤음
릴라 | 릴라 스털링. 부사령관님과 친척 맞음. 진짜 맞음
벤지 | 첫 번째 졸업식. 이번에 끝냄
스카이 | 할머니께. 도서관에 있다고 한 거 죄송해요
마고 | 위 칸 사람. 발 조심
**콜트** | 기록. 마흔일곱 줄 확인. 남은 줄 없음
>>

[스카이 l, 리드 r]
스카이가 서 있었다. 열아홉이었다. 귀에 대고 듣던 못을 목에 걸고 있었다.

리드: 할머니가 아십니까?
스카이(down): 도서관이 멀다고는 아세요.
---
~ plover_row 0 0 1.05 4 0 1.12
[콜트 l, 훈련생 r]
플로버 스물네 대가 줄을 섰다. 물감이 새것이라 노란색이 진했다.

콜트: 의자부터 당겨라. 발이 닿아야 된다.
훈련생: 안 닿으면요, 교관님?
콜트: 발판을 붙여 준다. 나도 붙였다. …다들 준비된 거 맞지?

#if teach=yes
리드는 문밖에 서 있었다. 콜트가 그 말을 어디서 배웠는지 문밖의 사람은 알았다.
#else
콜트는 그 말을 혼자 배웠다. 파일드라이버의 의자 밑에는 네 번 고쳐 단 발판이 있었다. 리드는 문밖에 서 있었다.
#end
---
~ barracks_night 0 0 1.05 4 0 1.12 night
[]
소등한 뒤에 리드는 복도를 돌았다. 어느 방에서 말소리가 났다.

목소리: 핍. 내일 새벽 통신 당번 말인데.
목소리: 알아. 너잖아. 표에 있어.
목소리: 이번만.
목소리: 뭐 줄 건데.
목소리: 빵 두 개.

리드의 손이 문고리에 닿아 있었다. 열지 않았다. 대신 통신실까지 걸어가서, 거기서 방공호까지 걸음을 세었다. 백열두 걸음이었다. 다른 데는 다 열한 걸음이었다.

[리드 l]
리드는 수첩을 꺼내 적었다. '통신실 방공호. 내일 팔 것.'

05시 20분에 리드는 깨어 있었다. 열 해 동안 그 시각에 깼다. 전화는 오지 않았다. 대신 벽의 등이 빨갛게 켜졌다.`,
  after: `
~ after_dust 4 0 1.12 -4 0 1.04 slow
먼지가 가라앉는 데 사십 분이 걸렸다.

방공호의 문이 열렸다. 콜트가 계단 위에 서서 세기 시작했다. 마흔일곱까지 세었다. 처음부터 다시 세었다. 이번에는 이름을 불러 가며 세었다. 마흔일곱이었다.

막사는 두 채가 무너졌다. 서쪽 벽은 서 있었다.
---
~ truck_night 0 0 1.05 4 0 1.12
[올리 l]
그날 밤에 트럭이 한 대 왔다. 다리에서 검문이 길었던 모양이었다. 올리가 문을 열고 소리쳤다. 열 해 전과 같은 말이었는데, 본인은 몰랐다.

올리: 늦어서 죄송합니다! 담요 마흔일곱 장하고 저녁입니다! 다들 어디 계세요?
훈련생(shout): 여기요!

마흔일곱 명이 한꺼번에 대답했다. 올리는 트럭 문을 잡은 채로 가만히 서 있었다. 모자를 벗었다가 도로 썼다.
---
^ d36a wide 50 50 1.03
[콜트 l, 올리 r]
담요는 앞에서부터 나갔다. 핍이 마지막 것을 받았다. 두 장 달라는 사람도 있었는데 줄 것이 없었다.

<<ledger 수송 전표 제3310호
품목 | 담요 47
받은 곳 | 솔트필드 학교
수령 | **47**
남은 것 | 없음
~ 콜트 필즈
>>

콜트: 다시 세어 볼게요.
올리(down): 저도 셌어요. 저는 열 해 동안 그 숫자만 셌어요.
---
~ salt_night 0 0 1.05 4 0 1.12
[]
리드가 보이지 않았다. 에코가 찾으러 갔다. 막사를 지나고 노란 선이 끝나는 데를 지나서 소금밭으로 나갔다.
---
^ d36b wide 50 50 1.03
멀리 리드가 쪼그리고 앉아 있었다. 등이 보였다. 등이 움직였다. 에코는 스무 걸음 떨어진 데에서 멈추었다. 담요를 갖다줄까 했는데 남은 것이 없었다. 그래서 그냥 서 있었다. 오래 서 있었다.
---
~ salt_night 4 0 1.12 0 0 1.05
[리드 l, 에코 r]
리드가 일어나서 이쪽으로 걸어왔다.

리드: 에코. 나 방금 좀 멋있었지?
에코: 눈 밑에 소금 묻었어.
리드(down): 소금밭이니까.
에코: 그래.

우리가 들은 리드의 마지막 농담이었다. 그때는 몰랐다.
---
~ hq_dawn 0 0 1.05 4 0 1.12
[]
이튿날 책상에 종이가 한 장 놓였다.

<<order 참모본부
솔트필드 학교 1기 수료일 | 8월 31일을 **5월 31일**로 앞당김
이유 | 전선의 요청
~ 승인 (서명)
>>

리드는 하루를 두었다가 서명했다.

[콜트 l]
수료식 전날 밤에 콜트는 페인트 통을 들고 서쪽 벽 앞에 섰다. 훈련이 끝나면 벽을 다시 칠하는 것이 규칙이었다. 콜트는 붓을 한 번 적셨다. 그러고는 뚜껑을 도로 닫았다.`,
  battle: {
    look: 'salt', ground: 'gd36', base: '.', music: 'barrage', item: 'slip47',
    map: [
      '.............',
      '.............',
      '..h.......h..',
      '........##...',
      '.............',
      '..c.......c..',
      '....h........',
      '.............',
      '.............',
      '###.......###',
      '###.......###',
      '..c..........',
      '.....1.11....',
      '###..1.1..###',
      '###..1.1..###',
      '.............',
      '.h.........h.',
      '.............',
      '.............',
      '.............'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'colt', 'newt'], pick: ['chase', 'kit', 'joy', 'basil', 'dash', 'flint', 'ember', 'paige', 'cash'], n: 7 },
    foes: [],
    props: S => [{ img: 'barracks', x: 0, y: 9, w: 3, h: 2 }, { img: 'barracks', x: 10, y: 9, w: 3, h: 2 }, { img: 'barracks', x: 0, y: 13, w: 3, h: 2 }, { img: 'barracks', x: 10, y: 13, w: 3, h: 2 }, { img: 'hut', x: 8, y: 3, w: 2, h: 1 }, { img: 'radiotower', x: 10, y: 3, tall: 1 }],
    preload: ['bunker', 'folk', 'hut', 'barracks', 'radiotower'],
    setup(S, k) {
      DOOR.forEach(([x, y], i) => { const u = k.spawn(S, 'door' + i, 'none', 'depot', 'n', x, y, { hpK: { story: 1.9, normal: 1.5, hard: 1.25 }[S.diff] }); u.name = ['서쪽 방공호', '동쪽 방공호'][i]; u.prop = 'bunker'; });
      [['skye', 'skye', 6, 9, '스카이'], ['cad1', 'guardman', 5, 8, '훈련생 토마'], ['cad2', 'guardman', 8, 8, '훈련생 릴라']].forEach(([id, p, x, y, n]) => { const u = k.spawn(S, id, p, 'plover', 'p', x, y, { hpK: 1.5 }); u.name = n; u.guest = 1; u.img = 'plover_plain'; u.tag = '훈련생'; });
    },
    rules: [
      Kit.R.convoy(ROOMS.map(r => [r[0], 'folk', r[1], r[3], { wait: r[4], mv: 3, hpK: 3 }]), { need: 4, why: '훈련생들이 방공호에 닿지 못했다', k: '막사', arrive: (S, u) => u.id === 'a4' ? '훈련생: 넷째 막사 여덟! 다 들어왔습니다!\n콜트: 확인. 신발은 됐고 안쪽으로 붙어.' : Kit.once(S, 'arr') ? '훈련생: 열한 걸음 맞습니다! 재 보길 잘했어요!' : '' }),
      { // 경보: 올드라이트의 레이더가 십사 분을 번다
        turn: (S, k) => {
          const ev = [];
          if (S.turn === 1) ev.push({ t: 'sound', id: 'cloth' });
          if (S.turn === 2) ev.push({ t: 'sound', id: 'siren' }, { t: 'banner', text: '05시 46분', sub: '경보. 여섯 시까지 십사 분' }, ...Kit.talk('*올드라이트 레이더: 물체 서른. 북쪽. 십사 분 뒤에 닿습니다.\n리드: …십사 분.\n에코: 탤리가 세어 준 거야.\n콜트(shout): 훈련 아니다! 노란 선 따라 뛰어! 방공호까지 열한 걸음이다!'));
          if (S.turn === 3) ev.push(...Kit.talk('뉴트(shout): 셋째 막사! 넷째 막사! 일어나! 나는 여덟 가운데 혼자 남은 사람이야! 신발 신지 말고 뛰어!\n훈련생: 상사님 발로 차셨어요!\n뉴트: 그래! 또 찰 거야!'));
          if (S.turn === 4 && !S.pip) { const u = k.spawn(S, 'pip', 'none', 'folk', 'n', HUT[0], HUT[1], { hpK: 3 }); u.name = '통신 당번 핍'; u.stop = 1; S.pip = 1; ev.push({ t: 'look', id: 'pip' }, ...Kit.talk('에코: 다 더하면 마흔여섯이야.\n콜트: 다시 세어 보겠습니다. 마흔여섯… 마흔여섯입니다.\n리드: 노란 선이 아직 켜져 있어. 누가 켜고 있는 거야?\n에코(down): 통신실.\n리드(shout): 내가 갈게. 이번에는 내가 간다!')); }
          return ev; },
        menu: (S, u) => { const p = Kit.get(S, 'pip'); return p && !p.gone && !S.pipIn && Core.dist(u, p) <= 1 ? [{ id: 'pip', label: '핍을 태운다', desc: '노란 선이 꺼진다. 막사 사람들의 걸음이 느려진다', ico: 'stretcher' }] : u.load && atDoor(u) ? [{ id: 'pipdrop', label: '핍을 방공호에 들여보낸다', desc: '마흔일곱째', ico: 't_door' }] : PLANES.includes(u.id) && atDoor(u) && S.turn > 1 ? [{ id: 'gein', label: '방공호로 들어간다', desc: '훈련생은 싸우지 않아도 된다', ico: 't_door' }] : []; },
        act: (S, u, id) => {
          if (id === 'pip') { const p = Kit.get(S, 'pip'); p.gone = 1; u.load = 1; u.tag = '핍'; S.dark = 1; return [{ t: 'leave', id: 'pip' }, ...Kit.talk(u.id === 'reed' ? '리드: 이름이 뭐야.\n훈련생: 핍입니다! 선을 아직 못 껐습니다! 뛰는 사람이 있어서요!\n리드: 알아. 됐어. 이제 꺼도 돼.\n훈련생: 원래 제 당번이 아닌데, 바꿔 준 거라서요…\n리드(down): 알아.' : '훈련생: 핍입니다! 선을 켜 두어야 해서요!\n에코: 됐어. 이제 꺼. 업혀.')]; }
          if (id === 'pipdrop') { u.load = 0; u.tag = ''; S.pipIn = 1; return [{ t: 'sound', id: 'clank' }, ...Kit.talk('훈련생: 핍, 들어갑니다!\n콜트: 마흔일곱. …마흔일곱입니다! 마흔일곱이요!')]; }
          if (id === 'gein') { u.gone = 1; u.insideN = 1; return [{ t: 'leave', id: u.id }, ...Kit.talk(u.id === 'skye' ? '스카이: 땅속에서 들으면 어디로 오는지 더 잘 들려요. 말해 드릴게요!' : '훈련생: 들어갑니다. …죄송합니다.\n콜트: 뭐가. 잘했어.')]; }
          return null; },
        before: S => { if (S.dark) for (const u of S.convoy) if (!u.gone) u.mv = 2; return []; },
        hud: S => [{ k: '방공호에 든 사람', v: `${inN(S)}/47` }],
        marks: S => [...DOOR.map(d => ({ kind: 'spot', x: d[0], y: d[1], n: '방공호', near: 1, soft: 1 })), ...(S.dark ? [] : LINE.map(c => ({ kind: 'path', path: [c, c] })))],
        fought: (S, res) => { for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.id === 'pip' || d.load || PLANES.includes(d.id)) S.lost47 = d.name; if (d.id.startsWith('door')) S.lost47 = d.name; } return []; },
        check: S => { if (S.lost47) return { lose: S.lost47.includes('방공호') ? S.lost47 + '가 무너졌다' : '마흔일곱을 채우지 못했다' }; const all = ROOMS.every(r => (S.flags.homeIds || []).includes(r[0])) && S.pipIn; if (all && S.turn >= 9 && (!Kit.foes(S).length || S.turn > { story: 11, normal: 12, hard: 13 }[S.diff])) return { win: 1 }; return { wait: 1 }; } },
      Kit.R.shells((S) => { const P = Kit.ours(S).filter(u => !PLANES.includes(u.id)), n = { story: 5, normal: 7, hard: 9 }[S.diff], out = []; for (let i = 0; i < n; i++) { const a = P[Math.floor(S.r() * P.length)]; if (!a) break; const x = a.x + Math.floor(S.r() * 5) - 2, y = Math.min(15, a.y + Math.floor(S.r() * 5) - 2); if (!S.units.some(v => v.side === 'n' && Core.alive(v) && Core.dist(v, { x, y }) <= 1)) out.push([x, y]); } return out; }, { from: 5, to: 8, dmg: 0.22 }),
      Kit.R.waves({
        5: { foes: [J('jackal', 'scout', [6, 0], { ai: 'raid' }), J('jackal', 'scout', [3, 0], { ai: 'raid' }), J('badger', 'raider', [10, 0]), J('boar', 'gunner', [7, 1])], hard: [J('jackal', 'scout', [9, 1], { ai: 'raid' })], say: `# 06시 00분 | 하늘이 하얘졌다\n에코: 왔어.\n리드: 노란 선. 전 부대, 따라와! 이번에는 남쪽이야!` },
        6: { foes: [J('wolverine', 'vet', [2, 1]), J('wolverine', 'vet', [11, 1])], hard: [J('ibex', 'gunner', [6, 0])], say: '키트: 저 사람들 방공호를 봐. 거기만 봐.' },
        7: { foes: [J('jackal', 'scout', [0, 7], { ai: 'raid' }), J('jackal', 'scout', [12, 7], { ai: 'raid' }), J('boar', 'gunner', [5, 0])], say: `*스카이: 양쪽 옆이요! 막사 뒤로 돌아요! 발소리 둘이요!` },
        8: { foes: [J('grizzly', 'commander', [6, 0], { id: 'dawn', name: '습격대장', hpK: 1.2 }), J('ibex', 'gunner', [8, 0])], hard: [J('wolverine', 'vet', [4, 0])], say: `*습격대장: 문이 닫혀 있다. 불도 꺼져 있고. …누가 미리 알려 줬나.\n리드: 등대가요.` } }),
    ],
    intro: `
콜트: 모의전 첫 조. 탄은 물감이다. 옷은 각자 빤다.
스카이: 교관님, 바닥에 노란 선이 있는데요.
콜트: 방공호로 가는 선이다. 외워. 자면서도 갈 수 있게.
*핍: 통신실입니다. 노란 선 보이시죠? 선을 따라오세요.
리드: …
에코: 리드. 방금 대답 안 했어.`,
    goal: ['훈련생 마흔일곱 명을 모두 방공호에 넣고 지킨다', '여섯 시에 포격이 온다. 막사 사람들은 노란 선을 따라 스스로 뛴다. 방공호 문이 부서지거나 한 사람이라도 잃으면 진다. 훈련생 기체 세 대는 싸우게 해도 되고 문 옆에서 들여보내도 된다'],
    result: S => { const f = PLANES.filter(p => { const u = Kit.get(S, p); return u && !u.insideN && u.hp > 0; }).length; return { parts: 4 + f, note: '마흔일곱 명 가운데 마흔일곱 명' }; },
    outro: `
콜트: 문 열겠습니다. 천천히 나와라. 한 줄로.
리드: 세어 봐.
콜트: 세고 있습니다.`,
  },
});
}
