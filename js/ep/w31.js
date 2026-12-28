// 물길 31화 「이름을 읽는 여자」: 중계기 네 대가 마흔네 이름을 나른다. 끊기면 느려질 뿐 멈추지는 않는다
{
const LIST = '애비 에이든 벨라 벤 블레이크 보 케일럽 클로이 코디 코너 데이지 딘 딜런 엘라 이선 에번 페이 헤일리 잭 제이드 조나 카이 레인 리아 리언 리엄 로건 미아 네이트 니나 노아 오언 피비 퀸시 로스 루비 라이언 샘 소피 서머 토비 타일러 바이올렛 웨스'.split(' ');
const live = (S, j) => { const u = Kit.get(S, S.relay[j]); return !!u && !u.gone && u.hp > 0; };
Kit.add('w31', {
  title: '이름을 읽는 여자', en: 'The Woman Who Read the Names', when: '조약 96년 1월', where: '헤이븐포트 방송탑', thumb: 'studio',
  mood: { before: 'night', after: 'elegy', prep: 'field' },
  before: `
= 조약 96년 1월 3일 : 헤이븐포트 방송, 오늘부터 정상 재개. // 대본에 없는 말은 하지 않는 조건
~ truck_night 0 0 1.05 4 0 1.12 snow
그날 밤 방송탑의 문은 잠겨 있었다. 예순 걸음을 걸어가서야 알았다. 안에서 여는 문이었다.

우리는 열사흘을 세탁소 지하에서 지냈다. 테이프는 다림질한 셔츠 사이에 넣어 두었다. 바질이 국을 끓였고 대시가 신문을 훔쳐 왔다. 신문마다 우리 얼굴이 있었다. 탤리의 얼굴만 잘 나왔다.

[탤리 l, 대시 r]
탤리: 현상금이 저는 이백이에요. 리드 씨는 오천이고요. 스물다섯 배예요.
대시: 저는 원래 이런 데 안 끼는 사람입니다만, 저도 이백입니다. 기분이 묘하군요.
---
~ studio 0 0 1.05 4 0 1.1 night
[스텔라 l, 리드 r]
스텔라는 아홉 해 동안 전사자의 이름을 읽었다. 카르덴에서도 몰래 들었다. 이름이 나오는 동안은 어느 쪽 포도 쉬었기 때문이다. 검열관은 순위표처럼 읽으라고 했다. 스텔라는 이름과 이름 사이를 한 박자씩 쉬었다. 그것 때문에 경고장을 서른한 장 받았다.

<<paper 방송 대본. 1월 3일 저녁. 검열필
청취자 여러분, 정상적인 새해입니다.
전선은 고요합니다. ~~명단은 다음과 같습니다.~~
이어서 날씨와 음악입니다.
~ 검열관 서명. 빨간 줄은 읽지 말 것
>>

스텔라: 문은, 제가 안에서 열게요. 저녁 방송 때요.
리드: 고마워요. 테이프는 우리가 틀게요. 잡히면 우리가 한 일이라고 하세요.
스텔라(down): 아니요.

스텔라는 마이크를 손으로 덮었다. 켜져 있지 않은데도 그렇게 했다.

스텔라: 내 방송이에요. 내가, 틀어요.
---
^ w31a wide 50 50 1.03
[에코 l, 리드 r]
탑에서 나간 소리는 중계기 네 대를 거쳐 두 나라로 간다. 탤리가 지붕 위의 전선을 따라가며 세었다. 네 대가 다 살아 있으면 한 번에 여덟 이름을 보낼 수 있었다.

에코: 테이프가 사십 분. 그다음에 명단. 마흔네 명.
리드: 명단은 네가 읽어야 하는 거 아니야?
에코(down): 나는 매일 읽어. 오늘은 듣는 사람이 많은 데서 읽는 게 맞아.

리드는 종이를 하나 더 접어서 스텔라에게 주었다. 이름보다 먼저 읽어 달라고 했다. 한 줄이었다. 스텔라는 읽어 보고 연필로 토씨 하나를 고쳤다.

눈이 그쳤다. 저녁 여섯 시에 탑의 문이 안에서 열렸다.`,
  after: `
~ studio 4 0 1.12 0 0 1.05 night
[스텔라 l]
마지막 이름은 바이올렛과 웨스였다. 스텔라는 웨스 다음에도 한 박자를 쉬었다. 그 박자가 끝나기 전에 문이 열렸다.

헌병 여섯이 들어왔다. 스텔라는 마이크를 끄지 않았다. 헌병도 끄라고 하지 않았다. 의자를 밀어 넣는 소리, 외투를 입는 소리, 계단을 내려가는 발소리 일곱이 나갔다. 마지막에 문이 닫혔다. 거기까지가 그날 저녁의 방송이었다.

두 나라에서 그 문소리를 들었다.
---
^ w31b wide 50 55 1.04
리드가 준 한 줄은 이름보다 먼저 나갔다.

"원래 그날 당번은 저였습니다. 레인 애셔는 전했습니다. 리드 위트록."

북쪽 참호에서는 라디오가 카르덴 쪽에 하나밖에 없었다. 헤이븐 병사 열한 명이 그 소리를 들으려고 가시철망 앞까지 왔다. 이름이 반쯤 읽혔을 때 카르덴 쪽에서 누가 라디오를 흉벽 위로 올려놓았다. 소리가 커졌다.

이름이 끝나고 한참 뒤에 한 사람이 일어났다. 총은 벽에 기대 둔 채였다. 뒷사람이 총을 두고 간다고 말해 주었다. 일어난 사람은 안다고 했다.
---
~ hq_office 0 0 1.05 4 0 1.12
[체이스 l, 퀼 r]
같은 시각에 체이스는 참모본부 3층에서 라디오를 들었다. 마흔네 명 사이에 자기 이름은 없었다. 있을 뻔한 자리를 알고 있었다. 케일럽과 클로이 사이였다.

<<order 참모총장 명령 제1호. 조약 96년 1월 3일
리드 위트록과 그 일행을 반역자로 지정한다.
추격대를 편성하고 대장에 체이스 스털링을 임명한다. 계급은 대령으로 한다.
**기한은 정하지 않는다.**
~ 받는 사람 서명란
>>

퀼: 거절하실 수 있습니다. 기록상으로는 전례가 한 번 있습니다.
체이스: 그 사람은 어떻게 됐는데.
퀼: 그 뒤의 기록이 없습니다.
---
~ salt_night 0 0 1.05 4 0 1.14 snow
[에코:down l, 리드 r]
블랭킷은 불을 끄고 소금벌로 나갔다. 올리가 앞을 보고 에코가 뒤를 보았다. 뒤에 따라오는 불빛이 하나 있었다. 가까워지지도 멀어지지도 않았다.

리드: 체이스일까?
에코: 엔진 소리가 프리깃이야. 최고 속도의 반도 안 내고 있어.
리드(down): …배웅이네.
에코: 추격이야. 서명했을 거야. 걔는 거절 못 해.

도시가 보이지 않게 되었을 때 불빛이 멈추었다. 그러고는 한 번 깜박였다. 리드는 손전등을 들었다가 도로 내려놓았다.

스텔라의 의자에는 대본이 남아 있었다. 빨간 줄이 그어진 자리에 연필로 이름 마흔네 개가 적혀 있었다. 쉼표가 마흔세 개였다.`,
  battle: {
    look: 'city', ground: 'gw31', base: 's', music: 'night', item: 'script', soft: 1,
    map: [
      '##ssssss2222ssssss##',
      '##ssssssssssssssss##',
      'ssss##ssssssss##ssss',
      'ssss##ssssssss##ssss',
      'ssssssssssssssssssss',
      '3sssssss####sssssss4',
      '3sssssss####sssssss4',
      'ssssssss####ssssssss',
      'ssssssssssssssssssss',
      'ssss##ssssssss##ssss',
      'ssss##ssssssss##ssss',
      '##sssssss11sssssss##',
      '##ssssss1111ssssss##'],
    marks: '1234', start: '1',
    party: { must: ['reed', 'echo', 'dash'], pick: ['tally', 'colt', 'iris', 'joy', 'basil'], n: 6 },
    foes: [['sandpiper', 'guardman', [9, 3], { name: '방송탑 경비' }], ['sandpiper', 'guardman', [6, 6], { name: '방송탑 경비' }], ['sandpiper', 'guardman', [13, 6], { name: '방송탑 경비' }], ['cormorant', 'guardman', [10, 9], { name: '방송탑 경비' }], ['sandpiper', 'guardman', [3, 7], { name: '방송탑 경비' }]],
    hard: [['cormorant', 'guardman', [16, 7], { name: '방송탑 경비', ai: 'raid' }]],
    props: [{ img: 'radiotower', x: 8, y: 4, w: 4, h: 4, tall: 1 }, { img: 'city_house', x: 4, y: 2, w: 2, h: 2 }, { img: 'city_house', x: 14, y: 2, w: 2, h: 2 }, { img: 'city_house', x: 4, y: 9, w: 2, h: 2 }, { img: 'city_house', x: 14, y: 9, w: 2, h: 2 }, { img: 'streetlamp', x: 7, y: 1 }, { img: 'streetlamp', x: 12, y: 1 }, { img: 'speaker', x: 7, y: 11 }, { img: 'speaker', x: 12, y: 11 }],
    preload: ['cablebox'],
    setup(S, k) {
      S.relayAt = [[6, 3], [13, 3], [6, 8], [13, 8]]; S.relay = {}; S.names = 0; S.read = [];
      const P = { reed: [9, 12], echo: [10, 11], dash: [10, 12] }, Q = [[9, 11], [8, 12], [11, 12]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
    },
    rules: [
      { // 중계기: 옆에 서서 켠다. 부서지면 다시 잇는다. 한 대가 턴마다 두 이름을 나른다
        menu: (S, u) => { const i = S.relayAt.findIndex((c, j) => !live(S, j) && Core.dist({ x: c[0], y: c[1] }, u) <= 1); return i < 0 ? [] : [{ id: 'relay' + i, label: S.used['on' + i] ? '전선을 다시 잇는다' : '중계기를 켠다', desc: '턴마다 이름 둘을 나른다', ico: 'flare' }]; },
        act: (S, u, id, k) => { if (!id.startsWith('relay')) return null; const i = +id[5], [x, y] = S.relayAt[i], again = S.used['on' + i]; S.used['on' + i] = 1; const old = Kit.get(S, S.relay[i]); if (old) old.gone = 1;
          const c = k.mk(S, 'rl' + i + '_' + S.turn, 'none', 'cable', 'n', x, y, { hpK: { story: 1.5, normal: 1.05, hard: 0.95 }[S.diff] }); c.name = '중계기'; c.prop = 'cablebox'; c.size = 'M'; S.units.push(c); S.relay[i] = c.id; const n = S.relayAt.filter((_, j) => live(S, j)).length; const ev = [{ t: 'join', id: c.id, quiet: 1 }, { t: 'sound', id: 'click' }];
          if (!again && !S.flags.air) { S.flags.air = S.turn; ev.push({ t: 'music', id: 'elegy' }, { t: 'banner', text: '방송이 나간다', sub: '중계기 한 대가 턴마다 이름 둘을 나른다' }, ...Kit.talk(`
^ w31c | 저녁 여섯 시
*스텔라: 청취자 여러분. 오늘은, 대본이 바뀌었어요.
*스텔라: 먼저 한 줄을 읽고, 녹음을 틀고, 이름을 읽을게요. 사이가 길면, 쉬는 거예요. 고장이 아니에요.
에코: 녹음은 나갔어. 이제 명단이야.`)); } else if (!again && n === 4) ev.push(...Kit.talk('탤리: 네 대 다 살았어요! 한 턴에 여덟 이름이에요!')); return ev; },
        turn: S => { if (!S.flags.air || S.flags.air === S.turn) return []; const n = S.relayAt.filter((_, j) => live(S, j)).length * 2, a = LIST.slice(S.names, S.names + n); S.names = Math.min(44, S.names + n); if (!a.length) return [{ t: 'note', text: '방송이 끊겼다. 중계기를 이어야 한다' }]; return [{ t: 'sound', id: 'radio' }, { t: 'say', who: 'stella', radio: 1, text: a.join('. ') + '.' }]; },
        fought: (S, res) => res.steps.some(s => s.kill && /^rl/.test(s.d)) && Kit.once(S, 'cut') ? Kit.talk('*스텔라: …잠깐, 소리가 멀어졌어요. 기다릴게요. 저는, 기다리는 거 잘해요.\n리드: 다시 이어요. 부서지면 또 이으면 돼요.') : [],
        hud: S => [{ k: '읽은 이름', v: `${S.names}/44` }, { k: '살아 있는 중계기', v: `${S.relayAt.filter((_, j) => live(S, j)).length}/4` }],
        marks: S => S.relayAt.map(([x, y], j) => ({ kind: 'spot', x, y, n: live(S, j) ? '' : S.used['on' + j] ? '끊김' : '중계기', near: 1, done: live(S, j) ? 1 : 0 })),
        check: S => S.names >= 44 ? { win: 1 } : S.turn > 16 ? { lose: '이름을 다 읽기 전에 송신기가 식었다' } : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '2', { name: '추격 헌병' }]], opt: 1 },
        5: { foes: [['cormorant', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '4', { name: '추격 헌병', ai: 'raid' }]], hard: [['sandpiper', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }]], opt: 1, say: '*헌병: 전선을 끊어! 사람 말고 전선!\n대시: 저쪽도 사람 안 쏘고 싶은 모양입니다. 다행이라고 해야 하나요.' },
        7: { foes: [['cormorant', 'stern', '2', { name: '경비대장', ai: 'raid', hpK: 1.2 }], ['sandpiper', 'guardman', '4', { name: '추격 헌병' }]], opt: 1 },
        9: { foes: [['sandpiper', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '4', { name: '추격 헌병', ai: 'raid' }]], opt: 1 },
        11: { foes: [['cormorant', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }], ['cormorant', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      4: `
*카르덴 병사: 여기는… 이름은 안 댈게. 듣고 있어. 끊지 마.
에코: 카르덴 주파수야. 저쪽도 듣고 있어.
리드: 다리만 쏴요. 저 사람들도 퇴근하고 이 방송 들었을 거예요.`,
      6: `
*스텔라: 로스. 시계가 오 분 빨랐대요. 어머니께서, 편지를 주셨어요.
대시: …아홉 해 동안 이름만 읽으라고 했는데. 오늘은 이름 말고도 읽네요.`,
      8: `
헌병(down): 저기, 우리 형 이름은 언제 나와요. 북부에서요. 지난달에요.
리드: 오늘은 마흔네 명이에요. 내일은… 누가 읽어야겠죠.`,
    },
    intro: `
대시: 저는 원래 이런 문에는 안 들어갑니다만, 들어가는 문은 압니다.
리드: 아무도 쓰러뜨릴 필요 없어요. 중계기 네 대를 켜고, 이름이 끝날 때까지만요.
탤리: 탑 네 모퉁이예요. 한 대에 두 명씩이니까, 네 대면 여섯 번이에요!
에코: 끊기면 다시 이어. 부르던 데서 이어서 부르면 돼.`,
    goal: ['스텔라가 마흔네 이름을 다 읽을 때까지 방송을 지킨다', '중계기 옆에 서서 켠다. 한 대가 턴마다 이름 둘을 나른다. 부서져도 옆에 서면 다시 이을 수 있다'],
    result: S => ({ parts: S.turn <= 9 ? 5 : S.turn <= 12 ? 3 : 1, note: `이름 마흔넷을 읽는 데 걸린 턴 ${S.turn}` }),
    outro: `
*스텔라: 바이올렛. …웨스.
*스텔라: 여기까지예요. 들어 주셔서, 고마워요.
에코: …다 읽었어. 쉬는 데도 안 틀렸어.
리드: 스텔라, 나와요. 트럭 문 열어 놨어요.
*스텔라: 저는, 여기 남을게요. 누가 끄는지까지, 들려줘야 하니까요.`,
  },
});
}
