// 20화 「휴전 탁자」: 탁자가 흔들리지 않은 턴마다 한 조항씩 서명한다. 두 나라의 경호대가 등을 맞대고, 제 나라 사람은 제 나라 말로 세운다
Kit.add(20, {
  title: '휴전 탁자', en: 'The Armistice Table', when: '조약 92년 1월', where: '트리티 브리지 한가운데', thumb: 'table_bridge',
  mood: { before: 'field', after: 'elegy', prep: 'mock' },
  before: `
= 조약 92년 1월 17일 : 휴전 협상, 순조롭게 진행 중. // 탁자 다리가 하나 짧아서 사흘째
~ table_bridge 0 0 1.05 4 0 1.12
다리는 겨울이 오기 전에 이어졌다. 떨어진 가운데 칸을 휴고와 애벗이 고쳤다. 두 사람은 감옥에서 나와 곧장 그리로 갔다. 볼트는 스물네 개가 들어간다. 스물세 개까지 조이고 휴고가 손을 털었다.

[휴고 l, 애벗 r]
애벗: 하나 비었는데.
휴고: 24번은 위트록 소령한테 있어.
애벗: 달라고 하지 그래.
휴고: 아직은 비워 두세. 하나쯤 모자라야 서두를 거 아닌가.
---
가운데 칸 위에 탁자를 놓았다. 강 한가운데였다. 이쪽에서도 저쪽에서도 여든 걸음이었다. 회담은 첫날 열리지 못했다. 탁자의 동쪽 다리가 손가락 한 마디만큼 짧았기 때문이다.

[매그너스 l, 슬론 r]
슬론: 짧은 쪽에 우리가 앉습니다. 항의해야 합니다.
매그너스: 깎은 사람이 누구요.
슬론: 애벗입니다. 우리 쪽 사람입니다.
매그너스: …신문을 접어서 괴시오.

신문은 두 번 접으면 낮았고 세 번 접으면 높았다. 그 일로 이틀이 갔다. 셋째 날 아침, 페이지 수가 적은 카르덴 신문을 세 번 접자 탁자가 섰다.
---
<<paper 휴전 협정 초안
* 제1조
카르덴은 **경고 없이** 솔트필드를 기습한 책임을 인정하고, 여덟 해 동안 광석과 물로 배상한다.
-
제2조 | 두 나라는 이날 정오에 사격을 멈춘다
제3조 | 군대는 다리에서 백 리를 물러난다
~ 제4조부터 제7조까지는 뒷면
>>

[리드:down l]
리드는 경호대장이었다. 탁자에서 여섯 걸음 떨어진 자리에 서서 그것을 읽었다. 첫 줄을 두 번 읽었다. 둘째 줄은 한 번만 읽었다.

[리드 l, 에코 r]
에코: 물이라고 적혀 있네. 저쪽에 물이 있어?
리드: …있으니까 적었겠지.
에코: 고원에 우물 파는 거, 너도 봤잖아.
리드: 눈이 오려나 봐.
---
[체이스 l, 리드 r]
체이스: 손님이 온대. 우리 쪽 강경파. 저쪽도 저쪽 강경파. 양쪽에서 동시에.
리드: 짰대?
체이스: 아니. 생각이 똑같은 거지. 안 그래?

^ k20a wide 50 50 1.02
다리 위의 경호대는 두 나라를 합쳐 일곱 대였다. 어제까지 서로를 쏘던 기계였다. 회색 곰이 한 걸음 옆으로 비켜서서 이그렛의 자리를 만들어 주었다.`,
  after: `
~ table_bridge 0 0 1.12 0 0 1.05
^ k20b a 50 50 1.05
제7조까지 서명이 끝났다. 남은 것은 제1조였다. 가장 어려운 줄을 끝으로 미루어 두었다고 했다.

[매그너스 l, 웨이트 r]
매그너스의 펜이 그 줄에서 멈추었다. 종이에 잉크 점이 하나 생겼다. 점이 콩알만큼 커질 때까지 펜은 움직이지 않았다.

웨이트: 문제라도 있소, 장군.
매그너스: …"경고 없이"라고 되어 있구려.
웨이트: 그렇게 되어 있소.
매그너스: 이대로 좋으시오?
웨이트: 확인한 문장이오.
---
[리드:down l]
리드는 여섯 걸음 뒤에 서 있었다. 매그너스가 잉크를 한 번 더 찍는 것을 보았다. 웨이트가 찻잔의 손잡이를 돌리는 것을 보았다. 손잡이는 처음부터 오른쪽이었다. 그걸 왼쪽으로 돌렸다가 다시 오른쪽으로 돌렸다.

경고는 보낸 사람이 있어야 온다. 받은 사람이 있어야 묻힌다. 그 두 사람이 거기에 마주 앉아 있었다. 들은 사람은 서 있었다. 말을 하려면 지금이었다. "있었다." 세 글자면 되었다. 그러면 이 탁자는 접힌다.

다리 밑으로 얼음이 지나갔다. 큰 것이 하나, 작은 것이 셋이었다.

매그너스가 이름을 적었다.
---
~ table_bridge 4 0 1.12 0 0 1.04
<<radio 헤이븐 방송. 정오
스텔라입니다. 지금부터 읽는 문장은 짧습니다.
* 전쟁이 멈추었습니다.
다시 읽겠습니다. 전쟁이 멈추었습니다.
~ 이 뒤로 이십 초 동안 아무 소리도 나가지 않음
>>

^ k20c wide 50 50 1
양쪽 끝에서 사람들이 달려왔다. 다리 위에서 부딪쳤다. 어느 나라 사람인지 묻지 않고 끌어안았다. 모자가 강으로 여러 개 떨어졌다. 카르덴 병사 하나가 리드의 손을 잡고 흔들었다. 물은 있느냐고 했다. 그 나라의 인사였다.
---
[체이스 l, 에코 r]
체이스: 끝났다. 야, 끝났어. 이제 뭐 하지?
에코: 마흔네 집.
체이스: 뭐?
에코: 찾아가야 할 집. 이제 갈 수 있잖아.

체이스는 웃던 얼굴로 가만히 있었다. 그러고는 말을 찾으러 가는 사람처럼 사람들 속으로 들어갔다.
---
[]
저녁에는 다리가 비었다. 휴고와 애벗이 탁자를 접었다. 접힌 신문이 바닥에 떨어졌다. 리드가 주워서 폈다. 카르덴 말로 된 날씨 기사였다. 고원에는 서른네 달째 비가 오지 않았다고 적혀 있었다.

리드는 신문을 다시 세 번 접었다. 넣을 데가 없어서 주머니에 넣었다.`,
  battle: {
    look: 'dam', ground: 'g20', base: '.', music: 'boss', item: 'news', lv: -1,
    map: [
      't...WWWWWWWWWWWWWW...t',
      '....WWWWWWWWWWWWWW....',
      '.4..WWWWWWWWWWWWWW..5.',
      '4..=================.5',
      '4.==================.5',
      '..==================..',
      '4.==================.5',
      '4..=================.5',
      '.4..WWWWWWWWWWWWWW..5.',
      '....WWWWWWWWWWWWWW....',
      't...WWWWWWWWWWWWWW...t'],
    marks: '45', start: '4',
    party: { must: ['reed', 'echo', 'chase'], pick: [], n: 3 },
    foes: [['sandpiper', 'stern', '4', { ai: 'raid', nat: 'H' }], ['sandpiper', 'stern', '4', { ai: 'raid', nat: 'H' }], ['jackal', 'stern', '5', { ai: 'raid', nat: 'C' }], ['jackal', 'stern', '5', { nat: 'C' }]],
    hard: [['boar', 'stern', '5', { ai: 'raid', nat: 'C' }]],
    props: [{ img: 'streetlamp', x: 6, y: 3 }, { img: 'streetlamp', x: 15, y: 3 }, { img: 'sandbags', x: 5, y: 7 }, { img: 'sandbags', x: 16, y: 7 }],
    setup(S, k) {
      const P = { reed: [9, 5], echo: [8, 4], chase: [7, 6] }; for (const u of S.units) if (P[u.id]) [u.x, u.y] = P[u.id];
      const lv = k.D.expect(20), g = (id, p, m, x, y, n) => { const u = k.spawn(S, id, p, m, 'p', x, y, { lv }); u.guest = 1; if (n) u.name = n; return u; };
      g('magnus', 'magnus', 'grizzly', 13, 5); g('sloane', 'sloane', 'ibex', 14, 4); g('hg', 'haven', 'sandpiper', 8, 7, '헤이븐 경호병'); g('cg', 'vet', 'badger', 13, 7, '카르덴 경호병');
      const t = k.spawn(S, 'table', 'none', 'hall', 'n', 11, 5, { hpK: S.diff === 'hard' ? 2.2 : 2.4 }); t.name = '휴전 탁자'; t.prop = 'table'; t.size = 'M'; t.ward = 3; S.flags.art = 0; S.flags.hp0 = t.hp;
      S.nat = { reed: 'H', echo: 'H', chase: 'H', hg: 'H', magnus: 'C', sloane: 'C', cg: 'C' };
    },
    rules: [
      Kit.R.soft(), Kit.R.keep('table', '탁자가 강에 떨어졌다', { hud: '탁자' }), Kit.R.keep('magnus', '카르덴의 대표가 쓰러졌다'),
      { // 서명: 지난 턴에 탁자가 맞지 않았고, 상대 나라 사람을 쓰러뜨리지 않았으면 한 조항이 나아간다
        turn: S => { const t = Kit.get(S, 'table'); if (S.turn === 1) return []; const hit = S.flags.hp0 - t.hp > t.mhp * 0.12, cross = S.flags.cross; S.flags.hp0 = t.hp; S.flags.cross = 0; if (hit || cross) return [{ t: 'note', text: hit ? '탁자가 크게 흔들렸다. 펜이 멈추었다' : '상대 나라 사람이 쓰러졌다. 펜이 멈추었다' }, ...(Kit.once(S, 'stop1') ? Kit.talk(hit ? '*웨이트: 잉크가 쏟아졌네. 다시 가져오게.\n리드: 탁자부터 막아야 돼. 저게 안 흔들려야 써.' : '*줄리언: 저, 저희 쪽 사람이 쓰러졌습니다. 잠깐만, 잠깐만 기다려 주십시오.\n에코: 저쪽 사람은 저쪽이 세우게 해. 우리 쪽은 우리가.') : [])];
          S.flags.art++; const n = S.flags.art, L = ['', '제7조. 포로는 이름을 확인하고 돌려보낸다', '제6조. 우편물은 막지 않는다', '제5조. 죽은 사람의 표식을 건드리지 않는다', '제4조. 다리는 누구의 것도 아니다', '제3조. 군대는 다리에서 백 리를 물러난다', '제2조. 두 나라는 이날 정오에 사격을 멈춘다']; return [{ t: 'sound', id: 'page' }, { t: 'note', text: '서명. ' + (L[n] || '') }]; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d), a = Kit.get(S, s.a); if (s.kind !== 'counter' && d.side === 'e' && a.side === 'p' && d.nat !== S.nat[a.id]) { S.flags.cross = 1; ev.push({ t: 'pop', id: d.id, text: '상대 나라 사람', c: '#FF9C86' }); } } return ev; },
        menu: (S, u) => { const d = Kit.near(S, u, 2, 'e').find(v => v.nat === S.nat[u.id] && v.hp <= v.mhp * 0.7); return d ? [{ id: 'own', label: '제 나라 말로 세운다', desc: `${d.nat === 'H' ? '헤이븐' : '카르덴'} 강경파가 무기를 내린다. 서명은 멈추지 않는다`, ico: 'candle' }] : []; },
        act: (S, u, id) => { if (id !== 'own') return null; const d = Kit.near(S, u, 2, 'e').filter(v => v.nat === S.nat[u.id] && v.hp <= v.mhp * 0.7).sort((a, b) => a.hp - b.hp)[0]; d.gone = 1; S.flags.own = (S.flags.own || 0) + 1; Core.addWill(u, 5); const L = { reed: '리드: 나도 솔트필드에 있었어요. 거기서 온 사람이 막는 거예요. 돌아가요.', echo: '에코: 마흔네 명 이름, 외워요? 저는 외워요. …그 이름으로 하지 마요.', chase: '체이스: 야, 나 체이스 스털링이야. 신문에 나온. 집에 가라. 명령이다.', magnus: '매그너스: 자네 아버지도 내 밑에 있었소. 두 사람을 다 묻고 싶지는 않구려.', sloane: '슬론: 지금 물러나면 기록에는 "12시 전 귀대"라고 남습니다.', hg: '헤이븐 경호병: 형, 나야. 옆 막사. 그거 내려놔.', cg: '카르덴 경호병: 물은 있니. …나도 없다. 그래도 내려놔라.' }; return [{ t: 'leave', id: d.id }, ...(Kit.once(S, 'own' + u.id) ? Kit.talk(L[u.id]) : [])]; },
        hud: S => [{ k: '서명한 조항', v: `${S.flags.art}/6` }], check: S => S.flags.art >= 6 ? { win: 1 } : S.turn > 16 ? { lose: '정오를 넘겼다' } : null },
      { // 등을 맞댄다: 다른 나라 기체와 붙어 있으면 서로를 덮는다
        before: S => { const ev = []; for (const u of Kit.ours(S)) { u.fx0 = u.fx0 || u.fx; const p = Kit.ours(S).find(v => v !== u && S.nat[v.id] !== S.nat[u.id] && Core.dist(u, v) === 1); u.fx = p ? { ...u.fx0, cutP: (u.fx0.cutP || 0) + 30 } : u.fx0; if (p) { ev.push({ t: 'pop', id: u.id, text: '등을 맞댐', c: '#CFE6D6' }); S.flags.back = 1; } } return ev; },
        marks: S => Kit.ours(S).filter(u => S.nat[u.id] === 'C').map(u => ({ kind: 'near', x: u.x, y: u.y, soft: 1 })) },
      Kit.R.waves({
        2: { foes: [['cormorant', 'stern', '4', { ai: 'raid', nat: 'H' }], ['badger', 'stern', '5', { ai: 'raid', nat: 'C' }]], opt: 1 },
        4: { foes: [['sandpiper', 'stern', '4', { nat: 'H' }], ['jackal', 'stern', '5', { nat: 'C' }]], hard: [['boar', 'stern', '5', { ai: 'raid', nat: 'C' }]], opt: 1, say: `*강경파 장교: 마흔네 명은 이 종이로 못 산다! 비켜, 위트록!\n리드(down): …\n매그너스: 이쪽도 같은 소리를 하고 있소. 말만 다르구려.\n매그너스: 소령, 등을 빌립시다.\n리드: 네. …무겁게 기대셔도 돼요.` },
        6: { foes: [['cormorant', 'stern', '4', { ai: 'raid', nat: 'H' }], ['jackal', 'stern', '5', { ai: 'raid', nat: 'C' }]], hard: [['sandpiper', 'stern', '4', { ai: 'raid', nat: 'H' }]], opt: 1 },
        8: { foes: [['sandpiper', 'stern', '4', { ai: 'raid', nat: 'H' }], ['badger', 'stern', '5', { ai: 'raid', nat: 'C' }]], opt: 1 }, 10: { foes: [['jackal', 'stern', '5', { nat: 'C' }]], opt: 1 } }),
    ],
    on: { 3: `슬론: 11시 24분입니다. 서명은 정오까지입니다.\n체이스: 저 사람 시계 좀 뺏으면 안 되나?\n슬론: 안 됩니다. 11시 24분 9초입니다.`, 5: `매그너스: 소령은 올해 몇이오.\n리드: 스물일곱입니다.\n매그너스: 내 막내와 같구려. 그 애는 옆으로 쏘는 버릇이 있소.\n리드: 저도 좀 그래요.\n매그너스: 보고 있었소.` },
    intro: `
리드: 양쪽에서 온대요. 탁자만 안 흔들리면 돼요.
매그너스: 회색 곰과 흰 새가 한 줄에 서다니. 오래 살고 볼 일이오.
에코: 제 나라 사람은 제 나라 사람이 세워. 그래야 뒷말이 없어.
슬론: 동의합니다. 11시 10분입니다.`,
    goal: ['여섯 조항에 서명할 때까지 탁자를 지킨다', '탁자에 붙어 서면 포탄을 세 번까지 대신 맞는다. 상대 나라 사람을 쓰러뜨리면 펜이 멈춘다. 약해진 제 나라 사람은 두 칸 안에서 말로 세운다'],
    result: S => ({ parts: 2 + Math.min(4, S.flags.own || 0), note: `말로 세운 사람 ${S.flags.own || 0}명. 정오까지 여섯 조항` }),
    outro: `
*줄리언: 여, 여섯 조항이 끝났습니다. 남은 것은 제1조입니다.
매그너스: 탁자가 서 있구려.
리드: 신문이 잘 버텼네요.
매그너스: 우리 신문이오.`,
  },
});
