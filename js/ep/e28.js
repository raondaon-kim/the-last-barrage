// 28화 「지하 4층」: 등이 비추는 칸만 보이고, 비추인 사람만 맞는다. 적은 두 나라라서 서로 비추면 서로 쏜다
Kit.add(28, {
  title: '지하 4층', en: 'Basement Four', when: '조약 95년 8월', where: '솔트필드 폐허', thumb: 'elevator',
  mood: { before: 'night', after: 'title', prep: 'field' },
  before: `
= 조약 95년 8월 3일 : 솔트필드 훈련장 터, 출입 금지. 지반이 약함. // 지하가 없다는 말은 없었음
~ craters 0 0 1.05 5 0 1.12
훈련장에는 지하가 없었다. 도면에도, 안내판에도, 여덟 해 전의 피해 보고서에도 없었다. 승강기의 단추는 다섯 개였다.

<<notebook 승강기 점검표. 시설과
1층 | 이상 없음
지하 1층 | 이상 없음
지하 2층 | 이상 없음
지하 3층 | 이상 없음
지하 4층 | 이상 없음
~ 마지막 점검: 조약 87년 4월 8일
>>
---
[메이슨:down l, 리드 r]
메이슨은 들것에 앉아 있었다. 소금 먼지에 폐가 굳는 병이었다. 의사는 가을까지라고 했다. 지금은 여름이 이틀 남았다고 메이슨이 말했다.

메이슨: 제가 그렸습니다. 이 밑을요. 이그렛도 여기서 만들었고, 빅타이드도 여기서 만들었습니다.
리드: …우리가 자던 막사 밑에요?
메이슨: 네. 바로 밑이었습니다. 막사가 위에 있으면 안 쏠 거라고들 했습니다.

@ press 흙을 치우고 단추를 누른다
---
^ k28a a 50 55 1.05
[에코:down r]
승강기 문 앞의 잔해에서 에코가 손목시계를 주웠다. 유리가 없었다. 바늘은 06시 05분에 멈춰 있었다.

에코: 로스 거야.
리드: 06시에 다 끝났는데.
에코: 로스 시계는 5분 빨라.

에코는 공책에 적었다. 로스. 승강기 앞. 06시. 로스는 어디든 5분 먼저 가 있는 사람이었다. 승강기 문의 바깥쪽에 긁힌 자국이 있었다.
---
[엠버 l, 체이스 r]
엠버가 트럭에서 내렸다. 부른 사람은 없었다. 아들이 서 있던 자리를 보러 왔다고 했다. 그 밑에 뭐가 있었는지도 봐야겠다고 했다.

엠버: 넷 다 눌러 봐. 나는 제일 밑까지 갈 거야.
체이스: 밑은 공기가 나빠. 불도 안 들어오고.
에코: 와 봤어?
체이스: …딱 봐도 그렇잖아. 안 그래?

단추를 누른 사람은 체이스였다. 다섯 개 가운데 맨 밑의 것을, 보지 않고 눌렀다.`,
  after: `
~ elevator 0 0 1.05 4 0 1.14
승강기는 사람 다섯과 들것 하나를 싣고 올라갔다. 한 층에 40초가 걸렸다. 메이슨이 정한 속도였다. 무거운 것을 싣고도 흔들리지 않게 그렇게 했다고 한다.

[메이슨:down l, 엠버 r]
엠버: 그날 어디 있었어요.
메이슨: 여기요. 지하 4층에요. 천장은 버텼습니다. 두 배로 그렸거든요. 위에서 나는 소리를 다 들었습니다.
엠버: 무슨 소리를.
메이슨: 뛰는 소리요. 문 두드리는 소리하고요. 승강기를 올리면 문이 열립니다. 문이 열리면 여기가 드러난다고… 단추를 누르지 말라는 전화가 왔습니다.
---
~ elevator 4 0 1.14 4 0 1.2
지하 3층을 지났다.

메이슨: 저는 단추 앞에 있었습니다. 손이 닿는 거리였습니다. 06시까지요.

[리드:down r]
리드는 단추를 보았다. 다섯 개였다. 가운데 것의 칠이 벗겨져 있었다.

메이슨: 이그렛 어깨의 구멍은 포를 달려고 뚫은 게 아닙니다. 첫 도면에는 난간이었습니다. 사람을 태우고 물을 건너는 기계였어요. 여백에 다 적어 두었습니다. 아무도 여백은 안 보더군요.
---
^ k28b wide 45 50 1.03
지하 1층을 지났다. 메이슨은 말하다가 쉬었다. 쉬는 시간이 말하는 시간보다 길어졌다. 문틈으로 바깥 빛이 한 줄 들어왔다.

메이슨: …테이프는, 그 상자에, 분명히 있었습니다. 제가 넣었습니다. 봄에도 있었어요. 저는…

[엠버 r]
빛줄기가 들것을 지나갔다. 문이 열렸을 때 메이슨은 그 말의 끝을 하지 않고 있었다. 엠버가 손을 뻗어 눈을 감겨 주었다. 단추를 채워 주듯이 두 손가락으로 했다.

엠버: 미워할 사람이 또 하나 줄었네.
---
~ craters 5 0 1.12 0 0 1.04
[]
땅 위는 한낮이었다. 소금이 하얘서 눈을 뜰 수 없었다. 엠버는 들것 옆에 앉아 메이슨의 웃옷을 여몄다. 첫 번째 단추가 없었다. 자기 웃옷에서 하나를 떼었다.

[에코 l, 리드 r]
에코: 상자가 비어 있었어. 자물쇠는 멀쩡하고.
리드: 봄에는 있었대.
에코: 열쇠로 연 거야. 우리보다 먼저, 여기를 아는 사람이.

두 사람은 같은 쪽을 보았다. 체이스가 승강기 문을 등지고 서 있었다. 담배를 꺼냈다가, 불을 붙이지 않고 다시 넣었다.
---
[체이스:down l, 리드 r]
체이스: 나 아니야.
리드: 아무 말도 안 했어.
체이스: …그래. 안 했지.
리드: 길을 잘 알더라.
체이스: 들것에 누워서 나왔어. 그날. 천장만 봤어. 천장을 다 외웠어.

그 말은 맞았다. 어디서부터 들것에 누웠는지는 말하지 않았다. 리드는 그것을 묻지 않았다. 자기도 묻지 않은 것이 하나 있다는 사실이 목에 걸려 있었다.
---
~ elevator 0 0 1.12 0 0 1.04
[]
에코가 승강기의 단추를 헝겊으로 닦았다. 맨 위의 것에는 아무 글씨가 없었다. 그 밑으로 1, 2, 3이었다. 맨 밑의 것은 숫자가 아니었다. 손으로 새긴 작은 글씨였다.

"누르지 못했음."`,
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
    foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대' }], ['sandpiper', 'guardman', [12, 1], { nat: 'H', name: '참모본부 수색대' }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병' }], ['wolverine', 'nighter', [21, 9], { nat: 'C', name: '카르덴 야간병' }], ['badger', 'nighter', [19, 10], { nat: 'C', name: '카르덴 야간병' }]],
    hard: [['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대' }], ['wolverine', 'nighter', [20, 10], { nat: 'C', name: '카르덴 야간병' }]],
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
        menu: (S, u) => { const l = S.lamp.find(l => Core.dist(l, u) <= 1); return l ? [{ id: 'lamp', label: l.on ? '등을 끈다' : '등을 켠다', desc: `${l.n}. 둘레 세 칸이 ${l.on ? '어두워진다' : '환해진다'}`, ico: 'candle' }] : []; },
        act: (S, u, id) => { if (id !== 'lamp') return null; const l = S.lamp.find(l => Core.dist(l, u) <= 1); l.on = l.on ? 0 : 1; S.relight(); return [{ t: 'sound', id: 'click' }, { t: 'pop', id: u.id, text: l.on ? '불을 켰다' : '불을 껐다', c: '#FFE3A0' }, { t: 'found2', ids: [] }]; },
        enemy: (S, u) => { u.lit = 0; const ev = [], see = v => S.isLit(v) || Core.dist(u, v) <= 2, R = Math.max(...u.weapons.map(w => w.max)); const T = S.units.filter(v => Core.alive(v) && !v.still && v !== u && see(v) && (v.side !== 'e' || v.nat !== u.nat)).sort((a, b) => Core.dist(u, a) + (a.id === 'mason' ? 40 : 0) - Core.dist(u, b) - (b.id === 'mason' ? 40 : 0)), t = T[0];
          if (t && t.side !== 'e' && Core.dist(u, t) <= R + u.mv) { u.lock = t.id; u.lit = 1; return null; }
          if (t && Core.dist(u, t) <= R) { const d = Math.min(t.hp, Math.round(t.mhp * (0.26 + S.r() * 0.12))); t.hp -= d; u.lit = 1; S.flags.cross = (S.flags.cross || 0) + 1; ev.push({ t: 'snipe', from: { x: u.x, y: u.y }, id: t.id, dmg: d }); if (t.hp <= 0) ev.push({ t: 'leave', id: t.id }); if (Kit.once(S, 'x1')) ev.push(...Kit.talk('*참모본부 수색대: 저쪽에 카르덴이다! 쏴!\n*카르덴 야간병: 불 꺼! 누가 불 켰어!\n에코: 서로 쏴. 우리가 안 보이니까.\n리드: …등을 켜 두면 되겠네. 우리 없는 데만.')); return ev; }
          const l = S.lamp.filter(l => (u.nat === 'H' ? !l.on : l.on)).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0], goal = l && Core.dist(l, u) < 9 ? l : S.flags.box ? { x: 5, y: 8 } : u.nat === 'H' ? { x: 4, y: 2 } : { x: 9, y: 7 }; ev.push(...Kit.walk(S, u, goal, u.mv)); const q = S.lamp.find(l => Core.dist(l, u) <= 1 && (u.nat === 'H' ? !l.on : l.on)); if (q) { q.on = q.on ? 0 : 1; S.relight(); ev.push({ t: 'sound', id: 'click' }, ...(u.unseen ? [] : [{ t: 'pop', id: u.id, text: q.on ? '불 켜!' : '불 꺼.', c: '#FFE3A0' }])); } return ev; },
        marks: S => S.lamp.flatMap(l => [{ kind: 'spot', x: l.x, y: l.y, n: l.n, near: 1, soft: 1 }, ...(l.on ? [{ kind: 'light', x: l.x, y: l.y, r: 3 }] : [])]) },
      { // 통신실의 상자를 열고, 벽을 뚫고 돌아온다
        menu: (S, u) => { const L = []; if (u.id === 'mason' && !S.flags.box && Core.dist(u, { x: 2, y: 1 }) <= 2) L.push({ id: 'box', label: '상자를 연다', desc: '통신실의 철제 상자', ico: 'candle' }); if (S.flags.box && S.terr[4][3] === 'k' && u.y === 3 && Math.abs(u.x - 3) <= 1) L.push({ id: 'wall', label: '벽을 뚫는다', desc: `메이슨이 얇게 그린 벽. ${S.flags.dig || 0} / 3`, ico: 'hammer' }); return L; },
        act: (S, u, id) => {
          if (id === 'box') { S.flags.box = 1; return [{ t: 'done', x: 2, y: 1 }, { t: 'sound', id: 'click' }, ...Kit.talk(`
메이슨: 이 상자입니다. 제가 넣었습니다. 통신실에서 건진 거예요. 그날 새벽 것이요.
^ k28c | 상자는 비어 있었다. 먼지에 네모난 자국만 있었다
메이슨: …있었습니다. 봄에도요.
체이스(down): 누가 가져갔네.
에코: 누가.
*참모본부 수색대: 4층에 누가 있다! 계단 막아!
메이슨: 저 벽으로 나가시죠. 바로 뒤가 승강기입니다. 얇게 그렸습니다. 사람이 나갈 수 있게요. 도면에는 두꺼운 걸로 적었지만.
# 목표가 바뀌었다 | 통신실의 남쪽 벽을 뚫고 승강기로 돌아간다`)]; }
          if (id === 'wall') { S.flags.dig = (S.flags.dig || 0) + 1; if (S.flags.dig < 3) return [{ t: 'sound', id: 'hammer' }, { t: 'shake', ms: 200 }, { t: 'note', text: `벽 ${S.flags.dig} / 3` }]; const cells = [[2, 4], [3, 4], [4, 4], [2, 5], [3, 5], [4, 5]].map(([x, y]) => ({ x, y })); for (const c of cells) S.terr[c.y][c.x] = 'r'; return [{ t: 'shake', ms: 600 }, { t: 'terr', cells, sound: 'boom' }, ...Kit.talk('메이슨: 보세요. 얇지요.\n엠버: 진작 얇게 그리지. 다른 데도.')]; } return null; },
        marks: S => [...(!S.flags.box ? [{ kind: 'spot', x: 2, y: 1, n: '철제 상자', near: 2 }] : S.terr[4][3] === 'k' ? [2, 3, 4].map(x => ({ kind: 'near', x, y: 3 })) : []), ...(S.turn >= 2 && !S.flags.box && Core.alive(Kit.get(S, 'chase') || { hp: 0 }) ? [{ kind: 'path', path: [[5, 8], [10, 8], [10, 2], [3, 2]] }] : [])],
        check: S => { const m = Kit.get(S, 'mason'); return m && m.hp <= 0 ? { lose: '메이슨을 잃었다' } : null; } },
      Kit.R.exit([[3, 9], [3, 10], [4, 9], [4, 10], [3, 8]], { must: ['reed', 'mason'], when: S => S.flags.box, k: '승강기에 탄 사람', label: '승강기에 탄다', desc: '이 기체는 전장을 떠난다' }),
      Kit.R.waves({ 4: { foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대' }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병' }]], opt: 1 }, 6: { foes: [['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대' }], ['wolverine', 'nighter', [21, 9], { nat: 'C', name: '카르덴 야간병' }]], hard: [['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병' }]], opt: 1 }, 8: { foes: [['sandpiper', 'guardman', [11, 0], { nat: 'H', name: '참모본부 수색대' }], ['sandpiper', 'guardman', [12, 0], { nat: 'H', name: '참모본부 수색대' }], ['wolverine', 'nighter', [21, 8], { nat: 'C', name: '카르덴 야간병' }]], opt: 1 } }),
    ],
    on: { 2: `체이스: 조립장 지나서 왼쪽. 계단 밑으로 꺾으면 통신실이야.\n에코: 표지판 없는데.\n체이스: …그림자 모양이 그렇잖아.\n엠버: 그림자는 불이 있어야 생기는 거야, 젊은이.`, 5: `*참모본부 수색대: 위에서 그랬다. 종이든 테이프든 보이는 건 다 태워.\n리드(down): 우리 편이네.\n에코: 반은.` },
    intro: `
메이슨: 등은 여섯 개입니다. 켜면 둘레 세 칸이 보입니다. 그 안에 있으면 저쪽에서도 보입니다.
리드: 그럼 끄고 가면요?
메이슨: 두 칸까지 가까이 오지 않으면 모릅니다. 서로요. 총을 쏘면 불꽃이 보이고요.
엠버: 숨바꼭질이네. 우리 애가 좋아하던 거야.
에코: 들것은 마지막에 쏠 거야. 양쪽 다. 그 정도는 남아 있으니까.`,
    goal: S => S.flags.box ? ['메이슨과 리드가 승강기로 돌아간다', '통신실의 남쪽 벽을 세 번 두드리면 뚫린다'] : ['메이슨을 통신실의 상자까지 데려간다', '등이 비추는 칸만 보인다. 비추인 사람만 맞는다. 쏜 사람은 불꽃 때문에 드러난다. 두 나라 병사는 서로 보이면 서로 쏜다'],
    result: S => ({ parts: Math.min(5, S.flags.cross || 0), note: `두 나라 병사가 서로 쏜 횟수 ${S.flags.cross || 0}` }),
    outro: `
엠버: 다 탔어? 손 치워. 문 닫힌다.
메이슨: 단추는… 제가 누르게 해 주세요.
^ elevator | 메이슨은 맨 위의 단추를 눌렀다. 여덟 해 만이었다`,
  },
});
