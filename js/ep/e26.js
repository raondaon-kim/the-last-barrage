// 26화 「열한 번째 우물」: 물 물차 한 대와 배급 줄. 막아선 사람을 쓰러뜨리지 않고 줄 끝에 세울 수 있다. 그만큼 물이 든다
Kit.add(26, {
  title: '열한 번째 우물', en: 'The Eleventh Well', when: '조약 95년 2월', where: '카르덴 고원, 드라이웰', thumb: 'dry_wells',
  mood: { before: 'field', after: 'field', prep: 'mock' },
  before: `
= 조약 95년 2월 14일 : 카르덴의 배상, 예정대로 진행 중. // 물로 내는 몫이 석 달째 밀려 있음
~ dry_wells 0 0 1.05 4 0 1.12
드라이웰에는 우물이 열한 개 있었다. 열 개가 말랐다. 마른 우물에는 돌로 뚜껑을 덮고 날짜를 새겼다. 첫 뚜껑은 28년이었고 마지막 뚜껑은 지난달이었다.

<<plan 물 배급표. 조약 95년 2월
~ 휴전 협정 제1조에 따라 광석 및 물은 배상에 우선 충당함
* 어른 | 두 컵
* 아이 | 한 컵 반
젖먹이 어머니 | 두 컵 반
가축 | 없음
! 줄을 바꾸지 말 것. 두 번 서지 말 것
>>

[리드 l, 에코 r]
맨 윗줄의 글씨가 제일 작았다. 리드는 그 줄을 읽는 데 오래 걸렸다. 눈이 나쁜 것은 아니었다.
---
[조이 l, 리드 r]
조이의 구호대는 물차 한 대와 트럭 두 대였다. 관리청에서 호위용으로 기체를 빌려주었다. 이그렛을 고친 것이라고 했다. 쟁기를 달았던 자리에 포가 돌아와 있었다. 쟁기는 헛간에 걸어 두고 왔다.

조이: 물차에 든 게 다예요. 컵으로 208잔. 사람은 줄 서 있는 것만 백이 넘고요.
리드: 돌아가서 한 번 더 싣고 오면?
조이: 왕복 나흘이요. 농담 아니에요.
---
^ k26a wide 50 50 1
[글로리아 l, 리드 r]
글로리아는 훈장을 달고 물을 나누고 있었다. 저울처럼 정확한 손이었다. 가슴의 훈장은 87년 4월의 것이었다.

글로리아: 그날 거기 있었지? 신문에서 봤어.
리드: …네.
글로리아: 나는 여기 있었어. 쏘는 쪽에. 안 부끄러워. 그해에 우물이 네 개 남아 있었거든.

줄의 맨 끝에 아이리스가 서 있었다. 컵을 들고 있었다. 인사를 하러 앞으로 나오지는 않았다. 나오면 자리를 잃는 줄이었다.`,
  after: `
~ water_line 0 0 1.05 4 0 1.12 dusk
해 질 때 마지막 사람이 컵을 받았다. 아이리스였다. 한 컵 반이었다. 모두가 한 컵 반이었다. 아이들도, 옆 골짜기에서 총을 들고 온 사람들도 같았다.

^ k26b a 50 45 1.02
[케인 l, 리드 r]
케인은 배급이 끝날 때까지 서 있었다. 부관이 컵을 가져왔다. 케인은 그 컵을 줄 옆에서 기침하는 노인에게 주었다. 아무도 보지 않는 쪽으로 서서 주었다. 리드가 보았다.

케인: 네 우물은 아직 젖어 있나.
리드: …네.
케인: 잘됐군. 빈말이 아니네. 한 군데라도 젖어 있어야지.
리드: 당신은 안 마셔요?
케인: 내 몫은 그저께 마셨네.
---
[아이리스 l, 키트 r]
키트는 열아홉이었다. 케인의 부대에서 제일 멀리 보는 병사라고 했다. 누나가 쓰던 총과 같은 것을 메고 있었다.

아이리스: 집에 가자. 남은 우물이 하나 있어.
키트: 하나로 몇 명이 살아? 누나는 언제나 맞는 말만 해. 나는 물이 필요해.
아이리스: 저 사람은 이 땅에 물을 가져온다면서 전쟁을 가져올 거야.
키트: 그럼 누나네 휴전은 물을 가져왔어?

아이리스는 대답하지 않았다. 사실인 것에는 대답하지 않는 사람이었다. 키트의 옷깃이 접혀 있었다. 아이리스가 손을 뻗었는데, 키트가 먼저 폈다.
---
~ dry_wells 4 0 1.12 0 0 1.05 dusk
이튿날 06시에 라디오에서 행진곡이 나왔다. 아침 배급 시간이었다.

<<radio 카르덴 국영 방송. 06시 정각
임시 내각을 구성한다. 구성원은 나 하나다.
오늘부터 물은 **똑같이** 나눈다. 총리도, 장군도, 나도 한 컵 반이다.
협정 제1조는 거짓말이다. 우리는 경고했다. 우리는 40분을 기다렸다.
~ 소장 케인 로크
>>

총리 줄리언은 뒷문으로 나가 산을 넘었다고 했다. 매그너스는 정문으로 나왔다. 권총을 부관에게 맡기고, 손목을 내밀었다고 했다.
---
~ water_line 4 0 1.12 0 0 1.04
광장에서 사람들이 소리를 질렀다. 모자를 던지는 사람도 있었다. 어제 컵을 받은 사람들이었다. 리드는 그 까닭을 하나도 빠짐없이 이해했다.

[에코 l, 리드:down r]
에코: 경고했다는 말. 저 사람이 어떻게 알아?
리드(down): …저쪽에서 보냈으니까.
에코: 너는.
리드(down): 뭘?
에코: 너는 어떻게 알아? 방금 하나도 안 놀랐어.

리드는 배급표를 떼어 접었다. 맨 윗줄이 안쪽으로 들어가게 접었다. 다리 위의 탁자에서 여섯 걸음 떨어져 서 있던 날이었다. 그날 말하지 않은 문장이 거기 인쇄되어 있었다. 세 해 동안 이 줄에 선 사람들이 아침마다 그것을 읽었다.

[]
물차는 비어서 가벼웠다. 돌아오는 길에 자꾸 튀어 올랐다. 조이가 농담을 하지 않았다. 손이 떨리지도 않았다. 조이는 돌아가면 며칠을 잘 수 있느냐고 묻고, 대답을 듣기 전에 잠들었다.`,
  battle: {
    look: 'plateau', ground: 'g26', base: ',', music: 'march', item: 'cup', soft: 1,
    map: [
      'RR^^,,,,,,,^^^,,,,RR',
      'R^,,,,,,,,,,^,,,,,4R',
      '^,,,,,,,,,,,,,,,,,4,',
      ',,,O,,,,,,,,,O,,,,,4',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,ggggggggggggg',
      ',,,O,,,ggggggggggggg',
      ',,,,,,,,,,,,,,,,,,,,',
      '5,,,,,,,,,,,,O,,,,,4',
      '5^,,,,O,,,,,,,,,,,4,',
      '5^^,,,,,,,,^^,,,,4^R',
      'RR^^,,,,,^^^^^,,,^RR'],
    marks: '45', start: '1',
    party: { must: ['reed', 'echo', 'joy'], pick: ['newt'], n: 4 },
    foes: [['jackal', 'elder', '4', { name: '옆 골짜기 사람' }], ['jackal', 'elder', '4', { name: '옆 골짜기 사람' }], ['jackal', 'elder', '5', { name: '옆 골짜기 사람' }]],
    hard: [['badger', 'elder', '4', { name: '옆 골짜기 사람' }]],
    props: [{ img: 'stone_house', x: 4, y: 1 }, { img: 'stone_house', x: 15, y: 10 }, { img: 'well', x: 3, y: 3 }, { img: 'well', x: 13, y: 3 }, { img: 'well', x: 3, y: 6 }, { img: 'well', x: 13, y: 8 }, { img: 'well', x: 6, y: 9 }, { img: 'noticeboard', x: 5, y: 4 }],
    preload: ['cart_water', 'folk'],
    setup(S, k) {
      for (const [x, y] of [[3, 3], [13, 3], [3, 6], [13, 8], [6, 9]]) S.terr[y][x] = '#'; const P = { reed: [8, 3], echo: [6, 7], joy: [5, 5], newt: [9, 8] }; for (const u of S.units) if (P[u.id]) [u.x, u.y] = P[u.id];
      const t = k.spawn(S, 'tank', 'none', 'watercart', 'n', 6, 5, { hpK: 5 }); t.name = '물차'; t.calm = 1; t.still = 1; S.flags.cup = { story: 58, normal: 46, hard: 44 }[S.diff]; S.flags.need = 4; S.flags.fed = 0; S.flags.stolen = 0; S.flags.guest = 0;
      const N = ['제빵사네', '학교 아이들', '광부들', '양치기네', '젖먹이 어머니들', '노인회', '석공네', '아이리스']; S.line = N.map((n, i) => { const u = k.spawn(S, 'q' + i, 'none', 'folk', 'n', 7 + i, 5, { hpK: 3 }); u.name = n; u.calm = 1; return u; });
      S.cell = i => i < 12 ? [7 + i, 5] : [18 - (i - 12), 6];
    },
    rules: [
      Kit.R.soft(),
      { // 배급: 턴마다 맨 앞 한 집(케인이 온 뒤로는 두 집)이 물을 받고 줄이 한 칸씩 당겨진다
        before: S => { const ev = [], n = S.flags.cain ? 2 : 1; for (let k = 0; k < n && S.line.length; k++) { if (S.flags.cup < S.flags.need) { S.flags.dry = 1; return ev; } const u = S.line.shift(); u.gone = 1; S.flags.cup -= S.flags.need; S.flags.fed++; ev.push({ t: 'sound', id: 'water' }, { t: 'pop', id: 'tank', text: `${u.name} 물 받음`, c: '#CFE3FF' }, { t: 'leave', id: u.id }); } S.line.forEach((u, i) => { const [x, y] = S.cell(i), o = Core.at(S, x, y); if (u.x === x && u.y === y) return; if (o && o !== u && !S.line.includes(o)) { const c = Kit.free(S, x, y + 1, 6), from = { x: o.x, y: o.y }; if (o.still) return; o.x = c.x; o.y = c.y; ev.push({ t: 'shift', id: o.id, from }); } const p = [{ x: u.x, y: u.y }, { x, y }]; u.x = x; u.y = y; ev.push({ t: 'move', id: u.id, path: p }); }); return ev; },
        enemy: (S, u) => { const t = Kit.get(S, 'tank'); if (Core.dist(u, t) > 2) { const ev = S.r() < 0.6 ? Kit.walk(S, u, t, u.mv) : null; if (!ev) return null; if (Core.dist(u, t) > 2) return ev; return [...ev, ...S.steal(u)]; } return S.steal(u); },
        init: S => { S.steal = u => { const n = Math.min(S.flags.cup, 4); S.flags.cup -= n; S.flags.stolen++; u.gone = 1; return [{ t: 'sound', id: 'water' }, { t: 'pop', id: 'tank', text: `물 ${n}통을 빼앗김`, c: '#FF9C86' }, { t: 'leave', id: u.id }, ...(Kit.once(S, 'stl') ? Kit.talk('*옆 골짜기 사람: 미안하오! 우리 우물은 작년에 말랐소!\n조이: 줄을 서면 준다니까요!\n*옆 골짜기 사람: 줄이 끝나기 전에 물이 끝나던데!') : [])]; }; },
        menu: (S, u) => { const t = Kit.near(S, u, 1, 'e')[0]; return t ? [{ id: 'queue', label: '줄 끝에 세운다', desc: `싸움을 멈춘다. 물이 ${S.flags.need}통 더 든다`, ico: 'ladle' }] : []; },
        act: (S, u, id) => { if (id !== 'queue') return null; const t = Kit.near(S, u, 1, 'e').sort((a, b) => b.hp - a.hp)[0]; t.gone = 1; const i = S.line.length, [x, y] = S.cell(i), k = Battles[26], v = k.spawn(S, 'g' + (++S.flags.guest), 'none', 'folk', 'n', x, y, { hpK: 3 }); v.name = '옆 골짜기 사람들'; v.calm = 1; S.line.push(v); return [{ t: 'leave', id: t.id }, { t: 'look', id: v.id }, ...Kit.talk(['조이: 총은 저기 세워 두고요. 컵은 있어요? 없으면 빌려드릴게요.', '글로리아: 줄은 줄이야. 어디서 왔는지는 안 물어. 새치기만 하지 마.', '리드: 여기가 끝이에요. 네, 거기요. 앞에 애 있으니까 밀지 말고요.', '에코: 이름만 알려 주세요. 배급표에 적어야 돼요.'][(S.flags.guest - 1) % 4])]; },
        hud: S => [{ k: '남은 물', v: `${S.flags.cup}통` }, { k: '줄', v: `${S.line.length}집` }, { k: '한 집에', v: `${S.flags.need}통` }], marks: S => Kit.foes(S).filter(v => !v.unseen).map(v => ({ kind: 'near', x: v.x, y: v.y })),
        check: S => S.flags.dry ? { lose: '물이 먼저 떨어졌다' } : !S.line.length ? { win: 1 } : null },
      { // 다섯째 턴: 케인
        turn: (S, k) => { if (S.turn !== 5) return []; S.flags.cain = 1; S.flags.need = 3; const lv = k.D.expect(26) + 1; for (const [id, p, m, x, y, n] of [['cain', 'cain', 'howler', 16, 3, ''], ['cg1', 'vet', 'wolverine', 17, 8, '케인의 병사'], ['kit', 'kit', 'redfox', 18, 3, '']]) { const u = k.spawn(S, id, p, m, 'p', x, y, { lv }); u.guest = 1; if (n) u.name = n; S.fresh.push(u); } return [{ t: 'look', id: 'cain' }, { t: 'join', id: 'cain' }, ...Kit.talk(`
~ engine
리드(shout): 저 기체… 케인이야. 다들 물러서!
*케인: 쏘지 마라. 줄을 지키러 왔다.
케인: 어른 두 컵, 아이 한 컵 반. 이 표를 누가 만들었나.
글로리아: 접니다, 소장님. 물이 모자라서요.
케인: 똑같이 하세. 모두 한 컵 반이다. 줄은 두 줄로. 그러면 저 사람들까지 간다.
조이: 저기, 계산이… 맞네요. 딱 맞아요.
*마일스: 계산은 맞습니다. 제가 했습니다.`)]; } },
      Kit.R.waves({ 2: { foes: [['jackal', 'elder', '4', { name: '옆 골짜기 사람' }], ['jackal', 'elder', '5', { name: '옆 골짜기 사람' }]], opt: 1 }, 3: { foes: [['badger', 'elder', '4', { name: '옆 골짜기 사람' }]], hard: [['jackal', 'elder', '5', { name: '옆 골짜기 사람' }]], opt: 1 }, 4: { foes: [['jackal', 'elder', '4', { name: '옆 골짜기 사람' }], ['jackal', 'elder', '4', { name: '옆 골짜기 사람' }]], opt: 1 }, 6: { foes: [['jackal', 'elder', '5', { name: '옆 골짜기 사람' }], ['badger', 'elder', '4', { name: '옆 골짜기 사람' }]], opt: 1 }, 7: { foes: [['jackal', 'elder', '4', { name: '옆 골짜기 사람' }]], opt: 1 } }),
    ],
    on: { 7: `케인: 자네, 총을 거꾸로 들었군.\n리드: 쏘려던 게 아니에요. 밀려고요.\n케인: 좋은 버릇이네. 오래가지는 않아.` },
    intro: `
조이: 옆 골짜기에서 온대요. 거기 우물은 작년에 끝났거든요.
에코: 적이야?
조이: 목마른 사람이요.
리드: 다치게 하지 말고 막아요. 막아 보고… 말도 해 봐요.`,
    goal: ['줄 선 사람이 모두 물을 받게 한다', '턴마다 맨 앞 집이 물을 받는다. 물차에 닿은 사람은 물을 빼앗아 간다. 옆에 서면 싸우는 대신 줄 끝에 세울 수 있다'],
    result: S => ({ parts: Math.min(6, S.flags.guest), flags: { queue: S.flags.guest }, note: `물 받은 집 ${S.flags.fed}. 줄 끝에 세운 사람들 ${S.flags.guest}. 남은 물 ${S.flags.cup}통` }),
    outro: `
글로리아: 끝. 오늘은 아무도 빈 컵으로 안 갔어.
조이: 물차 바닥이 보여요. 진짜 바닥이요.
케인: 내일은 모레 것을 나누겠지. 모레는 뭘 나눌 텐가.
리드: …
케인: 그걸 묻는 자리에 아무도 없더군. 그래서 내가 앉으려고 하네.`,
  },
});
