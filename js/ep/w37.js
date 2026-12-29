// 물길 37화 「잠든 콜로서스」: 옆에 서서 시동을 네 번 걸면 콜로서스가 깨어나 우리 편이 된다. 시동을 거는 사람은 그 턴에 싸우지 못한다. 깨어나면 첫걸음에 넘어진다
{
const need = S => (S.diff === 'story' ? 3 : 4), by = (u, g) => (u.id === 'tally' || (g.id === 'ice' && u.id === 'lexi') || (g.id === 'cru' && u.id === 'lefty') ? 2 : 1);
Kit.add('w37', {
  title: '잠든 콜로서스', en: 'Sleeping Colossi', when: '조약 97년 7월', where: '실버독 봉인고', thumb: 'silver_dock',
  mood: { before: 'field', after: 'title', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 올드라이트 주민들이 투표로 찬성해서, 고원에 물을 보낼 운하를 파기로 했다.
+ 지금 | 땅을 팔 큰 기계가 없다. 둑을 쌓던 거대 로봇 콜로서스 16대가 전시관에 남아 있다.
+ 할 일 | 헤이븐군이 부수기 전에 콜로서스를 깨워 데려온다.
~ silver_dock 0 0 1.05 4 0 1.14
@곳 실버독 봉인고, 로봇 전시관 | 조약 97년 7월
[렉시 l, 리드 r]
렉시: 어서 오십시오! 실버독 전시관입니다! 사진은 두 장까지 찍으실 수 있습니다!
리드: 정말 크네요. 이게 다 콜로서스예요?
렉시: 네! 바다를 막은 둑을 쌓은 공사용 로봇입니다! 지금은 16대가 남아 있습니다!
리드: 지금도 움직여요?
렉시(down): 저는 10년 동안 안내했지만 움직이는 모습은 한 번도 못 봤습니다.
---
[페이지 l, 렉시 r]
페이지: 둑 점검관 페이지입니다. 콜로서스 16대를 모두 데려가겠습니다.
렉시: 데려가신다고요? 어디로 말입니까?
페이지: 운하를 파러 갑니다. 카르덴 고원까지 바닷물을 보낼 운하입니다.
렉시(down): 그럼 이 로봇들이 다시 걷는 겁니까? …정말입니까?
페이지: 예. 스스로 걸어서 나갑니다.
렉시: 저도 돕겠습니다! 10년 동안 꼭 보고 싶었습니다!
---
^ w37a wide 50 50 1.03
[레프티 l, 탤리 r]
탤리: 레프티 씨도 왔네요! 콜로서스는 어떻게 깨워요?
레프티: 어깨에 시동 장치가 있어. 오래돼서 네 번은 걸어야 돼. 중간에 쉬면 다시 꺼지고.
탤리: 제 비컨도 콜로서스예요. 할아버지가 늘 손질해서 바로 움직였어요.
레프티: 그럼 비컨의 전기를 나눠 줘. 다른 사람보다 두 배 빨리 깨울 수 있어.
---
[레프티:down l, 탤리 r]
탤리: 대포 만드는 일은 이제 안 해요?
레프티(down): 안 해. 내가 만든 대포가 너희 마을을 부쉈잖아. 지금도 미안하다.
레프티: 이제는 사람 살리는 걸 만들고 싶어. 그래서 왔어.
---
[에코 l, 리드 r]
에코: 서둘러야 해. 헤이븐군이 콜로서스를 군대 물건으로 등록하고 이리로 오고 있어.
리드: 무기로 쓰려는 거야?
에코: 응. 못 가져가면 폭파하래. 우리가 운하를 못 파게 하려고.
리드: 콜로서스가 없으면 운하를 못 파. 고원 사람들은 마실 물이 없어서 죽을 거야.
---
[콜트 l, 에코 r]
콜트: 시동을 거는 동안은 못 싸우잖아요. 제가 옆에서 지킬게요!
에코: 좋아. 폭파조가 콜로서스로 달려오면 그놈들부터 막아.
콜트: 한 대 깨어날 때마다 제가 종을 칠게요. 다 같이 들을 수 있게요!`,
  after: `
~ silver_dock 4 0 1.12 0 0 1.05 dusk
@곳 실버독 봉인고 | 그날 밤
[콜트 l, 리드 r]
콜트: 대장! 16대가 전부 깨어났어요! 종도 16번 쳤어요!
리드: 수고했어, 콜트. 이제 운하를 팔 수 있어.
---
[레프티 l, 콜트 r]
레프티: 크루서블 안에는 쇠를 녹이는 용광로가 있어. 이제 뭐든 만들 수 있지.
콜트: 그럼 수문을 만들어 주세요! 운하에 문이 12개 필요해요!
레프티(down): 나는 평생 대포만 만들었어. 사람을 죽이는 물건만.
레프티: …물을 여는 문이라. 처음 만들어 보네. 좋아, 내가 하지.
---
@곳 소금 벌판 | 다음 날 새벽
^ w37b wide 50 50 1.04
[렉시 l, 타이드포크 노인 c, 에코 r]
콜로서스 16대가 줄지어 동쪽으로 걸었다. 언덕에서 사람들이 그 모습을 보며 노래했다.
렉시: 저 사람들은 누구입니까? 왜 노래를 합니까?
에코: 타이드포크야. 바다에서 고기를 잡고 살던 사람들이야.
타이드포크 노인: 큰 로봇이 와서 바다를 막았네. 물이 빠지고 우리 집도 없어졌네.
렉시(down): 저 노래는 전시관에서 날마다 틀던 음악입니다. 그런 가사인 줄 몰랐습니다.
에코: 콜로서스가 둑을 쌓아서 저 사람들은 바다와 집을 잃었어.
렉시(down): 저는 10년 동안 이 로봇이 훌륭하다고만 설명했습니다. 부끄럽습니다.
---
~ camp 0 0 1.05 4 0 1.1 night
@곳 노맨스타운 밖 | 다음 날 밤
[렉시 l, 에코 r]
렉시: 전시관 해설문을 새로 썼습니다. 읽어 봐 주십시오.
<<paper 콜로서스 해설문
이 로봇들은 둑을 쌓아 바다를 막았습니다.
**그 때문에 바다에 살던 사람들이 집을 잃었습니다.**
저는 10년 동안 그 말을 하지 않았습니다.
이제 이 로봇들은 물길을 다시 열러 갑니다.
>>
렉시(down): 이렇게 쓰면 손님들이 싫어할까요?
에코: 싫어해도 사실이잖아. 나는 이게 더 좋아.
렉시: 고맙습니다. 이제부터 이대로 설명하겠습니다!
---
~ giants_rest 0 0 1.05 4 0 1.14
@곳 콜로서스를 세워 둔 곳 | 같은 날 밤
[탤리 l, 리드 r]
탤리: 리드 씨, 콜로서스 가슴에 있는 게 동력로예요. 소금물로 전기를 만들어요.
리드: 그 전기로 움직이는 거군요.
탤리: 그럼 거꾸로 돌리면 어떻게 될까요? 전기를 넣어서 물에서 소금을 빼는 거예요.
리드: 소금을 빼면… 바닷물이 마실 수 있는 물이 돼요?
탤리: 될지도 몰라요. 스카이가 2년째 그걸 연구하고 있어요.
리드: 정말 되면 운하로 온 바닷물을 고원 사람들이 바로 마실 수 있어요!
탤리: 스카이한테 콜로서스 동력로를 보여 줄게요.
리드: 부탁해요. 저는 에코랑 운하를 팔 자리를 재러 갈게요.`,
  battle: {
    look: 'dusk', ground: 'gw37', base: ',', music: 'march', item: 'guide', soft: 1,
    map: [
      '##,,,,##,,,,##,,,,##',
      '##,,,,##,,,,##,,,,##',
      '##,,,,,,,,,,,,,,,,##',
      ',,,,,,,,,,,,,,,,,,,2',
      '1,,,,,,,,,,,,,,,,,,2',
      '1,,,,,cc,,,,cc,,,,,2',
      ',,,,,,,,,,,,,,,,,,,,',
      '##,,,,,,,,,,,,,,,,##',
      '##,,,,##,,,,##,,,,##',
      '##,,,,##,33,##,,,,##'],
    marks: '123', start: '3',
    party: { must: ['reed', 'echo', 'tally', 'paige'], pick: ['colt', 'flint', 'newt', 'hunter', 'ember'], n: 6 },
    foes: [['sandpiper', 'stern', '1', { name: '헤이븐 강경파' }], ['cormorant', 'stern', '1', { name: '헤이븐 강경파' }], ['sandpiper', 'stern', '2', { name: '헤이븐 강경파' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]],
    hard: [['cormorant', 'stern', '2', { name: '헤이븐 강경파' }], ['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }]],
    props: [{ img: 'museum', x: 6, y: 0, w: 2, h: 2 }, { img: 'museum', x: 12, y: 0, w: 2, h: 2 }, { img: 'warehouse', x: 6, y: 8, w: 2, h: 2 }, { img: 'warehouse', x: 12, y: 8, w: 2, h: 2 }, { img: 'noticeboard', x: 9, y: 2 }, { img: 'streetlamp', x: 5, y: 6 }, { img: 'streetlamp', x: 14, y: 6 }],
    preload: ['belltower'],
    setup(S, k) {
      const P = { reed: [9, 8], echo: [10, 8], tally: [9, 7], paige: [10, 7] }, Q = [[8, 7], [11, 7]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.sleep = [['ice', '아이스브레이커', 'lexi', 'icebreaker', 3, 1], ['cru', '크루서블', 'lefty', 'crucible', 10, 1], ['g7', '콜로서스 7호', 'robot', 'colossus', 16, 1], ['g9', '콜로서스 9호', 'robot', 'colossus', 3, 8], ['g12', '콜로서스 12호', 'robot', 'colossus', 16, 8]].map(([id, n, pilot, mech, x, y]) => { const u = k.spawn(S, id, pilot, mech, 'n', x, y, { lv: k.D.expect('w37'), hpK: { story: 1.2, normal: 0.95, hard: 1.35 }[S.diff] }); u.name = n; u.asleep = 1; u.n = 0; u.mv0 = u.mv; u.mv = 0; u.still = 1; return u; }); S.awake = 0;
    },
    rules: [
      { menu: (S, u) => { const g = S.sleep.find(g => g.asleep && g.hp > 0 && Core.dist(g, u) <= 1); if (!g || u.pilot === 'robot') return []; const n = by(u, g); return [{ id: 'wake', label: `${g.name}의 시동을 건다`, desc: `네 번 걸면 깨어난다. ${Math.min(4, g.n + n)} / 4${n > 1 ? ' (두 번 몫)' : ''}`, ico: 'flare' }]; },
        act: (S, u, id, k) => { if (id !== 'wake') return null; const g = S.sleep.find(g => g.asleep && g.hp > 0 && Core.dist(g, u) <= 1); g.n += by(u, g); g.touched = S.turn; if (g.n < 4) return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: g.id, text: `${g.n} / 4`, c: '#F0BE3C' }];
          g.asleep = 0; g.still = 0; g.side = 'p'; g.guest = 1; g.mv = g.mv0; g.fall = 1; g.acted = false; g.hp = Math.max(g.hp, Math.round(g.mhp * 0.7)); S.awake++; S.fresh.push(g); for (const v of Kit.ours(S)) Core.addWill(v, 4);
          return [{ t: 'sound', id: 'bell' }, { t: 'join', id: g.id }, { t: 'shake', ms: 400 }, ...Kit.talk({ ice: '렉시: 아이스브레이커가 움직입니다! 제가 조종하겠습니다!', cru: '레프티: 크루서블이 깨어났다! 우리 할아버지가 몰던 로봇이야. 내가 탄다!', g7: '*콜트: 7호가 깨어났어요! 종을 칠게요!', g9: '탤리: 9호가 깨어났어요! 이제 우리 편이에요!', g12: '페이지: 12호의 시동을 확인했습니다. 움직일 수 있습니다.' }[g.id])]; },
        // 첫걸음은 넘어진다. 옆에 있던 적이 깔린다
        moved: (S, u, p) => { if (!u.fall || !p || !p.length) return []; u.fall = 0; u.acted = true; const ev = [{ t: 'shake', ms: 700 }, { t: 'sound', id: 'boom' }, { t: 'pop', id: u.id, text: '넘어졌다', c: '#FFE9A8' }]; for (const e of Kit.near(S, u, 2, 'e')) ev.push(...Kit.hurt(S, e, 0.35, 1)); if (u.id === 'ice') ev.push(...Kit.talk('렉시: 으악, 넘어졌습니다! 저는 괜찮습니다!\n탤리: 오래 서 있어서 그래요! 다음부터는 잘 걸을 거예요!')); else if (Kit.once(S, 'fall1')) ev.push(...Kit.talk('*레프티: 오랜만에 걷는 거라 첫걸음에는 꼭 넘어져! 옆에 있는 적은 깔린다!')); return ev; },
        // 손을 뗀 거인은 한 칸씩 다시 잠든다
        turn: S => { for (const g of S.sleep) if (g.asleep && g.n > 0 && g.touched < S.turn - 1) g.n--; return []; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const g = S.sleep.find(g => g.id === s.d && g.asleep); if (g) { S.flags.lostG = (S.flags.lostG || 0) + 1; ev.push(...Kit.talk('페이지: 콜로서스 한 대가 부서졌습니다! 싸움이 끝나면 고치겠습니다.\n*렉시: 더는 안 됩니다! 폭파조부터 막아 주십시오!')); } } return ev; },
        hud: S => [{ k: '깨어난 콜로서스', v: `${S.awake}/${need(S)}` }],
        marks: S => S.sleep.filter(g => g.asleep && g.hp > 0).map(g => ({ kind: 'spot', x: g.x, y: g.y, n: g.n ? `${g.n} / 4` : g.name, near: 1 })),
        check: S => S.awake >= need(S) ? { win: 1 } : S.sleep.filter(g => g.asleep && g.hp <= 0).length > 5 - need(S) ? { lose: '콜로서스가 너무 많이 부서졌다' } : S.turn > 16 ? { lose: '16턴이 지나 헤이븐군 본대가 도착했다' } : null },
      Kit.R.waves({
        3: { foes: [['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }], ['sandpiper', 'stern', '2', { name: '헤이븐 강경파' }]], opt: 1, say: '*강경파 장교: 콜로서스를 못 가져가면 폭파해라! 폭파조, 앞으로!\n에코: 폭파조가 잠든 콜로서스를 노려! 먼저 막아!' },
        5: { foes: [['cormorant', 'stern', '2', { name: '헤이븐 강경파' }], ['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }]], opt: 1 },
        7: { foes: [['sandpiper', 'stern', '1', { name: '헤이븐 강경파' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]], hard: [['cormorant', 'stern', '1', { name: '헤이븐 강경파' }]], opt: 1 },
        9: { foes: [['cormorant', 'stern', '1', { name: '헤이븐 강경파' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
*렉시: 콜로서스는 위쪽에 3대, 아래쪽에 2대 있습니다!
탤리: 저는 비컨으로 두 번 몫을 할게요! 가까운 것부터 가요!`,
      6: `
에코: 한 턴 넘게 쉬면 시동이 다시 꺼져. 한 대를 끝내고 다음으로 가.
페이지: 깨어난 콜로서스도 같이 싸울 수 있습니다. 첫걸음에 넘어지는 것만 조심하십시오.`,
    },
    intro: `
페이지: 문 앞에 콜로서스 5대가 있습니다. 이것부터 깨워서 나머지를 끌어냅니다.
*레프티: 옆에 서서 시동을 네 번 걸어! 여럿이 같이 걸어도 돼!
탤리: 비컨은 한 번에 두 번 몫을 할 수 있어요! 제가 많이 깨울게요!
에코: 시동을 거는 사람은 그 턴에 못 싸워. 옆에서 지켜 줘.
리드: 폭파조를 조심해요! 콜로서스가 많이 부서지면 운하를 못 파요!`,
    goal: S => [`잠든 콜로서스를 ${need(S)}대 깨운다`, '옆에 서서 시동을 네 번 건다. 비컨은 한 번에 두 번 몫이다. 한 턴 넘게 쉬면 시동이 줄어든다. 깨어나면 첫걸음에 넘어지면서 두 칸 안의 적을 다치게 한다. 16턴을 넘기면 진다'],
    result: S => ({ parts: 3 + (5 - (S.flags.lostG || 0) >= 5 ? 3 : 0), note: `깨어난 콜로서스 ${S.awake}대. 부서진 콜로서스 ${S.flags.lostG || 0}대` }),
    outro: `
*강경파 장교: 콜로서스가 걷는다! 우리 힘으로는 못 막는다! 후퇴해라!
*콜트: 이겼어요! 종을 칠게요! 나머지도 다 깨워요!
렉시: 안쪽에 11대가 더 있습니다! 한 대씩 깨우겠습니다!
리드: 다들 수고했어요. 다친 사람부터 치료하고, 천천히 해요.`,
  },
});

}
