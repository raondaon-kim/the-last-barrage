// 8화 「점검관」: 얼음 녹은 물. 수문 넷을 차례로 닫는다
Kit.add(8, {
  title: '점검관', en: 'The Inspector', when: '조약 88년 4월', where: '올드라이트 수문', thumb: 'sluice',
  mood: { before: 'field', after: 'wind', prep: 'field' },
  before: `
= 조약 88년 4월 20일 : 해빙기 수위, 정상.
~ sluice 0 0 1.05 -4 2 1.15
둑 관리청 점검관은 자전거를 타고 왔다. 바지 밑단을 집게로 집고 있었다. 자전거를 세우고, 자전거가 똑바로 섰는지 한 번 더 보았다.

[리드 l, 페이지 r]
페이지: 페이지 올던입니다. 콜로서스를 허가 없이 쓰고 계십니다.
리드(down): 등대가 걸어서… 저희가 걷게 한 건 아니고요.
페이지: 걷는 등대에 관한 조항은 없습니다. 그래서 콜로서스 조항을 적용합니다. 41쪽입니다.
---
<<notebook 과태료 고지서
콜로서스 무허가 사용 | 800
수문 도색 불량 | 60
수문 앞 공용 수면 무단 점유 (오리) | 24
위와 같음 (오리 새끼, 7) | 84
합계 | 968
! 이의 신청은 서면으로. 오리의 서명은 받지 않음.
>>

[탤리 l, 리비 r]
탤리: 구백육십팔이요. 우리 마을 한 해 수입이 칠백이에요.
리비: 오리한테 받으라고 하세요. 걔들이 놀았지.
페이지: 오리는 무단 점유입니다. 23쪽입니다. …귀엽긴 합니다.
---
[그랜트 l, 페이지 r]
점심때가 되어 그랜트가 상을 차렸다. 페이지는 앉지 않았다. 점검 대상에게 밥을 얻어먹으면 안 된다고 했다. 17쪽이었다.

그랜트: 그러면 이것은 밥이 아니라 증거물입니다. 확인해 주십시오.

페이지는 증거물을 두 그릇 확인했다.
---
[]
~ sluice 4 0 1.22 0 0 1.12
오후에 상류에서 소리가 났다. 높은 데서 얼음이 한꺼번에 깨지는 소리였다. 페이지가 먼저 일어났다. 물그릇의 물이 떨리고 있었다.

[에코 l, 페이지 r]
페이지: 수문 넷을 순서대로 닫아야 합니다. 1번부터 4번. 한 문을 두 번에 나누어서요.
에코: 급하면?
페이지: 한 번에도 닫힙니다. 대신 문이 상합니다. 그 이야기는 9쪽에 빨간 글씨로 있습니다.

그때 동쪽에서 포 소리가 났다. 카르덴 공병대였다. 그쪽도 같은 얼음을 보고 있었다.`,
  after: `
~ sluice 0 0 1.1 0 3 1.2
물은 넷째 문에서 멎었다. 보리밭까지 스무 걸음이 남아 있었다. 리비가 걸음으로 재 보았다.

#if force>0
{force:han} 번은 빨간 글씨를 어기고 닫았다. 상한 문은 물을 조금씩 흘렸다. 거스가 말뚝을 가지러 갔다.
#else
네 번 다 두 번에 나누어 닫았다. 페이지는 그것을 점검표에 적었다. "절차 준수." 적고 나서 그 위를 손가락으로 한 번 쓸었다.
#end

^ k08a wide 50 45 1.05
페이지가 타고 나온 것은 창고에 있던 거인이었다. 문 다섯 짝을 등에 진 거인. 관리청 장부에는 "폐기 예정 비품"이라고 되어 있었다.

[탤리 l, 페이지 r]
탤리: 콜로서스 무허가 사용이네요.
페이지: 제가 허가했습니다. 제 이름으로요.
---
[리드 l, 페이지 r]
해가 질 때 페이지는 자전거에 올라탔다. 고지서를 도로 꺼내 리드에게 주었다. 한 푼도 깎이지 않았다.

리드(down): 아, 네. 그렇죠.
페이지: 규정은 지켜져야 합니다. 뒷면을 보십시오.

[]
<<notebook 영수증
납부 금액 | 968
납부인 | 페이지 올던
~ 콜로서스 1 도색 약간 오리 8
>>

리드가 고개를 들었을 때 자전거는 벌써 둑길에 올라가 있었다. 한 손으로 타고 있었다. 다른 손은 눈가에 있었다. 바람이 많이 부는 날이었다.
---
~ dam_top 0 0 1.05 4 0 1.14
[페이지 r]
그 길로 페이지는 그랜드 버라지의 점검을 나갔다. 해마다 하는 일이었다. 둑은 일흔여섯 해를 서 있었다. 점검표에는 물음이 이백서른 개 있고, 이백스물아홉 개에 "이상 없음"이라고 적었다.

<<notebook 버라지 정기 점검표, 마지막 장
230. 종합 의견 | 이상 없음
~ 설계 수명 99년
>>

[]
작은 글씨는 종이 귀퉁이에 있었다. 해마다 있었을 것이다. 페이지는 연필을 들고 뺄셈을 했다. 짧은 뺄셈이었다. 다 하고 나서 자전거 집게를 풀었다가, 다시 집었다.`,
  battle: {
    look: 'stubble', ground: 'g08', base: ',', music: 'harbor', item: 'ticket',
    map: [
      'WWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWW',
      '##1##,##2##,##3##,##',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,g,,,,,,,,,',
      'ttt,,,,,,,g,,,,,,,4,',
      'ttt,5,,,,,g,,,,,,,,,',
      ',,,5,5,,,,ggggggggg6',
      ',,,,5,,,,,g,,,,,,,,,',
      ',cc,,,,,,,g,,,,ttt,,',
      'bbbbbbbbbbgbbbbbbbbb',
      'bbbbbbbbbbgbbbbbbbbb'],
    start: '5',
    party: { must: ['reed', 'echo', 'paige'], pick: ['tally', 'grant', 'gus'], n: 5 },
    foes: [['jackal', 'scout', [18, 6]], ['jackal', 'scout', [17, 8]], ['boar', 'gunner', [19, 7]]],
    hard: [['jackal', 'scout', [16, 4]]],
    props: [{ img: 'gate', x: 2, y: 0, w: 1, h: 3 }, { img: 'gate', x: 8, y: 0, w: 1, h: 3 }, { img: 'gate', x: 14, y: 0, w: 1, h: 3 }],
    preload: ['gate'],
    setup(S) { S.flags.level = 0; S.flags.force = 0; S.sl = [[2, 3], [8, 3], [14, 3], [18, 5]].map(([x, y], i) => ({ x, y, n: 0, i })); },
    rules: [
      { // 수문: 차례대로. 두 번에 나누면 온전하고, 한 번에 닫으면 상한다
        marks: S => S.sl.map(g => ({ kind: 'spot', x: g.x, y: g.y, done: g.done, n: `${g.i + 1}번${g.done ? '' : g.n ? ' 반' : ''}` })),
        menu: (S, u) => { const g = S.sl.find(g => !g.done && g.x === u.x && g.y === u.y); if (!g) return []; const first = S.sl.find(q => !q.done); if (g !== first) return [{ id: 'no8', label: '아직 닫을 수 없다', desc: `${first.i + 1}번부터`, ico: 'stool' }]; return [{ id: 'gate', label: g.n ? '마저 닫는다' : '규정대로 닫는다', desc: g.n ? '문이 온전하다' : '두 번에 나누어 닫는다', ico: 'wrench' }, ...(g.n ? [] : [{ id: 'force', label: '한 번에 닫는다', desc: '빠르지만 문이 상한다', ico: 'fist' }])]; },
        act: (S, u, id) => { const g = S.sl.find(g => !g.done && g.x === u.x && g.y === u.y); if (id === 'no8') { u.acted = false; return [{ t: 'note', text: '페이지가 고개를 저었다' }]; } if (id === 'gate') { g.n++; if (g.n >= 2) { g.done = 1; return [{ t: 'done', x: g.x, y: g.y }, ...shut8(S, g)]; } return [{ t: 'note', text: `${g.i + 1}번 수문, 반` }]; } if (id === 'force') { g.done = 1; S.flags.force++; return [{ t: 'shake', ms: 400 }, { t: 'done', x: g.x, y: g.y }, ...(Kit.once(S, 'fc') ? Kit.talk('페이지: 9쪽입니다! 빨간 글씨입니다!\n리드(shout): 나중에 읽을게요!') : []), ...shut8(S, g)]; } return null; },
        turn: S => { // 닫지 못한 문에서 물이 한 줄씩 내려온다
          const open = S.sl.filter(g => !g.done).length, ev = []; if (S.turn < 2 || !open) return ev; S.flags.level += open >= 3 ? 1 : open >= 1 && S.turn % 2 === 0 ? 1 : 0; const y = 2 + S.flags.level; if (S.flags.level === S.lv0) return ev; S.lv0 = S.flags.level; const cells = []; for (const g of S.sl.slice(0, 3)) if (!g.done) for (let j = 3; j <= Math.min(y, 9); j++) for (let i = g.x - 2; i <= g.x + 2; i++) if (Kit.inside(S, i, j) && ',g'.includes(S.terr[j][i])) { S.terr[j][i] = 'w'; cells.push({ x: i, y: j }); } if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); if (S.flags.level === 3) ev.push(...Kit.talk('*탤리: 물이 밭까지 다섯 줄 남았어요!')); return ev; },
        hud: S => [{ k: '닫은 수문', v: `${S.sl.filter(g => g.done).length}/4` }, { k: '밭까지', v: `${Math.max(0, 7 - S.flags.level)}줄` }],
        check: S => S.flags.level >= 7 ? { lose: '물이 밭을 덮었다' } : S.sl.every(g => g.done) ? { win: 1 } : null },
      Kit.R.waves({ 3: { foes: [['jackal', 'scout', [19, 4]], ['jackal', 'scout', [19, 9]]], hard: [['boar', 'gunner', [19, 8]]], say: `*카르덴 공병: 넷째 문만 부수면 물이 저쪽으로 간다. 우리 밭이 산다고.\n리드: 저쪽도 물이 무서운 거네요.\n*에코: 응. 그래서 안 물러나.`, opt: 1 }, 5: { foes: [['boar', 'gunner', [19, 6]], ['jackal', 'scout', [18, 9]]], say: '*에코: 공병 둘 더. 넷째 문 쪽.', opt: 1 } }),
    ],
    intro: `
페이지: 1번부터입니다. 순서를 어기면 2번 뒤가 터집니다.
리드: 저, 그 등에 진 문들은 뭐예요?
페이지: 여분입니다. 저희 청은 여분을 다섯 짝 둡니다. 12쪽입니다.
거스: 물은 급하면 옆으로 새. 사람도 그래. 천천히 급하게 하자고.`,
    goal: ['수문 넷을 1번부터 차례로 닫는다', '두 번에 나누면 문이 온전하고, 한 번에 닫으면 상한다. 물이 밭에 닿으면 진다'],
    result: S => ({ parts: 4 - S.flags.force, flags: { force: S.flags.force }, note: S.flags.force ? `빨간 글씨를 ${Data.hangul(S.flags.force)} 번 어겼다` : '절차 준수' }),
  },
});
function shut8(S, g) { return Kit.talk(['페이지: 1번 폐문. 확인.', '페이지: 2번 폐문. 확인. 도색은 나중에 봅니다.', '페이지: 3번 폐문. …잘하고 계십니다. 이건 규정에 없는 말입니다.', '페이지: 4번 폐문.\n오리: 꽥.\n페이지: 점유자도 무사합니다.'][g.i]); }
