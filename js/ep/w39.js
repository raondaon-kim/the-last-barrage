// 물길 39화 「심장」: 이그렛은 심장을 꺼내 놓고 엎드려 있다. 리드의 노란 훈련기는 사십 분만 움직인다
{
const burn = (S, n) => { const a = S.fuel; S.fuel -= n; const r = Kit.get(S, 'reed'), ev = [{ t: 'pop', id: 'reed', text: `-${n}분`, c: '#FFE9A8' }]; if (a > 10 && S.fuel <= 10) ev.push(...Kit.talk('*에코: 십 분 남았어. 심장 옆으로 와.')); if (S.fuel <= 0 && !r.mv0) { r.mv0 = r.mv; r.w0 = r.weapons; r.mv = 0; r.weapons = []; ev.push({ t: 'sound', id: 'click' }, { t: 'pop', id: 'reed', text: '전지가 다 됐다', c: '#FF9C86' }); } return ev; };
Kit.add('w39', {
  title: '심장', en: 'The Heart', when: '조약 98년 2월', where: '드라이웰', thumb: 'heart',
  mood: { before: 'night', after: 'route_w', prep: 'route_w' },
  before: `
= 조약 98년 2월 6일 : 드라이웰, 열한 번째 우물 닫음. 물수레 없음. // 고원에서 온 방송. 그날은 그 한 줄이 다였음
~ dry_wells 0 0 1.05 4 0 1.12
열한 번째 우물이 말랐다. 아이리스가 두레박을 내렸더니 돌 소리가 났다. 한 번 더 내렸다. 같은 소리였다. 글로리아는 줄을 세우지 않았다. 세울 줄이 없었다.

[스카이 l, 윌로우 r]
스카이는 스무 살이 되었다. 메이슨이 남긴 계산식을 두 해째 풀고 있었다. 종이 여백에 "미안합니다"가 세 번 나온다. 스카이는 그 자리마다 별표를 했다. 틀린 곳이 아니라 그 사람이 멈춘 곳이라고 했다.

<<notebook 스카이의 실험 노트. 98년 1월
솔트셀은 소금을 먹고 전기를 낸다.
거꾸로: 전기를 먹이면 바닷물에서 소금을 먹는다. **남는 것이 물이다.**
1차. 연기만 남
9차. 할머니가 안경을 태움
23차. **한 컵**
~ 마을 하나에는 이그렛의 심장만 한 것이 필요함
>>
---
^ w39a wide 50 50 1.03
[스카이 l, 리드 r]
스카이: 이그렛의 심장이요. 꺼내면 다시 못 걸을지도 몰라요. 못 걸을 확률이 팔십오 퍼센트예요.
리드: 물이 나올 확률은요?
스카이: 그것도 팔십오요.

리드는 이그렛의 무릎에 손을 얹었다. 아홉 해를 같이 걸은 다리다. 쟁기를 끈 자국이 있고 고치다 만 자국이 있다. 체이스가 그려 놓은 분필 동그라미도 반이 남아 있다.

리드: 할까요?
에코(down): 네 다리잖아.
리드: 네. …해요. 해 봐요.
---
~ museum_plover 0 0 1.05 4 0 1.1 night
[대시 l, 렉시 r]
타고 싸울 것이 없어졌다. 대시가 사흘 뒤에 무언가를 천에 싸서 가지고 왔다. 헤이븐포트 박물관에 있던 것이라고 했다. 렉시가 관람 번호를 외우고 있었다.

대시: 저는 원래 문화재에는 손을 안 댑니다만, 이건 관장님이 문을 안 잠그셨습니다. 십 년 동안 한 번도요.
렉시: 전시 번호 31번! 노란 훈련기 플로버! 87년 솔트필드 모의전에 쓰인 기체입니다! 만지지 마십시오!
리드(down): …제가 만졌던 거예요, 이거.

천을 걷었다. 노란 칠이 벗겨진 자리에 식당 문짝이 그대로 붙어 있었다. "오늘의 국"이라고 적혀 있었다. 오래된 전지로는 사십 분이 걸리는 데까지만 움직인다고 했다.

에코(down): 사십 분이래.
리드: 응.
에코: 길어.`,
  after: `
~ heart 0 0 1.05 4 0 1.12
관에서 소리가 났다. 처음에는 기침 같았고 그다음에는 자갈 굴리는 소리 같았다. 드라이웰의 아이들이 숨었다. 담 뒤로, 수레 밑으로 들어갔다. 여섯 살짜리도 여덟 살짜리도 그 소리를 들은 적이 없었다. 포탄이 오는 줄 알았다.

[스카이 l]
스카이가 수레 밑을 들여다보았다. 열 해 전에 물수레 밑에 숨어 있던 아이가 했던 말이 있다. 그 아이가 그 말을 했다.

스카이: 나와도 돼. 물은 소리가 나.
---
^ w39b wide 50 50 1.04
[아이리스 l, 글로리아 r]
관 끝에 꼭지가 없었다. 물이 그냥 쏟아졌다. 아이리스가 막사로 들어가 작은 상자를 가지고 나왔다. 87년 4월에 받은 훈장이다. 한 번도 단 적이 없어서 핀이 새것이었다. 레프티가 화덕을 피웠다.

글로리아: 그걸 녹여? 그게 뭔지 알고 녹여?
아이리스: 안다. 마흔네 명이다.
글로리아(down): 나는 그걸로 여기까지 왔어. 우리가 옳았다고, 그게 말해 줬다고.
아이리스: 너는 달고 있어라. 나는 꼭지가 필요하다.

놋쇠는 금방 물러졌다. 꼭지는 못생기게 나왔다. 손잡이에 별의 뿔이 하나 남아 있었다. 돌리면 잠기고, 반대로 돌리면 나왔다. 아이리스는 그것을 네 번 잠갔다 열었다.
---
[글로리아:down l, 아이리스 r]
첫 잔을 누가 마시느냐로 조용해졌다. 아이리스가 글로리아에게 내밀었다. 글로리아는 화를 내느라 목이 쉬어 있었다. 받지 않고 서 있다가, 받아서, 반을 마시고, 뒤의 노인에게 건넸다.

글로리아(down): …짜.
스카이: 0.3퍼센트예요! 다음 건 더 안 짤 거예요!
글로리아: 됐어. 줄 서. 다들 줄 서라고. 새치기하면 이 훈장으로 맞는다.
---
~ dry_wells 4 0 1.12 0 0 1.05 dusk
[리드 l, 에코 r]
이그렛은 마을 어귀에 엎드려 있었다. 가슴이 열려 있고 거기서 관이 나왔다. 물이 나올 때마다 등이 아주 조금 오르내렸다. 아이들이 그 등에 올라가 앉았다. 숨 쉬는 것 같다고 했다.

리드(down): 다시 못 걷는대요.
에코: 누워서 하는 일도 있어.
리드: …좋은 직장이네요. 이름이라도 붙여 줄까요?
에코: 아이들이 벌써 붙였어. 물새래.
---
[스카이 l, 탤리 r]
밤에 스카이와 탤리가 등불 하나를 놓고 셈을 했다. 이그렛의 심장으로 마을이 하나였다. 콜로서스의 심장은 그 마흔 배였다.

탤리: 심장 하나에 골짜기 하나요. 고원에 골짜기가 열여섯 개고요.
스카이: 심장은요?
탤리: 열여섯 개요.

둘은 종이를 한참 보고 있었다. 셈은 떨어졌다. 나머지가 없었다. 탤리가 비컨의 이름이 적힌 줄을 손가락으로 덮었다. 덮어도 열여섯이었다.`,
  battle: {
    look: 'plateau', ground: 'gw39', base: ',', music: 'boss', item: 'faucet',
    map: [
      ',,,,RR,,,,,,,,,,RR,2',
      ',,,,,,,,,,,,,,,,,,,2',
      ',,##,,,,,,,,,##,,,,2',
      ',,##,,,,,,,,,##,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      'gggggggggggggggggggg',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,##,,,,,,,,,##,,,,,',
      ',,##,,,,,,,,,##,,,,3',
      ',,,,,,,,,,,,,,,,,,,3',
      ',,,,RR,,,,,,,,,RR,,3'],
    marks: '23', start: '1',
    party: { must: ['reed', 'echo', 'willow'], pick: ['colt', 'flint', 'tally', 'newt', 'ember'], n: 6 },
    foes: [['cormorant', 'stern', '2', { name: '회수대' }], ['sandpiper', 'stern', '2', { name: '회수대', ai: 'raid' }], ['sandpiper', 'stern', '3', { name: '회수대' }], ['cormorant', 'stern', '3', { name: '회수대', ai: 'raid' }]],
    hard: [['sandpiper', 'stern', '2', { name: '회수대' }], ['frigate', 'stern', '3', { name: '회수대' }]],
    props: [{ img: 'stone_house', x: 2, y: 2, w: 2, h: 2 }, { img: 'stone_house', x: 13, y: 2, w: 2, h: 2 }, { img: 'stone_house', x: 2, y: 7, w: 2, h: 2 }, { img: 'stone_house', x: 13, y: 7, w: 2, h: 2 }, { img: 'heartpump', x: 6, y: 4 }, { img: 'well', x: 8, y: 7 }, { img: 'cart_water', x: 10, y: 2 }],
    preload: ['wellhead'],
    setup(S, k) {
      const P = { reed: [9, 6], echo: [8, 4], willow: [9, 4] }, Q = [[10, 6], [10, 4], [8, 6]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const h = k.spawn(S, 'heart', 'none', 'wellhead', 'n', 7, 5, { hpK: { story: 2.4, normal: 2.2, hard: 3.4 }[S.diff] }); h.name = '이그렛의 심장'; h.prop = 'heartpump';
      const e = k.spawn(S, 'iris', 'iris', 'lynx', 'p', 5, 5, { lv: k.D.expect('w39') }); e.guest = 1; S.fuel = 40; S.water = 0; S.cups = 0;
    },
    rules: [
      Kit.R.survive(8, { k: '물이 나올 때까지' }), Kit.R.keep('heart', '심장이 깨졌다', { hud: '심장' }),
      { // 사십 분: 한 칸에 1분, 한 번 치는 데 3분, 되받아치는 데 1분
        turn: S => { const r = Kit.get(S, 'reed'); if (S.fuel <= 0 && Core.alive(r)) { r.acted = true; return [{ t: 'pop', id: 'reed', text: '멈췄다', c: '#FFE9A8' }]; } return []; },
        moved: (S, u, p) => { if (u.id !== 'reed' || !p || !p.length) return []; return burn(S, p.length); },
        fought: (S, res) => { let n = 0, first = 1; for (const s of res.steps) if (s.a === 'reed') { n += first && res.steps[0].a === 'reed' ? 3 : 1; first = 0; } return n ? burn(S, n) : []; },
        menu: (S, u) => { if (u.id !== 'echo' || S.used.batt || Core.dist(u, Kit.get(S, 'reed')) > 1) return []; return [{ id: 'batt', label: '전지를 하나 더 끼운다', desc: '노란 플로버의 시간이 12분 늘어난다. 한 번뿐이다', ico: 'boltw' }]; },
        act: (S, u, id) => { if (id !== 'batt') return null; S.used.batt = 1; S.fuel = Math.max(0, S.fuel) + 12; const r = Kit.get(S, 'reed'); if (r.mv0) { r.mv = r.mv0; r.weapons = r.w0; r.mv0 = 0; } return [{ t: 'sound', id: 'click' }, { t: 'pop', id: 'reed', text: '+12분', c: '#F0BE3C' }, ...Kit.talk('에코: 내 플로버에서 뽑아 둔 거야. 아홉 해 됐어. 아직 살아 있네.\n리드: 너, 이런 걸 왜 갖고 다녀요?\n에코: 안 갖고 다니면 필요해지거든.')]; },
        hud: S => [{ k: '남은 시간', v: `${Math.max(0, S.fuel)}분` }] },
      { // 심장이 뛸 때마다 물이 한 양동이씩 나온다. 심장 옆에서 마신다
        before: S => { S.water++; return [{ t: 'pop', id: 'heart', text: '물 한 양동이', c: '#CFE3FF' }, { t: 'sound', id: 'water' }]; },
        menu: (S, u) => S.water > 0 && u.hp < u.mhp && Core.dist(u, { x: 7, y: 5 }) <= 1 ? [{ id: 'drink', label: '물을 끼얹는다', desc: `HP 30%. 남은 양동이 ${S.water}`, ico: 'mend' }] : [],
        act: (S, u, id) => { if (id !== 'drink') return null; S.water--; S.cups++; const h = Math.round(u.mhp * 0.3); u.hp = Math.min(u.mhp, u.hp + h); u.en = Math.min(u.men, u.en + 20); return [{ t: 'sound', id: 'water' }, { t: 'pop', id: u.id, text: '+' + h, c: '#BFE8C8' }]; },
        hud: S => [{ k: '양동이', v: S.water }], marks: S => S.water > 0 ? [{ kind: 'spot', x: 7, y: 5, n: '심장', near: 1, soft: 1 }] : [] },
      Kit.R.waves({
        3: { foes: [['cormorant', 'stern', '2', { name: '회수대', ai: 'raid' }], ['sandpiper', 'stern', '3', { name: '회수대' }]], opt: 1, say: '*강경파 장교: 그 심장은 헤이븐의 군수품이다. 회수한다.\n글로리아: 이제 겨우 뛰는 걸 뭘 회수해!' },
        5: { foes: [['frigate', 'stern', '2', { name: '회수대장', hpK: 1.2 }], ['sandpiper', 'stern', '3', { name: '회수대', ai: 'raid' }]], hard: [['cormorant', 'stern', '2', { name: '회수대', ai: 'raid' }]], opt: 1 },
        7: { foes: [['sandpiper', 'stern', '2', { name: '회수대', ai: 'raid' }], ['cormorant', 'stern', '3', { name: '회수대' }]], opt: 1 } }),
    ],
    on: {
      2: `
아이리스: 노란 게 뛴다. 열한 해 전에 렌즈로 봤다. 저것이다.
리드: 그때보다는 잘 뛰죠?
아이리스: 훨씬 낫다. 사실이다.`,
      4: `
스카이: 압력 올라가요! 삼십, 사십… 숨 쉬지 마세요, 다들!
윌로우: 숨은 쉬어도 돼요. 물은 안 놀라요.`,
      6: `
리드: 에코, 나 몇 분 남았어요?
에코: 세고 있어. 걱정하지 마. 달려.`,
    },
    intro: `
스카이: 여덟 번 뛰면 관에 물이 차요. 그때까지 심장을 건드리면 안 돼요!
에코: 플로버는 사십 분이야. 한 칸에 일 분, 한 번 치는 데 삼 분. 아껴 써.
윌로우: 물은 우리가 줄게요. 심장 옆에 오면 한 양동이씩 부어요.
리드: 나, 이거 처음 탔을 때 거꾸로 넘어졌어요.
에코: 알아. 봤어.`,
    goal: ['심장이 여덟 번 뛸 때까지 지킨다', '노란 플로버는 사십 분만 움직인다. 한 칸에 1분, 공격에 3분, 반격에 1분이다. 심장은 턴마다 물을 한 양동이 내고, 옆에서 끼얹으면 상처가 아문다'],
    result: S => ({ parts: S.fuel > 0 ? 5 : 3, note: `남은 시간 ${Math.max(0, S.fuel)}분` }),
    outro: `
스카이: 여덟 번! 뛰었어요! 관에, 관에서…
리드: 무슨 소리예요, 이거?
윌로우: …예순여섯 해 만에 듣네요.`,
  },
});
}
