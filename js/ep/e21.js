// 21화 「쟁기」: 적이 없는 밭에서 지뢰를 파낸다. 멈춘 칸에 둘레의 지뢰 수가 보이고, 오토는 묻은 곳 옆에 서면 지뢰 자리를 떠올린다
Kit.add(21, {
  title: '쟁기', en: 'Plough', when: '조약 92년 6월', where: '올드라이트 남쪽 밭', thumb: 'plough_egret',
  mood: { before: 'field', after: 'field', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 전쟁이 멈췄다. 리드와 에코는 군대를 그만두고 올드라이트 마을로 돌아왔다.
+ 지금 | 마을은 집을 다시 짓고 농사를 짓는다. 그런데 남쪽 밭에 전쟁 때 묻은 지뢰가 남아 있다.
+ 할 일 | 지뢰를 묻었던 카르덴 병사 오토와 함께 밭의 지뢰를 모두 파낸다.
~ duck_pond 0 0 1.05 4 0 1.12
@곳 올드라이트 마을 | 6월 아침
[탤리 l, 리드 r]
탤리: 리드 씨, 연못에 오리가 또 왔어요! 여기 원래 포탄이 떨어졌던 구덩이잖아요.
리드: 그러네. 4년 전에 대포 때문에 마을이 다 부서졌는데, 이제 집도 거의 다 지었어.
탤리: 에이머스 할아버지도 보셨으면 좋았을 텐데요. 지난겨울에 돌아가셨으니까….
리드: 이제 등대는 탤리가 지키잖아. 할아버지도 기뻐하실 거야.
탤리: 네! 매일 불도 켜고 일지도 써요! 아, 거스 아저씨가 찾으세요. 남쪽 밭이에요!
---
~ plough_egret 0 0 1.04 5 0 1.12
@곳 올드라이트 남쪽 밭 | 아침
[거스 l, 리드 r]
거스: 이 남쪽 밭을 더는 비워 둘 수 없네. 여기 농사를 못 지으면 겨울에 먹을 게 모자라.
리드: 하지만 4월에 이그렛으로 밭을 갈다가 지뢰가 터졌어요. 더 있을 거예요.
거스: 이그렛이라서 괜찮았지, 사람이 밟았으면 죽었네.
리드: 누가 어디에 묻었는지만 알면 파낼 수 있을 텐데요.
---
^ k21a wide 50 45 1
[오토 l, 리비 r]
오토: 카르덴군에 있던 오토입니다. 4년 전에 제가 이 밭에 지뢰 300개를 묻었습니다.
리비: 뭐? 네가 묻었다고? 그런데 여기를 왜 왔어?
오토: 제 손으로 다 파내려고 왔습니다. 전쟁이 끝나면 꼭 오려고 했습니다.
리비: …그 말이 진짜면 도와줄게. 방값은 하루에 2닢이고, 아침밥도 줘.
오토: 저에게 화를 안 내십니까?
리비: 화나지. 그러니까 하나도 남기지 말고 다 파내.
---
[오토 l, 리드 r]
리드: 지뢰를 묻은 곳을 적은 지도가 있어요?
오토: 비에 젖어서 못 쓰게 됐습니다. 하지만 묻은 자리에 서면 기억이 납니다.
오토: 감나무, 우물, 허수아비, 부서진 수레, 그루터기. 이 다섯 군데 둘레에 묻었습니다.
[에코 l, 리드 r]
에코: 나는 수신기로 땅속의 쇠를 찾을게. 가까이 가면 소리가 나.
리드: 언제까지 끝내야 해?
에코: 장마가 오기 전에. 큰비가 오면 지뢰가 흙에 쓸려 가서 못 찾아.
리드: 그럼 지금 바로 시작하자. 하나라도 남으면 누군가 다쳐.
---
[콜트 l, 리드 r]
콜트: 대장, 저도 도울래요! 이제 16살이에요!
리드: 밭에는 들어오면 안 돼. 지뢰를 밟으면 크게 다쳐. 울타리 밖에서 망을 봐 줘.
콜트: 알겠어요! 이상한 게 보이면 바로 알려 줄게요!`,
  after: `
~ plough_egret 5 0 1.12 0 0 1.05
@곳 올드라이트 남쪽 밭 | 저녁
^ k21b a 50 50 1.05
[오토 l, 스카이 r]
스카이: 울타리에 표시하면서 셌어요. 파낸 지뢰는 299개예요. 하나가 모자라요.
오토: 저는 분명히 300개를 묻었습니다. 하나가 더 있습니다.
스카이: 이제 땅속에서 소리가 안 들려요. 4년 동안 비에 쓸려 갔을지도 몰라요.
오토: 그 하나를 누가 밟으면 다칩니다. 찾을 때까지 떠나지 않겠습니다.
[오토 l, 리비 r]
리비: 그럼 방값은 한 달에 한 번씩 내. 저녁밥도 줄게.
오토: 오래 걸릴지도 모릅니다. 저는 카르덴 사람인데 괜찮습니까?
리비: 괜찮아. 지뢰를 치우러 온 사람을 누가 쫓아내겠어.
---
~ flags_field 0 0 1.05 4 0 1.12
@곳 올드라이트 남쪽 밭 | 며칠 뒤
[거스 l, 리드 r]
거스: 확인이 끝난 자리마다 깃발을 꽂았네. 깃발이 있는 데는 씨를 뿌려도 되네.
리드: 다행이에요. 이제 겨울 식량은 걱정 안 해도 되겠어요.
---
~ duck_pond 4 0 1.12 0 0 1.04
@곳 올드라이트 연못 | 저녁
[에코 l, 리드 r]
에코: 오늘 벨라네 집에 다녀왔어. 솔트필드에서 죽은 동기들 집 가운데 세 번째야.
리드: 유품은 뭘 드렸어?
에코: 벨라가 쓰던 왼손잡이용 조종간. 아버지도 왼손잡이셨어. 손에 쥐고 계속 우셨어.
리드(down): (레인네 집에도 가야 해. 레인은 나랑 당번을 바꿔서 죽었는데… 뭐라고 하지?)
에코: 아직 41집이 남았어. 다음 집은 멀어서 트럭이 있어야 해.
리드: 7월에는 밭일이 적어. 내가 트럭을 몰게. 같이 가자.
에코: 고마워. 혼자 가는 건 힘들었어.
---
~ plough_egret 0 0 1.1 3 0 1.04 dusk
@곳 올드라이트 남쪽 밭 | 해 질 무렵
[콜트 l, 리드 r]
콜트: 대장, 저한테 기체 모는 법을 가르쳐 주세요!
리드: 왜? 이제 전쟁은 끝났어.
콜트: 대장이 멀리 간 사이에 누가 쳐들어오면 어떡해요? 제가 마을을 지키고 싶어요.
리드(down): (콜트는 이제 16살이야. 기체를 탈 줄 알면 언젠가 전쟁에 나갈지도 몰라.)
? 콜트에게 기체 모는 법을 가르칠까
> teach=yes | 가르친다 | 콜트가 스스로 마을을 지킬 수 있게 된다
> teach=no | 가르치지 않는다 | 콜트가 싸움에 나가지 않게 한다
#if teach=yes
리드: 좋아, 가르쳐 줄게. 대신 약속해. 사람을 지킬 때만 타는 거야.
콜트: 네, 약속해요! 다들 준비된 거 맞죠?
리드: 또 내 말투 따라 하네. 먼저 의자부터 당겨 앉아. 발이 페달에 닿아야 해.
#else
리드(down): 안 돼. 나는 네가 싸우다가 다치는 걸 보고 싶지 않아.
콜트: 놀고 싶어서 그러는 게 아니에요. 저도 마을을 지키고 싶다고요.
리드: 네 마음은 알아. 그래도 안 돼. 마을은 내가 지킬게.
콜트: (…그럼 밤에 혼자 배울 거야. 창고에 파일드라이버가 있으니까.)
#end
---
[거스 l, 리드 r]
거스: 밭은 내가 볼 테니 에코하고 다녀오게. 가족들이 오래 기다렸을 거야.
리드: 고마워요. 장마가 끝나면 바로 떠날게요.`,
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
      S.rain = { story: 21, normal: 17, hard: 16 }[S.diff]; S.flags.found = 0; S.flags.total = S.mine.length; S.num = {}; S.sink = (u, x, y) => (S.mine.some(m => m.seen && !m.done && m.x === x && m.y === y) ? 99 : 0);
      S.count = (x, y) => S.mine.filter(m => !m.done && Math.max(Math.abs(m.x - x), Math.abs(m.y - y)) === 1).length;
      S.trap = [[12, 9], [17, 1], [7, 9]].slice(0, S.diff === 'story' ? 2 : 3).map(([x, y], i) => { const u = k.foe(S, ['badger', 'auto', [x, y], { id: 'trap' + i, name: '낡은 자동 덫', ai: 'hold', quiet: 1, hpK: 0.8 }]); return u; });
    },
    rules: [
      { // 밟으면 터진다. 멈춘 칸에는 둘레의 수가 남는다
        moved: (S, u, p) => { if (!p || !p.length) return []; const ev = []; for (const c of p) { const m = S.mine.find(q => !q.done && !q.seen && q.x === c.x && q.y === c.y); if (!m) continue; if (u.id === 'otto') { m.seen = 1; const i = p.indexOf(c), b = i > 0 ? p[i - 1] : null; if (b) { const from = { x: u.x, y: u.y }; u.x = b.x; u.y = b.y; ev.push({ t: 'shift', id: u.id, from }); } ev.push({ t: 'sound', id: 'click' }, ...(Kit.once(S, 'ot') ? Kit.talk('오토: 멈췄습니다! 바로 앞 칸에 지뢰가 있습니다. 옆에 와서 파내 주십시오.') : [])); break; }
          m.done = 1; S.flags.found++; S.flags.blown = (S.flags.blown || 0) + 1; const from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; const d = Math.min(u.hp - 1, Core.soak(u, Math.round(u.mhp * (S.diff === 'story' ? 0.18 : 0.28)), { env: 1 })); u.hp -= d; S.terr[c.y][c.x] = 'o'; ev.push({ t: 'shift', id: u.id, from }, { t: 'barrage', cells: [{ x: c.x, y: c.y }], hits: [{ id: u.id, dmg: d }], quick: 1 }, ...(Kit.once(S, 'bl') ? Kit.talk('리드(shout): 지뢰가 터졌다! 다들 움직이지 마!\n거스: 숨은 지뢰가 있었네! 오토를 앞에 세우게. 오토는 밟기 전에 멈출 수 있네.\n오토: 죄송합니다. 제가 앞에 서겠습니다.') : [])); break; }
          S.num[u.x + ',' + u.y] = 1; if (u.id === 'echo') { const n = S.mine.filter(m => !m.done && !m.seen && Core.dist(m, u) <= 2); for (const m of n) m.seen = 1; if (n.length) ev.push({ t: 'sound', id: 'radio' }, { t: 'pop', id: u.id, text: `지뢰 ${n.length}개 발견`, c: '#CFE3FF' }); } return ev; },
        menu: (S, u) => { const near = S.mine.filter(m => m.seen && !m.done && Math.max(Math.abs(m.x - u.x), Math.abs(m.y - u.y)) <= 1), L = []; const o = Kit.get(S, 'otto'), down = !Core.alive(o); if (u.id === 'otto' || down) { const q = S.old.find(q => !q.done && Core.dist(q, u) <= 1); if (q) L.push({ id: 'recall', label: down ? '오토에게 묻은 곳을 물어본다' : '묻은 곳을 떠올린다', desc: `${q.n} 둘레에 묻은 지뢰가 모두 보인다`, ico: 'candle' }); }
          if (near.length) L.push({ id: 'dig', label: u.id === 'reed' ? '쟁기로 파낸다' : u.id === 'gus' ? '집게로 파낸다' : '지뢰를 파낸다', desc: u.id === 'reed' ? `둘레에 보이는 지뢰 ${near.length}개를 한꺼번에 파낸다` : u.id === 'gus' ? `둘레에 보이는 지뢰 ${Math.min(2, near.length)}개를 파낸다` : '둘레에 보이는 지뢰 1개를 파낸다', ico: 'wrench' }); if (u.id === 'willow' && !S.flags.wash) L.push({ id: 'wash', label: '물로 흙을 씻는다', desc: '세 칸 안에 숨은 지뢰가 모두 보인다. 한 번만 쓸 수 있다', ico: 'drop' }); return L; },
        act: (S, u, id) => { if (id === 'recall') { const q = S.old.find(q => !q.done && Core.dist(q, u) <= 1); q.done = 1; const i = S.old.indexOf(q); for (const m of S.mine) if (m.g === i) m.seen = 1; S.flags.mem = (S.flags.mem || 0) + 1; return [{ t: 'done', x: q.x, y: q.y }, ...Kit.talk([`오토: 기억났습니다! 감나무 밑에서 점심을 먹고 그 둘레에 묻었습니다. 저기입니다.`, `오토: 우물 앞에서 목이 말랐는데 들킬까 봐 못 마셨습니다. 서둘러 묻었습니다. 저기입니다.`, `오토: 밤에 이 허수아비를 사람인 줄 알고 놀랐습니다. 그 둘레에 묻었습니다. 저기입니다.\n리드: 지금은 제 옷을 입고 있어요. 제가 봐도 가끔 놀라요.`, `오토: 이 수레 옆에서 친구와 둘이 묻었습니다. 그 친구는 전쟁에서 죽었습니다.\n에코: …그랬군요. 다 끝나면 그 친구 이야기도 들려주세요.`, `오토: 이 그루터기가 마지막 자리였습니다. 해가 져서 아무 데나 묻었습니다. 저기입니다.`][i])]; }
          if (id === 'wash') { S.flags.wash = 1; const n = S.mine.filter(m => !m.done && Core.dist(m, u) <= 3); for (const m of n) m.seen = 1; const cells = []; for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (Math.abs(x) + Math.abs(y) <= 3 && Kit.inside(S, u.x + x, u.y + y) && ',_'.includes(S.terr[u.y + y][u.x + x])) { S.terr[u.y + y][u.x + x] = 'm'; cells.push({ x: u.x + x, y: u.y + y }); } return [{ t: 'terr', cells, sound: 'water' }, ...Kit.talk('윌로우: 흙을 씻어 냈어요. 숨어 있던 지뢰가 보여요. 옆에 가서 파내세요.')]; }
          if (id === 'dig') { const near = S.mine.filter(m => m.seen && !m.done && Math.max(Math.abs(m.x - u.x), Math.abs(m.y - u.y)) <= 1).slice(0, u.id === 'reed' ? 9 : u.id === 'gus' ? 2 : 1); for (const m of near) { m.done = 1; S.flags.found++; S.flags.safe = (S.flags.safe || 0) + 1; } S.num[u.x + ',' + u.y] = 1; return [{ t: 'sound', id: 'hammer' }, ...near.map(m => ({ t: 'done', x: m.x, y: m.y })), { t: 'note', text: `지뢰 ${near.length * 13}개를 파냈다` }]; } return null; },
        fought: (S, res) => (res.steps.some(s => s.kill && s.d === 'otto') && Kit.once(S, 'od') ? [...Kit.talk('*오토: 기체가 멈췄습니다. 저는 괜찮습니다. 묻은 곳 옆에 서 주시면 제가 말로 알려 드리겠습니다.'), { t: 'note', text: '오토가 쓰러져도 다른 기체가 표시된 곳 옆에서 묻은 곳을 물어볼 수 있다' }] : []),
        turn: S => { S.num = S.num || {}; return S.turn === 1 ? [] : []; },
        marks: S => [...S.old.filter(q => !q.done).map(q => ({ kind: 'spot', x: q.x, y: q.y, n: q.n, near: 1 })), ...S.mine.filter(m => m.seen && !m.done).flatMap(m => [{ kind: 'mine', x: m.x, y: m.y }, { kind: 'near', x: m.x, y: m.y }]), ...Object.keys(S.num).map(q => q.split(',').map(Number)).map(([x, y]) => ({ kind: 'num', x, y, n: S.count(x, y), c: ['#4C7660', '#35557A', '#9A3A28', '#9A3A28'][Math.min(3, S.count(x, y))] }))],
        hud: S => [{ k: '찾은 지뢰', v: `${S.flags.found * 13}/300` }], check: S => S.flags.found >= S.flags.total ? { win: 1 } : S.turn > S.rain ? { lose: '장마가 시작되어 지뢰를 다 파내지 못했다' } : null },
      { // 녹슨 덫: 가까이 가면 혼자 깨어난다
        enemy: (S, u) => { const n = S.units.some(v => v.side === 'p' && Core.alive(v) && Core.dist(u, v) <= 4); if (!n && u.id.startsWith('trap')) return []; return null; },
        hud: S => [{ k: '장마까지', v: Math.max(0, S.rain + 1 - S.turn) }] },
    ],
    on: { 2: `에코: 우리가 멈춘 칸에 숫자가 나와. 둘레 여덟 칸에 남은 지뢰의 수야.\n거스: 0이면 둘레가 안전하고, 숫자가 크면 조심해야 하는군.`, 5: `*콜트: 대장! 밭에 혼자서 움직이는 기계가 있어요! 사람은 안 탔어요!\n오토: 저희가 두고 간 자동 덫입니다. 네 칸 안에 들어가면 깨어나서 공격합니다.`, 11: `*탤리: 비구름이 와요! 곧 장마가 시작될 거예요! 서둘러야 해요, 진짜로요!` },
    intro: `
오토: 제가 앞에 서겠습니다. 저는 지뢰를 밟기 전에 멈출 수 있습니다.
리드: 다른 사람은 조심해. 숨은 지뢰를 밟으면 기체가 크게 부서져.
에코: 내가 멈춘 자리에서 두 칸 안에 있는 지뢰는 바로 찾아낼게.
윌로우: 내가 물로 흙을 씻으면 숨은 지뢰가 보여요. 한 번만 할 수 있어요.
거스: 찾은 지뢰는 옆에 서서 파내면 되네. 리드의 쟁기가 제일 많이 파낼 수 있어.`,
    goal: ['장마가 오기 전에 지뢰를 모두 파낸다', '멈춘 칸의 숫자는 둘레 여덟 칸에 남은 지뢰의 수다. 오토는 감나무나 우물 옆에 서면 묻은 곳을 떠올린다. 표시 하나를 파내면 지뢰 13개를 찾은 것이다'],
    result: S => ({ parts: Math.max(0, 6 - (S.flags.blown || 0)), note: `지뢰 299개를 찾았다. 밟아서 터진 횟수 ${S.flags.blown || 0}번` }),
    outro: `
스카이: 다 셌어요! 파낸 지뢰는 모두 299개예요!
거스: 잘했네! 이제 이 밭에 농사를 지을 수 있겠어.
오토: 아닙니다. 저는 300개를 묻었습니다. 아직 하나가 남았습니다.
리드: 어디에 묻었는지 기억나요?
오토: …모르겠습니다. 그 하나만 기억이 안 납니다.`,
  },
});
