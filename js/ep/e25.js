// 25화 「둑을 막은 사람」: 적이 없다. 턴마다 다음에 잠길 칸이 보이고, 말뚝을 박은 칸만 남는다
Kit.add(25, {
  title: '둑을 막은 사람', en: 'The Man Who Held the Barrage', when: '조약 94년 11월', where: '그랜드 버라지 남쪽 구간', thumb: 'dam_storm',
  mood: { before: 'field', after: 'elegy', prep: 'night' },
  before: `
@상황
+ 지난 이야기 | 전쟁이 멈춘 지 3년째다. 리드는 올드라이트 마을에서 농사를 짓는다.
+ 지금 | 이웃 거스가 바다를 막은 둑, 그랜드 버라지에서 물이 새는 곳을 찾았다.
+ 할 일 | 오늘 밤 큰 폭풍이 온다. 새벽까지 둑을 막아 아래 마을을 지킨다.
~ dam_top 0 0 1.05 4 0 1.12
@곳 바다를 막은 둑, 그랜드 버라지 | 11월 20일 낮
[콜트 l, 거스 r]
콜트: 할아버지, 왜 망치로 말뚝을 치고 소리를 들으세요?
거스: 둑 속을 볼 수는 없으니까. 소리가 맑으면 속이 단단한 걸세.
콜트: 방금 건 소리가 둔했어요.
거스: 둑 속에 물이 들어갔다는 뜻이네. 이 구간은 전부 그 소리가 나.
^ k25c wide 50 45 1.02
[거스 l, 리드 r]
리드: 거스 아저씨, 여기가 무너지면 어떻게 돼요?
거스: 바닷물이 아래 마을을 덮치네. 거기 2,000명이 살아.
리드: 다 쌓은 뒤로 82년이나 버틴 둑이잖아요. 왜 지금 물이 새죠?
거스: 오래됐으니까. 고쳐야 할 때 아무도 고치지 않았네.
---
[페이지 l, 거스 c, 리드 r]
거스: 페이지 점검관, 관리청은 왜 안 고치나? 물이 새는 걸 알 텐데.
페이지: 점검표에 "이상 없음"이 미리 인쇄되어 있습니다.
페이지: "이상 있음"이라고 적으려면 청장의 승인이 필요합니다. 6일 걸립니다.
리드: 폭풍은 오늘 밤에 오는데요?
페이지: 규정 27쪽에 그렇게 적혀 있습니다. 그래서 오늘은 규정을 어기고 왔습니다.
---
[]
~ dam_storm 0 0 1.05 -4 0 1.14 rain
@곳 그랜드 버라지, 남쪽 구간 | 밤 9시
[거스 l, 에코 r]
에코: 바람이 세졌어요. 100년에 한 번 오는 폭풍이래요.
에코: 아래 마을 2,000명은 지금 떠나도 새벽까지 다 못 피해요.
거스: 그럼 새벽까지 우리가 둑을 막으면 되네.
[리드 l, 윌로우 r]
윌로우: 드라이웰에서 소식을 듣고 왔어요. 내 기체로 고인 물을 퍼낼게요.
리드: 고마워요, 윌로우 씨. 저는 흙을 밀어서 둑을 쌓을게요.
---
[콜트 l, 거스 r]
콜트: 말뚝은 제가 나를게요. 저 이제 19살이에요!
거스: 고맙네. 내가 말뚝 노래를 부를 테니 박자에 맞춰서 건네주게.
콜트: 근데 그 노래는 왜 3절까지밖에 없어요?
거스: 4절에는 플린트 이야기를 넣고 싶은데, 말이 안 나와서 못 지었네.
콜트: 플린트 아저씨가 할아버지 아들이죠? 왜 말이 안 나와요?
거스: 플린트가 군에서 도망쳤을 때, 내가 군에 신고했네. 11년 전이야.
거스: 그 뒤로 아들은 집에 안 왔어. 나는 미안하다는 말을 아직 못 했네.
콜트: 그럼 4절에 미안하다고 쓰면 되잖아요!
거스: …그렇군. 오늘 밤에 말뚝을 박으면서 생각해 보겠네.
---
[리드 l, 거스 r]
리드: 물이 차기 전에 말뚝부터 박아야겠네요. 박은 자리는 안 잠기죠?
거스: 안 잠기네. 물이 마을 집에 닿으면 우리가 진 걸세. 새벽까지 막게.
리드: 알겠습니다. 아래 마을에는 한 방울도 안 보낼 거예요.`,
  after: `
~ dam_storm 0 0 1.12 0 0 1.05 rain
@곳 그랜드 버라지, 남쪽 구간 | 새벽 2시
[에코 l, 리드 r]
에코: 물이 멈췄어. 아래 마을은 무사해. 한 사람도 안 다쳤어.
리드: 다행이다. 거스 아저씨, 이제 기체에서 나오세요!
[콜트 l, 거스 r]
거스: 못 나가네. 안에서 발판을 계속 밟아야 기체가 버텨.
거스: 내가 발을 떼면 틈이 다시 열려. 물이 빠지는 아침까지 있어야 하네.
콜트(shout): 그럼 제가 교대할게요! 할아버지는 밤을 못 새우시잖아요!
거스: 위험해서 안 돼. 사다리는 내가 걷었네. 콜트, 자네는 거기 있게.
---
[]
~ dam_wall_night 0 0 1.05 0 -4 1.12 rain
@곳 그랜드 버라지, 남쪽 구간 | 새벽 4시 40분
거스는 무전을 켜 놓고 밤새 말뚝 노래를 불렀다.
[에코 l, 플린트 r]
에코: 노래가 들리니까 아직 괜찮으신 거야.
플린트: 잠깐. 방금 건 처음 듣는 노래야. 3절 다음이 있었나?
에코: 바람 소리가 커서 잘 안 들려. 기록 장치에 녹음해 둘게.
---
[]
~ dam_dawn 0 0 1.08 4 0 1.02
@곳 그랜드 버라지, 남쪽 구간 | 아침
^ k25b wide 50 50 1
물이 빠졌다. 거스의 기체는 틈에 등을 댄 채 서 있었다.
[콜트:down l, 플린트:down r]
콜트(down): 올라가 봤는데… 할아버지가 안 깨어나세요.
콜트(down): 발판을 밟은 채로 돌아가셨어요. 아침까지 한 번도 발을 안 떼셨어요.
플린트(down): …어젯밤에 나한테 밥은 먹고 다니냐고 묻더라.
플린트(down): 나는 나오라고 화만 냈어. 걱정해 줘서 고맙다고 할걸.
---
[]
~ lamp_room_bare 0 0 1.04 0 0 1.12 night
@곳 올드라이트 등대 | 3일 뒤 밤
[플린트:down l, 에코 r]
에코: 새벽에 녹음한 노래를 다시 들어 봤어. 거스 아저씨가 지은 4절이야.
에코: 네 이야기야, 플린트. 들어 봐.
<<radio 말뚝 노래 4절. 거스가 11월 21일 04시 40분에 부름
일곱은 내 아들 이름
**플린트야, 미안하다**
군에 신고한 일을 후회한다
-
여덟은 네가 박아라
아비가 등으로 막고 있으마
>>
[플린트:down l, 에코 r]
플린트(down): …한 번만 더 들려줘.
플린트(down): 나도 미안하다고 하고 싶었어. 근데 이제 말할 수가 없네.
에코: 아저씨는 네가 아이들을 데리고 둑에 온 걸 보셨어. 기뻐하셨을 거야.
플린트(down): 나, 아버지 집에 남을래. 아이들도 거기서 키울 거야.
---
[]
~ oldlight_bare 0 0 1.05 -3 0 1.1
@곳 올드라이트 마을 | 일주일 뒤
[페이지:down l, 리드 r]
페이지(down): 점검표에 "이상 있음"이라고 적었습니다. 82년 만에 처음입니다.
리드: 그럼 이제 관리청이 둑을 고치나요?
페이지(down): 아닙니다. 관리청이 제 보고서를 기밀로 묶었습니다.
리드: 둑이 위험한 걸 국민한테 숨긴다고요? 거스 아저씨가 돌아가셨는데도요?
페이지(down): 네. 그래서 복사본을 2부 만들었습니다. 규정에는 없는 일입니다.
---
[콜트 l, 리드 r]
콜트: 대장, 조이 누나한테 편지가 왔어요. 카르덴의 드라이웰에 있대요.
리드: 뭐라고 썼어?
콜트: 우물이 거의 다 말랐대요. 물차를 노리는 사람이 많아서 지켜 달래요.
리드: 거스 아저씨라면 바로 도와줬을 거야. 이그렛을 고치는 대로 에코랑 갈게.`,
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
      S.pick = () => { const wet = (x, y) => Kit.inside(S, x, y) && S.terr[y][x] === 'W' && y > 1, held = (x, y) => S.terr[y][x] === 'p' || S.units.some(u => u.id === 'paige' && Core.alive(u) && u.y === y && Math.abs(u.x - x) <= 1), C = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) { if ('WfR'.includes(S.terr[y][x]) || held(x, y) || (S.gap && !S.sealed && Core.dist({ x, y }, S.gap) <= (S.diff === 'story' ? 2 : 1))) continue; const src = S.leak.some(c => c[0] === x && c[1] === y && !S.sealed), up = wet(x, y - 1), side = wet(x - 1, y) || wet(x + 1, y), dn = wet(x, y + 1); if (src || up || side || dn) C.push({ x, y, v: (src ? 9 : up ? 6 : side ? 3 : 1) + S.r() * 4 }); }
        const n = Math.round((4 + S.turn * 1.1 + (S.turn > 5 ? 4 : 0)) * ({ story: 0.75, normal: 1.25, hard: 1.5 }[S.diff])); return C.sort((a, b) => b.v - a.v).slice(0, n); };
      S.stake = (x, y) => { if (!Kit.inside(S, x, y) || !',^gm'.includes(S.terr[y][x])) return null; S.terr[y][x] = 'p'; S.flags.st++; return { x, y }; };
    },
    rules: [
      { // 물은 한 턴 먼저 보인다
        turn: (S, k) => { const ev = []; if (S.turn > 1) { const cells = S.next.filter(c => S.terr[c.y][c.x] !== 'p' && !S.units.some(u => u.id === 'paige' && Core.alive(u) && u.y === c.y && Math.abs(u.x - c.x) <= 1)); for (const c of cells) S.terr[c.y][c.x] = 'W'; if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); for (const u of S.units) if (Core.alive(u) && !u.still && S.terr[u.y][u.x] === 'W') { const from = { x: u.x, y: u.y }, c = Kit.free(S, u.x, u.y + 1, 12), d = Math.min(u.hp - 1, Math.round(u.mhp * 0.22)); u.x = c.x; u.y = c.y; u.hp -= d; ev.push({ t: 'shift', id: u.id, from, dmg: d }); }
            if (!S.sealed) { const F = []; for (let x = 0; x < S.w; x++) if (S.terr[2][x] === 'f') F.push(x); F.sort(() => S.r() - 0.5); const cr = F.slice(0, S.turn % 2 || S.diff === 'hard' ? 2 : 1).map(x => { S.terr[2][x] = 'm'; S.leak.push([x, 2]); return { x, y: 2 }; }); if (cr.length) ev.push({ t: 'terr', cells: cr, sound: 'boom' }, ...(Kit.once(S, 'cr') ? Kit.talk('페이지: 둑에 새 금이 갔습니다! 금이 간 칸에서도 물이 들어옵니다!') : [])); }
            if (S.turn >= 5 && !S.sealed) { const P = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === 'p' && !S.units.some(u => Core.alive(u) && u.x === x && u.y === y) && (y === 2 || [[0, -1], [1, 0], [-1, 0]].some(([a, b]) => Kit.inside(S, x + a, y + b) && S.terr[y + b][x + a] === 'W'))) P.push({ x, y }); const br = P.sort(() => S.r() - 0.5).slice(0, S.diff === 'hard' ? 4 : S.diff === 'story' ? 2 : 3); for (const c of br) S.terr[c.y][c.x] = 'm'; if (br.length) ev.push({ t: 'shake', ms: 500 }, { t: 'terr', cells: br, sound: 'thunder' }, ...(Kit.once(S, 'brk') ? Kit.talk('거스: 파도가 커져서 말뚝이 뽑혔네! 물 옆의 말뚝 위에 서게. 서 있으면 안 뽑혀!') : [])); } }
          if (S.turn === 6) { for (const [i, x] of [[0, 2], [1, 8], [2, 13]]) { const u = k.spawn(S, 'kid' + i, 'none', 'folk', 'p', x, 9, { hpK: 1.6 }); u.name = ['큰 애들', '가운데 애들', '작은 애들'][i]; u.guest = 1; u.mv = 5; u.foot = 0; u.fx = { ...u.fx, sure: 1 }; S.fresh.push(u); } const f = k.spawn(S, 'flint', 'flint', 'stray', 'p', 5, 9, { ...k.D.gear(S.save, 'flint', 25), lv: k.D.expect(25) }); f.fx = { ...f.fx, sure: 1 }; S.fresh.push(f); ev.push({ t: 'look', id: 'flint' }, { t: 'join', id: 'flint' }, ...Kit.talk(`
~ step
플린트: 폭풍 소식을 듣고 아이들과 도우러 왔소! 흙 자루는 우리가 나르지!
로완: 21명 다 왔어요! 자루 쌓는 건 자신 있어요!
거스: 플린트… 와 줬구나. 말뚝은 왼쪽에 있다. 굵은 것부터 써라.
플린트: 압니다. 어릴 때 아버지한테 배웠으니까.`)); }
          if (S.turn === 9 && !S.gap) { const xs = [8, 9, 10]; for (const x of xs) S.terr[2][x] = 'W'; S.terr[3][9] = 'W'; const c = Kit.free(S, 9, 4, 8); S.gap = { x: 9, y: 4 }; S.terr[4][9] = 'm'; for (let y = 3; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === 'W' && !(x === 9 && y === 3) && Core.dist({ x, y }, S.gap) <= (S.diff === 'story' ? 2 : 1)) S.terr[y][x] = 'm'; // 틈 앞까지는 걸어갈 수 있게 한다
            for (const u of S.units) if (Core.alive(u) && !u.still && u.id !== 'gus' && u.x === 9 && u.y === 4) { const from = { x: 9, y: 4 }, d = Kit.free(S, 9, 6, 6); u.x = d.x; u.y = d.y; ev.push({ t: 'shift', id: u.id, from }); } ev.push({ t: 'shake', ms: 900 }, { t: 'terr', cells: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 9, y: 3 }], sound: 'boom' }, { t: 'banner', text: '둑에 큰 틈이 생겼다', sub: '말뚝으로는 막을 수 없다' }, ...Kit.talk(`페이지: 폭이 4미터나 되는 틈입니다! 말뚝으로는 못 막습니다!\n거스: 내 기체의 등이면 막을 수 있네. 틈에 등을 대고 버티겠네.\n리드: 그러면 아저씨가 기체에서 못 나오잖아요!\n거스: 안 막으면 2,000명이 죽어. 나를 틈 앞까지 보내 주게.`)); }
          S.next = S.pick(); return ev; },
        menu: (S, u) => { const L = []; if (u.id === 'gus' && S.gap && !S.sealed && [[9, 4], [9, 3], [8, 2], [9, 2], [10, 2]].some(([x, y]) => Core.dist(u, { x, y }) <= 1)) L.push({ id: 'back', label: '틈에 등을 댄다', desc: '거스의 기체로 둑의 틈을 막는다', ico: 'line' }); if (u.id === 'echo') { L.push({ id: 'stake', label: '말뚝을 박는다', desc: '지금 선 칸이 잠기지 않는다', ico: 'wrench' }); return L; } if (u.id === 'willow') L.push({ id: 'pump', label: '물을 퍼낸다', desc: '2칸 안의 잠긴 칸 3개를 말린다', ico: 'drop' }); if (u.id === 'paige') return [...L, { id: 'stake', label: '말뚝을 박는다', desc: '지금 선 칸. 서 있는 동안은 양옆 칸도 잠기지 않는다', ico: 'wrench' }]; L.push({ id: 'stake', label: u.id === 'gus' ? '말뚝을 3개 박는다' : u.id === 'reed' ? '흙을 밀어 둑을 쌓는다' : u.id === 'flint' ? '말뚝을 2개 박는다' : '흙 자루를 쌓는다', desc: u.id === 'gus' || u.id === 'reed' ? '지금 선 칸과 양옆 칸' : u.id === 'flint' ? '지금 선 칸과 북쪽 칸' : '지금 선 칸', ico: 'wrench' }); return L; },
        act: (S, u, id) => { if (id === 'back') { S.sealed = 1; S.next = []; const from = { x: u.x, y: u.y }; u.x = S.gap.x; u.y = S.gap.y; for (const [x, y] of [[8, 2], [9, 2], [10, 2], [9, 3]]) S.terr[y][x] = 'p'; S.terr[4][9] = 'p'; return [{ t: 'shift', id: 'gus', from }, { t: 'terr', cells: [{ x: 8, y: 2 }, { x: 9, y: 2 }, { x: 10, y: 2 }, { x: 9, y: 3 }], sound: 'hammer' }, { t: 'shake', ms: 700 }, { t: 'music', id: 'elegy' }, ...Kit.talk('^ k25a | 거스의 기체가 등으로 둑의 틈을 막았다\n거스: 됐네. 틈에 딱 맞아. 물이 멈췄어.\n콜트(shout): 할아버지! 제가 올라가서 교대할게요! 사다리 내려 주세요!\n거스: 안 돼. 콜트, 말뚝은 박고 나서 꼭 소리를 들어 보게. 잊지 말게.')]; }
          if (id === 'pump') { const cells = []; for (let y = 2; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === 'W' && Core.dist({ x, y }, u) <= 2) cells.push({ x, y }); cells.sort((a, b) => b.y - a.y).splice(3); for (const c of cells) S.terr[c.y][c.x] = 'm'; return cells.length ? [{ t: 'terr', cells, sound: 'water' }] : [{ t: 'note', text: '2칸 안에 잠긴 칸이 없다' }]; }
          if (id !== 'stake') return null; const X = u.id === 'gus' || u.id === 'reed' ? [[0, 0], [-1, 0], [1, 0]] : u.id === 'flint' ? [[0, 0], [0, -1]] : [[0, 0]], cells = X.map(([a, b]) => S.stake(u.x + a, u.y + b)).filter(Boolean); return cells.length ? [{ t: 'terr', cells, sound: 'hammer' }, ...(u.id === 'gus' && Kit.once(S, 'song' + Math.min(3, 1 + Math.floor(S.turn / 3))) ? Kit.talk(['거스: 노래 1절일세! 하나 박고 물러가라, 둘 박고 돌아보지 마라!', '거스: 2절! 셋 박으니 보리 난다, 넷 박으니 밥이 된다!', '거스: 3절! 다섯 박고 한잔하자, 여섯부터는 못 센다!'][Math.min(2, Math.floor(S.turn / 3))]) : [])] : [{ t: 'note', text: '여기에는 말뚝을 박을 수 없다' }]; },
        marks: S => [...(S.next || []).filter(c => S.terr[c.y][c.x] !== 'p').map(c => ({ kind: 'warn', x: c.x, y: c.y })), ...(S.gap && !S.sealed ? [{ kind: 'spot', x: S.gap.x, y: S.gap.y, n: '틈', near: 1 }] : [])],
        hud: S => [{ k: '박은 말뚝', v: S.flags.st }, { k: '새벽까지', v: S.sealed ? 1 : Math.max(0, 11 - S.turn) }], check: S => { const low = S.dry.filter(([x, y]) => S.terr[y][x] === 'W' || S.terr[y - 1][x] === 'W').length; if (low >= 2) return { lose: '바닷물이 아래 마을을 덮쳤다' }; if (S.sealed) return S.turn > S.sealedT ? { win: 1 } : (S.sealedT = S.sealedT || S.turn, null); return S.turn > 12 ? { lose: '둑의 틈을 막지 못했다' } : null; } },
      Kit.R.keep('gus', '거스의 기체가 멈추어 둑을 막을 수 없다'),
    ],
    on: { 2: `에코: 파란 칸은 다음 턴에 물에 잠겨. 먼저 말뚝을 박으면 안 잠겨.\n페이지: 제 기체가 서 있는 칸과 양옆 칸도 잠기지 않습니다.`, 4: `*탤리: 등대에서 보고 있어요. 파도가 더 커지고 있어요!\n거스: 금이 간 칸부터 막게! 거기서 물이 제일 많이 들어오네!` },
    intro: `
에코: 북쪽 둑에 금이 4군데 갔어. 거기서 물이 들어와.
거스: 말뚝을 박은 칸은 잠기지 않네. 물이 오기 전에 먼저 박게.
리드: 저하고 거스 아저씨는 한 번에 3칸씩 막을 수 있어요!
윌로우: 이미 잠긴 칸은 내가 물을 퍼낼게요.
페이지: 남쪽에 있는 집 3채가 아래 마을입니다. 2채에 물이 닿으면 끝입니다.
콜트: 말뚝은 제가 계속 나를게요!`,
    goal: S => S.gap && !S.sealed ? ['거스가 틈에 등을 대고 둑을 막는다', '12턴 안에 거스를 틈 옆 칸까지 보내고 "틈에 등을 댄다"를 고른다'] : ['새벽까지 물을 막는다', '파란 칸은 다음 턴에 잠긴다. 말뚝을 박은 칸은 잠기지 않는다. 마을 집 2채에 물이 닿으면 진다'],
    result: S => ({ parts: 5, note: `말뚝 ${S.flags.st}개. 아래 마을 2,000명을 지켰다` }),
    outro: `
에코: 물이 멈췄어! 거스 아저씨가 틈을 막았어!
플린트: 거기서 나오쇼! 기체가 물에 눌려서 부서지겠소!
*거스: 플린트. 밥은 먹고 다니냐?
플린트: 먹고 다닙니다. 그러니까 나오라고!
*거스: 다행이다. 그럼 됐다.`,
  },
});
