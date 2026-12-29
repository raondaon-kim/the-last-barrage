// 물길 41화 「첫 삽」: 싸우는 데 쓰는 기체와 파는 데 쓰는 기체를 턴마다 나눈다. 다섯째 턴에는 저쪽도 점심을 먹는다
{
const CUT = [[17, 6], [16, 6], [15, 6], [14, 6], [13, 6], [12, 6], [11, 6], [11, 5], [11, 4], [10, 4], [9, 4], [8, 4], [7, 4]];
const NEED = { story: 6, normal: 8, hard: 9 }, POW = { colt: 6, tally: 5, lefty: 5, paige: 4, skye: 4, reed: 3 }, pow = u => POW[u.id] || 2;
const front = S => (S.dig < CUT.length ? { x: CUT[S.dig][0], y: CUT[S.dig][1] } : null);
const scoop = (S, n) => { const ev = [], cells = []; S.load += n; while (S.dig < CUT.length && S.load >= NEED[S.diff]) { S.load -= NEED[S.diff]; const f = front(S); S.terr[f.y][f.x] = 'w'; cells.push(f); S.dig++; } if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); if (S.dig >= 6 && Kit.once(S, 'half')) ev.push(...Kit.talk('스카이: 물이 와요! 진짜로 따라와요!\n*윌로우: 따라오지요. 물은 길만 있으면 어디든 가요.')); return ev; };
Kit.add('w41', {
  title: '첫 삽', en: 'The First Shovel', when: '조약 98년 8월', where: '하버스엔드', thumb: 'first_shovel',
  mood: { before: 'route_w', after: 'route_w', prep: 'route_w' },
  before: `
= 조약 98년 8월 3일 : 노맨스타운에서 삽을 빌림. 많이. 돌려줄 날은 아직 모름. // 한 주 만에 천이백 자루가 모였음
~ dry_harbor 0 0 1.05 4 0 1.12
<<log 운하 공사 일지. 첫 장. 조약 98년 8월
자리 | 하버스엔드 포구. 예순여섯 해 전에 말린 곳
갈 곳 | 드라이웰. 삼백십 킬로미터
감독 | 리드 위트록
깊이 | 배 한 척이 지나갈 만큼
**규정** | 없음
>>

[페이지 l, 리드 r]
페이지는 규정집을 앞에서부터 넘겼다. 둑을 쌓는 규정은 사백십팔 쪽이었다. 둑을 여는 규정은 한 줄도 없었다. 페이지가 규정집을 덮었다. 덮는 것을 본 사람이 없어서 다들 잠깐 조용했다.

페이지: 규정에 없는 공사입니다. 규정부터 써야 합니다.
리드: 그럼 제일 중요한 것부터 쓸까요?
페이지: 통상 목적을 먼저 씁니다.
리드: 점심은요?
페이지: …제1조. 점심을 거르지 말 것.
---
~ salt_road 0 0 1.05 4 0 1.12
[캐시 l, 에코 r]
캐시는 두 해 만에 돌아왔다. 돛수레 스무 대를 끌고 서쪽에서 왔다. 수레마다 사람이 열씩 타고 있었다. 다들 삽을 메고 있었다. 87년 3월에 통행증을 받은 이백 명이었다. 그때 아기였던 둘은 열두 살이었다.

캐시: 내가 시킨 거 아니야. 통행증 값을 벌겠대. 몇 번을 말려도 안 들어.
에코: 장부 줄까.
캐시: 네가 갖고 있어. …한 줄만 적어 줘. 삽 이백 자루.

에코가 그 줄을 적었다. 삯을 적는 칸은 캐시가 손가락으로 가렸다.
---
^ w41a wide 50 50 1.03
[]
첫 삽은 윌로우가 뜨기로 했다. 여든두 살이었다. 예순여섯 해 전 여기 말린 자리에 펌프 구멍이 아직 있었다. 윌로우는 박수를 치지 말아 달라고 미리 부탁해 두었다. 삼천 명이 모자를 벗고 서 있었다.
---
@ press 삽을 밟는다
+ 발로 삽을 밟았다. 소금 껍질이 갈라졌다. 윌로우는 한 번 쉬었다.
+ 스카이가 의자를 가져왔다. 앉지 않았다. 의자에 모자를 올려놓았다.
+ 두 번째로 쉬었다. 코럴이 옆에 와서 섰다. 거들지는 않았다.
+ 세 번째로 쉬고, 떴다. 찻숟가락으로 열 번쯤 될 흙이었다.
---
[윌로우 l, 스카이 r]
윌로우: 됐어요. 나머지는 젊은 사람들이 해요.
스카이: 할머니, 웰스프링은요?
윌로우: 네가 타요. 나는 구경할래요. 여기서는 늘 등 돌리고 있었거든요.

그때 공장에서 사이렌이 울렸다. 솔트셀 공장은 포구에서 제일 낮은 자리에 있었다. 물이 들어오면 거기부터 젖는다.`,
  after: `
~ first_shovel 0 0 1.05 4 0 1.12 dusk
일은 여섯 시에 끝났다. 페이지가 버라지의 옛 배수문을 손바닥만큼 열었다. 규정 없이 여는 첫 번째 문이었다. 물은 천천히 왔다. 어린아이가 걷는 속도였다. 정말로 아이 하나가 물 앞에서 뒷걸음질로 걸으며 길을 안내했다.

[콜트 l, 리드 r]
콜트: 감독님. 우리 오늘 몇 미터 팠어요?
리드: 구십 미터요. 삼백십 킬로미터 가운데요.
콜트: 그럼 며칠 남은 거예요?
리드: 세지 말까요, 우리?
---
^ w41b wide 50 55 1.04
[]
윌로우는 삽에 기대앉아 있었다. 물이 신발을 적실 만큼 들어오자 발을 들지 않고 그대로 두었다. 양말까지 젖었다. 스카이가 옆에 앉아 숫자를 말해 주었다. 깊이 십이 센티미터. 소금기는 3.4퍼센트. 할머니는 눈을 감고 듣고 있었다.

스카이: 할머니. 내일은 더 깊어질 거예요. 확률은…

스카이는 확률을 말하지 않았다. 할머니의 손이 삽자루에서 내려와 물에 잠겨 있었다. 물이 드나들 때마다 손가락이 조금씩 움직였다. 물이 움직이는 것이었다.
---
[스카이:down l, 조이 r]
조이가 와서 손목을 잡았다. 오래 잡고 있었다. 농담은 하지 않았다. 자기 외투를 벗어 윌로우의 무릎에 덮었다. 젖을 텐데, 하고 누가 말했다. 조이는 괜찮다고 했다. 이분은 젖는 걸 좋아하신다고 했다.
---
~ dry_harbor 0 0 1.05 -3 0 1.12 night slow
[코럴:down l]
코럴이 물가로 내려왔다. 한참 서 있었다. 그러다가 불렀다. 처음 줄부터 끝까지, 그물에 고기가 있던 아침부터, 거인들이 걸어 들어온 데까지. 우리는 거기서 끝나는 줄 알았다. 하버스엔드 사람들도 그런 줄 알았다. 코럴은 멈추지 않았다.

<<notebook 바다를 죽인 거인들. 4절
문턱까지 물이 돌아온 저녁에
거인 하나가 신을 벗었네
짜더냐, 하고 내가 물으니
짜다, 하고 발을 담갔네
~ 조약 98년 8월 3일에 지음. 지은 사람 코럴 하버
>>

[코럴:down l, 스카이:down r]
코럴: 용서한 거, 아니야.
스카이: 네.
코럴: 끝까지, 부른 거야. 이제.
---
[캐시:down l, 스카이:down r]
캐시가 제일 좋은 배를 물에 띄웠다. 바퀴를 떼니 정말 배였다. 윌로우를 거기에 눕히고 삽을 옆에 놓았다. 타이드포크는 바다에서 산 사람을 그렇게 보낸다. 윌로우는 바다에서 산 사람이 아니었다. 아무도 그 말을 하지 않았다.

스카이: 뱃삯이 얼마예요?
캐시: 공짜야.

에코가 캐시를 돌아보았다. 열두 해를 알고 지냈는데 그 말을 하는 것을 처음 들었다.
---
~ first_shovel 4 0 1.12 0 0 1.05
<<log 운하 공사 일지. 조약 98년 8월 3일
판 길이 | 90미터
물 | 들어옴. 신발이 젖을 만큼
다친 사람 | 없음
떠난 사람 | 윌로우 데일, 82
**제2조** | 힘들면 세 번까지 쉴 것
~ 페이지 올던 씀
>>

이튿날 스카이가 웰스프링의 조종석에 앉았다. 방석이 세 장 깔려 있었다. 할머니는 키가 작았다. 스카이는 아니었다. 빼지 않고 앉았더니 머리가 천장에 닿았다. 그날 하루 동안 고개를 숙이고 땅을 팠다. 방석은 그 뒤로도 세 장이었다.`,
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
      S.dig = 0; S.load = 0; S.marksDig = () => front(S); S.gang = [['삽 든 사람들', 17, 5], ['캐시의 이백 명', 17, 7]].map(([n, x, y], j) => { const u = k.spawn(S, 'gang' + j, 'none', 'folk', 'n', x, y, { hpK: { story: 4, normal: 3.4, hard: 3.4 }[S.diff] }); u.name = n; u.mv = 3; u.mover = 1; return u; });
    },
    rules: [
      { menu: (S, u) => { const f = front(S), L = []; if (f && Core.dist(u, f) <= 1) L.push({ id: 'dig', label: '판다', desc: `이 기체는 ${pow(u)}만큼 판다. 한 칸에 ${NEED[S.diff]}, 지금 ${S.load}`, ico: 't_spade' }); if (S.turn === 5) L.push({ id: 'lunch', label: '점심을 먹는다', desc: '제1조. HP 35%, EN 40, 마음 20을 되찾는다. 저쪽도 이번 턴에는 쏘지 않는다', ico: 'ladle' }); return L; },
        act: (S, u, id) => { if (id === 'dig') { S.flags.dug = (S.flags.dug || 0) + 1; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: `+${pow(u)}`, c: '#F0BE3C' }, ...scoop(S, pow(u))]; } if (id !== 'lunch') return null; const h = Math.round(u.mhp * 0.35); u.hp = Math.min(u.mhp, u.hp + h); u.en = Math.min(u.men, u.en + 40); u.sp = Math.min(u.msp, u.sp + 20); S.flags.lunch = (S.flags.lunch || 0) + 1; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: u.id, text: '잘 먹었다', c: '#BFE8C8' }]; },
        // 삽 든 사람들은 파는 자리를 따라 스스로 걷고, 두 칸 안에 적이 있으면 멈춘다
        before: S => { const ev = [], f0 = front(S); for (const g of S.gang) { const f = front(S); if (!f || g.hp <= 0 || g.gone) continue; if (Core.dist(g, f) > 1) ev.push(...Kit.walk(S, g, f)); if (Core.dist(g, f) <= 2 && !Kit.near(S, g, 2, 'e').length) { ev.push({ t: 'pop', id: g.id, text: '+1', c: '#F0BE3C' }, ...scoop(S, 1)); } }
          const f = front(S); if (f && f0) { const e = Kit.foes(S).find(v => Core.dist(v, f) <= 1); if (e && S.turn !== 5) { S.load = Math.max(0, S.load - 2); ev.push({ t: 'pop', id: e.id, text: '흙을 도로 메운다', c: '#FF9C86' }); } } return ev; },
        enemy: (S, u) => S.turn === 5 ? [{ t: 'pop', id: u.id, text: '점심', c: '#FFE9A8' }] : null,
        marks: S => { const f = front(S); return f ? [{ kind: 'path', path: [[18, 6], ...CUT.slice(S.dig)] }, { kind: 'spot', x: f.x, y: f.y, n: '파는 자리', near: 1, soft: 1 }] : []; },
        hud: S => [{ k: '판 길이', v: `${S.dig}/${CUT.length}` }, { k: '밀물까지', v: Math.max(0, 11 - S.turn) }],
        check: S => S.dig >= CUT.length ? { win: 1 } : S.turn > 10 ? { lose: '밀물을 놓쳤다. 다음 큰물은 보름 뒤다' } : S.gang.every(g => g.hp <= 0) ? { lose: '삽 든 사람들이 모두 다쳤다' } : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'guardman', '2', { name: '공장 경비대' }], ['cormorant', 'haven', '3', { name: '수비대', ai: 'raid' }]], opt: 1, say: '*경비대장: 거기, 삽 내려놓으십시오! 그 땅은 회사 땅입니다!\n코럴: 땅이래. 바다 바닥을, 땅이래.' },
        6: { foes: [['skua', 'haven', '3', { name: '수비대장' }], ['sandpiper', 'guardman', '2', { name: '공장 경비대', ai: 'raid' }]], hard: [['cormorant', 'haven', '3', { name: '수비대' }]], opt: 1, say: '*수비대장: 식사들 하셨습니까? 그럼 계속하겠습니다.\n리드: 저분, 예의는 바르네요.' },
        8: { foes: [['cormorant', 'haven', '2', { name: '수비대' }]], hard: [['sandpiper', 'guardman', '3', { name: '공장 경비대', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
콜트: 말뚝은 박아만 봤지, 이걸로 땅을 파 보기는 처음이에요!
페이지: 규정에는 없습니다. 하지만 잘하고 계십니다. 이건 제 의견입니다.`,
      4: `
캐시: 저 이백 명 앞은 내가 봐. 이번에는 뭐가 있는지 물어보고 왔어. 다 물어봤어.
에코: …그래.`,
      5: `
~ siren
페이지: 정오입니다. 제1조를 시행합니다.
*공장 경비병: 어… 저희도 정오입니다. 사이렌이 울려서요.
리드: 그럼 한 시에 다시 할까요?
*경비대장: …한 시에 뵙겠습니다.`,
      7: `
*윌로우: 스카이, 너무 깊이 푸지 말아요. 물도 숨이 차요.
스카이: 할머니, 앉아 계세요!
*윌로우: 앉아 있어요. 잘 보여요.`,
    },
    intro: `
페이지: 밀물은 열 번째 턴에 들어옵니다. 그때까지 고랑이 언덕 아래에 닿아야 합니다.
콜트: 싸우는 사람하고 파는 사람을 나눠야겠네요. 다 싸우면 못 파고, 다 파면 못 막고.
리드: 다치게 하지는 말아요. 저 사람들, 월급 받고 나온 거예요.
스카이: 웰스프링, 처음 혼자 몰아요. 떨리는데요. 떨려도 돼요?
*윌로우: 돼요. 나도 떨렸어요. 그때는 떨린다고 말할 데가 없었고요.`,
    goal: ['밀물이 오기 전에 고랑을 끝까지 판다', '파는 자리 옆에서 "판다"를 고르면 고랑이 나아간다. 파일드라이버와 콜로서스가 많이 판다. 적이 그 옆에 서면 흙을 도로 메운다. 다섯째 턴은 점심시간이다'],
    result: S => ({ parts: 2 + Math.min(4, S.flags.lunch || 0), note: `점심을 먹은 사람 ${S.flags.lunch || 0}명` }),
    outro: `
스카이: 닿았어요! 닿았어요, 할머니!
*경비대장: 공장이, 젖습니다. 젖고 있습니다. …신발 벗고 나와들.
콜트: 허리 폈다! 다들 허리 펴요!`,
  },
});
}
