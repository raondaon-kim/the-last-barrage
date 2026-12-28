// 21화 「쟁기」: 적이 없는 밭. 멈춘 칸마다 둘레의 지뢰 수가 보이고, 오토가 기억해 낸 자리만큼 지도가 밝아진다
Kit.add(21, {
  title: '쟁기', en: 'Plough', when: '조약 92년 6월', where: '올드라이트 남쪽 밭', thumb: 'plough_egret',
  mood: { before: 'field', after: 'field', prep: 'field' },
  before: `
= 조약 92년 6월 3일 : 전방에 이상 없음. // 밭에 지뢰 삼백 개
~ duck_pond 0 0 1.05 4 0 1.12
구덩이 열한 개 가운데 하나에 물이 고였다. 첫해에는 개구리가 왔고 이듬해에는 오리가 왔다. 깊이는 여섯 미터 사십이었다. 오리들은 그 연못이 원래 있던 것인 줄 알았다.

에이머스는 지난겨울에 떠났다. 잠든 채였다. 일지의 마지막 줄은 "지나간 배 없음"이었다. 이튿날 줄도 "지나간 배 없음"이었다. 글씨가 조금 둥글었다. 탤리의 글씨였다.
---
~ plough_egret 0 0 1.04 5 0 1.12
<<ledger 농사 일지. 리드 위트록
3월 2일 | 이그렛 어깨에서 포를 떼고 쟁기를 달았다. 볼트 구멍이 맞는다
3월 9일 | 고랑이 휜다. 거스가 뱀이 지나갔느냐고 묻는다
4월 1일 | 허수아비를 세웠다. 새가 앉는다
4월 20일 | 남쪽 밭에서 쟁기가 딱 소리를 냈다. 지뢰였다
~ 남쪽 밭은 그 뒤로 비워 둠
>>

[거스 l, 리드 r]
리드: 쟁기는 직선이 안 돼요. 총은 되던데. …농담이에요.
거스: 자네는 총 쏘듯이 밀어. 밭은 표적이 아니야. 소 엉덩이를 보고 가는 거지.
리드: 소가 없잖아요.
거스: 그러니까 휘지.
---
^ k21a wide 50 45 1
오월 끝에 남자 하나가 길을 걸어왔다. 카르덴 군복에서 표식을 뗀 옷이었다. 떼어 낸 자리만 색이 짙었다. 어깨에 삽을 메고 있었다.

[오토 l, 리비 r]
오토: 오토입니다. 네 해 전에 저 밭에 지뢰를 묻었습니다. 삼백 개요. 파러 왔습니다.
리비: 방은 하루 두 닢. 아침 포함.
오토: …화는 안 내십니까.
리비: 화는 따로 받아. 방값부터 내고.
---
[오토 l, 리드 r]
리드: 지도는요?
오토: 없습니다. 비가 와서 다 번졌습니다. 그래도 그 자리에 서 보면 생각이 납니다. 날씨하고, 옆에 누가 있었는지하고.
리드: 그걸로 돼요?
오토: 삼백 개를 묻는 동안 그 생각만 했습니다. 다시 와서 파야겠다고요.

[콜트 l, 리드 r]
콜트는 열여섯이었다. 파일드라이버의 발판에 앉아 있었다. 올려 달라고 하지는 않았다. 앉아만 있었다.

콜트: 대장, 저도 발판까지는 되죠?
리드: 발판까지만.
콜트: 어제는 사다리까지였는데. 늘었네요.`,
  after: `
~ plough_egret 5 0 1.12 0 0 1.05
^ k21b a 50 50 1.05
해 질 때까지 찾은 것은 이백아흔아홉 개였다. 스카이가 울타리에 금을 그어 가며 세었다. 다섯 개씩 묶어서 예순 묶음에 하나가 모자랐다.

[오토:down l, 스카이 r]
스카이: 하나가 안 들려요. 저기는 다 조용해요.
오토: 제가 묻었습니다. 삼백 개 맞습니다. 하나 더 있습니다.
스카이: 비에 쓸려 갔을지도 몰라요. 반반이에요.
오토: 반이면 있는 겁니다.
---
[오토 l, 리비 r]
오토는 마지막 하나를 찾을 때까지 있겠다고 했다. 이튿날도, 그다음 달에도 있었다. 아침마다 삽을 들고 나갔다가 저녁에 들어왔다.

리비: 하숙비 말인데, 달로 내면 두 끼를 얹어 주지.
오토: 오래 걸릴지도 모릅니다.
리비: 그럴 것 같아서 하는 말이야.
---
~ flags_field 0 0 1.05 4 0 1.12
[]
그해 가을에 마을 사람들은 문을 나서기 전에 오토에게 먼저 물었다. 오늘은 어디로 다니면 되느냐고. 오토는 하나하나 대답해 주었다.
---
~ duck_pond 4 0 1.12 0 0 1.04
[에코 l, 리드 r]
에코는 회색 서류 가방을 들고 있었다. 솔트필드 유족 방문관. 새로 생긴 자리이고, 하겠다는 사람이 하나뿐이었다. 마흔네 집에 물건을 돌려주는 일이었다.

에코(down): 오늘 셋째 집 다녀왔어. 벨라네. 왼손잡이용 조종간을 드렸더니 아버지도 왼손잡이시더라.
리드: 뭐라셔?
에코: 잡아 보시더니 잘 깎았다고.
리드: …다음 집은 어디야?
에코: 멀어. 트럭 있어야 돼.
리드: 칠월에는 밭일이 없어.

블랭킷의 문짝에는 녹이 슬어 있었다. 리드는 그날 저녁에 문짝을 닦았다. 담요 마흔일곱 장이 실려 있던 짐칸도 쓸었다.
---
~ plough_egret 0 0 1.1 3 0 1.04 dusk
[콜트 l, 리드 r]
콜트가 일을 마치고도 돌아가지 않았다. 이그렛의 발치에서 돌을 골라내고 있었다. 이미 골라낸 자리였다.

콜트: 대장. 저 워커 모는 거 가르쳐 주시면 안 돼요?
리드: 쟁기질은 이걸로 충분해.
콜트: 쟁기 때문은 아니고요.
리드(down): 그럼 왜.
콜트: 대장이 없을 때 뭐가 오면, 저는 발판까지잖아요.

? 콜트에게 워커 모는 법을 가르칠까
> teach=yes | 가르친다 | "의자부터 당겨 봐. 발이 닿아야 돼."
> teach=no | 가르치지 않는다 | "전쟁은 끝났어. 삽을 배워."
#if teach=yes
리드: 의자부터 당겨 봐. 발이 닿아야 돼.
콜트: 다들 준비된 거 맞죠? …이거 대장이 하는 말이에요.
리드(down): 내가?
콜트: 타실 때마다요.

콜트는 첫날 돌담을 두 번 무너뜨리고 세 번 쌓았다. 쌓는 데 더 오래 걸렸다. 리드는 그쪽을 먼저 가르쳤다.
#else
리드(down): 전쟁은 끝났어. 삽을 배워.
콜트: 삽은 네 해 동안 배웠는데요.
리드: 그럼 다섯 해째 배우면 되겠네.

콜트는 웃었다. 그러고는 돌담 너머로 이그렛의 발자국을 한참 보았다. 그날부터 콜트는 밤에 파일드라이버의 기름을 갈았다. 갈 때가 아닌데도 갈았다.
#end
---
[]
마지막 줄에는 날짜가 두 번 적혀 있었다. 농사 일지의 6월 30일이었다.

"고랑이 똑바르다. 거스가 뱀이 죽었느냐고 묻는다."`,
  battle: {
    look: 'barley', ground: 'g21', base: ',', music: 'field', item: 'duck', soft: 1,
    map: [
      'tt,,,,g,,,,,,,,,,tt',
      't,1,,,g,,,,4,,,,,,t',
      ',,,,,,g,,,,,,,,,,,,',
      ',,,,,,g,,,,,,,,3,,,',
      'gggg__g_,,,,,,,,,,,',
      '1,,,,,,,,,,,,,,,,,,',
      'gggg___,,,2,,,,,,,,',
      ',,,,,,,,,,,,,,,,5,,',
      ',,,,,,,,,,,,,,,,,,,',
      't,6,,,,,,,,,,,,,,,t',
      'tt,,,,,,,,,,,,,,,tt'],
    marks: '123456', start: '1',
    party: { must: ['reed', 'echo', 'gus'], n: 3 },
    foes: [],
    props: [{ img: 'tree', x: 11, y: 1 }, { img: 'well', x: 10, y: 6 }, { img: 'scarecrow', x: 15, y: 3 }, { img: 'cartbroken', x: 16, y: 7 }, { img: 'stump', x: 2, y: 9 }, { img: 'fence', x: 1, y: 8 }],
    preload: ['wreck'],
    setup(S, k) {
      const P = { reed: [2, 5], echo: [1, 4], gus: [1, 6] }; for (const u of S.units) if (P[u.id]) [u.x, u.y] = P[u.id];
      const o = k.spawn(S, 'otto', 'none', 'miner', 'p', 3, 5, { hpK: 2.1 }); o.name = '오토'; o.guest = 1; o.mv = 4; o.foot = 0; const w = k.spawn(S, 'willow', 'willow', 'wellspring', 'p', 0, 5, { lv: k.D.expect(21) }); w.guest = 1;
      S.old = [[11, 1, '감나무', 4], [10, 6, '우물', 5], [15, 3, '허수아비', 5], [16, 7, '부서진 수레', 5], [2, 9, '그루터기', 4]].map(([x, y, n, c]) => ({ x, y, n, c, done: 0 }));
      S.mine = []; S.terr[1][11] = S.terr[6][10] = S.terr[3][15] = S.terr[7][16] = S.terr[9][2] = ','; const bad = (x, y) => !Kit.inside(S, x, y) || S.mine.some(m => m.x === x && m.y === y) || S.old.some(q => q.x === x && q.y === y) || (x < 6 && y > 2 && y < 8) || 'tg'.includes(S.terr[y][x]);
      S.old.forEach((q, i) => { for (let n = 0, g = 0; n < q.c && g < 200; g++) { const x = q.x - 3 + Math.floor(S.r() * 7), y = q.y - 2 + Math.floor(S.r() * 5); if (Math.abs(x - q.x) + Math.abs(y - q.y) > 4 || bad(x, y)) continue; S.mine.push({ x, y, g: i, seen: 0 }); n++; } });
      S.rain = { story: 21, normal: 21, hard: 19 }[S.diff]; S.flags.found = 0; S.flags.total = S.mine.length; S.num = {}; S.sink = (u, x, y) => (S.mine.some(m => m.seen && !m.done && m.x === x && m.y === y) ? 99 : 0);
      S.count = (x, y) => S.mine.filter(m => !m.done && Math.max(Math.abs(m.x - x), Math.abs(m.y - y)) === 1).length;
      S.trap = [[12, 9], [17, 1], [7, 9]].slice(0, S.diff === 'story' ? 2 : 3).map(([x, y], i) => { const u = k.foe(S, ['badger', 'auto', [x, y], { id: 'trap' + i, name: '녹슨 덫', ai: 'hold', quiet: 1, hpK: 0.8 }]); return u; });
    },
    rules: [
      { // 밟으면 터진다. 멈춘 칸에는 둘레의 수가 남는다
        moved: (S, u, p) => { if (!p || !p.length) return []; const ev = []; for (const c of p) { const m = S.mine.find(q => !q.done && !q.seen && q.x === c.x && q.y === c.y); if (!m) continue; if (u.id === 'otto') { m.seen = 1; const i = p.indexOf(c), b = i > 0 ? p[i - 1] : null; if (b) { const from = { x: u.x, y: u.y }; u.x = b.x; u.y = b.y; ev.push({ t: 'shift', id: u.id, from }); } ev.push({ t: 'sound', id: 'click' }, ...(Kit.once(S, 'ot') ? Kit.talk('오토: 잠깐만요. 여기 하나 있습니다. 발밑에서 소리가 났습니다.') : [])); break; }
          m.done = 1; S.flags.found++; S.flags.blown = (S.flags.blown || 0) + 1; const from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; const d = Math.min(u.hp - 1, Math.round(u.mhp * (S.diff === 'story' ? 0.18 : 0.28))); u.hp -= d; S.terr[c.y][c.x] = 'o'; ev.push({ t: 'shift', id: u.id, from }, { t: 'barrage', cells: [{ x: c.x, y: c.y }], hits: [{ id: u.id, dmg: d }], quick: 1 }, ...(Kit.once(S, 'bl') ? Kit.talk('리드(shout): 다들 그 자리에 서! 발 움직이지 말고!\n거스: 허허. 물은 급하면 옆으로 샌다니까.\n오토(down): 제 겁니다. 죄송합니다. 제가 묻은 겁니다.') : [])); break; }
          S.num[u.x + ',' + u.y] = 1; if (u.id === 'echo') { const n = S.mine.filter(m => !m.done && !m.seen && Core.dist(m, u) <= 2); for (const m of n) m.seen = 1; if (n.length) ev.push({ t: 'sound', id: 'radio' }, { t: 'pop', id: u.id, text: `쇳소리 ${n.length}`, c: '#CFE3FF' }); } return ev; },
        menu: (S, u) => { const near = S.mine.filter(m => m.seen && !m.done && Math.max(Math.abs(m.x - u.x), Math.abs(m.y - u.y)) <= 1), L = []; if (u.id === 'otto') { const q = S.old.find(q => !q.done && Core.dist(q, u) <= 1); if (q) L.push({ id: 'recall', label: '그 자리에 서 본다', desc: `${q.n}. 여기 묻은 것을 떠올린다`, ico: 'candle' }); }
          if (near.length) L.push({ id: 'dig', label: u.id === 'reed' ? '쟁기로 떠낸다' : u.id === 'gus' ? '집게로 뽑는다' : '하나를 캐낸다', desc: u.id === 'reed' ? `둘레의 지뢰 ${near.length}개를 한꺼번에` : u.id === 'gus' ? `둘레에서 ${Math.min(2, near.length)}개` : '둘레에서 1개', ico: 'wrench' }); if (u.id === 'willow' && !S.flags.wash) L.push({ id: 'wash', label: '물로 흙을 씻는다', desc: '세 칸 안에 숨은 지뢰가 드러난다. 한 번', ico: 'drop' }); return L; },
        act: (S, u, id) => { if (id === 'recall') { const q = S.old.find(q => !q.done && Core.dist(q, u) <= 1); q.done = 1; const i = S.old.indexOf(q); for (const m of S.mine) if (m.g === i) m.seen = 1; S.flags.mem = (S.flags.mem || 0) + 1; return [{ t: 'done', x: q.x, y: q.y }, ...Kit.talk([`오토: 감나무요. 이 나무 밑에서 점심을 먹었습니다. 주먹밥이었습니다. 다 먹고 묻었습니다.`, `오토: 우물이 보였습니다. 목이 말랐는데 못 마셨습니다. 그래서 이쪽은 급하게 묻었습니다. 줄이 삐뚤어요.`, `오토: 저 허수아비가 저를 보고 있었습니다. 옷만 바뀌었네요. 다섯 개입니다.\n리드: 옷은 제 거예요.`, `오토: 여기서 옆에 있던 친구가 노래를 불렀습니다. 한 박자마다 하나씩 묻었습니다. 다섯 박자요.\n에코: 그 친구는요.\n오토: …노래를 잘했습니다.`, `오토: 그루터기입니다. 여기가 마지막이었습니다. 여기서 나머지를 세다가, 해가 졌습니다.`][i])]; }
          if (id === 'wash') { S.flags.wash = 1; const n = S.mine.filter(m => !m.done && Core.dist(m, u) <= 3); for (const m of n) m.seen = 1; const cells = []; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (Math.abs(x) + Math.abs(y) <= 3 && Kit.inside(S, u.x + x, u.y + y) && ',_'.includes(S.terr[u.y + y][u.x + x])) { S.terr[u.y + y][u.x + x] = 'm'; cells.push({ x: u.x + x, y: u.y + y }); } return [{ t: 'terr', cells, sound: 'water' }, ...Kit.talk('윌로우: 물은 덮는 줄만 알았는데, 벗기기도 하네요.')]; }
          if (id === 'dig') { const near = S.mine.filter(m => m.seen && !m.done && Math.max(Math.abs(m.x - u.x), Math.abs(m.y - u.y)) <= 1).slice(0, u.id === 'reed' ? 9 : u.id === 'gus' ? 2 : 1); for (const m of near) { m.done = 1; S.flags.found++; S.flags.safe = (S.flags.safe || 0) + 1; } S.num[u.x + ',' + u.y] = 1; return [{ t: 'sound', id: 'hammer' }, ...near.map(m => ({ t: 'done', x: m.x, y: m.y })), { t: 'note', text: `지뢰 ${near.length * 13}개를 캐냈다` }]; } return null; },
        turn: S => { S.num = S.num || {}; return S.turn === 1 ? [] : []; },
        marks: S => [...S.old.filter(q => !q.done).map(q => ({ kind: 'spot', x: q.x, y: q.y, n: q.n, near: 1 })), ...S.mine.filter(m => m.seen && !m.done).flatMap(m => [{ kind: 'mine', x: m.x, y: m.y }, { kind: 'near', x: m.x, y: m.y }]), ...Object.keys(S.num).map(q => q.split(',').map(Number)).map(([x, y]) => ({ kind: 'num', x, y, n: S.count(x, y), c: ['#4C7660', '#35557A', '#9A3A28', '#9A3A28'][Math.min(3, S.count(x, y))] }))],
        hud: S => [{ k: '찾은 지뢰', v: `${S.flags.found * 13}/300` }], check: S => S.flags.found >= S.flags.total ? { win: 1 } : S.turn > S.rain ? { lose: '장마가 먼저 왔다' } : null },
      { // 녹슨 덫: 가까이 가면 혼자 깨어난다
        enemy: (S, u) => { const n = S.units.some(v => v.side === 'p' && Core.alive(v) && Core.dist(u, v) <= 4); if (!n && u.id.startsWith('trap')) return []; return null; },
        hud: S => [{ k: '장마까지', v: Math.max(0, S.rain + 1 - S.turn) }] },
    ],
    on: { 2: `에코: 서 있는 자리 옆에 지뢰가 몇 개인지는 소리로 알아. 숫자로 적어 둘게.\n거스: 둘레 여덟 칸이야. 하나면 하나, 둘이면 둘. 못자리 세는 거랑 똑같지.`, 5: `*콜트: 형! 남쪽에 저절로 움직이는 거 있어요! 사람은 없어요!\n오토: 덫입니다. 저희가 두고 갔습니다. 태엽이 아직 도나 봅니다.`, 11: `*탤리: 구름이 와요. 오래는 안 걸려요. 비 오면 다 미끄러져요, 진짜로요.` },
    intro: `
오토: 제가 앞에 서겠습니다. 밟기 전에 멈추는 건 잘합니다.
리드: 밟으면요?
오토: 그건 한 번밖에 못 해 봐서 모릅니다.
거스: 자네, 농담도 하는구먼.
오토: …농담이 아니었습니다.`,
    goal: ['남쪽 밭의 지뢰를 모두 찾아낸다', '멈춘 칸의 숫자는 둘레 여덟 칸에 남은 지뢰의 수. 오토는 표시된 자리에 서면 묻은 곳을 떠올린다'],
    result: S => ({ parts: Math.max(0, 6 - (S.flags.blown || 0)), note: `299개를 찾았다. 밟은 것 ${S.flags.blown || 0}번` }),
    outro: `
스카이: 이백아흔아홉이요. 하나 모자라요.
오토: 하나 더 있습니다. 제가 압니다.
리드: 어디쯤이요?
오토: 그걸 모르겠습니다.`,
  },
});
