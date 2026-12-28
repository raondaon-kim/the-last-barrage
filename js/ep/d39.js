// 둑 39화 「물표」: 총을 쓰지 않는다. 밀려오는 사람들 앞에 어깨를 걸고 선다. 이어 선 기체가 많을수록 안 밀린다
{
const Q = 5, FRONT = 14, ROOM = 12, isC = u => u.kind === 'crowd' && !u.gone;
const crowdAt = (S, x, y) => S.units.find(u => isC(u) && u.x === x && u.y === y), pAt = (S, x, y) => S.units.find(u => u.side === 'p' && Core.alive(u) && u.x === x && u.y === y);
const chain = (S, u) => { let n = 0; for (const d of [-1, 1]) for (let i = 1; i <= 3; i++) { if (pAt(S, u.x + d * i, u.y)) n++; else break; } return n; };
const hold = (S, u) => 1 + chain(S, u) * 0.5 + (u.size === 'L' ? 1 : 0) + (u.brace === S.turn ? 1 : 0);
Kit.add('d39', {
  title: '물표', en: 'Water Cards', when: '조약 98년 1월', where: '점령지 드라이웰', thumb: 'dry_wells',
  mood: { before: 'wind', after: 'elegy', prep: 'wind' },
  before: `
= 조약 98년 1월 12일 : 점령지 드라이웰, 급수 원활. 1인당 배급량 증가. // 반 컵. 늘어난 것은 맞음
~ dry_wells 0 0 1.05 4 0 1.12
<<ticket 물 배급표
**헤이븐 사령관 리드 위트록**
어른 | 두 컵 반
아이 | 두 컵
젖먹이 어머니 | 세 컵
~ 잃어버리면 다시 드리지 않습니다
>>

[글로리아 l, 리드 r]
글로리아는 물을 나누고 있었다. 저울처럼 정확한 손은 그대로였다. 훈장은 달지 않았다. 헤이븐 급료를 받는 배급관이었다.

글로리아: 두 해 전에는 한 컵 반이었어. 케인이 그렇게 정했지. 똑같이.
리드: 지금은 한 컵이 많습니다.
글로리아: 그렇지. 그런데 그때는 아무도 돌을 안 던졌거든.
리드: 뭐가 부족합니까?
글로리아: 컵 때문이 아니야. 이름 때문이지. 물 마실 때마다 당신 이름을 읽어야 되잖아.
---
~ sick_village 0 0 1.05 4 0 1.12
[스카이 l, 리드 r]
스카이는 기술 소위가 되어 있었다. 천막 안에 솔트셀 하나를 뒤집어 놓았다. 전기를 만드는 상자였다. 거꾸로 돌리니까 소금물이 들어가서 맹물이 나왔다. 하루에 한 컵이었다.

스카이: 한 컵이요. 그런데 작은 전지라서 그래요. 심장 하나를 물리면 골짜기 하나예요. 계산해 봤어요. 93퍼센트요.
리드(down): …심장은 다 전선에 있습니다.
스카이: 하나만요. 하나면 돼요.
리드: 보고서로 올려 주십시오, 데일 소위. 확인하겠습니다.
---
~ dry_wells 4 0 1.12 0 0 1.05
[윌로우 l, 스카이 r]
이튿날 윌로우가 왔다. 여든한 살이었다. 올드라이트에서 버스를 네 번 갈아탔다. 천막 앞에 서서 솔트셀을 보고, 기름 묻은 손녀를 보고, 소위 계급장을 보았다.

윌로우: 도서관이 크구나.
스카이(down): …할머니.
윌로우: 책이 많이 무겁지. 손이 다 텄네.

윌로우는 물을 달라고 하지 않았다. 배급소의 줄을 보더니 맨 끝으로 갔다. 여든일곱 번째였다.`,
  after: `
~ dry_wells 0 0 1.05 4 0 1.12 dusk
해가 질 때까지 줄은 서 있었다. {cutline}

^ d39a wide 50 50 1.03
[윌로우 l]
윌로우의 이야기는 아직 끝나지 않았다. 앞뒤로 백 명쯤이 듣고 있었다.

윌로우(down): 비어 있는 포구라고 했어요. 저는 열여섯이었고, 펌프를 켜는 일이었어요. 이틀째 밤에 창문에 불이 켜져 있는 걸 봤어요. 여섯 집이요. 저는 손잡이를 잡고 있었고요.
윌로우(down): 놓으면 되는 거였어요. 아무도 안 봤으니까, 놓아도 아무도 몰랐을 거예요. 저는 그래서 안 놓았어요. 아무도 안 봐서요.

[캐시:down r]
캐시가 줄 바깥에 서 있었다. 물차에 기대어 등을 돌리고 있었다. 하버스엔드가 고향이었다. 여섯 집 가운데 하나가 캐시의 할머니 집이었다.
---
[글로리아 l, 윌로우 r]
윌로우의 차례가 왔다. 글로리아가 두 컵 반을 담았다. 윌로우는 받아서 돌아섰다. 뒤에 아이가 서 있었다. 표가 없는 아이였다.

윌로우: 얘. 물은 있니?

아이가 고개를 저었다. 윌로우는 컵을 주었다. 다 마실 때까지 옆에 서 있다가 빈 컵을 받아서 글로리아에게 돌려주었다.

글로리아: 할머니는요?
윌로우(down): 저는 많이 썼어요. 젊을 때.
---
~ sick_village 0 0 1.05 3 0 1.1 night slow
[스카이 l]
윌로우는 스카이의 침대에서 잤다. 스카이는 바닥에 누웠다. 할머니가 손을 내려서 잡았다. 귀가 밝은 사람이라 숨소리를 세다가 잠이 들었다. 새벽에 깼을 때는 세던 소리가 없었다.

[스카이:down l, 조이 r]
조이가 와서 손목을 잡았다. 오래 잡고 있었다.

조이(down): 주무시다가요. 아픈 데는 없으셨어요. 이건 진짜예요.
스카이(down): 네. …들었어요. 저는 다 들려서.
---
~ hq_office 0 0 1.05 4 0 1.12
[]
그날 오후에 스카이의 보고서가 돌아왔다.

<<verdict 제안서 처리 결과
제목 | 솔트셀 역구동에 의한 담수 생산
판정 | 유망함. **군사 기밀로 지정**
이후 | 관련 자료 일체를 사령부로 옮길 것
~ 승인 리드 위트록
>>

[에코 l, 리드 r]
에코: 네 서명이야.
리드(down): 하루에 삼백 장이야. …확인하겠습니다.
에코(down): 나한테 왜 존댓말이야.
---
^ d39b wide 50 50 1.03
[]
스카이의 천막에는 컵이 하나 남아 있었다. 그날 만든 맹물이었다. 할머니한테 드리려고 받아 둔 것이었다.

스카이는 컵을 들고 열한 번째 우물로 갔다. 재작년에 마른 우물이었다. 뚜껑을 열고, 귀를 대고, 컵을 기울였다. 바닥이 깊었다. 소리가 날 때까지 오래 걸렸다.`,
  battle: {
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
      for (let i = 0; i < 6; i++) { const u = k.spawn(S, 'q' + i, 'none', 'folk', 'n', FRONT - i, Q, {}); u.name = i === 5 ? '윌로우가 선 데' : '줄 선 사람들'; u.calm = 1; u.x = FRONT - i; u.y = Q; u.kind = 'queue'; S.queue.push(u); }
      const g = k.spawn(S, 'gloria', 'none', 'watercart', 'n', 15, Q, {}); g.name = '글로리아의 배급대'; g.calm = 1; g.x = 15; g.y = Q;
      const s = k.spawn(S, 'skye', 'skye', 'plover', 'p', 12, 4, {}); s.guest = 1; S.next = plan(S);
    },
    rules: [
      { turn: (S, k) => {
          const ev = [];
          for (const [x, side] of S.next) { const y = side ? S.h - 1 : 0; if (Core.at(S, x, y)) continue; const u = k.spawn(S, 'c' + (++S.n), 'none', 'folk', 'n', x, y, {}); u.x = x; u.y = y; u.name = '빈 컵을 든 사람들'; u.calm = 1; u.kind = 'crowd'; }
          S.next = S.turn < 9 ? plan(S) : [];
          if (S.turn === 1) ev.push(...Kit.talk('*목소리: 반 컵 더 준다고 이름을 붙여?\n*목소리: 우리 물이야! 원래 우리 물이라고!\n에코: 총 든 사람 없어. 컵만 들었어.'));
          if (S.turn === 3) ev.push(...Kit.talk('스카이: 발소리가 들려요. 다음에 어디로 오는지 땅에 표시할게요.\n리드: 어깨를 걸어요. 혼자 서면 밀립니다. 셋이 이어 서면 안 밀려요.'));
          if (S.turn === 6) { S.quietT = 7; ev.push(...Kit.talk('윌로우: 저기, 저는 윌로우 데일이에요. 여든한 살이고요. 열여섯에 포구를 하나 말렸어요. 하버스엔드라고, 아시는 분 계세요?\n*목소리: …뭐라고? 할머니가?\n윌로우: 이야기가 좀 길어요. 줄도 기니까 괜찮죠?\n캐시(down): …'), { t: 'note', text: '사람들이 이야기를 듣느라 두 턴 동안 멈춰 선다' }); }
          if (S.turn === 9) ev.push(...Kit.talk('글로리아: 물통 네 개 남았어. 오늘 줄 사람은 다 줄 수 있어. 안 밀치면.'));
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
            if (y + d === Q) { u.gone = 1; S.broke++; ev.push({ t: 'sound', id: 'skid' }, { t: 'shake', ms: 300 }, { t: 'leave', id: u.id }, { t: 'note', text: `줄이 끊겼다. ${S.broke}/3` }, ...(S.broke === 1 ? Kit.talk('글로리아: 줄! 줄 서! 엎지르면 아무도 못 마셔!') : [])); continue; }
            const w = pAt(S, u.x, y + d); if (!w) continue; let n = 1; while (crowdAt(S, u.x, y - d * n)) n++; n += force + (crowdAt(S, u.x - 1, y) ? 0.5 : 0) + (crowdAt(S, u.x + 1, y) ? 0.5 : 0);
            if (n > hold(S, w)) { const ny = w.y + d; if (ny !== Q && !Core.at(S, w.x, ny) && Core.terr(S, w.x, ny).cost < 9) { const p = [{ x: w.x, y: w.y }, { x: w.x, y: ny }]; w.y = ny; ev.push({ t: 'move', id: w.id, path: p }, { t: 'pop', id: w.id, text: '밀렸다', c: '#FFD9A0' }); u.y = y + d; ev.push({ t: 'move', id: u.id, path: [{ x: u.x, y }, { x: u.x, y: y + d }] }); } else { u.gone = 1; S.broke++; ev.push({ t: 'sound', id: 'skid' }, { t: 'leave', id: u.id }, { t: 'note', text: `줄이 끊겼다. ${S.broke}/3` }); } } else ev.push({ t: 'pop', id: w.id, text: '버텼다', c: '#CFE6D6' });
          }
          return ev; },
        menu: (S, u) => { const out = [], c = S.units.find(v => isC(v) && Core.dist(u, v) <= 1); if (c && S.queue.length < ROOM) out.push({ id: 'lead', label: '줄 끝으로 안내한다', desc: `줄 ${S.queue.length}/${ROOM}`, ico: 'line' }); if (chain(S, u) && c) out.push({ id: 'brace', label: '어깨를 건다', desc: '이번에 밀려오는 힘을 한 번 더 버틴다', ico: 'mend' }); if (u.x >= 13 && Math.abs(u.y - Q) <= 1 && S.help !== S.turn) out.push({ id: 'help', label: '배급을 거든다', desc: '이번 턴에 한 무리를 더 보낸다', ico: 'ladle' }); if (u.id === 'reed' && u.x >= 13 && Math.abs(u.y - 6) <= 2 && !S.cutname) out.push({ id: 'cut', label: '배급표에서 이름을 잘라 낸다', desc: '맨 위의 한 줄', ico: 't_paper' }); return out; },
        act: (S, u, id) => {
          if (id === 'lead') { const c = S.units.filter(v => isC(v) && Core.dist(u, v) <= 1).sort((a, b) => Math.abs(a.y - Q) - Math.abs(b.y - Q))[0], x = FRONT - S.queue.length, p = [{ x: c.x, y: c.y }, { x, y: Q }]; if (pAt(S, x, Q)) return [{ t: 'note', text: '줄 끝에 우리 기체가 서 있다' }]; c.kind = 'queue'; c.x = x; c.y = Q; c.name = '줄 선 사람들'; S.queue.push(c); S.led = (S.led || 0) + 1; return [{ t: 'move', id: c.id, path: p }, ...(S.led === 1 ? Kit.talk('조이: 이쪽이에요! 줄 끝은 여기! 새치기하면 주사 놔요!') : S.led === 5 ? Kit.talk('캐시: 표 없는 사람? 이리 와. …됐어. 돈 안 받아. 빨리 서기나 해.') : [])]; }
          if (id === 'brace') { u.brace = S.turn; return [{ t: 'pop', id: u.id, text: '어깨', c: '#FFE9A8' }]; }
          if (id === 'help') { S.help = S.turn; return [{ t: 'sound', id: 'water' }, { t: 'pop', id: u.id, text: '한 무리 더', c: '#CFE3FF' }]; }
          if (id === 'cut') { S.cutname = 1; return [{ t: 'sound', id: 'cloth' }, ...Kit.talk('글로리아: 뭐 하는 거야?\n리드: 읽지 않아도 되게요.\n글로리아: …가위가 녹슬었어. 이쪽 거 써.\n에코: 앞줄이 조용해졌어.'), { t: 'note', text: '밀려오는 힘이 줄었다' }]; }
          return null; },
        marks: S => S.next.map(([x, side]) => ({ kind: 'warn', x, y: side ? S.h - 1 : 0 })),
        hud: S => [{ k: '물을 받은 무리', v: S.served }, { k: '끊긴 줄', v: `${S.broke}/3` }, { k: '해 질 때까지', v: Math.max(0, 11 - S.turn) }],
        check: S => S.broke >= 3 ? { lose: '줄이 무너졌다. 물통이 엎어졌다' } : S.turn > 10 ? { win: 1 } : null },
    ],
    intro: `
리드: 무기는 쓰지 않습니다. 안전장치를 확인하십시오. 두 번이요.
조이: 저 사람들, 컵밖에 안 들었어요.
리드: 압니다. 줄만 지킵니다.`,
    goal: ['해가 질 때까지 줄을 지킨다', '무기를 쓰지 않는다. 옆으로 나란히 붙어 설수록 덜 밀린다. 곁의 사람들을 줄 끝으로 안내할 수 있고, 배급대 옆에서 거들면 줄이 빨리 준다. 줄이 세 번 끊기면 진다'],
    result: S => ({ parts: Math.min(6, Math.floor(S.served / 3)) + (S.cutname ? 2 : 0), note: `물을 받은 무리 ${S.served}`, flags: { cutname: S.cutname ? 'yes' : 'no', cutline: S.cutname ? '배급표의 맨 위가 잘려 있었다. 가위 자국이 비뚤었다. 사람들은 그 밑만 읽었다.' : '배급표의 맨 위에는 이름이 그대로 있었다. 누가 돌로 그 자리만 긁어 놓았다.' } }),
    outro: `글로리아: 끝. 오늘은 아무도 빈 컵으로…\n윌로우: 아직 한 사람 남았어요. 저요.`,
  },
});
function plan(S) { const n = S.diff === 'story' ? 2 : S.diff === 'normal' ? 3 : 3 + (S.turn && S.turn % 3 === 0 ? 1 : 0), out = [], X = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]; while (out.length < n) { const x = X[Math.floor(S.r() * X.length)], side = S.r() < 0.5 ? 0 : 1; if (!out.some(o => o[0] === x && o[1] === side)) out.push([x, side]); } return out; }
}
