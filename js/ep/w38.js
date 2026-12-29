// 물길 38화 「소금 폭풍의 밤」: 바람이 혼자 선 것을 민다. 넷이 붙어 서면 밀리지 않는다. 넷의 원호 대사는 이 화에만 있다
{
const DIR = { e: [1, 0, '동쪽'], w: [-1, 0, '서쪽'], s: [0, 1, '남쪽'], n: [0, -1, '북쪽'] }, SEQ = 'eesewwnessenw', dir = t => DIR[SEQ[(t - 1) % SEQ.length]];
const FOUR = ['reed', 'echo', 'chase', 'quill'];
const firm = (S, u) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const x = u.x + a, y = u.y + b, o = Core.at(S, x, y); return (o && (o.side === u.side || o.still)) || (Kit.inside(S, x, y) && '#R'.includes(S.terr[y][x])); });
const BACK = [
  '체이스: 등은 맡는다. 앞이나 봐.\n리드: 너 무거워졌다.\n체이스: 훈장 때문이야.',
  '에코: 왼쪽은 내가 들을게. 오른쪽은 퀼.\n퀼: 두 분 등을 지키는 일은 업무 규정에 없습니다.\n에코: 없으니까 해도 돼.',
  '퀼: 저는 이쪽 세 분이 웃는 것을 처음 듣습니다.\n체이스: 안 웃었어.\n리드: 웃었어.',
  '체이스: 솔트필드에서 넷이 한 조였으면 우리가 이겼을 거야.\n리드: 레인이 넷째였어.\n체이스(down): …그래. 그랬지.',
];
Kit.add('w38', {
  title: '소금 폭풍의 밤', en: 'A Night in the Salt Storm', when: '조약 97년 11월', where: '버려진 관측소', thumb: 'hut_storm',
  mood: { before: 'night', after: 'elegy', prep: 'night' },
  before: `
= 조약 97년 11월 23일 : 노맨스타운, 소금 폭풍. 밖에 나간 사람은 돌아오지 말고 가까운 데 들어갈 것. // 읽은 사람이 두 번 읽음
~ hut_storm 0 0 1.05 4 0 1.12 night snow
마른바다의 한가운데에 관측소가 하나 있다. 예전에 바람을 재던 집이다. 재던 사람은 떠났고 난로와 방명록이 남았다. 폭풍을 만난 사람이 들어와 자고, 이름을 적고 간다.

[에코 l, 리드 r]
우리 둘은 물길의 자리를 재러 나왔다가 발이 묶였다. 이그렛의 무릎에 소금이 들어갔다. 난로에 불을 붙이고 콩 통조림 두 개를 올려놓았다. 가진 것이 두 개였다.

<<log 관측소 방명록
조약 71년 9월 | 바람을 재다 감. 아주 셌음
조약 80년 2월 | 두 사람. 싸우다 들어와서 화해하고 감
조약 93년 11월 | 집배원. 편지 마흔 통 무사함
조약 97년 11월 23일 | 에코 린
조약 97년 11월 23일 | 리드 위
>>
---
리드가 이름을 다 쓰기 전에 문이 열렸다.
---
^ w38a wide 50 50 1.03
[체이스 l, 퀼 r]
눈썹까지 소금이 붙은 사람 둘이 서 있었다. 하나는 대령이고 하나는 소령이었다가 대령이 된 부관이었다. 스물두 달째 우리를 쫓고 있던 사람들이다. 넷이 서로를 보았다. 문이 열려 있어서 난롯불이 누웠다.

퀼: …기록상으로는, 여기는 비어 있는 집입니다.
에코: 문 닫아. 불 꺼져.

체이스가 문을 닫았다. 장갑을 벗고, 권총을 풀어 난로 옆 선반에 놓았다. 리드의 총이 놓인 자리 옆이었다. 그러고는 방명록을 보았다.

체이스: 위트록. 획이 하나 모자란다.
리드: 네가 들어와서 그래.
---
[체이스 l, 리드 r]
체이스: 폭풍이 언제 그쳐.
에코: 아침.
체이스: 그럼 아침까지는 내가 못 본 거야.
퀼: 적지 않겠습니다. 눈이 많이 와서 아무것도 안 보였다고 하겠습니다.
리드: 이건 눈이 아니라 소금인데요.
퀼: 소금이 많이 와서요.

웃은 사람은 없었다. 웃을 뻔한 사람은 둘이었다. 그때 지붕 위에서 쇠가 우는 소리가 났다. 주인을 잃은 스캐어크로들이었다. 전쟁이 식은 뒤에도 끄러 온 사람이 없어서 마른바다를 돌아다니는 것들이다. 불빛을 보면 온다.`,
  after: `
~ hut_storm 4 0 1.12 0 0 1.05 night
콩 통조림 두 개를 넷이 나누었다. 접시가 셋이어서 에코는 뚜껑에 먹었다. 콩은 모두 백예순여덟 알이었다. 퀼이 세었다. 버릇이라고 했다.

[체이스:down l, 리드 r]
체이스는 불을 보고 있었다. 할 말이 있는 사람의 얼굴이었다. 리드는 그 얼굴을 알았다. 훈장을 받던 날 단상 위에서 본 얼굴이다. 여덟 해 전이다. 그때도 말하지 않았다.

체이스(down): 위트록. 그날 말이야.
리드: 응.
체이스(down): 그날, 네가 들은 거…
---
[체이스:down l, 에코:down r]
장작이 하나 무너졌다. 체이스는 그것을 부지깽이로 세웠다. 세우고 나니 말이 없어진 뒤였다. 에코가 자기 콩을 세 숟가락 덜어 체이스의 접시에 놓았다. 왜 그러냐고 묻지 않았다.

에코: 다 먹어. 아침에 뛰어야 하잖아.
체이스: …안 뛰어.
에코: 그래.

밤새 바람이 벽을 밀었다. 넷이 벽 하나에 등을 대고 앉았다. 리드가 먼저 잠들었다. 코를 골았다. 체이스가 자기 외투를 던지듯이 덮어 주고는 못 본 척했다.
---
^ w38b wide 50 50 1.04
[]
아침에 바람이 멎었다. 마른바다가 하얗게 새로 깔려 있었다. 아무도 밟지 않은 땅이었다. 우리가 먼저 나왔다. 발자국 두 줄이 문에서 시작했다.

[체이스 l, 퀼 r]
체이스는 문턱에 앉아 시계를 꺼냈다. 퀼이 엔진을 데웠다.

퀼: 자국이 선명합니다. 지금 가면 십 분이면 따라잡습니다.
체이스: 한 시간 세.
퀼: 예.
체이스: 이번만이야.
퀼: 예. 적지 않겠습니다.

체이스는 한 시간을 다 세었다. 처음 삼십 분은 소리 내어 세었다. 그다음에 프리깃에 올라 두 줄의 발자국을 따라 똑바로 날았다. 최고 속도의 반이었다.
---
<<log 관측소 방명록
조약 97년 11월 23일 | 에코 린
조약 97년 11월 23일 | 리드 위트록
조약 97년 11월 23일 | 체이스 스털링
조약 97년 11월 23일 | (이름은 적지 않음)
~ 콩 두 통. 맛있었음
>>`,
  battle: {
    look: 'salt', ground: 'gw38', base: '.', music: 'storm', item: 'bean', wind: 1,
    map: [
      '..................',
      '....h........R....',
      '..................',
      '..R...........h...',
      '..................',
      '........##........',
      '...h....##...R....',
      '..................',
      '......o......h....',
      '..R...............',
      '.........h........',
      '..................'],
    start: '1', marks: '1',
    party: { must: ['reed', 'echo'], n: 2, only: ['reed', 'echo'] },
    foes: [],
    props: [{ img: 'hut', x: 8, y: 5, w: 2, h: 2 }, { img: 'mast', x: 6, y: 4, tall: 1 }, { img: 'sailboat', x: 14, y: 9 }],
    setup(S, k) {
      const P = { reed: [7, 7], echo: [10, 7] }; for (const u of S.units) if (P[u.id]) [u.x, u.y] = P[u.id];
      const L = k.D.expect('w38') + 1; for (const [id, x, y] of [['chase', 10, 4], ['quill', 7, 4]]) { const u = k.spawn(S, id, id, k.D.mechOf(id, 'w38'), 'p', x, y, { lv: L }); u.guest = 1; }
      const h = k.spawn(S, 'hut', 'none', 'tent', 'n', 9, 7, { hpK: { story: 2, normal: 2.3, hard: 3 }[S.diff] }); h.name = '관측소 문'; h.prop = 'bench'; S.bk = 0;
    },
    rules: [
      Kit.R.survive(8, { k: '아침까지' }), Kit.R.keep('hut', '관측소가 무너졌다', { hud: '관측소' }),
      { // 돌풍: 옆에 아무도 없으면 밀린다. 부딪치면 다친다
        turn: (S, k) => { const ev = [], E = [[0, 1], [17, 2], [1, 10], [16, 10], [8, 0], [9, 11], [0, 6], [17, 6]], n = 2 + (S.diff === 'hard' && S.turn % 2 ? 1 : 0) + (S.turn === 5 && S.diff !== 'story' ? 1 : 0);
          if (S.turn <= 7) for (let i = 0; i < n; i++) { const [x, y] = E[(S.turn * 3 + i * 3) % E.length]; k.foe(S, ['scarecrow', 'auto', [x, y], { name: '떠도는 허수아비', ai: i === 0 ? 'raid' : 'seek', hpK: { story: 0.8, normal: 1, hard: 1.15 }[S.diff] }]); }
          if (S.turn > 1) { const [dx, dy, w] = dir(S.turn); let hit = 0; ev.push({ t: 'note', text: `돌풍이 ${w}으로 분다` }, { t: 'sound', id: 'wind' }); const L = S.units.filter(u => Core.alive(u) && !u.still).sort((a, b) => (b.x * dx + b.y * dy) - (a.x * dx + a.y * dy)), hold = new Set(L.filter(u => firm(S, u)).map(u => u.id)); for (const u of L) { if (hold.has(u.id)) continue; const x = u.x + dx, y = u.y + dy; if (!Kit.inside(S, x, y)) continue; const o = Core.at(S, x, y); if (o || Core.terr(S, x, y).cost >= 9) { const d = Math.min(u.hp - 1, Math.round(u.mhp * 0.12)); u.hp -= d; ev.push({ t: 'pop', id: u.id, text: '부딪쳤다 ' + d, c: '#FF9C86' }); hit++; continue; } const from = { x: u.x, y: u.y }; u.x = x; u.y = y; ev.push({ t: 'shift', id: u.id, from, dmg: 0 }); } if (hit && Kit.once(S, 'bump')) ev.push(...Kit.talk('퀼: 바람이 우리 편입니다. 적어 두겠습니다. 안 적겠습니다.')); }
          const F = FOUR.map(i => Kit.get(S, i)).filter(u => u && Core.alive(u)); if (F.length === 4 && F.every(u => F.some(v => v !== u && Core.dist(u, v) <= 1)) && S.turn > 1) { S.bk++; for (const u of F) { u.hp = Math.min(u.mhp, u.hp + Math.round(u.mhp * 0.08)); Core.addWill(u, 5); } ev.push({ t: 'banner', text: '넷이 등을 맞댔다', sub: '밀리지 않는다. 상처가 아물고 기세가 오른다' }, ...Kit.talk(BACK[S.bk - 1] || '')); } return ev; },
        marks: S => { const [dx, dy] = dir(S.turn + 1); return S.units.filter(u => Core.alive(u) && !u.still && !firm(S, u) && Kit.inside(S, u.x + dx, u.y + dy)).map(u => ({ kind: 'intent', x: u.x, y: u.y, tx: u.x + dx, ty: u.y + dy, c: '#CFE3FF' })); },
        hud: S => [{ k: '다음 돌풍', v: dir(S.turn + 1)[2] }, { k: '등을 맞댄 횟수', v: S.bk }] },
    ],
    on: {
      2: `
체이스: 야, 위트록! 붙어! 혼자 서 있으면 날아가!
리드: 여섯 달 동안 떨어지라더니!
체이스: 오늘만 붙으라고!`,
      6: `
에코: 북쪽에서 더 와. 불빛 때문이야.
퀼: 끄시겠습니까.
에코: 콩이 아직 안 익었어.`,
    },
    intro: `
퀼: 스캐어크로입니다. 등록 번호가 지워져 있습니다. 우리 것인지 저쪽 것인지, 기록상으로는 알 수 없습니다.
체이스: 총 돌려줘. 오늘은 저거만 쏠게.
에코: 바람이 문제야. 혼자 서면 밀려. 둘이 붙으면 버텨.
리드: 그럼 넷이 붙으면요?
체이스: …해 본 적 없어.`,
    goal: ['아침까지 여덟 턴 동안 관측소를 지킨다', '턴마다 돌풍이 분다. 옆에 우리 편이나 집이나 바위가 없으면 한 칸 밀리고, 부딪치면 다친다. 적도 마찬가지다. 넷이 이어 서면 기운이 난다'],
    result: S => ({ parts: Math.min(6, 2 + S.bk), note: `넷이 등을 맞댄 횟수 ${S.bk}`, flags: { back4: S.bk } }),
    outro: `
체이스: 끝났어? 끝난 거지?
에코: 들어와. 콩 탄다.`,
  },
});
}
