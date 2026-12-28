// 둑 44화 「마지막 점검표」: 새는 벽을 거인으로 받친다. 거인을 깨우려면 전선에서 심장을 빼 와야 하고, 뺀 자리마다 다른 것이 빈다
{
const CR = [['c3', '셋째 구간', 10, 1], ['c1', '첫째 구간', 2, 1], ['c5', '다섯째 구간', 17, 2], ['c2', '둘째 구간', 6, 4], ['c4', '넷째 구간', 14, 5]], ROW = 1;
const HE = [
  ['north', '북부 국경의 심장', '다음 턴에 온다. 허수아비가 멈춘 틈으로 케인의 폭파조가 넘어온다', 1],
  ['east', '점령지 철도의 심장', '다음 턴에 온다. 열차가 멈춘 틈으로 저항 세력이 넘어온다', 1],
  ['power', '캐피털 발전소의 심장', '다음 턴에 온다. 배수펌프가 서서 물이 더 빨리 샌다', 1],
  ['big', '빅타이드 포대의 심장', '멀어서 두 턴 걸린다. 체이스가 싫어한다', 2]];
const BIG = ['paige', 'lexi', 'lefty'], leak = S => ({ story: 0.1, normal: 0.115, hard: 0.14 }[S.diff]) * (S.pull.power ? 1.4 : 1);
const live = S => S.crack.filter(c => c.hp > 0), held = (S, c) => S.units.some(u => u.brace === c.id && u.hp > 0 && !u.gone), beside = (S, u) => live(S).filter(c => Core.dist(c, u) <= 1).sort((a, b) => a.hp - b.hp)[0];
const open = (S, k, q) => { const u = k.spawn(S, q[0], 'none', 'gate', 'n', q[2], ROW, { hpK: 1.9 }); u.name = q[1]; u.prop = 'scaffold'; u.wet = 0; S.crack.push(u); return u; };
Kit.add('d44', {
  title: '마지막 점검표', en: 'The Last Inspection', when: '조약 99년 2월', where: '그랜드 버라지', thumb: 'dam_crack',
  mood: { before: 'elegy', after: 'elegy', prep: 'tide' },
  before: `
= 조약 99년 2월 9일 : 그랜드 버라지, 이상 없음. // 여든일곱 해째 같은 문장. 올해는 점검관이 고쳐 왔음
~ hq_office 0 0 1.05 4 0 1.12
[페이지 l, 리드 r]
페이지는 점검표 스물한 장을 책상 위에 놓았다. 모서리를 맞추어 놓았다. 칸마다 "이상 없음"이 미리 인쇄되어 있었고, 그 위에 빨간 줄이 그어져 있었다.

페이지: 스물한 장을 고쳐 썼습니다. 고칠 데가 스물한 군데였습니다.
리드: 그때는 왜 적지 않았나.
페이지(down): "이상"이 무엇인지 규정에 없습니다. 저는 그 핑계를 스물한 해 썼습니다.

<<card 그랜드 버라지 점검표. 고쳐 쓴 것
78년 | ~~이상 없음~~ 물 한 양동이
88년 | ~~이상 없음~~ 금 열두 줄. 물 서른 양동이
94년 | ~~이상 없음~~ 틈 하나. 거스 브릭스가 막음
99년 | 금 이백열한 줄. 세는 동안 하나 늘었음
설계 수명 | **99년**
~ 올해임. 점검관 페이지 올던
>>
---
~ dam_crack 0 0 1.05 4 0 1.14
[스카이 l, 에코 r]
기술 소위 스카이가 벽에 컵을 대고 있었다. 할머니의 컵이었다.

스카이: 지난달에는 한 컵 차는 데 이 분이었어요.
에코: 지금은.
스카이: 지금 찼어요.

바닷물은 차고 맑았다. 스카이는 한 모금 맛을 보고 뱉었다. 바다를 처음 먹어 본 얼굴이었다.
---
~ silver_dock 0 0 1.05 5 0 1.14
[렉시 l, 레프티 r]
실버독의 봉인고에서 거인 네 대를 둑 밑으로 끌어왔다. 넷 다 가슴이 비어 있었다. 심장은 두 해 전부터 전선에 가 있었다.

렉시: 왼쪽을 보시면 잠든 거인이 있습니다! 여섯 해 동안 관람객은 네 분이었습니다. 두 분은 길을 잃은 분이었습니다.
레프티: 빈 가슴으로는 못 일어나. 심장부터 넣어. 귀는 내가 두드릴 테니까.
에코: 심장을 어디서 빼.

사령관은 지도를 폈다. 심장이 있는 곳마다 핀이 꽂혀 있었다. 하나를 뽑아 보았다. 구멍이 남았다.`,
  after: `
~ dam_dawn 0 0 1.05 4 0 1.12
^ d44a wide 50 50 1.03
[]
아침에 물이 빠졌다. 거인들은 벽에 등을 대고 서 있었다. 어깨로 물이 흘러내렸다. {pulline}
---
~ dam_crack 0 0 1.05 4 0 1.12
[스카이 l, 리드 r]
스카이가 종이 두 장을 놓았다. 밤새 계산한 것이었다. 두 장의 맨 윗줄은 같았다. 심장 열여섯.

스카이: 여기 다 쓰면 둑이 열두 해 더 버텨요. 고원에 다 쓰면 골짜기 열여섯에 물이 나와요.
에코(down): 둘 다는.
스카이: 영 퍼센트요.
리드: 둑 밑에 삼십만 명이 산다. 둑으로 한다.

스카이는 한 장을 접었다. 접은 것은 주머니에 넣었다.
---
[페이지 l, 리드 r]
페이지: 그러면 알려야 합니다. 열두 해가 남았다고 적어야 합니다. 삼십만 명이 이사할 시간은 됩니다. 규정 1쪽입니다. 위험은 먼저 알린다.
리드: 확인한 다음에 발표합시다.

방에는 물 떨어지는 소리가 났다. 양동이가 거의 차 있었다.

페이지(down): 저는 둑을 지키는 사람입니다.
리드(down): 안다.
페이지: 그건 둑을 지키는 게 아니라 인질로 잡는 겁니다.

^ d44b wide 50 50 1.03
페이지는 규정집을 책상에 내려놓았다. 책등을 책상 끝에 맞추었다. 열아홉 살부터 들고 다닌 책이었다. 손이 가벼워지자 어디에 두어야 할지 몰라 소매를 잡았다.
---
[스카이 l, 에코 r]
스카이는 계급장을 떼어 그 위에 놓았다.

스카이(down): 저도 갈게요. 고원에요. 심장 없이 할 수 있는 게 사 퍼센트쯤 있어요.
에코: 사 퍼센트.
스카이: 할머니는 영 퍼센트일 때 시작했어요.

둘이 계단을 올라가는 소리가 오래 들렸다. 둑 안의 계단은 이백 단이었다.
---
~ dam_wall_night 0 0 1.05 0 -4 1.12
[에코 l, 리드 r]
밤에 에코와 사령관은 둑 위를 걸었다. 에코가 먼저 섰다.

에코: 사령관님.

열두 해 동안 한 번도 그렇게 부른 적이 없었다. 사령관이 돌아보았다.

에코(down): 방금 누구 말투였는지 알아?

바람이 불었다. 대답은 없었다. 에코는 품에 규정집을 안고 있었다. 23쪽에 오리 깃털이 끼워져 있었다.`,
  battle: {
    look: 'dam', ground: 'gd44', base: ',', music: 'tide', item: 'trophy',
    map: [
      'kkkkkkkkkkkkkkkkkkkk',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,h,,,,,,,,,,h,,,,',
      ',,,,,,,1,1,1,,,,,,,,',
      '3,,,,,,1,1,1,,,,,,,2',
      '3,,,,,,,,,,,,,,,,,,2',
      'gggggggggggggggggggg',
      '3,,,,,,,,,,,,,,,,,,2',
      ',,,c,,,,,,,,,,,,c,,,'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'paige', 'lexi'], pick: ['colt', 'chase', 'newt', 'dash', 'joy', 'basil', 'ember', 'kit', 'sunny', 'sloane'], n: 6 },
    foes: [],
    props: [{ img: 'smallcrane', x: 1, y: 9, tall: 1 }, { img: 'crane', x: 18, y: 9, tall: 1 }, { img: 'barrel', x: 6, y: 9 }],
    setup(S, k) {
      const lv = k.D.expect('d44'); Object.assign(S, { crack: [], pull: {}, due: [], woke: 0 });
      for (const [p, m, x, y] of [['skye', 'plover', 8, 6], ['lefty', 'crucible', 11, 6]]) k.spawn(S, p, p, m, 'p', x, y, { lv }).guest = 1;
      S.sleep = [['g7', '일곱 번째 거인', 4, 8], ['g9', '아홉 번째 거인', 8, 8], ['g12', '열두 번째 거인', 12, 8], ['g15', '열다섯 번째 거인', 16, 8]].map(([id, n, x, y]) => { const u = k.spawn(S, id, 'robot', 'colossus', 'n', x, y, { lv }); u.name = n; u.calm = 1; u.tag = '심장 없음'; u.tagC = '#9AA0B4'; u.mv0 = 5; return u; });
      for (const q of CR) if (q[3] <= 1) open(S, k, q);
    },
    rules: [
      { uses: ['cutter', 'jackal', 'stray', 'badger'], turn: (S, k) => {
          const ev = [];
          for (const q of CR) if (q[3] === S.turn && S.turn > 1) { const u = open(S, k, q); ev.push({ t: 'sound', id: 'crack' }, { t: 'shake', ms: 500 }, { t: 'join', id: u.id, quiet: 1 }, { t: 'pop', id: u.id, text: '금이 터졌다', c: '#9FD0E8' }); }
          for (const h of S.due.filter(h => h.t === S.turn)) { const g = S.sleep.find(g => !g.heart); if (!g) continue; g.heart = 1; g.tag = '심장 있음'; g.tagC = '#F0BE3C'; ev.push({ t: 'sound', id: 'clank' }, { t: 'pop', id: g.id, text: '심장이 도착했다', c: '#F0BE3C' });
            if (h.id === 'north') { for (const f of [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['jackal', 'elder', '2', { name: '케인의 폭파조' }], ...(S.diff === 'hard' ? [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }]] : [])]) k.foe(S, f); ev.push(...Kit.talk('뉴트: 북쪽이요, 허수아비가 다 섰어요. 그 사이로 넘어왔어요!')); }
            if (h.id === 'east') { for (const f of [['stray', 'raider', '3', { name: '저항 세력' }], ['badger', 'elder', '3', { name: '저항 세력' }]]) k.foe(S, f); ev.push(...Kit.talk('*저항 세력: 열차가 섰다! 저기 거인이다! 우리 보리 싣고 간 거인!')); }
            if (h.id === 'power') ev.push(...Kit.talk('*캐피털: 여기 불 다 꺼졌습니다! 배수펌프도요!\n스카이: 물이 사십 퍼센트 빨라져요!'));
            if (h.id === 'big') ev.push(...Kit.talk('*체이스: 하나만이야. 나중에 돌려줘. 저 대포가 우리 지붕이야. 안 그래?\n리드: 확인했다.')); }
          return ev; },
        before: S => {
          const ev = [], cells = [];
          for (const g of S.sleep) if (g.up && !g.brace) { const c = live(S).filter(c => !held(S, c) && !S.sleep.some(o => o !== g && o.goal === c.id)).sort((a, b) => Core.dist(a, g) - Core.dist(b, g))[0]; if (!c) continue; g.goal = c.id; ev.push(...Kit.walk(S, g, c, 6)); if (Core.dist(g, c) <= 1) { g.brace = c.id; g.tag = '받치는 중'; ev.push({ t: 'sound', id: 'clank' }, { t: 'shake', ms: 300 }, { t: 'pop', id: g.id, text: '등을 댔다', c: '#CFE6D6' }); } }
          for (const c of live(S)) { if (held(S, c)) continue; ev.push(...Kit.hurt(S, c, leak(S)).slice(0, 1)); const y = ROW + 1 + c.wet++; for (const x of [c.x, c.x + (c.wet % 2 ? 1 : -1)]) if (Kit.inside(S, x, y) && y < 7 && S.terr[y][x] === ',') { S.terr[y][x] = 'w'; cells.push({ x, y }); } }
          if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); return ev; },
        menu: (S, u) => {
          const out = [], c = beside(S, u);
          if (u.brace) return [{ id: 'off', label: '몸을 뗀다', desc: '다시 움직일 수 있다. 벽은 다시 샌다', ico: 'line' }];
          if (c && BIG.includes(u.id) && !held(S, c)) out.push({ id: 'brace', label: '등으로 받친다', desc: `${c.name}이 새지 않는다. 떼기 전에는 움직일 수 없다`, ico: 'hatch' });
          if (c && c.hp < c.mhp) out.push({ id: 'plug', label: '금을 메운다', desc: `${c.name} +${u.id === 'skye' ? 25 : 14}%`, ico: 'mend' });
          if (['lexi', 'lefty'].includes(u.id)) { const g = S.sleep.find(g => g.heart && !g.up && Core.dist(g, u) <= 1); if (g) out.push({ id: 'wake', label: `${g.name}, 깨운다`, desc: '스스로 새는 구간으로 걸어가 등을 댄다', ico: 'flare' }); }
          if (u.id === 'reed') for (const h of HE) if (!S.pull[h[0]]) out.push({ id: 'pull:' + h[0], label: h[1] + '을 뺀다', desc: h[2], ico: 'line' });
          return out; },
        act: (S, u, id) => {
          if (id === 'off') { u.brace = null; u.mv = u.mv0; u.tag = null; return [{ t: 'pop', id: u.id, text: '몸을 뗐다', c: '#CFE3FF' }]; }
          if (id === 'brace') { const c = beside(S, u); u.brace = c.id; u.mv0 = u.mv; u.mv = 0; u.tag = '받치는 중'; u.tagC = '#F0BE3C'; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: '등을 댔다', c: '#CFE6D6' }, ...(Kit.once(S, 'br' + u.id) ? Kit.talk({ paige: '페이지: 게이트키퍼는 문입니다. 문은 서 있는 게 일입니다.', lexi: '렉시: 뒤를 보시면 바다입니다! 보지 마십시오!', lefty: '레프티: 등이 차네. 이놈 등은 늘 뜨거웠는데.' }[u.id]) : [])]; }
          if (id === 'plug') { const c = beside(S, u), n = Math.min(c.mhp - c.hp, Math.round(c.mhp * (u.id === 'skye' ? 0.25 : 0.14))); c.hp += n; return [{ t: 'sound', id: 'hammer' }, { t: 'pop', id: c.id, text: '+' + n, c: '#CFE6D6' }]; }
          if (id === 'wake') { const g = S.sleep.find(g => g.heart && !g.up && Core.dist(g, u) <= 1); g.up = 1; g.tag = '일어났다'; g.mv = 6; S.woke++; return [{ t: 'sound', id: 'bell' }, { t: 'shake', ms: 400 }, { t: 'pop', id: g.id, text: '일어났다', c: '#F0BE3C' }, ...Kit.talk({ g7: '레프티: 일어나, 이놈아. 네가 쌓은 벽이야.', g9: '렉시: 위를 보시면! 고개를 들고 계십니다! 해설문에는 없는 장면입니다!', g12: '레프티: 옳지. 무거운 건 등으로 드는 거야.', g15: '렉시: 마지막 분도 일어나셨습니다! 관람은 끝났습니다! 이제 일하십니다!' }[g.id])]; }
          if (id.startsWith('pull:')) { const h = HE.find(h => h[0] === id.slice(5)); S.pull[h[0]] = 1; S.due.push({ id: h[0], t: S.turn + h[3] }); return [{ t: 'sound', id: 'radio' }, { t: 'note', text: `${h[1]}을 뺐다. ${h[3] === 1 ? '다음 턴' : '두 턴 뒤'}에 온다` }, ...(Kit.once(S, 'pull1') ? Kit.talk('에코: 뺀 자리는 비어. 알지.\n리드: 확인했다.') : [])]; }
          return null; },
        fought: (S, res) => { const c = res.steps.find(s => s.kill && S.crack.some(c => c.id === s.d)); return c ? [{ t: 'sound', id: 'boom' }, { t: 'shake', ms: 900 }] : []; },
        hud: S => { const l = live(S).filter(c => !held(S, c)), m = live(S).slice().sort((a, b) => a.hp - b.hp)[0]; return [{ k: '새는 구간', v: l.length + '곳' }, ...(m ? [{ k: m.name, v: Math.round(m.hp / m.mhp * 100) + '%' }] : [])]; },
        marks: S => [...live(S).filter(c => !held(S, c)).map(c => ({ kind: 'spot', x: c.x, y: c.y, n: c.name, near: 1 })), ...S.sleep.filter(g => g.heart && !g.up).map(g => ({ kind: 'spot', x: g.x, y: g.y, n: '깨운다', near: 1, soft: 1 }))],
        check: S => { const b = S.crack.find(c => c.hp <= 0); return b ? { lose: `${b.name}이 터졌다` } : S.turn >= 7 && live(S).every(c => held(S, c)) && !Kit.foes(S).length ? { win: 1 } : null; } },
      Kit.R.survive(10, { k: '물이 빠질 때까지' }),
      Kit.R.waves({
        3: { foes: [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['cutter', 'raider', '3', { name: '케인의 폭파조', ai: 'raid' }]], say: '*케인의 폭파조: 우리가 안 해도 무너지겠는데.\n*폭파조: 그래도 하랬어. 오늘 밤에.' },
        6: { foes: [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['wolverine', 'elder', '3', { name: '케인의 폭파조' }]], hard: [['cutter', 'raider', '3', { name: '케인의 폭파조', ai: 'raid' }]] },
      }),
    ],
    intro: `
페이지: 지금은 두 군데가 샙니다. 밤사이 세 군데가 더 터집니다. 만조가 여섯 시입니다.
스카이: 거인 네 대가 받치면 버텨요. 심장만 있으면요.
리드: 심장은 사령부에서 뺀다. 순서는 내가 정한다.
레프티: 넣어만 줘. 깨우는 건 나하고 저 안내원이 하지.`,
    goal: ['물이 빠질 때까지 다섯 구간을 지킨다', '리드가 심장을 빼 오면 다음 턴에 거인의 가슴에 들어간다. 렉시나 레프티가 깨우면 새는 벽으로 걸어가 받친다. 게이트키퍼, 아이스브레이커, 크루서블도 직접 받칠 수 있다'],
    result: S => { const w = { north: '북부 국경에서', east: '점령지 철도에서', power: '캐피털 발전소에서', big: '빅타이드 포대에서' }, l = Object.keys(S.pull).map(k => w[k]); return { parts: S.woke === 4 ? 5 : 2, note: `깨운 거인 ${S.woke}대 · 빼 온 심장 ${l.length}개`, flags: { gunheart: S.pull.big ? 'yes' : 'no', pulline: l.length ? `심장은 ${l.join(' ').replace(/에서 (?=\S)/g, '에서, ')} 온 것이었다. 지도에는 구멍이 ${['', '하나', '둘', '셋', '넷'][l.length]} 남았다.` : '심장은 하나도 오지 않았다. 사람들이 등을 대고 밤을 넘겼다.' } }; },
    outro: `페이지: 이상… 있음. 다섯 군데 다 막았습니다.\n렉시: 오늘 관람 시간은 끝났습니다. 거인들은, 계속 근무하십니다.`,
  },
});
}
