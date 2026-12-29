// 27화 「두 번째 아침」: 3화와 같은 지도, 같은 자리. 이번에는 우리가 선 칸으로 포탄이 온다. 마을에서 나가야 마을이 산다
Kit.add(27, {
  title: '두 번째 아침', en: 'The Second Morning', when: '조약 95년 6월', where: '올드라이트', thumb: 'oldlight_dark',
  mood: { before: 'field', after: 'title', prep: 'field' },
  before: `
= 조약 95년 6월 11일 : 동부 곡창 지대, 이상 없음. // 사흘째 같은 발표
~ oldlight_dark 0 0 1.05 5 0 1.12 night
02시 10분. 리드는 등대 서랍에서 종이 한 장을 꺼내 왔다. 여덟 해 전의 작전도였다. 뒷면에는 영수증이 붙어 있던 자국이 있었다.

<<plan 올드라이트 방어. 조약 87년 5월
* 노란 기체 | 등대 앞 네거리
* 헤론 | 창고 옆
* 거스 | 헛간. 문이 안 열리면 그냥 나올 것
* 탤리 | 등대 (에이머스가 반대함)
~ 결과: 막았음. 보리 조금 누움
>>

[리드 l, 에코 r]
리드(down): 같은 길로 오고 있어. 같은 시각이고. 그때는 막았잖아.
에코(down): 그때는 셋이었어.
리드: 지금은 우리가 더 많아.
에코: 저쪽도.
---
[콜트 l, 뉴트 r]
콜트는 열아홉이었다. 파일드라이버의 의자가 이제 맞았다. 아직 아무도 타도 된다고 하지 않았다. 콜트는 의자를 닦고 있었다.

콜트(down): 저기, 대장. 저는 어디 서요?
리드: 할머니들 옆에.
콜트: 그건 여덟 해 전 자리인데요.

뉴트는 중사였다. 신병 다섯을 데리고 있었다. 금방 끝난대, 하고 신병들에게 말했다. 끝에 붙이던 느낌표가 없어졌다.
---
~ duck_pond 0 0 1.1 3 0 1.05 night
[체이스 l, 리드 r]
체이스가 전보를 들고 왔다. 받은 지 한 시간이 지난 것이었다.

<<wire 참모본부. 01시 05분
올드라이트를 사수할 것. 물러서는 것은 허락하지 않음.
~ 참모총장 웨이트
>>

체이스: 나는 지금 이걸 못 받았어. 비가 와서.
리드: 비 안 오는데.
체이스: 그럼 바람이 불었겠지. 안 그래? …정하는 건 너야, 위트록 소령.

[오토 l, 스카이 r]
연못가에서 오토가 삽을 닦고 있었다. 세 해 동안 아침마다 나갔고, 아직 하나를 못 찾았다. 스카이가 바닥에 귀를 대고 있었다.

스카이: 언덕 너머에 큰 게 있어요. 다섯이요. 지난번에는 하나도 없던 소리예요.
오토: 포입니다. 저 소리는 압니다.

02시 40분에 리드는 작전도를 다시 펴고, 같은 자리에 같은 표시를 했다. 연필이 옛 자국에 그대로 들어갔다.`,
  after: `
~ oldlight 5 0 1.12 0 0 1.05
05시 30분에 포격이 멎었다. 우리가 언덕을 넘은 다음부터 마을에는 한 발도 떨어지지 않았다. 우리가 선 자리에만 떨어지는 포였다. 그것을 알아내는 데 여덟 해가 걸렸다.

[리비 l, 리드 r]
리비는 마당에 의자를 내놓고 앉아 있었다. 짐을 싸지 않았다.

리비: 누가 오든 보리는 팔아야지.
리드: 저 사람들은 곡식을 그냥 가져갈 거예요.
리비: 영수증이 있잖아. 갚으러 온다고 했어. 빚쟁이가 오는데 집을 비우면 쓰나.
리드(down): …
리비: 가요. 군인이면 밥값이 있고, 손님이면 없어. 다음에 올 때 정해 와요.
---
~ lamp_room 0 0 1.05 4 0 1.12 dusk
탤리는 비컨을 제자리에 앉혔다. 등대의 불은 앉아서 끄는 것이 규칙이었다. 규칙은 에이머스가 만들었고, 쉰 해 동안 쓸 일이 없었다.

[오토 l, 탤리 r]
오토: 제가 앞에 서겠습니다.
탤리: 스무 걸음이에요. 매일 다니던 데예요.
오토: 그래도요. 버릇입니다.

등대 문 앞에 디딤돌이 하나 있었다. 스무 걸음째에 그 밑에서 딱 소리가 났다. 오토는 멈추었다. 발을 떼지 않았다.
---
^ k27a wide 50 50 1.02
[스카이 r]
스카이가 땅에 귀를 댔다. 오래 대고 있었다.

스카이: 안쪽이 다 녹슬었어요. 녹이 울어요. 빼면… 안 빠져요. 백에 하나도 아니에요.
오토: 제가 묻은 겁니다. 그날 마지막이었습니다. 해가 져서, 제일 가까운 문 앞에 묻었습니다. 그걸 왜 잊었는지 모르겠습니다.

[오토 l, 탤리 r]
오토: 탤리 씨. 불 끄러 오셨지요.
탤리(down): 지금 그게 문제예요?
오토: 저는 서 있는 건 잘합니다. 천천히 하세요.
---
~ lamp_room 4 0 1.12 0 0 1.2 dusk
탤리는 계단을 올라갔다. 아흔두 칸이었다. 세지 않았는데도 알았다. 불을 끄고, 렌즈에 천을 씌우고, 일지를 폈다.

@ write 일지에 적는다 | 불 껐음. 돌아올 것.

내려올 때도 아흔두 칸이었다. 오토는 그대로 서 있었다. 모자를 벗어서 들고 있었다.
---
~ oldlight 0 0 1.05 4 0 1.12
[리비 l, 오토 r]
리비가 의자를 들고 왔다. 문에서 서른 걸음 되는 데에 놓고 앉았다.

리비: 하숙비를 달로 냈어. 아직 열아흐레가 남았는데.
오토: 그럼 열아흐레는 제 방입니다.
리비: 그렇지. 아무한테도 안 내줘.

오토는 고개를 끄덕였다. 그러고는 트럭들 쪽으로 손을 저었다. 어디로 다니면 되느냐고 물을 때마다 하던 그 손짓이었다. 저쪽 길로 가라는 뜻이었다.
---
[]
블랭킷이 일곱 번째 굽이를 돌 때 소리가 났다. 크지 않았다. 06시 12분이었다. 올리가 브레이크를 밟았다가 다시 떼었다.

[스카이 r]
스카이는 못을 꺼내 짐칸 난간에 금을 하나 그었다. 다섯 개씩 묶어서 예순 묶음. 모자라던 자리가 찼다.

스카이: 삼백.

^ k27b wide 50 45 1.04
마을은 남았다. 지붕도 연못도 남았다. 불 꺼진 등대 밑에 의자가 하나 있고, 사람이 앉아 있었다. 언덕을 넘을 때까지 보였다.`,
  battle: {
    look: 'barley', ground: 'map3', base: ',', music: 'night', item: 'neon', dmg: 1,
    map: ['ttbbbbbggbbbbbbbbb', 'tbbbbbbgbbbbbbbbtt', 'b##bbbbgbbbbbbbbbt', 'b##bggggbbbbbbbbbb', 'bbggbbbgb__bbbbbbb', 'b#gbbbbgb__bbbbbbb', 'b#ggggggggggggbbbb', 'bbgbbbbgbbbbbggggg', 'bbgbbbbgbbbbbgbbbb', 'b#gg##bgbbbbbgbbbb', 'b#bb##bgbbbbbgbbbt', 'tbbbbbbggggggggbtt'],
    marks: '', start: '1',
    party: { must: ['reed', 'echo', 'tally'], pick: ['flint', 'newt'], not: ['colt'], n: 5 },
    foes: [['wolverine', 'nighter', [14, 7]], ['wolverine', 'nighter', [15, 7]], ['wolverine', 'nighter', [16, 3]], ['lynx_foe', 'ranger', [17, 5]]],
    hard: [['wolverine', 'nighter', [17, 6]]],
    props: S => { const H = (S.house || []), p = H.map(h => h.hit ? { img: 'hull_wreck', x: h.x, y: h.y, w: h.w, h: h.h, flat: 1 } : { img: h.img, x: h.x, y: h.y, w: h.w, h: h.h, big: h.w === 1 ? 1 : 0 }); return [...p, { img: 'pit', x: 9, y: 4, w: 2, h: 2, flat: 1 }]; },
    preload: ['hull_wreck', 'folk', 'cart_grain', 'truck'],
    setup(S, k) {
      const P = { reed: [7, 6], echo: [7, 4], tally: [9, 5] }, Q = [[4, 6], [4, 8], [11, 6]]; let i = 0; for (const u of S.units) [u.x, u.y] = P[u.id] || Q[i++];
      S.house = [['house_red', 1, 2, 2, 2, '리비네'], ['granary', 1, 5, 1, 2, '곡식 창고'], ['house_grey', 1, 9, 1, 2, '콜트네'], ['shed', 4, 9, 2, 2, '거스의 헛간']].map(([img, x, y, w, h, n]) => ({ img, x, y, w, h, n }));
      S.sink = (u, x, y) => u.side === 'e' && !S.flags.known && y >= 8 ? 99 : 0; S.fog = { r: 4, night: 1 };
      S.breakBy = c => { const ev = []; for (const h of S.house) if (!h.hit && c.x >= h.x - 1 && c.x <= h.x + h.w && c.y >= h.y - 1 && c.y <= h.y + h.h) { h.hit = 1; ev.push({ t: 'shake', ms: 300 }, { t: 'note', text: `${h.n}이 무너졌다` }); } return ev; };
    },
    rules: [
      Kit.R.fog(4, { night: 1, first: '에코: 저쪽은 불을 안 켜고 와. 우리가 안 보일 거라는 생각은 하지 마. 다 보여.' }),
      { // 포: 지금 선 자리를 겨눈다. 움직이면 빈 땅에 떨어지고, 집 옆에 섰으면 집이 무너진다
        turn: (S, k) => { const ev = [], old = S.shell || []; if (old.length) { const hits = [], cells = old.map(c => ({ x: c[0], y: c[1] })); for (const u of S.units) if (Core.alive(u) && !u.still && old.some(c => c[0] === u.x && c[1] === u.y)) { const d = Math.min(u.hp - (u.side === 'p' ? 1 : 0), Math.round(u.mhp * { story: 0.22, normal: 0.32, hard: 0.42 }[S.diff] * (u.buff && u.buff.grit ? 0.3 : 1))); if (d > 0) { u.hp -= d; hits.push({ id: u.id, dmg: d }); if (u.side === 'p') S.flags.stood = (S.flags.stood || 0) + 1; } } for (const c of cells) if (Core.terr(S, c.x, c.y).cost < 9) S.terr[c.y][c.x] = 'o'; ev.push({ t: 'barrage', cells, hits, quick: 1 }); for (const c of cells) ev.push(...S.breakBy(c)); for (const h of hits) { const u = Kit.get(S, h.id); if (u.hp <= 0) ev.push({ t: 'leave', id: u.id }); } }
          S.shell = S.flags.stop ? [] : Kit.ours(S).map(u => [u.x, u.y]); return ev; },
        marks: S => Kit.line(S.shell || [], 'shell'), hud: S => [{ k: '성한 집', v: `${S.house.filter(h => !h.hit).length}/4` }] },
      { // 셋째 턴에 목표가 바뀐다
        turn: (S, k) => {
          if (S.turn === 3) { S.flags.out0 = 1; const lv = k.D.expect(27) + (S.save.flags.teach === 'yes' ? 1 : -2); const u = k.spawn(S, 'colt', 'colt', 'piledriver', 'p', 5, 8, { ...k.D.gear(S.save, 'colt', 27), lv, will: 110 }); if (S.save.flags.teach === 'yes') u.ward = 0; S.fresh.push(u);
            const path = [[2, 4], [2, 8], [6, 8], [6, 11], [3, 11]], L = [['c1', 'folk', '할머니들'], ['c2', 'cart', '씨앗 수레'], ['c3', 'folk', '학교 아이들'], ['c4', 'cart', '마지막 수레']]; S.convoy = L.map(([id, m, n], i) => { const [x, y] = [[2, 6], [2, 4], [3, 4], [4, 4]][i], c = Kit.free(S, x, y, 4), v = k.mk(S, id, 'none', m, 'n', c.x, c.y, { hpK: 1.3 }); v.name = n; v.leg = 0; v.path = c.y < 4 ? [[c.x, c.y], [c.x, 4], ...path] : [[c.x, c.y], [2, c.y], ...path.slice(1)]; S.units.push(v); return v; });
            return [...Kit.talk(`
리드(shout): 움직여요! 서 있으면 맞아요! 저게 우리를 따라…
리드(down): …우리가 있는 데로 떨어지는 거네.
에코: 응. 마을이 아니라 우리야.
리드: 그럼 우리가 여기 있으면 안 되잖아.
오토: 남쪽 밭으로 가십시오. 저쪽 지도에는 아직 지뢰가 삼백 개 있습니다. 제가 그린 지도입니다. 안 들어올 겁니다.
# 목표가 바뀌었다 | 사람들을 남쪽 밭으로 내보낸다`, S.save.flags), { t: 'look', id: 'colt' }, { t: 'join', id: 'colt' }, ...Kit.talk(S.save.flags.teach === 'yes' ? '콜트(shout): 의자 당겼어요! 발 닿아요! 저 여기 설게요!\n리드: …허리 펴고. 돌담 쌓던 대로 해.' : '콜트(shout): 저 탔어요! 안 가르쳐 주셔서 혼자 배웠어요!\n리드(shout): 내려! 콜트, 그건 배운 게 아니…\n콜트: 다음에 혼내세요! 지금은 저밖에 없잖아요!')]; }
          if (S.turn === 6) { S.fog = null; for (const u of S.units) u.unseen = 0; return [{ t: 'banner', text: '해가 뜬다' }, ...Kit.talk('탤리: 해 떴어요. 저쪽 스물셋… 아니, 언덕 위까지 하면 예순이요.\n리드: 예순.\n탤리: 여덟 해 전에는 열둘이었어요. 셈은 맞아요. 안 맞는 건 우리예요.')]; }
          if (S.turn === 7) { S.flags.known = 1; const f = Kit.foes(S).sort((a, b) => b.y - a.y)[0]; return [...(f ? [{ t: 'look', id: f.id }] : []), ...Kit.talk('*카르덴 야간병: 밭에 들어갔는데… 안 터집니다. 수레도 지나갑니다.\n*카르덴 야간병: 지도가 옛날 거다. 전부 들어가!\n오토(down): 들켰습니다. 삼 년 걸렸는데 하룻밤이네요.')]; }
          return []; },
        before: S => (S.convoy ? S.cv.before(S) : []), fought: (S, r) => (S.convoy ? S.cv.fought(S, r) : []), marks: S => (S.convoy ? S.cv.marks(S) : []),
        init: S => { S.cv = Kit.R.convoy([1, 2, 3, 4], { need: 3, k: '나간 사람', why: '마을 사람들을 잃었다', arrive: (S, u) => ({ c1: '*리비: 할머니들 넷, 나갔어. 나는 문 닫고 갈게.', c2: '*플린트: 씨앗 수레 받았다! 다음!', c3: '*플린트: 애들 다 왔다. 손잡고 세었어. 스물하나.', c4: '*올리: 마지막 거 실었어. 자네들도 타.' })[u.id], lost: (S, u) => `에코(down): ${u.name}, 응답 없어.\n리드(shout): 거기 붙어요! 누가 거기 좀!` }); },
        hud: S => S.convoy ? S.cv.hud(S).map(h => ({ ...h, v: `${S.flags.home || 0}/4` })) : [{ k: '버틴 턴', v: S.turn }],
        check: S => { if (!S.convoy) return null; const lost = S.flags.lost || 0; if (lost > 1) return { lose: '마을 사람들을 잃었다' }; return S.convoy.every(u => u.gone || u.hp <= 0) ? { win: 1 } : null; } },
      Kit.R.waves({ 2: { foes: [['lynx_foe', 'ranger', [16, 2]], ['wolverine', 'nighter', [17, 8]]], opt: 1 }, 4: { foes: [['howler', 'commander', [17, 7], { name: '야간 대장', hpK: 0.8 }], ['wolverine', 'nighter', [10, 0]]], hard: [['lynx_foe', 'ranger', [17, 3]]], opt: 1 }, 5: { join: [['sunny', [1, 8], { mech: 'surge', guest: 1, lv: 16 }]], say: '*서니: 안녕하세요, 신형이에요. 시험은 어제 끝났어요. 결과는 아직 안 봤어요. 농담이에요.\n리드: 서니? 네가 왜 여기 있어?\n서니: 보내던데요. 저는 보내면 와요.', opt: 1 }, 7: { foes: [['wolverine', 'nighter', [16, 9]], ['wolverine', 'nighter', [17, 6]]], hard: [['wolverine', 'nighter', [17, 10]]], opt: 1 }, 9: { foes: [['wolverine', 'nighter', [16, 8]], ['lynx_foe', 'ranger', [17, 6]]], opt: 1 } }),
    ],
    on: { 2: `탤리: 방금 거, 정확히 헛간 네거리였어요. 리드 씨가 서 있던 자리요.\n뉴트: 우연이겠죠? 우연이라고 해 주세요!\n에코: 다시 장전해. 지금 우리 발밑.` },
    intro: `
*카르덴 야간병: 주민 여러분. 곡식은 필요 없습니다. 언덕이 필요합니다. 비우십시오.
리비: 이번에는 영수증 얘기도 없네.
리드: 다들 준비된 거 맞죠? 그때처럼 하면 돼요. 그때 그 자리에 서면…
탤리: 리드 씨. 빨간 칸이 생겼어요. 우리 밑에요.`,
    goal: S => S.flags.out0 ? ['마을 사람을 남쪽 밭으로 내보낸다', '우리가 선 칸에 다음 턴 포탄이 떨어진다. 집 옆에 멈추면 집이 무너진다. 적은 남쪽 밭을 지뢰밭으로 안다'] : ['올드라이트를 지킨다', '여덟 해 전과 같은 자리에 섰다. 빨간 칸에는 다음 턴에 포탄이 떨어진다'],
    result: S => { const n = S.house.filter(h => !h.hit).length; return { parts: n + (S.flags.home || 0) - 2, flags: { house: n }, note: `나간 사람 ${S.flags.home || 0}/4. 성한 집 ${n}채. 제자리에 서 있다 맞은 것 ${S.flags.stood || 0}번` }; },
    outro: `
에코: 다 나갔어. 우리도 가야 돼.
리드: 조금만 더 있으면… 그때는 막았어.
에코: 막은 거 아니야. 그때는 저쪽이 돌아가 준 거야.
리드(down): …가자.`,
  },
});
