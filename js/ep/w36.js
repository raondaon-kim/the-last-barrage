// 물길 36화 「투표」: 해가 질 때까지 투표소를 지킨다. 주민은 싸우는 동안에도 걸어와서 투표하고, 적이 가까이 있으면 멈춘다. 조종사 네 명도 한 표씩 있다
{
const VOTE = {
  tally: '탤리: 투표하러 왔어요. 용지 한 장 주세요.\n리비: 여기 있어. 표시하고 접어서 넣어.\n탤리(down): (…정했어. 이제 후회하지 말자.)',
  colt: '콜트: 저 처음 투표해요! 어디에 표시해요?\n리비: 찬성이나 반대, 둘 중 하나에 해. 남한테 보여 주지 말고.\n콜트: 네! …다 됐어요! 다시 싸우러 갈게요!',
  flint: '플린트: 나는 도적이었는데 찍어도 돼?\n리비: 지금은 여기서 아이들을 가르치잖아. 그럼 우리 마을 사람이야.\n플린트: …고마워. 한 표 넣는다.',
  willow: '윌로우: 나는 이 마을 물을 훔치러 왔던 사람이에요. 그래도 찍어도 되나요?\n리비: 9년 전부터 우리 마을 사람이잖아. 당연히 되지.\n윌로우: 고마워요. 그럼 한 장 주세요.' };
Kit.add('w36', {
  title: '투표', en: 'The Vote', when: '조약 97년 4월', where: '올드라이트', thumb: 'vote',
  mood: { before: 'route_w', after: 'elegy', prep: 'route_w' },
  before: `
@상황
+ 지난 이야기 | 고원에 물을 보낼 운하의 설계도를 찾았다. 운하를 파면 올드라이트가 바다에 잠긴다.
+ 지금 | 올드라이트 주민 221명이 찬성할지 반대할지 투표로 정한다.
+ 할 일 | 해가 질 때까지 투표소를 지킨다.
~ oldlight_spring 0 0 1.05 4 0 1.12
@곳 올드라이트 마을 | 조약 97년 4월, 투표하는 날
[콜트 l, 리드 r]
콜트: 대장, 투표소 준비가 다 됐어요! 저도 오늘 처음 투표해요!
리드: 어느 쪽에 찍을지 정했어?
콜트: 아직 모르겠어요. 운하를 파면 카르덴 사람들이 살아요. 그런데 우리 마을은 없어져요.
리드: 나도 어느 쪽이 좋다고 말 못 하겠어. 그래서 나는 투표를 안 하기로 했어.
---
^ w36a wide 50 50 1.03
[리비 l, 플린트 r]
리비: 한 사람에 한 장이야! 찬성이나 반대에 표시해. 이름은 쓰지 말고.
플린트: 투표가 끝나면 어떻게 되는 거야? 애들이 물어봐서.
리비: 찬성이 많으면 운하를 파고, 우리는 2년 뒤에 마을을 비워야 해. 반대가 많으면 안 파.
플린트: 촌장은 어느 쪽이야?
리비: 안 알려 줘. 내가 말하면 따라서 찍는 사람이 생기잖아.
---
[윌로우 l, 리드 r]
리드: 할머니, 사람들이 옛날 바다 이야기를 해 달라고 했다면서요?
윌로우(down): 거절했어요. 여기 바닷물을 퍼낸 기술자가 바로 나예요. 내가 말하면 안 돼요.
리드: 할머니는 마음이 어때요?
윌로우: 고원 사람들에게 물을 주고 싶어요. 그런데 이 마을도 이제 내 집이라 괴로워요.
---
[에코 l, 탤리 r]
에코: 큰일이야. 북쪽에서 헤이븐군이, 동쪽에서 카르덴군이 와. 전쟁을 계속하자는 강경파야.
탤리: 그 사람들이 왜 우리 투표를 막아요?
에코: 운하에 바닷물이 차면 지금 국경이 물에 잠겨. 싸워서 뺏을 땅이 없어지는 거야.
탤리: 투표함이 부서지면 오늘 투표는 없던 일이 돼요. 다들 무서워서 다시는 안 모일 거예요.
---
[탤리 l, 리드 r]
리드: 투표소를 옮기거나 미룰까요?
탤리: 아니요. 줄 선 사람이 있으면 투표소는 안 닫아요. 그게 규칙이에요.
리드: 알았어요. 그럼 우리가 해 질 때까지 지킬게요.
---
[에코 l, 콜트 r]
에코: 주민들은 싸우는 동안에도 걸어서 올 거야. 적이 가까이 있으면 무서워서 못 지나가.
콜트: 그럼 길에 있는 적부터 치우면 되죠?
에코: 응. 그리고 너도 한 표 있잖아. 싸우다가 투표소에 들러서 꼭 찍어.
---
[플린트 l, 탤리 r]
탤리: 저랑 플린트 씨, 윌로우 할머니도 한 표씩 있어요. 돌아가면서 찍고 와요.
플린트: 좋아. 상자 하나 부수겠다고 군대가 오다니, 한심한 놈들이야.`,
  after: `
~ school_barn 0 0 1.05 4 0 1.12 dusk
@곳 올드라이트 헛간 | 그날 밤
[리비 l, 콜트 r]
리비: 표를 다 셌어. 결과를 말할게.
리비: 찬성 112표, 반대 109표. 운하를 파기로 정해졌어.
콜트(down): 3표 차이네요. …그럼 우리 마을은 바다에 잠기는 거예요?
리비: 그래. 우리가 다 같이 정한 거야.
손뼉을 치는 사람은 없었다. 우는 사람이 많았다.
---
^ w36b wide 50 50 1.04
[탤리 l, 리비 r]
탤리: 할 말이 있어요. 운하를 파면 고원의 40만 명이 물을 마셔요. 우리는 221명이고요.
탤리: 계산하면 찬성이 맞아요. 열 번을 해 봐도 똑같았어요.
탤리(down): 그런데 저는 반대를 찍었어요.
리비: 결과를 바꾸고 싶은 거야?
탤리: 아니에요. 결과는 따를게요. 그냥 여기를 떠나기 싫다고 말하고 싶었어요.
탤리(down): 찬성을 찍은 사람도 좋아서 찍은 게 아니라는 거 알아요.
---
[윌로우:down l, 탤리 r]
윌로우(down): 탤리, 미안해요. 내가 바다를 없애지 않았으면 이런 투표도 없었을 거예요.
탤리: 할머니 탓만은 아니에요. 같이 새집을 지어요. 할머니도 우리 마을 사람이잖아요.
---
~ oldlight_spring 4 0 1.12 0 0 1.05 dusk
@곳 올드라이트 마을 | 다음 날 저녁
[리비 l, 플린트 c, 리드 r]
리드: 공사를 준비하고 땅을 파는 데 2년은 걸려요. 그때까지는 여기 살아도 돼요.
리비: 그럼 보리를 세 번 더 거두고 떠날게. 그건 찬성한 집도 반대한 집도 다 같은 생각이야.
리드: 새 마을은 운하 옆 언덕에 지어요. 집은 우리가 같이 지을게요.
플린트: 그래서 촌장은 어느 쪽에 찍었는데?
리비: 죽을 때까지 안 알려 줄 거야.
---
[페이지 l, 리드 r]
페이지: 이제 땅을 팔 기계가 필요합니다. 사람 손으로는 100년이 걸립니다.
리드: 그렇게 큰 기계가 있어요?
페이지: 둑을 쌓던 거대 로봇 콜로서스가 남아 있습니다. 제가 있는 곳을 압니다.
---
~ lamp_room_bare 0 0 1.05 4 0 1.1 night
@곳 올드라이트 등대 | 그날 밤
[탤리 l, 에코 r]
탤리: 할아버지는 날마다 일지에 "지나간 배 없음"이라고 적었어요. 바다가 없으니까요.
에코: 이제 바다가 돌아오면 정말로 배가 지나가겠네.
탤리: 네. 마을이 없어지는 건 슬프지만, 그건 할아버지가 좋아하셨을 거예요.
탤리: 오늘 일지는 제가 쓸게요.
@ write log 5 일지를 적는다
조약 97년 4월. 맑음.
지나간 배 없음.
2년 뒤에는 배가 지나갈 것임.`,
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
      const t = k.spawn(S, 'box', 'none', 'tent', 'n', 9, 6, { hpK: { story: 2, normal: 1.15, hard: 1.5 }[S.diff] }); t.name = '투표소';
      S.voters = [['v1', '우물 쪽 주민', 0, 6, 1], ['v2', '헛간 쪽 주민', 4, 9, 1], ['v3', '남쪽 밭 주민', 8, 11, 2], ['v4', '돌아온 주민', 0, 6, 3], ['v5', '늦게 온 주민', 7, 11, 5]].map(([id, n, x, y, w]) => { const u = k.mk(S, id, 'none', 'folk', 'n', x, y, { hpK: 1.6 }); u.name = n; u.w = w; if (w === 1) { S.units.push(u); } return u; }); S.votes = 0;
    },
    rules: [
      Kit.R.keep('box', '투표함이 부서졌다', { hud: '투표소' }),
      { // 줄: 스스로 걸어온다. 두 칸 안에 적이 있으면 멈춘다
        turn: S => { const ev = []; for (const v of S.voters) if (v.w > 1 && v.w <= S.turn && !S.units.includes(v)) { const c = Kit.free(S, v.x, v.y, 3); v.x = c.x; v.y = c.y; S.units.push(v); ev.push({ t: 'join', id: v.id, quiet: 1 }); } return ev; },
        before: S => { const ev = []; for (const v of S.voters) { if (!S.units.includes(v) || v.gone || v.hp <= 0) continue; if (Kit.foes(S).some(e => Core.dist(e, v) <= 2)) { v.scared = 1; ev.push({ t: 'pop', id: v.id, text: '무서워서 멈췄다', c: '#FF9C86' }); continue; } v.scared = 0; ev.push(...Kit.walk(S, v, { x: 9, y: 6 }, 3)); if (Core.dist(v, { x: 9, y: 6 }) <= 1) { v.gone = 1; S.votes += 43; S.flags.group = (S.flags.group || 0) + 1; ev.push({ t: 'leave', id: v.id }, { t: 'sound', id: 'page' }, { t: 'pop', id: 'box', text: '43표', c: '#F0BE3C' }); if (Kit.once(S, 'v1st')) ev.push(...Kit.talk('*리비: 43명이 다 찍었어! 다음 사람들도 천천히 와!')); } } return ev; },
        fought: (S, res) => res.steps.some(s => s.kill && S.voters.some(v => v.id === s.d)) && Kit.once(S, 'vfall') ? Kit.talk('에코: 다친 주민들을 헛간으로 옮겼어. 죽은 사람은 없어.\n리드: 주민 옆에 적이 못 오게 막아요!') : [] },
      { // 우리 편의 네 표
        menu: (S, u) => VOTE[u.id] && !S.used['vt' + u.id] && Core.dist(u, { x: 9, y: 6 }) <= 1 ? [{ id: 'vote', label: '투표한다', desc: '한 표를 넣는다. HP를 15% 회복하고 투지가 15 오른다', ico: 'line' }] : [],
        act: (S, u, id) => { if (id !== 'vote') return null; S.used['vt' + u.id] = 1; S.votes++; S.flags.own = (S.flags.own || 0) + 1; u.hp = Math.min(u.mhp, u.hp + Math.round(u.mhp * 0.15)); Core.addWill(u, 15); return [{ t: 'sound', id: 'page' }, { t: 'pop', id: u.id, text: '1표', c: '#F0BE3C' }, ...Kit.talk(VOTE[u.id])]; },
        marks: S => Object.keys(VOTE).some(p => !S.used['vt' + p]) ? [{ kind: 'spot', x: 9, y: 6, n: '투표소', near: 1, soft: 1 }] : [],
        hud: S => [{ k: '넣은 표', v: `${S.votes}/221` }, { k: '조종사의 표', v: `${S.flags.own || 0}/4` }, { k: '해 질 때까지', v: Math.max(0, 10 - S.turn) }],
        check: S => S.turn > 9 ? (S.votes >= 111 ? { win: 1 } : { lose: '111표를 채우지 못해 투표가 무효가 되었다' }) : null },
      Kit.R.waves({
        3: { foes: [['sandpiper', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['jackal', 'commander', '4', { name: '카르덴 강경파', ai: 'raid' }]], opt: 1, say: '*강경파 장교: 저 천막이 투표소다! 투표함을 부숴라!\n리드: 이건 마을 사람들이 정할 일이에요! 방해하지 마요!' },
        5: { foes: [['cormorant', 'stern', [0, 7], { name: '헤이븐 강경파' }], ['jackal', 'vet', '4', { name: '카르덴 강경파' }], ['jackal', 'vet', [8, 11], { name: '카르덴 강경파' }]], hard: [['cormorant', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }]], opt: 1 },
        7: { foes: [['cormorant', 'stern', '3', { name: '헤이븐 강경파', ai: 'raid' }], ['boar', 'commander', '4', { name: '카르덴 강경파', ai: 'raid', hpK: 1.2 }]], opt: 1 } }),
    ],
    on: {
      2: `
에코: 주민들이 투표하러 걸어오고 있어. 적이 두 칸 안에 있으면 멈춰.
콜트: 주민 옆에 있는 적부터 밀어낼게요!`,
      4: `
윌로우: 저기 89살 할머니도 지팡이를 짚고 투표하러 오시네요.
리드: 제가 옆에서 지킬게요. 천천히 오셔도 돼요!`,
      6: `
*강경파 장교: 국경은 나라가 정한다! 왜 너희 마음대로 바꾸나!
*리비: 여기 사는 건 우리야! 우리 마을 일은 우리가 정해!`,
      9: `
*리비: 이제 곧 해가 져! 줄 선 사람까지는 다 받을게!
탤리: 이번 턴만 버티면 돼요! 투표소를 지켜요!`,
    },
    intro: `
탤리: 등대 밑 천막이 투표소예요! 9턴이 지나면 해가 져요. 그때까지 지켜야 해요!
에코: 주민은 다섯 무리로 나눠서 걸어와. 한 무리가 43표야.
에코: 두 칸 안에 적이 있으면 무서워서 멈춰. 길에 있는 적부터 치워 줘.
콜트: 저랑 탤리 누나, 플린트 아저씨, 윌로우 할머니는 천막 옆에 가면 투표할 수 있어요!
리드: 111표가 모여야 투표가 인정돼요. 적어도 세 무리는 투표하게 해요!`,
    goal: ['9턴 동안 투표소를 지키고 111표 이상을 받는다', '주민 한 무리가 43표다. 스스로 걸어오고, 두 칸 안에 적이 있으면 멈춘다. 탤리, 콜트, 플린트, 윌로우도 투표소 옆에서 한 표씩 넣는다'],
    result: S => ({ parts: Math.min(6, (S.flags.group || 0) + (S.flags.own === 4 ? 1 : 0)), note: `전투 중에 받은 표 ${S.votes}. 나머지는 해가 진 뒤에 받았다` }),
    outro: `
*강경파 장교: 해가 졌다. 투표함을 못 부쉈다. …후퇴한다!
탤리: 투표소를 지켰어요! 투표함도 무사해요!
리비: 아직 못 찍은 사람은 지금 와! 등불 켜고 기다릴게!
리드: 다 찍을 때까지 우리가 여기 있을게요.`,
  },
});
}
