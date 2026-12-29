// 둑 36화 「훈련생 47명」: 1화의 지도. 경보가 먼저 울린다. 훈련생 47명을 모두 방공호에 넣고 문을 지킨다. 마지막 한 명은 통신실에 있다
{
const ROOMS = [['a1', '1막사 12명', 12, [[3, 10], [4, 10], [4, 17]], 2], ['a2', '2막사 12명', 12, [[9, 10], [8, 10], [8, 17]], 2], ['a3', '3막사 11명', 11, [[3, 14], [4, 14], [4, 17]], 4], ['a4', '4막사 8명', 8, [[9, 14], [8, 14], [8, 17]], 4]];
const DOOR = [[3, 18], [9, 18]], HUT = [8, 4], LINE = [[7, 5], [7, 6], [7, 7], [6, 8], [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14], [6, 15], [6, 16], [5, 17], [7, 17]], PLANES = ['skye', 'cad1', 'cad2'];
const J = (mech, pilot, at, q) => [mech, pilot, at, { name: '카르덴 습격대', ...q }], atDoor = u => DOOR.some(d => Core.dist(u, { x: d[0], y: d[1] }) <= 1);
const inN = S => ROOMS.reduce((n, r) => n + ((S.flags.homeIds || []).includes(r[0]) ? r[2] : 0), 0) + (S.pipIn ? 1 : 0) + PLANES.filter(p => (Kit.get(S, p) || {}).insideN).length;
Kit.add('d36', {
  title: '훈련생 47명', en: 'Forty-Seven Trainees', when: '조약 97년 4월', where: '다시 지은 솔트필드 학교', thumb: 'new_school',
  mood: { before: 'title', after: 'title', prep: 'mock' },
  before: `
@상황
+ 지난 이야기 | 리드는 올드라이트에 레이더를 세웠다. 탤리는 비컨을 데리고 떠났다.
+ 지금 | 10년 전 포격으로 사라진 솔트필드에 훈련 학교가 다시 문을 열었다. 새 훈련생은 47명이다.
+ 할 일 | 새벽 모의전을 지켜본다. 경보가 울리면 47명을 모두 방공호에 넣는다.
~ new_school 0 0 1.05 4 0 1.12
@곳 솔트필드 훈련 학교 | 조약 97년 4월 8일
[콜트 l, 리드 r]
콜트: 사령관님, 1기 훈련생 47명이 모두 도착했습니다. 제가 교관입니다!
리드: 콜트가 벌써 교관이네. 안 떨려?
콜트: 조금요. 그래도 대장한테 배운 대로 가르칠게요.
리드: 47명…. 10년 전 우리 기수도 47명이었어. 그중 44명이 포격으로 죽었고.
콜트: 알아요. 그래서 방공호부터 지었어요. 막사에서 뛰면 금방이에요.
---
[스카이 l, 리드 r]
스카이: 사령관님! 저도 훈련생이에요. 로봇 기술을 배우고 싶어요.
리드: 스카이? 할머니가 허락하셨어?
스카이(down): …도서관에 다닌다고 했어요. 나중에 꼭 말씀드릴 거예요.
리드: 빨리 말해. 미루면 미룰수록 말하기 어려워져.
[에코 l, 리드 r]
에코: 그 말, 너도 들어야 해. 웨이트의 녹음을 아직 공개 안 했잖아.
리드(down): …전쟁이 끝나면 꼭 할게.
---
~ plover_row 0 0 1.05 4 0 1.12
@곳 훈련 학교 격납고 | 같은 날 오후
[콜트 l, 훈련생 r]
콜트: 이게 훈련기 플로버다. 먼저 의자를 당겨서 발이 닿는지 확인해라.
훈련생: 안 닿으면 어떻게 합니까, 교관님?
콜트: 발판을 붙여 준다. 나도 어릴 때 그랬다. …다들 준비된 거 맞지?
[리드 l]
#if teach=yes
리드: (내가 콜트에게 조종을 가르칠 때 하던 말이다. 잘 컸네.)
#else
리드: (나는 콜트에게 조종을 안 가르쳐 줬는데. 혼자 여기까지 왔구나.)
#end
---
~ barracks_night 0 0 1.05 4 0 1.12 night
@곳 훈련생 막사 복도 | 불을 끈 뒤
[리드 l]
핍: 내일 새벽 통신 당번, 내가 대신 해 줄게. 너는 모의전에 나가고 싶다며.
훈련생: 정말? 고마워, 핍! 이번 한 번만 부탁할게. 빵 두 개 줄게!
리드(down): (나도 레인한테 똑같이 부탁했어. 레인은 나 대신 통신실에 있다가 죽었고.)
---
[에코 l, 리드 r]
에코: 들어가서 말릴 거야?
리드: 아니. 대신 통신실에서 방공호까지 걸어 봤어. 막사보다 10배나 멀어.
에코: 그럼 경보가 울려도 통신 당번은 늦겠네.
리드: 응. 내일 통신실 옆에도 방공호를 파라고 할게.
에코: 내일이 4월 9일이야. 10년 전 솔트필드 포격이 있던 날.
리드(down): 알아. 카르덴의 케인이 이 학교를 노릴 수도 있어. 새 조종사를 기르는 곳이니까.
리드: 레이더가 경보를 울리면 14분이 있어. 47명을 모두 방공호에 넣어야 해.
리드: 못 들어간 사람은 죽어. 이번에는 절대 안 늦어.
에코: 응. 나도 깨어 있을게.`,
  after: `
~ after_dust 4 0 1.12 -4 0 1.04 slow
@곳 솔트필드 훈련 학교 | 포격이 끝난 뒤
[콜트 l, 리드 r]
콜트: 방공호 문을 열었습니다! 44, 45, 46… 47! 47명 다 살았습니다!
리드: 한 번만 더 세어 줘. 부탁이야.
콜트: 네! …47명 맞습니다! 크게 다친 사람도 없습니다!
리드(down): 살았다. 이번에는 다 살았어.
[에코 l, 리드 r]
에코: 막사 두 채는 무너졌어. 레이더가 없었으면 다 죽었을 거야.
리드(down): 탤리가 땅을 내준 덕분이야. 고맙다고 말하고 싶은데, 어디 있는지도 모르네.
---
~ truck_night 0 0 1.05 4 0 1.12
@곳 학교 앞마당 | 같은 날 밤
[올리 l, 훈련생 r]
올리: 늦어서 죄송합니다! 담요 47장하고 저녁입니다! 다들 어디 계세요?
훈련생: 여기요! 여기 다 있어요!
올리(down): …10년 전에도 여기로 담요 47장을 가져왔습니다. 그때는 세 분밖에 안 계셨습니다.
---
^ d36a wide 50 50 1.03
[콜트 l, 올리 r]
콜트: 담요 47장을 모두 나눠 줬습니다. 수령증에 "남은 담요 없음"이라고 적었습니다!
올리(down): 남은 게 없다…. 제가 10년 동안 듣고 싶었던 말입니다.
---
~ salt_night 0 0 1.05 4 0 1.12
@곳 학교 옆 소금밭 | 한밤중
^ d36b wide 50 50 1.03
[에코 l]
에코: (리드가 혼자 소금밭에 앉아 울고 있다. 10년 동안 참았구나.)
---
~ salt_night 4 0 1.12 0 0 1.05
[리드 l, 에코 r]
리드: 에코. 나 오늘 좀 멋있었지?
에코: 눈 밑에 소금 묻었어. 울었구나.
리드: 소금밭이니까 묻은 거야. …응, 울었어. 기뻐서.
리드: 힘이 있으니까 사람을 살릴 수 있었어. 내가 사령관이 된 건 틀리지 않았어.
에코: 응. 오늘은 네가 맞았어.
리드가 농담을 한 것은 이날이 마지막이었다.
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 참모본부, 사령관실 | 다음 날
<<order 솔트필드 학교 1기 수료일 변경
원래 날짜 | 8월 31일
새 날짜 | **5월 31일**
이유 | 전선에 조종사가 모자람
승인 | (사령관 서명)
>>
[체이스 l, 리드 r]
체이스: 사령관님, 전선에 조종사가 모자라. 훈련생들을 3달 먼저 전선에 보내야 해.
리드(down): 어제 겨우 살린 애들이야. 5달 훈련을 2달도 못 받고 나가게 돼.
체이스: 알아. 그런데 안 보내면 지금 전선에 있는 병사들이 죽어. 안 그래?
리드(down): …하루만 생각할게.
---
~ hq_dawn 0 0 1.05 4 0 1.12
@곳 참모본부 앞 | 이틀 뒤
[콜트 l, 리드 r]
콜트: 정말 서명하신 거예요? 아직 총도 제대로 못 쏘는 애들이에요!
리드(down): 필요한 결정이었어. 남은 시간 동안 살아남는 법을 가르쳐 줘.
콜트(down): …알겠습니다, 사령관님.
[에코 l, 리드 r]
에코(down): 47명을 살리려고 뛰었잖아. 이제는 그 47명을 전쟁터에 보내네.
리드(down): 전쟁을 빨리 끝내려면 어쩔 수 없어.
리드(down): (웨이트도 처음에는 이렇게 하나씩 정했을까.)`,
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
      DOOR.forEach(([x, y], i) => { const u = k.spawn(S, 'door' + i, 'none', 'depot', 'n', x, y, { hpK: { story: 1.9, normal: 0.8, hard: 1.25 }[S.diff] }); u.name = ['서쪽 방공호', '동쪽 방공호'][i]; u.prop = 'bunker'; });
      [['skye', 'skye', 6, 9, '스카이'], ['cad1', 'guardman', 5, 8, '훈련생 토마'], ['cad2', 'guardman', 8, 8, '훈련생 릴라']].forEach(([id, p, x, y, n]) => { const u = k.spawn(S, id, p, 'plover', 'p', x, y, { hpK: 1.5 }); u.name = n; u.guest = 1; u.img = 'plover_plain'; u.tag = '훈련생'; });
    },
    rules: [
      Kit.R.convoy(ROOMS.map(r => [r[0], 'folk', r[1], r[3], { wait: r[4], mv: 3, hpK: 3 }]), { need: 4, why: '훈련생들이 방공호에 들어가지 못했다', k: '방공호에 든 막사', arrive: (S, u) => u.id === 'a4' ? '훈련생: 4막사 8명, 다 들어왔습니다!\n콜트: 좋아! 안쪽으로 붙어 앉아라!' : Kit.once(S, 'arr') ? '훈련생: 방공호에 도착했습니다! 노란 선을 따라오니까 금방이에요!' : '' }),
      { // 경보: 올드라이트의 레이더가 십사 분을 번다
        turn: (S, k) => {
          const ev = [];
          if (S.turn === 1) ev.push({ t: 'sound', id: 'cloth' });
          if (S.turn === 2) ev.push({ t: 'sound', id: 'siren' }, { t: 'banner', text: '05시 46분', sub: '경보! 06시 포격까지 14분' }, ...Kit.talk('*올드라이트 레이더: 솔트필드, 대피하십시오! 북쪽에서 적 30대! 14분 뒤에 도착합니다!\n콜트: 훈련 아니다! 모두 노란 선을 따라 방공호로 뛰어라!\n리드: 47명을 모두 방공호에 넣는다! 한 명도 놓치지 마라!'));
          if (S.turn === 3) ev.push(...Kit.talk('뉴트: 3막사, 4막사! 일어나! 신발 신지 말고 뛰어! 포격이 온다!\n훈련생: 상사님, 방금 발로 차셨어요!\n뉴트: 살리려고 찬 거야! 빨리 뛰어!'));
          if (S.turn === 4 && !S.pip) { const u = k.spawn(S, 'pip', 'none', 'folk', 'n', HUT[0], HUT[1], { hpK: 3 }); u.name = '통신 당번 핍'; u.stop = 1; S.pip = 1; ev.push({ t: 'look', id: 'pip' }, ...Kit.talk('에코: 세어 보니 46명이야. 한 명이 모자라!\n콜트: 통신 당번 핍입니다! 통신실에서 노란 선을 켜 주고 있어요!\n리드(shout): 내가 간다! 이번에는 통신실에 사람을 두고 가지 않아!')); }
          return ev; },
        menu: (S, u) => { const p = Kit.get(S, 'pip'); return p && !p.gone && !S.pipIn && Core.dist(u, p) <= 1 ? [{ id: 'pip', label: '핍을 태운다', desc: '노란 선이 꺼져서 막사 훈련생들이 느려진다', ico: 'stretcher' }] : u.load && atDoor(u) ? [{ id: 'pipdrop', label: '핍을 방공호에 내려 준다', desc: '마지막 47번째 훈련생', ico: 't_door' }] : PLANES.includes(u.id) && atDoor(u) && S.turn > 1 ? [{ id: 'gein', label: '방공호로 들어간다', desc: '훈련생은 싸우지 않아도 된다', ico: 't_door' }] : []; },
        act: (S, u, id) => {
          if (id === 'pip') { const p = Kit.get(S, 'pip'); p.gone = 1; u.load = 1; u.tag = '핍'; S.dark = 1; return [{ t: 'leave', id: 'pip' }, ...Kit.talk(u.id === 'reed' ? '훈련생: 통신 당번 핍입니다! 다들 뛸 때까지 선을 켜 둬야 합니다!\n리드: 이제 됐다. 네 덕분에 다들 길을 찾았어. 타라!\n훈련생: 원래 제 당번이 아닌데, 친구랑 바꿔 준 겁니다.\n리드(down): …알아. 그래서 데리러 왔다.' : '훈련생: 통신 당번 핍입니다! 노란 선을 켜고 있었습니다!\n에코: 잘했어. 이제 타. 방공호로 가자!')]; }
          if (id === 'pipdrop') { u.load = 0; u.tag = ''; S.pipIn = 1; return [{ t: 'sound', id: 'clank' }, ...Kit.talk('훈련생: 핍, 방공호에 들어왔습니다!\n콜트: 잘 왔다, 핍! 안쪽에 앉아라!')]; }
          if (id === 'gein') { u.gone = 1; u.insideN = 1; return [{ t: 'leave', id: u.id }, ...Kit.talk(u.id === 'skye' ? '스카이: 저는 안에서 소리를 들을게요. 적이 어디로 오는지 알려 드릴게요!' : '훈련생: 방공호로 들어가겠습니다. 죄송합니다.\n콜트: 잘한 거다. 너는 안 싸워도 된다.')]; }
          return null; },
        before: S => { if (S.dark) for (const u of S.convoy) if (!u.gone) u.mv = 2; return []; },
        hud: S => [{ k: '방공호에 든 사람', v: `${inN(S)}/47` }],
        marks: S => [...DOOR.map(d => ({ kind: 'spot', x: d[0], y: d[1], n: '방공호', near: 1, soft: 1 })), ...(S.dark ? [] : LINE.map(c => ({ kind: 'path', path: [c, c] })))],
        fought: (S, res) => { for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.id === 'pip' || d.load || PLANES.includes(d.id)) S.lost47 = d.name; if (d.id.startsWith('door')) S.lost47 = d.name; } return []; },
        check: S => { if (S.lost47) return { lose: S.lost47.includes('방공호') ? S.lost47 + '가 무너졌다' : '훈련생을 잃었다. 47명을 모두 지키지 못했다' }; const all = ROOMS.every(r => (S.flags.homeIds || []).includes(r[0])) && S.pipIn; if (all && S.turn >= 9 && (!Kit.foes(S).length || S.turn > { story: 11, normal: 11, hard: 10 }[S.diff])) return { win: 1 }; return { wait: 1 }; } },
      Kit.R.shells((S) => { const P = Kit.ours(S).filter(u => !PLANES.includes(u.id)), n = { story: 5, normal: 7, hard: 9 }[S.diff], out = []; for (let i = 0; i < n; i++) { const a = P[Math.floor(S.r() * P.length)]; if (!a) break; const x = a.x + Math.floor(S.r() * 5) - 2, y = Math.min(15, a.y + Math.floor(S.r() * 5) - 2); if (!S.units.some(v => v.side === 'n' && Core.alive(v) && Core.dist(v, { x, y }) <= 1)) out.push([x, y]); } return out; }, { from: 5, to: 8, dmg: 0.22 }),
      Kit.R.waves({
        5: { foes: [J('jackal', 'scout', [6, 0], { ai: 'raid' }), J('jackal', 'scout', [3, 0], { ai: 'raid' }), J('badger', 'raider', [10, 0]), J('boar', 'gunner', [7, 1])], hard: [J('jackal', 'scout', [9, 1], { ai: 'raid' })], say: `# 06시 00분 | 포격이 시작됐다\n에코: 포탄이 떨어져! 적 기체도 같이 와!\n리드: 전 부대, 방공호 문을 지켜라! 한 대도 못 가게 해!` },
        6: { foes: [J('wolverine', 'vet', [2, 1], { ai: 'raid' }), J('wolverine', 'vet', [11, 1], { ai: 'raid' })], hard: [J('ibex', 'gunner', [6, 0])], say: '키트: 저 녀석들, 방공호 문만 노리고 있어! 문 앞을 막아!' },
        7: { foes: [J('jackal', 'scout', [0, 7], { ai: 'raid' }), J('jackal', 'scout', [12, 7], { ai: 'raid' }), J('boar', 'gunner', [5, 0])], say: `*스카이: 양쪽 옆이에요! 두 대가 막사 뒤로 돌아와요!` },
        8: { foes: [J('grizzly', 'commander', [6, 0], { id: 'dawn', name: '습격대장', hpK: 1.2, ai: 'raid' }), J('ibex', 'gunner', [8, 0])], hard: [J('wolverine', 'vet', [4, 0])], say: `*습격대장: 훈련생이 하나도 안 보인다. 누가 미리 알려 줬나?\n리드: 올드라이트의 레이더가 알려 줬다. 이번에는 안 늦었다!` } }),
    ],
    intro: `
콜트: 지금부터 모의전을 시작한다! 총알은 물감이니까 안심해라.
스카이: 교관님, 바닥의 노란 선은 뭐예요?
콜트: 방공호로 가는 길이다. 경보가 울리면 저 선만 따라 뛰어라.
*핍: 통신실입니다. 노란 선 보이시죠? 선을 따라오세요.
리드(down): (레인도 10년 전에 똑같이 말했어.)
에코: 리드, 05시 40분이야. 아직은 조용해. 그래도 방심하지 마.`,
    goal: ['훈련생 47명을 모두 방공호에 넣고 지킨다', '06시에 포격이 시작된다. 막사 훈련생들은 노란 선을 따라 스스로 방공호로 간다. 4턴부터 통신실에 있는 핍을 태워서 방공호 옆에서 내려 준다. 모두 들어간 뒤 적을 물리치거나 끝까지 버티면 이긴다. 방공호 문이 부서지거나 훈련생을 한 명이라도 잃으면 진다. 훈련생 기체 세 대는 싸우게 해도 되고, 방공호 옆에서 들여보내도 된다'],
    result: S => { const f = PLANES.filter(p => { const u = Kit.get(S, p); return u && !u.insideN && u.hp > 0; }).length; return { parts: 4 + f, note: '훈련생 47명이 모두 살았다' }; },
    outro: `
콜트: 적이 물러갑니다! 방공호 문은 멀쩡합니다!
에코: 포격도 끝났어. 이제 나와도 돼.
리드: 문을 열어라. 천천히, 한 줄로 나오게 해. 콜트, 몇 명인지 세어 줘!`,
  },
});
}
