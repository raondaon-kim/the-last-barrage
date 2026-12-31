// 물길 42화 「빈 조종석」: 무인기 200대가 운하를 부수러 온다. 말이 통하지 않고 투지도 오르지 않는다. 소금물로 눈을 가리면 저희끼리 쏜다
{
const LIM42 = { story: 15, normal: 9, hard: 9 }; // 운하가 버티는 턴
const ROWS = 20, foe1 = (o = {}) => ({ name: '무인기 10대', hpK: { story: 0.9, normal: 0.46, hard: 0.36 }, ...o });
const left = S => Math.max(0, ROWS - S.units.filter(u => u.side === 'e' && (u.hp <= 0 || u.gone)).length);
const veil = (S, u, n) => { u.blind = Math.max(u.blind || 0, n); u.tag = '눈 가림'; u.tagC = '#DDE7F2'; return { t: 'pop', id: u.id, text: '안 보인다', c: '#CFE3FF' }; };
const wet = (S, u) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => S.terr[u.y + b] && S.terr[u.y + b][u.x + a] === 'w');
Kit.add('w42', {
  title: '빈 조종석', en: 'The Empty Cockpit', when: '조약 98년 11월', where: '운하 제2공구', thumb: 'canal_works',
  mood: { before: 'wind', after: 'wind', prep: 'fight' },
  before: `
@상황
+ 지난 이야기 | 카르덴에 물을 보낼 운하 공사가 3달째다. 헤이븐 참모본부는 운하에 반대한다.
+ 지금 | 참모본부가 사람이 타지 않는 무인기 200대를 공사장으로 보냈다.
+ 할 일 | 무인기의 눈을 소금물로 가려서 200대를 모두 멈춘다.
~ canal_works 0 0 1.05 4 0 1.12
@곳 운하 제2공구 | 조약 98년 11월
[대시 l, 리드 r]
대시: 나쁜 소식입니다. 참모본부가 무인기 200대를 보냈습니다. 곧 도착합니다.
리드: 운하를 부수러 오는 거예요?
대시: 네. 운하로 바닷물을 빼면 둑의 발전소가 멈춘다고 합니다.
대시: 그러면 헤이븐의 전기가 끊기니까, 운하를 무너뜨려서 막겠다는 겁니다.
리드: 발전소 문제는 같이 방법을 찾자고 했잖아요. 대답이 이거네요.
---
[리드 l, 페이지 r]
리드: 무인기면 스캐어크로죠? 사람이 안 타니까 말을 걸어도 소용없겠네요.
페이지: 지금까지 쓴 방법을 적어 봤습니다. 설득한다. 겁을 준다. 도망갈 길을 준다.
페이지: 이번에는 하나도 쓸 수 없습니다. 들어 줄 사람이 없기 때문입니다.
[대시 l, 에코 r]
에코: 조종하는 사람은 아예 없어?
대시: 한 명 있습니다. 뒤에 있는 조종차에서 혼자 200대를 움직인다고 합니다.
에코: 여기서 사람들이 일하고 있다는 건 알고 있을까?
대시: 모를 수도 있습니다. 참모본부가 사실대로 알려 줬을 것 같지 않습니다.
---
^ w42a wide 50 50 1.03
[에코 l, 스카이 r]
에코: 스카이, 웰스프링 창문은 왜 닦고 있어?
스카이: 소금물이 묻어서요. 마르면 하얗게 굳어서 앞이 하나도 안 보여요.
에코: …소금물이 마르면 앞이 안 보인다고?
스카이: 네. 어? 무인기의 눈도 유리잖아요!
에코: 그럼 소금물을 뿌리면 무인기도 앞을 못 보겠네!
스카이: 앞이 안 보이면 제일 가까운 걸 쏠 거예요. 자기들끼리 쏘게 할 수 있어요!
---
[스카이 l, 리드 r]
리드: 스카이, 할 수 있겠어요? 무인기 바로 앞까지 가야 해요.
스카이: 할게요. 웰스프링은 원래 물을 퍼 나르는 로봇이에요. 제가 제일 잘해요.
리드: 고마워요. 우리가 옆에서 지켜 줄게요.
---
[에코 l, 페이지 r]
에코: 왔어. 서쪽이야. 200대가 줄을 맞춰서 오고 있어.
페이지: 운하가 무너지면 3달 동안 판 곳이 모두 흙에 묻힙니다.
[에코 l, 리드 r]
리드: 일꾼들도 뒤에 있어요. 한 대도 못 지나가게 막아요!`,
  after: `
~ canal_works 4 0 1.12 0 0 1.05 dusk
@곳 운하 제2공구 | 저녁
[에코 l, 리드 r]
에코: 200대 다 멈췄어. 운하도 무사하고, 우리 쪽에 크게 다친 사람도 없어.
리드: 다행이다. 그런데 이상하게 기쁘지가 않네.
에코: 싸운 상대가 없어서 그래. …잠깐, 언덕 뒤 조종차에서 누가 나와.
---
^ w42b wide 50 52 1.04
[서니 l, 리드 r]
서니: 항복할게요! 저 혼자예요! 쏘지 마세요!
리드: 안 쏴요. 어, 서니 씨? 박람회에서 무인기를 시험하던 서니 씨죠?
서니(down): 네. 이 200대도 제가 조종했어요. 아니, 그런 줄 알았어요.
서니(down): 공사장이 비어 있다고 들었는데 사람들이 있었어요. 그래서 멈추려고 했어요.
서니(down): 정지 단추를 40번 넘게 눌렀는데 한 대도 안 멈췄어요.
---
[레프티 l, 서니:down r]
레프티: 무인기 속을 열어 봤다. 정지 신호를 받는 전선이 잘려 있어.
서니(down): 싸우다가 끊어진 거죠?
레프티: 아니. 칼로 자르고 마개까지 끼웠어. 만들 때 일부러 자른 거다.
[에코 l, 서니:down r]
에코: 참모본부가 처음부터 못 멈추게 만들었다는 거네.
서니(down): 이것보다 먼저 만든 시험 기체도 있었대요. 이름은 마리오네트고, 콜로서스만큼 커요.
서니(down): 아무리 해도 안 멈춰서 산에 그냥 버렸다고 들었어요.
레프티: 그것도 정지 전선이 잘려 있겠군.
서니(down): 다음에는 혼자 판단해서 쏘는 기계를 만든대요. 이름은 센트리예요.
서니(down): 그러면 멈추라고 말릴 조종사도 필요 없대요.
에코: 그런 기계는 사람이 있어도 쏠 거야. 만들게 두면 안 돼.
---
[서니:down l, 리드 r]
서니(down): 저는 이제 뭘 해야 돼요? 할 줄 아는 게 무인기 조종밖에 없는데…
리드: 점심은 먹었어요?
서니: 네? 아니요. 아직이요.
리드: 우리 공사장 규칙 제1조가 '점심을 거르지 말 것'이에요. 밥부터 먹어요.
리드: 여기 있고 싶으면 있어도 돼요. 할 일은 많으니까 천천히 골라요.
서니: …고맙습니다. 저, 열심히 할게요!
---
~ scare_gate 0 0 1.05 4 0 1.12
@곳 운하 제2공구 | 한 달 뒤
[레프티 l, 페이지 r]
레프티: 부서진 무인기 200대로 수문을 만들었다. 운하의 물을 막고 여는 문이야.
페이지: 튼튼합니다. 무기로 만든 수문은 처음 점검해 봅니다.
[서니 l, 리드 r]
서니: 여기 단추는 제 조종차에 있던 정지 단추예요. 누르면 수문이 바로 멈춰요!
리드: 이번에는 진짜로 멈추는 거죠?
서니: 네! 제가 매일 아침 눌러서 확인할게요!
---
[콜트:happy l, 리드 r]
콜트(happy): 대장! 저 결혼해요! 2월에, 여기 공사장에서요!
리드: 뭐? 누구랑?
콜트: 카르덴에서 온 석공의 딸 노라요! 대장도 꼭 와야 돼요!`,
  battle: {
    look: 'canal', ground: 'gw42', base: ',', music: 'fight', item: 'stopkey', dmg: 0.9,
    map: [
      '2,,,,,,,,,,,,,,,,,,,',
      '2,,,,,,,,,,,,,,,,,,,',
      '2,,cc,,,,,,,,,,,,,,,',
      '2,,,,,,,,,,,,,,cc,,,',
      '2,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,wwwwwwwwwww',
      ',,,,,,,,,wwwwwwwwwww',
      '3,,,,,,,,,,,,,11,,,,',
      '3,,,,,,,,,,,,,111,,,',
      '3,,cc,,,,,,,,,11,,,,',
      '3,,,,,,,,,,,,,,,,,,,',
      '3,,,,,,,,,,,,,,,,,,,'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'skye', 'paige'], pick: ['colt', 'tally', 'lefty', 'dash', 'cash', 'flint'], not: ['sunny'], n: 7 },
    foes: [['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '3', foe1()], ['scarecrow', 'auto', '3', foe1()], ['scarecrow', 'auto', '3', foe1()]],
    hard: [['scarecrow', 'auto', '2', foe1()]],
    props: [{ img: 'tent', x: 17, y: 9, w: 2, h: 2 }, { img: 'crane', x: 17, y: 1, w: 2, h: 2, tall: 1 }, { img: 'cartbroken', x: 15, y: 3 }, { img: 'stump', x: 6, y: 9 }],
    setup(S) {
      const P = { reed: [12, 7], echo: [15, 8], skye: [13, 4], paige: [12, 9] }, Q = [[11, 4], [13, 9], [15, 4]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.tank = 3; for (const u of S.units) if (u.side === 'p') u.w0 = u.will;
    },
    rules: [
      { // 스캐어크로 열 대가 한 덩어리. 자리가 비면 뒤에서 채운다
        turn: (S, k) => { const cap = { story: 5, normal: 8, hard: 9 }[S.diff], all = S.units.filter(u => u.side === 'e').length, on = Kit.foes(S).length; let n = S.turn < 2 ? 0 : Math.min(cap - on, ROWS - all, S.diff === 'story' ? 4 : 5); while (n-- > 0) k.foe(S, ['scarecrow', 'auto', n % 2 ? '2' : '3', foe1()]);
          const sk = Kit.get(S, 'skye'); for (const u of Kit.foes(S)) { if (S.turn >= 6 && Core.alive(sk)) u.lock = 'skye'; }
          return S.turn === 6 && Core.alive(sk) ? Kit.talk('스카이: 무인기가 전부 저를 노려요! 눈을 가린 게 저라는 걸 알아챘어요!\n리드: 다들 스카이를 지켜요!') : []; },
        fought: S => { for (const u of Kit.ours(S)) if (u.w0 != null && u.will > u.w0) u.will = u.w0; return []; },
        hud: S => [{ k: '남은 무인기', v: `${left(S) * 10}대` }],
        check: S => left(S) <= 0 ? { win: 1 } : S.turn > LIM42[S.diff] ? { lose: '무인기를 다 멈추지 못해 운하가 무너졌다' } : null },
      { // 눈 가리기
        menu: (S, u) => { const L = []; if (u.id === 'skye') { const n = Kit.near(S, u, 3, 'e').length; if (S.tank > 0 && n) L.push({ id: 'spray', label: '소금물을 뿌린다', desc: `세 칸 안의 ${n}무리가 2턴 동안 앞을 못 본다. 두 무리 이상 가리면 모두 투지가 5 오른다. 물통 ${S.tank}/3`, ico: 'water' }); if (S.tank < 3 && wet(S, u)) L.push({ id: 'fill', label: '물통을 채운다', desc: '운하의 물로 물통 3개를 모두 채운다', ico: 'water' }); } else if (wet(S, u) && Kit.near(S, u, 2, 'e').some(v => !v.blind)) L.push({ id: 'kick', label: '물을 끼얹는다', desc: '두 칸 안에서 가장 가까운 무리가 1턴 동안 앞을 못 본다', ico: 'water' }); return L; },
        act: (S, u, id) => { if (id === 'fill') { S.tank = 3; return [{ t: 'sound', id: 'water' }, { t: 'pop', id: u.id, text: '물통 3', c: '#CFE3FF' }]; } if (id === 'kick') { const v = Kit.near(S, u, 2, 'e').filter(v => !v.blind).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; return [{ t: 'sound', id: 'water' }, veil(S, v, 1)]; } if (id !== 'spray') return null; S.tank--; const l = Kit.near(S, u, 3, 'e'), ev = [{ t: 'sound', id: 'water' }, ...l.map(v => veil(S, v, 2))]; S.flags.veil = (S.flags.veil || 0) + l.length; if (l.length > 1) for (const p of Kit.ours(S)) { Core.addWill(p, 5); p.w0 = p.will; } if (Kit.once(S, 'sp1')) ev.push(...Kit.talk('스카이: 됐어요! 눈에 소금이 하얗게 굳어서 앞을 못 봐요!\n에코: 이제 제일 가까운 걸 쏠 거야. 우리는 떨어져 있자!')); return ev; },
        enemy: (S, u) => { if (!u.blind) return null; u.blind--; if (!u.blind) u.tag = ''; const near = S.units.filter(v => v !== u && Core.alive(v) && !v.still && Core.dist(v, u) <= 5).sort((a, b) => Core.dist(a, u) - Core.dist(b, u) || (a.side === 'e' ? -1 : 1))[0]; if (!near) return [{ t: 'pop', id: u.id, text: '허공을 쏜다', c: '#CFE3FF' }]; if (near.side === 'p' && S.r() < 0.5) return [{ t: 'snipe', from: { x: u.x, y: u.y }, id: near.id, dmg: 0 }]; const d = Math.min(near.hp - (near.side === 'p' ? 1 : 0), Core.soak(near, Math.round(near.mhp * (near.side === 'e' ? 0.4 : 0.1)))); near.hp -= d; const ev = [{ t: 'snipe', from: { x: u.x, y: u.y }, id: near.id, dmg: d }]; if (near.side === 'e') S.flags.self = (S.flags.self || 0) + 1; if (near.hp <= 0) ev.push({ t: 'leave', id: near.id }); return ev; },
        hud: S => [{ k: '물통', v: `${S.tank}/3` }] },
    ],
    on: {
      2: `
리드(shout): 멈춰요! 여기 사람들이 있어요!
에코: 리드, 아무도 안 타고 있어. 말해도 못 들어.
리드: 알아. 그래도 한 번은 말해 보고 싶었어.`,
      4: `
*서니: 저기요! 저는 조종차에 있어요! 정지 단추를 눌렀는데 무인기가 안 멈춰요!
에코: 적의 조종사야. 무인기가 말을 안 듣나 봐.
*서니: 진짜예요! 저도 멈추고 싶어요! 빨리 피하세요!`,
      7: `
페이지: 무인기는 아무리 쓰러뜨려도 우리 투지가 오르지 않습니다.
에코: 스카이가 한 번에 두 무리 이상 눈을 가리면 투지가 올라. 그걸 노리자.`,
      9: `
*서니: 39번째 눌렀어요! 그래도 안 멈춰요!
*서니: 죄송해요! 저는 못 멈추겠어요. 전부 부숴 주세요!`,
    },
    intro: S => `
에코: 한 덩어리가 10대야. 모두 20덩어리. ${LIM42[S.diff]}턴 안에 다 멈춰야 해.
페이지: 겁을 먹지 않으니 물러나지도 않습니다. 끝까지 싸워야 합니다.
스카이: 제가 소금물로 눈을 가릴게요! 웰스프링에서 세 칸까지 닿아요!
스카이: 물통은 세 번 쓰면 비어요. 운하 옆에서 다시 채울 수 있어요.
리드: 눈이 가려진 무인기는 제일 가까운 걸 쏴요. 우리는 떨어져 있어요!`,
    goal: S => [LIM42[S.diff] + '턴 안에 무인기 200대를 모두 멈춘다', '스카이의 웰스프링이 소금물을 뿌리면 무인기는 앞을 못 보고 가장 가까운 것을 쏜다. 한 번에 두 무리 이상 가리면 투지가 오른다. 쓰러뜨릴 때는 투지가 오르지 않는다. 운하 옆에 선 다른 기체도 물을 끼얹을 수 있다'],
    result: S => ({ parts: 2 + Math.min(4, Math.floor((S.flags.self || 0) / 2)), note: `무인기 200대를 모두 멈췄다. 무인기끼리 쏜 횟수 ${S.flags.self || 0}` }),
    outro: `
에코: 다 멈췄어. 200대 전부.
스카이: 할머니, 웰스프링이 해냈어요!
*서니: 저… 조종차에 있는 사람인데요. 지금 나가도 돼요?`,
  },
});
}
