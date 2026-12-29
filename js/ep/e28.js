// 28화 「지하 4층」: 등이 비추는 칸만 보이고, 비추인 사람만 맞는다. 적은 두 나라라서 서로 비추면 서로 쏜다
const HP28 = { story: 1, normal: 0.6, hard: 0.6 };
Kit.add(28, {
  title: '지하 4층', en: 'Basement Four', when: '조약 95년 8월', where: '솔트필드 폐허', thumb: 'elevator',
  mood: { before: 'night', after: 'title', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 올드라이트를 떠난 리드와 에코는 포격 40분 전 경고의 증거를 찾기로 했다.
+ 지금 | 이그렛을 설계한 메이슨이 솔트필드 훈련장 밑에 지하 공장이 있다고 알려 왔다.
+ 할 일 | 지하 4층 통신실에서 포격이 있던 새벽의 녹음테이프를 찾는다.
~ craters 0 0 1.05 5 0 1.12
@곳 솔트필드 훈련장 터 | 8월 3일 낮
[메이슨 l, 리드 r]
메이슨: 와 주셔서 고맙습니다. 저는 폐가 굳는 병이라 가을까지밖에 못 삽니다.
메이슨: 죽기 전에 말하겠습니다. 이 막사 밑에 무기 공장이 있습니다. 제가 설계했습니다.
리드: 우리가 자던 막사 밑에요? 아무도 말해 주지 않았어요.
메이슨: 조약이 금지한 무기를 몰래 만드는 곳이라 비밀이었습니다. 이그렛도 여기서 만들었습니다.
메이슨: 이그렛은 원래 사람을 태우고 물을 건너는 구조용 기체였습니다. 군이 무기를 달았습니다.
메이슨: 겨울에 드린 그레이트 이그렛의 부품도 여기서 꺼내 온 겁니다.
[메이슨 l, 에코 r]
에코: 그럼 카르덴이 노린 건 훈련장이 아니라 그 공장이었네요.
메이슨: 네. 군은 위에 훈련생이 있으면 카르덴이 못 쏠 거라고 했습니다.
에코: 공격을 막으려고 우리를 그 위에서 자게 했다는 거잖아요.
메이슨: …그렇습니다. 알면서도 말리지 못했습니다. 죄송합니다.
---
[메이슨 l, 리드 r]
리드: 포격 40분 전에 정말 경고가 왔나요? 증거가 있어요?
메이슨: 땅 위 통신실에 온 무전은 지하 4층에서 전부 자동으로 녹음되었습니다.
메이슨: 그 새벽의 테이프를 지하 통신실의 철제 상자에 숨겼습니다. 봄에도 있었습니다.
메이슨: 열쇠는 2개입니다. 저한테 하나, 참모본부에 하나 있습니다.
리드(down): (그 테이프에는 경고를 받은 레인의 목소리가 있을 거야.)
리드(down): (내가 당번을 바꾼 것도 다들 알게 되겠지. 그래도 찾아야 해.)

@ press 흙을 치우고 승강기 단추를 누른다

---
^ k28a a 50 55 1.05
[에코:down l, 리드:down r]
에코(down): 승강기 문 앞에 로스의 손목시계가 떨어져 있어. 6시 5분에 멈췄어.
리드(down): 포격은 6시 정각이었잖아.
에코(down): 로스는 시계를 늘 5분 빠르게 맞췄어. 6시에 여기 있었던 거야.
에코(down): 문 바깥쪽이 긁혀 있어. 지하로 피하려고 했는데 문이 안 열린 거야.
---
[엠버 l, 리드:down r]
엠버: 리드, 오랜만이야. 전쟁이 또 나서 나도 다시 입대했어.
엠버: 아이리스가 솔트필드를 쏜 걸 네가 숨긴 건 아직 화가 나.
리드(down): 네. 정말 죄송합니다.
엠버: 그래도 지하에는 같이 내려갈게. 우리 토비가 왜 죽었는지 내 눈으로 봐야겠어.
---
[체이스 l, 리드 r]
체이스: 위트록, 나도 왔어. 본부에서 이 지하를 뒤지라는 명령서를 봤거든.
체이스: 서두르자. 참모본부 수색대가 테이프를 없애러 벌써 들어왔어.
체이스: 카르덴군도 지하의 무기를 가지러 왔어. 둘 다 우리를 보면 쏠 거야.
[체이스 l, 에코 r]
에코: 테이프가 없으면 경고가 있었다고 증명할 수 없어. 우리가 먼저 찾아야 해.
승강기에 타자 체이스가 보지도 않고 맨 아래 단추를 눌렀다.
에코: 체이스, 여기 와 본 적 있어?
체이스: …없어. 지하 4층이면 맨 아래겠지. 안 그래?`,
  after: `
~ elevator 0 0 1.05 4 0 1.14
@곳 지상으로 올라가는 승강기 | 잠시 뒤
[에코 l, 리드 r]
리드: 다들 무사히 탔어. 그런데 테이프는 못 찾았어.
에코: 상자가 비어 있었어. 누가 우리보다 먼저 가져간 거야.
---
[메이슨 l, 엠버 r]
엠버: 메이슨 씨, 포격 때 어디 있었어요?
메이슨: 지하 4층에 있었습니다. 튼튼하게 지어서 여기는 무너지지 않았습니다.
메이슨: 포격 10분 전에 참모본부에서 전화가 왔습니다. 승강기를 올리지 말라고요.
엠버: 왜요? 승강기만 올렸으면 애들이 지하로 피할 수 있었잖아요!
메이슨: 승강기가 열리면 훈련생들이 공장을 보게 됩니다. 들키면 안 된다고 했습니다.
메이슨: 위에서 문을 두드리는 소리가 들렸습니다. 저는 단추 바로 앞에 있었습니다.
메이슨: 그런데 명령이 무서워서 누르지 못했습니다. 정말… 미안합니다.
---
^ k28b wide 45 50 1.03
메이슨은 말을 끝내고 숨을 거두었다. 엠버가 눈을 감겨 주었다.
[엠버 l, 리드:down r]
엠버: 우리 토비를 못 구한 사람인데… 8년 동안 괴로웠을 걸 생각하면 미워할 수가 없네.
리드(down): 끝까지 말해 주셨어요. 말 안 했으면 우리는 계속 몰랐을 거예요.
---
[]
~ craters 5 0 1.12 0 0 1.04
@곳 솔트필드 훈련장 터 | 오후
[에코 l, 리드 r]
에코: 정리해 보자. 참모본부는 포격이 온다는 걸 10분 전에 이미 알고 있었어.
리드: 그럼 경고를 받았다는 뜻이네. 케인의 말이 맞았어.
에코: 하지만 메이슨 씨는 돌아가셨고 테이프도 없어. 증명할 방법이 없어.
에코: 상자 자물쇠는 멀쩡했어. 참모본부 열쇠로 연 사람이 있는 거야.
---
[체이스:down l, 에코 r]
체이스(down): …왜 나를 봐? 나 아니야.
에코: 너는 통신실 가는 길을 알고 있었어. 와 본 적 없다는 건 거짓말이지?
체이스(down): 그건 거짓말이었어. 포격 때 다쳐서 들것에 실려 이 지하를 지나갔어.
체이스(down): 군에서 말하지 말라고 했어. 하지만 테이프는 정말 몰라.
[체이스:down l, 리드:down r]
리드(down): 알았어. 믿을게.
리드(down): (체이스는 아직 숨기는 게 있어. 하지만 나도 똑같아.)
리드(down): (당번을 바꾼 일도, 그랜트 원사님의 말도 에코한테 숨기고 있어.)
---
[]
~ elevator 0 0 1.12 0 0 1.04
@곳 솔트필드, 승강기 앞 | 잠시 뒤
[에코 l, 리드 r]
에코: 승강기 단추 옆에 글씨가 새겨져 있어. "누르지 못했음." 메이슨 씨가 쓴 거야.
리드(down): 문을 못 열어 준 걸 8년 동안 후회하셨구나.
리드(down): (나도 계속 숨기면 평생 후회할 거야.)
에코: 이든 기자가 그랜트 원사님 수첩에서 뭔가 찾았대. 도시로 오래.
리드: 가자. 테이프가 없어도 다른 증거가 있을지 몰라.`,
  battle: {
    look: 'under', ground: 'g28', base: 'f', music: 'night', item: 'calc',
    map: [
      'kkkkkkkkkkkffkkkkkkkkk',
      'kfffffkkkffffffkkffffk',
      'kffffffffffffffffffffk',
      'kfffffkkkffffffkkffffk',
      'kkkkkkkkkkffffkkkffffk',
      'kkkkkkffffffffffffkkkk',
      'kffffkffffcfffcfffkkkk',
      'kffffkfffffffffffffffk',
      'kffffffffcfffffcffffff',
      'kffffkffffffffffffffff',
      'kffffkfffrffffffffkffk',
      'kffffkkkkkkkffkkkkkkkk',
      'kkkkkkkkkkkkkkkkkkkkkk'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'chase', 'ember'], pick: ['newt', 'joy'], n: 5 },
    foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['sandpiper', 'guardman', [12, 1], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }], ['wolverine', 'nighter', [21, 9], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }], ['badger', 'nighter', [19, 10], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]],
    hard: [['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['wolverine', 'nighter', [20, 10], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]],
    props: [{ img: 'lift', x: 1, y: 9, w: 2, h: 2 }, { img: 'crane', x: 11, y: 5, w: 2, h: 2 }, { img: 'cablebox', x: 17, y: 5 }, { img: 'shed', x: 18, y: 1, w: 2, h: 1 }],
    preload: ['stretcher'],
    setup(S, k) {
      const P = { reed: [4, 8], echo: [3, 7], chase: [4, 7], ember: [2, 8] }; for (const u of S.units) [u.x, u.y] = P[u.id] || [4, 9]; for (const [x, y] of [[1, 9], [2, 9], [1, 10], [2, 10]]) S.terr[y][x] = '#';
      for (const [x, y] of [[11, 5], [12, 5], [11, 6], [12, 6], [17, 5], [18, 1], [19, 1]]) S.terr[y][x] = '#';
      const m = k.spawn(S, 'mason', 'none', 'stretcher', 'p', 3, 9, { hpK: 2.2 }); m.name = '메이슨'; m.guest = 1; m.mv = 5;
      S.lamp = [[4, 6, '승강기 앞 등', 1], [8, 7, '조립장 서쪽 등', 0], [14, 7, '조립장 동쪽 등', 0], [11, 3, '계단 등', 0], [4, 1, '통신실 등', 0], [19, 7, '갱도 등', 0]].map(([x, y, n, on]) => ({ x, y, n, on })); S.fog = { r: 2, night: 1, undo: 0, lights: [] }; S.relight = () => { S.fog.lights = S.lamp.filter(l => l.on).map(l => ({ x: l.x, y: l.y, r: 3 })); Kit.sight(S); }; S.isLit = v => S.lamp.some(l => l.on && Core.dist(l, v) <= 3); S.relight();
    },
    rules: [
      { turn: S => { S.relight(); return []; }, before: S => { S.relight(); return []; }, moved: S => { const n = Kit.sight(S); return n.length ? [{ t: 'found2', ids: n.map(v => v.id) }] : []; } },
      { // 등: 켜면 보이고, 보이면 맞는다. 헤이븐 병사는 켜고 카르덴 병사는 끈다
        menu: (S, u) => { const l = S.lamp.find(l => Core.dist(l, u) <= 1); return l ? [{ id: 'lamp', label: l.on ? '등을 끈다' : '등을 켠다', desc: `${l.n}. 둘레 3칸이 ${l.on ? '어두워진다' : '환해진다'}`, ico: 'candle' }] : []; },
        act: (S, u, id) => { if (id !== 'lamp') return null; const l = S.lamp.find(l => Core.dist(l, u) <= 1); l.on = l.on ? 0 : 1; S.relight(); return [{ t: 'sound', id: 'click' }, { t: 'pop', id: u.id, text: l.on ? '불을 켰다' : '불을 껐다', c: '#FFE3A0' }, { t: 'found2', ids: [] }]; },
        enemy: (S, u) => { u.lit = 0; const ev = [], see = v => S.isLit(v) || Core.dist(u, v) <= 2, R = Math.max(...u.weapons.map(w => w.max)); const T = S.units.filter(v => Core.alive(v) && !v.still && v !== u && see(v) && (v.side !== 'e' || v.nat !== u.nat)).sort((a, b) => Core.dist(u, a) + (a.id === 'mason' ? 40 : 0) - Core.dist(u, b) - (b.id === 'mason' ? 40 : 0)), t = T[0];
          if (t && t.side !== 'e' && Core.dist(u, t) <= R + u.mv) { u.lock = t.id; u.lit = 1; return null; }
          if (t && Core.dist(u, t) <= R) { const d = Math.min(t.hp, Math.round(t.mhp * (0.26 + S.r() * 0.12))); t.hp -= d; u.lit = 1; S.flags.cross = (S.flags.cross || 0) + 1; ev.push({ t: 'snipe', from: { x: u.x, y: u.y }, id: t.id, dmg: d }); if (t.hp <= 0) ev.push({ t: 'leave', id: t.id }); if (Kit.once(S, 'x1')) ev.push(...Kit.talk('*참모본부 수색대: 카르덴군이 있다! 쏴라!\n에코: 적끼리 서로 쏘고 있어. 등불 밑에 있으면 서로 보이니까.\n리드: 그럼 우리가 없는 곳의 등을 켜 두자!')); return ev; }
          const l = S.lamp.filter(l => (u.nat === 'H' ? !l.on : l.on)).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0], goal = l && Core.dist(l, u) < 9 ? l : S.flags.box ? { x: 5, y: 8 } : u.nat === 'H' ? { x: 4, y: 2 } : { x: 9, y: 7 }; ev.push(...Kit.walk(S, u, goal, u.mv)); const q = S.lamp.find(l => Core.dist(l, u) <= 1 && (u.nat === 'H' ? !l.on : l.on)); if (q) { q.on = q.on ? 0 : 1; S.relight(); ev.push({ t: 'sound', id: 'click' }, ...(u.unseen ? [] : [{ t: 'pop', id: u.id, text: q.on ? '불을 켰다' : '불을 껐다', c: '#FFE3A0' }])); } return ev; },
        marks: S => S.lamp.flatMap(l => [{ kind: 'spot', x: l.x, y: l.y, n: l.n, near: 1, soft: 1 }, ...(l.on ? [{ kind: 'light', x: l.x, y: l.y, r: 3 }] : [])]) },
      { // 통신실의 상자를 열고, 벽을 뚫고 돌아온다
        menu: (S, u) => { const L = []; if (u.id === 'mason' && !S.flags.box && Core.dist(u, { x: 2, y: 1 }) <= 2) L.push({ id: 'box', label: '상자를 연다', desc: '녹음테이프가 들어 있는 통신실의 철제 상자', ico: 'candle' }); if (S.flags.box && S.terr[4][3] === 'k' && u.y === 3 && Math.abs(u.x - 3) <= 1) L.push({ id: 'wall', label: '벽을 뚫는다', desc: `3번 치면 승강기 쪽으로 뚫린다. ${S.flags.dig || 0} / 3`, ico: 'hammer' }); return L; },
        act: (S, u, id) => {
          if (id === 'box') { S.flags.box = 1; return [{ t: 'done', x: 2, y: 1 }, { t: 'sound', id: 'click' }, ...Kit.talk(`
메이슨: 이 상자입니다. 포격이 있던 새벽의 테이프를 여기 넣어 두었습니다.
^ k28c | 상자가 비어 있다. 누가 테이프를 가져갔다
메이슨: 없습니다! 봄에는 분명히 있었습니다!
에코: 자물쇠는 멀쩡해. 참모본부 열쇠로 열고 가져간 거야.
*참모본부 수색대: 통신실에 누가 있다! 계단을 막아라!
메이슨: 남쪽 벽을 부수십시오. 얇은 벽입니다. 그 뒤가 바로 승강기입니다.
# 목표가 바뀌었다 | 통신실의 남쪽 벽을 뚫고 승강기로 돌아간다`)]; }
          if (id === 'wall') { S.flags.dig = (S.flags.dig || 0) + 1; if (S.flags.dig < 3) return [{ t: 'sound', id: 'hammer' }, { t: 'shake', ms: 200 }, { t: 'note', text: `벽을 쳤다. ${S.flags.dig} / 3` }]; const cells = [[2, 4], [3, 4], [4, 4], [2, 5], [3, 5], [4, 5]].map(([x, y]) => ({ x, y })); for (const c of cells) S.terr[c.y][c.x] = 'r'; return [{ t: 'shake', ms: 600 }, { t: 'terr', cells, sound: 'boom' }, ...Kit.talk('메이슨: 벽이 뚫렸습니다! 이쪽으로 가면 바로 승강기입니다!\n엠버: 메이슨 씨부터 보내자! 다들 뒤를 막아 줘!')]; } return null; },
        marks: S => [...(!S.flags.box ? [{ kind: 'spot', x: 2, y: 1, n: '철제 상자', near: 2 }] : S.terr[4][3] === 'k' ? [2, 3, 4].map(x => ({ kind: 'near', x, y: 3 })) : []), ...(S.turn >= 2 && !S.flags.box && Core.alive(Kit.get(S, 'chase') || { hp: 0 }) ? [{ kind: 'path', path: [[5, 8], [10, 8], [10, 2], [3, 2]] }] : [])],
        check: S => { const m = Kit.get(S, 'mason'); return m && m.hp <= 0 ? { lose: '메이슨이 쓰러졌다' } : null; } },
      Kit.R.exit([[3, 9], [3, 10], [4, 9], [4, 10], [3, 8]], { must: ['reed', 'mason'], when: S => S.flags.box, k: '승강기에 탄 사람', label: '승강기에 탄다', desc: '이 기체는 전장을 떠난다' }),
      Kit.R.waves({ 4: { foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]], opt: 1 }, 6: { foes: [['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['wolverine', 'nighter', [21, 9], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]], hard: [['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]], opt: 1 }, 8: { foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대', hpK: HP28 }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병', hpK: HP28 }]], opt: 1 } }),
    ],
    on: { 2: `체이스: 조립장을 지나서 계단 밑에서 왼쪽으로 꺾으면 통신실이야.\n에코: 표지판도 없는데 어떻게 알아?\n체이스: …그냥 그럴 것 같아서. 빨리 가자.`, 5: `*참모본부 수색대: 참모본부 명령이다! 종이든 테이프든 보이는 건 모두 태워라!\n리드(down): 우리 군이 증거를 없애러 온 거야.\n에코: 그만큼 들키면 안 되는 일이 있었다는 뜻이야.` },
    intro: `
메이슨: 통신실은 북서쪽 구석에 있습니다. 상자는 제가 직접 열어야 합니다.
리드: 북쪽에는 참모본부 수색대, 동쪽에는 카르덴군이 있어. 둘은 서로도 적이야.
메이슨: 등을 켜면 둘레 3칸이 보입니다. 대신 그 안에 있으면 적에게도 보입니다.
에코: 어두운 데로 가면 적이 2칸 안에 와야 들켜. 우리도 2칸 앞까지만 보이고.
엠버: 메이슨 씨가 쓰러지면 끝이야. 내가 옆에 붙어 있을게.`,
    goal: S => S.flags.box ? ['메이슨과 리드를 승강기까지 데려간다', '통신실의 남쪽 벽을 3번 치면 승강기 쪽으로 뚫린다. 메이슨이 쓰러지면 진다'] : ['메이슨을 통신실의 상자까지 데려간다', '등이 비추는 곳에 있으면 적에게 보인다. 두 나라 병사는 서로 보이면 서로 쏜다. 메이슨이 쓰러지면 진다'],
    result: S => ({ parts: Math.min(5, S.flags.cross || 0), note: `두 나라 병사가 서로 쏜 횟수 ${S.flags.cross || 0}` }),
    outro: `
엠버: 다 탔지? 문 닫을게!
메이슨: 단추는… 제가 누르게 해 주십시오. 포격 때는 누르지 못했습니다.
^ elevator | 메이슨이 승강기를 올리는 단추를 눌렀다. 8년 전 포격 때는 누르지 못한 단추다`,
  },
});
