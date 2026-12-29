// 23화 「썰물」: 배 20척을 5척씩 네 묶음으로 언덕까지 데려간다. 윌로우가 펌프로 포구에 물을 채우면 네 턴 동안 배가 두 배로 빨라진다
Kit.add(23, {
  title: '썰물', en: 'Low Tide', when: '조약 93년 10월', where: '하버스엔드, 마른 포구', thumb: 'dry_harbor',
  mood: { before: 'field', after: 'field', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 리드와 에코는 솔트필드에서 죽은 동기들의 집을 찾아다니며 유품을 돌려주고 있다.
+ 지금 | 23번째 집은 하버스엔드에 있다. 61년 전에 바닷물이 없어진 포구 마을이다.
+ 할 일 | 길을 막는 공장 경비대를 밀어내고, 마을의 배 20척을 언덕까지 데려간다.
~ dry_harbor 0 0 1.05 5 0 1.12
@곳 하버스엔드, 물이 없는 포구 | 아침
[에코 l, 리드 r]
에코: 여기가 하버스엔드야. 솔트필드에서 죽은 헤일리의 언니가 살아. 23번째 집이야.
리드: 포구인데 물이 하나도 없네. 배가 전부 땅 위에 있어.
에코: 둑으로 바다를 막은 다음에, 남은 물도 펌프로 다 퍼냈대. 61년 전에.
리드: 그런데 배에서 사람들이 살아. 배마다 바퀴도 달려 있고.
---
[캐시 l, 코럴 r]
캐시: 리드, 에코! 여기까지 웬일이야? 이쪽은 우리 엄마, 코럴이야.
[캐시 l, 리드 r]
리드: 유족을 만나러 왔어요. 거스 아저씨하고 윌로우 씨, 스카이도 같이 왔어요.
[캐시 l, 코럴 r]
코럴: 딸 친구들이구나. 잘 왔다. 오늘은 일손이 많이 필요해.
[코럴 l, 리드 r]
리드: 오늘 무슨 날이에요? 다들 배를 밧줄로 묶고 있어요.
코럴: 바닷물이 없어진 날이야. 해마다 이날 배를 끌고 저 동쪽 언덕까지 가.
리드: 왜 언덕까지 가요?
코럴: 옛날에 방파제였어. 거기까지 가면 바다에 나갔다고 치는 거야.
코럴: 하지만 올해가 마지막이야. 여기에 공장을 짓는대. 내년에는 바닥이 콘크리트야.
리드: 그럼 오늘은 꼭 가야겠네요.
---
[거스 l, 캐시 r]
거스: 저기 울타리에 선 사람들은 누군가?
캐시: 공장 경비대야. 회사 땅이니까 배를 치우래. 오늘도 길을 막을 거야.
거스: 61년을 산 사람들한테 너무하는군. 나도 거들겠네.
---
~ dry_harbor 0 0 1.12 3 0 1.05
[윌로우 l, 스카이 r]
스카이: 할머니, 이 큰 뚜껑은 뭐예요? 조약 32년이라고 적혀 있어요.
윌로우: 이 포구의 물을 퍼낸 펌프예요. 내가 16살 때 썼던 거예요.
스카이: 할머니가요? 그럼 여기 물을 없앤 사람이….
윌로우: 네, 나예요. 그 말을 하려고 따라왔어요. 오늘은 코럴 씨한테 꼭 말할 거예요.
---
[윌로우 l, 리드 r]
윌로우: 리드 씨, 이 펌프를 반대로 돌리면 포구에 바닷물을 채울 수 있어요.
리드: 정말요? 그럼 배가 물 위로 가니까 훨씬 빠르겠네요!
윌로우: 네. 대신 물은 금방 빠져요. 물이 있는 동안 기체는 들어가면 안 되고요.
리드: 그럼 배들이 포구 가운데까지 왔을 때 채워 주세요. 경비대는 저희가 막을게요.
[코럴 l, 리드 r]
코럴: 배가 많이 부서지면 거기서 그만둘 거야. 사람이 다치면 안 되니까.
리드: 네. 한 척도 안 다치게 지킬게요. 해가 지기 전에 언덕까지 가요!`,
  after: `
~ floating_boat 0 0 1.05 4 0 1.12
@곳 하버스엔드 포구 | 밤
[윌로우 l, 스카이 r]
윌로우: 펌프에 남은 힘을 다 써서 물을 채웠어요. 한 시간은 갈 거예요.
^ k23a wide 50 50 1
스카이: 할머니, 저기 봐요! 배 한 척이 진짜로 물에 떠 있어요!
아이들은 배에 매달려 물에 손을 담갔다. 바닷물이 짜다고 소리쳤다.
[에코 l, 코럴 r]
에코: 헤일리 언니네 배예요. 다른 배는 바닥이 썩어서 물이 새는데, 저 배만 떴어요.
코럴: 해마다 바닥을 고쳤거든. 언젠가 바다가 돌아온다고 믿은 거야.
---
~ floating_boat 4 0 1.12 0 0 1.04
[윌로우 l, 코럴:down r]
윌로우: 코럴 씨, 할 말이 있어요. 61년 전에 이 포구의 물을 퍼낸 사람이 나예요.
코럴(down): …뭐라고?
윌로우: 아무도 안 산다고 들었어요. 그런데 이틀째 밤에 창문에 불이 켜졌어요.
코럴(down): 사람이 사는 걸 알았는데도 물을 다 퍼냈다는 거야?
윌로우: 네. 빨리 한다고 다들 박수를 쳤거든요. 멈추지 않은 걸 지금도 후회해요.
코럴(down): 나는 그해에 태어났어. 그래서 평생 여기서 바다를 못 봤어. 오늘 처음 봤어.
코럴(down): 용서하는 건 아니야. 그래도 숨기지 않고 말한 건 알아줄게.
코럴: 이제 노래할 거야. 바다를 막은 로봇들을 원망하는 노래야. 끝까지 듣고 가.
윌로우: 네. 끝까지 들을게요.
---
[에코 l, 리드 r]
에코: 헤일리 언니한테 유품을 드렸어. 헤일리가 갖고 있던 나침반이야.
리드: 뭐라고 하셨어?
에코: 배에 달겠대. 언젠가 바다로 나갈 때 헤일리랑 같이 가는 거래.
---
[캐시:down l, 리드 r]
캐시(down): 리드, 나도 할 말이 있어. 전쟁이 나기 전에 내가 한 일인데….
리드: 네. 말해 보세요.
캐시(down): …아니야. 말하면 너희가 나를 다시는 안 볼 거야. 아직은 못 하겠어.
리드(down): (나도 레인과 당번을 바꾼 일을 아무한테도 말 못 했어. 그러니까 못 묻겠어.)
리드: 괜찮아요. 말하고 싶을 때 말해 주세요.
---
~ dry_harbor 0 0 1.05 -3 0 1.1
@곳 하버스엔드 | 다음 날 아침
[코럴 l, 리드 r]
코럴: 물은 밤새 다 빠졌어. 오늘부터 공장 공사를 한대. 축제도 끝이야.
리드: 속상해요. 바닷물을 다시 데려올 방법이 있으면 좋겠어요.
코럴: 그런 방법이 생기면 불러. 내가 제일 먼저 배를 띄울 테니까.
[에코 l, 리드 r]
에코: 이제 21집 남았어. 내년 4월에는 솔트필드에 44명의 이름을 새긴 기념비가 선대.
리드: 그때 같이 가자. 엠버 씨도, 다른 유족들도 다 오실 거야.`,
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
      S.boats = [['헤일리네 배', 1, 4], ['그물집 배', 1, 5], ['세쌍둥이네 배', 0, 5], ['노래패 배', 0, 6]].map(([n, x, y], i) => { const u = k.spawn(S, 'bt' + i, 'none', 'boat', 'p', x, y, { hpK: { story: 1.4, normal: 1, hard: 2 } }); u.name = n; u.guest = 1; u.mv = 3; u.mover = 1; u.float = 1; return u; });
      S.bay = []; for (let y = 0; y < S.h; y++) for (let x = 0; x < S.w; x++) if (S.terr[y][x] === '.') S.bay.push({ x, y }); S.wet = 0;
      S.sink = (u, x, y) => { const c = S.terr[y][x]; return u.mover && c === '^' ? 1 : 0; };
    },
    rules: [
      Kit.R.soft(),
      { // 물: 윌로우가 뚜껑을 연 다음 턴부터 네 턴
        menu: (S, u) => { const L = []; if (u.id === 'willow' && !S.flags.open && Core.dist(u, { x: 9, y: 10 }) <= 1) L.push({ id: 'open', label: '펌프를 돌려 물을 채운다', desc: '다음 턴부터 네 턴 동안 포구에 물이 찬다. 한 번만 쓸 수 있다', ico: 'drop' }); if (u.mover && u.x >= 17 && u.y >= 1 && u.y <= 5 && (u.x >= 18 || u.y === 2)) L.push({ id: 'dock', label: '방파제에 도착한다', desc: '배 5척이 도착한다. 이 배는 안전해진다', ico: 'line' }); return L; },
        act: (S, u, id) => { if (id === 'dock') { u.gone = 1; S.flags.home = (S.flags.home || 0) + 1; return [{ t: 'leave', id: u.id }, { t: 'sound', id: 'bell' }, ...Kit.talk(['코럴: 5척이 방파제에 도착했어! 나머지도 어서 와!', '코럴: 10척 도착! 이제 절반이야!', '코럴: 15척 도착! 거의 다 왔어!', '코럴: 20척 도착! 한 척도 안 빠지고 다 왔어!'][S.flags.home - 1] || '')]; } if (id !== 'open') return null; S.flags.open = S.turn; return [{ t: 'done', x: 9, y: 10 }, { t: 'sound', id: 'engine' }, ...Kit.talk('윌로우: 펌프를 반대로 돌렸어요! 다음 턴에 포구에 물이 차요!\n*에코: 기체는 포구 바닥에서 나가! 물에 휩쓸리면 부서져!\n스카이: 배는 안으로 들어가요! 물 위에서는 두 배로 빨라요!')]; },
        turn: S => { if (!S.flags.open) return []; const n = S.turn - S.flags.open; if (n === 1) { S.wet = 1; const ev = []; for (const c of S.bay) S.terr[c.y][c.x] = 'W'; ev.push({ t: 'terr', cells: S.bay, sound: 'water' }); for (const u of S.units) if (Core.alive(u) && !u.still && !u.mover && S.terr[u.y][u.x] === 'W') { const c = Kit.free(S, u.x, u.y, 16), from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; const d = Core.soak(u, Math.round(u.mhp * (u.side === 'e' ? 0.4 : 0.2)), { late: 1, env: 1 }); u.hp = Math.max(1, u.hp - d); ev.push({ t: 'shift', id: u.id, from, dmg: d }); } for (const b of S.boats) b.mv = 6; ev.push({ t: 'banner', text: '포구에 물이 들어온다', sub: '네 턴 동안 배가 두 배로 빨라진다' }, ...Kit.talk('^ k23a | 61년 만에 포구에 바닷물이 들어왔다\n코럴: 바닷물이다! 물이 있을 때 빨리 가! 언덕까지!\n캐시: 엄마, 저 배 좀 봐! 진짜로 물에 떴어!')); return ev; }
          if (n === 4) return Kit.talk('윌로우: 펌프가 멈추려고 해요! 다음 턴에 물이 빠져요!'); if (n === 5) { S.wet = 0; for (const c of S.bay) S.terr[c.y][c.x] = 'm'; for (const b of S.boats) b.mv = 3; return [{ t: 'terr', cells: S.bay, sound: 'water' }, ...Kit.talk('*에코: 물이 다 빠졌어! 이제 배는 바퀴로 가야 해서 느려져!')]; } return []; },
        marks: S => [...(S.flags.open ? [] : [{ kind: 'spot', x: 9, y: 10, n: '펌프', near: 1 }]), ...[[17, 2], [18, 1], [18, 2], [19, 2], [18, 3], [19, 3], [18, 4], [19, 4], [18, 5], [19, 5], [19, 1]].map(([x, y]) => ({ kind: 'exit', x, y }))],
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && S.boats.some(b => b.id === s.d)) { S.flags.lostB = (S.flags.lostB || 0) + 1; ev.push(...Kit.talk('코럴: 배들이 부서졌어! 사람은 다 내렸으니 괜찮아! 남은 배를 지켜 줘!')); } return ev; },
        hud: S => [{ k: '도착한 배', v: `${(S.flags.home || 0) * 5}/20` }, { k: S.wet ? '물이 남은 턴' : S.flags.open ? '포구의 물' : '포구의 물', v: S.wet ? Math.max(0, S.flags.open + 5 - S.turn) : S.flags.open ? '지금 없다' : '아직 없다' }, { k: '남은 턴', v: Math.max(0, 15 - S.turn) }],
        check: S => { const l = S.flags.lostB || 0, h = S.flags.home || 0; if (l >= 2) return { lose: '배를 두 묶음이나 잃었다' }; if (h && h + l >= 4) return { win: 1 }; return S.turn > 14 ? (h >= 3 ? { win: 1 } : { lose: '해가 질 때까지 배들이 언덕에 도착하지 못했다' }) : null; } },
      Kit.R.keep('willow', '윌로우의 웰스프링이 쓰러졌다'),
      Kit.R.waves({ 3: { foes: [['sandpiper', 'guardman', [15, 1], { ai: 'raid' }]], hard: [['sandpiper', 'guardman', [16, 7], { ai: 'raid' }]], opt: 1, say: `*공장 경비병: 여기는 회사 땅입니다! 배를 치우고 돌아가세요!\n캐시: 이 사람들은 61년 동안 여기 살았어! 회사가 나중에 온 거잖아!\n거스: 경비대가 또 오네! 배 앞을 막아서게!` }, 5: { foes: [['sandpiper', 'guardman', [16, 4], { ai: 'raid' }], ['cormorant', 'guardman', [14, 0], { ai: 'raid' }]], opt: 1 }, 8: { foes: [['sandpiper', 'guardman', [16, 8], { ai: 'raid' }], ['sandpiper', 'guardman', [13, 0], { ai: 'raid' }]], opt: 1, say: `*공장 경비병: 공사를 방해하지 마십시오! 사람을 더 보내겠습니다!\n거스: 동쪽에서 경비대가 더 오네! 언덕 쪽 길을 먼저 열게!` } }),
    ],
    on: { 2: `코럴: 배는 바퀴로 가니까 느려. 펌프로 물을 채우면 빨라질 거야.\n거스: 그럼 우리가 앞에 서서 경비대를 먼저 밀어내겠네.` },
    intro: `
코럴: 배 20척을 5척씩 묶었어. 모두 네 묶음이야. 자, 끌어!
리드: 배를 동쪽 언덕까지 보내자! 경비대는 우리가 막는다!
에코: 배를 두 묶음 잃으면 끝이야. 배 옆을 비우지 마!
윌로우: 나는 남쪽 펌프로 갈게요. 거기서 물을 채울 수 있어요.
리드: 배들이 포구 안에 들어가면 채워 주세요! 물은 네 턴 뒤에 빠져요!`,
    goal: ['14턴 안에 배 20척을 동쪽 언덕의 방파제까지 데려간다', '배는 직접 움직인다. 윌로우가 남쪽 펌프에서 물을 채우면 네 턴 동안 배가 두 배로 빨라진다. 그동안 기체는 물에 들어갈 수 없다. 배를 두 묶음 잃으면 진다'],
    result: S => ({ parts: S.flags.home >= 4 ? 5 : 1, note: `배 ${(S.flags.home || 0) * 5}척이 방파제에 도착했다` }),
    outro: `
코럴: 왔다! 올해도 방파제까지 왔어!
캐시: 엄마, 지금 우는 거야?
코럴: 안 울어. 바람이 불어서 그래.
리드: 경비대는 돌아갔어요. 이제 마음 놓고 축제를 하세요!`,
  },
});
