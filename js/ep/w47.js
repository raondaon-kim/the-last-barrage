// 물길 47화 「긴 탁자」: 다리 양 끝에서 두 군대가 민다. 한쪽만 많이 막으면 다른 쪽이 그만큼 밀고 들어온다
{
const isH = u => u.nat === 'H', name = n => (n === 'H' ? '헤이븐' : '카르덴');
const OUT = { H: ['*헤이븐 병사: 위트록이다. 진짜 위트록이야. …저 갑니다.', '*헤이븐 병사: 열두 해째예요, 저. 이제 집에 갈래요.', '*헤이븐 병사: 명령은 "다리를 지켜라"였거든요. 지키고 있네요, 벌써.'], C: ['*카르덴 병사: 슬론 부관님? 살아 계셨습니까. …네. 알겠습니다.', '*카르덴 병사: 물이 온다는 게 사실입니까. 봤습니까. 그럼 됐습니다.', '*카르덴 병사: 케인 소장님 없이 하는 일은, 셈이 안 맞습니다.'] };
const foeH = (m, o) => [m, 'haven', '2', { nat: 'H', name: '헤이븐 병사', ...o }], foeC = (m, o) => [m, 'vet', '3', { nat: 'C', name: '카르덴 병사', ...o }];
Kit.add('w47', {
  title: '긴 탁자', en: 'The Long Table', when: '조약 99년 9월', where: '트리티 브리지', thumb: 'long_table',
  mood: { before: 'wind', after: 'route_w', prep: 'fight' },
  before: `
= 조약 99년 9월 30일 : 트리티 브리지, 오늘 탁자를 폄. 의자는 각자 들고 올 것. // 서른두 개가 왔음. 같은 의자가 하나도 없었음
~ long_table 0 0 1.05 4 0 1.12
<<paper 대둑 조약. 조약 1년. 맨 뒷장
제41조. 아흔아홉 해 뒤, 두 나라는 바다를 **돌려주거나, 다시 약속한다.**
~ 마지막 장의 뒷면에 인쇄되어 있었음. 뒤집어 본 사람이 없었음
>>

[이든 l, 리드 r]
이든이 그 조항을 찾은 것은 도서관이 아니라 국수 가게였다. 주인이 조약집을 냄비 받침으로 쓰고 있었는데, 뒤집힌 채로 놓여 있었다. 이든은 국수를 다 먹고 나서 값을 두 배로 냈다.

리드: 올해가 99년이에요.
이든: 네. 석 달 남았어요. 그런데 이거, 어기면 어떻게 되는지는 안 적혀 있거든요. 왜일까요?
리드: …어길 때쯤이면 사이가 좋아졌을 줄 알았나 봐요.
---
^ w47a wide 50 50 1.03
[애벗 l, 리드 r]
다리에는 애벗이 먼저 와 있었다. 혼자였다. 연장 가방이 두 개였다. 하나는 낡았고 하나는 더 낡았다. 휴고는 지난겨울에 잠을 자다가 갔다고 했다. 두던 판이 아홉 수 남아 있었다.

애벗: 스물세 개는 다 조였소. 하나가 비는데.
리드: 여기요.

24번 볼트였다. 일곱 해 동안 주머니에 있어서 나사산이 반들반들했다. 하나쯤 모자라야 서두를 거라고 휴고가 말한 적이 있다. 애벗이 그것을 끼웠다. 휴고의 스패너로 조였다. 끝까지 들어가고 나서도 한참 손을 떼지 않았다.
---
[대시 l, 슬론 r]
탁자는 다리를 거의 다 채웠다. 헤이븐 쪽 끝에 의회 의장 몬트로즈가 앉고, 카르덴 쪽 끝에 매그너스가 앉았다. 전 총리 줄리언도 왔다. 의자를 가져오지 않아서 뉴트가 하나 빌려주었다.

대시: 저는 원래 이런 자리에 배가 아픕니다만. 오늘은 정말로 아픕니다.
슬론: 시작 시각입니다. 열 시 정각.
대시: 저기 저 먼지도 열 시 정각에 오기로 되어 있습니까?

먼지는 양쪽에서 왔다. 서쪽 끝에 헤이븐 북부군이, 동쪽 끝에 카르덴 산악 연대가 들어서고 있었다. 약속하는 동안 다리를 쥐고 있는 쪽이 유리하다고 양쪽이 똑같이 계산한 것이다.`,
  after: `
~ long_table 4 0 1.12 0 0 1.05
[쏜 l, 헌터 r]
깃발은 쏜의 셔츠였다. 단추가 여섯이었다. 쏜은 속옷 바람으로 탁자 옆에 서 있었다. 헌터가 자기 외투를 벗어 주었다. 여덟 해 전 깃발의 밤에 첫 발을 쏜 사람과 그 명령을 내린 사람이었다. 둘 다 단추를 세고 있었다.

쏜: 결론부터 말하겠습니다. 깃발은 진짜였습니다. 그때 것 말입니다.
헌터(down): …압니다.
쏜(down): 이유는 셋이 필요 없었습니다. 하나였습니다. 제가 무서웠습니다.
---
[몬트로즈 l, 리드 r]
몬트로즈가 의자에서 일어나 물었다. 언제나 여러 사람에게 말하는 목소리였다.

몬트로즈: 위트록 씨. 이 자리에 계신 분들을 대신하여 묻겠습니다. 당신은 대체 어느 편입니까!

일곱 해 전에 리드는 이 다리에서 여섯 걸음 뒤에 서 있었다. 할 말이 있었는데 하지 않았다. 그날 조약에 "경고 없이"라는 네 글자가 들어갔다. 이번에는 걸어 나와서 탁자에 손을 얹었다.

리드: 여기 사는 편이에요.
리드(down): 저, 전에 여기서 할 말을 안 했어요. 경고는 있었어요. 받은 사람도 있었고요. 그걸 안 적고 시작해서 일곱 해가 이렇게 됐어요. 오늘은 다 적고 시작하면 안 될까요?
---
^ w47b wide 50 50 1.04
[]
대시가 안주머니에서 종이를 꺼냈다. 접은 자리가 다 닳아서 네 조각이 되기 직전이었다. 아버지 앞에 놓았다. 몬트로즈는 자기 글씨를 알아보았다. 전쟁을 승인하던 날 아침에 쓴 것이다. 읽지 않고 서랍에 넣었고, 이튿날 서랍에 없었다.

[대시 l, 몬트로즈:down r]
몬트로즈: 네가 가져갔구나.
대시: 네. 저는 원래 남의 서랍은 안 엽니다만.
---
<<letter 반대 연설문. 조약 87년 4월 10일
친애하는 의원 여러분.
저는 오늘 전쟁에 반대합니다.
이유는 하나입니다. 제게는 스무 살 난 아들이 있습니다.
**여러분에게도 있습니다.**
~ 여기까지 쓰고 펜을 바꿈. 다음 줄은 다른 색 잉크로 "찬성합니다"
>>

몬트로즈가 읽었다. 처음으로 원고보다 작은 목소리였다. 마지막 줄은 읽지 않았다. 네 줄을 읽는 데 일 분이 걸렸다. 다 읽고 앉으려다가 의자를 찾지 못했다. 대시가 의자를 당겨 주었다.
---
[줄리언 l]
회의는 이틀 걸렸다. 줄리언은 의자가 삐걱거릴 때마다 모두의 눈이 자기에게 오는 것을 알았다. 전에 산을 넘어 달아난 사람이다. 물을 마시러도 일어나지 않았다. 이튿날 저녁에는 다리가 저려서 부축을 받고 일어났다. 끝까지 있었다.

<<paper 다리의 약속. 조약 99년 10월 1일
1. 바다를 돌려준다.
2. 물은 제일 먼저 마른 데로 간다.
3. 87년 4월 9일에 경고가 있었다. 받은 사람이 있었다.
4. 해마다 이날 이 다리에서 만난다. 의자는 각자 들고 온다.
5. 점심을 거르지 않는다.
**끝나는 해** | 적지 않음
>>
---
~ table_bridge 0 0 1.05 -3 0 1.12 dusk
[에코 l, 애벗 r]
서명할 자리가 서른네 개였는데 서른두 개가 찼다. 에코가 빈칸의 이름을 읽었다. 체이스 스털링. 케인 로크. 두 사람은 오지 않았다. 사람을 보냈는데 답이 없었다.

애벗이 탁자를 접었다. 의자는 다들 들고 돌아갔다. 의자 두 개가 남았다. 아무도 가져온 적이 없는 의자였다. 애벗은 접지 않고 다리 한가운데에 그대로 두었다. 하나는 서쪽을, 하나는 동쪽을 보게 놓았다.`,
  battle: {
    look: 'dam', ground: 'gw47', base: '=', music: 'march', item: 'pawn', soft: 1,
    map: [
      'WWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWW',
      '2==================3',
      '2==================3',
      '2=======1111=======3',
      '2=======1111=======3',
      '2=======1111=======3',
      '2==================3',
      '2==================3',
      'WWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWW'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'dash', 'magnus', 'sloane'], pick: ['hunter', 'tally', 'colt', 'flint', 'joy', 'newt', 'ember'], n: 8 },
    foes: [foeH('sandpiper'), foeH('cormorant'), foeH('sandpiper'), foeC('ibex'), foeC('wolverine'), foeC('ibex')],
    hard: [foeH('cormorant'), foeC('wolverine')],
    props: [{ img: 'streetlamp', x: 4, y: 2 }, { img: 'streetlamp', x: 15, y: 2 }, { img: 'streetlamp', x: 4, y: 8 }, { img: 'streetlamp', x: 15, y: 8 }],
    setup(S, k) {
      const P = { reed: [8, 5], echo: [8, 4], dash: [7, 6], magnus: [12, 5], sloane: [12, 4] }, Q = [[12, 6], [7, 4], [13, 6]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const t = k.spawn(S, 'table', 'none', 'hall', 'n', 10, 5, { hpK: { story: 2.8, normal: 2.9, hard: 2.7 }[S.diff] }); t.name = '긴 탁자'; t.prop = 'longtable'; S.got = { H: 0, C: 0 }; S.lines = { H: 0, C: 0 };
      const h = k.foe(S, ['skua', 'thorne', [0, 5], { id: 'thorne', name: '쏜', nat: 'H', ai: 'hold', boss: 1, quiet: 1 }]); h.quiet = 1; h.key = 1;
    },
    rules: [
      Kit.R.keep('table', '탁자가 부서졌다', { hud: '긴 탁자' }),
      { // 저울: 물리친 수의 차이가 둘이 되면 적게 막힌 쪽이 밀고 들어온다
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.nat) S.got[d.nat]++; } return ev; },
        turn: (S, k) => { const ev = [], d = S.got.H - S.got.C, lag = d >= 2 ? 'C' : d <= -2 ? 'H' : '', cap = { story: 3, normal: 4, hard: 5 }[S.diff]; S.lag = lag;
          if (S.turn > 1 && S.turn <= 7) for (const n of ['H', 'C']) { if (n === 'H' && S.flags.white) continue; const on = Kit.foes(S).filter(u => u.nat === n && u.id !== 'thorne').length; for (let i = on; i < cap && i < on + 2; i++) k.foe(S, n === 'H' ? foeH(i % 2 ? 'cormorant' : 'sandpiper') : foeC(i % 2 ? 'wolverine' : 'ibex')); }
          for (const u of Kit.foes(S)) { if (u.id === 'thorne') continue; u.mv0 = u.mv0 || u.mv; const on = u.nat === lag; u.mv = u.mv0 + (on ? 2 : 0); u.lock = on ? 'table' : null; u.tag = on ? '밀고 온다' : ''; u.tagC = '#F2C9B8'; if (S.flags.white && !isH(u) && S.turn === 7) u.stun = 1, u.stunWord = '깃발을 본다'; }
          if (lag) { ev.push({ t: 'sound', id: 'alert' }, { t: 'note', text: `${name(lag)} 쪽이 밀고 들어온다` }); if (Kit.once(S, 'lag')) ev.push(...Kit.talk(lag === 'C' ? '매그너스: 이쪽 문이 비었구려! 저쪽만 막으면 이쪽이 밀리오!\n리드: 똑같이 막아야 해요. 한쪽만 이기면 안 돼요!' : '에코: 우리 쪽이 밀려. 저쪽만 너무 막았어!\n리드: 똑같이 막아야 해요. 한쪽만 이기면 안 돼요!')); }
          return ev; },
        menu: (S, u) => { const l = Kit.near(S, u, 1, 'e').filter(v => v.id !== 'thorne' && v.hp <= v.mhp * 0.6 && (isH(v) ? !['magnus', 'sloane'].includes(u.id) : ['magnus', 'sloane'].includes(u.id))); return l.length ? [{ id: 'home', label: `${name(l[0].nat)} 병사를 돌려보낸다`, desc: '돌려보낸 사람은 저울에 오르지 않는다. 제 나라 사람의 말만 듣는다', ico: 'whiteflag' }] : []; },
        act: (S, u, id) => { if (id !== 'home') return null; const v = Kit.near(S, u, 1, 'e').filter(v => v.id !== 'thorne' && v.hp <= v.mhp * 0.6 && (isH(v) ? !['magnus', 'sloane'].includes(u.id) : ['magnus', 'sloane'].includes(u.id)))[0]; v.gone = 1; S.flags.home = (S.flags.home || 0) + 1; const L = OUT[v.nat], q = L[S.lines[v.nat]++ % L.length]; Core.addWill(u, 5); return [{ t: 'leave', id: v.id }, ...Kit.talk(q)]; },
        hud: S => [{ k: '저울', v: `헤이븐 ${S.got.H} : ${S.got.C} 카르덴` }, { k: '회의가 끝날 때까지', v: Math.max(0, 9 - S.turn) }],
        check: S => S.turn > 8 ? { win: 1 } : null },
      { // 여섯째 턴: 쏜의 하얀 깃발
        turn: S => { if (S.turn !== 6) return []; const h = Kit.get(S, 'thorne'), ev = []; S.flags.white = 1; h.side = 'p'; h.quiet = 0; h.boss = 0; h.guest = 1; h.acted = false; h.ai = null; h.tag = '하얀 깃발'; const from = { x: h.x, y: h.y }, c = Kit.free(S, 7, 5); h.x = c.x; h.y = c.y; ev.push({ t: 'shift', id: 'thorne', from, dmg: 0 }, ...Kit.talk('*쏜: 전원, 사격 중지. 결론부터 하겠습니다. 저쪽이 옳습니다.\n쏜: 이번에는 제가 들겠습니다.\n에코: …진짜야. 단추가 여섯 개야.')); for (const u of Kit.foes(S)) if (isH(u)) { u.gone = 1; ev.push({ t: 'leave', id: u.id }); } return ev; } },
    ],
    on: {
      2: `
*헤이븐 장교: 다리는 우리 것이다! 탁자째로 밀어!
*카르덴 장교: 다리는 우리 것이다! 탁자째로 밀어!
대시: 저쪽하고 저쪽이, 토씨 하나 안 틀리는군요.`,
      4: `
슬론: 저 줄의 왼쪽 셋은 제가 뽑은 병사들입니다. 지각을 한 번도 안 했습니다.
매그너스: 그러니 오늘도 정각에 왔구려.`,
      7: `
*카르덴 장교: 하얀 깃발이다. 속지 마. 저 뒤에서 또 쏠지도 모른다.
쏜: 맞는 말입니다. 그러니 제가 앞에 서 있겠습니다. 쏘시려면 저부터 쏘십시오.
슬론: 카르덴 산악 연대. 부관 슬론 스톤입니다. 현재 시각 열한 시 이십 분. 이 시각부터는 지각이 아니라, 끝입니다.`,
    },
    intro: `
리드: 가운데 탁자까지 못 오게만 하면 돼요. 다치게 하지 말고요. 오늘 이겨서 끝낼 자리가 아니에요.
에코: 한쪽을 많이 막으면 그쪽이 비어 보여. 그럼 반대쪽이 밀고 들어와.
매그너스: 똑같이 막으라는 말이구려. 케인이 좋아하겠소.
슬론: 제 나라 사람은 제가 돌려보내겠습니다. 다친 병사 옆에서 말하면, 듣습니다. 들을 것입니다.`,
    goal: ['회의가 끝날 때까지 긴 탁자를 지킨다', '두 나라를 똑같이 막는다. 물리친 수가 둘 넘게 벌어지면 덜 막힌 쪽이 탁자로 밀고 온다. 많이 다친 병사는 제 나라 사람이 옆에서 돌려보낼 수 있고, 그러면 저울에 오르지 않는다'],
    result: S => ({ parts: 2 + Math.min(5, S.flags.home || 0), note: `말로 돌려보낸 병사 ${S.flags.home || 0}명` }),
    outro: `
*카르덴 장교: …전원, 총 내려. 저 사람들 점심 먹는단다.
페이지: 제5조입니다.
대시: 아직 안 정했는데요?
페이지: 이제 정할 것입니다.`,
  },
});
}
