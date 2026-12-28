// 둑 43화 「허수아비」: 부서지면 다음 턴에 새로 온다. 맡기면 저절로 이긴다. 다만 허수아비는 손 든 사람을 못 알아본다
{
const NICK = ['삐걱이', '양동이', '모자', '왼손이', '구부정이', '코', '넓적이', '방울이', '단추', '막내'], CAP = 6, HAND = 0.4;
const dolls = S => S.units.filter(u => u.doll && Core.alive(u)), pack = S => S.units.filter(u => u.side === 'e' && Core.alive(u));
const doll = (S, k) => { const [x, y] = S.spots['2'][S.made % S.spots['2'].length], u = k.spawn(S, 'dl' + S.made, 'auto', 'scarecrow', 'p', x, y, { lv: k.D.expect('d43'), hpK: { story: 1.5, normal: 1.2, hard: 1 }[S.diff] }); u.doll = ++S.made; u.guest = 1; call(S, u); return u; };
const call = (S, u) => { u.name = S.nick === 1 ? NICK[(u.doll - 1) % NICK.length] + (u.doll > NICK.length ? ' ' + Math.ceil(u.doll / NICK.length) : '') : `스캐어크로 ${u.doll}호`; };
const MEN = [['badger', 'elder', '브루노'], ['jackal', 'raider', '에다'], ['jackal', 'ranger', '테오'], ['badger', 'raider', '이바'], ['wolverine', 'elder', '오스카'], ['jackal', 'raider', '리나'], ['cutter', 'ranger', '휘고'], ['badger', 'elder', '마렌'], ['jackal', 'raider', '욘'], ['wolverine', 'raider', '클라라'], ['cutter', 'ranger', '벤트'], ['badger', 'raider', '아다'], ['jackal', 'raider', '미오'], ['wolverine', 'elder', '카스파르']];
const W = (i, at) => [MEN[i][0], MEN[i][1], at, { name: MEN[i][2], hpK: 0.9 }];
Kit.add('d43', {
  title: '허수아비', en: 'Scarecrow', when: '조약 98년 11월', where: '북부 국경', thumb: 'scarecrow_line',
  mood: { before: 'route_d', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 98년 11월 14일 : 북부 국경, 아군 피해 없음. // 고칠 것이 없음. 석 달째임
~ empty_forms 0 0 1.05 4 0 1.12
[에코 l, 리드 r]
이름의 방에 종이 묶음이 하나 있었다. 전사 통지서 양식이었다. 백 장을 묶은 띠가 그대로 둘려 있었다.

에코(down): 팔월 십구일에 받았어. 아직 안 뜯었어.
리드: 마지막 통지서는.
에코: 팔월 십일일.

석 달 동안 새 서랍을 짜지 않았다. 목수가 와서 남은 나무를 도로 가져갔다.
---
<<letter 어머니의 편지
사령관님께.
아이가 편지에 심심하다고 썼습니다. 할 일이 없어서 카드만 친다고 합니다.
전쟁이 난 뒤로 받은 편지 가운데 제일 좋은 편지입니다.
양말을 떴습니다. 발이 크시다고 들어서 크게 떴습니다.
>>

양말은 정말로 컸다. 에코가 한 짝을 들어 보았다. 사령관의 두 발이 한꺼번에 들어갈 크기였다.

에코: 이런 편지가 예순 통이야. 세 번 확인했어. 거짓말이 없어.
리드: 필요한 일이었다.
에코(down): 응. 이번 것은 나도 그렇게 생각해.

사령관은 통지서 묶음을 맨 아래 서랍에 넣었다. 발로 밀어서 닫았다.
---
~ scarecrow_line 0 0 1.05 5 0 1.12
[뉴트 l, 서니 r]
북쪽 산에는 항복을 따르지 않은 케인의 부대가 남아 있었다. 그 앞에 허수아비 서른 대가 줄을 맞춰 서 있었다. 조종석이 있던 자리에 통조림만 한 상자가 붙어 있었다.

작년까지 뉴트 상사에게는 부하가 서른 명 있었다. 올해는 서른 대였다. 사람들은 뒤쪽 화물차에 앉아 카드를 쳤다.

뉴트: 부서지면 다음 날 또 와요. 똑같은 걸로요.
서니: 시험은 다 통과했어요. 밥도 안 먹고 겁도 안 먹어요. 손 드는 것도 못 알아봐요. 그 칸이 없거든요. 농담이에요.

서니는 조금 있다가 고쳐 말했다.

서니: 아니, 이건 진짜예요.
---
[뉴트 l, 리드 r]
뉴트(down): 사령관님. 그럼 저는 이제 뭐 해요?
리드: 센다. 몇 대가 남았는지.
뉴트: 번호로요?
리드: 번호로.

뉴트는 연필을 꺼냈다. 일 호, 이 호, 하고 세다가 삼 호 앞에서 멈추었다. 삼 호는 걸을 때마다 삐걱거렸다.`,
  after: `
~ scarecrow_line 5 0 1.12 0 0 1.05 dusk
^ d43a wide 50 50 1.03
[이든 l, 뉴트 r]
해가 질 무렵 이든이 싸움터를 걸었다. 왼쪽에는 고철이 있었다. {scrapline} 넘어 다니기만 하면 되었다.

오른쪽에서는 걸음이 느려졌다. 그쪽에는 사람이 있었다.

이든: 이쪽은 누가 세요?

아무도 대답하지 않았다. 뉴트가 카드 치던 화물차에서 내려왔다. 연필을 들고 있었다.

뉴트: 제가 할게요. 할 일이 없어서요.
---
{northline}

뉴트는 주머니를 뒤져 이름을 찾았다. 찾으면 소리 내어 읽었다. 이든이 받아 적었다. 카드 치던 사람들이 하나씩 화물차에서 내려와 들것을 들었다.
---
~ scarecrow_line 0 0 1.05 4 0 1.12 night
^ d43b wide 50 50 1.03
[뉴트:down l, 에코 r]
허수아비들의 목에는 판자 조각이 걸려 있었다. 삐걱이. 양동이. 모자. 뉴트가 아침에 써서 건 것이었다. 지금은 하나씩 떼고 있었다.

에코(down): 왜 떼.
뉴트(down): 저쪽 사람들은 이름이 있더라고요. 주머니에요.

판자는 끈으로 묶어 두었다. 하나는 에코가 받았다.
---
~ blueprint 0 0 1.05 5 0 1.14
[에코 l]
부품 번호를 맞추려고 설계도를 폈다가 에코는 아는 글씨를 보았다. 세 해 전 여름에 솔트필드 지하에서 죽은 사람의 글씨였다.

<<plan 스캐어크로 1형. 어깨와 가슴
가로대 | 4미터 20
조종석 | 없음
사람 | 없음
고친 사람 | 메이슨 콜
~ 여백에 연필로: 쉬워지면 자주 하게 됩니다.
>>

[에코 l, 리드 r]
에코: 오늘 저것들한테 몇 번 맡겼어?
#if left=0
리드(down): 맡기지 않았다.
에코: 그래. 오늘은.
#else
리드(down): 세지 않았다.
에코: {leftline}
#end
리드: 다음 기계는 맡길 필요도 없다. 스스로 판단한다.
에코: 이름은.
리드: 센트리.
---
~ name_office 0 0 1.05 4 0 1.12 night
[에코 l]
이름의 방에 돌아와 에코는 맨 아래 서랍을 열었다. 통지서 묶음의 띠를 끊었다. 맨 위 장에 뉴트가 읽어 준 이름을 하나 옮겨 적었다. 받는 곳은 카르덴의 어느 골짜기였다.

아흔아홉 장이 남았다. 에코는 두 번째 장을 폈다.`,
  battle: {
    look: 'snow', ground: 'gd43', base: ',', music: 'snow', item: 'dollname',
    map: [
      '^^,,,,,,,,,,,,,,3,^^',
      ',2,,,,R,,,,,t,,,,3,,',
      ',,,,,,,,,,,,,,R,,,,,',
      ',2,,,,TTT,,,,,,,,3,,',
      ',,1,,,,,,,,,TTT,,,,,',
      'gggggggggggggggggggg',
      ',,1,,,,,,R,,,,,,,3,,',
      ',2,,,TTT,,,,,TTT,,,,',
      ',,1,,,,,,,,,,,,,,3,,',
      ',2,1,,,,t,,,,R,,,,,,',
      '^^,,,,,,,,,,,,,,3,^^'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'newt', 'sunny'], pick: [], n: 4 },
    foes: [W(0, '3'), W(1, '3'), W(2, '3'), W(3, '3'), W(4, '3')], hard: [W(13, '3')],
    props: [{ img: 'truck', x: 0, y: 6 }, { img: 'crates2', x: 0, y: 2 }, { img: 'snowpine', x: 12, y: 1, tall: 1 }, { img: 'snowpine', x: 8, y: 9, tall: 1 }, { img: 'netrack', x: 18, y: 8 }],
    preload: ['scarecrow'],
    setup(S, k) { Object.assign(S, { made: 0, scrap: 0, killed: 0, took: 0, left: 0, shotHands: 0, nick: 0 }); for (let i = 0; i < CAP; i++) doll(S, k); },
    rules: [
      Kit.R.rout({ after: 5 }),
      { turn: (S, k) => {
          const ev = [];
          for (const f of S.units) if (f.hands && !f.gone && f.hp > 0) { f.gone = 1; S.took++; ev.push({ t: 'leave', id: f.id }); }
          let n = S.turn > 1 ? CAP - dolls(S).length : 0; while (n-- > 0) { const u = doll(S, k); ev.push({ t: 'join', id: u.id, quiet: 1 }); if (Kit.once(S, 'new')) ev.push(...Kit.talk('뉴트: 벌써 새 거 왔어요. 아까 부서진 거랑 똑같이 생겼어요.')); }
          if (S.turn === 2) { S.nick = 1; for (const u of dolls(S)) call(S, u); ev.push(...Kit.talk('뉴트: 이름 붙였어요. 헷갈려서요. 삐걱이, 양동이, 모자요.\n서니: 똑같이 생겼는데 어떻게 알아봐요?\n뉴트: 불러 보면 알아요. 안 돌아보니까 다 맞아요.')); }
          if (S.turn === 5) { S.nick = 2; for (const u of dolls(S)) call(S, u); ev.push(...Kit.talk('서니: 저거 이름이 뭐였죠?\n뉴트(down): …그냥 번호로 해요.')); }
          return ev; },
        menu: (S, u) => u.id === 'reed' && dolls(S).some(d => !d.acted) ? [{ id: 'leave', label: '허수아비에게 맡긴다', desc: '남은 허수아비가 저절로 다가가 쏜다. 블랙헤론은 보기만 한다. 손 든 사람은 가리지 않는다', ico: 'watch' }] : [],
        act: (S, u, id) => {
          if (id !== 'leave') return null; S.left++; const ev = [];
          for (const d of dolls(S)) {
            if (d.acted) continue; const L = pack(S).sort((a, b) => Core.dist(a, d) - Core.dist(b, d)), f = L[0]; if (!f) break;
            if (!d.moved && Core.dist(d, f) > 4) ev.push(...Kit.walk(S, d, f));
            d.moved = d.acted = true; if (Core.dist(d, f) > 5) continue;
            const n = Math.min(f.hp, Math.round(f.mhp * { story: 0.36, normal: 0.3, hard: 0.26 }[S.diff])); f.hp -= n; ev.push({ t: 'snipe', from: { x: d.x, y: d.y }, id: f.id, dmg: n });
            if (f.hp <= 0) { S.killed++; ev.push({ t: 'leave', id: f.id }); if (f.hands) { S.shotHands++; if (Kit.once(S, 'hand')) ev.push(...Kit.talk('에코: 손 들었어. 저 사람 손 들고 있었어.\n서니: 못 알아봐요. 그 칸이 없어요.\n리드: …확인했다.')); } }
          }
          if (S.left === 1) ev.push(...Kit.talk('뉴트: 우리는 아무것도 안 해요?\n리드: 그러라고 만든 기계다.'));
          if (S.left === 3) ev.push(...Kit.talk('화물차: 상사님, 카드 한 자리 비었어요!\n뉴트: …안 가. 보고 있어.'));
          return ev; },
        enemy: (S, u) => u.hands ? [] : null,
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (!d) continue; if (s.kill && d.doll) { S.scrap++; if (S.scrap === 4) ev.push(...Kit.talk('뉴트: 지금까지 넉 대요. 작년 같으면요… 아니에요. 넉 대요.')); } if (d.side !== 'e') continue; if (s.kill) S.killed++; else if (d.hp > 0 && d.hp <= d.mhp * HAND && !d.hands) { d.hands = 1; d.calm = 1; d.tag = '손'; d.tagC = '#F4EBD3'; ev.push({ t: 'pop', id: d.id, text: '손을 들었다', c: '#F4EBD3' }, ...(Kit.once(S, 'up') ? Kit.talk(`*${d.name}: 쏘지 마! 내린다! 지금 내린다니까!\n에코: 손 들었어. 조금 있다가 데려오자.`) : [])); } } return ev; },
        hud: S => [{ k: '아군 피해', v: '0명' }, { k: '고철', v: S.scrap + '대' }, { k: '손 든 사람', v: S.took + S.units.filter(f => f.hands && !f.gone && f.hp > 0).length }] },
      Kit.R.waves({
        3: { foes: [W(5, '3'), W(6, '3'), W(7, '3'), W(8, '3')], hard: [W(10, '3')], say: '*마렌: 저거 아까 쐈잖아! 왜 또 있어!\n*욘: 똑같이 생긴 거야! 계속 와!' },
        5: { foes: [W(9, '3'), W(10, '3'), W(11, '3'), W(12, '3')], hard: [W(7, '3')], say: '*클라라: 저 안에 사람 있어? 있으면 대답 좀 해 봐!\n에코: …없어.\n*클라라: 그럼 우리는 누구한테 항복해!' },
      }),
    ],
    intro: `
서니: 여섯 대씩 나가요. 부서지면 새로 와요. 아끼지 마세요.
뉴트: 아끼지 말라는 말은 처음 들어 봐요.
리드: 진행해.`,
    goal: ['북쪽에서 내려오는 부대를 물리친다', '허수아비는 부서져도 다음 턴에 새로 온다. 적은 HP가 40% 아래로 내려가면 손을 들고, 다음 턴에 데려온다. 맡긴 허수아비는 손 든 사람도 쏜다'],
    result: S => {
      const took = S.took + S.units.filter(f => f.hands && !f.gone && f.hp > 0).length, H = Data.hangul, north = S.killed * 3 + 4;
      return { parts: took >= 5 ? 6 : 0, note: `손 든 사람 ${took}명 · 맡긴 횟수 ${S.left}번`, flags: { left: S.left, leftline: `${H(S.left)} 번이야. 뒤로 갈수록 빨리 맡겼어.`, scrapline: S.scrap ? `모두 ${H(S.scrap)} 대였다.` : '흠집이 난 것이 몇 대 있었다.', northline: `저쪽에는 ${H(north)} 명이 있었다. ${took ? `손을 들고 걸어 나온 사람은 ${H(took)} 명이었다. 그 사람들도 와서 같이 찾았다.` : '손을 들고 걸어 나온 사람은 없었다.'}${S.shotHands ? ` ${H(S.shotHands)} 명은 두 손이 머리 위에 있었다.` : ''}` } }; },
    outro: `뉴트: 끝났어요. 아군 피해 없어요. …진짜 없어요.\n서니: 도시락도 아직 따뜻해요.`,
  },
});
}
