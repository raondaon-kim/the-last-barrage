// 23화 「썰물」: 바퀴 달린 배 스무 척. 물을 언제 채울지 우리가 정한다. 물은 네 턴 동안만 있다
Kit.add(23, {
  title: '썰물', en: 'Low Tide', when: '조약 93년 10월', where: '하버스엔드, 마른 포구', thumb: 'dry_harbor',
  mood: { before: 'field', after: 'field', prep: 'field' },
  before: `
= 조약 93년 10월 9일 : 하버스엔드에 솔트셀 공장 착공. 주민 환영. // 주민에게는 묻지 않음
~ dry_harbor 0 0 1.05 5 0 1.12
스물세 번째 집은 포구에 있었다. 포구에는 물이 없었다. 배들은 땅 위에 비스듬히 누워 있었고, 배마다 문패가 달려 있었다. 사람들이 거기 살았다.

[에코 l, 리드 r]
리드: 헤일리네 언니가 배를 탄다고 했지. 벽에 적혀 있었어.
에코: "나는 배 다니던 바닥을 걷는다."
리드: 진짜로 배에 사네.
에코: 배에 바퀴가 있어.

정말로 있었다. 그날은 모든 배에 바퀴가 달려 있었다.
---
~ dry_harbor 5 0 1.12 0 0 1.06
<<notebook 바다를 죽인 거인들 (포구의 노래)
그물에 고기가 있던 아침에
거인들이 걸어 들어왔네
물은 한 뼘씩 물러나고
우리는 한 걸음씩 따라갔네
-
거인아, 네가 마신 물은 짜더냐
우리 집 문턱까지 짜더냐
~ 예순한 해째 같은 날, 같은 노래
>>

[코럴 l, 캐시 r]
코럴은 뱃머리에 서서 노래했다. 부두만큼 큰 목소리였다. 노래가 끝나자 배에서 내려 캐시의 옷깃을 바로잡았다. 두 사람은 코가 똑같았다.

코럴: 왔으면, 밥은.
캐시: 장사하러 온 거야. 그물 시세 좀 보려고.
코럴: 그물은, 안 팔아.
캐시: 알아. 시세만 본다고.
---
[코럴 l, 리드 r]
해마다 이날 배를 끌고 언덕까지 간다고 했다. 언덕은 옛날 방파제였다. 거기까지 가면 바다에 나간 것으로 쳤다. 올해는 포구 가운데에 울타리가 서 있었다. 공장을 짓는다고 했다.

코럴: 오늘 못 가면, 내년은 없어. 내년엔 바닥이 콘크리트거든.
리드: 저쪽에 말은 해 봤어요?
코럴: 했지. 배가 어디 있느냐고, 묻더라.
---
~ dry_harbor 0 0 1.12 3 0 1.05
[윌로우 l, 스카이 r]
윌로우는 부두 끝에 혼자 있었다. 봉해 놓은 펌프 구멍을 보고 있었다. 뚜껑에 날짜가 새겨져 있었다. 조약 32년 10월 9일.

스카이: 할머니, 여기 와 본 적 있어요?
윌로우: 열여섯 살 때요. 여기서 박수를 받았어요.
스카이: 왜요?
윌로우: 제일 빨리 말렸다고요. 이틀 만에요.`,
  after: `
~ floating_boat 0 0 1.05 4 0 1.12
^ k23a wide 50 50 1
물은 한 시간 있었다.

배 스무 척 가운데 열아홉 척은 바닥이 삭아서 물이 들었다. 사람들이 바가지로 퍼내며 웃었다. 한 척은 떴다. 헤일리의 언니네 배였다. 해마다 바닥에 송진을 새로 발랐다고 했다. 왜 발랐느냐고 물으면 배니까 발랐다고 했다.

아이들이 뱃전에 매달려 손을 담갔다. 짜다고 소리쳤다.
---
~ floating_boat 4 0 1.12 0 0 1.04 dusk
[윌로우:down l, 코럴:down r]
물이 빠지는 소리를 듣고 윌로우가 조종석에서 내려왔다. 양말이 젖어 있었다.

윌로우: 예순한 해 전에 이 포구를 말린 사람이, 나예요.
코럴: …
윌로우: 열여섯 살이었어요. 비어 있는 포구라고 들었어요. 이틀째에 창문이 보였어요. 불이 켜져 있었어요. 떠나지 않은 사람들이 있다는 걸, 그때 알았어요.
코럴: 알고.
윌로우: 알고도 끝까지 했어요. 다들 박수를 쳤으니까요.

코럴은 노래를 멈추고 있었다. 화가 나면 노래를 멈추는 사람이었다. 물이 바퀴 아래로 내려갈 때까지 아무 소리도 내지 않았다.
---
그러고는 다시 불렀다. 처음 줄부터였다.

[코럴:down l, 윌로우 r]
코럴: 용서한 거, 아니야.
윌로우: 네.
코럴: 노래는, 끝까지 불러야 하니까.

윌로우는 그 노래를 처음부터 끝까지 서서 들었다. 거인이 나오는 대목에서도 고개를 숙이지 않았다. 스카이가 할머니의 손을 잡고 있었다. 손이 젖어서 자꾸 미끄러졌다.
---
~ dry_harbor 0 0 1.05 -3 0 1.1 dusk
[에코 l, 리드 r]
헤일리의 언니는 상자를 뱃머리에 두었다. 상자에서 나침반이 나왔다. 훈련장에서는 쓸 데가 없는 물건이었다.

에코: 무슨 말 하셨어?
리드: 바닥을 걷는 애가 있어서 배가 외롭지 않았대.
에코: …그래.
---
[캐시:down l, 리드 r]
캐시는 부두에 다리를 내놓고 앉아 있었다. 품에서 장부를 꺼냈다가 도로 넣었다. 마지막 장은 풀로 붙어 있었다.

캐시(down): 단골. 나도 할 말이 하나 있는데.
리드: 해요.
캐시(down): 이건 좀 비싸.
리드: 외상으로 해요.
캐시(down): …이건 외상이 안 되는 거야. 됐어. 밥 먹으러 가자. 저 사람 생선 졸이는 건 공짜니까 먹어 둬.

리드는 묻지 않았다. 자기에게도 비싼 말이 하나 있었다. 두 사람은 서로 묻지 않는 것으로 값을 치렀다.
---
[]
이튿날 울타리가 다시 섰다. 말뚝을 박던 인부가 바닥에서 고기 한 마리를 주웠다. 손가락만 한 것이었다. 예순한 해 동안 어디에 있었는지는 아무도 몰랐다.

인부는 양동이에 물을 받아 고기를 넣었다. 소금도 한 줌 넣었다. 그날은 말뚝을 하나 덜 박았다.`,
  battle: {
    look: 'harbor', ground: 'g23', base: ',', music: 'tide', item: 'net',
    map: [
      'tt,,,,,,,,,,,,,^^^tt',
      't,,ggggggggggggg,^^^',
      ',,gg..........,ggg55',
      ',1g............,,g55',
      '11g.............,,,5',
      '11,..............,,,',
      '11,..............,,,',
      ',1,.............,,,,',
      ',,,,...........,,##,',
      't,,,,,.......,,,,##,',
      'tt,,,,,,,3,,,,,,,,tt'],
    marks: '135', start: '1',
    party: { must: ['reed', 'echo', 'gus', 'cash'], n: 4 },
    foes: [['sandpiper', 'guardman', [9, 4], { ai: 'hold' }], ['sandpiper', 'guardman', [9, 7], { ai: 'hold' }], ['sandpiper', 'guardman', [12, 1], { ai: 'raid' }], ['sandpiper', 'guardman', [15, 6], { ai: 'raid' }]],
    hard: [['cormorant', 'guardman', [14, 3], { ai: 'raid' }]],
    props: [{ img: 'factory', x: 17, y: 8, w: 2, h: 2 }, { img: 'anchor', x: 6, y: 3 }, { img: 'buoy', x: 12, y: 6 }, { img: 'plankboat', x: 5, y: 8 }, { img: 'netrack', x: 1, y: 9 }, { img: 'bollard', x: 14, y: 2 }, { img: 'boiler', x: 14, y: 9 }],
    preload: ['boat'],
    setup(S, k) {
      const P = { reed: [2, 4], echo: [1, 3], gus: [2, 6], cash: [1, 7] }; for (const u of S.units) if (P[u.id]) [u.x, u.y] = P[u.id]; const w = k.spawn(S, 'willow', 'willow', 'wellspring', 'p', 2, 8, { lv: k.D.expect(23) }); w.guest = 1;
      S.boats = [['헤일리네 배', 1, 4], ['그물집 배', 1, 5], ['세쌍둥이네 배', 0, 5], ['노래패 배', 0, 6]].map(([n, x, y], i) => { const u = k.spawn(S, 'bt' + i, 'none', 'boat', 'p', x, y, { hpK: S.diff === 'hard' ? 1.1 : 1.35 }); u.name = n; u.guest = 1; u.mv = 3; u.mover = 1; u.float = 1; return u; });
      S.bay = []; for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === '.') S.bay.push({ x, y }); S.wet = 0;
      S.sink = (u, x, y) => { const c = S.terr[y][x]; return u.mover && c === '^' ? 1 : 0; };
    },
    rules: [
      Kit.R.soft(),
      { // 물: 윌로우가 뚜껑을 연 다음 턴부터 네 턴
        menu: (S, u) => { const L = []; if (u.id === 'willow' && !S.flags.open && Core.dist(u, { x: 9, y: 10 }) <= 1) L.push({ id: 'open', label: '펌프 뚜껑을 연다', desc: '다음 턴부터 네 턴 동안 포구에 물이 찬다. 한 번뿐', ico: 'drop' }); if (u.mover && u.x >= 17 && u.y >= 1 && u.y <= 5 && (u.x >= 18 || u.y === 2)) L.push({ id: 'dock', label: '방파제에 닿는다', desc: '배 다섯 척이 바다에 나간 것으로 친다', ico: 'line' }); return L; },
        act: (S, u, id) => { if (id === 'dock') { u.gone = 1; S.flags.home = (S.flags.home || 0) + 1; return [{ t: 'leave', id: u.id }, { t: 'sound', id: 'bell' }, ...Kit.talk(['코럴: 다섯 척. 바다에, 나갔어.', '코럴: 열 척!', '코럴: 열다섯. 노래, 해도 되겠어.', '코럴: 스무 척. 다 나갔어. 다.'][S.flags.home - 1] || '')]; } if (id !== 'open') return null; S.flags.open = S.turn; return [{ t: 'done', x: 9, y: 10 }, { t: 'sound', id: 'engine' }, ...Kit.talk('윌로우: 이 구멍은 마시기만 했어요. 오늘은 뱉게 할 거예요.\n스카이: 할머니, 소리가 거꾸로 나요!\n*에코: 다음 턴에 물이 와. 우리 기체는 포구에서 나가. 배는 들어가고.')]; },
        turn: S => { if (!S.flags.open) return []; const n = S.turn - S.flags.open; if (n === 1) { S.wet = 1; const ev = []; for (const c of S.bay) S.terr[c.y][c.x] = 'W'; ev.push({ t: 'terr', cells: S.bay, sound: 'water' }); for (const u of S.units) if (Core.alive(u) && !u.still && !u.mover && S.terr[u.y][u.x] === 'W') { const c = Kit.free(S, u.x, u.y, 16), from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; const d = Math.round(u.mhp * (u.side === 'e' ? 0.4 : 0.2)); u.hp = Math.max(1, u.hp - d); ev.push({ t: 'shift', id: u.id, from, dmg: d }); } for (const b of S.boats) b.mv = 6; ev.push({ t: 'banner', text: '물이 들어온다', sub: '네 턴 동안 포구가 바다다' }, ...Kit.talk('^ k23a | 스물일곱 해 만의 물\n코럴(shout): 배, 띄워!\n캐시: 떴어. 저거 떴어. …저거 얼마짜린지 알아? 값이 없어.')); return ev; }
          if (n === 4) return Kit.talk('윌로우: 이제 힘이 없어요. 다음 턴이면 빠져요.'); if (n === 5) { S.wet = 0; for (const c of S.bay) S.terr[c.y][c.x] = 'm'; for (const b of S.boats) b.mv = 3; return [{ t: 'terr', cells: S.bay, sound: 'water' }, ...Kit.talk('*에코: 빠졌어. 바퀴로 가야 돼.')]; } return []; },
        marks: S => [...(S.flags.open ? [] : [{ kind: 'spot', x: 9, y: 10, n: '펌프', near: 1 }]), ...[[17, 2], [18, 1], [18, 2], [19, 2], [18, 3], [19, 3], [18, 4], [19, 4], [18, 5], [19, 5], [19, 1]].map(([x, y]) => ({ kind: 'exit', x, y }))],
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && S.boats.some(b => b.id === s.d)) { S.flags.lostB = (S.flags.lostB || 0) + 1; ev.push(...Kit.talk('코럴: 바퀴가 나갔어. 괜찮아. 사람은, 내렸어.')); } return ev; },
        hud: S => [{ k: '바다에 나간 배', v: `${(S.flags.home || 0) * 5}/20` }, { k: S.wet ? '물이 있는 턴' : S.flags.open ? '물' : '물', v: S.wet ? Math.max(0, S.flags.open + 5 - S.turn) : S.flags.open ? '빠졌다' : '아직' }, { k: '남은 턴', v: Math.max(0, 15 - S.turn) }],
        check: S => { const l = S.flags.lostB || 0, h = S.flags.home || 0; if (l >= 2) return { lose: '배가 너무 많이 멈추었다' }; if (h && h + l >= 4) return { win: 1 }; return S.turn > 14 ? (h >= 3 ? { win: 1 } : { lose: '해가 졌다. 배들이 언덕에 닿지 못했다' }) : null; } },
      Kit.R.keep('willow', '윌로우가 쓰러졌다'),
      Kit.R.waves({ 3: { foes: [['sandpiper', 'guardman', [15, 1], { ai: 'raid' }]], hard: [['sandpiper', 'guardman', [16, 7], { ai: 'raid' }]], opt: 1, say: `*공장 경비병: 울타리 안은 회사 땅입니다. 배를 치우세요!\n캐시: 예순한 해 치 바닥 임대료부터 정산하고 얘기하지.` }, 5: { foes: [['sandpiper', 'guardman', [16, 4], { ai: 'raid' }], ['cormorant', 'guardman', [14, 0], { ai: 'raid' }]], opt: 1 }, 8: { foes: [['sandpiper', 'guardman', [16, 8], { ai: 'raid' }], ['sandpiper', 'guardman', [13, 0], { ai: 'raid' }]], opt: 1, say: `*공장 경비병: 회사에서 물은 못 들었는데요!\n거스: 자네 회사가 물을 알 턱이 있나.` } }),
    ],
    on: { 2: `코럴: 노래는, 바퀴 박자에 맞춰. 하나, 끌고. 둘, 쉬고.\n거스: 그 노래, 우리 쪽 노래하고 박자가 똑같구먼.\n코럴: 우리 걸, 가져간 거야.\n거스: …그랬나. 그럴 수 있지.` },
    intro: `
코럴: 스무 척이야. 다섯 척씩, 줄로 묶었어.
에코: 저 펌프, 아직 돌까요?
윌로우: 내가 잠갔으니까, 내가 열 수 있어요. 한 번은요.
리드: 언제 열지는 우리가 정해요. 배가 포구 안에 들어갔을 때요.`,
    goal: ['배 스무 척을 방파제 언덕까지 데려간다', '배는 직접 움직인다. 윌로우가 펌프를 열면 네 턴 동안 물이 차고, 물 위의 배는 두 배로 간다. 기체는 물에 들어갈 수 없다'],
    result: S => ({ parts: S.flags.home >= 4 ? 5 : 1, note: `${(S.flags.home || 0) * 5}척이 바다에 나갔다` }),
    outro: `
코럴: 다, 나갔어.
스카이: 한 척은 진짜로 떠 있어요!
리드: 저 배는 왜 안 가라앉아요?
코럴: 해마다, 고쳤거든. 뜰 줄 알고.`,
  },
});
