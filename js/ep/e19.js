// 19화 「누구의 명령도 아닌」: 전반 여섯 턴은 모두 함께, 후반 여섯 턴은 헤론 한 대로 고개를 막는다
Kit.add(19, {
  title: '누구의 명령도 아닌', en: "Nobody's Order", when: '조약 91년 9월', where: '스톤게이트 고개', thumb: 'pass_autumn',
  mood: { before: 'field', after: 'night', prep: 'mock' },
  before: `
= 조약 91년 9월 11일 : 대공세 성공. 아군은 새로운 위치에서 정비 중. // 사십 킬로미터 뒤
~ pass_autumn 0 0 1.05 4 0 1.12
<<menu 식단표. 솔트필드 훈련대 47명
에이든 | 감자 못 먹음. 빼고 줄 것
토비 헤이즈 | 당근 골라냄. 갈아서 넣을 것
레인 애셔 | 매운 것 못 먹음. 말을 안 함
체이스 스털링 | 두 번 먹음. 모른 척할 것
리드 위트록 | 식은 것도 먹음. 데워 줄 것
~ 다섯 해째 같은 종이. 지우지 않음
>>

대공세는 여드레 만에 무너졌다. 4만 명이 고개 하나로 물러나고 있었다. 고개의 폭은 수레 세 대였다. 다 넘으려면 해가 져야 했다.
---
[이든 l, 그랜트 r]
이든이 아버지를 인터뷰했다. 마주 앉아서 하는 이야기는 여덟 해 만이었다. 수첩을 펴고 존댓말을 썼다.

이든: 원사님은 이번이 몇 번째 후퇴이십니까.
그랜트: 여섯 번째입니다. 밥은 먹었습니까.
이든: 후퇴할 때 제일 어려운 점은요?
그랜트: 솥입니다. 무겁습니다. 밥은 먹었습니까.
이든: …무서우신 적은 없으세요? 저는 매일 있어요.
그랜트: 있습니다.
이든: 언제요?
그랜트: 기자님이 네 살 때 열이 났을 때입니다.

이든은 그 말을 적지 않았다. 연필을 돌리다가 떨어뜨렸다. 그랜트가 주워 주었다. 주먹밥도 함께 주었다.
---
[리드 l, 그랜트 r]
고개 위에서 그랜트가 길을 내려다보고 있었다. 손가락으로 폭을 재었다. 석 대. 두 대. 한 대.

리드: 뭐 하세요?
그랜트: 넓이를 봅니다.
리드: 저녁 전에는 다 넘겠죠. 여섯 시쯤이면요.
그랜트: 소령님, 어제 저녁을 절반 남기셨습니다.
리드: 원사님까지 그러세요?
그랜트: 식은 것도 드시는 분이 남기셔서 그렇습니다.

그랜트는 평소보다 말이 많았다. 나중에 에코도 그렇게 말했다.`,
  after: `
~ pass_autumn 0 0 1.12 0 0 1.05 dusk
해가 지고 나서 한 시간을 더 넘었다. 3만 9천 명이 넘었다. 고개 뒤에서 포 소리가 났다. 일정한 간격이었다. 하나, 둘, 쏘고, 넷. 리드는 간격을 세고 있었다. 19시 40분에 간격이 길어졌다. 19시 52분에는 다음 것이 오지 않았다.

[에코 l, 리드:down r]
에코는 수신기를 벗지 않았다. 자정까지 벗지 않았다.

에코: 대답 안 해.
리드(down): 고장일 수도 있어.
에코: …그래.
---
~ camp 0 0 1.05 3 0 1.12 night
[바질:down l, 뉴트:down r]
#if basil=keep
저녁은 47명분이었다. 바질이 잘못 센 것이 아니었다. 헤론에 붙어 있던 식단표를 보고 했다고 했다. 감자를 뺀 그릇이 하나 있었다.
#else
저녁은 조이가 했다. 냄비 밑이 탔다. 아무도 간이 맞느냐고 묻지 않았다.
#end
05시 20분에 모두 서서 먹었다. 그랜트가 그 시각에는 늘 그릇을 들고만 있었던 까닭을 리드는 어제 알았다. 다른 사람들은 아직 몰랐다.
---
[에코 l, 리드:down r]
에코: 뭐라고 하셨어? 남기 전에.
리드(down): …밥 잘 먹으래.
에코: 그게 다야?
리드(down): 응.
에코: …그래.

레인이 물었고, 그랜트가 기다리라고 했다. 경고는 40분 전에 왔다. 그 새벽의 당번은 원래 리드였다. 리드는 입을 열었다가 물을 마셨다. 물은 충분히 있었다.
---
~ pass_autumn 4 0 1.12 0 0 1.04
^ k19b wide 50 50 1
열흘 뒤에 헤론이 돌아왔다. 카르덴 병사 여섯이 끌어다 고개 아래에 세워 놓고 갔다. 총열에 하얀 천이 매여 있었다.

<<paper 인계서
헤론 1대. 탄 없음. 연료 없음.
조종사는 고개 위에 묻었음. 돌을 쌓았음.
돌 위에 국그릇을 두었음. 고인의 것으로 보임.
~ 조약 91년 9월 23일 06시 10분 30초. 회색 사단 부관 S. 스톤
>>

[에코 l]
에코가 조종석에 올라갔다. 의자가 뒤로 밀려 있었다. 앞으로 여섯 칸 당겼다. 정면에 식단표가 붙어 있었다. 떼지 않았다.
---
~ menu_autumn 0 0 1.08 0 0 1.02
[이든:down l, 리드 r]
수첩은 이든에게 갔다. 이든은 받아서 표지를 보았다. 그리고 가방에 넣었다. 열어 보지 않았다.

이든(down): 무슨 말이 적혀 있어요?
리드: 식단이요. 전부 식단이에요.
이든(down): …그렇겠죠.

이든이 그 수첩을 펴는 데 네 해가 걸렸다. 첫 장에는 이렇게 적혀 있었다. "이든. 네 살. 배를 갈아서 줄 것."

[]
고개를 넘던 병사 하나가 물었다. 누가 남으라고 했느냐고. 명령서를 찾아보았는데 없었다. 어느 상자에도 없었다.

보급 전표가 한 장 있었다. 주먹밥 두 개. 받은 사람, 그랜트 할로. 지시한 사람 칸에는 줄이 그어져 있었다. 반듯한 줄이었다.`,
  battle: {
    look: 'ridge', ground: 'g19', base: '.', music: 'march', item: 'menu', era: 1,
    map: [
      'RRRRRRR^^RRRRR^^tt..RR',
      'RRRRRR^^..RRR^^......t',
      '...RRRR^...R^.......4.',
      '....RRR........r.....4',
      '.....RR...r........4..',
      'ggggggggggggggggggggg4',
      'ggggggggggggggggggggg4',
      '.....RR.......r.......',
      '....RRR...r........4..',
      '...RRRR^...R^......t.4',
      'RRRRRR^^..RRR^^......t',
      'RRRRRRR^^RRRRR^^tt..RR'],
    marks: '4', start: '4',
    party: { must: ['reed', 'echo', 'grant'], pick: ['iris', 'ember', 'joy', 'newt', 'dash', 'basil'], n: 7 },
    foes: [['jackal', 'scout', '4'], ['jackal', 'scout', '4'], ['wolverine', 'nighter', '4'], ['boar', 'gunner', [21, 5]]],
    hard: [['wolverine', 'nighter', '4']],
    preload: ['folk', 'truck', 'ambulance'],
    setup(S) { const P = [[10, 5], [10, 6], [9, 4], [9, 7], [11, 4], [11, 7], [8, 5]]; S.units.filter(u => u.side === 'p').forEach((u, i) => { [u.x, u.y] = P[i]; }); S.flags.men = 11; },
    rules: [
      Kit.R.keep('grant', '헤론이 먼저 멈추었다'),
      { // 물러나는 사람들: 길을 따라 서쪽으로
        init: (S, k) => { S.cols = [['w0', 'folk', '3연대', 17, 5], ['w1', 'ambulance', '구급차', 18, 6], ['w2', 'folk', '공병대', 16, 6], ['w3', 'truck', '블랭킷', 19, 5]].map(([id, m, n, x, y]) => { const u = k.spawn(S, id, 'none', m, 'n', x, y, { hpK: 2 }); u.name = n; return u; }); },
        before: S => { const ev = []; for (const u of S.cols) { if (u.gone || u.hp <= 0) continue; ev.push(...Kit.walk(S, u, { x: 0, y: u.y > 5 ? 6 : 5 }, 4)); if (u.x <= 1) { u.gone = 1; S.flags.men += 4; ev.push({ t: 'leave', id: u.id }); } } S.flags.men = Math.min(39, S.flags.men + (S.turn > 6 ? 2 : 1)); return ev; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill && S.cols.some(u => u.id === s.d)) { S.flags.lostW = (S.flags.lostW || 0) + 1; ev.push(...Kit.talk('*에코: 길이 끊겼어. 다시 잇는 중이야. 막아 줘.')); } return ev; },
        hud: S => [{ k: '고개를 넘은 사람', v: `${S.flags.men}천 명` }], check: S => (S.flags.lostW || 0) >= 3 ? { lose: '물러나는 길이 끊겼다' } : null },
      Kit.R.waves({ 2: { foes: [['jackal', 'scout', '4'], ['badger', 'scout', '4']], opt: 1 }, 4: { foes: [['wolverine', 'nighter', '4'], ['jackal', 'scout', '4'], ['boar', 'gunner', [21, 6]]], opt: 1, say: `*이든: 원사님, 아직 거기 계세요? 저는 넘었어요. 저는요.\n그랜트: 잘하셨습니다. 밥은 먹었습니까.\n*이든: …이따가요.` }, 5: { foes: [['jackal', 'scout', '4']], opt: 1 },
        8: { foes: [['jackal', 'scout', '4'], ['badger', 'scout', '4']], opt: 1 }, 9: { foes: [['wolverine', 'nighter', '4']], hard: [['jackal', 'scout', '4']], opt: 1 }, 10: { foes: [['jackal', 'scout', '4'], ['badger', 'scout', '4']], opt: 1 }, 11: { foes: [['wolverine', 'nighter', '4'], ['boar', 'gunner', [21, 5]]], opt: 1 } }),
      { // 일곱째 턴: 헤론 혼자 남는다
        turn: S => { if (S.turn !== 7) return []; const g = Kit.get(S, 'grant'), ev = [...Kit.talk(`
리드: 원사님, 우리도 갑시다. 길이 비었어요.
그랜트: 저 고개는 세 대면 막습니다. 두 대로도 됩니다. 한 대로도 됩니다.
리드: 그럼 세 대로 해요.
그랜트: 세 대가 남으면 세 대가 못 나갑니다.
그랜트: 소령님. 경고는 왔었습니다. 그날 새벽에, 40분 전에요.
리드(down): …무슨 말이에요?
그랜트: 레인 소위가 물었습니다. 어떻게 하느냐고. 제가 기다리라고 했습니다. 그러고 참호를 보러 나갔습니다.
리드(down): 왜 지금…
그랜트: 드시고 나서 미워하시라고 했습니다. 네 해 동안 잘 드셨습니다.
에코: 리드, 뒤에 길 막혀. 지금 안 가면 못 가.
그랜트: 가십시오. 저는 정리하고 가겠습니다.`)];
          for (const u of S.units) if (u.side !== 'e' && u !== g && Core.alive(u)) { u.gone = 1; ev.push({ t: 'leave', id: u.id }); } for (const u of S.units) if (u.side === 'e' && Core.alive(u) && Core.dist(u, g) < 4) { const c = Kit.free(S, 19, u.y, 8), from = { x: u.x, y: u.y }; u.x = c.x; u.y = c.y; ev.push({ t: 'shift', id: u.id, from }); }
          const from = { x: g.x, y: g.y }; g.x = 8; g.y = 5; g.hp = g.mhp; g.en = g.men; g.sp = g.msp; Core.addWill(g, 20); g.fx = { ...g.fx, cutP: (g.fx.cutP || 0) + (S.diff === 'hard' ? 45 : S.diff === 'story' ? 62 : 54), light: 1 }; for (const w of g.weapons) { if (w.ammo) w.left = w.ammo = Math.max(w.ammo, 30); w.heavy = 0; } S.flags.alone = 1;
          return [...ev, { t: 'shift', id: 'grant', from }, { t: 'music', id: 'elegy' }, ...Kit.talk('^ k19a | 18시 22분. 고개에 한 대가 남았다'), { t: 'banner', text: '헤론, 한 대', sub: '고개를 막는다. 여섯 턴' }]; },
        menu: (S, u) => S.flags.alone && u.id === 'grant' ? [...((S.flags.rice || 0) < 2 ? [{ id: 'rice', label: '주먹밥을 먹는다', desc: `HP와 EN을 되찾는다. ${2 - (S.flags.rice || 0)}개 남았다`, ico: 'ladle' }] : []), ...((S.flags.rock || 0) < 2 ? [{ id: 'rock', label: '고개의 바위를 떨어뜨린다', desc: `네 칸 안의 적을 덮친다. ${2 - (S.flags.rock || 0)}번`, ico: 'boltw' }] : [])] : [],
        act: (S, u, id) => { if (id === 'rice') { S.flags.rice = (S.flags.rice || 0) + 1; const h = Math.round(u.mhp * 0.45); u.hp = Math.min(u.mhp, u.hp + h); u.en = u.men; return [{ t: 'pop', id: u.id, text: '+' + h, c: '#CFE6D6' }, ...Kit.talk(S.flags.rice === 1 ? '그랜트: 식었습니다. 그래도 먹습니다. 먹고 하는 겁니다.' : '그랜트: 매실이 들었습니다. 에이든이 싫어하던 것입니다.')]; }
          if (id === 'rock') { S.flags.rock = (S.flags.rock || 0) + 1; return [{ t: 'shake', ms: 600 }, { t: 'sound', id: 'boom' }, ...Kit.near(S, u, 4, 'e').flatMap(e => Kit.hurt(S, e, 0.6)), ...Kit.talk(S.flags.rock === 1 ? '그랜트: 원래 떨어질 바위였습니다. 조금 일찍 떨어졌습니다.' : '그랜트: 두 번째입니다. 바위는 더 없습니다.')]; } return null; },
        hud: S => [{ k: S.flags.alone ? '버틸 턴' : '함께 버틸 턴', v: S.flags.alone ? 12 - S.turn + 1 : 6 - S.turn + 1 }], check: S => S.turn > 12 ? { win: 1 } : null },
    ],
    on: { 9: `*이든: 원사님? 아버지? 여기 무전이 되는 데가… 아버지.\n그랜트: 예. 듣고 있습니다.\n*이든: 저 배고파요.\n그랜트: 가방 안쪽 주머니를 보십시오. 하나 더 넣었습니다.`, 11: `*슬론: 상대는 한 대입니다. 18시 22분부터 한 대였습니다.\n*매그너스: …한 대가 고개를 막고 있단 말이오.\n*슬론: 예.\n*매그너스: 그럼 존중해서 치시오.` },
    intro: `
리드: 여섯 턴만 같이 막고, 우리도 넘는 거예요. 다 같이.
그랜트: 예.
에코: 방금 대답이 짧았어요, 원사님.
그랜트: 앞을 보고 있었습니다.`,
    goal: S => S.flags.alone ? ['헤론 한 대로 고개를 막는다', '4만 명이 다 넘을 때까지. 주먹밥이 두 개 있다'] : ['물러나는 사람들의 길을 지킨다', '여섯 턴을 버티면 우리도 넘는다'],
    result: S => ({ parts: 3, note: '3만 9천 명이 고개를 넘었다' }),
    outro: `
*에코: 헤론, 들립니까. 다 넘었어요. 이제 내려와요.
그랜트: 못 내려갑니다. 다리가 하나입니다.
*에코: …누구 지시예요. 누가 남으라고 했어요.
그랜트: 지시 없었다.
그랜트: 내가 정했다.
*에코: 원사님.
그랜트: 저녁은 드십시오. 따뜻할 때…
~ static
# 19시 52분 | 헤론, 응답 없음`,
  },
});
