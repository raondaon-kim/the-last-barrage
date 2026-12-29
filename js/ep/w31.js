// 물길 31화 「이름을 읽는 여자」: 방송탑의 중계기 4대를 켜고, 스텔라가 죽은 44명의 이름을 다 읽을 때까지 방송을 지킨다
{
const LIST = '애비 에이든 벨라 벤 블레이크 보 케일럽 클로이 코디 코너 데이지 딘 딜런 엘라 이선 에번 페이 헤일리 잭 제이드 조나 카이 레인 리아 리언 리엄 로건 미아 네이트 니나 노아 오언 피비 퀸시 로스 루비 라이언 샘 소피 서머 토비 타일러 바이올렛 웨스'.split(' ');
const live = (S, j) => { const u = Kit.get(S, S.relay[j]); return !!u && !u.gone && u.hp > 0; };
Kit.add('w31', {
  title: '이름을 읽는 여자', en: 'The Woman Who Read the Names', when: '조약 96년 1월', where: '헤이븐포트 방송탑', thumb: 'studio',
  mood: { before: 'night', after: 'elegy', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 리드는 솔트필드 포격 전에 대피 경고가 있었다는 증거, 녹음테이프를 손에 넣었다.
+ 지금 | 정부가 리드 일행에게 현상금을 걸었다. 일행은 13일째 숨어 지낸다.
+ 할 일 | 헤이븐포트 방송탑에서 이 녹음을 두 나라에 방송한다.
~ truck_night 0 0 1.05 4 0 1.12 snow
@곳 헤이븐포트 변두리, 숨겨 둔 트럭 | 저녁
[탤리 l, 대시 r]
탤리: 신문에 우리 현상금이 나왔어요. 리드 씨는 5천이고 저는 2백이에요.
대시: 저도 2백입니다. 도망만 다녔는데 억울하군요.
---
[에코 l, 리드 r]
리드: 내일 방송탑으로 가자. 이 테이프를 두 나라 사람들에게 들려줄 거야.
에코: 포격 40분 전에 경고가 왔고, 참모총장 웨이트가 그걸 숨겼다는 녹음이지.
리드: 응. 다들 카르덴이 경고 없이 솔트필드를 쐈다고 믿어. 전쟁도 그래서 시작됐고.
에코: 방송하면 우리는 반역자가 돼. 다시는 집에 못 갈 수도 있어.
리드: 알아. 그래도 할래. 거짓말 때문에 사람이 더 죽는 건 싫어.
---
[대시 l, 리드 r]
대시: 문제가 있습니다. 방송탑 문은 안에서만 열립니다.
리드: 안에서 열어 줄 사람이 있어요. 방송 진행자 스텔라 씨예요. 오늘 밤에 만나기로 했어요.
---
~ studio 0 0 1.05 4 0 1.1 night
@곳 방송탑, 스텔라의 방송실 | 그날 밤
[스텔라 l, 리드 r]
스텔라: 저는 9년 동안 이 방송에서 전사자의 이름을 읽었습니다.
리드: 전선에서 들었어요. 카르덴 병사들도 같이 들었고요.
스텔라: 그런데 이제 이름을 읽지 말라고 합니다. 검열관이 대본에 빨간 줄을 그어 다 지웠습니다.
리드: 왜요? 가족들은 그 방송을 기다리잖아요.
스텔라(down): 사람이 얼마나 죽었는지 숨기고 싶은 겁니다.
---
^ w31a wide 50 50 1.03
[스텔라 l, 리드 r]
리드: 그럼 테이프는 우리가 틀게요. 잡히면 우리가 시켰다고 하세요.
스텔라: 아닙니다. 제 방송이니까 제가 틀겠습니다. 책임도 제가 지겠습니다.
리드: 잡혀갈 거예요. 괜찮아요?
스텔라: 무섭습니다. 하지만 거짓 방송을 계속하는 것이 더 싫습니다.
---
[에코 l, 스텔라 r]
에코: 녹음이 끝나면 이 이름을 읽어 주세요. 솔트필드에서 죽은 44명이에요.
스텔라: 에코 씨가 직접 읽지 않으시겠습니까?
에코(down): 저는 매일 혼자 읽어요. 이번에는 두 나라 사람이 다 들었으면 해요.
스텔라: 알겠습니다. 한 분도 빠뜨리지 않겠습니다.
---
[리드 l, 스텔라 r]
리드: 제 말도 하나 읽어 주세요. 레인은 저 대신 통신 당번을 서다가 죽었어요.
리드(down): 레인은 경고를 제대로 전했어요. 잘못한 게 없다고 꼭 말해 주세요.
스텔라: 그 말을 맨 앞에 읽겠습니다. 내일 저녁 6시에 문을 열겠습니다.
---
~ truck_night 4 0 1.12 0 0 1.05 snow
@곳 방송탑 앞 | 다음 날 저녁 6시
[탤리 l, 에코 r]
스텔라가 탑의 문을 안에서 열어 주었다.
탤리: 방송은 탑 둘레에 있는 중계기 4대를 거쳐서 나가요. 지금은 다 꺼져 있어요.
에코: 우리가 켜야 해. 많이 켤수록 방송이 빨리 끝나.
탤리: 방송이 시작되면 헌병이 중계기를 부수러 올 거예요.
---
[에코 l, 리드 r]
리드: 부서지면 다시 이으면 돼. 이름 44개가 다 나갈 때까지 버티자.
에코: 못 버티면 방송이 끊기고 테이프도 뺏겨. 아무도 진실을 모르게 돼.
리드: 경비병도 우리 나라 사람이야. 죽이지 말고 기체만 멈추자.`,
  after: `
~ studio 4 0 1.12 0 0 1.05 night
@곳 방송탑, 스텔라의 방송실 | 방송이 끝난 직후
[헌병 l, 스텔라 r]
헌병: 스텔라 씨, 반역죄로 체포합니다. 마이크를 끄십시오.
스텔라: 끄지 않겠습니다. 청취자 여러분, 저는 지금 체포됩니다.
스텔라: 여러분이 들은 녹음은 진짜입니다. 오늘 방송은 여기까지입니다.
스텔라가 끌려가는 소리까지 두 나라에 방송되었다.
---
~ salt_night 0 0 1.05 4 0 1.12 snow
@곳 북쪽 국경의 참호 | 같은 시각
^ w31b wide 50 55 1.04
[카르덴 병사 l]
헤이븐 병사: 라디오가 너희한테만 있지? 같이 듣자. 총은 두고 왔어.
카르덴 병사: 이리 와. 소리를 키울게.
헤이븐 병사: 경고가 정말 있었네. 우리 참모총장이 숨긴 거였어.
카르덴 병사: 우리는 작년부터 그렇게 말했다. 너희가 안 믿었지.
헤이븐 병사: …그럼 우리는 9년 동안 왜 싸운 거지?
카르덴 병사: 모르겠다. 나는 이제 그만 싸울래. 총은 여기 두고 간다.
헤이븐 병사: 나도 그만할래.
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 헤이븐군 참모본부 | 같은 시각
[퀼 l, 체이스 r]
퀼: 참모총장님의 명령입니다. 리드 위트록과 그 일행을 반역자로 지정했습니다.
체이스: 그래서 나더러 어쩌라고?
퀼: 오늘부터 대령으로 승진해서 추격대장을 맡으시랍니다.
체이스: 친구를 잡아 오라는 거군.
퀼: 거절하실 수 있습니다. 그러면 다른 사람이 갑니다.
체이스(down): …내가 간다. 다른 놈이 가면 위트록은 죽어. 나는 살려서 데려온다.
체이스(down): (위트록, 나도 너한테 아직 말 못 한 게 있어.)
---
~ salt_night 4 0 1.14 0 0 1.05 snow
@곳 소금 벌판 | 그날 밤
[에코 l, 리드 r]
에코: 뒤에 불빛이 하나 따라와. 엔진 소리를 들으니 체이스의 프리깃이야.
리드: 우리를 잡으러 온 거야?
에코: 속도를 반도 안 내고 있어. 오늘은 잡을 생각이 없나 봐.
리드(down): 그래도 다음에는 정말 잡으러 오겠지. 명령을 받았을 테니까.
에코: 스텔라 씨는 잡혀갔어. 끝까지 마이크를 안 껐대.
리드(down): …고맙고 미안해. 스텔라 씨가 한 일이 헛되지 않게 하자.
에코: 이제 어디로 갈까? 헤이븐도 카르덴도 우리를 안 받아 줄 거야.
리드: 국경 쪽으로 가 보자. 방송을 들은 사람들이 어떻게 하는지 보고 싶어.`,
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
        menu: (S, u) => { const i = S.relayAt.findIndex((c, j) => !live(S, j) && Core.dist({ x: c[0], y: c[1] }, u) <= 1); return i < 0 ? [] : [{ id: 'relay' + i, label: S.used['on' + i] ? '전선을 다시 잇는다' : '중계기를 켠다', desc: '켜 두면 턴마다 이름 2개가 방송된다', ico: 'flare' }]; },
        act: (S, u, id, k) => { if (!id.startsWith('relay')) return null; const i = +id[5], [x, y] = S.relayAt[i], again = S.used['on' + i]; S.used['on' + i] = 1; const old = Kit.get(S, S.relay[i]); if (old) old.gone = 1; const off = Kit.bump(S, x, y);
          const c = k.mk(S, 'rl' + i + '_' + S.turn, 'none', 'cable', 'n', x, y, { hpK: { story: 1.5, normal: 1.05, hard: 0.95 }[S.diff] }); c.name = '중계기'; c.prop = 'cablebox'; c.size = 'M'; S.units.push(c); S.relay[i] = c.id; const n = S.relayAt.filter((_, j) => live(S, j)).length; const ev = [...off, { t: 'join', id: c.id, quiet: 1 }, { t: 'sound', id: 'click' }];
          if (!again && !S.flags.air) { S.flags.air = S.turn; ev.push({ t: 'music', id: 'elegy' }, { t: 'banner', text: '방송이 나간다', sub: '켜진 중계기 한 대가 턴마다 이름 2개를 내보낸다' }, ...Kit.talk(`
^ w31c | 저녁 6시
*스텔라: 청취자 여러분, 오늘은 대본에 없는 방송을 하겠습니다.
*스텔라: 솔트필드 포격 전에 경고가 있었습니다. 통신병 레인은 그 경고를 제대로 전했습니다.
에코: 녹음은 끝까지 나갔어. 이제 이름 44개야. 중계기를 지켜!`)); } else if (!again && n === 4) ev.push(...Kit.talk('*탤리: 4대가 다 켜졌어요! 이제 한 턴에 이름 8개가 나가요!')); return ev; },
        turn: S => { if (!S.flags.air || S.flags.air === S.turn) return []; const n = S.relayAt.filter((_, j) => live(S, j)).length * 2, a = LIST.slice(S.names, S.names + n); S.names = Math.min(44, S.names + n); if (!a.length) return [{ t: 'note', text: '방송이 끊겼다. 중계기 옆에 서서 다시 이어야 한다' }]; return [{ t: 'sound', id: 'radio' }, { t: 'say', who: 'stella', radio: 1, text: a.join('. ') + '.' }]; },
        fought: (S, res) => res.steps.some(s => s.kill && /^rl/.test(s.d)) && Kit.once(S, 'cut') ? Kit.talk('*스텔라: 중계기 한 대가 끊겼습니다. 방송이 느려집니다.\n리드: 부서진 중계기 옆으로 가요! 다시 이을 수 있어요!') : [],
        hud: S => [{ k: '읽은 이름', v: `${S.names}/44` }, { k: '켜진 중계기', v: `${S.relayAt.filter((_, j) => live(S, j)).length}/4` }],
        marks: S => S.relayAt.map(([x, y], j) => ({ kind: 'spot', x, y, n: live(S, j) ? '' : S.used['on' + j] ? '끊김' : '중계기', near: 1, done: live(S, j) ? 1 : 0 })),
        check: S => S.names >= 44 ? { win: 1 } : S.turn > 16 ? { lose: '이름을 다 읽기 전에 헌병대가 탑을 점령했다' } : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '2', { name: '추격 헌병' }]], opt: 1 },
        5: { foes: [['cormorant', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '4', { name: '추격 헌병', ai: 'raid' }]], hard: [['sandpiper', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }]], opt: 1, say: '*헌병: 사람 말고 중계기를 부숴라! 방송만 끊으면 된다!\n대시: 적이 중계기를 노립니다! 앞을 막아 주십시오!' },
        7: { foes: [['cormorant', 'stern', '2', { name: '경비대장', ai: 'raid', hpK: 1.2 }], ['sandpiper', 'guardman', '4', { name: '추격 헌병' }]], norm: [['sandpiper', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }]], opt: 1 },
        9: { foes: [['sandpiper', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }], ['sandpiper', 'guardman', '4', { name: '추격 헌병', ai: 'raid' }]], opt: 1 },
        11: { foes: [['cormorant', 'guardman', '2', { name: '추격 헌병', ai: 'raid' }], ['cormorant', 'guardman', '3', { name: '추격 헌병', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      4: `
*카르덴 병사: 여기는 카르덴 참호다. 우리도 이 방송을 듣고 있다. 끊지 마라.
에코: 카르덴에서 온 무전이야. 두 나라가 같이 듣고 있어.
리드: 네! 이름이 다 끝날 때까지 꼭 지킬게요!`,
      6: `
*스텔라: 이름 사이를 조금씩 쉬겠습니다. 가족이 들을 시간이 필요합니다.
대시: 검열관이 9년 동안 쉬지 말고 읽으라고 했답니다. 오늘은 마음대로 하시는군요.`,
      8: `
헌병: 저기… 우리 형도 지난달에 죽었습니다. 형 이름도 나옵니까?
리드: 오늘은 솔트필드에서 죽은 44명만 읽어요. 미안해요.
헌병: …언젠가 우리 형 이름도 읽어 주십시오.`,
    },
    intro: `
대시: 탑 앞에 경비가 다섯 대쯤 있습니다. 시간이 지나면 헌병대가 더 옵니다!
*탤리: 중계기는 탑 네 모퉁이에 있어요! 옆에 가서 켜 주세요!
에코: 부서지면 옆에 서서 다시 이으면 돼. 이름은 읽던 데서부터 이어서 나가.
리드: 적을 다 쓰러뜨릴 필요는 없어요. 이름 44개가 다 나갈 때까지 버텨요!
에코: 16턴 안에 끝내야 해. 더 늦으면 헌병대가 탑을 점령해.`,
    goal: ['스텔라가 이름 44개를 다 읽을 때까지 방송을 지킨다', '중계기 옆에 서서 켠다. 켜진 한 대가 턴마다 이름 2개를 내보낸다. 부서지면 옆에 서서 다시 잇는다. 16턴을 넘기면 진다'],
    result: S => ({ parts: S.turn <= 9 ? 5 : S.turn <= 12 ? 3 : 1, note: `이름 44개를 ${S.turn}턴 만에 다 방송했다` }),
    outro: `
*스텔라: 바이올렛. 웨스. …여기까지 44명입니다. 들어 주셔서 감사합니다.
에코: 다 나갔어. 이름도 하나도 안 틀렸어.
리드: 스텔라 씨, 이제 나와요! 트럭이 기다려요!
*스텔라: 저는 남겠습니다. 저를 잡아가는 소리까지 방송하겠습니다.
리드(down): …미안해요. 꼭 기억할게요.`,
  },
});
}
