// 물길 34화 「교수대의 장군」: 문은 순서표에 적힌 시각에만 열린다. 순서표를 쓴 사람이 두 줄을 겹쳐 적었다
{
// 문: [이름, x, y, 열리는 턴 처음, 끝, 까닭]
const GATES = [['동쪽 바깥문', 14, 8, 1, 2, '빵 수레'], ['서쪽 바깥문', 3, 8, 3, 4, '보초 교대'], ['가운데 바깥문', 9, 8, 5, 99, '구경꾼 입장'], ['서쪽 안문', 4, 4, 3, 3, '석탄'], ['동쪽 안문', 13, 4, 4, 4, '종교인 면담'], ['가운데 안문', 9, 4, 6, 99, '종교인 면담']];
const clock = t => { const m = 330 + (t - 1) * 5; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
Kit.add('w34', {
  title: '교수대의 장군', en: 'The General on the Gallows', when: '조약 96년 10월', where: '하이크라운', thumb: 'gallows',
  mood: { before: 'night', after: 'elegy', prep: 'field' },
  before: `
= 조약 96년 10월 8일 : 카르덴 방송, 내일 06시 10분에 반역자 한 명을 처형함. 기상은 맑음. // 이 방송은 노맨스타운에서도 잡힘
~ camp 0 0 1.05 4 0 1.1 night
[이든 l, 리드 r]
이든이 순서표를 구해 왔다. 카르덴 수도의 인쇄소에서 나온 것이고, 아직 기름 냄새가 났다.

<<order 매그너스 그레이 사형 집행 순서표. 10월 9일
05:30 빵 수레 입장. 동쪽 바깥문 (10분간)
05:40 보초 교대. 서쪽 바깥문 (10분간). 석탄. 서쪽 안문 (5분간)
05:45 **5분간 종교인 면담.** 동쪽 안문
05:50 구경꾼 입장. 가운데 바깥문
05:55 **5분간 종교인 면담.** 가운데 안문
06:10 집행
~ 작성 및 집행 책임: 부관 슬론 스톤
>>

이든: 고발한 사람도 그 부관이에요. 이십 년 모신 사람이요. 법정에서 분까지 대면서 증언했대요. "87년 4월 9일 05시 20분에 장군께서 적에게 통신하셨습니다."
리드: 우리한테 보낸 거잖아요. 그 경고.
---
[에코 l, 이든 r]
에코는 순서표를 오래 보았다. 손가락이 한 줄에서 멈추었다. 그 손가락이 열 줄 아래에서 다시 멈추었다.

에코: 면담이 두 번이야.
이든: 오타 아닐까요?
에코: 이 사람 보고서를 여덟 해 동안 가로채 들었어. 초까지 적는 사람이야. 오타를 낸 적이 없어.
리드: …그럼 이건 뭐예요?
에코: 문이 오 분 동안 한 번 더 열린다는 뜻이야. 누가 오기를 바라는 사람이 적은 거야.
---
^ w34a wide 50 50 1.03
~ highcrown 0 0 1.05 4 0 1.12
하이크라운까지 이레를 걸었다. 카르덴의 수도는 바위 산을 깎아 만든 도시다. 분수가 스물네 개 있고 물이 나오는 것은 없다. 새벽 다섯 시에 사람들이 광장 쪽으로 걸었다. 아무도 말하지 않았다. 물통을 들고 가는 사람이 여럿이었다. 처형이 끝나면 줄을 서야 했다.

리드(down): 저 사람이 사십 분을 줬어요. 우리는 그걸 못 받았고요.
에코: 응.
리드: 이번에는 받을까요?`,
  after: `
~ blanket_in 4 0 1.12 0 0 1.05 dusk
[매그너스 l, 슬론 r]
블랭킷의 짐칸에서 매그너스는 밧줄 자국을 만지지 않았다. 슬론이 앞에 앉아 시계를 보았다. 06시 31분이었다. 이십일 분 전에 끝났어야 하는 사람이 앞에 있었다.

슬론: 장군님. 고발장은 제가 썼습니다. 스물세 쪽입니다.
매그너스: 읽었소. 잘 썼더군. 자네가 안 썼으면 다른 사람이 집행을 맡았을 거요.
슬론(down): …예. 그 사람은 순서표를 두 번 확인하지 않는 사람입니다.
매그너스: 자네도 한 줄을 잘못 적지 않았소.
슬론(down): 처음 틀렸습니다. 일부러 틀리는 것도 틀린 것으로 셉니다.
---
^ w34b wide 50 50 1.04
[매그너스:down l, 리드 r]
리드는 하려던 말이 있었다. 고맙다는 말이었다. 아홉 해 동안 준비한 말이다. 매그너스가 손을 들어 막았다.

매그너스: 그 말은 하지 마시오. 내가 먼저 하리다.
매그너스(down): 05시 20분에 경고를 보냈소. 그러고 망원경을 들었소. 사십 분 동안 그 막사를 보았소. 문이 열리나 보았소.
리드(down): …
매그너스(down): 안 열렸소. 05시 30분에도, 40분에도. 불도 안 켜졌소. 나는 그것을 보면서, 포를 늦추라고 하지 않았소.
---
[매그너스:down l]
매그너스(down): 십 분만 늦추었으면 한 번 더 보냈을 거요. 안 했소. 나는 경고를 한 것이 아니오. 경고를 했다는 사실을, 갖고 싶었던 거요.

짐칸이 흔들렸다. 아무도 손잡이를 잡지 않았다. 이든이 수첩을 덮었다. 연필은 그대로 손에 있었다. 고개를 하나 넘을 때까지 덮여 있었다. 그러고는 다시 폈다.

이든: 한 번만 더 말씀해 주세요. 그대로요. 고치지 않고 적을게요.
---
~ gallows 0 0 1.05 4 0 1.1
[케인 l]
같은 시각에 케인은 빈 교수대 앞에 서 있었다. 광장에는 구경꾼이 남긴 물통 자국이 가지런했다. 부관 마일스가 피해를 읽었다. 죽은 사람이 없다고 했다.

케인: 지붕에는 누가 있었나.
마일스: 키트 중사입니다. 바람은 없었고, 거리는 이백십입니다. 못 맞힐 거리가 아닙니다.
케인: 왜 안 쐈다고 하던가.
마일스: 렌즈에 김이 서렸다고 합니다.

케인은 지붕을 올려다보았다. 맑은 아침이었다. 더 묻지 않았다.
---
~ salt_night 0 0 1.05 4 0 1.12
[에코 l, 리드 r]
고개 위에서 차를 세웠다. 올리가 담요를 한 장 더 꺼냈다. 에코가 하늘을 보고 있었다.

에코: 조준선이 하나 있었어. 처음부터 끝까지. 네 가슴에.
리드(down): 알아요. …알고 있었어. 따뜻하더라.
에코: 거짓말.
리드(down): 응.

매그너스는 마침내 잠이 들었다. 손에 순서표를 쥐고 있었다. 06시 10분 칸이 비어 있었다. 슬론이 만년필을 꺼내 그 칸에 줄을 하나 그었다. 자를 대고 그었다.`,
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
        menu: (S, u) => { const m = Kit.get(S, 'magnus'); return m.held && Core.dist(u, m) <= 1 ? [{ id: 'free', label: '밧줄을 푼다', desc: '매그너스가 그리즐리에 오른다', ico: 'line' }] : []; },
        act: (S, u, id, k) => { if (id !== 'free') return null; const m = Kit.get(S, 'magnus'); m.held = 0; m.side = 'p'; m.guest = 1; m.calm = 0; m.mv = m.mv0; m.acted = false; S.fresh.push(m); S.flags.free = S.turn; return [{ t: 'join', id: 'magnus' }, { t: 'music', id: 'fight' }, ...Kit.talk(`
매그너스: …늦었구려. 아홉 해쯤.
리드: 길이 좀 멀었어요. 걸을 수 있어요?
매그너스: 저 곰이 아직 내 신발 치수를 기억한다면.
*올리: 서쪽 길에 있어. 시동은 켜 뒀어. 뜨뜻해.`)]; },
        marks: S => { const m = Kit.get(S, 'magnus'); return m.held ? [{ kind: 'spot', x: m.x, y: m.y, n: '매그너스', near: 1 }] : [{ kind: 'exit', x: 0, y: 6 }, { kind: 'exit', x: 0, y: 9 }]; },
        check: S => { const m = Kit.get(S, 'magnus'); if (m.hp <= 0) return { lose: '매그너스가 쓰러졌다' }; if (m.held && S.turn > 8) return { lose: '06시 10분이 되었다' }; return m.gone ? { win: 1 } : null; } },
      Kit.R.exit([[0, 6], [0, 9]], { when: S => !Kit.get(S, 'magnus').held, only: ['magnus'], must: ['magnus'], need: 1, label: '트럭에 오른다', k: '태운 사람' }),
      { // 슬론: 두 번째 면담 시각에 길을 연다. 지붕 위의 조준선은 끝까지 움직이기만 한다
        turn: S => { const b = Kit.get(S, 'sloane'); if (S.turn === 6 && b.side === 'e') { b.side = 'p'; b.guest = 1; b.boss = 0; b.ai = ''; b.hp = b.mhp; for (const v of Kit.foes(S)) if (v.ai === 'hold') v.stun = 2, v.stunWord = '명령을 기다린다'; S.fresh.push(b); return [{ t: 'join', id: 'sloane' }, { t: 'banner', text: '05시 55분. 두 번째 면담', sub: '슬론이 가운데 안문을 연다' }, ...Kit.talk(`
슬론: 05시 55분 00초. 종교인 면담 시간입니다. 가운데 안문을 여십시오.
*처형장 경비: 부관님? 아까 하셨는데요?
슬론: 순서표에 두 번 적혀 있습니다. 순서표대로 하십시오.
슬론: …그리고 거기 노란 줄 그은 분. 25분 늦으셨습니다.
리드: 죄송해요. 길을 물어봤어요.`)]; } return []; },
        enemy: (S, u) => { if (u.id !== 'sloane') return null; const t = Kit.ours(S).filter(v => Core.dist(v, u) <= 5); return t.length ? null : []; },
        marks: S => { if (S.turn < 3) return []; const r = Kit.get(S, 'reed'); return r && Core.alive(r) ? [{ kind: 'warn', x: r.x, y: r.y }] : []; } },
      Kit.R.waves({
        5: { foes: [['jackal', 'vet', [0, 6], { name: '교대병' }], ['jackal', 'vet', [17, 6], { name: '교대병' }]], opt: 1 },
        8: { foes: [['wolverine', 'nighter', [17, 6], { name: '교대병' }], ['jackal', 'commander', [17, 9], { name: '교대병' }]], hard: [['wolverine', 'nighter', [16, 6], { name: '교대병' }]], opt: 1 },
        10: { foes: [['jackal', 'vet', [17, 6], { name: '추격대' }], ['jackal', 'vet', [17, 9], { name: '추격대' }]], opt: 1 } }),
    ],
    on: {
      3: `
에코(down): 리드. 지붕 위에 누가 있어. 조준선이 네 위에 있어.
리드: …쏠까요?
에코: 쏠 거면 벌써 쐈어. 움직이지 말고, 아니, 움직여. 그냥 계속해.`,
      4: `
대시: 저는 원래 처형장에 안 옵니다만, 문이 여덟 개면 하나는 꼭 놀더군요.
*처형장 경비: 빵 수레가 왜 여섯 대야?
대시: 오늘은 손님이 많다고 들었습니다.`,
    },
    intro: `
에코: 순서표 다 외웠지? 문은 적힌 시각에만 열려. 지나가면 닫혀.
리드: 지금은 동쪽 바깥문이요. 10분 뒤에 서쪽이고요.
에코: 안쪽은 가운데 안문이 05시 55분. 면담이 두 번째인 그 줄. 그때까지 바깥마당에서 버텨.
뉴트: 이거 금방 끝나는 거 맞죠? 시각까지 적혀 있으니까요!`,
    goal: S => Kit.get(S, 'magnus').held ? ['06시 10분이 되기 전에 매그너스의 밧줄을 푼다', '문은 순서표에 적힌 시각에만 열린다. 칸 위의 시각을 보고 기다렸다가 지나간다'] : ['매그너스를 서쪽 길 끝의 트럭에 태운다', '교대병이 동쪽에서 계속 온다'],
    result: S => ({ parts: S.turn <= 9 ? 5 : 3, note: `밧줄을 푼 시각 ${clock(S.flags.free || 8)}` }),
    outro: `
*올리: 탔지? 다 탔지? 문 닫는다. 이 문은 순서표에 없어.
슬론: 처형은… 취소되었습니다. 사유는 제가 적겠습니다.
에코(down): 조준선, 사라졌어.`,
  },
});
}
