// 25화 「바다에 못을 박은 사람」: 적이 없다. 턴마다 다음에 잠길 칸이 보이고, 말뚝을 박은 칸만 남는다
Kit.add(25, {
  title: '바다에 못을 박은 사람', en: 'The Man Who Nailed the Sea', when: '조약 94년 11월', where: '그랜드 버라지 남쪽 구간', thumb: 'dam_storm',
  mood: { before: 'field', after: 'elegy', prep: 'night' },
  before: `
= 조약 94년 11월 20일 : 그랜드 버라지, 이상 없음. // 여든두 해째 같은 문장
~ dam_top 0 0 1.05 4 0 1.12
<<notebook 말뚝 노래. 거스가 박자에 맞추어 부르는 것
1절 | 하나 박고 물러가라, 둘 박고 돌아보지 마라
~ 아버지들이 둑을 쌓으며 지음
2절 | 셋 박으니 보리 난다, 넷 박으니 밥이 된다
~ 첫 보리를 벤 해에 지음
3절 | 다섯 박고 한잔하자, 여섯부터는 못 센다
~ 술 마시고 지음
4절 | 아직 없음
>>

[콜트 l, 거스 r]
콜트: 4절은 잊으셨다면서요.
거스: 잊은 것도 있고, 안 지은 것도 있고.
콜트: 어느 쪽이에요?
거스: 귀 가렵네. 말뚝이나 줘.
---
거스는 가을마다 둑에 왔다. 관리청에서 부르지 않아도 왔다. 안쪽 비탈을 걸어 다니며 말뚝을 하나씩 두드려 보았다. 소리로 안다고 했다. 단단하면 "딱", 물이 들면 "떡"이었다.

^ k25c wide 50 45 1.02
[거스 l, 리드 r]
리드: 지금 건 떡인데요.
거스: 떡이지.
리드: 아까도 떡이었어요.
거스: 이 구간은 다 떡이야. 자네, 오늘 저녁에 바쁜가?
---
~ dam_storm 0 0 1.05 -4 0 1.14 rain
[페이지 l, 거스 r]
수석 점검관 페이지는 점검표를 들고 비를 맞고 있었다. 모든 칸에 "이상 없음"이 미리 인쇄되어 있었다. 지워야 할 때는 27쪽의 양식이 필요했다.

페이지: 규정 27쪽입니다. "이상 있음"은 청장의 승인을 받아 적는다. 승인에 엿새 걸립니다.
거스: 물은 엿새를 안 기다릴 텐데.
페이지: …압니다. 저도 귀가 있습니다.

밤 아홉 시에 바람이 서쪽으로 돌았다. 백 년에 한 번 온다는 바람이었다. 둑을 쌓은 지는 여든두 해였다.
---
[거스 l, 에코 r]
에코: 아래 마을에 이천 명이 살아요. 지금 빼도 새벽까지는 다 못 빼요.
거스: 그럼 새벽까지만 막으면 되겠네.
리드: 몇 명이서요?
거스: 세 봐. 하나, 둘, 셋… 여섯부터는 못 센다.`,
  after: `
~ dam_storm 0 0 1.12 0 0 1.05 rain
파일드라이버는 틈에 등을 대고 섰다. 거스는 기계를 멈추지 않았다. 멈추면 다리의 힘이 빠졌다. 누군가 안에서 밤새 밟고 있어야 했다. 콜트가 자기가 밟겠다고 했다. 거스는 사다리를 걷어 올렸다.

[콜트:shout l]
콜트(shout): 할아버지! 사다리 내려요!
거스의 대답은 무전으로 왔다. 노래였다. 1절이었다.
---
~ dam_wall_night 0 0 1.05 0 -4 1.12 rain
2절은 새벽 한 시에 들렸다. 3절은 세 시에 들렸다. 사람들은 말뚝을 박다가 그 소리가 들리면 허리를 폈다. 들리는 동안에는 둑도 서 있는 것이었다.

네 시 사십 분에 무전에서 헛기침 소리가 났다. 그다음 것은 처음 듣는 노래였다. 바람이 세서 끝까지 들은 사람은 없었다.
---
~ dam_dawn 0 0 1.08 4 0 1.02
^ k25b wide 50 50 1
아침에 물이 물러났다. 하늘이 씻은 그릇 같았다. 파일드라이버는 그 자리에 서 있었다. 등에 바다가 닿아 있었다. 노래는 끝나 있었다.

콜트가 사다리 없이 기어 올라갔다. 한참 있다가 혼자 내려왔다. 손에 망치를 들고 있었다. 자루가 아직 따뜻하다고 했다. 햇볕을 받아서 그렇다고, 아무도 말하지 않았다.
---
~ lamp_room_bare 0 0 1.04 0 0 1.12 night
[플린트:down l, 에코 r]
사흘 뒤에 에코가 기록 장치를 돌렸다. 바람 소리를 깎고, 물소리를 깎았다. 플린트는 서서 들었다. 자루를 메고 밤을 새운 어깨가 아직 펴지지 않았다.

<<radio 11월 21일 04시 40분. 파일드라이버
일곱은 내 아들 이름
**플린트**, 부싯돌이라 불렀지
부딪치면 불이 날까 봐
부딪칠 일을 안 했네
-
여덟은 네가 박아라
아비가 등을 댔으니
~ 이 뒤로 발판 밟는 소리 두 시간
>>

플린트(down): …한 번 더.

에코는 되감았다. 네 번을 들었다. 다섯 번째에 플린트가 연필을 달라고 했다. 받아 적는데 맞춤법이 하나 틀렸다. 고치지 않았다.
---
~ oldlight_bare 0 0 1.05 -3 0 1.1
[페이지:down l, 리드 r]
페이지는 점검표에 줄을 그었다. 인쇄된 글자 위에 자를 대고 반듯하게 그었다. 그 옆에 적었다. "이상 있음." 여든두 해 만에 처음 적히는 말이었다.

페이지(down): 승인은 못 받았습니다. 그래도 적었습니다.
리드: 어떻게 됐어요?
페이지(down): 보고서가 기밀이 되었습니다. 27쪽 다음에 28쪽이 있습니다. "이상 있음"이 적힌 점검표는 존재하지 않는 것으로 한다.
리드: …복사본은요?
페이지(down): 규정에 없습니다. 그래서 두 부 만들었습니다.
---
[플린트 l, 콜트 r]
플린트는 거스의 집에 남았다. 아이는 스물한 명이었다. 큰 애들은 일을 찾아 떠났고 작은 애들 여섯이 따라 들어왔다. 침대가 둘뿐이라 헛간에 짚을 깔았다. 헛간 문이 안 맞았다.

플린트: 이 문, 누가 달았냐.
콜트: 우리 할아… 아저씨네 아버지요. 원래 안 맞았어요. 들어서 닫아야 돼요.
플린트: 우리 아버지가 그랬겠지. 급하면 그래.

[]
리비가 장부를 폈다. "거스 브릭스, 보리 스무 가마. 열 해 갚음." 여섯 해가 지나 있었다. 리비는 네 해를 줄로 그었다. 그 밑에 이름을 하나 새로 적었다. "플린트 브릭스. 문 고치는 값, 아직."`,
  battle: {
    look: 'storm', ground: 'g25', base: ',', music: 'storm', item: 'songbook', soft: 1,
    map: [
      'WWWWWWWWWWWWWWWWWW',
      'ffffffffffffffffff',
      'ffff,ffff,,ffff,ff',
      '^^^,,^^^,,,,^^,,^^',
      ',,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,',
      ',g,gggggggggggggg,',
      'gg,,,,,,,,,,,,,,gg'],
    party: { must: ['reed', 'echo', 'gus', 'paige'], n: 4 },
    foes: [],
    props: [{ img: 'house_grey', x: 4, y: 10 }, { img: 'house_red', x: 8, y: 10 }, { img: 'granary', x: 12, y: 10 }, { img: 'lantern', x: 6, y: 9 }, { img: 'lantern', x: 11, y: 9 }, { img: 'crates2', x: 1, y: 8 }, { img: 'sacks', x: 16, y: 8 }],
    preload: ['folk', 'posts'],
    setup(S, k) {
      const P = { reed: [5, 6], echo: [9, 7], gus: [9, 5], paige: [14, 5] }; for (const u of S.units) { if (P[u.id]) [u.x, u.y] = P[u.id]; u.fx = { ...u.fx, sure: 1 }; } const w = k.spawn(S, 'willow', 'willow', 'wellspring', 'p', 3, 5, { lv: k.D.expect(25) }); w.guest = 1; w.fx = { ...w.fx, sure: 1 };
      S.leak = [[4, 2], [9, 2], [10, 2], [15, 2]]; S.next = []; S.dry = [4, 8, 12].map(x => [x, 10]); S.flags.st = 0; S.gap = null;
      S.pick = () => { const wet = (x, y) => Kit.inside(S, x, y) && S.terr[y][x] === 'W' && y > 1, held = (x, y) => S.terr[y][x] === 'p' || S.units.some(u => u.id === 'paige' && Core.alive(u) && u.y === y && Math.abs(u.x - x) <= 1), C = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) { if ('WfR'.includes(S.terr[y][x]) || held(x, y)) continue; const src = S.leak.some(c => c[0] === x && c[1] === y && !S.sealed), up = wet(x, y - 1), side = wet(x - 1, y) || wet(x + 1, y), dn = wet(x, y + 1); if (src || up || side || dn) C.push({ x, y, v: (src ? 9 : up ? 6 : side ? 3 : 1) + S.r() * 4 }); }
        const n = Math.round((4 + S.turn * 1.1 + (S.turn > 5 ? 4 : 0)) * ({ story: 0.75, normal: 1, hard: 1.2 }[S.diff])); return C.sort((a, b) => b.v - a.v).slice(0, n); };
      S.stake = (x, y) => { if (!Kit.inside(S, x, y) || !',^gm'.includes(S.terr[y][x])) return null; S.terr[y][x] = 'p'; S.flags.st++; return { x, y }; };
    },
    rules: [
      { // 물은 한 턴 먼저 보인다
        turn: (S, k) => { const ev = []; if (S.turn > 1) { const cells = S.next.filter(c => S.terr[c.y][c.x] !== 'p' && !S.units.some(u => u.id === 'paige' && Core.alive(u) && u.y === c.y && Math.abs(u.x - c.x) <= 1)); for (const c of cells) S.terr[c.y][c.x] = 'W'; if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); for (const u of S.units) if (Core.alive(u) && !u.still && S.terr[u.y][u.x] === 'W') { const from = { x: u.x, y: u.y }, c = Kit.free(S, u.x, u.y + 1, 12), d = Math.min(u.hp - 1, Math.round(u.mhp * 0.22)); u.x = c.x; u.y = c.y; u.hp -= d; ev.push({ t: 'shift', id: u.id, from, dmg: d }); }
            if (!S.sealed) { const F = []; for (let x = 0; x < S.w; x++) if (S.terr[2][x] === 'f') F.push(x); F.sort(() => S.r() - 0.5); const cr = F.slice(0, S.turn % 2 || S.diff === 'hard' ? 2 : 1).map(x => { S.terr[2][x] = 'm'; S.leak.push([x, 2]); return { x, y: 2 }; }); if (cr.length) ev.push({ t: 'terr', cells: cr, sound: 'boom' }, ...(Kit.once(S, 'cr') ? Kit.talk('페이지: 새로 금이 갔습니다. 점검표에 칸이 없습니다.') : [])); }
            if (S.turn >= 5 && !S.sealed) { const P = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === 'p' && !S.units.some(u => Core.alive(u) && u.x === x && u.y === y) && (y === 2 || [[0, -1], [1, 0], [-1, 0]].some(([a, b]) => Kit.inside(S, x + a, y + b) && S.terr[y + b][x + a] === 'W'))) P.push({ x, y }); const br = P.sort(() => S.r() - 0.5).slice(0, S.diff === 'hard' ? 4 : S.diff === 'story' ? 2 : 3); for (const c of br) S.terr[c.y][c.x] = 'm'; if (br.length) ev.push({ t: 'shake', ms: 500 }, { t: 'terr', cells: br, sound: 'thunder' }, ...(Kit.once(S, 'brk') ? Kit.talk('거스: 큰 놈이 왔어! 말뚝 위에 서 있어. 사람이 서 있으면 안 뽑혀!') : [])); } }
          if (S.turn === 6) { for (const [i, x] of [[0, 2], [1, 8], [2, 13]]) { const u = k.spawn(S, 'kid' + i, 'none', 'folk', 'p', x, 9, { hpK: 1.6 }); u.name = ['큰 애들', '가운데 애들', '작은 애들'][i]; u.guest = 1; u.mv = 5; u.foot = 0; u.fx = { ...u.fx, sure: 1 }; S.fresh.push(u); } const f = k.spawn(S, 'flint', 'flint', 'stray', 'p', 5, 9, { ...k.D.gear(S.save, 'flint', 25), lv: k.D.expect(25) }); f.fx = { ...f.fx, sure: 1 }; S.fresh.push(f); ev.push({ t: 'look', id: 'flint' }, { t: 'join', id: 'flint' }, ...Kit.talk(`
~ step
플린트: 줄 맞춰! 자루는 어깨에! 넘어지면 일어나서 다시 메!
로완: 하나도 안 넘어졌어요!
거스: …
플린트: 말뚝 어디 있소.
거스: …왼쪽 더미. 굵은 거부터 써라.
플린트: 압니다. 배웠으니까.`)); }
          if (S.turn === 9 && !S.gap) { const xs = [8, 9, 10]; for (const x of xs) S.terr[2][x] = 'W'; S.terr[3][9] = 'W'; const c = Kit.free(S, 9, 4, 8); S.gap = { x: 9, y: 4 }; S.terr[4][9] = 'm'; for (const u of S.units) if (Core.alive(u) && !u.still && u.id !== 'gus' && u.x === 9 && u.y === 4) { const from = { x: 9, y: 4 }, d = Kit.free(S, 9, 6, 6); u.x = d.x; u.y = d.y; ev.push({ t: 'shift', id: u.id, from }); } ev.push({ t: 'shake', ms: 900 }, { t: 'terr', cells: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 9, y: 3 }], sound: 'boom' }, { t: 'banner', text: '틈이 벌어졌다', sub: '말뚝으로는 안 된다' }, ...Kit.talk(`페이지: 폭 3미터. 지금 4미터입니다. 말뚝으로는 안 됩니다. 규정에도… 규정에는 없습니다.\n거스: 3미터면 내 등판이네.\n리드: 거스 아저씨.\n거스: 비켜들 서. 이건 내가 할 일이야.`)); }
          S.next = S.pick(); return ev; },
        menu: (S, u) => { const L = []; if (u.id === 'gus' && S.gap && !S.sealed && Core.dist(u, S.gap) <= 1) L.push({ id: 'back', label: '틈에 등을 댄다', desc: '파일드라이버로 둑을 막는다', ico: 'line' }); if (u.id === 'echo') { L.push({ id: 'stake', label: '말뚝을 박는다', desc: '선 칸 하나', ico: 'wrench' }); return L; } if (u.id === 'willow') L.push({ id: 'pump', label: '물을 퍼낸다', desc: '두 칸 안의 잠긴 칸 셋을 말린다', ico: 'drop' }); if (u.id === 'paige') return [...L, { id: 'stake', label: '볼트를 박는다', desc: '선 칸 하나. 문짝 앞의 세 칸은 서 있는 동안 잠기지 않는다', ico: 'wrench' }]; L.push({ id: 'stake', label: u.id === 'gus' ? '말뚝을 세 개 박는다' : u.id === 'reed' ? '흙을 밀어 둑을 쌓는다' : u.id === 'flint' ? '말뚝을 둘 박는다' : '자루를 쌓는다', desc: u.id === 'gus' || u.id === 'reed' ? '선 칸과 양옆' : u.id === 'flint' ? '선 칸과 앞 칸' : '선 칸 하나', ico: 'wrench' }); return L; },
        act: (S, u, id) => { if (id === 'back') { S.sealed = 1; S.next = []; const from = { x: u.x, y: u.y }; u.x = S.gap.x; u.y = S.gap.y; for (const [x, y] of [[8, 2], [9, 2], [10, 2], [9, 3]]) S.terr[y][x] = 'p'; S.terr[4][9] = 'p'; return [{ t: 'shift', id: 'gus', from }, { t: 'terr', cells: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 9, y: 3 }], sound: 'hammer' }, { t: 'shake', ms: 700 }, { t: 'music', id: 'elegy' }, ...Kit.talk('^ k25a | 등이 바다에 닿았다\n거스: 됐다. 딱 맞네.\n콜트(shout): 할아버지! 저 올라갈게요! 사다리요!\n거스: 콜트. 말뚝은 아홉 번 치고 한 번 듣는 거다. 잊지 마라.')]; }
          if (id === 'pump') { const cells = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === 'W' && Core.dist({ x, y }, u) <= 2) cells.push({ x, y }); cells.sort((a, b) => b.y - a.y).splice(3); for (const c of cells) S.terr[c.y][c.x] = 'm'; return cells.length ? [{ t: 'terr', cells, sound: 'water' }] : [{ t: 'note', text: '두 칸 안에 잠긴 칸이 없다' }]; }
          if (id !== 'stake') return null; const X = u.id === 'gus' || u.id === 'reed' ? [[0, 0], [-1, 0], [1, 0]] : u.id === 'flint' ? [[0, 0], [0, -1]] : [[0, 0]], cells = X.map(([a, b]) => S.stake(u.x + a, u.y + b)).filter(Boolean); return cells.length ? [{ t: 'terr', cells, sound: 'hammer' }, ...(u.id === 'gus' && Kit.once(S, 'song' + Math.min(3, 1 + Math.floor(S.turn / 3))) ? Kit.talk(['거스: 하나 박고 물러가라. 둘 박고 돌아보지 마라.', '거스: 셋 박으니 보리 난다. 넷 박으니 밥이 된다.', '거스: 다섯 박고 한잔하자. 여섯부터는… 못 센다.'][Math.min(2, Math.floor(S.turn / 3))]) : [])] : [{ t: 'note', text: '박을 자리가 없다' }]; },
        marks: S => [...(S.next || []).filter(c => S.terr[c.y][c.x] !== 'p').map(c => ({ kind: 'warn', x: c.x, y: c.y })), ...(S.gap && !S.sealed ? [{ kind: 'spot', x: S.gap.x, y: S.gap.y, n: '틈', near: 1 }] : [])],
        hud: S => [{ k: '박은 말뚝', v: S.flags.st }, { k: '날이 밝기까지', v: S.sealed ? 1 : Math.max(0, 11 - S.turn) }], check: S => { const low = S.dry.filter(([x, y]) => S.terr[y][x] === 'W' || S.terr[y - 1][x] === 'W').length; if (low >= 2) return { lose: '물이 마을에 닿았다' }; if (S.sealed) return S.turn > S.sealedT ? { win: 1 } : (S.sealedT = S.sealedT || S.turn, null); return S.turn > 12 ? { lose: '틈을 막지 못했다' } : null; } },
      Kit.R.keep('gus', '파일드라이버가 멈추었다'),
    ],
    on: { 2: `에코: 파란 칸이 다음에 잠길 데야. 먼저 박으면 안 잠겨.\n페이지: 저는 서 있겠습니다. 문은 서 있는 게 일입니다.`, 4: `*탤리: 등대에서도 보여요. 둑 위로 파도가 넘어요. 탑보다 높아요!\n거스: 높은 건 무섭지 않아. 낮은 데로 스미는 게 무섭지.` },
    intro: `
거스: 말뚝은 아홉 번 치고, 한 번은 귀를 대는 거야. 물이 어디로 가고 싶은지 들어 보고 박아.
리드: 물이 말을 해요?
거스: 하지. 급한 놈이라 다 말해.
콜트: 저도 말뚝 나를게요! 세 개씩요!
거스: 두 개씩 날라. 새벽까지 길다.`,
    goal: S => S.gap && !S.sealed ? ['거스가 틈에 등을 댄다', '파일드라이버로 틈 옆까지 간다'] : ['새벽까지 물을 막는다', '파란 칸이 다음 턴에 잠긴다. 말뚝을 박은 칸은 잠기지 않는다. 마을 집 둘에 물이 닿으면 진다'],
    result: S => ({ parts: 5, note: `말뚝 ${S.flags.st}개. 아래 마을 이천 명은 새벽까지 잤다` }),
    outro: `
*거스: 다들 허리 펴고 일해. 오래 살아야지.
플린트: …거기서 나오쇼.
*거스: 밥은 먹고 다니냐.
플린트: 먹고 다닙니다. 나오라고.
*거스: 그래. 됐다. 그럼 됐어.`,
  },
});
