// 물길 34화 「교수대의 장군」: 처형될 매그너스를 구한다. 문은 순서표에 적힌 시각에만 열린다. 슬론이 두 번째 면담 시각에 우리 편이 된다
{
// 문: [이름, x, y, 열리는 턴 처음, 끝, 까닭]
const GATES = [['동쪽 바깥문', 14, 8, 1, 2, '빵 수레 입장'], ['서쪽 바깥문', 3, 8, 3, 4, '보초 교대'], ['가운데 바깥문', 9, 8, 5, 99, '구경꾼 입장'], ['서쪽 안문', 4, 4, 3, 3, '석탄 반입'], ['동쪽 안문', 13, 4, 4, 4, '종교인 면담'], ['가운데 안문', 9, 4, 6, 99, '종교인 면담']];
const clock = t => { const m = 330 + (t - 1) * 5; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
Kit.add('w34', {
  title: '교수대의 장군', en: 'The General on the Gallows', when: '조약 96년 10월', where: '하이크라운', thumb: 'gallows',
  mood: { before: 'night', after: 'elegy', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 솔트필드 포격 40분 전에 대피 경고를 보낸 사람은 카르덴 장군 매그너스였다.
+ 지금 | 카르덴을 다스리는 케인이 매그너스를 반역자로 몰아 처형하려고 한다.
+ 할 일 | 아침 06시 10분이 되기 전에 매그너스를 구한다.
~ camp 0 0 1.05 4 0 1.1 night
@곳 노맨스타운 밖 | 조약 96년 10월, 처형 일주일 전
[이든 l, 리드 r]
이든: 큰일이에요. 매그너스 장군이 10월 9일 아침에 처형돼요.
리드: 매그너스 장군이요? 솔트필드에 경고를 보내 준 사람이잖아요!
이든: 그게 죄래요. 적에게 포격을 미리 알려 줬다는 거죠. 케인이 직접 명령했어요.
리드: 케인은 왜 그렇게까지 하는 거예요?
이든: 방송을 듣고 부대를 떠나는 카르덴 병사가 많거든요. 겁을 줘서 막으려는 거예요.
리드: 장군이 보낸 경고 덕분에 레인이 저를 살릴 수 있었어요. 이번에는 제가 구하러 갈게요.
---
[이든 l, 에코 r]
이든: 처형 순서표를 구했어요. 장군의 부관이던 슬론이 쓴 거예요.
에코: 슬론은 장군을 20년 동안 모신 사람이잖아.
이든: 그런데 그 사람이 장군을 고발했어요. 처형 책임자도 직접 맡았고요.
<<order 매그너스 장군 처형 순서표. 10월 9일
05:45 종교인 면담 5분. 동쪽 안문을 연다
**05:55 종교인 면담 5분. 가운데 안문을 연다**
06:10 처형
~ 처형 책임자: 부관 슬론
>>
---
^ w34a wide 50 50 1.03
[에코 l, 이든 r]
에코: 이상해. 종교인 면담이 두 번 적혀 있어.
이든: 실수로 두 번 쓴 거 아닐까요?
에코: 아니. 슬론은 시간을 초까지 맞추는 사람이야. 이런 실수는 안 해.
---
[에코 l, 리드 r]
리드: 그럼 일부러 두 번 적은 거야?
에코: 응. 05시 55분에 문을 열어 둘 테니 들어와서 장군을 구하라는 뜻이야.
리드: 슬론은 장군 편이구나. 구하려고 일부러 처형 책임자를 맡은 거야.
---
~ highcrown 0 0 1.05 4 0 1.12
@곳 카르덴의 수도 하이크라운 | 10월 9일, 05시 20분
[대시 l, 리드 r]
리드: 분수에 물이 하나도 없어요. 수도인데도 물이 안 나오네요.
대시: 여기 사람들도 물을 배급받습니다. 저 담 안이 처형장입니다.
리드: 어떻게 들어가요?
대시: 문은 순서표에 적힌 시각에만 열립니다. 바깥문을 지나면 마당이 나옵니다.
대시: 05시 55분에 가운데 안문이 열리면, 그 안에 장군이 있습니다.
리드: 그때까지는 마당에서 버텨야겠네요.
대시: 경비가 많습니다. 싸우기는 싫지만 이번에는 저도 돕겠습니다.
---
[에코 l, 리드 r]
에코: 문을 여는 순간까지 슬론은 적인 척할 거야. 가까이 가면 우리를 쏠 거고.
리드: 장군을 구하면 어디로 나가?
에코: 서쪽 길 끝. 올리가 트럭을 세워 놓고 기다려.
리드: 06시 10분이 되면 장군은 죽어. 그 전에 꼭 구하자.`,
  after: `
~ blanket_in 4 0 1.12 0 0 1.05
@곳 달리는 트럭 안 | 아침 6시 반
[매그너스 l, 슬론 r]
매그너스: 슬론, 자네가 나를 고발했을 때는 정말 놀랐소.
슬론: 제가 고발해야 처형 책임자를 맡을 수 있었습니다. 다른 방법이 없었습니다.
매그너스: 그래서 순서표에 면담을 두 번 적었군.
슬론: 일부러 틀리게 적은 것은 처음입니다. 무사하셔서 다행입니다, 장군님.
매그너스: 고맙소. 자네 덕분에 살았소.
---
^ w34b wide 50 50 1.04
[매그너스 l, 리드 r]
리드: 장군님께 꼭 하고 싶은 말이 있었어요. 9년 전에 경고해 주셔서 정말…
매그너스(down): 고맙다고 하지 마시오. 먼저 들어야 할 이야기가 있소.
매그너스(down): 나는 05시 20분에 경고를 보냈소. 그리고 40분 동안 망원경으로 훈련장을 봤소.
매그너스(down): 아무도 나오지 않았소. 사람들이 아직 안에 있다는 것을 알았소.
리드(down): …알면서 쐈다는 말이에요?
---
[매그너스:down l, 리드:down r]
매그너스(down): 그렇소. 포격을 10분만 늦췄으면 한 번 더 경고할 수 있었소. 그런데 하지 않았소.
리드(down): 왜요?
매그너스(down): 경고를 보냈으니 내 할 일은 다 했다고 생각하고 싶었소.
매그너스(down): 44명이 죽은 것은 내 책임이오. 나는 고맙다는 말을 들을 자격이 없소.
리드(down): (이 사람 덕분에 내가 살았어. 그런데 내 친구들은 이 사람 때문에 죽었어.)
---
[이든 l, 매그너스 r]
이든: 지금 하신 말씀을 기사로 써도 되나요?
매그너스: 그대로 쓰시오. 한 글자도 고치지 마시오.
---
[리드 l, 매그너스 r]
리드: 화가 나요. 그래도 살아 계셔서 다행이에요. 나중에 두 나라 앞에서 다시 말해 주세요.
매그너스: 그러겠소. 몇 번이든 말하겠소.
---
~ gallows 0 0 1.05 4 0 1.1
@곳 하이크라운 처형장 | 같은 시각
[케인 l, 마일스 r]
마일스: 매그너스가 달아났습니다. 우리 병사 중에 죽은 사람은 없습니다.
케인: 지붕에 저격수를 세워 뒀다. 왜 안 쐈나?
마일스: 저격수는 키트 중사입니다. 렌즈에 김이 서려서 못 쐈다고 합니다.
케인: 거짓말이군. 키트의 누나 아이리스가 위트록과 한편이다.
마일스: 벌을 내리시겠습니까?
케인: 이번 한 번은 넘어간다. 벌보다 물이 급하다. 올해만 우물이 8개나 말랐다.
---
~ salt_night 0 0 1.05 4 0 1.12
@곳 노맨스타운으로 가는 길 | 그날 밤
[에코 l, 리드 r]
에코: 지붕에서 너를 겨누던 저격수 말이야. 무전을 들어 보니 키트였어.
리드: 아이리스의 동생? 누나 때문에 안 쏜 걸까?
에코: 그럴 거야. 총을 겨누고도 끝까지 안 쐈어.
리드: 다음에 만나면 고맙다고 할래. 아이리스한테도 알려 주자.
에코: 빨리 돌아가자. 마을 우물도 물이 줄고 있대.`,
  battle: {
    look: 'city', ground: 'gw34', base: ',', music: 'night', item: 'schedule', soft: 1,
    map: [
      '##,,,,,,,,,,,,,,##',
      '##,,,,,,,,,,,,,,##',
      '##,,,,,,,,,,,,,,##',
      '##,,,,,,,,,,,,,,##',
      '####,####,###,####',
      '#,,,,,,,,,,,,,,,,#',
      ',,,,,,,,,,,,,,,,,,',
      '#,,,,,,,,,,,,,,,,#',
      '###,#####,####,###',
      ',,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,111,,,,,,',
      ',,,,,,,,,111,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'dash'], pick: ['newt', 'hunter', 'ember', 'colt', 'joy', 'flint'], n: 6 },
    foes: [['jackal', 'vet', [6, 6], { name: '처형장 경비' }], ['jackal', 'vet', [12, 6], { name: '처형장 경비' }], ['badger', 'vet', [9, 6], { name: '처형장 경비' }], ['jackal', 'commander', [4, 2], { name: '처형장 경비', ai: 'hold' }], ['jackal', 'commander', [13, 2], { name: '처형장 경비', ai: 'hold' }], ['boar', 'gunner', [15, 1], { name: '처형장 포병', ai: 'hold' }]],
    norm: [['badger', 'vet', [11, 7], { name: '처형장 경비' }], ['jackal', 'vet', [9, 8], { name: '처형장 경비' }]],
    hard: [['wolverine', 'nighter', [9, 7], { name: '처형장 경비' }], ['lynx_foe', 'ranger', [2, 1], { name: '성벽 저격병', ai: 'hold' }]],
    props: [{ img: 'stage', x: 8, y: 0, w: 3, h: 2 }, { img: 'streetlamp', x: 5, y: 1 }, { img: 'streetlamp', x: 12, y: 1 }, { img: 'streetlamp', x: 5, y: 9 }, { img: 'streetlamp', x: 13, y: 9 }, { img: 'cart_bread', x: 15, y: 10 }],
    preload: ['gate', 'truck'],
    setup(S, k) {
      const P = { reed: [10, 10], echo: [9, 11], dash: [11, 10] }, Q = [[10, 11], [9, 10], [11, 11]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const m = k.spawn(S, 'magnus', 'magnus', 'grizzly', 'n', 9, 1, { lv: k.D.expect('w34') }); m.name = '매그너스'; m.calm = 1; m.mv0 = m.mv; m.mv = 0; m.held = 1;
      const b = k.spawn(S, 'sloane', 'sloane', 'ibex', 'e', 9, 3, { ai: 'hold', boss: 1, lv: k.D.expect('w34') + 2, hpK: { story: 1.6, normal: 2.2, hard: 2.6 }[S.diff] }); b.quiet = 0;
      S.gate = GATES.map(([n, x, y, a, z, why], j) => { const u = k.spawn(S, 'gt' + j, 'none', 'gate', 'n', x, y); u.name = `${n}. ${clock(a)} ${why}`; u.size = 'M'; u.a = a; u.z = z; u.calm = 1; return u; });
    },
    rules: [
      { // 문: 순서표의 시각에 열리고 닫힌다
        turn: S => { const ev = []; for (const g of S.gate) { const open = S.turn >= g.a && S.turn <= g.z; if (open && !g.gone) { g.gone = 1; ev.push({ t: 'sound', id: 'gate' }, { t: 'leave', id: g.id }); } else if (!open && g.gone && S.turn > g.z) { const on = Core.at(S, g.x, g.y); if (on) { const c = Kit.free(S, on.x, on.y + 1, 4), from = { x: on.x, y: on.y }; on.x = c.x; on.y = c.y; ev.push({ t: 'shift', id: on.id, from, dmg: 0 }); } g.gone = 0; ev.push({ t: 'sound', id: 'gate' }, { t: 'join', id: g.id, quiet: 1 }); } } return ev; },
        hud: S => { const g = GATES.filter(g => g[3] > S.turn).sort((a, b) => a[3] - b[3])[0]; return [{ k: '시각', v: clock(S.turn) }, { k: '다음 문', v: g ? `${g[0]} ${clock(g[3])}` : '없음' }]; },
        marks: S => S.gate.map((g, i) => ({ kind: 'spot', x: g.x, y: g.y, n: g.gone ? `${clock(GATES[i][4] > 90 ? 99 : GATES[i][4] + 1).replace(/^1\d:\d\d$/, '계속')}${GATES[i][4] > 90 ? '' : '까지'}` : clock(GATES[i][3]), soft: 1, done: g.gone ? 1 : 0 })) },
      { // 매그너스: 옆에 서서 밧줄을 푼다. 그다음은 서쪽 길의 트럭까지
        menu: (S, u) => { const m = Kit.get(S, 'magnus'); return m.held && Core.dist(u, m) <= 1 ? [{ id: 'free', label: '밧줄을 푼다', desc: '매그너스가 풀려나 그리즐리에 탄다', ico: 'line' }] : []; },
        act: (S, u, id, k) => { if (id !== 'free') return null; const m = Kit.get(S, 'magnus'); m.held = 0; m.side = 'p'; m.guest = 1; m.calm = 0; m.mv = m.mv0; m.acted = false; S.fresh.push(m); S.flags.free = S.turn; return [{ t: 'join', id: 'magnus' }, { t: 'music', id: 'fight' }, ...Kit.talk(`
매그너스: 위트록 소령이 아니오. 왜 나를 구하러 왔소?
리드: 장군님이 보낸 경고 덕분에 제가 살았어요. 이번에는 제 차례예요!
*올리: 서쪽 길 끝에 트럭을 세워 뒀습니다! 장군님을 태우십시오!`)]; },
        marks: S => { const m = Kit.get(S, 'magnus'); return m.held ? [{ kind: 'spot', x: m.x, y: m.y, n: '매그너스', near: 1 }] : [{ kind: 'exit', x: 0, y: 6 }, { kind: 'exit', x: 0, y: 9 }]; },
        check: S => { const m = Kit.get(S, 'magnus'); if (m.hp <= 0) return { lose: '매그너스가 쓰러졌다' }; if (m.held && S.turn > 8) return { lose: '06시 10분이 되어 매그너스가 처형되었다' }; return m.gone ? { win: 1 } : null; } },
      Kit.R.exit([[0, 6], [0, 9]], { when: S => !Kit.get(S, 'magnus').held, only: ['magnus'], must: ['magnus'], need: 1, label: '트럭에 탄다', k: '트럭에 탄 사람' }),
      { // 슬론: 두 번째 면담 시각에 길을 연다. 지붕 위의 조준선은 끝까지 움직이기만 한다
        turn: S => { const b = Kit.get(S, 'sloane'); if (S.turn === 6 && b.side === 'e') { if (!Core.alive(b)) Kit.bump(S, b.x, b.y); b.side = 'p'; b.guest = 1; b.boss = 0; b.ai = ''; b.hp = b.mhp; for (const v of Kit.foes(S)) if (v.ai === 'hold') v.stun = 2, v.stunWord = '명령을 기다린다'; S.fresh.push(b); return [{ t: 'join', id: 'sloane' }, { t: 'banner', text: '05시 55분. 두 번째 면담', sub: '슬론이 우리 편이 되어 가운데 안문을 연다' }, ...Kit.talk(`
슬론: 05시 55분입니다. 종교인 면담 시간입니다. 가운데 안문을 여십시오.
*처형장 경비: 부관님, 면담은 아까 끝났는데요?
슬론: 순서표에 적힌 대로 하십시오. 위트록 씨, 지금 들어가십시오! 저도 돕겠습니다!
리드: 고마워요, 슬론 씨! 다들 가운데 안문으로 가요!`)]; } return []; },
        enemy: (S, u) => { if (u.id !== 'sloane') return null; const t = Kit.ours(S).filter(v => Core.dist(v, u) <= 5); return t.length ? null : []; },
        marks: S => { if (S.turn < 3) return []; const r = Kit.get(S, 'reed'); return r && Core.alive(r) ? [{ kind: 'warn', x: r.x, y: r.y }] : []; } },
      Kit.R.waves({
        5: { foes: [['jackal', 'vet', [0, 6], { name: '교대병' }], ['jackal', 'vet', [17, 6], { name: '교대병' }]], opt: 1 },
        8: { foes: [['wolverine', 'nighter', [17, 6], { name: '교대병' }], ['jackal', 'commander', [17, 9], { name: '교대병' }]], hard: [['wolverine', 'nighter', [16, 6], { name: '교대병' }]], opt: 1 },
        10: { foes: [['jackal', 'vet', [17, 6], { name: '추격대' }], ['jackal', 'vet', [17, 9], { name: '추격대' }]], opt: 1 } }),
    ],
    on: {
      3: `
에코: 리드, 지붕에 저격수가 있어. 아까부터 너를 겨누고 있어.
리드: 그런데 왜 안 쏘지?
에코: 모르겠어. 쏠 생각이 없는 것 같아. 멈추지 말고 계속 움직여.`,
      4: `
대시: 05시 45분입니다! 동쪽 안문이 5분 동안만 열립니다!
에코: 지금 못 들어가도 괜찮아. 10분 뒤에 가운데 안문이 열려.`,
    },
    intro: `
에코: 지금은 05시 30분이야. 한 턴이 5분이고, 문은 적힌 시각에만 열려.
대시: 지금은 동쪽 바깥문이 열려 있습니다. 10분 뒤에는 서쪽 바깥문이 열립니다.
에코: 가운데 안문은 6턴째, 05시 55분에 열려. 그때까지 바깥마당에서 버텨.
리드: 안문이 열리면 장군 옆으로 가서 밧줄을 풀어요. 8턴 안에 해야 해요!
대시: 안쪽에 있는 슬론은 그때까지 적입니다. 일부러 가까이 가지 마십시오!`,
    goal: S => Kit.get(S, 'magnus').held ? ['8턴 안에 매그너스 옆에 가서 밧줄을 푼다', '문은 칸 위에 적힌 시각에만 열린다. 가운데 안문은 6턴(05시 55분)에 열린다. 8턴이 지나면 매그너스가 처형된다'] : ['매그너스를 서쪽 길 끝의 트럭에 태운다', '매그너스가 쓰러지면 진다. 동쪽에서 적이 계속 온다'],
    result: S => ({ parts: S.turn <= 9 ? 5 : 3, note: `매그너스를 구한 시각 ${clock(S.flags.free || 8)}` }),
    outro: `
*올리: 다 타셨습니까? 출발합니다! 꽉 잡으십시오!
슬론: 처형은 취소되었습니다. 장군님은 살아 계십니다.
에코: 지붕의 저격수가 총을 내렸어. 끝까지 안 쐈어.
리드: 누군지 몰라도 고맙네. 빨리 여기서 나가자!`,
  },
});
}
