// 물길 37화 「잠든 거인들」: 한 대를 깨우는 데 네 번 손이 간다. 깨우는 사람은 싸우지 못한다. 첫걸음은 반드시 넘어진다
{
const need = S => (S.diff === 'story' ? 3 : 4), by = (u, g) => (u.id === 'tally' || (g.id === 'ice' && u.id === 'lexi') || (g.id === 'cru' && u.id === 'lefty') ? 2 : 1);
Kit.add('w37', {
  title: '잠든 거인들', en: 'Sleeping Giants', when: '조약 97년 7월', where: '실버독 봉인고', thumb: 'silver_dock',
  mood: { before: 'field', after: 'title', prep: 'field' },
  before: `
= 조약 97년 7월 14일 : 노맨스타운, 땅 파는 기계 구함. 큰 것일수록 좋음. 아주 큰 것이면 더 좋음. // 읽은 사람: 뉴트
~ silver_dock 0 0 1.05 4 0 1.14
<<paper 실버독 봉인고 전시 해설문. 제1전시실
콜로서스는 인류의 위대한 유산입니다.
왼쪽을 보시면 다리가 있습니다. 오른쪽을 보시면 다리가 하나 더 있습니다.
사진은 두 장까지. **만지지 마십시오.**
~ 해설 렉시 하워드
>>

렉시는 이 글을 만 번쯤 말했다. 입장객은 하루에 두셋이었고, 비 오는 날에는 없었다. 없는 날에도 말했다. 거인들이 심심할 것 같아서였다. 움직이는 것은 한 번도 보지 못했다.
---
[렉시 l, 페이지 r]
페이지: 관리청 수석 점검관입니다. 콜로서스 열여섯 대를 반출하겠습니다. 서류는 여기 있습니다.
렉시: 앞을 보시면 서류입니다! …진짜 서류네요? 반출이면, 가지고 나가신다는 말씀이신가요?
페이지: 걸어서 나갑니다.
렉시: 어, 관람객 여러분, 잠시만요. 잠시만요.

렉시는 벽 쪽으로 돌아서서 안경을 닦았다. 다 닦고 나서도 돌아서지 않았다.

렉시(down): 걸을 수 있어요, 저분들?
---
^ w37a wide 50 50 1.03
[레프티 l, 탤리 r]
레프티가 포대에서 왔다. 왼손이 있던 자리에 연장 가방을 걸고 있었다. 물길을 판다는 말을 듣고 짐을 쌌다고 했다. 연금은 우체국에 맡겨 두었다.

레프티: 저놈은 화로가 배에 있어. 크루서블이라고, 내 할아버지가 불을 지피던 놈이야. 물려받을 줄 알았지. 나는 대포 공장으로 갔고.
탤리: 깨우는 데 얼마나 걸려요? 비컨은 할아버지가 오십 년 동안 기름칠을 해서 바로 일어났거든요.
레프티: 귀에 대고 네 번 두드려. 한 번에 안 일어나. 자는 놈들이 다 그렇지.
---
[에코 l, 콜트 r]
봉인고의 문은 버라지의 돌과 같은 돌이었다. 콜트가 문 위에 종을 하나 걸었다. 벨모어에 남아 있던 종이다. 종지기 아이가 이제 열세 살이고, 소리가 그리우면 빌려 가도 된다고 편지에 썼다.

콜트: 한 분 일어나실 때마다 칠게요! 늦잠 주무셨으니까요!
에코: 서쪽에 엔진. 헤이븐이 콜로서스를 군수품으로 등록했대. 어제 날짜로.
리드: 못 가져가게 폭파할까요?
에코: 그럴 거야. 못 가지면 부수는 사람들이니까.`,
  after: `
~ silver_dock 4 0 1.12 0 0 1.05 dusk
종은 그날 열여섯 번 울렸다. 마지막 것은 자정이 지나서 울렸다. 거인들은 한 대씩 넘어졌고 한 대씩 일어났다. 넘어질 때마다 봉인고의 유리가 깨졌다. 유리가 다 깨진 다음부터는 조용했다.

[레프티 l, 콜트 r]
레프티가 크루서블의 화로에 불을 넣었다. 화로는 배에 있었고 문은 가슴에 있었다. 예순일곱 해 동안 식어 있던 쇠가 뚝뚝 소리를 냈다. 레프티는 오른손을 불 앞에 펴 보였다.

레프티: 이 손으로 대포를 열한 문 부었어. 제일 큰 놈은 바다까지 닿았지.
콜트: 알아요. 빅타이드요.
레프티: 이제 뭘 만들지?
콜트: 수문이요. 문짝이 열두 장 필요해요.
레프티: …문짝. 문짝은 처음이네.
---
^ w37b wide 50 50 1.04
[]
거인들은 새벽에 줄을 지어 동쪽으로 걸었다. 걸을 때마다 땅이 천천히 울었다. 마른바다의 언덕마다 타이드포크가 나와 있었다. 손을 흔드는 사람은 없었다. 노래를 불렀다. 렉시는 아이스브레이커의 조종석에서 그 노래를 끝까지 들었다. 아는 가락이었다. 전시실에서 틀어 주던 음악이었다. 가사가 있는 줄은 몰랐다.

"큰 것이 걸어와서 바다를 마셨네.
마시고 앉은 자리에 우리 집이 있었네."
---
~ camp 0 0 1.05 4 0 1.1 night
[렉시:down l, 에코 r]
그날 밤 렉시는 해설문을 처음부터 다시 썼다. 등불 옆에서 네 번 구겼다. 다섯 번째 것을 에코에게 보여 주었다. 이름을 다루는 사람에게 먼저 보이고 싶다고 했다.

<<paper 해설문. 고쳐 씀. 97년 7월
**이 거인들은 바다를 죽였습니다.**
제가 십 년 동안 다르게 말했습니다.
이제 걸어서 갑니다. 어디로 가는지는 직접 보시기 바랍니다.
~ 만져도 됩니다
>>

에코: 첫 줄이 좋아.
렉시(down): 관람객이 무서워하지 않을까요?
에코: 무서워하라고 쓴 거잖아.
렉시: …네. 맞습니다. 맞는 것 같습니다.
---
~ giants_rest 0 0 1.05 4 0 1.14
[탤리 l, 리드 r]
탤리는 자지 않고 거인들의 가슴을 세고 다녔다. 가슴마다 유리문이 하나 있고, 그 안에 어른 키만 한 것이 천천히 뛰었다. 소금으로 움직이는 심장이다. 소금을 먹고 전기를 낸다. 탤리는 유리에 손을 대고 있다가 떼었다. 손자국이 하얗게 남았다. 소금이었다.

탤리: 이거, 거꾸로 돌리면 어떻게 돼요?
리드: 거꾸로요?
탤리: 소금을 먹고 전기를 내잖아요. 전기를 먹이면요.

대답할 사람이 그 자리에 없었다. 노맨스타운에서 자고 있는 열아홉 살짜리 하나가 두 해째 풀고 있는 문제였다.`,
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
    foes: [['sandpiper', 'stern', '1', { name: '헤이븐 접수대' }], ['cormorant', 'stern', '1', { name: '헤이븐 접수대' }], ['sandpiper', 'stern', '2', { name: '헤이븐 접수대' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]],
    hard: [['cormorant', 'stern', '2', { name: '헤이븐 접수대' }], ['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }]],
    props: [{ img: 'museum', x: 6, y: 0, w: 2, h: 2 }, { img: 'museum', x: 12, y: 0, w: 2, h: 2 }, { img: 'warehouse', x: 6, y: 8, w: 2, h: 2 }, { img: 'warehouse', x: 12, y: 8, w: 2, h: 2 }, { img: 'noticeboard', x: 9, y: 2 }, { img: 'streetlamp', x: 5, y: 6 }, { img: 'streetlamp', x: 14, y: 6 }],
    preload: ['belltower'],
    setup(S, k) {
      const P = { reed: [9, 8], echo: [10, 8], tally: [9, 7], paige: [10, 7] }, Q = [[8, 7], [11, 7]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.sleep = [['ice', '아이스브레이커', 'lexi', 'icebreaker', 3, 1], ['cru', '크루서블', 'lefty', 'crucible', 10, 1], ['g7', '일곱 번째 거인', 'robot', 'colossus', 16, 1], ['g9', '아홉 번째 거인', 'robot', 'colossus', 3, 8], ['g12', '열두 번째 거인', 'robot', 'colossus', 16, 8]].map(([id, n, pilot, mech, x, y]) => { const u = k.spawn(S, id, pilot, mech, 'n', x, y, { lv: k.D.expect('w37'), hpK: { story: 1.2, normal: 0.95, hard: 1.35 }[S.diff] }); u.name = n; u.asleep = 1; u.n = 0; u.mv0 = u.mv; u.mv = 0; u.still = 1; return u; }); S.awake = 0;
    },
    rules: [
      { menu: (S, u) => { const g = S.sleep.find(g => g.asleep && g.hp > 0 && Core.dist(g, u) <= 1); if (!g || u.pilot === 'robot') return []; const n = by(u, g); return [{ id: 'wake', label: `${g.name}, 깨운다`, desc: `귀에 대고 두드린다. ${Math.min(4, g.n + n)} / 4${n > 1 ? ' (두 번 몫)' : ''}`, ico: 'flare' }]; },
        act: (S, u, id, k) => { if (id !== 'wake') return null; const g = S.sleep.find(g => g.asleep && g.hp > 0 && Core.dist(g, u) <= 1); g.n += by(u, g); g.touched = S.turn; if (g.n < 4) return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: g.id, text: `${g.n} / 4`, c: '#F0BE3C' }];
          g.asleep = 0; g.still = 0; g.side = 'p'; g.guest = 1; g.mv = g.mv0; g.fall = 1; g.acted = false; g.hp = Math.max(g.hp, Math.round(g.mhp * 0.7)); S.awake++; S.fresh.push(g); for (const v of Kit.ours(S)) Core.addWill(v, 4);
          return [{ t: 'sound', id: 'bell' }, { t: 'join', id: g.id }, { t: 'shake', ms: 400 }, ...Kit.talk({ ice: '렉시: 위를 보시면! 제가 있습니다! 제가 타고 있습니다! 어떻게 탔는지는 모르겠습니다!', cru: '레프티: 일어났냐, 이놈아. 할아버지가 안부 전하란다.', g7: '콜트: 종 쳤어요! 한 분 더요!', g9: '탤리: 일어났어요. 무거운 거 알아요. 천천히요.', g12: '페이지: 반출 번호 12. 기동 확인했습니다. 기침을 하십니다.' }[g.id])]; },
        // 첫걸음은 넘어진다. 옆에 있던 적이 깔린다
        moved: (S, u, p) => { if (!u.fall || !p || !p.length) return []; u.fall = 0; u.acted = true; const ev = [{ t: 'shake', ms: 700 }, { t: 'sound', id: 'boom' }, { t: 'pop', id: u.id, text: '넘어졌다', c: '#FFE9A8' }]; for (const e of Kit.near(S, u, 2, 'e')) ev.push(...Kit.hurt(S, e, 0.35, 1)); if (u.id === 'ice') ev.push(...Kit.talk('렉시: 정면을 보시면 바닥입니다! 바닥이 아주 가깝습니다!\n탤리: 비컨도 처음에 그랬어요! 창피한 거 아니에요!')); else if (Kit.once(S, 'fall1')) ev.push(...Kit.talk('레프티: 구십 년을 누워 있던 다리야. 한 번은 넘어져야 걷지.')); return ev; },
        // 손을 뗀 거인은 한 칸씩 다시 잠든다
        turn: S => { for (const g of S.sleep) if (g.asleep && g.n > 0 && g.touched < S.turn - 1) g.n--; return []; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const g = S.sleep.find(g => g.id === s.d && g.asleep); if (g) { S.flags.lostG = (S.flags.lostG || 0) + 1; ev.push(...Kit.talk('페이지: 다리가 부러졌습니다. 고치려면 한 달입니다.\n렉시(down): 저분은 다리가 제일 예쁜 분인데.')); } } return ev; },
        hud: S => [{ k: '깨어난 거인', v: `${S.awake}/${need(S)}` }],
        marks: S => S.sleep.filter(g => g.asleep && g.hp > 0).map(g => ({ kind: 'spot', x: g.x, y: g.y, n: g.n ? `${g.n} / 4` : g.name, near: 1 })),
        check: S => S.awake >= need(S) ? { win: 1 } : S.sleep.filter(g => g.asleep && g.hp <= 0).length > 5 - need(S) ? { lose: '거인이 너무 많이 부서졌다' } : S.turn > 16 ? { lose: '헤이븐 본대가 도착했다' } : null },
      Kit.R.waves({
        3: { foes: [['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }], ['sandpiper', 'stern', '2', { name: '헤이븐 접수대' }]], opt: 1, say: '*강경파 장교: 군수품이다. 못 가져가면 부숴라.\n렉시: 만지지 마십시오! 해설문에 적혀 있습니다!' },
        5: { foes: [['cormorant', 'stern', '2', { name: '헤이븐 접수대' }], ['cutter', 'stern', '1', { name: '폭파조', ai: 'raid' }]], opt: 1 },
        7: { foes: [['sandpiper', 'stern', '1', { name: '헤이븐 접수대' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]], hard: [['cormorant', 'stern', '1', { name: '헤이븐 접수대' }]], opt: 1 },
        9: { foes: [['cormorant', 'stern', '1', { name: '헤이븐 접수대' }], ['cutter', 'stern', '2', { name: '폭파조', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
탤리: 비컨이 옆에서 두드리면 두 번 몫이에요! 아는 사이라서요!
렉시: 아이스브레이커 님은 제가 깨우게 해 주세요! 십 년 동안 말을 걸었거든요!`,
      6: `
에코: 손을 떼면 다시 잠들어. 한 대씩 끝내.
페이지: 순서는 가까운 것부터입니다. 규정은 없습니다. 제가 지금 정했습니다.`,
    },
    intro: `
페이지: 다섯 대가 문 가까이에 있습니다. 이 가운데 넷만 일어나면 나머지를 끌고 나올 수 있습니다.
레프티: 귀는 어깨 옆이야. 네 번. 쉬지 말고.
에코: 깨우는 사람은 그동안 못 싸워. 옆에 하나씩 서 줘.
렉시: 관람은, 오늘로 마지막입니다! 손잡이를 꼭 잡아 주십시오!`,
    goal: S => [`잠든 거인을 ${need(S)}대 깨운다`, '옆에 서서 네 번 두드린다. 비컨은 두 번 몫이다. 한 턴 넘게 손을 떼면 다시 잠든다. 깨어난 거인은 첫걸음에 넘어지고, 옆에 있던 적이 깔린다'],
    result: S => ({ parts: 3 + (5 - (S.flags.lostG || 0) >= 5 ? 3 : 0), note: `깨어난 거인 ${S.awake}대. 고칠 거인 ${S.flags.lostG || 0}대` }),
    outro: `
*강경파 장교: …걷는다. 저것들이 걷는다. 물러나! 전부 물러나!
콜트: 종 칠게요! 다 일어나실 때까지요!
렉시: 뒤를 보시면, 아직 주무시는 분들이 계십니다. 천천히 깨워 드리겠습니다.`,
  },
});

}
