// 15화 「하얀 깃발」: 상대가 우리 편이다. 쓰러뜨리지 않고 무장만 풀게 하며 항복한 사람들 앞을 막아선다
Kit.add(15, {
  title: '하얀 깃발', en: 'The White Flag', when: '조약 90년 3월', where: '라인포드 요새', thumb: 'court_in',
  mood: { before: 'field', after: 'field', prep: 'night' },
  before: `
= 조약 90년 3월 27일 : 라인포드 요새 함락. 포로 관련 문의는 받지 않음.
~ courtroom 0 0 1.05 4 0 1.12
<<verdict 군사재판 속기록. 라인포드의 밤에 관하여
문 | 깃발을 보았습니까.
쏜 소령 | 보았습니다. 결론은 "믿지 않는다"였습니다. 이유는 셋입니다.
문 | 셋째만 말하시오.
쏜 소령 | 이 년 전에도 보았습니다. 그 뒤에서 제 소대가 죽었습니다.
>>

[쏜 l, 체이스 r]
같은 밤을 세 사람이 다르게 말했다. 쏜은 깃발이 회색이었다고 했다. 체이스는 어두워서 못 보았다고 했다.

퀼이 일어나 덧붙였다. 기록상으로는 하얀색이라고 했다. 그날 달이 밝았다고도 했다. 체이스는 그 말을 듣고 앉아 있다가 물을 한 잔 달라고 했다.
---
[리드 l, 이든 r]
세 번째는 리드였다.

이든: 그때 어떤 기분이셨어요?
리드: 기자는 질문하면 안 되는 거 아니에요?
이든: 저는 떨렸어요. 그래서 물어보는 거예요.
리드: …셔츠였어요. 깃발이 아니라 셔츠. 단추가 달려 있었거든요.
---
~ fort_night 0 0 1.05 -3 0 1.14 night
[]
밤 두 시였다. 성벽 위로 막대기가 올라왔다. 끝에 셔츠가 매여 있었다. 문이 열리고 사람들이 나왔다. 손을 머리에 얹고 있었다. 에코가 세었다. 214명이었다.

^ k15a wide 50 50 1
[헌터 l, 리드 r]
쏜 소령의 명령은 짧았다. "문 앞의 적을 전원 제거한다." 헌터라는 병사가 맨 앞에서 총을 들고 있었다. 스무 살이었다. 손가락이 이미 걸려 있었다.

헌터: 명령입니다. …명령 맞죠?
---
[에코 l, 리드 r]
그랜트는 담요를 가지러 뒤로 갔다. 214장이 필요하다고 했다. 돌아오려면 한참 걸렸다.

에코: 리드.
리드: 들었어.
에코: 명령이래.
리드: …알아.

? 우리 편 총 앞에서
> order=stop | 처음부터 막아선다 | 리드가 먼저 앞으로 나간다
> order=late | 물러서서 기다린다 | 에코가 혼자 먼저 나간다. 리드는 늦게 간다

#if order=stop
리드는 셔츠와 총 사이로 걸어갔다. 이그렛의 다리가 길어서 네 걸음이면 되었다. 넷째 걸음에서 무릎이 떨렸다. 기체의 무릎이었는지는 모르겠다.
#else
리드는 한 걸음 물러섰다. 에코는 물러서지 않았다. 접시가 달린 작은 플로버가 혼자 앞으로 걸어갔다. 뒤를 돌아보지 않았다. 불러 주기를 기다리는 것 같지도 않았다.
#end`,
  after: `
~ fort_night 0 0 1.14 0 0 1.04 night
첫 발은 이미 나간 뒤였다. 헌터가 쏜 것이었다. 맨 앞줄 왼쪽에 서 있던 사람이 맞았다. 셔츠가 없는 사람이었다. 깃발이 그 사람의 옷이었다.

[그랜트 l, 헌터:down r]
213명이 살았다. 그랜트가 담요를 싣고 왔다. 214장이었다. 한 장은 덮는 데 썼다.

헌터(down): 저는 명령이라서요.
그랜트: 압니다.
헌터(down): 진짜예요. 저는 쏘라고 해서…
그랜트: 담요 나르는 것 좀 도와주십시오.
---
~ courtroom 4 0 1.12 0 0 1.05
<<verdict 판결
쏜 소령 | 무죄. 명령권 안의 판단.
헌터 리스 일병 | 무죄. 명령에 따름.
위트록 대위 외 | 불문. 명령 불복은 기록하지 않음.
~ 이 재판은 열리지 않은 것으로 한다
>>

#if order=stop
재판장이 마지막으로 물었다. 처음부터 막을 생각이었느냐고. 리드는 그렇다고 했다. 에코가 고개를 숙이고 무언가를 적었다. 나중에 보니 시각이었다. 리드가 걸어 나간 시각이었다.
#else
재판장이 마지막으로 물었다. 처음부터 막을 생각이었느냐고. 리드는 대답하지 못했다. 속기록에는 "(긴 침묵)"이라고 적혔다. 에코는 창밖을 보고 있었다.
#end
---
~ court_spring 0 0 1.05 3 0 1.12
[쏜 l, 리드 r]
쏜은 계단에 앉아 있었다. 무죄인 사람의 얼굴이 아니었다.

쏜: 위트록 대위. 제 판단은 무죄입니다.
리드: 들었습니다.
쏜: 무죄와 맞음은 다릅니다. 이유는 셋인데, 아직 하나도 못 찾았습니다.

쏜은 북쪽 요새로 가게 해 달라고 청했다. 아무도 가려 하지 않는 곳이었다. 헌터는 제대했다. 총을 반납하는데 창구 직원이 물었다. 상태가 어떠냐고. 한 발 썼다고 대답했다.
---
[이든 l, 그랜트 r]
이든은 기사를 썼다. 열두 장이었다. 실리지 않았다. 편집장은 "포로 관련 문의는 받지 않음"이라고 적힌 쪽지를 보여 주었다.

이든: 원사님은 그날 담요 가지러 가신 게, 일부러 그러신 거예요?
그랜트: 추운 밤이었습니다.
이든: 그건 대답이 아니잖아요.
그랜트: …밥은 먹었습니까.
---
~ pow_camp 0 0 1.05 4 0 1.12
[에코 l]
에코는 포로수용소에 세 번 갔다. 세 번째에 이름을 알아냈다. 토비아스 렌. 스물여섯 살. 신발 가게를 했다.

공책에 한 줄이 늘었다. 카르덴 사람으로는 처음이었다. 마흔다섯 번째 줄이었다. 지운 줄 바로 밑이었다.

[]
셔츠는 증거물로 남았다가 버려졌다. 바질이 주워 빨았다. 단추가 셋 남아 있었다.`,
  battle: {
    look: 'night', ground: 'g15', base: '.', music: 'night', item: 'flag',
    map: [
      '##########..########',
      '##########..########',
      '..^........h....^...',
      '....................',
      '...h....2..2....h...',
      '......2......2......',
      '....................',
      't....1..11..1......t',
      '....................',
      '..h..............h..',
      '....................',
      'tt..4..4....4..4..tt',
      'ttt..4..4..4..4..ttt'],
    party: f => ({ must: ['reed', 'echo'], pick: ['iris', 'ember', 'joy', 'newt', 'dash'], not: ['grant', 'chase'], n: 5 }),
    foes: [['sandpiper', 'hunter', '4', { id: 'hunter' }], ['sandpiper', 'haven', '4'], ['sandpiper', 'haven', '4'], ['sandpiper', 'haven', '4'], ['cormorant', 'haven', '4']],
    hard: [['cormorant', 'haven', '4']],
    props: [{ img: 'bunker', x: 6, y: 0, w: 3, h: 2, flat: 1 }, { img: 'bunker', x: 13, y: 0, w: 3, h: 2, flat: 1 }],
    preload: ['folk'], era: 0.95,
    setup(S, k) { S.flags.soft = 1; S.look3 = [[8, 4], [11, 4], [6, 5], [13, 5]].map(([x, y], i) => { const u = k.spawn(S, 'pow' + i, 'none', 'folk', 'n', x, y, { hpK: S.diff === 'hard' ? 3 : 2 }); u.name = '항복한 사람들'; u.mv = 0; u.mover = false; return u; });
      if (S.save.flags.order === 'late') { S.back = S.units.filter(u => u.side === 'p' && u.id !== 'echo'); S.units = S.units.filter(u => !S.back.includes(u)); const e = Kit.get(S, 'echo'); e.x = 9; e.y = 7; e.hp = e.mhp; } },
    rules: [
      { // 우리 편이라 부수지 않는다. HP가 45% 밑으로 내려가면 스스로 총을 내려놓는다. 옆에 서서 설득할 수도 있다
        turn: S => { if (S.back && S.turn === 3) { const ev = []; for (const u of S.back) { const c = Kit.free(S, u.x, 9, 6); u.x = c.x; u.y = c.y; S.units.push(u); S.fresh.push(u); ev.push({ t: 'join', id: u.id }); } S.back = null; return [...Kit.talk('리드: …에코! 나도 왔어. 늦었지.\n*에코: 셌어. 두 턴.\n리드: 미안.\n*에코: 앞 봐.'), ...ev]; } return []; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (d.side === 'e' && !d.calm && (d.hp <= d.mhp * (d.boss ? 0.3 : 0.45))) { d.hp = Math.max(1, d.hp); if (d.gone) d.gone = 0; laid15(S, d); ev.push(...down15(S, d)); } if (String(s.d).startsWith('pow') && s.kill) S.flags.powDown = 1; } return ev; },
        menu: (S, u) => { const d = S.units.find(v => v.side === 'e' && !v.calm && Core.alive(v) && Core.dist(u, v) === 1); return d && (u.asked || 0) !== S.turn && !d.boss ? [{ id: 'lay', label: '총을 내리라고 한다', desc: d.hp < d.mhp * 0.75 || d.shaken ? '듣고 있다' : '아직 망설인다. 두 번 말해야 한다', ico: 'whiteflag' }] : []; },
        act: (S, u, id) => { if (id !== 'lay') return null; const d = S.units.find(v => v.side === 'e' && !v.calm && Core.alive(v) && Core.dist(u, v) === 1); if (d.hp < d.mhp * 0.75 || d.shaken) { laid15(S, d); return down15(S, d, u); } d.shaken = 1; d.stun = 1; Core.addWill(d, -10); return Kit.talk([`${u.name}: 셔츠야. 셔츠 보이잖아.\n헤이븐 병사: 명령인데요. 명령이라고요!`, `${u.name}: 저 사람들 손 봐. 비었어.\n헤이븐 병사: …소령님이 보고 계세요.`, `${u.name}: 내가 앞에 서 있어. 쏘려면 나부터야.\n헤이븐 병사: 비켜 주세요, 제발요.`][(S.flags.laid || 0) % 3]); },
        marks: S => S.units.filter(v => v.side === 'e' && !v.calm && Core.alive(v)).map(v => ({ kind: 'near', x: v.x, y: v.y })),
        hud: S => [{ k: '총을 내린 병사', v: S.flags.laid || 0 }], check: S => S.flags.powDown ? { lose: '항복한 사람들이 쓰러졌다' } : null },
      Kit.R.waves({ 3: { foes: [['sandpiper', 'haven', '4'], ['sandpiper', 'haven', '4']], say: `*쏜: 명령은 간단합니다. 비키십시오, 위트록 대위. 같은 편을 쏘고 싶지 않습니다.\n에코: 그럼 쏘지 마.` }, 5: { foes: [['skua', 'thorne', [9, 12], { id: 'thorne', boss: 1, name: '쏜', hpK: 0.9 }], ['sandpiper', 'haven', '4']], hard: [['cormorant', 'haven', '4']], say: `*쏜: 이 년 전에도 저런 천을 보았습니다. 세 걸음 다가갔습니다. 그 뒤에 서른한 명이 있었습니다.\n리드: 이번엔 셔츠예요! 단추가 달렸어요!\n*쏜: 그때도 단추는 있었습니다.` } }),
      { hud: () => [], check: S => S.turn > 4 && !S.units.some(u => u.side === 'e' && !u.calm && Core.alive(u)) ? { win: 1 } : null },
    ],
    on: { 2: `헌터: 저는… 저는 한 발밖에 안 쐈어요.\n*에코: 알아. 봤어. 더 쏘지 마.` },
    intro: S => S.save.flags.order === 'late' ? `
*에코: 여기는 린 대위. 앞에 사람이 있다. 수신했으면 총 내려.
*쏜: 비키십시오. 명령입니다.
*에코: 수신 양호. 안 비켜.
리드(down): …에코.` : `
리드: 비켜 서지 않습니다. 저기 셔츠 보이시죠.
*쏜: 비키십시오. 명령입니다.
리드: 저는 지금 명령을 어기는 겁니다. …어기는 거 맞지, 에코?
*에코: 맞아. 잘하고 있어.`,
    goal: ['항복한 사람들 앞을 막아선다', '상대는 우리 편이다. 힘이 절반쯤 빠지거나, 옆에서 말을 걸면 총을 내린다'],
    result: S => ({ parts: S.look3.every(u => u.hp > u.mhp * 0.5) ? 4 : 0, note: '213명이 살았다' }),
    outro: `*쏜: …전원, 사격 중지.\n*쏜: 제 판단이었습니다. 결론부터 말하겠습니다. 아침에 말하겠습니다.\n에코: 214명이었어. 방금 다시 셌는데, 213명이야.`,
  },
});
function laid15(S, d) { d.calm = 1; d.mv = 0; d.stun = 0; S.flags.laid = (S.flags.laid || 0) + 1; }
function down15(S, d, u) { const T = d.id === 'thorne' ? '쏜: …셔츠군요. 단추가 셋입니다.' : d.id === 'hunter' ? '헌터(down): 내렸어요. 내렸어요. 저 이제 안 쏴요.' : ['헤이븐 병사: 내렸습니다. 못 하겠습니다, 저도.', '헤이븐 병사: 탄이 걸렸다고 할게요.', '헤이븐 병사: 아까부터 안전장치 걸려 있었어요.', '헤이븐 병사: 저도 셔츠로 보여요.'][S.flags.laid % 4]; return [{ t: 'pop', id: d.id, text: '총을 내렸다', c: '#CFE6D6' }, ...Kit.talk(T)]; }
