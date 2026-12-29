// 17화 「겁쟁이의 지도」: 대시가 걸어간 칸이 길이 되고, 포위된 사람들이 그 길로 빠져나간다. 적을 쓰러뜨리면 총소리를 듣고 적이 더 온다
Kit.add(17, {
  title: '겁쟁이의 지도', en: "The Coward's Map", when: '조약 90년 11월', where: '포위된 골짜기', thumb: 'valley_bare',
  mood: { before: 'night', after: 'field', prep: 'night' },
  before: `
@상황
+ 지난 이야기 | 빅타이드가 벨모어의 시민들을 죽였다. 탤리는 부대를 떠나 고향 올드라이트로 돌아갔다.
+ 지금 | 리드의 부대 604명이 산속 골짜기에서 카르덴군에게 포위됐다. 식량은 3일 치다.
+ 할 일 | 도망갈 길을 아는 정찰병 대시를 앞세워, 싸우지 않고 빠져나간다.
~ valley_bare 0 0 1.05 4 2 1.16
@곳 포위된 골짜기 | 밤
[그랜트 l, 리드 r]
그랜트: 대위님, 골짜기 입구가 막혔습니다. 우리 604명이 모두 갇혔습니다.
리드: 제가 물어봤을 때, 본부는 이 골짜기가 비어 있다고 했는데요.
그랜트: 본부가 틀렸습니다. 카르덴군이 숨어서 기다리고 있었습니다.
리드: 부상자들도 있죠?
그랜트: 91명입니다. 빨리 병원으로 옮겨야 합니다.
리드: 본부에서 구하러 올 수는 없대요?
그랜트: 길이 막혀서 못 온다고 합니다. 식량은 3일이면 떨어집니다.
---
[에코 l, 리드 r]
리드: 싸우면서 뚫고 나가면 어떻게 돼?
에코: 적이 너무 많아. 절반은 죽을 거야.
리드: 300명이 죽는다고? 그건 안 돼. 싸우지 않고 나갈 방법을 찾자.
---
[대시 l, 리드 r]
리드: 대시, 네가 그린 지도 좀 보여 줘. 회의 때 다들 비웃었던 거.
대시: 이거요? 적이 어디 있는지는 없어요. 도망갈 길만 그렸습니다.
리드: 지금 필요한 게 그거야. 이 골짜기에서 나가는 길도 있어?
대시: 있습니다. 개울을 따라가다가 산길로 빠지면 동쪽으로 나갈 수 있어요.
대시(down): 그런데 저 혼자 도망가려고 그린 길이에요. 604명은 생각도 못 했습니다.
---
[그랜트 l, 대시 r]
그랜트: 대시 중위님, 앞장서 주십시오. 다들 중위님만 보고 있습니다.
대시(down): 왜 저예요? 저는 맨날 도망만 쳤는데요.
그랜트: 그래서 부탁드리는 겁니다. 도망가는 길은 중위님이 제일 잘 아십니다.
---
[엠버 l, 대시 r]
대시(down): 엠버 씨, 저 무서워요. 제가 길을 틀리면 다 죽잖아요.
엠버: 한 걸음씩만 가. 뒤는 우리가 지켜 줄게.
대시: …네. 오늘은 배 아프다고 안 하겠습니다.
---
[뉴트 l, 대시 c, 리드 r]
리드: 대시가 맨 앞에서 걷는다. 나머지는 여섯 무리로 나눠서 그 길만 따라간다.
리드: 되도록 싸우지 마라. 총소리가 나면 적이 더 몰려온다.
뉴트: 적이 뒤에서 쫓아오면요?
리드: 병사 6명이 뒤를 막겠다고 나섰어. 우리가 나가면 바로 따라올 거야.
대시: 갑시다. 제가 아는 길 중에 제일 좋은 길로 안내하겠습니다!`,
  after: `
~ ridge 0 0 1.08 4 0 1.02
@곳 골짜기 밖 언덕 | 아침
[에코 l, 대시 r]
에코: 598명이 나왔어. 부상자들도 모두 살았어.
대시: 604명이었잖아요. 나머지 6명은요?
에코(down): 뒤에서 적을 막던 사람들이야. 모두 죽었어.
대시(down): 제가 길을 더 빨리 찾았으면 그 사람들도 살았을까요?
에코: 아니야. 네가 없었으면 300명이 죽었어.
대시(down): …그 6명 이름을 가르쳐 주세요. 제 지도 뒤에 적어 두고 싶어요.
에코: 응. 한 명씩 불러 줄게.
---
~ parliament_night 0 0 1.05 0 -3 1.12
@곳 수도 헤이븐포트, 의사당 | 훈장 수여식 날 밤
[몬트로즈 l, 리드 r]
리드: 의장님, 대시 중위가 아직 안 왔습니다. 오늘 훈장을 받을 사람인데요.
몬트로즈: 기다리지 않으셔도 됩니다. 그 애는 안 올 겁니다. 제 아들은 제가 압니다.
리드: 아들이요? 대시가 의장님 아들입니까?
몬트로즈(down): 그 애가 말하지 않았군요. 의장의 아들이라고 불리는 것을 싫어합니다.
몬트로즈(down): 대위, 하나만 묻겠습니다. 그 애가 다친 데는 없습니까?
리드: 발이 많이 까졌습니다. 우리를 이끌고 밤새 맨 앞에서 걸었습니다.
몬트로즈(down): …이 연설문을 맡아 주십시오. 오늘 아들 앞에서 읽으려고 쓴 것입니다.
---
~ soup_shop 0 0 1.04 0 0 1.1
@곳 부대 취사장 | 같은 시각
[대시:down l, 바질 r]
바질: 훈장 받으러 안 가고 왜 여기 있어?
대시(down): 신문에 제가 용감하게 적을 뚫었다고 나왔어요. 저는 그냥 도망친 건데요.
바질: 도망쳤다고 쓰면 훈장을 못 주니까 그렇게 쓴 거지.
대시(down): 6명이 죽었는데 저만 어떻게 훈장을 받아요.
바질: 받기 싫으면 안 받아도 돼. 국 식는다. 천천히 먹어.
---
~ valley_bare 0 0 1.1 0 0 1.02
@곳 전선의 야영지 | 한 달 뒤
^ k17a wide 50 50 1.05
[에코 l, 대시 r]
에코: 새로 그린 지도네. 아래쪽 빈칸 6개는 뭐야?
대시: 골짜기에서 죽은 6명의 자리예요. 잊지 않으려고 지도마다 그려 넣을 거예요.
에코: 병사들이 네 지도를 베끼고 있어. 벌써 200장이나 돌았대.
대시: 도망갈 길을 알면 덜 무섭거든요. 저도 그래서 그리기 시작했어요.
---
[리드 l, 대시 r]
리드: 대시, 부대가 또 자리를 옮겨. 이번에도 길을 부탁해.
대시: 네. 나갈 길부터 찾아 놓고 들어가겠습니다!`,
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
    setup(S, k) { const d = Kit.get(S, 'dash'); S.trail = [[d.x, d.y]]; S.terr[d.y][d.x] = '_'; S.flags.noise = 0; S.flags.home = 0; S.six = [...Array(6)].map((_, i) => { const u = k.mk(S, 'c' + i, 'none', i === 2 ? 'stretcher' : 'folk', 'n', 0, 6, { hpK: (i === 2 ? 8 : 6.5) * (S.diff === 'hard' ? 1.2 : 1) }); u.name = i === 2 ? '부상자들' : ['1중대', '2중대', '', '3중대', '취사반', '4중대'][i]; u.pos = -1; u.fx = { ...u.fx, cutP: S.diff === 'hard' ? 35 : 45 }; u.unseen = u.hid = 1; return u; }); },
    rules: [
      Kit.R.keep('dash', '길을 아는 대시가 쓰러졌다'),
      { // 대시가 지나간 칸이 길이 된다. 사람들은 길을 따라 한 턴에 세 칸씩 걷는다
        moved: (S, u, p) => { if (u.id !== 'dash' || !p || !p.length) return []; const cells = []; for (const { x, y } of p) { const j = S.trail.findIndex(c => c[0] === x && c[1] === y), front = Math.max(-1, ...S.six.filter(q => !q.gone && q.hp > 0).map(q => q.pos)); if (j >= 0) { if (j >= front) S.trail.length = j + 1; else S.trail.push([x, y]); } else S.trail.push([x, y]); if (S.terr[y][x] !== '_') { S.terr[y][x] = '_'; cells.push({ x, y }); } } return cells.length ? [{ t: 'terr', cells, sound: 'step' }, ...(Kit.once(S, 'd1') ? Kit.talk('대시: 제가 걸어간 칸만 안전합니다! 모두 이 길로만 따라오세요!') : [])] : []; },
        before: S => { const ev = []; for (const q of S.six) { if (q.gone || q.hp <= 0) continue; const s0 = q.pos; let n = 3; const path = []; if (q.pos < 0) { const c = S.trail[0]; if (Core.at(S, c[0], c[1])) break; q.pos = 0; q.x = c[0]; q.y = c[1]; q.unseen = q.hid = 0; S.units.push(q); n = 2; } path.push({ x: q.x, y: q.y });
          while (n-- > 0 && q.pos + 1 < S.trail.length) { const [x, y] = S.trail[q.pos + 1], o = Core.at(S, x, y); if (o && o.side !== 'p') break; if (o) { const f = Kit.free(S, x, y, 5), from = { x: o.x, y: o.y }; if (o.id === 'dash' && S.trail[S.trail.length - 1][0] < S.w - 1) break; o.x = f.x; o.y = f.y; ev.push({ t: 'shift', id: o.id, from }); } q.pos++; q.x = x; q.y = y; path.push({ x, y }); if (x >= S.w - 1) break; }
          if (path.length > 1) ev.push({ t: 'move', id: q.id, path }); if (q.x >= S.w - 1) { q.gone = 1; S.flags.home++; ev.push({ t: 'leave', id: q.id }, ...Kit.talk(['*에코: 1중대가 나갔어! 이제 다섯 무리 남았어.', '*에코: 2중대도 나갔어! 다음은 부상자들이야.', '조이: 부상자들도 다 나왔어요! 세 무리 남았어요!', '*에코: 3중대가 나갔어! 두 무리 남았어.', '바질: 취사반도 나왔다! 한 무리만 더 오면 돼!', '*에코: 4중대까지 여섯 무리가 모두 나갔어!'][S.flags.home - 1] || '')); } if (s0 < 0) break; } return ev; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.side === 'e') { S.flags.noise++; if (S.flags.noise % (S.diff === 'story' ? 3 : 2) === 0) { const [x, y] = [[8, 0], [5, 12], [14, 0], [13, 12]][S.flags.noise % 4], u = Kit.R && Battles[17].foe(S, [S.flags.noise > 4 ? 'wolverine' : 'jackal', S.flags.noise > 4 ? 'nighter' : 'scout', [x, y], {}]); ev.push({ t: 'look', id: u.id }, ...(Kit.once(S, 'n1') ? Kit.talk('*에코: 총소리를 듣고 적이 더 왔어. 쓰러뜨릴수록 늘어나.\n대시: 그러니까 싸우지 말고 도망가자니까요!') : [])); } } else if (S.six.includes(d)) S.flags.lostOne = 1; } return ev; },
        marks: S => { const m = []; for (let y = 2; y <= 11; y++) if (Core.terr(S, S.w - 1, y).cost < 9) m.push({ kind: 'exit', x: S.w - 1, y }); if (S.trail.length > 1) m.push({ kind: 'path', path: S.trail }); return m; },
        hud: S => [{ k: '나간 무리', v: `${S.flags.home}/6` }, { k: '쓰러뜨린 적', v: S.flags.noise }],
        check: S => S.flags.lostOne ? { lose: '함께 나가던 사람들을 잃었다' } : S.flags.home >= 6 ? { win: 1 } : S.turn > 16 ? { lose: '시간이 지나 적이 나가는 길을 막았다' } : null },
      Kit.R.waves({ 3: { foes: [['jackal', 'scout', [0, 2]], ['jackal', 'scout', [0, 10]]], opt: 1, say: `*카르덴 정찰병: 헤이븐군이 도망간다! 뒤쫓아라!\n뉴트: 들켰어요! 적이 뒤에서 쫓아와요!` }, 6: { foes: [['wolverine', 'nighter', [1, 5]], ['jackal', 'scout', [10, 0]]], opt: 1 }, 9: { foes: [['wolverine', 'nighter', [3, 8]], ['ibex', 'ranger', [15, 0]]], opt: 1, say: `에코: 적이 또 와. 사람들 쪽으로 못 가게 막아.\n대시: 동쪽 끝까지만 가면 돼요! 조금만 더 힘내세요!` } }),
    ],
    intro: `
대시: 제가 걸어간 칸이 길이 됩니다. 사람들은 그 길로만 따라와요.
에코: 여섯 무리가 뒤따라가. 한 무리라도 쓰러지면 안 돼.
에코: 적을 쓰러뜨리면 총소리를 듣고 더 몰려와. 길을 막는 적만 상대해.
대시: 16턴 안에 모두 동쪽 끝으로 나가야 합니다!
리드: 대시를 지켜! 대시가 쓰러지면 아무도 못 나간다!`,
    goal: ['16턴 안에 여섯 무리를 모두 동쪽 끝으로 내보낸다', '대시가 걸어간 칸이 길이 된다. 적을 쓰러뜨릴수록 적이 더 온다'],
    result: S => ({ parts: S.flags.noise <= 4 ? 5 : 0, note: `적 ${S.flags.noise}대를 쓰러뜨렸다. 598명이 골짜기를 나왔다` }),
    outro: `
*에코: 여섯 무리가 모두 나왔어. 성공이야!
대시: 아직이에요! 뒤에서 적을 막아 주던 6명이 안 왔어요!
리드: 내가 데리러 갈게!
*에코: …리드. 무전을 계속 불러도 대답이 없어. 6명 다.`,
  },
});
