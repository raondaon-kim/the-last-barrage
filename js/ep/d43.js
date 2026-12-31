// 둑 43화 「무인기」: 무인기는 부서지면 다음 턴에 새로 온다. 맡기면 저절로 이기지만, 손을 들고 항복한 사람까지 쏜다
{
const NICK = ['삐걱이', '양동이', '모자', '왼손이', '구부정이', '코', '넓적이', '방울이', '단추', '막내'], CAP = 6, HAND = 0.4;
const dolls = S => S.units.filter(u => u.doll && Core.alive(u)), pack = S => S.units.filter(u => u.side === 'e' && Core.alive(u));
const doll = (S, k) => { const [x, y] = S.spots['2'][S.made % S.spots['2'].length], u = k.spawn(S, 'dl' + S.made, 'auto', 'scarecrow', 'p', x, y, { lv: k.D.expect('d43'), hpK: { story: 1.5, normal: 1.2, hard: 1 }[S.diff] }); u.doll = ++S.made; u.guest = 1; call(S, u); return u; };
const call = (S, u) => { u.name = S.nick === 1 ? NICK[(u.doll - 1) % NICK.length] + (u.doll > NICK.length ? ' ' + Math.ceil(u.doll / NICK.length) : '') : `무인기 ${u.doll}호`; };
const MEN = [['badger', 'elder', '브루노'], ['jackal', 'raider', '에다'], ['jackal', 'ranger', '테오'], ['badger', 'raider', '이바'], ['wolverine', 'elder', '오스카'], ['jackal', 'raider', '리나'], ['cutter', 'ranger', '휘고'], ['badger', 'elder', '마렌'], ['jackal', 'raider', '욘'], ['wolverine', 'raider', '클라라'], ['cutter', 'ranger', '벤트'], ['badger', 'raider', '아다'], ['jackal', 'raider', '미오'], ['wolverine', 'elder', '카스파르']];
const W = (i, at) => [MEN[i][0], MEN[i][1], at, { name: MEN[i][2], hpK: 0.9 }];
Kit.add('d43', {
  title: '무인기', en: 'The Unmanned', when: '조약 98년 11월', where: '북부 국경', thumb: 'scarecrow_line',
  mood: { before: 'route_d', after: 'elegy', prep: 'route_d' },
  before: `
@상황
+ 지난 이야기 | 리드가 농부들까지 적으로 보고하자, 실망한 플린트와 캐시가 떠났다.
+ 지금 | 사람이 타지 않는 로봇, 무인기가 국경을 지킨 뒤로 헤이븐군은 3달째 아무도 죽지 않았다.
+ 할 일 | 항복을 거부한 케인의 부대가 북쪽 산에서 내려온다. 무인기로 막는다.
~ empty_forms 0 0 1.05 4 0 1.12
@곳 헤이븐포트, 이름의 방 | 11월
[에코 l, 리드 r]
에코: 전사 통지서 종이를 3달 전에 100장 받았는데, 아직 묶음도 안 풀었어.
리드: 국경에 무인기를 보낸 뒤로 우리 병사가 한 명도 죽지 않았다.
에코: 응. 어머니들한테서 고맙다는 편지가 60통이나 왔어. 이번에는 정말 잘했어, 리드.
리드: 앞으로 모든 국경에 무인기를 세운다. 그러면 아무도 죽지 않는다.
에코: 우리 쪽은 그렇지. 그런데 저쪽 기체에는 사람이 타고 있잖아.
리드: 항복을 거부한 케인의 부대다. 막지 않으면 국경 마을이 습격당한다.
에코: 전쟁이 끝난 지 9달이야. 저 사람들은 왜 아직도 싸울까?
리드: 우리가 고향의 물과 곡식을 빼앗았다고 믿는다. 그래서 케인을 따른다.
에코(down): 믿는 게 아니라 사실이잖아. 우리가 걷어 갔으니까.
---
~ scarecrow_line 0 0 1.05 5 0 1.12
@곳 북부 국경 | 며칠 뒤
[뉴트 l, 서니 r]
뉴트: 작년에는 제 부하가 30명이었는데, 지금은 무인기가 30대예요. 병사들은 뒤에서 카드만 쳐요.
서니: 무인기는 부서져도 똑같은 게 바로 또 와요. 겁도 안 먹고 밥도 안 먹어요.
뉴트: 그럼 좋은 거네요. 다칠 사람이 없으니까요.
서니(down): 그런데 문제가 하나 있어요. 무인기는 손을 든 사람을 못 알아봐요.
뉴트: 네? 그럼 항복한 사람도 쏜다고요?
서니(down): 네. 알아보는 장치가 없어요. 위에 보고했는데 그대로 쓰래요.
---
[뉴트 l, 리드 r]
뉴트: 사령관님, 무인기가 항복한 사람도 쏜대요. 알고 계셨어요?
리드: 보고받았다. 우리가 직접 움직이면 피할 수 있다. 맡겨 두면 가리지 않고 쏜다.
뉴트: 그걸 알면서 왜 써요?
리드: 우리 병사가 죽지 않는다. 그게 더 중요하다.
뉴트(down): …그럼 저는 이제 뭘 해요?
리드: 무인기가 몇 대 남았는지 세서 번호로 보고해라.
---
[에코 l, 리드 r]
에코: 북쪽 산에서 내려온다! 케인의 부대야!
리드: 무인기 6대를 앞에 세운다. 국경을 넘지 못하게 막아라.
에코: 손을 드는 사람은 쏘지 마. 조금만 기다리면 우리가 데려올 수 있어.
리드: 기억해 두겠다. 시작한다.`,
  after: `
~ scarecrow_line 5 0 1.12 0 0 1.05 dusk
@곳 북부 국경 | 해 질 녘
^ d43a wide 50 50 1.03
뉴트: {scrapline}
이든: 뉴트 씨, 기자로서 하나 물을게요. 저쪽에 쓰러진 카르덴 사람들은 누가 세나요?
---
[이든 l, 뉴트:down r]
뉴트(down): …아무도 안 셌어요. 지금 제가 할게요.
이든: 같이 해요. 주머니에 이름이 있는지 봐 주세요. 제가 받아 적을게요.
뉴트(down): {northline}
이든: 내일 신문에는 "아군 피해 없음"이라고만 나올 거예요. 이 사람들 이야기는 없어요.
뉴트(down): 저는 아무것도 안 했는데 사람이 이렇게 많이 죽었어요. 그게 무서워요.
---
~ scarecrow_line 0 0 1.05 4 0 1.12 night
@곳 북부 국경 | 밤
^ d43b wide 50 50 1.03
에코: 뉴트, 무인기에 달아 준 이름표를 왜 떼?
뉴트(down): 장난으로 붙인 이름이에요. 그런데 죽은 사람들 주머니에는 진짜 이름이 있었어요.
뉴트(down): 가족사진도 있었어요. 기다리는 가족이 있는 사람들이에요.
---
[에코 l, 뉴트:down r]
에코: 이름을 적은 종이를 나한테 줘. 카르덴의 가족들한테도 통지서를 보낼게.
뉴트(down): 고맙습니다. 꼭 보내 주세요.
---
~ blueprint 0 0 1.05 5 0 1.14
@곳 헤이븐포트, 이름의 방 | 며칠 뒤
[에코 l, 리드 r]
에코: 무인기 설계도에 메이슨이 써 둔 글을 찾았어. 솔트필드 지하 공장을 설계한 사람 말이야.
에코: "쉬워지면 자주 하게 됩니다." 우리가 안 다치면 싸움을 쉽게 시작한다는 뜻이야.
리드: 메이슨은 죽었다. 지금 국경을 지키는 것은 우리다.
에코: 국경에서 싸울 때 무인기한테 몇 번 맡겼어?
#if left=0
리드: 한 번도 맡기지 않았다.
에코: 다행이야. 앞으로도 맡기지 마.
#else
리드(down): 세지 않았다.
에코: {leftline}
#end
리드: 다음 기계는 맡길 필요도 없다. 스스로 보고, 판단하고, 쏜다. 이름은 센트리다.
에코: 사람을 쏠지 말지를 기계가 정한다고? 안 돼, 리드!
리드: 사람은 망설인다. 망설이는 동안 우리 병사가 죽는다.
에코: 망설여야 할 때도 있어! 항복한 사람을 쏘지 않으려면!
리드: 결정은 끝났다. 센트리를 둑과 국경에 세운다.
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 헤이븐포트, 이름의 방 | 그날 밤
[에코 l]
에코: (통지서 묶음을 3달 만에 풀었어. 받는 사람은 모두 카르덴의 가족들이야.)
에코(down): (리드는 이 이름을 보지 않아. 아무도 안 죽었다고 믿고 있어.)
에코: (둑 점검관 페이지한테서도 연락이 왔어. 둑에 금이 늘고 있대. 리드에게 알려야 해.)`,
  battle: {
    late: 0, easy: 1,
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
          let n = S.turn > 1 ? CAP - dolls(S).length : 0; while (n-- > 0) { const u = doll(S, k); ev.push({ t: 'join', id: u.id, quiet: 1 }); if (Kit.once(S, 'new')) ev.push(...Kit.talk('뉴트: 벌써 새 무인기가 왔어요! 부서져도 바로 다시 오네요!')); }
          if (S.turn === 2) { S.nick = 1; for (const u of dolls(S)) call(S, u); ev.push(...Kit.talk('뉴트: 헷갈려서 무인기에 이름을 붙였어요. 삐걱이, 양동이, 모자요!\n서니: 다 똑같이 생겼는데 어떻게 알아봐요?\n뉴트: 목에 이름표를 걸었어요!')); }
          if (S.turn === 5) { S.nick = 2; for (const u of dolls(S)) call(S, u); ev.push(...Kit.talk('서니: 새로 온 무인기는 이름이 뭐예요?\n뉴트(down): …이제 이름은 안 붙일래요. 계속 부서지잖아요. 번호로 할게요.')); }
          return ev; },
        menu: (S, u) => u.id === 'reed' && dolls(S).some(d => !d.acted) ? [{ id: 'leave', label: '무인기에게 맡긴다', desc: '아직 움직이지 않은 무인기가 스스로 다가가 쏜다. 손을 든 사람도 쏜다', ico: 'watch' }] : [],
        act: (S, u, id) => {
          if (id !== 'leave') return null; S.left++; const ev = [];
          for (const d of dolls(S)) {
            if (d.acted) continue; const L = pack(S).sort((a, b) => Core.dist(a, d) - Core.dist(b, d)), f = L[0]; if (!f) break;
            if (!d.moved && Core.dist(d, f) > 4) ev.push(...Kit.walk(S, d, f));
            d.moved = d.acted = true; if (Core.dist(d, f) > 5) continue;
            const n = Math.min(f.hp, Math.round(f.mhp * { story: 0.36, normal: 0.3, hard: 0.26 }[S.diff])); f.hp -= n; ev.push({ t: 'snipe', from: { x: d.x, y: d.y }, id: f.id, dmg: n });
            if (f.hp <= 0) { S.killed++; ev.push({ t: 'leave', id: f.id }); if (f.hands) { S.shotHands++; if (Kit.once(S, 'hand')) ev.push(...Kit.talk('에코: 손을 든 사람이었어! 항복했는데 무인기가 쐈어!\n서니: 맡기면 못 알아봐요! 직접 움직여야 안 쏴요!\n리드(down): …확인했다.')); } }
          }
          if (S.left === 1) ev.push(...Kit.talk('뉴트: 우리는 아무것도 안 해도 돼요?\n리드: 그렇다. 무인기가 알아서 쏜다.'));
          if (S.left === 3) ev.push(...Kit.talk('*병사: 상사님, 이리 와서 카드나 치세요! 무인기가 다 하잖아요!\n뉴트: …안 가요. 저는 끝까지 보고 있을래요.'));
          return ev; },
        enemy: (S, u) => u.hands ? [] : null,
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (!d) continue; if (s.kill && d.doll) { S.scrap++; if (S.scrap === 4) ev.push(...Kit.talk('뉴트: 벌써 4대가 부서졌어요. 작년이었으면 우리 병사 4명이 죽었을 거예요.')); } if (d.side !== 'e') continue; if (s.kill) S.killed++; else if (d.hp > 0 && d.hp <= d.mhp * HAND && !d.hands) { d.hands = 1; d.calm = 1; d.tag = '손'; d.tagC = '#F4EBD3'; ev.push({ t: 'pop', id: d.id, text: '항복한다!', c: '#F4EBD3' }, ...(Kit.once(S, 'up') ? Kit.talk(`*${d.name}: 쏘지 마! 항복한다! 지금 내릴게!\n에코: 손을 들었어! 쏘지 말고 기다려. 다음 턴에 데려올게!`) : [])); } } return ev; },
        hud: S => [{ k: '아군 피해', v: '0명' }, { k: '부서진 무인기', v: S.scrap + '대' }, { k: '항복한 사람', v: S.took + S.units.filter(f => f.hands && !f.gone && f.hp > 0).length }] },
      Kit.R.waves({
        3: { foes: [W(5, '3'), W(6, '3'), W(7, '3'), W(8, '3')], hard: [W(10, '3')], say: '에코: 케인의 부대가 더 와!\n*마렌: 저 기체는 아까 부쉈잖아! 왜 또 있어?\n*욘: 똑같은 게 계속 와! 부숴도 끝이 없어!' },
        5: { foes: [W(9, '3'), W(10, '3'), W(11, '3'), W(12, '3')], hard: [W(7, '3')], say: '*클라라: 저 기체에는 사람이 안 타고 있어? 그럼 누구한테 항복해?\n에코: 우리한테 해! 손을 들면 데리러 갈게!' },
      }),
    ],
    intro: `
서니: 무인기는 6대예요. 부서져도 다음 턴에 새로 오니까 아끼지 않아도 돼요.
뉴트: 우리 쪽에는 다칠 사람이 없어요. 걱정 없이 싸울 수 있어요!
에코: 적 기체에는 사람이 타고 있어. 많이 다치면 손을 들 거야. 그 사람은 쏘지 마!
서니: 사령관님이 무인기에게 맡기면 손을 든 사람도 쏴요. 조심하세요!
리드: 시작한다. 케인의 부대가 국경을 넘지 못하게 막아라.`,
    goal: ['북쪽 산에서 내려온 케인의 부대를 물리친다', '무인기는 부서져도 다음 턴에 새로 온다. 적은 HP가 40% 아래로 내려가면 손을 들고, 다음 턴에 데려올 수 있다. 리드가 무인기에게 맡기면 빨리 끝나지만 손을 든 사람도 쏜다'],
    result: S => {
      const took = S.took + S.units.filter(f => f.hands && !f.gone && f.hp > 0).length, H = Data.hangul, north = S.killed * 3 + 4;
      return { parts: took >= 5 ? 6 : 0, note: `항복한 사람 ${took}명 · 무인기에게 맡긴 횟수 ${S.left}번`, flags: { left: S.left, leftline: `${H(S.left)} 번이야. 항복한 사람을 못 알아보는 기계인데도 맡겼어.`, scrapline: S.scrap ? `무인기는 ${H(S.scrap)} 대가 부서졌어요. 우리 병사는 한 명도 안 다쳤어요.` : '무인기는 한 대도 안 부서졌어요. 우리 병사도 한 명도 안 다쳤어요.', northline: `죽은 사람은 ${H(north)} 명이에요. ${took ? `손을 들고 걸어 나온 사람은 ${H(took)} 명이고요.` : '항복해서 살아남은 사람은 없어요.'}${S.shotHands ? ` ${H(S.shotHands)} 명은 항복했는데도 무인기가 쐈어요.` : ''}` } }; },
    outro: `
뉴트: 끝났어요! 우리 쪽은 한 명도 안 다쳤어요!
서니: 벌써 끝났어요? 가져온 도시락이 아직 따뜻해요. 너무 쉬웠어요.
에코: 저쪽은 그렇지 않아. 쓰러진 사람들한테 가 보자.`,
  },
});
}
