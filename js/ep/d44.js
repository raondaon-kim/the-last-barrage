// 둑 44화 「마지막 점검표」: 새는 둑을 콜로서스로 받친다. 깨우려면 다른 곳에서 동력로를 빼 와야 하고, 뺀 곳마다 다른 문제가 생긴다
{
const CR = [['c3', '셋째 구간', 10, 1], ['c1', '첫째 구간', 2, 1], ['c5', '다섯째 구간', 17, 2], ['c2', '둘째 구간', 6, 4], ['c4', '넷째 구간', 14, 5]], ROW = 1;
const HE = [
  ['north', '북부 국경의 동력로', '다음 턴에 온다. 무인기가 멈춰서 케인의 폭파조가 넘어온다', 1],
  ['east', '점령지 철도의 동력로', '다음 턴에 온다. 열차가 멈춰서 저항 세력이 넘어온다', 1],
  ['power', '수도 발전소의 동력로', '다음 턴에 온다. 배수펌프가 멈춰서 물이 더 빨리 샌다', 1],
  ['big', '빅타이드 포대의 동력로', '멀어서 두 턴 걸린다. 적은 오지 않는다. 체이스가 반대한다', 2]];
const BIG = ['paige', 'lexi', 'lefty'], leak = S => ({ story: 0.1, normal: 0.115, hard: 0.14 }[S.diff]) * (S.pull.power ? 1.4 : 1);
const live = S => S.crack.filter(c => c.hp > 0), held = (S, c) => S.units.some(u => u.brace === c.id && u.hp > 0 && !u.gone), beside = (S, u) => live(S).filter(c => Core.dist(c, u) <= 1).sort((a, b) => a.hp - b.hp)[0];
const open = (S, k, q) => { const u = k.spawn(S, q[0], 'none', 'gate', 'n', q[2], ROW, { hpK: { story: 1.9, normal: 1.65, hard: 1.75 } }); u.name = q[1]; u.prop = 'scaffold'; u.wet = 0; S.crack.push(u); return u; };
Kit.add('d44', {
  title: '마지막 점검표', en: 'The Last Inspection', when: '조약 99년 2월', where: '그랜드 버라지', thumb: 'dam_crack',
  mood: { before: 'elegy', after: 'elegy', prep: 'tide' },
  before: `
@상황
+ 지난 이야기 | 리드가 사실을 숨기고 말리는 말을 듣지 않자, 플린트와 캐시가 떠났다.
+ 지금 | 바다를 막은 둑, 그랜드 버라지에 금이 가서 물이 샌다. 둑의 설계 수명 99년이 올해 끝난다.
+ 할 일 | 거대 로봇 콜로서스 4대를 깨워 둑을 받치고, 물이 빠질 때까지 버틴다.
~ hq_office 0 0 1.05 4 0 1.12
@곳 총사령관실 | 조약 99년 2월, 아침
[페이지 l, 리드 r]
페이지: 사령관님, 제가 21년 동안 쓴 둑 점검표를 사실대로 고쳐 왔습니다.
<<card 그랜드 버라지 점검표. 고쳐 쓴 것
78년 | ~~이상 없음~~ 물이 새기 시작함
88년 | ~~이상 없음~~ 금 12줄
94년 | ~~이상 없음~~ 큰 틈. 거스가 막다가 죽음
99년 | **금 211줄. 설계 수명 99년이 올해 끝남**
~ 점검관 페이지 올던
>>
페이지(down): 해마다 이상이 있었는데 저는 "이상 없음"이라고 적었습니다. 제 잘못입니다.
리드: 왜 거짓으로 적었나?
페이지(down): 사실대로 쓰면 기밀이라며 되돌려 보냈습니다. 나중에는 저도 포기했습니다.
리드: 지금 둑은 얼마나 위험한가?
페이지: 오늘 밤 바닷물이 가장 높이 올라옵니다. 그때 무너질 수 있습니다.
리드: 둑 아래에 몇 명이 사나?
페이지: 30만 명입니다.
---
~ dam_crack 0 0 1.05 4 0 1.14
@곳 그랜드 버라지 안쪽 | 낮
[스카이 l, 에코 r]
스카이: 새는 물을 컵으로 재 봤어요. 지난달에는 2분 걸려 찼는데, 지금은 바로 차요!
에코: 막을 방법이 있어?
스카이: 둑을 쌓았던 거대 로봇, 콜로서스가 안에서 등으로 받치면 버틸 수 있어요.
---
~ silver_dock 0 0 1.05 5 0 1.14
@곳 둑 아래 작업장 | 저녁
[렉시 l, 레프티 r]
렉시: 콜로서스 4대를 끌고 왔습니다! 옛날에 바로 이 둑을 쌓은 로봇들입니다!
레프티: 그런데 4대 모두 움직이지 않소. 동력로를 빼서 전선에 보냈기 때문이오.
[리드 l, 에코 r]
에코: 동력로를 다시 넣어야 하는구나. 지금 어디에 있어?
리드: 북부 국경, 점령지 철도, 수도의 발전소, 대포 빅타이드의 포대. 네 곳에서 쓰고 있다.
에코: 빼면 그곳이 멈춰. 국경의 무인기도, 발전소의 전기도.
리드: 둑이 무너지면 30만 명이 죽는다. 어디서 뺄지는 내가 정한다.
[체이스 l, 리드 r]
체이스: 사령관님, 빅타이드에서는 빼지 마십시오. 그 대포가 있어야 케인이 못 쳐들어옵니다.
리드: 필요하면 거기서도 뺀다. 둑이 먼저다.
---
[렉시 l, 레프티 r]
레프티: 동력로만 넣어 주시오. 깨우는 법은 나와 이 안내원이 아오.
렉시: 맡겨 주십시오! 콜로서스가 일어나는 모습을 꼭 보고 싶었습니다!
---
[페이지 l, 리드 r]
페이지: 둑은 다섯 구간으로 나뉩니다. 한 구간이라도 무너지면 전부 무너집니다.
리드: 케인의 부대도 둑을 노리고 있다. 새는 곳을 막으면서 적도 막는다. 전원 출격한다.`,
  after: `
~ dam_dawn 0 0 1.05 4 0 1.12
@곳 그랜드 버라지 | 다음 날 아침
^ d44a wide 50 50 1.03
렉시: 바닷물이 빠졌습니다! 둑은 무너지지 않았습니다! 30만 명이 모두 무사합니다!
에코: {pulline}
---
~ dam_crack 0 0 1.05 4 0 1.12
@곳 그랜드 버라지 안쪽 | 같은 날 아침
[스카이 l, 리드 r]
스카이: 밤새 계산했어요. 동력로는 모두 16개예요. 둑에 다 쓰면 12년을 더 버텨요.
스카이: 고원에 다 쓰면 카르덴의 골짜기 16곳에 마실 물이 나와요.
[에코 l, 스카이 r]
에코: 둘 다 할 수는 없어?
스카이(down): 네. 하나만 골라야 해요.
[스카이 l, 리드 r]
리드: 둑 아래에 30만 명이 산다. 동력로는 모두 둑에 쓴다.
스카이(down): …그럼 고원 사람들은 계속 목이 마르겠네요.
---
[페이지 l, 리드 r]
페이지: 둑을 고르신 것은 이해합니다. 그럼 둑이 12년 남았다고 시민에게 알리겠습니다.
리드: 알리지 마라.
페이지: 12년이면 30만 명이 안전한 곳으로 이사할 수 있습니다. 지금 알려야 합니다.
리드: 지금 알리면 30만 명이 한꺼번에 달아나다가 다친다. 케인도 둑을 더 노릴 거다.
리드: 확인 중이니 기다려라. 아무에게도 말하지 마라.
---
[페이지:down l, 리드 r]
페이지(down): 저는 21년 동안 거짓 점검표를 썼습니다. 다시는 그러지 않겠다고 결심했습니다.
페이지: 이것은 30만 명을 속이는 일입니다. 저는 그런 사령관님 밑에서 일할 수 없습니다.
^ d44b wide 50 50 1.03
페이지(down): 규정집과 점검관 배지를 두고 가겠습니다. 19살부터 해 온 일을 그만둡니다.
---
[스카이 l, 에코 r]
스카이(down): 저도 갈게요. 고원에 가서 물 만드는 기계를 만들 거예요.
에코: 동력로도 없이 어떻게 만들어?
스카이: 작은 전지로 조금씩이라도 할래요. 사령관님은 이 방법도 기밀로 숨겼잖아요.
스카이: 저는 숨기지 않고 모두에게 가르쳐 줄 거예요. 할머니도 그러길 바라실 거예요.
---
~ dam_wall_night 0 0 1.05 0 -4 1.12
@곳 그랜드 버라지 위 | 그날 밤
[에코 l, 리드 r]
에코: 사령관님.
리드: …왜 그렇게 부르나? 12년 동안 이름으로 불렀잖아.
에코: 네가 변했으니까. 아침에 페이지한테 한 말, 전에 누가 한 말인지 알아?
에코: "확인 중이니 기다려라. 아무에게도 말하지 마라." 녹음에서 웨이트가 레인한테 한 말이야.
리드(down): …나는 30만 명을 살리려고 그런 거다.
에코: 웨이트도 나라를 살리려고 그랬다고 했어. 그래서 우리 친구 44명이 죽었어.
에코(down): 아이리스, 탤리, 플린트, 캐시, 페이지, 스카이. 다 네가 사실을 숨기고 말을 안 들어서 떠난 거야.
리드: (내가 웨이트와 똑같다고? …아니라고 말할 수가 없다.)
에코: 나는 안 떠나. 대신 네가 들을 때까지 계속 말할 거야.
---
[에코 l, 리드 r]
리드: …돌아간다. 의회에서 군대를 해산하자는 말이 나오고 있다. 막아야 한다.
에코(down): (또 대답을 안 하는구나.)`,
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
      S.sleep = [['g7', '콜로서스 7호', 4, 8], ['g9', '콜로서스 9호', 8, 8], ['g12', '콜로서스 12호', 12, 8], ['g15', '콜로서스 15호', 16, 8]].map(([id, n, x, y]) => { const u = k.spawn(S, id, 'robot', 'colossus', 'n', x, y, { lv }); u.name = n; u.calm = 1; u.tag = '동력로 없음'; u.tagC = '#9AA0B4'; u.mv0 = 5; return u; });
      for (const q of CR) if (q[3] <= 1) open(S, k, q);
    },
    rules: [
      { uses: ['cutter', 'jackal', 'stray', 'badger'], turn: (S, k) => {
          const ev = [];
          for (const q of CR) if (q[3] === S.turn && S.turn > 1) { const u = open(S, k, q); ev.push({ t: 'sound', id: 'crack' }, { t: 'shake', ms: 500 }, { t: 'join', id: u.id, quiet: 1 }, { t: 'pop', id: u.id, text: '물이 샌다!', c: '#9FD0E8' }); }
          for (const h of S.due.filter(h => h.t === S.turn)) { const g = S.sleep.find(g => !g.heart); if (!g) continue; g.heart = 1; g.tag = '동력로 있음'; g.tagC = '#F0BE3C'; ev.push({ t: 'sound', id: 'clank' }, { t: 'pop', id: g.id, text: '동력로가 도착했다', c: '#F0BE3C' });
            if (h.id === 'north') { for (const f of [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['jackal', 'elder', '2', { name: '케인의 폭파조' }], ...(S.diff === 'hard' ? [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }]] : [])]) k.foe(S, f); ev.push(...Kit.talk('*뉴트: 북부 국경의 무인기가 다 멈췄어요! 케인의 폭파조가 그쪽으로 넘어갔어요!')); }
            if (h.id === 'east') { for (const f of [['stray', 'raider', '3', { name: '저항 세력' }], ['badger', 'elder', '3', { name: '저항 세력' }]]) k.foe(S, f); ev.push(...Kit.talk('*저항 세력: 철도가 멈췄다! 우리 보리를 빼앗은 헤이븐군이 둑에 있다! 공격해!')); }
            if (h.id === 'power') ev.push(...Kit.talk('*발전소: 전기가 끊겼습니다! 배수펌프도 멈췄습니다!\n스카이: 물이 40% 더 빨리 새요! 서둘러 막아 주세요!'));
            if (h.id === 'big') ev.push(...Kit.talk('*체이스: 빅타이드의 동력로를 보냈습니다. 꼭 돌려주십시오. 그 대포가 있어야 적이 못 쳐들어옵니다.\n리드: 확인했다.')); }
          return ev; },
        before: S => {
          const ev = [], cells = [];
          for (const g of S.sleep) if (g.up && !g.brace) { const c = live(S).filter(c => !held(S, c) && !S.sleep.some(o => o !== g && o.goal === c.id)).sort((a, b) => Core.dist(a, g) - Core.dist(b, g))[0]; if (!c) continue; g.goal = c.id; ev.push(...Kit.walk(S, g, c, 6)); if (Core.dist(g, c) <= 1) { g.brace = c.id; g.tag = '받치는 중'; ev.push({ t: 'sound', id: 'clank' }, { t: 'shake', ms: 300 }, { t: 'pop', id: g.id, text: '받쳤다!', c: '#CFE6D6' }); } }
          for (const c of live(S)) { if (held(S, c)) continue; ev.push(...Kit.hurt(S, c, leak(S)).slice(0, 1)); const y = ROW + 1 + c.wet++; for (const x of [c.x, c.x + (c.wet % 2 ? 1 : -1)]) if (Kit.inside(S, x, y) && y < 7 && S.terr[y][x] === ',') { S.terr[y][x] = 'w'; cells.push({ x, y }); } }
          if (cells.length) ev.push({ t: 'terr', cells, sound: 'water' }); return ev; },
        menu: (S, u) => {
          const out = [], c = beside(S, u);
          if (u.brace) return [{ id: 'off', label: '몸을 뗀다', desc: '다시 움직일 수 있다. 대신 이 구간에서 다시 물이 샌다', ico: 'line' }];
          if (c && BIG.includes(u.id) && !held(S, c)) out.push({ id: 'brace', label: '등으로 받친다', desc: `${c.name}에서 물이 새지 않는다. 몸을 떼기 전에는 움직일 수 없다`, ico: 'hatch' });
          if (c && c.hp < c.mhp) out.push({ id: 'plug', label: '금을 메운다', desc: `${c.name} +${u.id === 'skye' ? 25 : 14}%`, ico: 'mend' });
          if (['lexi', 'lefty'].includes(u.id)) { const g = S.sleep.find(g => g.heart && !g.up && Core.dist(g, u) <= 1); if (g) out.push({ id: 'wake', label: `${g.name}를 깨운다`, desc: '스스로 걸어가서 새는 구간을 등으로 받친다', ico: 'flare' }); }
          if (u.id === 'reed') for (const h of HE) if (!S.pull[h[0]]) out.push({ id: 'pull:' + h[0], label: h[1] + '를 뺀다', desc: h[2], ico: 'line' });
          return out; },
        act: (S, u, id) => {
          if (id === 'off') { u.brace = null; u.mv = u.mv0; u.tag = null; return [{ t: 'pop', id: u.id, text: '몸을 뗐다', c: '#CFE3FF' }]; }
          if (id === 'brace') { const c = beside(S, u); u.brace = c.id; u.mv0 = u.mv; u.mv = 0; u.tag = '받치는 중'; u.tagC = '#F0BE3C'; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: '받쳤다!', c: '#CFE6D6' }, ...(Kit.once(S, 'br' + u.id) ? Kit.talk({ paige: '페이지: 게이트키퍼가 받치고 있습니다! 여기는 이제 안 샙니다!', lexi: '렉시: 아이스브레이커가 등으로 받칩니다! 물이 멈췄습니다!', lefty: '레프티: 여기는 내가 받치겠소! 다른 구간으로 가시오!' }[u.id]) : [])]; }
          if (id === 'plug') { const c = beside(S, u), n = Math.min(c.mhp - c.hp, Math.round(c.mhp * (u.id === 'skye' ? 0.25 : 0.14))); c.hp += n; return [{ t: 'sound', id: 'hammer' }, { t: 'pop', id: c.id, text: '+' + n, c: '#CFE6D6' }]; }
          if (id === 'wake') { const g = S.sleep.find(g => g.heart && !g.up && Core.dist(g, u) <= 1); g.up = 1; g.tag = '일어났다'; g.mv = 6; S.woke++; return [{ t: 'sound', id: 'bell' }, { t: 'shake', ms: 400 }, { t: 'pop', id: g.id, text: '일어났다', c: '#F0BE3C' }, ...Kit.talk({ g7: '레프티: 일어나라! 네가 쌓은 둑이 무너지려고 한다!', g9: '렉시: 콜로서스 9호가 일어났습니다! 정말로 걷고 있습니다!', g12: '레프티: 12호도 일어났소! 등으로 벽을 받쳐라!', g15: '렉시: 콜로서스 15호가 일어났습니다! 새는 구간으로 갑니다!' }[g.id])]; }
          if (id.startsWith('pull:')) { const h = HE.find(h => h[0] === id.slice(5)); S.pull[h[0]] = 1; S.due.push({ id: h[0], t: S.turn + h[3] }); return [{ t: 'sound', id: 'radio' }, { t: 'note', text: `${h[1]}를 뺐다. ${h[3] === 1 ? '다음 턴' : '두 턴 뒤'}에 온다` }, ...(Kit.once(S, 'pull1') ? Kit.talk('에코: 동력로를 빼면 그곳이 위험해져. 알고 있지?\n리드: 안다. 지금은 둑이 먼저다.') : [])]; }
          return null; },
        fought: (S, res) => { const c = res.steps.find(s => s.kill && S.crack.some(c => c.id === s.d)); return c ? [{ t: 'sound', id: 'boom' }, { t: 'shake', ms: 900 }] : []; },
        hud: S => { const l = live(S).filter(c => !held(S, c)), m = live(S).slice().sort((a, b) => a.hp - b.hp)[0]; return [{ k: '새는 구간', v: l.length + '곳' }, ...(m ? [{ k: m.name, v: Math.round(m.hp / m.mhp * 100) + '%' }] : [])]; },
        marks: S => [...live(S).filter(c => !held(S, c)).map(c => ({ kind: 'spot', x: c.x, y: c.y, n: c.name, near: 1 })), ...S.sleep.filter(g => g.heart && !g.up).map(g => ({ kind: 'spot', x: g.x, y: g.y, n: '깨운다', near: 1, soft: 1 }))],
        check: S => { const b = S.crack.find(c => c.hp <= 0); return b ? { lose: `${b.name}이 무너져서 바닷물이 쏟아졌다` } : S.turn >= 7 && live(S).every(c => held(S, c)) && !Kit.foes(S).length ? { win: 1 } : null; } },
      Kit.R.survive(10, { k: '물이 빠질 때까지' }),
      Kit.R.waves({
        3: { foes: [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['cutter', 'raider', '3', { name: '케인의 폭파조', ai: 'raid' }]], say: '*케인의 폭파조: 둑에 금이 갔다! 조금만 더 부수면 무너진다!\n에코: 케인의 폭파조야! 금이 간 구간에 못 가게 막아!' },
        6: { foes: [['cutter', 'raider', '2', { name: '케인의 폭파조', ai: 'raid' }], ['wolverine', 'elder', '3', { name: '케인의 폭파조' }]], hard: [['cutter', 'raider', '3', { name: '케인의 폭파조', ai: 'raid' }]] },
      }),
    ],
    intro: `
페이지: 지금 두 구간에서 물이 샙니다. 밤사이에 세 구간이 더 샐 겁니다!
리드: 내가 다른 곳의 동력로를 빼 온다. 콜로서스에 넣으면 깨울 수 있다.
레프티: 동력로가 들어가면 나와 렉시가 깨우겠소. 그러면 알아서 벽을 받칠 거요.
페이지: 그때까지는 우리가 막아야 합니다. 등으로 받치거나 금을 메워 주십시오!
에코: 한 구간이라도 무너지면 30만 명이 물에 잠겨!
리드: 물이 빠질 때까지 버틴다. 시작한다!`,
    goal: ['물이 빠질 때까지 둑의 다섯 구간을 지킨다. 한 구간이라도 무너지면 진다', '리드가 다른 곳의 동력로를 빼 오면 콜로서스에 들어간다. 렉시나 레프티가 옆에 가서 깨우면 스스로 새는 구간을 받친다. 페이지, 렉시, 레프티의 기체는 직접 받칠 수 있다. 누구나 옆에서 금을 메울 수 있다'],
    result: S => { const w = { north: '북부 국경에서', east: '점령지 철도에서', power: '수도 발전소에서', big: '빅타이드 포대에서' }, l = Object.keys(S.pull).map(k => w[k]); return { parts: S.woke === 4 ? 5 : 2, note: `깨운 콜로서스 ${S.woke}대 · 빼 온 동력로 ${l.length}개`, flags: { gunheart: S.pull.big ? 'yes' : 'no', pulline: l.length ? `동력로는 ${l.join(' ').replace(/에서 (?=\S)/g, '에서, ')} 빼 왔어. 그래서 지금 멈춘 곳이 ${['', '하나', '둘', '셋', '넷'][l.length]} 있어.` : '동력로는 하나도 안 빼 왔어. 우리 기체로 밤새 막아 냈어.' } }; },
    outro: `
페이지: 물이 빠지고 있습니다! 다섯 구간 모두 무사합니다!
스카이: 버텼어요! 둑이 안 무너졌어요!
렉시: 콜로서스가 만든 둑을 우리가 지켰습니다!
리드: 피해를 보고해라. 그리고 둑이 얼마나 더 버틸지 계산해라.`,
  },
});
}
