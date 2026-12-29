// 27화 「두 번째 아침」: 3화와 같은 지도, 같은 자리. 이번에는 우리가 선 칸으로 포탄이 온다. 마을에서 나가야 마을이 산다
Kit.add(27, {
  title: '두 번째 아침', en: 'The Second Morning', when: '조약 95년 6월', where: '올드라이트', thumb: 'oldlight_dark',
  mood: { before: 'field', after: 'title', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 케인이 휴전을 깼다. 전쟁이 다시 시작되어 리드와 에코도 군대로 돌아왔다.
+ 지금 | 카르덴군이 밤중에 올드라이트 마을로 온다. 주민들이 아직 마을에 있다.
+ 할 일 | 카르덴군을 막아 마을과 주민을 지킨다.
~ oldlight_dark 0 0 1.05 5 0 1.12 night
@곳 올드라이트 마을 | 6월 11일 새벽 2시
[리드 l, 에코 r]
에코: 카르덴군이 동쪽 길로 와. 해 뜨기 전에 도착할 거야.
리드: 8년 전하고 같은 길이네. 그때는 우리가 막았잖아.
리드: 그때 섰던 자리에 똑같이 서자. 이번에도 막을 수 있어.
에코: 그때 온 건 곡식을 뺏으러 온 작은 부대였어. 이번에는 정규군이야.
리드: 알아. 그래도 여기는 우리 집이야. 여기를 지키려고 군대로 돌아온 거잖아.
---
[콜트 l, 리드 r]
콜트: 대장, 저는 어디에 설까요? 거스 할아버지 기체, 제가 탈 수 있어요.
리드: 안 돼. 너는 할머니들 옆에 있어.
콜트: 8년 전에도 숨어 있으라고 하셨잖아요. 저 이제 19살이에요!
리드: 거스 아저씨가 돌아가신 지 반년밖에 안 됐어. 너까지 잃고 싶지 않아.
콜트(down): …알겠어요. 할머니들 옆에 있을게요.
---
[]
~ duck_pond 0 0 1.1 3 0 1.05 night
@곳 마을 연못가 | 새벽 2시 30분
[체이스 l, 리드 r]
체이스: 위트록, 웨이트 총장님 명령을 가져왔어. "올드라이트를 끝까지 지켜라. 후퇴 금지."
리드: 후퇴 금지? 주민들이 아직 마을에 있는데도?
체이스: 그래서 이 명령은 내가 못 전한 걸로 할게. 위험하면 네가 정해서 빠져.
리드: 들키면 네가 벌을 받잖아.
체이스: 안 들키면 되지. 안 그래?
---
[오토 l, 스카이 r]
스카이: 언덕 너머에서 무거운 기계 소리가 나요. 5대예요.
오토: 대포입니다. 저는 전쟁 때 지뢰를 묻던 병사라 저 소리를 압니다.
[오토 l, 리드 r]
리드: 오토 씨, 남쪽 밭의 지뢰는 다 없어졌어요?
오토: 제가 300개를 묻었고 299개는 파냈습니다. 마지막 하나를 3년째 찾고 있습니다.
오토: 어디에 묻었는지 아직도 기억이 안 납니다. 죄송합니다.
리드: 괜찮아요. 이 싸움이 끝나면 같이 찾아봐요.
---
[탤리 l, 리드 r]
탤리: 주민들은 아직 집에 있어요. 아이들하고 할머니들이 많아서 빨리 못 나가요.
리드: 우리가 적을 막을게. 끝날 때까지 집에서 나오지 말라고 전해 줘.
[에코 l, 리드 r]
에코: 적은 이 언덕에 대포를 놓으려고 마을을 뺏으러 오는 거야.
에코: 마을로 들어오면 주민들이 다쳐. 그 전에 막아야 해.
리드: 응. 8년 전 그 자리에서 막자. 다들 준비하라고 해 줘.`,
  after: `
~ oldlight 5 0 1.12 0 0 1.05
@곳 올드라이트 마을 | 오전 5시 30분
[리비 l, 리드 r]
리드: 우리 기체가 언덕을 넘으니까 포격이 멈췄어요. 이제 마을에는 포탄이 안 와요.
리비: 잘했어. 주민들은 남쪽 밭에서 트럭에 타고 있어.
리드: 촌장님도 같이 가요. 곧 카르덴군이 마을로 들어와요.
리비: 나는 남을래. 한 사람은 있어야 집도 밭도 지키지.
리드(down): 혼자 계시면 위험해요.
리비: 카르덴 군인도 밥은 먹어야 해. 밥해 주는 사람을 해치지는 않을 거야.
리비: 대신 너희가 꼭 돌아와. 그때 다 같이 밥 먹자.
---
[]
~ lamp_room 0 0 1.05 4 0 1.12 dusk
@곳 올드라이트 등대 앞 | 오전 5시 50분
[오토 l, 탤리 r]
탤리: 떠나기 전에 등대 불을 꺼야 해요. 켜 두면 적이 불빛을 보고 대포를 쏴요.
오토: 제가 앞장서겠습니다. 못 찾은 지뢰가 아직 하나 있으니까요.
탤리: 매일 다니는 길인데요, 뭐. 괜찮을 거예요.
등대 문 앞의 디딤돌 밑에서 딱 소리가 났다. 오토가 멈추었다.
오토: …가까이 오지 마십시오. 제가 지뢰를 밟았습니다.
---
^ k27a wide 50 50 1.02
[오토 l, 스카이 r]
스카이: 발을 떼면 터져요. 속이 다 녹슬어서 뺄 수도 없어요.
오토: 이제 기억이 납니다. 해가 져서 마지막 하나를 이 문 앞에 묻었습니다.
오토: 제가 묻은 지뢰입니다. 다른 사람이 안 밟아서 다행입니다.
[오토 l, 탤리:down r]
탤리(down): 무슨 방법이 있을 거예요! 리드 씨를 불러올게요!
오토: 없습니다. 제가 서 있는 동안은 안 터집니다. 어서 불을 끄고 떠나십시오.
---
[]
~ lamp_room 4 0 1.12 0 0 1.2 dusk
@곳 등대 꼭대기 | 잠시 뒤
[탤리:down l]
탤리(down): (오토 씨가 밑에서 기다려. 빨리 끄고 나가야 해.)
탤리(down): (전쟁이 끝나면 돌아와서 다시 켤 거야. 일지에 그렇게 적자.)

@ write 일지에 적는다 | 불 껐음. 돌아올 것.

---
[]
~ oldlight 0 0 1.05 4 0 1.12
@곳 올드라이트 등대 앞 | 오전 6시
[리비 l, 오토 r]
리비: 오토, 하숙비가 아직 19일치 남았어.
오토: 그럼 19일 동안은 그 방이 제 방이군요.
리비: 아니. 그 방은 앞으로도 계속 네 방이야. 아무한테도 안 줄게.
오토: …고맙습니다. 여기서 지낸 3년이 제일 좋았습니다.
[리드:down l, 오토 r]
리드(down): 오토 씨, 미안해요. 도와드릴 방법이 없어요.
오토: 괜찮습니다. 다들 멀리 가면 그때 발을 떼겠습니다. 어서 가십시오.
---
[]
트럭이 언덕을 넘을 때 등대 쪽에서 폭발 소리가 한 번 났다.
[스카이 l, 탤리:down r]
스카이: 300개째예요. 오토 아저씨가 자기가 묻은 지뢰를 다 찾았어요.
탤리(down): 우리가 멀리 갈 때까지 기다려 줬어요. 인사도 제대로 못 했는데….
^ k27b wide 50 45 1.04
[리드 l, 에코 r]
에코: 촌장님이 길가에 의자를 놓고 앉아 계셔. 등대도 집도 그대로야.
리드: 우리가 떠나서 마을을 지킨 거네. 꼭 돌아오자.
에코: 돌아오려면 전쟁을 끝내야 해. 케인은 헤이븐이 경고를 숨겼다고 했어.
에코: 솔트필드에 가자. 정말 경고가 있었는지 증거를 찾는 거야.
리드(down): (경고는 있었다. 하지만 누가 숨겼는지는 나도 모른다.)
리드: …그래. 가서 찾아보자.`,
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
      S.house = [['house_red', 1, 2, 2, 2, '리비네 집'], ['granary', 1, 5, 1, 2, '곡식 창고'], ['house_grey', 1, 9, 1, 2, '콜트네 집'], ['shed', 4, 9, 2, 2, '거스의 헛간']].map(([img, x, y, w, h, n]) => ({ img, x, y, w, h, n }));
      S.sink = (u, x, y) => u.side === 'e' && !S.flags.known && y >= 8 ? 99 : 0; S.fog = { r: 4, night: 1 };
      S.breakBy = c => { const ev = []; for (const h of S.house) if (!h.hit && c.x >= h.x - 1 && c.x <= h.x + h.w && c.y >= h.y - 1 && c.y <= h.y + h.h) { h.hit = 1; ev.push({ t: 'shake', ms: 300 }, { t: 'note', text: `포탄에 무너졌다: ${h.n}` }); } return ev; };
    },
    rules: [
      Kit.R.fog(4, { night: 1, first: '에코: 안개 때문에 우리는 가까이 가야 적이 보여. 적은 밤에도 우리가 보여. 조심해.' }),
      { // 포: 지금 선 자리를 겨눈다. 움직이면 빈 땅에 떨어지고, 집 옆에 섰으면 집이 무너진다
        turn: (S, k) => { const ev = [], old = S.shell || []; if (old.length) { const hits = [], cells = old.map(c => ({ x: c[0], y: c[1] })); for (const u of S.units) if (Core.alive(u) && !u.still && old.some(c => c[0] === u.x && c[1] === u.y)) { const d = Math.min(u.hp - (u.side === 'p' ? 1 : 0), Math.round(u.mhp * { story: 0.22, normal: 0.32, hard: 0.42 }[S.diff] * (u.buff && u.buff.grit ? 0.3 : 1))); if (d > 0) { u.hp -= d; hits.push({ id: u.id, dmg: d }); if (u.side === 'p') S.flags.stood = (S.flags.stood || 0) + 1; } } for (const c of cells) if (Core.terr(S, c.x, c.y).cost < 9) S.terr[c.y][c.x] = 'o'; ev.push({ t: 'barrage', cells, hits, quick: 1 }); for (const c of cells) ev.push(...S.breakBy(c)); for (const h of hits) { const u = Kit.get(S, h.id); if (u.hp <= 0) ev.push({ t: 'leave', id: u.id }); } }
          S.shell = S.flags.stop ? [] : Kit.ours(S).map(u => [u.x, u.y]); return ev; },
        marks: S => Kit.line(S.shell || [], 'shell'), hud: S => [{ k: '남은 집', v: `${S.house.filter(h => !h.hit).length}/4` }] },
      { // 셋째 턴에 목표가 바뀐다
        turn: (S, k) => {
          if (S.turn === 3) { S.flags.out0 = 1; const lv = k.D.expect(27) + (S.save.flags.teach === 'yes' ? 1 : -2); const u = k.spawn(S, 'colt', 'colt', 'piledriver', 'p', 5, 8, { ...k.D.gear(S.save, 'colt', 27), lv, will: 110 }); if (S.save.flags.teach === 'yes') u.ward = 0; S.fresh.push(u);
            const path = [[2, 4], [2, 8], [6, 8], [6, 11], [3, 11]], L = [['c1', 'folk', '할머니들'], ['c2', 'cart', '씨앗 수레'], ['c3', 'folk', '학교 아이들'], ['c4', 'cart', '마지막 수레']]; S.convoy = L.map(([id, m, n], i) => { const [x, y] = [[2, 6], [2, 4], [3, 4], [4, 4]][i], c = Kit.free(S, x, y, 4), v = k.mk(S, id, 'none', m, 'n', c.x, c.y, { hpK: 1.3 }); v.name = n; v.leg = 0; v.path = c.y < 4 ? [[c.x, c.y], [c.x, 4], ...path] : [[c.x, c.y], [2, c.y], ...path.slice(1)]; S.units.push(v); return v; });
            return [...Kit.talk(`
에코: 포탄이 또 우리가 선 자리에 떨어졌어. 적은 마을이 아니라 우리 기체를 쏘고 있어.
리드(shout): 그럼 우리가 여기 있으면 마을이 부서져! 주민을 내보내고 우리도 떠나자!
오토: 남쪽 밭으로 가십시오. 적의 지도에는 아직 지뢰밭입니다. 적은 안 들어옵니다.
# 목표가 바뀌었다 | 주민 네 무리를 남쪽 밭으로 내보낸다`, S.save.flags), { t: 'look', id: 'colt' }, { t: 'join', id: 'colt' }, ...Kit.talk(S.save.flags.teach === 'yes' ? '콜트(shout): 저도 싸울게요! 대장이 가르쳐 준 대로 하면 돼요!\n리드: …알았어. 주민들 옆을 맡아 줘. 절대 무리하지 마!' : '콜트(shout): 저도 싸울게요! 안 가르쳐 주셔서 혼자 연습했어요!\n리드(shout): 콜트, 내려! 위험해!\n콜트: 혼내는 건 나중에 하세요! 지금은 한 대라도 더 있어야 하잖아요!')]; }
          if (S.turn === 6) { S.fog = null; for (const u of S.units) u.unseen = 0; return [{ t: 'banner', text: '해가 떠서 안개가 걷혔다' }, ...Kit.talk('탤리: 이제 다 보여요! 언덕 위까지 세면 적이 60대예요!\n리드: 60대? 우리끼리는 못 이겨. 주민이 다 나가면 바로 떠나자!')]; }
          if (S.turn === 7) { S.flags.known = 1; const f = Kit.foes(S).sort((a, b) => b.y - a.y)[0]; return [...(f ? [{ t: 'look', id: f.id }] : []), ...Kit.talk('*카르덴 야간병: 밭에 들어갔는데 지뢰가 없다! 지도가 틀렸다! 다들 밭으로 들어가라!\n오토: 적이 알아챘습니다! 이제 남쪽 밭으로도 들어옵니다! 서두르십시오!')]; }
          return []; },
        before: S => (S.convoy ? S.cv.before(S) : []), fought: (S, r) => (S.convoy ? S.cv.fought(S, r) : []), marks: S => (S.convoy ? S.cv.marks(S) : []),
        init: S => { S.cv = Kit.R.convoy([1, 2, 3, 4], { need: 3, k: '나간 주민', why: '주민 두 무리를 잃었다', arrive: (S, u) => ({ c1: '*리비: 할머니들이 남쪽 밭에 도착했어! 다음 사람들도 보내!', c2: '*플린트: 씨앗 수레가 왔다! 내년 농사는 지을 수 있어!', c3: '*플린트: 학교 아이들이 다 왔다! 한 명도 안 빠졌어!', c4: '*올리: 마지막 수레가 도착했습니다! 트럭에 싣겠습니다!' })[u.id], lost: (S, u) => `에코(down): ${u.name} 쪽이 당했어. 대답이 없어.\n리드(shout): 남은 주민들 옆에 붙어 줘! 더 잃으면 안 돼!` }); },
        hud: S => S.convoy ? S.cv.hud(S).map(h => ({ ...h, v: `${S.flags.home || 0}/4` })) : [{ k: '버틴 턴', v: S.turn }],
        check: S => { if (!S.convoy) return null; const lost = S.flags.lost || 0; if (lost > 1) return { lose: '주민 두 무리를 잃었다' }; return S.convoy.every(u => u.gone || u.hp <= 0) ? { win: 1 } : null; } },
      Kit.R.waves({ 2: { foes: [['lynx_foe', 'ranger', [16, 2]], ['wolverine', 'nighter', [17, 8]]], opt: 1 }, 4: { foes: [['howler', 'commander', [17, 7], { name: '야간 대장', hpK: 0.8 }], ['wolverine', 'nighter', [10, 0]]], hard: [['lynx_foe', 'ranger', [17, 3]]], opt: 1 }, 5: { join: [['sunny', [1, 8], { mech: 'surge', guest: 1, lv: 16 }]], say: '*서니: 안녕하세요, 서니예요! 새 기체를 타고 도우러 왔어요!\n리드: 서니? 여기는 위험해! 누가 보냈어?\n서니: 군에서 여기서 싸우라고 했어요. 주민이 나갈 때까지 저도 막을게요!', opt: 1 }, 7: { foes: [['wolverine', 'nighter', [16, 9]], ['wolverine', 'nighter', [17, 6]]], hard: [['wolverine', 'nighter', [17, 10]]], opt: 1 }, 9: { foes: [['wolverine', 'nighter', [16, 8]], ['lynx_foe', 'ranger', [17, 6]]], opt: 1 } }),
    ],
    on: { 2: `탤리: 방금 포탄이 리드 씨가 서 있던 자리에 떨어졌어요!\n에코: 다음 포탄도 우리가 지금 선 칸에 떨어져. 다른 칸으로 움직이면 안 맞아.` },
    intro: `
*카르덴 야간병: 주민들은 들어라. 이 언덕에 대포를 놓을 것이다. 마을을 비워라.
리비: 못 비워! 여기는 우리 마을이야!
리드: 다들 준비된 거 맞지? 8년 전 그 자리에서 막자!
에코: 동쪽 길로 적이 와. 언덕 너머에는 대포도 있어.
탤리: 리드 씨! 우리가 선 칸이 빨갛게 표시됐어요! 저기로 포탄이 와요!
리드: 그럼 가만히 서 있으면 안 되겠어. 다음 턴 전에 움직이자!`,
    goal: S => S.flags.out0 ? ['주민 네 무리를 남쪽 밭으로 내보낸다', '두 무리를 잃으면 진다. 우리가 선 칸에 다음 턴 포탄이 떨어진다. 집 옆에 멈추면 집이 무너진다'] : ['올드라이트를 지킨다', '빨간 칸에는 다음 턴에 포탄이 떨어진다. 다른 칸으로 움직이면 맞지 않는다'],
    result: S => { const n = S.house.filter(h => !h.hit).length; return { parts: n + (S.flags.home || 0) - 2, flags: { house: n }, note: `나간 주민 ${S.flags.home || 0}/4무리. 남은 집 ${n}채. 포탄에 맞은 횟수 ${S.flags.stood || 0}번` }; },
    outro: `
에코: 주민들이 다 나갔어. 이제 우리도 떠나야 해.
리드: 조금만 더 버티면 안 될까? 8년 전에는 막았잖아.
에코: 적은 60대야. 우리가 여기 있으면 마을에 계속 포탄이 떨어져.
리드(down): …맞아. 우리가 떠나야 마을이 안 부서져. 가자.`,
  },
});
