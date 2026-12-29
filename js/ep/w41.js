// 물길 41화 「첫 삽」: 운하 공사 첫날. 공장 경비대를 막으면서 밀물 전에 물길을 판다. 5턴에는 양쪽 다 점심을 먹는다
{
const CUT = [[17, 6], [16, 6], [15, 6], [14, 6], [13, 6], [12, 6], [11, 6], [11, 5], [11, 4], [10, 4], [9, 4], [8, 4], [7, 4]];
const NEED = { story: 6, normal: 8, hard: 9 }, POW = { colt: 6, tally: 5, lefty: 5, paige: 4, skye: 4, reed: 3 }, pow = u => POW[u.id] || 2;
const front = S => (S.dig < CUT.length ? { x: CUT[S.dig][0], y: CUT[S.dig][1] } : null);
const scoop = (S, n) => { const ev = [], cells = []; S.load += n; while (S.dig < CUT.length && S.load >= NEED[S.diff]) { S.load -= NEED[S.diff]; const f = front(S); S.terr[f.y][f.x] = 'w'; cells.push(f); S.dig++; } if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); if (S.dig >= 6 && Kit.once(S, 'half')) ev.push(...Kit.talk('스카이: 물이 와요! 파는 대로 따라 들어와요!\n*윌로우: 잘하고 있어요, 스카이. 그대로 앞으로 가요.')); return ev; };
Kit.add('w41', {
  title: '첫 삽', en: 'The First Shovel', when: '조약 98년 8월', where: '하버스엔드', thumb: 'first_shovel',
  mood: { before: 'route_w', after: 'route_w', prep: 'route_w' },
  before: `
@상황
+ 지난 이야기 | 카르덴에 물을 보내려고 운하를 파기로 했다. 올드라이트 주민도 투표로 찬성했다.
+ 지금 | 바다가 있던 포구 하버스엔드에 3천 명이 모였다. 오늘 첫 삽을 뜬다.
+ 할 일 | 밀물이 오기 전에 첫 물길을 판다. 막으러 오는 공장 경비대를 막는다.
~ dry_harbor 0 0 1.05 4 0 1.12
@곳 하버스엔드 포구 | 조약 98년 8월
[페이지 l, 리드 r]
페이지: 운하 공사 첫날입니다. 여기서 드라이웰까지 310킬로미터를 파야 합니다.
리드: 바닷물이 고원에 닿으면 거대 로봇 콜로서스의 동력로로 민물을 만들어요.
페이지: 카르덴은 물이 없어서 전쟁을 해 왔습니다. 운하가 되면 싸울 까닭이 줄어듭니다.
페이지: 그런데 규정집에는 운하를 파는 규정이 없습니다. 제가 새로 써야 합니다.
리드: 그럼 제1조는 뭐로 할까요?
페이지: …'점심을 거르지 말 것'으로 하겠습니다.
리드: 좋네요. 꼭 지켜요!
---
[콜트 l, 리드 r]
콜트: 대장, 왜 여기서부터 파요? 물이 하나도 없는데요.
리드: 여기는 원래 바닷가 포구였어. 66년 전에 바닷물을 다 퍼냈지.
[윌로우:down l, 리드 r]
윌로우(down): 내가 했어요. 여기 사람이 사는 걸 알면서도 펌프를 돌렸어요.
윌로우: 그래서 첫 삽은 내가 뜨고 싶어요. 이 사람들한테 바다를 돌려주고 싶어요.
---
~ salt_road 0 0 1.05 4 0 1.12
@곳 하버스엔드로 오는 길 | 같은 날
[캐시 l, 에코 r]
캐시: 에코, 오랜만이야. 일할 사람을 200명 데려왔어. 삽도 다 챙겨 왔고.
에코: 2년 만이네, 캐시. 저 사람들은 누구야?
캐시(down): 내가 솔트필드 지하 공장의 위치를 팔고 받은 통행증 있잖아. 그걸 쓴 사람들이야.
에코: …그 정보 때문에 카르덴이 솔트필드를 포격했지.
캐시(down): 그래. 저 사람들도 얼마 전에 알았어. 삯은 안 받고 일하겠대.
에코: 너를 다 용서한 건 아니야. 그래도 와 줘서 고마워. 같이 파자.
---
~ dry_harbor 4 0 1.12 0 0 1.05
^ w41a wide 50 50 1.03
윌로우가 삽을 들고 마른 바닥에 섰다. 일꾼들이 모자를 벗고 지켜보았다.
@ press 윌로우의 삽을 함께 밟는다
+ 윌로우는 82살이다. 삽을 밟자 굳은 소금땅이 갈라졌다.
+ 숨이 차서 한 번 쉬었다. 스카이가 의자를 가져왔지만 앉지 않았다.
+ 다시 힘껏 밟았다. 첫 삽의 흙이 나왔다. 모두가 손뼉을 쳤다.
---
[윌로우 l, 스카이 r]
윌로우: 됐어요. 이제 젊은 사람들이 파요. 내 웰스프링은 스카이가 타고요.
스카이: 제가요? 그건 할머니 기체잖아요!
윌로우: 이제 스카이 거예요. 나는 여기 앉아서 물이 들어오는 걸 볼게요.
---
[에코 l, 페이지 r]
에코: 옆 공장에서 사이렌이 울려. 경비대가 이쪽으로 오고 있어.
페이지: 전지를 만드는 솔트셀 공장입니다. 바닷물이 들어오면 공장이 잠깁니다.
[콜트 l, 리드 r]
리드: 공장을 옮기라고 여러 번 말했는데, 결국 막으러 왔네.
콜트: 대장, 오늘 밀물을 놓치면 15일을 기다려야 돼요!
리드: 그럼 오늘 끝내자. 막을 사람과 팔 사람을 나누자!`,
  after: `
~ first_shovel 0 0 1.05 4 0 1.12 dusk
@곳 하버스엔드 포구 | 저녁 6시
[콜트 l, 리드 r]
콜트: 물이 들어왔어요! 진짜 바닷물이에요!
리드: 경비대도 물러갔어. 오늘 파야 할 곳은 다 팠다.
콜트: 90미터 팠어요. 이제… 300킬로미터 넘게 남았네요.
리드: 괜찮아. 내일은 더 많이 파자.
---
^ w41b wide 50 55 1.04
윌로우는 물가에 앉아 바닷물에 발을 담그고 있었다.
[윌로우 l, 스카이 r]
스카이: 할머니, 깊이가 12센티미터예요! 내일은 더 깊어질 거예요!
윌로우: 66년 전에 여기 사람들한테 미안하다는 말을 못 했어요.
윌로우: 이제 조금은 돌려준 것 같아요. 고마워요, 스카이. 발이 시원하네요.
스카이: 할머니, 피곤하면 들어가서 쉬어요.
윌로우: 조금만 더 볼게요.
윌로우가 눈을 감았다. 그리고 다시 뜨지 않았다.
스카이(down): 할머니? …할머니, 대답해 봐요.
---
[조이:down l, 스카이:down r]
조이(down): 스카이 씨. 할머니는 돌아가셨어요. 아프지 않게, 편하게 가셨어요.
스카이(down): 방금까지 얘기했어요. 발이 시원하다고 하셨어요.
조이(down): 네. 물이 돌아온 걸 보고 가셨어요. 정말 기뻐하셨어요.
---
~ dry_harbor 0 0 1.05 -3 0 1.12 night slow
@곳 하버스엔드 포구 | 밤
[코럴:down l, 스카이:down r]
코럴: 나는 이 포구에서 태어났어. 네 할머니가 우리 바다를 없앴고.
스카이(down): 네. 할머니는 평생 그 일을 미안해하셨어요.
코럴: 용서한 건 아니야. 하지만 바다를 돌려준 사람도 네 할머니야.
코럴(down): 그러니까 우리 방식으로 보내 줄게. 우리는 떠난 사람을 배에 태워 보내.
코럴이 노래를 불렀다. 캐시가 윌로우를 배에 눕히고 물에 띄웠다.
[캐시:down l, 스카이:down r]
스카이(down): 캐시 씨, 뱃삯은 얼마예요?
캐시(down): 안 받아. 윌로우 할머니한테는 아무것도 안 받아.
---
~ first_shovel 4 0 1.12 0 0 1.05
@곳 하버스엔드 포구 | 다음 날 아침
[리드 l, 스카이 r]
리드: 스카이, 오늘은 쉬어도 돼요.
스카이: 아니요. 오늘부터 제가 웰스프링을 탈 거예요. 할머니가 맡기셨으니까요.
스카이: 할머니가 살던 드라이웰까지 꼭 물을 보낼 거예요.
리드: 같이 가요. 다 같이 파면 갈 수 있어요.`,
  battle: {
    look: 'harbor', ground: 'gw41', base: ',', music: 'field', item: 'spade', soft: 1,
    map: [
      '####,,,,,,,,,,,,,,WW',
      '####,,2,,,,,,,,,,,WW',
      ',,,,,,2,,,,,,,,,,,,W',
      ',,,,2,,,,,,,,,,,,,,W',
      ',,,,,,,,,,,,,,,,,,,W',
      ',,c,,,,,,,,,,,,,,,,W',
      '3,,,,,,,,,,,,,1111WW',
      '3,,,,,,,,,,,,,1111WW',
      ',,,,,,c,,,,,,,1111WW',
      ',,,,,,,,,,,,,,,,,,,W',
      '33,,,,oo,,,,,,,,##,W',
      ',,,,,,oo,,,,,,,,##,W'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'colt', 'paige', 'skye'], pick: ['cash', 'tally', 'flint', 'lefty', 'newt'], n: 7 },
    foes: [['cormorant', 'guardman', '2', { name: '공장 경비대' }], ['sandpiper', 'guardman', '2', { name: '공장 경비대' }], ['sandpiper', 'guardman', '2', { name: '공장 경비대', ai: 'raid' }], ['cormorant', 'guardman', '3', { name: '공장 경비대' }]],
    hard: [['skua', 'guardman', '3', { name: '경비대장' }]],
    props: [{ img: 'factory', x: 0, y: 0, w: 4, h: 2, tall: 1 }, { img: 'hull_wreck', x: 16, y: 10, w: 2, h: 2 }, { img: 'hull_barn', x: 13, y: 9, w: 2, h: 2 }, { img: 'anchor', x: 9, y: 10 }, { img: 'buoy', x: 4, y: 9 }, { img: 'crane', x: 15, y: 0, w: 2, h: 2, tall: 1 }],
    preload: ['folk'],
    setup(S, k) {
      const P = { reed: [14, 6], echo: [15, 7], colt: [16, 5], paige: [14, 4], skye: [16, 7] }, Q = [[14, 8], [13, 7]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.dig = 0; S.load = 0; S.marksDig = () => front(S); S.gang = [['공사 일꾼들', 17, 5], ['캐시가 데려온 일꾼들', 17, 7]].map(([n, x, y], j) => { const u = k.spawn(S, 'gang' + j, 'none', 'folk', 'n', x, y, { hpK: { story: 4, normal: 3.4, hard: 3.4 }[S.diff] }); u.name = n; u.mv = 3; u.mover = 1; return u; });
    },
    rules: [
      { menu: (S, u) => { const f = front(S), L = []; if (f && Core.dist(u, f) <= 1) L.push({ id: 'dig', label: '땅을 판다', desc: `이 기체는 한 번에 ${pow(u)}만큼 판다. ${NEED[S.diff]}이 모이면 한 칸 나아간다. 지금 ${S.load}`, ico: 't_spade' }); if (S.turn === 5) L.push({ id: 'lunch', label: '점심을 먹는다', desc: 'HP 35%, EN 40, SP 20을 되찾는다. 적도 이번 턴에는 공격하지 않는다', ico: 'ladle' }); return L; },
        act: (S, u, id) => { if (id === 'dig') { S.flags.dug = (S.flags.dug || 0) + 1; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: `+${pow(u)}`, c: '#F0BE3C' }, ...scoop(S, pow(u))]; } if (id !== 'lunch') return null; const h = Math.round(u.mhp * 0.35); u.hp = Math.min(u.mhp, u.hp + h); u.en = Math.min(u.men, u.en + 40); u.sp = Math.min(u.msp, u.sp + 20); S.flags.lunch = (S.flags.lunch || 0) + 1; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: u.id, text: '잘 먹었다', c: '#BFE8C8' }]; },
        // 삽 든 사람들은 파는 자리를 따라 스스로 걷고, 두 칸 안에 적이 있으면 멈춘다
        before: S => { const ev = [], f0 = front(S); for (const g of S.gang) { const f = front(S); if (!f || g.hp <= 0 || g.gone) continue; if (Core.dist(g, f) > 1) ev.push(...Kit.walk(S, g, f)); if (Core.dist(g, f) <= 2 && !Kit.near(S, g, 2, 'e').length) { ev.push({ t: 'pop', id: g.id, text: '+1', c: '#F0BE3C' }, ...scoop(S, 1)); } }
          const f = front(S); if (f && f0) { const e = Kit.foes(S).find(v => Core.dist(v, f) <= 1); if (e && S.turn !== 5) { S.load = Math.max(0, S.load - 2); ev.push({ t: 'pop', id: e.id, text: '흙을 도로 메웠다', c: '#FF9C86' }); } } return ev; },
        enemy: (S, u) => S.turn === 5 ? [{ t: 'pop', id: u.id, text: '점심 식사 중', c: '#FFE9A8' }] : null,
        marks: S => { const f = front(S); return f ? [{ kind: 'path', path: [[18, 6], ...CUT.slice(S.dig)] }, { kind: 'spot', x: f.x, y: f.y, n: '팔 자리', near: 1, soft: 1 }] : []; },
        hud: S => [{ k: '판 길이', v: `${S.dig}/${CUT.length}` }, { k: '밀물까지 남은 턴', v: Math.max(0, 11 - S.turn) }],
        check: S => S.dig >= CUT.length ? { win: 1 } : S.turn > 10 ? { lose: '밀물을 놓쳤다. 다음 큰 밀물은 15일 뒤에 온다' } : S.gang.every(g => g.hp <= 0) ? { lose: '일꾼들이 모두 다쳐서 공사를 할 수 없다' } : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'guardman', '2', { name: '공장 경비대' }], ['cormorant', 'haven', '3', { name: '수비대', ai: 'raid' }]], opt: 1, say: '*경비대장: 공사를 멈추십시오! 물이 들어오면 우리 공장이 잠깁니다!\n*코럴: 여기는 원래 바다였어! 공장이 나중에 들어온 거야!' },
        6: { foes: [['skua', 'haven', '3', { name: '수비대장' }], ['sandpiper', 'guardman', '2', { name: '공장 경비대', ai: 'raid' }]], hard: [['cormorant', 'haven', '3', { name: '수비대' }]], opt: 1, say: '*수비대장: 점심은 다 드셨습니까? 그럼 다시 막겠습니다!\n리드: 예의 바른 분이네요. 그래도 물러설 수는 없어요!' },
        8: { foes: [['cormorant', 'haven', '2', { name: '수비대' }]], hard: [['sandpiper', 'guardman', '3', { name: '공장 경비대', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
콜트: 대장, 팔 자리 옆에 서면 땅을 팔 수 있어요! 저는 한 번에 많이 파요!
페이지: 적이 그 자리에 서면 흙을 도로 메웁니다. 가까이 못 오게 하십시오.`,
      4: `
캐시: 내가 데려온 200명은 내가 지킬 거야. 이번에는 아무도 안 죽게 할 거야.
에코: …그래. 나도 같이 지킬게.`,
      5: `
~ siren
페이지: 정오입니다. 제1조에 따라 점심을 먹습니다.
*경비대장: 저희도 점심시간입니다. 한 시까지는 공격하지 않겠습니다.
리드: 고마워요! 그럼 한 시에 다시 해요! 다들 먹고 기운 차려요!`,
      7: `
*윌로우: 스카이, 서두르지 않아도 돼요. 잘하고 있어요.
스카이: 할머니, 꼭 보고 계세요! 곧 물이 들어와요!`,
    },
    intro: `
페이지: 밀물은 10턴 뒤에 들어옵니다. 그 전에 물길을 끝까지 파야 합니다.
콜트: 저하고 콜로서스가 제일 많이 파요! 나머지가 경비대를 막아 주세요!
에코: 일꾼들도 옆에서 같이 파고 있어. 적이 가까이 오면 못 파니까 지켜 줘.
리드: 경비대도 월급 받고 일하러 나온 사람들이에요. 다치게 하지 말아요.
스카이: 웰스프링을 혼자 모는 건 처음이에요. 떨려요!
*윌로우: 괜찮아요. 내가 여기서 보고 있어요.`,
    goal: ['10턴 안에 물길을 끝까지 판다', '팔 자리 옆에서 "땅을 판다"를 고른다. 콜트의 파일드라이버와 콜로서스가 많이 판다. 적이 그 옆에 서면 흙을 도로 메운다. 일꾼들이 모두 쓰러지면 진다. 5턴은 점심시간이라 적이 공격하지 않는다'],
    result: S => ({ parts: 2 + Math.min(4, S.flags.lunch || 0), note: `첫 물길에 바닷물이 들어왔다. 점심을 먹은 사람 ${S.flags.lunch || 0}명` }),
    outro: `
스카이: 다 팠어요! 할머니, 바닷물이 들어와요!
*경비대장: 공장에 물이 들어온다! 전원 밖으로 피하십시오!
콜트: 해냈다! 밀물 전에 끝냈어요!
리드: 다친 사람부터 찾아요! 경비대 쪽도 같이 봐 줘요!`,
  },
});
}
