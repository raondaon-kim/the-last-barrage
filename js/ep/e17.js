// 17화 「겁쟁이의 지도」: 대시가 걸어간 자리가 길이 되고, 포위된 사람들은 그 길로만 빠져나간다. 총소리는 적을 부른다
Kit.add(17, {
  title: '겁쟁이의 지도', en: "The Coward's Map", when: '조약 90년 11월', where: '포위된 골짜기', thumb: 'valley_bare',
  mood: { before: 'night', after: 'field', prep: 'night' },
  before: `
= 조약 90년 11월 2일 : 아군, 골짜기를 완전히 장악함. // 골짜기 안에 604명
~ valley_bare 0 0 1.05 4 2 1.16
<<map 손지도. 노름판에서 판돈으로 걸렸던 것
* 있는 것
마른 개울 | 깊이 무릎
염소 길 | 한 줄로만
개구멍 | 배 나온 사람은 뺄 것
* 없는 것
적, 포대, 고지, 목표
~ 위쪽은 북쪽이 아님. 위쪽은 집임
>>

[대시 l, 리드 r]
중위 대시 몬트로즈의 지도에는 달아날 길만 있었다. 작전 회의에서 돌려 보고 다들 웃었다. 대시도 웃었다. 놀림을 받을 때 같이 웃는 것도 달아나는 방법이었다.

그것이 사흘 전이었다. 지금은 아무도 웃지 않았다.
---
~ valley_bare 4 2 1.16 0 0 1.08
[그랜트 l, 대시 r]
그랜트: 604명입니다. 부상자가 91명. 식량은 하루치를 사흘로 나누면 사흘 있습니다.
대시: 저를 왜 보세요.
그랜트: 다들 중위님을 봅니다.
대시(down): 저는 늘 도망만 쳤는데요.
그랜트: 그래서 봅니다.
---
[대시 l, 엠버 r]
대시는 배가 아프다고 하지 않았다. 엠버가 소매의 단추를 달아 주는 동안 가만히 있었다.

대시: 604명이 도망치는 길은 안 그려 봤어요. 한 명짜리만 그렸지.
엠버: 한 명짜리를 넓히면 되지. 팔 들어.
대시: 제가 앞에 서야 돼요?
엠버: 길을 아는 사람이 너밖에 없잖니.
---
[리드 l, 에코 r]
리드: 싸우면서 나가면 몇 명이야?
에코: 계산 안 해 봤어.
리드: 했잖아.
에코(down): …절반.

그래서 싸우지 않기로 했다. 대시가 앞서 걷고, 걸어간 자리를 길로 삼는다. 총을 쏘면 골짜기가 울린다. 울리면 더 온다. 명령서는 한 줄이었다. "대시를 따라갈 것."

뉴트가 물었다. 금방 끝나느냐고. 처음으로 묻는 말이었다.`,
  after: `
~ ridge 0 0 1.08 4 0 1.02
598명이 나왔다.

[대시 l, 에코 r]
에코가 개울 끝에 서서 세었다. 대시는 옆에 앉아 신발을 벗고 있었다. 발이 엉망이었다.

대시: 몇 명이에요?
에코: 598명.
대시: 여섯 명은요.
에코: 뒤에서 막던 사람들이야.
대시(down): 저는 뒤에서 응원하겠다고 했는데. 늘 그랬는데.

에코는 공책을 찢지 않았다. 대신 연필을 빌려주었다. 여섯 이름을 하나씩 불렀다. 대시가 지도 뒷면에 적었다. 글씨가 큰 사람이라 뒷면이 꽉 찼다.
---
~ parliament_night 0 0 1.05 0 -3 1.12
<<newspaper 헤이븐 타임스
* 598명의 영웅, 귀환
의회 의장 몬트로즈의 아들 대시 몬트로즈 중위가 용감한 돌파를 이끌었다.
~ 사진은 연출된 것임
>>

[몬트로즈 l, 리드 r]
훈장 수여식에 자리가 하나 비었다. 의장은 원고를 들고 서 있었다. "어느 아버지가"라고 시작하는 원고였다. 십 분을 기다리다가 접어서 주머니에 넣었다.

몬트로즈: 그 애가, 그러니까, 다친 데는.
리드(down): 발이요. 걸어서요.
몬트로즈(down): …발.
리드: 의장님이 아버지신 줄 몰랐습니다.
몬트로즈: 그 애도 말하지 않았을 거네.
---
~ soup_shop 0 0 1.04 0 0 1.1
[대시:down l, 바질 r]
대시는 취사장 뒤에 있었다. 훈장이 도착하기 전에 달아난 것이었다. 배가 아프다고 했다. 이번에는 정말 아팠다. 이틀 만에 먹은 국이 뜨거웠다.

바질: 천천히 먹어. 아무도 안 뺏어.
대시(down): 돌파가 아니라 도망이었는데요. 왜 다 돌파라고 써요.
바질: 도망이라고 쓰면 훈장을 못 주니까.
---
~ valley_bare 0 0 1.1 0 0 1.02
^ k17a wide 50 50 1.05
다음 지도를 그릴 때 대시는 종이 아래쪽에 네모를 여섯 개 그렸다. 비워 두었다. 무엇이냐고 묻는 사람에게는 자리가 모자랄까 봐 남겨 두었다고 했다.

병사들이 그 지도를 베꼈다. 한 달 만에 이백 장이 돌았다. 베끼는 사람마다 네모 여섯 개도 함께 베꼈다. 무엇인지 아는 사람은 두 명이었다.`,
  battle: {
    look: 'ridge', ground: 'g17', tree: ['pine', 'pines'], base: ',', music: 'night', item: 'speech',
    map: [
      'RRRttttRRtttt^^^tttRRttt',
      'Rttt^^ttttRRttt^^ttttttt',
      'tt^^rrrttttRttttrrrttt..',
      't^^rrwwwrrtttRtttrrrtt..',
      '^,,rrrwwwrrrtttRRttrr...',
      ',1,,^^rrwwrr^^tttttrr...',
      '11,,^^trrwwrr^^^tttr....',
      ',1,,ttttrrwwwrrrttRr....',
      '^,,trrtttRrrwwwrrttrr...',
      't^^trrrttttRrrwwwrrrtt..',
      'tt^^ttrrtttttrrrwwwrtt..',
      'RtttRtttt^^ttttrrrttttt.',
      'RRRttttRR^^^ttttttRRtttt'],
    party: { must: ['reed', 'echo', 'dash'], pick: ['grant', 'ember', 'newt', 'joy', 'iris', 'basil'], n: 6 },
    foes: [['jackal', 'scout', [6, 1]], ['jackal', 'scout', [6, 11]], ['jackal', 'scout', [13, 5], { ai: 'hold' }], ['ibex', 'ranger', [16, 9], { ai: 'hold' }]],
    hard: [['jackal', 'scout', [17, 3], { ai: 'hold' }]],
    preload: ['folk'],
    setup(S, k) { const d = Kit.get(S, 'dash'); S.trail = [[d.x, d.y]]; S.terr[d.y][d.x] = '_'; S.flags.noise = 0; S.flags.home = 0; S.six = [...Array(6)].map((_, i) => { const u = k.mk(S, 'c' + i, 'none', i === 2 ? 'stretcher' : 'folk', 'n', 0, 6, { hpK: (i === 2 ? 8 : 6.5) * (S.diff === 'hard' ? 1.2 : 1) }); u.name = i === 2 ? '부상자 91명' : ['1중대', '2중대', '', '3중대', '취사반', '후위'][i]; u.pos = -1; u.fx = { ...u.fx, cutP: S.diff === 'hard' ? 35 : 45 }; u.unseen = u.hid = 1; return u; }); },
    rules: [
      Kit.R.keep('dash', '길을 아는 사람이 쓰러졌다'),
      { // 대시가 지나간 칸이 길이 된다. 사람들은 길을 따라 한 턴에 세 칸씩 걷는다
        moved: (S, u, p) => { if (u.id !== 'dash' || !p || !p.length) return []; const cells = []; for (const { x, y } of p) { const j = S.trail.findIndex(c => c[0] === x && c[1] === y), front = Math.max(-1, ...S.six.filter(q => !q.gone && q.hp > 0).map(q => q.pos)); if (j >= 0) { if (j >= front) S.trail.length = j + 1; else S.trail.push([x, y]); } else S.trail.push([x, y]); if (S.terr[y][x] !== '_') { S.terr[y][x] = '_'; cells.push({ x, y }); } } return cells.length ? [{ t: 'terr', cells, sound: 'step' }, ...(Kit.once(S, 'd1') ? Kit.talk('대시: 제가 밟은 데만 밟으세요. 옆은 저도 모릅니다.') : [])] : []; },
        before: S => { const ev = []; for (const q of S.six) { if (q.gone || q.hp <= 0) continue; const s0 = q.pos; let n = 3; const path = []; if (q.pos < 0) { const c = S.trail[0]; if (Core.at(S, c[0], c[1])) break; q.pos = 0; q.x = c[0]; q.y = c[1]; q.unseen = q.hid = 0; S.units.push(q); n = 2; } path.push({ x: q.x, y: q.y });
          while (n-- > 0 && q.pos + 1 < S.trail.length) { const [x, y] = S.trail[q.pos + 1], o = Core.at(S, x, y); if (o && o.side !== 'p') break; if (o) { const f = Kit.free(S, x, y, 5), from = { x: o.x, y: o.y }; if (o.id === 'dash' && S.trail[S.trail.length - 1][0] < S.w - 1) break; o.x = f.x; o.y = f.y; ev.push({ t: 'shift', id: o.id, from }); } q.pos++; q.x = x; q.y = y; path.push({ x, y }); if (x >= S.w - 1) break; }
          if (path.length > 1) ev.push({ t: 'move', id: q.id, path }); if (q.x >= S.w - 1) { q.gone = 1; S.flags.home++; ev.push({ t: 'leave', id: q.id }, ...Kit.talk(['*에코: 1중대 나갔어. 118명.', '*에코: 2중대. 120명.', '조이: 부상자 91명이요! 한 명도 안 떨어뜨렸어요!', '*에코: 3중대. 119명.', '바질: 솥도 갖고 나왔다. 솥이 제일 무거웠어.', '*에코: 후위까지. …다 나갔어.'][S.flags.home - 1] || '')); } if (s0 < 0) break; } return ev; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.side === 'e') { S.flags.noise++; if (S.flags.noise % (S.diff === 'story' ? 3 : 2) === 0) { const [x, y] = [[8, 0], [5, 12], [14, 0], [13, 12]][S.flags.noise % 4], u = Kit.R && Battles[17].foe(S, [S.flags.noise > 4 ? 'wolverine' : 'jackal', S.flags.noise > 4 ? 'nighter' : 'scout', [x, y], {}]); ev.push({ t: 'look', id: u.id }, ...(Kit.once(S, 'n1') ? Kit.talk('*에코: 총소리 듣고 더 와. 잡을수록 늘어.\n대시: 그러니까 도망치자니까요.') : [])); } } else if (S.six.includes(d)) S.flags.lostOne = 1; } return ev; },
        marks: S => { const m = []; for (let y = 2; y <= 11; y++) if (Core.terr(S, S.w - 1, y).cost < 9) m.push({ kind: 'exit', x: S.w - 1, y }); if (S.trail.length > 1) m.push({ kind: 'path', path: S.trail }); return m; },
        hud: S => [{ k: '나간 무리', v: `${S.flags.home}/6` }, { k: '총소리', v: S.flags.noise }],
        check: S => S.flags.lostOne ? { lose: '함께 나가던 사람들을 잃었다' } : S.flags.home >= 6 ? { win: 1 } : S.turn > 16 ? { lose: '골짜기 입구가 닫혔다' } : null },
      Kit.R.waves({ 3: { foes: [['jackal', 'scout', [0, 2]], ['jackal', 'scout', [0, 10]]], opt: 1, say: `*카르덴 정찰병: 없어졌다! 골짜기가 비었어!\n뉴트: 들켰어요! 금방 들켰어요!` }, 6: { foes: [['wolverine', 'nighter', [1, 5]], ['jackal', 'scout', [10, 0]]], opt: 1 }, 9: { foes: [['wolverine', 'nighter', [3, 8]], ['ibex', 'ranger', [15, 0]]], opt: 1, say: `대시: 다 왔어요. 저기 개구멍만 지나면 돼요. 배 나온 사람 없죠?\n바질: …있는데.` } }),
    ],
    intro: `
대시: 제가 걸은 자리만 길이에요. 따라오는 사람은 604명이고요. …저 진짜 배 아픈데.
리드: 업어 줄까?
대시: 아뇨. 걸을게요.
에코: 쏘면 울려. 울리면 더 와. 되도록 쏘지 마.`,
    goal: ['대시가 길을 내고, 여섯 무리가 모두 빠져나간다', '대시가 걸은 칸이 길이 된다. 적을 둘 물리칠 때마다 하나가 더 온다'],
    result: S => ({ parts: S.flags.noise <= 4 ? 5 : 0, note: `총소리 ${S.flags.noise}번. 598명이 나왔다` }),
    outro: `*에코: 끝까지 나왔어. 개울 건너로 와.\n대시: 아직 뒤에 있어요. 여섯 명. 뒤에서 막아 준다고 했던 사람들이요.\n리드: 내가 갈게.\n*에코: …리드. 응답이 없어. 여섯 명 다.`,
  },
});
