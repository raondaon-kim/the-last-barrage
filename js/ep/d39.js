// 둑 39화 「물 배급표」: 총을 쓰지 않고 물 받는 줄을 지킨다. 기체끼리 옆으로 붙어 설수록 안 밀린다. 몰려온 주민은 줄 끝으로 안내한다
{
const Q = 5, FRONT = 14, ROOM = 12, isC = u => u.kind === 'crowd' && !u.gone;
const crowdAt = (S, x, y) => S.units.find(u => isC(u) && u.x === x && u.y === y), pAt = (S, x, y) => S.units.find(u => u.side === 'p' && Core.alive(u) && u.x === x && u.y === y);
const chain = (S, u) => { let n = 0; for (const d of [-1, 1]) for (let i = 1; i <= 3; i++) { if (pAt(S, u.x + d * i, u.y)) n++; else break; } return n; };
const hold = (S, u) => 1 + chain(S, u) * 0.5 + (u.size === 'L' ? 1 : 0) + (u.brace === S.turn ? 1 : 0);
Kit.add('d39', {
  title: '물 배급표', en: 'Water Tickets', when: '조약 98년 1월', where: '점령지 드라이웰', thumb: 'dry_wells',
  mood: { before: 'wind', after: 'elegy', prep: 'wind' },
  before: `
@상황
+ 지난 이야기 | 헤이븐군은 카르덴의 수도를 빼앗았다. 지도자 케인은 달아났고 전쟁은 계속된다.
+ 지금 | 헤이븐군이 고원의 마을 드라이웰을 점령했다. 주민은 표를 내야 물을 받을 수 있다.
+ 할 일 | 화난 주민이 몰려온다. 무기를 쓰지 않고 해가 질 때까지 물 받는 줄을 지킨다.
~ dry_wells 0 0 1.05 4 0 1.12
@곳 드라이웰의 급수소 | 1월, 아침
[글로리아 l, 리드 r]
글로리아: 나는 글로리아. 전에는 카르덴군이었어. 지금은 여기서 주민에게 물을 나눠 줘.
리드: 물은 전보다 늘렸다. 어른은 두 컵 반, 아이는 두 컵이다.
글로리아: 케인이 다스릴 때보다 한 컵 많아. 그런데 주민들은 그때보다 더 화가 났어.
리드: 물이 늘었는데 왜 화를 내나?
<<ticket 물 배급표
**헤이븐 사령관 리드 위트록**
어른 | 두 컵 반
아이 | 두 컵
~ 표가 없는 사람은 물을 받을 수 없음
>>
글로리아: 이 표 때문이야. 물을 마실 때마다 점령군 사령관의 이름을 읽어야 하잖아.
글로리아: 원래 이 사람들 우물이야. 그걸 너희가 빼앗고 나눠 주는 척하는 거지.
리드: 표가 없으면 힘센 사람이 물을 다 가져간다. 규칙은 바꾸지 않는다.
---
~ sick_village 0 0 1.05 4 0 1.12
@곳 스카이의 천막 | 같은 날 낮
[스카이 l, 리드 r]
스카이: 사령관님, 이것 보세요! 제가 만든 기계에서 민물이 나왔어요!
리드: 어떻게 만들었나?
스카이: 로봇의 동력로는 소금물로 전기를 만들잖아요. 거꾸로 돌리면 소금물이 민물로 바뀌어요!
스카이: 이건 작아서 하루에 한 컵이에요. 하지만 큰 동력로를 쓰면 달라요.
스카이: 거대 로봇의 동력로 하나면 골짜기 하나가 마실 물이 나와요. 하나만 주세요!
리드: 동력로는 모두 전선에서 쓰고 있다. 빼면 전선이 약해진다.
스카이: 하나만 있으면 여기 사람들이 이제 줄을 안 서도 돼요!
리드: 보고서로 올려라, 스카이 소위. 확인하겠다.
리드: (이 기계가 알려지면 모두 동력로를 달라고 할 거다. 숨기는 편이 낫다.)
---
~ dry_wells 4 0 1.12 0 0 1.05
@곳 드라이웰의 급수소 | 오후
[윌로우 l, 스카이 r]
스카이: 할머니! 올드라이트에서 여기까지 혼자 오셨어요?
윌로우: 여기가 내 고향이잖니. 네가 군인이 됐다고 해서 보러 왔단다.
스카이(down): 말하면 말리실까 봐 몰래 지원했어요. 죄송해요.
윌로우: 괜찮아. 손이 다 텄구나. 물 만드는 기계를 만든다며?
스카이: 네! 동력로만 받으면 이 고원에 물이 나오게 할 수 있어요!
윌로우: 장하구나. 나도 줄을 서서 물을 받아 올게. 다들 얼마나 기다리는지도 보고.
---
[조이 l, 리드 r]
조이: 사령관님, 큰일 났어요! 주민 수백 명이 급수소로 몰려와요!
리드: 무기를 들었나?
조이: 아뇨, 빈 컵만 들었어요. 물을 더 달래요.
[캐시 l, 리드 r]
캐시: 저 사람들이 밀고 들어오면 물통이 엎어져. 그럼 오늘은 아무도 물을 못 마셔.
리드: 총은 쓰지 않는다. 기체로 줄의 양옆을 막고 해가 질 때까지 버틴다.
캐시: 좋아. 다들 나란히 붙어 서. 혼자 서면 밀려!`,
  after: `
~ dry_wells 0 0 1.05 4 0 1.12 dusk
@곳 드라이웰의 급수소 | 해 질 녘
[글로리아 l, 리드 r]
글로리아: 물통은 하나도 안 엎어졌어. 줄에 선 사람은 다 마실 수 있어.
글로리아: {cutline}
리드: 다친 사람이 없으면 됐다. 끝까지 나눠 줘라.
---
^ d39a wide 50 50 1.03
윌로우: 아까 하던 이야기를 마저 할게요. 나는 16살 때 바닷물을 퍼내는 펌프를 맡았어요.
윌로우: 하버스엔드라는 포구였어요. 빈 마을이라고 들었는데, 밤에 창문 6곳에 불이 켜졌어요.
윌로우(down): 사람이 살고 있었던 거예요. 펌프를 끄면 됐는데 나는 끄지 않았어요.
윌로우(down): 아무도 못 봤으니까 61년 동안 아무한테도 말하지 않았어요.
---
[캐시:down l, 윌로우 r]
캐시(down): …그 6집 가운데 하나가 우리 할머니 집이야. 우리는 그때 바다를 잃었어.
윌로우(down): 4년 전에 코럴 씨한테 털어놓을 때도 미안하다는 말은 못 했어요. 정말 미안해요.
캐시(down): 화나. 그런데 고맙기도 해. 우리한테 사실대로 말해 준 사람은 할머니뿐이거든.
[윌로우 l, 리드 r]
윌로우: 리드 씨, 숨기면 편할 줄 알았는데 하루도 편한 날이 없었어요.
리드(down): (웨이트가 포격 경고를 숨긴 증거를 나도 금고에 넣어 뒀다. 나도 숨기고 있다….)
---
[글로리아 l, 윌로우 r]
글로리아: 할머니 차례야. 두 컵 반.
윌로우: 고마워요. …얘야, 너는 왜 컵이 비었니?
아이: 표를 잃어버렸어요. 표가 없으면 물을 안 준대요.
윌로우: 그럼 이걸 마시렴. 나는 젊을 때 물을 너무 많이 썼단다.
---
~ sick_village 0 0 1.05 3 0 1.1 night slow
@곳 스카이의 천막 | 다음 날 새벽
[스카이:down l, 조이 r]
조이(down): 할머니는 주무시다가 돌아가셨어요. 아프지는 않으셨어요.
스카이(down): 밤새 손을 잡고 있었어요. 숨소리를 듣다가 잠들었는데… 깨 보니 안 들렸어요.
조이(down): 미안해요, 스카이. 오늘은 제가 옆에 있을게요.
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 점령군 사령부 | 그날 오후
[에코 l, 리드 r]
에코: 스카이의 보고서에 네가 '군사 기밀'이라고 적었어. 물 만드는 방법을 왜 숨겨?
리드: 알려지면 전선의 동력로를 빼서 달라고 할 거다. 그러면 전선이 무너진다.
에코: 여기 사람들은 목이 말라. 물을 만들 수 있다는 걸 알 권리가 있어.
리드: 카르덴은 한 달 안에 항복한다. 전쟁이 끝날 때까지만 숨긴다.
에코(down): 솔트필드 때도 본부가 숨겨서 우리 동료들이 죽었어. 너는 그러면 안 돼, 리드.
리드: 이건 다르다. 결정은 끝났다.
---
~ dry_wells 0 0 1.05 4 0 1.12
@곳 마른 우물 앞 | 저녁
^ d39b wide 50 50 1.03
스카이(down): 할머니, 이거 어제 만든 물이에요. 드리려고 남겨 뒀는데 못 드렸어요.
스카이(down): 제 기계는 기밀이 됐어요. 아무한테도 말하지 말래요.
스카이: 그래도 저는 계속 만들 거예요. 이 우물에 꼭 물이 나오게 할게요.`,
  battle: {
    late: 0, easy: 1,
    look: 'plateau', ground: 'gd39', base: ',', music: 'wind', item: 'wcard',
    map: [
      ',,,,,,,,,,,,,,,,,,,',
      ',,^,,,,,,,,,,,,,^,,',
      ',,,,,,,,,,,,,,,,,,,',
      ',,,,,,1,1,1,1,,,##,',
      ',,,,,,,,,,,,,,,,##,',
      'gggggggggggggggggg,',
      ',,,,,,,,,,,,,,,,,,,',
      ',,,,,,1,1,1,1,,,##,',
      ',,,,,,,,,,,,,,,,##,',
      ',^,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'joy', 'cash'], pick: ['basil', 'colt', 'newt', 'flint', 'ember', 'paige', 'dash', 'chase', 'kit'], n: 7 },
    foes: [],
    props: [{ img: 'house_grey', x: 16, y: 3, w: 2, h: 2 }, { img: 'house_grey', x: 16, y: 7, w: 2, h: 2 }, { img: 'well', x: 18, y: 6 }, { img: 'cart_water', x: 16, y: 5 }, { img: 'noticeboard', x: 15, y: 6, tall: 1 }],
    preload: ['folk', 'cart_water'],
    setup(S, k) {
      S.queue = []; S.served = 0; S.broke = 0; S.quietT = 0; S.n = 0; S.cutname = 0;
      for (let i = 0; i < 6; i++) { const u = k.spawn(S, 'q' + i, 'none', 'folk', 'n', FRONT - i, Q, {}); u.name = i === 5 ? '윌로우의 자리' : '줄 선 사람들'; u.calm = 1; u.x = FRONT - i; u.y = Q; u.kind = 'queue'; S.queue.push(u); }
      const g = k.spawn(S, 'gloria', 'none', 'watercart', 'n', 15, Q, {}); g.name = '글로리아의 급수대'; g.calm = 1; g.x = 15; g.y = Q;
      const s = k.spawn(S, 'skye', 'skye', 'plover', 'p', 12, 4, {}); s.guest = 1; S.next = plan(S);
    },
    rules: [
      { turn: (S, k) => {
          const ev = [];
          for (const [x, side] of S.next) { const y = side ? S.h - 1 : 0; if (Core.at(S, x, y)) continue; const u = k.spawn(S, 'c' + (++S.n), 'none', 'folk', 'n', x, y, {}); u.x = x; u.y = y; u.name = '빈 컵을 든 주민들'; u.calm = 1; u.kind = 'crowd'; }
          S.next = S.turn < 9 ? plan(S) : [];
          if (S.turn === 1) ev.push(...Kit.talk('*주민: 여기는 원래 우리 우물이야! 물을 더 내놔!\n*주민: 왜 점령군 사령관의 이름이 적힌 표를 내야 해!\n에코: 총을 든 사람은 없어. 컵만 들었어. 절대 쏘지 마!'));
          if (S.turn === 3) ev.push(...Kit.talk('스카이: 발소리가 들려요! 다음에 사람들이 오는 곳을 땅에 표시할게요!\n리드: 표시된 곳을 막아라. 혼자 서면 밀린다. 셋이 나란히 붙어 서라.'));
          if (S.turn === 6) { S.quietT = 7; ev.push(...Kit.talk('윌로우: 여러분, 내 이야기 좀 들어 보세요. 나는 젊을 때 하버스엔드라는 포구의 물을 다 퍼냈어요.\n*주민: 할머니가요? 사람 사는 포구를 말렸다고요?\n윌로우: 네. 제 잘못이에요. 기다리시는 동안 다 말씀드릴게요.\n캐시(down): …우리 고향 이야기야. 여기서 또 할 줄은 몰랐어.'), { t: 'note', text: '주민들이 이야기를 듣느라 두 턴 동안 밀지 않는다' }); }
          if (S.turn === 9) ev.push(...Kit.talk('글로리아: 곧 해가 져! 물은 넉넉해. 줄만 안 끊기면 다 마실 수 있어!'));
          return ev; },
        before: S => {
          const ev = [], serve = 1 + (S.help === S.turn ? 1 : 0);
          for (let i = 0; i < serve && S.queue.length; i++) { const u = S.queue.shift(); if (u.id === 'q5' && S.queue.length) { S.queue.splice(1, 0, u); const v = S.queue.shift(); v.gone = 1; S.served++; ev.push({ t: 'leave', id: v.id }); continue; } u.gone = 1; S.served++; ev.push({ t: 'leave', id: u.id }); }
          S.queue.forEach((u, i) => { const x = FRONT - i; if (u.x !== x || u.y !== Q) { const p = [{ x: u.x, y: u.y }, { x, y: Q }]; u.x = x; u.y = Q; ev.push({ t: 'move', id: u.id, path: p }); } });
          if (S.quietT >= S.turn) return ev;
          const force = (S.cutname ? -1 : 0);
          for (const u of S.units.filter(isC).sort((a, b) => Math.abs(a.y - Q) - Math.abs(b.y - Q))) {
            const d = u.y < Q ? 1 : -1; let y = u.y, moved = 0; while (moved < 2 && y + d !== Q && Core.terr(S, u.x, y + d).cost < 9 && !Core.at(S, u.x, y + d)) { y += d; moved++; }
            if (moved) { const p = []; for (let i = u.y; i !== y + d; i += d) p.push({ x: u.x, y: i }); u.y = y; ev.push({ t: 'move', id: u.id, path: p }); continue; }
            if (y + d === Q) { u.gone = 1; S.broke++; ev.push({ t: 'sound', id: 'skid' }, { t: 'shake', ms: 300 }, { t: 'leave', id: u.id }, { t: 'note', text: `줄이 끊겼다. ${S.broke}/3` }, ...(S.broke === 1 ? Kit.talk('글로리아: 줄이 끊겼어! 세 번 끊기면 물통이 엎어져!') : [])); continue; }
            const w = pAt(S, u.x, y + d); if (!w) continue; let n = 1; while (crowdAt(S, u.x, y - d * n)) n++; n += force + (crowdAt(S, u.x - 1, y) ? 0.5 : 0) + (crowdAt(S, u.x + 1, y) ? 0.5 : 0);
            if (n > hold(S, w)) { const ny = w.y + d; if (ny !== Q && !Core.at(S, w.x, ny) && Core.terr(S, w.x, ny).cost < 9) { const p = [{ x: w.x, y: w.y }, { x: w.x, y: ny }]; w.y = ny; ev.push({ t: 'move', id: w.id, path: p }, { t: 'pop', id: w.id, text: '밀렸다', c: '#FFD9A0' }); u.y = y + d; ev.push({ t: 'move', id: u.id, path: [{ x: u.x, y }, { x: u.x, y: y + d }] }); } else { u.gone = 1; S.broke++; ev.push({ t: 'sound', id: 'skid' }, { t: 'leave', id: u.id }, { t: 'note', text: `줄이 끊겼다. ${S.broke}/3` }); } } else ev.push({ t: 'pop', id: w.id, text: '버텼다!', c: '#CFE6D6' });
          }
          return ev; },
        menu: (S, u) => { const out = [], c = S.units.find(v => isC(v) && Core.dist(u, v) <= 1); if (c && S.queue.length < ROOM) out.push({ id: 'lead', label: '줄 끝으로 안내한다', desc: `줄 ${S.queue.length}/${ROOM}`, ico: 'line' }); if (chain(S, u) && c) out.push({ id: 'brace', label: '함께 버틴다', desc: '옆에 붙은 기체와 힘을 합쳐 이번 턴에 덜 밀린다', ico: 'mend' }); if (u.x >= 13 && Math.abs(u.y - Q) <= 1 && S.help !== S.turn) out.push({ id: 'help', label: '물 나눠 주기를 돕는다', desc: '이번 턴에 한 무리가 더 물을 받는다', ico: 'ladle' }); if (u.id === 'reed' && u.x >= 13 && Math.abs(u.y - 6) <= 2 && !S.cutname) out.push({ id: 'cut', label: '배급표에서 이름을 잘라 낸다', desc: '리드의 이름을 없앤다. 주민들이 덜 밀어붙인다', ico: 't_paper' }); return out; },
        act: (S, u, id) => {
          if (id === 'lead') { const c = S.units.filter(v => isC(v) && Core.dist(u, v) <= 1).sort((a, b) => Math.abs(a.y - Q) - Math.abs(b.y - Q))[0], x = FRONT - S.queue.length, p = [{ x: c.x, y: c.y }, { x, y: Q }]; if (pAt(S, x, Q)) return [{ t: 'note', text: '줄 끝에 우리 기체가 서 있어서 안내할 수 없다' }]; c.kind = 'queue'; c.x = x; c.y = Q; c.name = '줄 선 사람들'; S.queue.push(c); S.led = (S.led || 0) + 1; return [{ t: 'move', id: c.id, path: p }, ...(S.led === 1 ? Kit.talk('조이: 이쪽으로 오세요! 줄을 서면 모두 물을 받을 수 있어요!') : S.led === 5 ? Kit.talk('캐시: 밀지 말고 이리 와! 줄을 서는 게 더 빨라!') : [])]; }
          if (id === 'brace') { u.brace = S.turn; return [{ t: 'pop', id: u.id, text: '함께 버틴다', c: '#FFE9A8' }]; }
          if (id === 'help') { S.help = S.turn; return [{ t: 'sound', id: 'water' }, { t: 'pop', id: u.id, text: '한 무리 더', c: '#CFE3FF' }]; }
          if (id === 'cut') { S.cutname = 1; return [{ t: 'sound', id: 'cloth' }, ...Kit.talk('글로리아: 사령관, 뭐 하는 거야?\n리드: 표에서 내 이름을 잘라 낸다. 그러면 화가 조금 풀릴 거다.\n에코: 효과가 있어! 사람들이 덜 밀어!'), { t: 'note', text: '주민들이 미는 힘이 줄었다' }]; }
          return null; },
        marks: S => S.next.map(([x, side]) => ({ kind: 'warn', x, y: side ? S.h - 1 : 0 })),
        hud: S => [{ k: '물을 받은 무리', v: S.served }, { k: '끊긴 줄', v: `${S.broke}/3` }, { k: '해 질 때까지', v: Math.max(0, 11 - S.turn) }],
        check: S => S.broke >= 3 ? { lose: '줄이 세 번 끊겨서 물통이 엎어졌다' } : S.turn > 10 ? { win: 1 } : null },
    ],
    intro: `
리드: 무기는 쓰지 않는다. 전원, 안전장치를 잠가라.
조이: 저 사람들은 컵밖에 안 들었어요. 목이 말라서 온 거예요.
에코: 급수대 앞의 줄 양쪽에서 몰려와. 줄까지 밀고 들어오지 못하게 막아야 해.
캐시: 기체끼리 옆으로 붙어 서! 그래야 안 밀려!
글로리아: 가까이 온 사람은 줄 끝으로 데려와. 줄에 서면 물을 줄게.
리드: 줄이 세 번 끊기면 물통이 엎어진다. 해가 질 때까지 버틴다!`,
    goal: ['해가 질 때까지 물 받는 줄을 지킨다. 줄이 세 번 끊기면 진다', '무기를 쓰지 않는다. 기체끼리 옆으로 붙어 설수록 덜 밀린다. 가까이 온 주민은 줄 끝으로 안내할 수 있다. 급수대 옆에서 도우면 줄이 빨리 줄어든다. 리드는 급수대 가까이에서 배급표의 이름을 잘라 낼 수 있다'],
    result: S => ({ parts: Math.min(6, Math.floor(S.served / 3)) + (S.cutname ? 2 : 0), note: `물을 받은 무리 ${S.served}`, flags: { cutname: S.cutname ? 'yes' : 'no', cutline: S.cutname ? '네가 표에서 이름을 잘라 내니까 화가 많이 풀렸어. 앞으로도 이름은 빼.' : '표에는 아직 네 이름이 있어. 주민들이 돌로 그 자리를 긁어 놨어. 많이 화난 거야.' } }),
    outro: `
글로리아: 해가 졌어! 줄을 지켰어! 물통도 무사해!
조이: 다친 사람도 없어요. 정말 다행이에요!
윌로우: 나도 아직 물을 못 받았어요. 내가 마지막이네요.`,
  },
});
function plan(S) { const n = S.diff === 'story' ? 2 : S.diff === 'normal' ? 3 : 3 + (S.turn && S.turn % 3 === 0 ? 1 : 0), out = [], X = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]; while (out.length < n) { const x = X[Math.floor(S.r() * X.length)], side = S.r() < 0.5 ? 0 : 1; if (!out.some(o => o[0] === x && o[1] === side)) out.push([x, side]); } return out; }
}
