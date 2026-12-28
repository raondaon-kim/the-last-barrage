// 12화 「다리 위의 두 노인」: 다리는 한 번에 두 대의 무게만 견딘다. 체이스와 나란히 건너거나, 누가 먼저 닿는지 겨룬다
Kit.add(12, {
  title: '다리 위의 두 노인', en: 'Two Old Men on a Bridge', when: '조약 89년 6월', where: '트리티 브리지', thumb: 'bridge_broken',
  mood: { before: 'field', after: 'wind', prep: 'mock' },
  before: `
= 조약 89년 6월 2일 : 트리티 브리지는 안전함. 통행에 지장 없음. // 폭약 설치 사흘째
~ blueprint 0 0 1.05 5 3 1.18
<<plan 트리티 브리지 가운데 칸 (축척 1:50)
* 서쪽 기사 휴고, 동쪽 기사 애벗
조약 59년 4월 | 오차 3센티. 서쪽이 높음.
! 동쪽이 낮은 것임. 애벗
! 같은 말임. 휴고
조약 59년 9월 | 가운데에서 만남. 악수함.
~ 볼트 24개. 이 볼트가 빠지면 이 칸만 떨어짐
>>

다리는 두 나라가 양쪽 끝에서 지어 왔다. 한가운데에서 만나는 데 다섯 해가 걸렸고, 삼십 년 동안 사과와 소금이 건너다녔다. 두 기사는 해마다 가운데에서 체스를 한 판 두었다.

올봄에 두 사람은 같은 날 같은 명령을 받았다. 자기 다리를 터뜨리라는 것이었다.
---
~ ridge 0 0 1.05 -4 0 1.12
[대시 l, 리드 r]
길 안내는 대시 몬트로즈라는 정찰 소위가 맡았다. 나무 그늘에서 자고 있었다. 깨우자 눈도 뜨지 않고 말했다.

대시: 저는 배가 아파서 뒤에서 응원하겠습니다. 아주 뒤에서요.
리드: 길은 알아?
대시: 도망치는 길은 다 압니다. 반대로 가면 됩니다.
---
[체이스 l, 리드 r]
체이스의 부대도 와 있었다. 같은 명령이었다. 폭파 상자 두 개를 먼저 끄는 쪽이 다리를 차지한다.

체이스: 다리가 두 대밖에 못 버텨. 네가 가면 내가 못 가고, 내가 가면 네가 못 가.
리드: 그럼 어떡해?
체이스: 모의전. 그날 못 한 거. 안 그래?

걸음을 맞추면 셋까지 버틴다는 말을 대시가 했다. 왼발, 오른발. 삼십 년 전에 사과 수레가 그렇게 건넜다고 했다.

? 체이스와 어떻게 건널까
> bridge=with | 걸음을 맞춰 함께 건넌다 | 체이스가 우리 편으로 움직인다. 다리가 세 대까지 버틴다
> bridge=first | 그날 못 한 모의전을 한다 | 체이스가 혼자 달린다. 누가 먼저 상자에 닿는지 겨룬다

#if bridge=with
체이스: 재미없는 녀석.
리드: 왼발부터야. 네 왼발.
체이스(down): …안다고.
#else
체이스: 지는 쪽이 훈련장 문패에 이름 쓰기.
리드: 훈련장 없잖아.
체이스: 그러니까 새로 지어야지.
#end`,
  after: `
~ bridge_broken 0 0 1.05 4 0 1.12
상자 두 개는 꺼졌다. 셋째가 있는 줄은 아무도 몰랐다.

~ bridge_broken 4 0 1.12 4 0 1.16
폭약은 해가 가장 높을 때 터졌다. 다리가 울었다. 열두 칸 가운데 한 칸이 떨어졌다. 정확하게 가운데 칸이었다. 옆 칸에는 금도 가지 않았다.

[대시 l, 리드 r]
대시: 망한 거죠, 이거?
리드: 한 칸인데.
대시: 폭약은 열두 칸 몫이었어요. 제가 도망칠 때 셌거든요.
---
^ k12b a 50 50 1.05
^ k12a wide 50 45 1
[휴고 l, 애벗 r]
끊긴 자리 양쪽에 노인이 한 명씩 앉아 있었다. 다리를 허공에 내놓고 있었다. 휴고의 주머니가 무거워 보였다. 애벗의 주머니도 그랬다.

애벗: 열두 개 뺐어.
휴고: 나도 열두 개.
애벗: 말도 안 했는데.
휴고: 자네 쪽이 늘 낮았으니까. 낮은 쪽부터 뺄 줄 알았지.

헌병이 두 사람을 데려가려고 왔다. 휴고가 손을 들었다. 한 판만 두겠다고 했다. 스물여섯 해 전에 두다 만 판이 있었다.
---
~ bridge_broken 3 0 1.14 -3 0 1.06
[대시 l, 체이스 r]
판은 끊긴 자리 위에 줄을 매어 건넸다. 말을 옮길 때마다 줄을 당겼다. 심판은 대시가 보았다. 세 수째부터 졸았다.

체이스: 저걸 기다려 줘야 돼?
에코: 급해?
체이스(down): …아니.

#if bridge=with
둘은 난간에 기대어 한 시간을 보았다. 체이스가 말했다. 그날 모의전을 했으면 자기가 이겼을 거라고. 리드는 그랬을 거라고 했다. 체이스는 그 말을 별로 좋아하지 않았다.
#elif race=chase
첫 상자는 체이스가 먼저 껐다. 체이스는 그 이야기를 네 번 했다. 다섯 번째에는 말을 하다가 말았다. "그날 네가 먼저 갔으면"까지 하고 물을 마셨다.
#else
첫 상자는 리드가 먼저 껐다. 체이스는 다리가 흔들려서 그랬다고 했다. 한참 뒤에 말했다. "그날도 네가 먼저 갔으면 좋았을걸." 무슨 뜻이냐고 묻자 모의전 이야기라고 했다.
#end
---
[휴고 l, 애벗 r]
판은 해 질 때 끝났다. 비겼다. 애벗은 포로가 되어 서쪽으로 갔고, 휴고는 명령을 어긴 죄로 같은 차에 탔다.

애벗: 볼트는 어떻게 할 건가.
휴고: 갖고 있지. 다시 끼워야 하니까.

[]
리드는 볼트를 하나 받았다. 손바닥보다 컸다. 머리에 숫자가 새겨져 있었다. 24번. 마지막에 끼운 볼트이고, 처음 뺀 볼트였다.`,
  battle: {
    look: 'dam', ground: 'g12', base: '.', music: 'harbor', item: 'bolt',
    map: [
      'tt.^^..WWWWWWWW..^^tt',
      't......WWWWWWWW.....t',
      '....R..WWWWWWWW..R...',
      '.......WWWWWWWW......',
      '.1.....WWWWWWWW......',
      '..1.1__========__....',
      '.1.1.__========__....',
      '..1....WWWWWWWW......',
      '.......WWWWWWWW......',
      '....R..WWWWWWWW..R...',
      't......WWWWWWWW.....t',
      'tt.^^..WWWWWWWW..^^tt'],
    party: f => f.bridge === 'first' ? { must: ['reed', 'echo', 'dash'], pick: ['grant', 'iris', 'basil', 'cash'], not: ['chase'], n: 5 } : { must: ['reed', 'echo', 'chase', 'dash'], pick: ['grant', 'iris', 'basil', 'cash'], n: 5 },
    foes: [['cutter', 'scout', [13, 5]], ['cutter', 'scout', [14, 6]], ['jackal', 'scout', [16, 4]], ['jackal', 'scout', [16, 8]], ['boar', 'gunner', [18, 6], { ai: 'hold' }]],
    hard: [['jackal', 'scout', [18, 3]]],
    props: [{ img: 'pier', x: 7, y: 7, w: 1, h: 2, flat: 1 }, { img: 'pier', x: 14, y: 7, w: 1, h: 2, flat: 1 }],
    setup(S, k) { S.flags.cap = S.save.flags.bridge === 'first' ? 2 : 3; const on = u => S.terr[u.y][u.x] === '='; S.sink = (u, x, y) => S.terr[y][x] === '=' && !on(u) && S.units.filter(v => Core.alive(v) && v !== u && on(v)).length >= S.flags.cap ? 99 : 0;
      if (S.save.flags.bridge === 'first') { const c = k.spawn(S, 'chaseN', 'chase', k.D.mechOf('chase', 12), 'n', 3, 7, {}); c.name = '체이스'; c.wpn0 = 1; } },
    rules: [
      { // 겨루기: 체이스는 가장 가까운 상자로 곧장 달린다. 막는 적은 베고 간다
        before: S => { const c = Kit.get(S, 'chaseN'); if (!c || !Core.alive(c)) return []; const t = S.hold.find(h => !h.done); if (!t) return []; const ev = Kit.walk(S, c, t); const e = Kit.foes(S).filter(v => Core.dist(v, c) <= 2).sort((a, b) => a.hp - b.hp)[0]; if (e) ev.push(...Kit.hurt(S, e, 0.55), ...(Kit.once(S, 'cz') ? Kit.talk('체이스: 비켜, 비켜! 경주 중이야!') : [])); if (c.x === t.x && c.y === t.y) { t.done = 1; S.flags.held.push('체이스'); if (Kit.once(S, 'race')) { S.flags.race = 'chase'; ev.push({ t: 'done', x: t.x, y: t.y }, ...Kit.talk('체이스(shout): 봤지? 내가 먼저야, 위트록!\n리드: 하나 남았어!')); } else ev.push({ t: 'done', x: t.x, y: t.y }, ...Kit.talk('체이스: 둘째도 내가. 안 그래?')); } return ev; },
        fought: (S, res) => { const c = Kit.get(S, 'chaseN'); return c && c.hp <= 0 && Kit.once(S, 'cd') ? Kit.talk('체이스(down): 괜찮아, 다리만 나갔어! 가, 네가 먼저 가!') : []; },
        hud: S => [{ k: '다리 위', v: `${S.units.filter(v => Core.alive(v) && S.terr[v.y][v.x] === '=').length}/${S.flags.cap}대` }] },
      Kit.R.hold([[16, 2, '윗상자'], [16, 9, '아랫상자']], { total: 2, k: '끈 상자', label: '도화선을 끊는다', ico: 'hatch', say: (S, h, u) => { if (u.id !== 'chaseN' && Kit.once(S, 'race')) S.flags.race = 'us'; return S.flags.held.length === 1 ? (S.save.flags.bridge === 'first' && S.flags.race === 'us' ? '리드(shout): 껐다! 우리가 먼저야!\n*체이스: 다리가 흔들렸어! 네가 흔들었잖아!' : `${u.name}: 하나 껐어.\n대시: 하나 남았습니다. 저는 여기서 응원하고 있습니다.`) : ''; } }),
      Kit.R.limit(9, '폭약이 터졌다', { k: '폭파까지' }),
    ],
    on: { 2: `대시: 다리가 우는 소리 나면 멈추세요. 저는 벌써 멈췄습니다.`, 4: `*에코: 저쪽도 무게를 재고 있어. 다리 위에 저쪽이 있으면 우리가 못 올라가.\n리드: 그럼 떨어뜨려야겠네. 다리 말고, 기체를.` },
    intro: S => S.save.flags.bridge === 'first' ? `
체이스: 상자는 두 개. 먼저 하나 끄는 쪽이 이긴 거야.
리드: 셋 세면 가는 거지?
체이스: 셋!
대시: 두 분, 다리는 한 번에 두 대입니다. 적까지 합쳐서요.` : `
대시: 셋까지 버팁니다. 적까지 합쳐서요. 걸음을 맞추세요. 왼발, 오른발.
체이스: 왼발이 네 쪽에서 왼쪽이지, 위트록?
리드: 왼발은 다 똑같이 왼쪽이야.
에코: …가자. 폭파까지 아홉 턴이야.`,
    goal: ['폭파 상자 두 개를 끈다', '다리 위에는 정해진 수만 올라갈 수 있다. 적도 무게에 들어간다'],
    result: S => ({ parts: S.turn <= 6 ? 4 : 0, flags: { race: S.flags.race || 'us' }, note: `폭파 ${Math.max(0, 9 - S.turn + 1)}턴을 남기고 껐다` }),
    outro: `에코: 둘 다 꺼졌어. 조용해.\n대시: 그럼 저는 이제 배가 안 아픕니다.\n에코: 잠깐. 하나 더 있어. 시계 소리가 나.\n리드(shout): 다리에서 내려와! 다들!`,
  },
});
