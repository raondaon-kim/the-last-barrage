// 둑 46화 「파일드라이버」: 구조하지 말라는 센트리의 계산을 버리고 콜트를 구하러 간다. 21화에 물러서는 법을 가르쳤으면 콜트가 산다
{
const SONG = ['하나 박고 물러가라', '둘 박고 돌아보지 마라', '셋 박으니 보리 난다', '넷 박으니 밥이 된다', '다섯 박고 한잔하자', '여섯부터는 못 센다', '일곱은 내 아들 이름', '플린트야, 미안하다', '여덟은 네가 박아라', '아비가 등으로 막고 있으마'];
const GAP = [[18, 0], [18, 9], [18, 2], [18, 7], [18, 1], [18, 8], [18, 3], [18, 6]], yes = S => S.save.flags.teach === 'yes', KID = ['k1', 'k2', 'k3'];
Kit.add('d46', {
  title: '파일드라이버', en: 'Piledriver', when: '조약 99년 6월', where: '고립된 능선', thumb: 'ridge_pile',
  mood: { before: 'night', after: 'elegy', prep: 'route_d' },
  before: `
@상황
+ 지난 이야기 | 리드는 군대로 의회를 닫았다. 막아선 대시는 체포됐고, 바른말을 하던 쏜은 그만두었다.
+ 지금 | 북쪽 능선에서 콜트와 훈련생 12명이 케인의 산악대에 3일째 포위되어 있다.
+ 할 일 | 능선까지 길을 열고, 훈련생 12명과 콜트를 데리고 내려온다.
~ radio_room 0 0 1.05 4 0 1.12 night
@곳 헤이븐군 사령부, 통신실 | 새벽 2시
[에코 l, 슬론 r]
에코: 콜트한테서 무전이 와. 거스 할아버지가 말뚝을 박을 때 부르던 노래야.
슬론: 콜트 중위의 소대입니다. 훈련소를 막 나온 훈련생 12명이 함께 있습니다.
에코: 거기는 무인기가 지키던 곳이잖아. 왜 콜트가 갔지?
슬론: 무인기의 동력로를 빼서 둑으로 옮겼습니다. 그래서 무인기가 멈췄고 사람이 대신 갔습니다.
---
[슬론 l, 리드 r]
리드: 구조하러 가면 어떻게 되나?
슬론: 센트리에게 계산을 시켰습니다. 스스로 판단해서 쏘는 자동 포대입니다. 작전 계산도 합니다.
<<verdict 센트리의 계산
구할 사람 | 13명
구하러 가면 죽을 사람 | 17명
결론 | **구조하지 않는다**
>>
슬론: 구하러 가면 더 많이 죽는다는 계산입니다. 작전과의 계산도 같습니다.
리드: 13명을 구하려고 17명을 잃을 수는 없다. 구조는 보류한다.
리드(down): (콜트다. 어릴 때부터 나를 대장이라고 부르던 콜트인데.)
---
[엠버 l, 리드 r]
엠버: 계산은 끝났습니까? 그럼 비켜 주세요. 나는 구하러 갑니다.
리드: 허락하지 않는다. 손실이 더 크다.
엠버: 솔트필드 때도 위에서 "기다려라"고 했습니다. 그래서 우리 토비가 죽었어요.
엠버: 이번에는 안 기다립니다. 저기 있는 애들도 엄마가 있어요.
무전: ♪ 하나 박고… 물러가라… 둘 박고…
---
[에코 l, 리드 r]
에코: 콜트가 숨이 차서 노래를 겨우 불러. 지금도 말뚝을 박아서 적을 막고 있는 거야.
에코: 리드, 저 종이를 믿을 거야, 콜트를 구하러 갈 거야?
리드는 센트리의 계산서를 난로에 넣어 태웠다.
리드: 구하러 가자. 내가 갈게.
에코: 방금 "갈게"라고 했어. 네가 그렇게 말하는 거 정말 오랜만이야.
---
~ ridge_pile 4 0 1.12 0 0 1.05 dusk
@곳 북쪽 능선 아래 | 새벽 5시
[슬론 l, 리드 r]
슬론: 콜트 중위는 능선 동쪽에 있습니다. 적이 그 앞뒤를 막고 있습니다.
리드: 훈련생들은 어떻게 내려오나?
슬론: 네 명씩 세 분대로 나눠 서쪽으로 내려옵니다. 콜트 중위가 뒤를 막습니다.
[엠버 l, 에코 c, 리드 r]
엠버: 내가 맨 앞에서 길을 열게요. 다친 애들은 내가 치료하고요.
리드: 콜트가 쓰러지면 뒤가 뚫려서 훈련생들도 죽는다. 콜트를 지키면서 길을 연다.
에코: 다 같이 데리고 내려오자. 출발해!`,
  after: `
#if teach=yes
~ ridge_pile 0 0 1.05 4 0 1.12
@곳 북쪽 능선 아래 | 아침
^ d46b wide 50 50 1.03
[콜트 l, 리드 r]
콜트: 훈련생 12명, 모두 살아서 내려왔습니다! 저도요!
리드: 잘했다, 콜트. 파일드라이버는 어디 있지?
콜트: 능선에 세워 두고 왔습니다. 길을 막으려고요. 더 버티면 죽을 것 같아서 물러났습니다.
콜트: 어릴 때 대장이 가르쳐 줬잖아요. 못 막겠으면 물러서서 다시 쌓으라고요.
리드(down): …그걸 기억하고 있었구나.
---
[콜트 l, 리드 r]
리드: 콜트, 지금 여기서 제대해라.
콜트: 명령입니까?
리드: …부탁이야. 너를 더는 전쟁터에 두고 싶지 않아.
콜트(down): 저는 싸우는 것밖에 할 줄 모르는데요.
리드: 돌담도 쌓을 줄 알고, 보리도 기를 줄 알잖아.
콜트: …그럼 플린트 아저씨 집으로 갈게요. 같이 농사를 지을래요.
[엠버 l, 콜트 r]
엠버: 외투 단추가 하나도 없네. 앉아 봐. 다 달아 주고 보내 줄게.
콜트: 고맙습니다. 구하러 와 주셔서요.
엠버: 살아서 내려온 게 더 고맙지.
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 사령부, 이름의 방 | 그날 밤
[에코 l, 리드 r]
에코: 이름의 방은 죽은 사람의 이름을 적는 곳이야. 오늘은 적을 이름이 없어.
에코: 센트리 말대로 했으면 13명을 적었을 거야.
리드: 계산이 틀렸다. 가지 않았으면 콜트를 잃었을 것이다.
에코: 그러니까 사람 목숨을 기계한테 맡기지 마, 리드.
리드(down): …생각해 보겠다.
#else
~ ridge_pile 0 0 1.05 4 0 1.12
@곳 북쪽 능선 아래 | 아침
^ d46c wide 50 50 1.03
[훈련생 l, 리드 r]
훈련생: 저희 12명은 모두 내려왔습니다. 콜트 교관님은… 못 내려오셨습니다.
리드(down): 콜트가 뭐라고 했나?
훈련생: 물러서는 법은 못 배웠다고 하셨습니다. 그래서 끝까지 뒤를 막겠다고요.
훈련생: 이 나무 발판을 주셨습니다. 발이 안 닿는 다음 훈련생한테 달아 주라고 하셨습니다.
리드(down): (콜트가 가르쳐 달라고 했을 때, 나는 다칠까 봐 안 된다고 했다.)
리드(down): (그때 물러서는 법을 가르쳤으면 콜트는 살았을 거다.)
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 사령부, 이름의 방 | 그날 밤
[에코:down l, 리드:down r]
에코(down): 콜트의 전사 통지서야. 여기서는 죽은 사람의 이름을 꼭 소리 내어 읽어.
리드(down): …확인했다.
에코: 읽어.
리드(down): 확인했다고 했다.
에코(shout): 읽어! 콜트가 죽었잖아! 네가 직접 읽어!
리드(down): 콜트. …콜트 필즈.
리드(down): 나를 대장이라고 불렀어. 구하러 갔는데, 못 데려왔어.
에코(down): 훈련생 12명은 살았어. 콜트가 살린 거야.
리드(down): …콜트한테 가르쳐 줬어야 했어. 내 잘못이야.
#end
---
~ ridge_pile 4 0 1.12 0 0 1.05 dusk
^ d46a wide 50 50 1.03
[]
콜트의 기체 파일드라이버는 그 능선에 그대로 서 있다.
#if teach=yes
옆에는 콜트가 박은 말뚝이 여섯 개 있다.
#else
옆에는 콜트가 박은 말뚝이 여덟 개 있다. 마지막 하나는 반만 박혀 있다.
#end
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 헤이븐군 사령부 | 며칠 뒤
[에코 l, 리드 r]
에코: 고원에서 소식이 왔어. 탤리하고, 우리를 떠난 친구들이 다시 모이고 있대.
리드: 이유는?
에코: 고원에는 마실 물이 없어. 그래서 둑에 쓰는 동력로를 달라고 할 거래.
리드: 동력로는 못 준다. 빼면 둑이 무너진다.
에코(down): …그 친구들하고 싸우게 될지도 몰라, 리드.`,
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
          if (S.turn === 1) ev.push(...Kit.talk('엠버: 내가 먼저 갑니다! 바짝 따라와요!')); if (S.turn === 2) { const e = Kit.get(S, 'ember'); e.mv = e.mv0; }
          if (S.turn === 3) ev.push(...Kit.talk('*센트리: 돌아가십시오. 구조에 성공할 확률은 31퍼센트입니다.\n리드: 무시해라. 계속 간다.')); if (S.turn === 5) ev.push(...Kit.talk('*센트리: 돌아가십시오. 구조에 성공할 확률은 11퍼센트입니다.\n리드: 슬론, 저 방송을 꺼라. 우리는 콜트를 데리고 돌아간다.\n슬론: 껐습니다.'));
          const c = Kit.get(S, 'colt'); if (S.turn === 7 && yes(S)) { c.walk = 1; c.tag = '내려가는 중'; ev.push(...Kit.talk('콜트: 말뚝은 여섯 개면 충분합니다! 이제 저도 내려갈게요!\n콜트: 위험하면 물러서라고 대장이 가르쳐 줬거든요!\n에코: 네가 잘 가르쳤어, 리드. 콜트가 내려올 길을 열자!')); }
          if (S.turn === 7 && !yes(S)) ev.push(...Kit.talk('리드: 콜트! 말뚝은 그만 박고 내려와!\n*콜트: 저는 물러서는 법을 몰라요. 대장이 안 가르쳐 줘서 혼자 막는 법만 배웠거든요.\n*콜트: 애들이 다 내려갈 때까지 제가 뒤를 막을게요!'));
          return ev; },
        before: S => {
          const ev = [], c = Kit.get(S, 'colt'), cells = [];
          if (!c.walk && !c.gone && S.stk < GAP.length) for (let i = 0; i < 1; i++) { const [x, y] = GAP[S.stk]; if (!Core.at(S, x, y)) { S.terr[y][x] = 'p'; cells.push({ x, y }); } S.stk++; }
          if (cells.length) ev.push({ t: 'sound', id: 'hammer' }, { t: 'shake', ms: 260 }, { t: 'terr', cells, sound: 'hammer' });
          for (const id of KID) { const u = Kit.get(S, id); if (u.gone || u.hp <= 0 || S.turn < u.go) continue; if (S.turn === u.go) { u.tag = '내려가는 중'; if (id === 'k1') ev.push(...Kit.talk('*콜트: 첫 번째 분대, 내려가! 뒤돌아보지 말고 서쪽 끝까지 뛰어!')); } ev.push(...Kit.walk(S, u, { x: 0, y: 4 }, 4)); if (u.x <= 1) { u.gone = 1; S.left0++; ev.push({ t: 'leave', id }, ...Kit.talk(['훈련생: 네 명 내려왔습니다! 위에 두 분대가 더 있습니다!', '훈련생: 네 명 더 왔습니다! 이제 한 분대 남았습니다!', '훈련생: 마지막 분대입니다! 콜트 교관님은 아직 뒤를 막고 계십니다!'][S.left0 - 1])); } }
          if (c.walk && !c.gone) { ev.push(...Kit.walk(S, c, { x: 0, y: 4 }, 6)); if (c.x <= 1) { c.gone = 1; ev.push({ t: 'leave', id: 'colt' }); } }
          return ev; },
        menu: (S, u) => { const out = []; if (u.id === 'ember') { const p = KID.map(i => Kit.get(S, i)).find(p => !p.gone && p.hp > 0 && p.hp < p.mhp && Core.dist(p, u) <= 1); if (p) out.push({ id: 'sew', label: '훈련생을 치료한다', desc: `${p.name}의 HP 절반을 채운다`, ico: 'mend' }); } const c = Kit.get(S, 'colt'); if (u.id === 'reed' && !yes(S) && !c.gone && Core.dist(c, u) <= 1 && !S.used.beg) out.push({ id: 'beg', label: '같이 내려가자고 한다', desc: '콜트가 왜 남는지 말한다', ico: 'mic' }); if (c.hp > 0 && c.hp < c.mhp && !c.gone && Core.dist(c, u) <= 1) out.push({ id: 'patch', label: '콜트의 기체를 고친다', desc: '콜트의 HP를 20% 채운다', ico: 'wrench' }); return out; },
        act: (S, u, id) => {
          if (id === 'sew') { const p = KID.map(i => Kit.get(S, i)).find(p => !p.gone && p.hp > 0 && p.hp < p.mhp && Core.dist(p, u) <= 1), n = Math.min(p.mhp - p.hp, Math.round(p.mhp / 2)); p.hp += n; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: p.id, text: '+' + n, c: '#CFE6D6' }, ...(Kit.once(S, 'sew') ? Kit.talk('엠버: 가만히 있어. 피부터 멈추자. 됐다, 이제 걸을 수 있어.') : [])]; }
          if (id === 'patch') { const c = Kit.get(S, 'colt'), n = Math.min(c.mhp - c.hp, Math.round(c.mhp * 0.2)); c.hp += n; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: 'colt', text: '+' + n, c: '#CFE6D6' }]; }
          if (id === 'beg') { S.used.beg = 1; return Kit.talk('리드: 콜트, 나랑 같이 내려가자.\n콜트: 제가 내려가면 여기가 뚫려요. 그럼 애들이 뒤에서 공격받아요.\n리드: 그래도 내려가. 부탁이야.\n콜트: 싸우는 법을 가르쳐 달라고 했을 때, 대장은 안 된다고 했잖아요.\n콜트: 그래서 밤에 혼자 배웠어요. 막는 법만요. 언제 물러서는지는 못 배웠어요.\n리드: …내가 가르쳤어야 했어.\n콜트: 괜찮아요. 애들부터 데려가 주세요, 대장.'); }
          return null; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && KID.includes(s.d)) { S.hurtK = (S.hurtK || 0) + 1; ev.push(...Kit.talk('*콜트: 분대 하나가 쓰러졌어! 업고 내려가!\n에코: 분대를 하나 더 잃으면 실패야! 남은 애들을 지켜!')); } return ev; },
        hud: S => { const c = Kit.get(S, 'colt'); return [{ k: '콜트의 노래', v: `${Math.min(10, S.turn)}/10줄` }, { k: '내려온 분대', v: `${S.left0}/3` }, ...(c.gone ? [] : [{ k: '콜트의 기체', v: Math.round(c.hp / c.mhp * 100) + '%' }])]; },
        marks: S => [...[3, 4, 5].map(y => ({ kind: 'line', x: 0, y })), ...GAP.slice(S.stk, S.stk + 1).map(([x, y]) => ({ kind: 'spot', x, y, n: '다음 말뚝 자리', soft: 1 }))],
        check: S => { const c = Kit.get(S, 'colt'); if (c.hp <= 0) return { lose: '콜트가 쓰러져 뒤가 뚫렸다' }; if ((S.hurtK || 0) > 1) return { lose: '훈련생 두 분대를 잃었다' }; if (KID.every(i => { const u = Kit.get(S, i); return u.gone || u.hp <= 0; }) && (!yes(S) || c.gone)) return { win: 1 }; return S.turn > 13 ? { lose: '시간이 지나 적이 길을 다시 막았다' } : null; } },
      Kit.R.waves({
        3: { foes: [['jackal', 'raider', '2', { name: '케인의 산악대' }], ['wolverine', 'raider', '2', { name: '케인의 산악대' }]], say: '*케인의 산악대: 저 녀석, 3일째 노래를 부르면서 버티고 있어! 빨리 끝내!\n에코: 동쪽에서 적이 더 와! 콜트 쪽으로 서둘러!' },
        5: { foes: [['jackal', 'ranger', '4', { name: '케인의 산악대' }], ['stray', 'raider', '5', { name: '케인의 산악대' }]], hard: [['wolverine', 'elder', '4', { name: '케인의 산악대' }]] },
        6: { foes: [['badger', 'raider', '2', { name: '케인의 산악대' }], ['cutter', 'elder', '2', { name: '케인의 산악대' }]], hard: [['jackal', 'ranger', '2', { name: '케인의 산악대' }]] },
      }),
    ],
    intro: `
*콜트: ♪ 하나 박고… 어, 무전이 켜져 있었네. 콜트입니다. 훈련생 12명 모두 살아 있습니다.
리드: 콜트, 들려? 나야. 구하러 왔어.
*콜트: 대장? 진짜 대장이다! 여기 위험해요!
리드: 같이 내려갈 거야. 훈련생부터 내려보내. 길은 우리가 열게.
*콜트: 알겠습니다! 네 명씩 내려보낼게요. 뒤는 제가 말뚝을 박아서 막을게요!
에코: 적은 능선 가운데하고 동쪽에 있어. 가운데부터 뚫자!`,
    goal: S => ['훈련생 세 분대가 왼쪽 끝까지 내려오게 길을 연다', '콜트가 쓰러지거나, 분대를 둘 잃거나, 13턴 안에 내려오지 못하면 진다. 분대는 2, 4, 6턴에 한 분대씩 내려온다. 콜트는 턴마다 말뚝을 박아 뒤를 막는다. 엠버는 분대를, 누구든 콜트의 기체를 옆에서 고칠 수 있다'],
    result: S => ({ parts: S.left0 === 3 ? 5 : 2, note: `내려온 분대 ${S.left0} / 3`, dead: yes(S) ? [] : ['colt'], flags: { coltLive: yes(S) ? 'yes' : 'no' } }),
    outro: S => yes(S) ? '콜트: 훈련생 12명, 저까지 13명! 모두 내려왔습니다!\n리드: 잘했다! 전 부대, 이 산에서 빠져나간다!\n엠버: 장하다, 콜트. 다친 데부터 보자.' : '훈련생: 12명 모두 내려왔습니다! 그런데 교관님이 아직 위에 계십니다!\n*콜트: 애들 다 내려갔어요, 대장? …다행이다.\n리드: 다 내려왔어! 이제 너만 오면 돼! 콜트!\n*콜트: 여기 높아서 바다가 보여요. 대장도 봤으면 좋았을 텐데….\n에코(down): …무전은 켜져 있어. 그런데 대답이 없어.',
  },
});
}
