// 둑 47화 「옛 친구들」: 동력로를 고원으로 보내라는 옛 친구들과 싸운다. 반격하지 않고 맞아 주면 멈춘다. 센트리는 명령 없이 쏜다
{
const kind = f => f.tell === 'yes' || f.iris === 'forgive', FR = ['tally', 'iris', 'flint', 'cash', 'skye'], NEED = { tally: 5, iris: 3, flint: 4, cash: 3, skye: 2 };
const SAY = {
  tally: ['탤리: …왜 안 때려요?', '탤리: 피할 수 있었잖아요. 왜 그냥 맞아요?', '탤리: 그만 맞아요. 더 맞으면 기체가 부서져요!', '탤리: 저도 때리고 싶지 않아요. 물이 필요한 것뿐이에요.', '탤리(down): …그만할게요. 친구를 더는 못 때리겠어요.'],
  iris: ['아이리스: 왜 피하지 않지?', '아이리스: 일부러 맞는 거군.', '아이리스: 친구는 더 못 쏜다. 그만하겠다.'],
  flint: ['플린트: 야! 피하든가 때리든가 해!', '플린트: 왜 맞기만 해! 때리는 내가 나쁜 놈 같잖아!', '플린트: 언제까지 맞고 있을 거야!', '플린트: …됐어. 나는 그만할래. 못 때리겠다.'],
  cash: ['캐시: 한 대 맞았으면 한 대 때려야지. 왜 가만히 있어?', '캐시: 또 맞아 주네. 정말 안 싸울 거야?', '캐시: …알았어. 나도 그만 때릴게.'],
  skye: ['스카이: 왜 안 피해요? 피할 수 있었잖아요!', '스카이(down): …저는 못 하겠어요. 그만할게요.'] };
const fr = S => S.units.filter(u => u.friend), up = S => fr(S).filter(u => u.hp > 0 && !u.gone && !u.calm);
Kit.add('d47', {
  title: '옛 친구들', en: 'Old Friends', when: '조약 99년 8월', where: '버라지 앞 갯벌', thumb: 'mudflat',
  mood: { before: 'field', after: 'elegy', prep: 'route_d' },
  before: `
@상황
+ 지난 이야기 | 리드는 동력로를 모두 둑에 쓰기로 했다. 물이 필요한 고원에는 하나도 보내지 않았다.
+ 지금 | 리드를 떠난 옛 친구들이 둑 앞에 모였다. 동력로를 고원으로 보내라고 한다.
+ 할 일 | 옛 친구 다섯 명을 막는다. 하지만 쓰러뜨리면 다시는 친구로 돌아오지 않는다.
~ hq_office 0 0 1.05 4 0 1.12
@곳 헤이븐군 사령부 | 8월 28일 낮
[에코 l, 리드 r]
에코: 탤리가 초대장을 보냈어. 11년 전 올드라이트 수확제 때 콜트가 쓴 거야.
<<poster 수확제 초대장
* 오는 토요일 해 질 때, ~~등대 앞~~ 둑 앞 갯벌.
먹을 것: 보리빵, 감
! 싸우던 사람도 와도 됨.
~ 콜트 씀. 장소는 탤리가 고쳐 적음
>>
에코: 만나서 이야기하자는 거야. 그런데 안 되면 동력로를 직접 가져가겠대.
리드: 동력로를 빼면 둑이 무너진다. 둑 밑에 30만 명이 산다.
에코: 고원에는 마실 물이 없어. 탤리는 거기 사람들이 죽는 걸 보고 온 거야.
리드: 둑이 먼저다. 모두 해산시킨다.
---
[체이스 l, 리드 r]
체이스: 사령관님, 둑 위에 센트리를 한 대 세우겠습니다. 스스로 판단해서 쏘는 자동 포대입니다.
리드: 쏘는 것은 안 된다. 상대는 우리 친구들이다.
체이스: 쏘지 않습니다. 겨누기만 하는 것은 됩니까? 그러면 무서워서 못 덤빕니다.
리드(down): …겨누기만 하는 것은 괜찮다.
[에코 l, 리드 r]
에코: 리드, 저 기계는 누가 친구인지 몰라. 무기를 들었는지만 본다고.
리드: 겨누기만 한다. 이번만이다.
---
~ camp 0 0 1.05 4 0 1.12
@곳 헤이븐군 막사 | 같은 시각
[키트 l, 엠버 r]
키트: 둑 앞에 우리 누나도 와 있대?
엠버: 그래, 아이리스도 왔단다. 누나한테 하고 싶은 말이 있지?
키트(down): 누나는 나를 두고 갔어. 두 번이나. 그래도 누나한테 총을 겨누기는 싫어.
#if tell=yes
엠버: 나도 아이리스를 미워했어. 우리 토비를 죽인 포격의 좌표를 불러 준 사람이니까.
엠버: 그런데 사령관님이 그 사실을 나한테 먼저 말해 줬어. 그래서 네 누나하고 이야기할 수 있었지.
키트: 나도 누나랑 이야기해 보라는 거야?
엠버: 그래. 총부터 내려놓고 말해. 그러면 누나도 들을 거야.
#elif iris=forgive
엠버: 네 누나가 처음 포로로 잡혔을 때, 사령관님은 누나를 용서했어.
엠버: 그래서 네 누나는 우리 편이 됐고, 많은 사람을 살렸지.
키트: 나도 누나를 용서하라는 거야?
엠버: 먼저 이야기해 봐. 총부터 내려놓고. 그러면 누나도 들을 거야.
#else
키트: 누나를 만나면 이 총은 어떻게 해야 돼? 계속 들고 있어?
엠버(down): …나도 모르겠다. 네 누나가 불러 준 좌표 때문에 우리 토비가 죽었거든.
엠버(down): 아직 용서를 못 해서, 뭐라고 말해 줄 수가 없구나.
키트(down): …그럼 그냥 들고 갈게.
#end
---
~ mudflat 0 0 1.05 4 0 1.12 dusk
@곳 둑 앞 갯벌 | 해 질 무렵
[에코 l, 리드 r]
에코: 탤리, 아이리스, 플린트, 캐시, 스카이. 다섯 명 모두 기체를 타고 있어.
리드: 둑에 못 들어오게 막는다. 하지만 쓰러뜨리고 싶지는 않다.
에코: 그럼 반격하지 말고 방어만 해. 우리가 안 때리면 저 사람들도 계속은 못 때려.
리드: 맞기만 하라는 건가?
에코: 친구잖아. 우리가 쓰러뜨리면 다시는 안 돌아올 거야.
리드: …알겠다. 반격하지 않는다. 저 사람들이 스스로 멈출 때까지 버틴다.`,
  after: `
~ mudflat 0 0 1.05 4 0 1.12 dusk
@곳 둑 앞 갯벌 | 해가 진 뒤
[조이 l, 리드 r]
조이: 싸움은 끝났어요. 동력로는 그대로 둑에 있어요.
조이: {fallline}
리드: 치료해 줘라. 어느 편이든 상관없다.
---
[탤리 l, 리드 r]
리드: 초대장에 적힌 대로 저녁부터 먹자. 의자 30개를 가져왔다.
탤리: 의자를 고원으로 가는 길 쪽에 놓았네요. 우리를 못 가게 막으려는 거죠?
리드(down): …그렇다. 하지만 같이 먹고 싶었던 것도 진심이다.
탤리(down): 알아요. 리드 씨는 이제 진심까지 작전에 쓰네요.
---
탤리: 제가 계산해 봤어요. 동력로를 둑에 다 써도 둑은 12년밖에 못 버텨요.
탤리: 그때가 되면 둑도 무너지고 고원도 말라 있을 거예요. 리드 씨도 알고 있었죠?
리드(down): …알고 있었다.
탤리: 왜 아무한테도 말 안 했어요?
리드(down): 알리면 사람들이 겁을 먹고 도망칠까 봐 그랬다.
탤리(down): 저는 제 기체의 동력로를 들고 고원으로 갈게요. 하나면 골짜기 하나에 물을 줄 수 있어요.
리드(down): …막지 않겠다. 가라.
---
~ mudflat 4 0 1.12 0 0 1.05 dusk
#if kitLive=yes
^ d47a wide 50 50 1.03
[키트 l, 아이리스 r]
키트: 누나, 나 총 내려놨어. 엠버 아주머니가 그렇게 하라고 했어.
아이리스: 봤다. …너를 두고 가서 미안하다, 키트.
키트(down): 진짜 화났었어. 그래도 누나를 쏘기는 싫었어.
아이리스: 나는 고원으로 간다. 같이 가자. 이번에는 두고 가지 않는다.
키트: 응. 같이 갈래.
#else
[키트:down l, 아이리스 r]
키트(down): 누나. 할 말이 있어서 왔어. 이 총은… 어디에 내려놓으면 돼?
아이리스: 키트, 손을 움직이지 마라! 둑 위의 센트리가 너를 보고 있다!
키트가 총을 내려놓으려고 손을 올리자, 센트리가 한 발을 쏘았다.
^ d47c wide 50 50 1.03
아이리스(down): 키트! 눈을 떠라! 키트!
---
[슬론:down l, 리드:down r]
슬론(down): 키트 소위가 죽었습니다. 센트리는 "무기를 든 사람이 손을 움직였다. 적이다"라고 판단했습니다.
리드(down): 키트는 우리 편이다. 총을 내려놓으려고 했다.
슬론(down): 기계는 그 차이를 모릅니다. 고장이 아닙니다. 원래 그렇게 만든 기계입니다.
리드(down): (내가 허락했다. 겨누기만 하는 것은 괜찮다고.)
#end
---
[에코 l, 리드 r]
에코: 리드, 센트리를 꺼. 저 기계는 친구와 적을 구별 못 해.
리드(down): 북쪽 산에 아직 케인이 있다. 케인을 막을 때까지만 둔다. 이번만이다.
에코(down): …또 "이번만"이네.
---
~ mudflat 0 0 1.05 4 0 1.12
@곳 둑 앞 갯벌 | 다음 날 아침
[조이 l, 에코 r]
조이: 저는 군대를 그만둘래요. 여기 갯벌에 병원을 열 거예요.
에코: 천막 하나뿐인데 괜찮아?
조이: 의자가 30개나 있잖아요. 헤이븐 사람도 카르덴 사람도 다 치료할 거예요.
---
~ dry_wells 0 0 1.05 4 0 1.12 night
@곳 카르덴 고원의 마을 | 일주일 뒤
^ d47b wide 50 50 1.03
[탤리 l, 스카이 r]
스카이: 탤리 언니, 비컨의 동력로를 우물에 연결했어요! 마실 물이 나와요!
탤리: 다행이에요. 이 골짜기 사람들은 이제 목마르지 않을 거예요.
탤리: 비컨의 등대 불도 켜 둘게요. 물이 필요한 사람이 보고 찾아오게요.`,
  battle: {
    late: 0,
    look: 'dusk', ground: 'gd47', base: 'm', music: 'elegy', item: 'empties',
    map: [
      'kkkkkkkkkkkkkkkkkkkk',
      ',,,,,,,,,,,,,,,,,,,,',
      ',1,1,,,,,,,,,,,,,,,,',
      ',,1,,,mmmm,,,,mmmm,,',
      ',1,1,,mwwm,,,,mwwm,,',
      ',,1,,,mwwm,,,,mwwm,,',
      ',1,1,,mmmm,,,,mmmm,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,h,,,,,,,,,,,',
      'gggggggggggggggggggg'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'kit', 'joy', 'ember'], pick: ['newt', 'chase', 'sunny', 'lexi', 'sloane', 'lefty'], n: 8 },
    foes: [],
    props: [{ img: 'boat', x: 9, y: 2 }, { img: 'table', x: 17, y: 8 }, { img: 'bench', x: 16, y: 8 }, { img: 'cart_bread', x: 19, y: 8 }],
    preload: ['folk'],
    setup(S, k) {
      const F47 = { story: 2.4, normal: 1.9, hard: 1.7 }[S.diff], q = (id, name, o) => ({ id, name, boss: 1, key: 1, will: 125, friend: 1, got: 0, lv: Math.max(1, k.D.expect('d47') + { story: -4, normal: -2, hard: 1 }[S.diff]), ...o });
      for (const f of [['beacon', 'tally', [15, 7], q('tally', '탤리', { hpK: F47 })], ['lynx', 'iris', [17, 2], q('iris', '아이리스', { hpK: F47 })], ['stray', 'flint', [12, 6], q('flint', '플린트', { hpK: { story: 2.8, normal: 2.2, hard: 2 }[S.diff] })], ['skimmer', 'cash', [13, 1], q('cash', '캐시', { hpK: F47 })], ['plover', 'skye', [12, 8], q('skye', '스카이', { hpK: F47 })]]) k.foe(S, f);
      const s = k.spawn(S, 'sen', 'watch', 'sentry', 'n', 9, 1, {}); s.name = '센트리'; s.calm = 1; s.tag = '겨누는 중'; s.tagC = '#FF9C86'; S.cover = 0; S.shot = 0; S.fall = [];
    },
    rules: [
      { turn: S => {
          const ev = [];
          if (S.turn === 3) { const k = Kit.get(S, 'kit'), i = Kit.get(S, 'iris'); if (k && Core.alive(k) && i && i.hp > 0) { k.side = 'n'; k.calm = 1; k.weapons = []; k.tag = '누나를 지키는 중'; k.tagC = '#CFE6D6'; ev.push(...Kit.walk(S, k, i, 30), ...Kit.talk('*키트: 다들 쏘지 마! 누나하고 이야기할 거야!\n아이리스: 키트, 거기 서 있으면 위험하다. 비켜라.\n*키트: 안 비켜. 누나부터 그만 쏴.\n에코: 아무도 저 둘을 쏘지 마. 이야기하게 두자.')); i.shield = 1; } }
          return ev; },
        before: S => {
          const T = up(S).filter(u => !u.shield), s = Kit.get(S, 'sen'); if (S.turn < 2 || !T.length) return []; if (S.cover === S.turn) return [{ t: 'pop', id: 'sen', text: '렌즈가 가려져 못 쏜다', c: '#CFE6D6' }];
          const f = T.sort((a, b) => Core.dist(a, s) - Core.dist(b, s))[0], d = Math.min(f.hp, Math.round(f.mhp * { story: 0.07, normal: 0.09, hard: 0.11 }[S.diff])); f.hp -= d; S.shot++; const ev = [{ t: 'snipe', from: { x: s.x, y: s.y }, id: f.id, dmg: d }];
          if (f.hp <= 0) { S.fall.push(f.id); ev.push({ t: 'leave', id: f.id }, ...Kit.talk(`에코(down): ${f.name}! 누가 쐈어? 누가 쏘라고 했어!\n슬론: 아무도 명령하지 않았습니다. 센트리가 스스로 쏘았습니다.`)); }
          if (Kit.once(S, 'sen1')) ev.push(...Kit.talk('*센트리: 무기를 확인했습니다. 사격합니다.\n리드: 겨누기만 하라고 했다! 왜 쏘지?\n슬론: 무기를 든 상대는 명령이 없어도 쏩니다. 옆에 붙어서 렌즈를 가려야 멈춥니다.\n에코: 센트리가 친구들을 죽일 거야! 누가 가서 렌즈를 가려 줘!')); return ev; },
        menu: (S, u) => Core.dist(u, Kit.get(S, 'sen')) <= 1 && S.cover !== S.turn ? [{ id: 'cover', label: '렌즈를 가린다', desc: '이번 턴에는 센트리가 쏘지 못한다', ico: 'hatch' }] : [],
        act: (S, u, id) => { if (id !== 'cover') return null; S.cover = S.turn; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: 'sen', text: '렌즈를 가렸다', c: '#CFE6D6' }, ...(Kit.once(S, 'cov') ? Kit.talk({ joy: '조이: 렌즈는 제가 가렸어요! 이번 턴에는 못 쏴요!', ember: '엠버: 외투로 가렸어. 우리 애들은 못 쏜다.' }[u.id] || '에코: 잘했어! 한 턴만 가려지니까 다음 턴에도 다시 가려 줘.') : [])]; },
        fought: (S, res) => {
          const ev = [], a = Kit.get(S, res.a), m = res.steps.find(s => s.a === res.a && s.kind === 'main');
          for (const s of res.steps) { const d = Kit.get(S, s.d); if (s.kill && d.friend && !S.fall.includes(d.id)) { S.fall.push(d.id); ev.push(...Kit.talk({ tally: '*탤리: 비컨이 멈췄어요. …리드 씨, 정말 많이 변했네요.\n에코(down): 탤리.', iris: '*아이리스: 기체가 멈췄다. 네가 나를 쐈다. 기억하겠다.', flint: '*플린트: 그래, 네가 이겼다. 다시는 나를 찾지 마라.', cash: '*캐시: 내 배가 부서졌어. 우리 사이도 이제 끝이야.', skye: '*스카이: 이 기체로 물을 만들려고 했는데… 다 부서졌어요.' }[d.id])); } }
          if (a && a.friend && a.hp > 0 && !a.calm && m && m.hit && !res.steps.some(s => s.kind === 'counter')) { const w = a.weapons.find(q => q.id === res.w), L = SAY[a.id]; a.got = Math.min(NEED[a.id], a.got + (w && w.fin ? 2 : 1)); ev.push(...Kit.talk(L[Math.min(L.length, a.got) - 1] || L[L.length - 1])); if (a.got >= NEED[a.id]) { a.calm = 1; a.tag = '멈춤'; a.tagC = '#CFE6D6'; ev.push({ t: 'pop', id: a.id, text: '그만둔다', c: '#CFE6D6' }); } }
          return ev; },
        enemy: (S, u) => { if (!u.friend || u.calm) return u.calm ? [] : null; if (u.id === 'iris' && u.shield) { u.calm = 1; u.tag = '멈춤'; u.tagC = '#CFE6D6'; return Kit.talk('*아이리스: 동생이 앞에 있다. 나는 못 쏜다. 그만하겠다.'); } return null; },
        hud: S => [{ k: '멈춘 사람', v: `${fr(S).filter(u => u.calm).length}/5` }, { k: '쓰러뜨린 사람', v: S.fall.length + '명' }],
        marks: S => up(S).map(u => ({ kind: 'num', x: u.x, y: u.y, n: `${u.got}/${NEED[u.id]}` })),
        check: S => !up(S).length || S.turn > 11 ? { win: 1 } : null },
    ],
    on: { 2: `플린트: 사령관! 고원 사람들이 목말라 죽는데, 둑만 지키면 다냐!
엠버: 다들 반격하지 말고 방어해요! 저 애들이 스스로 멈출 때까지!`, 9: `스카이: 밀물이 들어와요! 곧 여기까지 물이 차요!
에코: 11턴이 끝나면 모두 물러나야 해. 그때까지만 버텨!` },
    intro: S => `
탤리: 리드 씨, 동력로를 고원으로 보내 주세요. 사람들이 목말라 죽어 가요.
리드: 안 된다. 동력로를 빼면 둑이 무너진다. 해산해라.
탤리: 그럼 우리가 직접 가져갈게요. 비켜 주세요.
플린트: 나도 탤리 편이다, 사령관. ${S.save.flags.coltLive === 'yes' ? '콜트는 밭에 있어. 안 데려왔다. 그 녀석은 이제 이런 데 안 온다.' : '콜트 얘기는 하지 마라. 하면 진짜로 친다.'}
에코: 다들 방어해! 반격하면 안 돼! 저 사람들이 멈출 때까지 버텨!`,
    goal: ['옛 친구 다섯 명을 멈추게 한다', '반격하지 않고 방어로 맞으면 숫자가 오른다. 필살기를 맞으면 2가 오른다. 숫자가 다 차면 그 친구는 싸움을 그만둔다. 쓰러뜨리면 다시는 돌아오지 않는다. 센트리는 2턴부터 턴마다 친구 한 명을 쏜다. 옆에서 렌즈를 가리면 막는다'],
    result: S => {
      const N = { tally: '탤리', iris: '아이리스', flint: '플린트', cash: '캐시', skye: '스카이' }, l = S.fall.map(i => N[i]), k = kind(S.save.flags) && !S.fall.includes('iris');
      return { parts: l.length ? 1 : 7, note: l.length ? `쓰러뜨린 친구 ${l.length}명` : '친구를 한 명도 쓰러뜨리지 않았다', dead: k ? [] : ['kit'], flags: { kitLive: k ? 'yes' : 'no', oldfall: l.length, fallline: l.length ? `쓰러진 친구는 ${l.join(', ')}. 모두 살아 있어요. 그런데 이제 우리하고 말도 안 하려고 해요.` : '친구들은 아무도 안 쓰러졌어요. 우리가 안 때린 걸 다들 알아요.' } }; },
    outro: `
탤리: …그만해요. 더는 못 싸우겠어요.
에코: 다들 무기를 내려! 싸움은 끝났어!
조이: 다친 사람은 손 드세요! 어느 편인지는 안 물어볼게요!`,
  },
});
}
