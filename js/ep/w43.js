// 물길 43화 「결혼식」: 케이크를 든 기체는 싸울 수 없다. 옆 기체에 건네며 식장까지 나른다
{
const TIER = { story: 9, normal: 7, hard: 6 }, ALTAR = { x: 17, y: 5 };
const who = S => Kit.get(S, S.cake), mark = S => { const u = who(S); if (u) { u.tag = `케이크 ${S.tier}단`; u.tagC = '#F7D9DF'; } };
const take = (S, u) => { S.cake = u.id; u.w1 = u.weapons; u.weapons = []; u.mv1 = u.mv; u.mv = 2; mark(S); }, free = u => { u.weapons = u.w1; u.mv = u.mv1; u.tag = ''; };
const HUNGRY = ['아이 도적: 케이크다! 진짜 케이크야! 튀어!', '도적: 크림이다! 나 크림 만졌어!', '도적: 한 조각만! 한 조각만 먹고 갈게요!', '도적: 이거 누구 결혼식이에요? 축하합니다! 튀어!'];
Kit.add('w43', {
  title: '결혼식', en: 'The Wedding', when: '조약 99년 2월', where: '운하 제7공구', thumb: 'wedding',
  mood: { before: 'field', after: 'route_w', prep: 'route_w' },
  before: `
= 조약 99년 2월 14일 : 제7공구, 오늘 쉼. 이유는 청첩장을 볼 것. // 공사 여섯 달 만에 처음 쉰 날
~ wedding 0 0 1.05 4 0 1.12
<<letter 청첩장
신랑. 콜트. 말뚝공, 스물넷
신부. 노라. 카르덴 브램 석공장의 딸, 스물둘
2월 14일 정오. 운하 제7공구 빈터
먹을 것 있음. 많음
**싸우던 사람도 됨.**
~ 총은 들어올 때 맡기실 것
>>

[에코 l, 콜트 r]
에코(down): 이 문장, 본 적 있어.
콜트: 베낀 거예요. 저한테서요.

열한 해 전 보리밭 초대장에 있던 문장이다. 그때는 맨 아래에 "글씨는 연습 중"이라고 적혀 있었다. 이번에는 그 줄이 없었다.
---
[플린트 l, 에코 r]
하객은 신랑 쪽이 백육십 명, 신부 쪽이 백오십 명이었다. 다들 총을 차고 왔다. 에코가 문 앞에서 번호표를 나누어 주고 총을 받았다. 한 사람에 한 자루씩 나왔다. 에코가 한 번 더 말했다. 한 자루씩 더 나왔다. 세 번째로 말했더니 국자가 나왔다. 바질의 것이었다.

브램: 이건 연장이오. 석공한테 망치를 맡기라는 거요?
플린트: 그럼 내 것도 연장이야. 분필이라고.
에코: 둘 다 내놔.
---
^ w43a wide 50 50 1.03
[슬론 l, 바질 r]
식순은 슬론이 짰다. 신부 입장 12시 정각. 서약 12시 04분. 케이크 12시 10분. 오차는 이 초까지 허용한다고 적혀 있었다. 바질은 사흘을 자지 않고 케이크를 쌓았다. 일곱 단이었다. 밀가루는 헤이븐에서, 버터는 카르덴에서 왔다. 설탕은 어디서 왔는지 캐시가 말하지 않았다.

슬론: 케이크의 높이가 규격을 넘습니다. 문을 통과하지 못합니다.
바질: 그럼 문을 떼야지.
---
[탤리 l, 리드 r]
탤리가 자리를 짰다. 신랑 쪽과 신부 쪽을 한 사람씩 섞어 앉혔다. 삼백십 명이 저마다 옆 사람의 손만 보고 있었다. 그때 누가 컵을 떨어뜨렸다.

삼백십 명이 한꺼번에 일어섰다. 허리에 손이 갔다. 허리에는 번호표밖에 없었다.

리드: 앉으실까요? 컵이에요. 컵.
탤리: …저기, 리드 씨. 저 언덕에 저건 컵이 아닌 것 같은데요.`,
  after: `
~ wedding 0 0 1.05 4 0 1.12
[뉴트 l, 플린트 r]
도적들도 밥은 먹고 갔다. 서른네 명이었다. 뉴트가 빈 의자를 가져다주었다. 배가 고프면 말하는 것이 규칙이라고 했다. 두목이라는 사람은 열아홉 살이었다. 훔친 케이크를 외투 안주머니에 넣은 채로 국을 세 그릇 먹었다.

브램과 플린트는 등을 맞대고 싸운 자리에 그대로 앉아 있었다. 둘 다 양복 등이 터졌다. 엠버가 한 바늘로 두 벌을 같이 꿰매려다가 그만두었다.
---
^ w43b wide 50 50 1.04
[콜트 l, 노라 r]
신랑이 노래할 차례였다. 콜트가 일어섰다. 거스의 말뚝 노래였다. 첫 줄부터 음이 틀렸다. 거스를 아는 사람들은 고개를 숙이고 접시를 보았다. 아무도 고쳐 주지 않았다.

2절에서 신부 쪽 사람들이 따라 불렀다. 우리는 놀라서 숟가락을 놓았다. 가락이 같았다. 가사가 달랐다.

<<notebook 우물 노래. 신부 쪽 하객이 부른 것
1절 | 하나 파고 내려가라, 둘 파고 올려다봐라
2절 | 셋 파니 흙 젖는다, 넷 파니 손 젖는다
3절 | 다섯 파고 한잔하자, 여섯부터는 못 센다
4절 | 일곱 파면 집에 간다, 문 잠그지 마라
~ 3절은 말뚝 노래와 글자 하나 다르지 않음
>>
---
[콜트:happy l, 노라 r]
콜트는 3절에서 멈추었다. 거스의 4절은 폭풍 속에서 불렸고 끝까지 들은 사람이 없다. 신부 쪽은 멈추지 않았다. 백오십 명이 4절로 넘어갔다. 콜트가 입을 벌리고 서 있었다.

노라: 왜? 우리 쪽은 원래 4절까지 있어.
콜트(down): …한 번만 더 불러 줘. 받아 적게.
노라: 지금? 결혼식인데?
콜트: 응. 지금.

그래서 다 같이 한 번 더 불렀다. 이번에는 신랑 쪽도 불렀다. 음정은 신랑을 따라 다 같이 틀렸다.
---
[슬론 l, 에코 r]
슬론: 식이 예정보다 한 시간 사십칠 분 늦었습니다.
에코: 적을까?
슬론: 적지 마십시오. 저도 두 번 불렀습니다.
---
~ wedding 4 0 1.12 0 0 1.05 night
[바질 l]
밤에 설거지를 하는데 케이크 세 조각이 남아 있었다. 뉴트가 하나 먹어도 되느냐고 물었다. 바질은 안 된다고 했다. 누구 몫이냐고 물었다. 바질은 말하지 않았다. 접시 세 개를 꺼내 하나씩 담았다. 하나에는 숟가락을 놓았다. 하나에는 술을 한 잔 놓았다. 하나는 물에서 제일 가까운 쪽에 놓았다.

아침에 보니 접시가 비어 있었다. 오리들이 다녀간 자국이 있었다. 바질은 그럴 줄 알았다고 했다.`,
  battle: {
    look: 'canal', ground: 'gw43', base: ',', music: 'field', item: 'ring', soft: 1, dmg: 0.85,
    map: [
      ',,,2,,,,,2,,,,,2,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      'gg,,,cc,,,,,cc,,,,,,',
      'gggggggggggggggggggg',
      'gg,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,3,,,,,3,,,,,3,,,,'],
    marks: '23', start: '1',
    party: { must: ['reed', 'echo', 'basil', 'flint', 'colt', 'sloane'], pick: ['tally', 'dash', 'joy', 'sunny', 'newt', 'magnus'], n: 7 },
    foes: [['jackal', 'raider', '2', { name: '겨울 도적' }], ['jackal', 'raider', '2', { name: '겨울 도적', ai: 'raid' }], ['badger', 'raider', '3', { name: '겨울 도적' }], ['jackal', 'raider', '3', { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', [13, 1], { name: '겨울 도적' }]],
    hard: [['badger', 'raider', [13, 9], { name: '겨울 도적', ai: 'raid' }]],
    props: [{ img: 'longtable', x: 5, y: 2, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 2, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 4, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 4, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 6, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 6, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 8, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 8, w: 2, h: 1 }, { img: 'tent', x: 0, y: 2, w: 2, h: 2 }, { img: 'stage', x: 18, y: 4, w: 2, h: 2, tall: 1 }],
    setup(S, k) {
      const P = { basil: [1, 5], reed: [3, 4], echo: [3, 6], flint: [8, 4], colt: [16, 5], sloane: [15, 4] }, Q = [[8, 7]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const b = k.spawn(S, 'bram', 'vet', 'cutter', 'p', 9, 4, { hpK: 1.9 }); b.name = '신부 아버지 브램'; b.guest = 1; S.tier = TIER[S.diff]; take(S, Kit.get(S, 'basil'));
    },
    rules: [
      { turn: S => { let h = who(S); if (!Core.alive(h)) { const n = Kit.ours(S).sort((a, b) => Core.dist(a, h) - Core.dist(b, h))[0]; free(h); if (!n) return []; S.tier--; take(S, n); return [{ t: 'pop', id: n.id, text: '케이크를 받았다', c: '#F7D9DF' }]; }
          for (const u of Kit.foes(S)) if (u.ai === 'raid' || S.turn >= 4) u.lock = h.id; return []; },
        menu: (S, u) => { if (u.id !== S.cake) return []; const L = []; if (Core.dist(u, ALTAR) <= 1 && S.turn >= 6) return [{ id: 'serve', label: '케이크를 내려놓는다', desc: '식장이다. 서약도 끝났다', ico: 'ladle' }]; if (S.passT === S.turn) return []; for (const v of Kit.ours(S)) if (v !== u && Core.dist(u, v) <= (u.size === 'L' || v.size === 'L' ? 3 : 2)) L.push({ id: 'pass:' + v.id, label: `${v.name}에게 건넨다`, desc: '한 턴에 한 번. 받은 기체는 이번 턴에 두 칸을 더 갈 수 있다', ico: 'ladle' }); return L.slice(0, 5); },
        act: (S, u, id) => { if (id === 'serve') { S.flags.served = S.tier; return [{ t: 'sound', id: 'bell' }]; } if (!id.startsWith('pass:')) return null; const v = Kit.get(S, id.slice(5)); free(u); take(S, v); S.passT = S.turn; S.flags.pass = (S.flags.pass || 0) + 1; for (const e of Kit.foes(S)) if (e.lock) e.lock = v.id; return [{ t: 'sound', id: 'whoosh' }, { t: 'pop', id: v.id, text: '받았다!', c: '#F7D9DF' }, ...(Kit.once(S, 'ps' + v.id) ? Kit.talk({ reed: '리드: 이거 왜 이렇게 무거워요? 일곱 단이 원래 이래요?', echo: '에코: 기울었어. …아니야. 똑바로야.', flint: '플린트: 애들아, 흔들지 마! 내 수업 때보다 조용히 해!', colt: '콜트: 제 결혼식에서 제가 이걸 나르는 거 맞아요?', sloane: '슬론: 인수했습니다. 12시 07분 20초.', bram: '브램: 우리 딸 케이크요! 비키시오!', basil: '바질: 도로 줘 봐. 크림이 쏠렸어.', tally: '탤리: 저, 이런 거 떨어뜨리는 사람인데요!', dash: '대시: 저는 원래 단것을 못 먹습니다만, 지키는 건 하겠습니다.', joy: '조이: 환자 넘어갑니다! 일곱 단입니다!', sunny: '서니: 터지는 거 아니죠? 이거 터지면 달아요?', newt: '뉴트: 제가요? 지금요? 이걸요?', magnus: '매그너스: 산 위에 산이구려.' }[v.id] || '') : [])]; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const a = Kit.get(S, s.a); if (s.d !== S.cake || !s.hit || a.side !== 'e' || a.hp <= 0 || a.gone) continue; S.tier--; a.gone = 1; mark(S); S.flags.ate = (S.flags.ate || 0) + 1; ev.push({ t: 'sound', id: 'cloth' }, { t: 'pop', id: S.cake, text: '한 단 빼앗겼다', c: '#FF9C86' }, { t: 'leave', id: a.id }); const q = HUNGRY[(S.flags.ate - 1) % HUNGRY.length], [w, t] = q.split(': '); ev.push(...Kit.talk(`${w === '도적' ? '*겨울 도적' : '*꼬마 도적'}: ${t}`)); } return ev; },
        marks: S => S.turn >= 6 ? [{ kind: 'exit', x: ALTAR.x, y: ALTAR.y }] : [{ kind: 'spot', x: ALTAR.x, y: ALTAR.y, n: '식장', soft: 1, near: 1 }],
        hud: S => [{ k: '케이크', v: `${S.tier}단` }, { k: S.turn < 6 ? '서약이 끝날 때까지' : '손님이 기다리는 턴', v: S.turn < 6 ? 6 - S.turn : Math.max(0, 11 - S.turn) }],
        check: S => S.flags.served ? { win: 1 } : S.tier <= 0 ? { lose: '케이크가 남지 않았다. 바질이 앞치마를 벗어 놓고 앉았다' } : S.turn > 10 ? { lose: '손님들이 먼저 국을 먹었다. 케이크는 녹았다' } : null },
      Kit.R.waves({
        3: { foes: [['jackal', 'raider', '3', { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', '2', { name: '겨울 도적' }]], opt: 1, say: '브램: 헤이븐 양반, 등 비었소!\n플린트: 네가 거기 서면 안 비지!' },
        5: { foes: [['badger', 'raider', [15, 1], { name: '도적 두목', hpK: 1.5 }], ['jackal', 'raider', [15, 9], { name: '겨울 도적', ai: 'raid' }]], hard: [['jackal', 'raider', '2', { name: '겨울 도적', ai: 'raid' }]], opt: 1 },
        7: { foes: [['jackal', 'raider', [12, 1], { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', [12, 9], { name: '겨울 도적', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
*꼬마 도적: 두목! 저기 하얀 거! 저거 다 먹는 거예요?
*도적 두목: 조용히 해! 나도 처음 봐!`,
      4: `
~ bell
슬론: 신부 입장입니다. 12시 02분 40초. 이 분 늦었습니다.
콜트: 저도 좀 봐도 돼요? 지금 말뚝 들고 있는데요!`,
      6: `
~ bell
슬론: 서약이 끝났습니다. 케이크, 들어오십시오.
노라: 콜트! 오는 길에 하나 더 막아! 왼쪽!`,
      8: `
바질: 사흘을 안 잤어. 한 단이라도 들어가야 해. 한 단이라도.`,
    },
    intro: `
슬론: 케이크를 든 기체는 싸울 수 없고, 한 턴에 두 칸밖에 못 갑니다.
바질: 건네면 되지. 한 턴에 한 번은 건네도 안 무너져. 두 번은 안 돼. 내가 쌓아 봐서 알아.
리드: 저 사람들, 해칠 생각은 없는 것 같은데요. 그냥, 배가 고픈 거 아니에요?
플린트: 그럼 줄을 서야지. 줄은 가르치면 돼.
브램: 등은 내가 보겠소. 사돈이라고 부르지는 마시오. 아직은.`,
    goal: S => S.turn < 6 ? ['서약이 끝날 때까지 케이크를 지킨다', '케이크를 든 기체는 싸우지 못하고 두 칸만 간다. 옆 기체에 한 턴에 한 번 건넬 수 있다. 도적에게 맞으면 한 단을 빼앗긴다'] : ['케이크를 식장까지 나른다', '오른쪽 끝 무대 옆에서 내려놓는다. 한 턴에 한 번 건넬 수 있다. 받은 기체는 그 턴에 더 움직일 수 있다'],
    result: S => ({ parts: Math.min(6, S.flags.served || 0), note: `식장에 들어간 케이크 ${S.flags.served}단`, flags: { cake: S.flags.served } }),
    outro: `
바질: 들어갔다. 들어갔어. 불 꺼. 아니, 초 켜.
브램: …사돈.
플린트: 왜 불러, 사돈.`,
  },
});
}
