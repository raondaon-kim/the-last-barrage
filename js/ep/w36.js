// 물길 36화 「투표」: 투표소는 닫지 않는다. 겁이 나면 줄이 멈춘다. 싸우는 사람도 한 표가 있다
{
const VOTE = {
  tally: '탤리: 탤리 브룩스요. 명부 스물두 번째 줄이에요.\n리비: 안다. 스물일곱 해를 봤다.\n탤리: …접는 방법은 자유예요?\n리비: 자유다. 비밀이고.',
  colt: '콜트: 콜트 필즈! 처음이에요! 어디에 동그라미 쳐요?\n리비: 네 마음에.\n콜트: 아니, 종이 어디에요!',
  flint: '플린트: 플린트. 성은 없어. 주소도 없어.\n리비: 아이들 스물한 명이 여기 사니, 너도 여기 산다.\n플린트: …찬성, 하고 띄어 쓰고, 반대. 맞춤법은 맞네.',
  willow: '윌로우: 나는 이 마을 사람이 아니에요. 물을 훔치러 왔던 사람이에요.\n리비: 여덟 해째 갚고 있더구먼. 갚는 동안은 주민이다.\n윌로우: …그럼, 한 장 주세요.' };
Kit.add('w36', {
  title: '투표', en: 'The Vote', when: '조약 97년 4월', where: '올드라이트', thumb: 'vote',
  mood: { before: 'route_w', after: 'elegy', prep: 'route_w' },
  before: `
= 조약 97년 4월 9일 : 올드라이트, 오늘 투표함. 해 질 때까지. 배고프면 헛간에 빵 있음. // 마을 확성기. 읽은 사람: 콜트
~ oldlight_spring 0 0 1.05 4 0 1.12
군인들이 떠난 마을에 사람들이 돌아왔다. 지난가을부터 한 집씩 왔다. 지뢰는 울타리에 줄지어 있었고, 지붕은 세 집만 새로 이었다. 등대는 이 년째 꺼져 있었다. 탤리가 돌아온 날에도 켜지 않았다. 군대가 다시 볼까 봐서였다.

[탤리 l, 리드 r]
리드가 도면을 가져온 것은 겨울이었다. 석 달 동안 마을은 그 이야기만 했다. 밥을 먹다가도 하고 오리를 몰다가도 했다. 석 달이 지나자 할 말이 없어졌다. 그래서 투표를 하기로 했다.

<<paper 투표용지. 올드라이트 주민 221명
마을을 바다에 돌려준다.
**찬성** ( )
**반대** ( )
~ 두 군데에 표시하면 무효. 이름을 적으면 무효. 울어서 번진 것은 유효
>>
---
^ w36a wide 50 50 1.03
[리비 l, 플린트 r]
리비는 촌장이라 양쪽 말을 똑같이 들었다. 아침에는 찬성하는 집에서 차를 마시고 저녁에는 반대하는 집에서 차를 마셨다. 한 달 동안 밤에 잠을 못 잤다. 차를 너무 마신 것이다.

플린트: 촌장은 어느 쪽이야.
리비: 줄 서라.
플린트: 어느 쪽이냐고.
리비: 내 표는 내가 접는다. 네 표는 네가 접고.
---
[윌로우 l, 리드 r]
윌로우는 투표소에 바다가 있던 때의 이야기를 해 달라는 부탁을 받고 거절했다. 자기가 말하면 한쪽으로 기울 거라고 했다.

윌로우(down): 내가 말린 바다예요. 내가 돌려주자고 하면, 셈이 이상하잖아요.
리드(down): 저도 표가 없어요. 도면을 가져온 사람이라서요.
윌로우: 그럼 우리, 문이나 지켜요.
---
[에코 l, 탤리 r]
점심때 에코가 무전기를 들고 왔다. 북쪽에서 헤이븐의 강경파가 내려오고 있었다. 동쪽에서는 카르덴의 강경파가 왔다. 둘 다 같은 것을 부수러 왔다. 나무로 만든 상자 하나였다.

에코: 투표를 멈추고 싶대. 바다가 들어오면 국경이 없어지니까.
탤리: 투표소는 안 닫아요. 줄을 서 있는 사람이 있으면 안 닫는 거예요. 명부에 적혀 있어요.
리드: 싸우는 중에도요?
탤리: 싸우는 중에도요. 우리 표도 네 장이 있어요. 저, 콜트, 플린트, 윌로우 할머니. 번갈아 다녀오면 돼요.`,
  after: `
~ school_barn 0 0 1.05 4 0 1.12 dusk
해가 지고 헛간에서 표를 세었다. 리비가 읽고 콜트가 칠판에 적었다. 다섯 개마다 줄을 하나 그었다. 마을 사람이 다 들어와서 헛간이 더웠다. 오리도 몇 마리 들어왔다.

<<paper 개표 결과. 조약 97년 4월 9일
찬성 | **112**
반대 | **109**
무효 | 0
~ 울어서 번진 것 서른한 장. 모두 유효
>>

아무도 손뼉을 치지 않았다. 이긴 쪽이 없었기 때문이다. 콜트는 분필을 들고 서 있었다. 칠판에 더 적을 것이 없는데도 돌아서지 못했다.
---
^ w36b wide 50 50 1.04
[탤리:down l, 리드 r]
탤리가 손을 들었다. 발언 시간은 지나 있었다. 리비가 고개를 끄덕였다.

탤리: 고원에 사람이 사십만 명이에요. 우리는 이백스물한 명이고요. 물길이 여기로 안 지나면 이 년을 더 파야 하고, 그 이 년에 우물이 열한 개 더 닫혀요. 계산으로는 찬성이에요. 열 번 해 봤어요. 열 번 다요.
탤리(down): 저는 반대를 찍었어요.

헛간이 조용했다. 오리가 한 번 울었다.

탤리: 계산은 끝났어요. 하기 싫어서 말한 거예요. 결과를 바꾸자는 거 아니에요. 그냥, 숫자만 찍은 사람이 있는 줄 알까 봐서요. 찍기 싫은데 찍은 사람도 있고, 저처럼 못 찍은 사람도 있어요. …그게 다예요.

아무도 탤리를 탓하지 않았다. 찬성을 찍은 집에서 의자를 하나 내주었다.
---
~ oldlight_spring 4 0 1.12 0 0 1.05 dusk
[리비 l]
리비는 자기 표를 끝내 말하지 않았다. 누가 물으면 바닷물이 짜냐고 되물었다. 언제까지 떠나느냐는 이야기는 밤까지 이어졌다. 감자를 심은 집도 있고 심지 않은 집도 있었다.

보리를 세 번만 더 거두기로 했다. 찬성한 쪽과 반대한 쪽이 처음으로 같은 말을 했다. 심은 것은 거두고 가야 한다는 말이었다.
---
~ lamp_room_bare 0 0 1.05 4 0 1.1 night
[탤리 l, 에코 r]
탤리는 등대에 올라가 일지를 폈다. 에코가 뒤에서 촛불을 들었다.

탤리(down): 할아버지는 만 팔천 번을 썼어요. 지나간 배 없음.
에코: 응.
탤리(down): 이제 보리 세 번 남았어요. 그다음에는 뭐라고 써야 할지, 저 아직 모르겠어요.

@ write log 5
4월 9일. 맑음.
지나간 배 없음.
앞으로 있을 수도 있음.`,
  battle: {
    look: 'barley', ground: 'gw36', base: 'b', music: 'field', item: 'ballot', soft: 1,
    map: [
      'bbbbbb3333bbbbbbbbbb',
      'bbbbbbbggbbbbbbtbbbb',
      'bbtbbbbggbbbbbbbbbbb',
      'bb##bbbggbbb##bbbbbb',
      'bb##bbbgg,,b##bbbbbb',
      'bbbbbb,,,,,,bbbbbbb4',
      'ggggggggggggggggggg4',
      'bbbbbb,,,,,,bbbbbbb4',
      'bb##bbbgg,,b##bbbbb4',
      'bb##bbbggbbb##bbbbbb',
      'bbbbbbbggbbbbbbbtbbb',
      'bbbbbbbggbbbbbbbbbbb'],
    marks: '34', start: '1',
    party: { must: ['reed', 'echo', 'tally', 'colt', 'flint', 'willow'], pick: ['newt', 'hunter', 'ember'], n: 7 },
    foes: [['sandpiper', 'stern', '3', { name: '헤이븐 강경파' }], ['cormorant', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['jackal', 'commander', '4', { name: '카르덴 강경파' }], ['badger', 'vet', '4', { name: '카르덴 강경파', ai: 'raid' }], ['jackal', 'vet', '4', { name: '카르덴 강경파' }]],
    hard: [['sandpiper', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['boar', 'gunner', '4', { name: '카르덴 강경파' }]],
    props: [{ img: 'lighthouse', x: 9, y: 1, w: 2, h: 3, tall: 1 }, { img: 'house_red', x: 2, y: 3, w: 2, h: 2 }, { img: 'house_red', x: 12, y: 3, w: 2, h: 2 }, { img: 'hull_barn', x: 2, y: 8, w: 2, h: 2 }, { img: 'house_grey', x: 12, y: 8, w: 2, h: 2 }, { img: 'fence', x: 5, y: 10 }],
    preload: ['folk', 'tent'],
    setup(S, k) {
      const P = { reed: [8, 5], echo: [6, 7], tally: [11, 5], colt: [11, 7], flint: [6, 5], willow: [8, 7] }, Q = [[5, 6]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const t = k.spawn(S, 'box', 'none', 'tent', 'n', 9, 6, { hpK: { story: 2, normal: 1.6, hard: 1.5 }[S.diff] }); t.name = '투표소';
      S.voters = [['v1', '우물 옆집들', 0, 6, 1], ['v2', '헛간 쪽 사람들', 4, 9, 1], ['v3', '남쪽 밭 사람들', 8, 11, 2], ['v4', '돌아온 사람들', 0, 6, 3], ['v5', '늦게 온 사람들', 7, 11, 5]].map(([id, n, x, y, w]) => { const u = k.mk(S, id, 'none', 'folk', 'n', x, y, { hpK: 1.6 }); u.name = n; u.w = w; if (w === 1) { S.units.push(u); } return u; }); S.votes = 0;
    },
    rules: [
      Kit.R.keep('box', '투표함이 부서졌다', { hud: '투표소' }),
      { // 줄: 스스로 걸어온다. 두 칸 안에 적이 있으면 멈춘다
        turn: S => { const ev = []; for (const v of S.voters) if (v.w > 1 && v.w <= S.turn && !S.units.includes(v)) { const c = Kit.free(S, v.x, v.y, 3); v.x = c.x; v.y = c.y; S.units.push(v); ev.push({ t: 'join', id: v.id, quiet: 1 }); } return ev; },
        before: S => { const ev = []; for (const v of S.voters) { if (!S.units.includes(v) || v.gone || v.hp <= 0) continue; if (Kit.foes(S).some(e => Core.dist(e, v) <= 2)) { v.scared = 1; ev.push({ t: 'pop', id: v.id, text: '줄이 멈췄다', c: '#FF9C86' }); continue; } v.scared = 0; ev.push(...Kit.walk(S, v, { x: 9, y: 6 }, 3)); if (Core.dist(v, { x: 9, y: 6 }) <= 1) { v.gone = 1; S.votes += 43; S.flags.group = (S.flags.group || 0) + 1; ev.push({ t: 'leave', id: v.id }, { t: 'sound', id: 'page' }, { t: 'pop', id: 'box', text: '마흔세 표', c: '#F0BE3C' }); if (Kit.once(S, 'v1st')) ev.push(...Kit.talk('*리비: 다음. 뛰지 마라. 포탄은 뛴다고 안 오는 거 아니다.')); } } return ev; },
        fought: (S, res) => res.steps.some(s => s.kill && S.voters.some(v => v.id === s.d)) && Kit.once(S, 'vfall') ? Kit.talk('에코: 헛간으로 옮겼어. 걸을 수 있대. 이따가 다시 오겠대.') : [] },
      { // 우리 편의 네 표
        menu: (S, u) => VOTE[u.id] && !S.used['vt' + u.id] && Core.dist(u, { x: 9, y: 6 }) <= 1 ? [{ id: 'vote', label: '투표한다', desc: '차례를 쓰고 한 표를 넣는다. 상처가 아물고 기세가 오른다', ico: 'line' }] : [],
        act: (S, u, id) => { if (id !== 'vote') return null; S.used['vt' + u.id] = 1; S.votes++; S.flags.own = (S.flags.own || 0) + 1; u.hp = Math.min(u.mhp, u.hp + Math.round(u.mhp * 0.15)); Core.addWill(u, 15); return [{ t: 'sound', id: 'page' }, { t: 'pop', id: u.id, text: '한 표', c: '#F0BE3C' }, ...Kit.talk(VOTE[u.id])]; },
        marks: S => Object.keys(VOTE).some(p => !S.used['vt' + p]) ? [{ kind: 'spot', x: 9, y: 6, n: '투표소', near: 1, soft: 1 }] : [],
        hud: S => [{ k: '넣은 표', v: `${S.votes}/221` }, { k: '우리 편의 표', v: `${S.flags.own || 0}/4` }, { k: '해 질 때까지', v: Math.max(0, 10 - S.turn) }],
        check: S => S.turn > 9 ? (S.votes >= 111 ? { win: 1 } : { lose: '절반도 투표하지 못했다' }) : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['jackal', 'commander', '4', { name: '카르덴 강경파', ai: 'raid' }]], opt: 1, say: '*강경파 장교: 상자다. 저 상자만 부수면 된다.\n리드: 저 안에 뭐가 들었는지 아세요? 할머니들 글씨예요. 그게 다예요.' },
        5: { foes: [['cormorant', 'stern', [0, 7], { name: '헤이븐 강경파' }], ['jackal', 'vet', '4', { name: '카르덴 강경파' }], ['jackal', 'vet', [8, 11], { name: '카르덴 강경파' }]], hard: [['cormorant', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }]], opt: 1 },
        7: { foes: [['cormorant', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['boar', 'commander', '4', { name: '카르덴 강경파', ai: 'raid', hpK: 1.2 }]], opt: 1 } }),
    ],
    on: {
      2: `
에코: 주민들이 오고 있어. 옆에 적이 있으면 멈춰 서. 길부터 비워 줘.
콜트: 거기 아저씨들! 투표 방해는 창피한 거예요! 학교에서 배웠어요!`,
      4: `
윌로우: 저 할머니, 여든아홉이에요. 바다를 본 사람이에요. 지팡이 짚고 오잖아요.
리드: 제가 옆에 설게요. 천천히 오시라고 해요.`,
      6: `
*강경파 장교: 왜 너희가 나라의 국경을 정하나!
*리비: 이보게. 여기 사는 사람이 여기를 정하는 걸세. 자네는 어디 사나?
*강경파 장교: …관사.`,
      9: `
*리비: 해가 반 남았다. 줄에 선 사람까지는 다 받는다.
탤리: 명부에 다 표시됐어요! 거의요!`,
    },
    intro: `
탤리: 해가 질 때까지 아홉 턴이에요. 투표소는 등대 밑 천막이고요. 천막이 무너지면 끝이에요.
에코: 주민 다섯 무리가 걸어서 와. 적이 두 칸 안에 있으면 무서워서 멈춰.
콜트: 저도 찍어도 돼요? 싸우다가요?
탤리: 천막 옆에 가서 찍으면 돼. 찍고 나면 기운이 나. 진짜로.`,
    goal: ['해가 질 때까지 투표소를 지킨다', '주민은 스스로 걸어와 투표한다. 두 칸 안에 적이 있으면 멈춘다. 탤리, 콜트, 플린트, 윌로우도 한 표씩 있다. 절반을 넘겨야 한다'],
    result: S => ({ parts: Math.min(6, (S.flags.group || 0) + (S.flags.own === 4 ? 1 : 0)), note: `전투 중에 넣은 표 ${S.votes}. 나머지는 등불을 켜고 받았다` }),
    outro: `
*강경파 장교: …해가 졌다. 철수한다. 상자 하나를 못 부수다니.
리비: 못 온 사람 데려와라. 등불 켜고 기다린다.
탤리: 문은 안 닫아요. 줄이 있으니까요.`,
  },
});
}
