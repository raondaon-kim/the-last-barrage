// 둑 47화 「옛 친구들」: 우리 편이던 사람들의 필살기를 받는다. 반격하지 않고 맞아 주면 멈춘다. 쓰러뜨리면 돌아오지 않는다
{
const kind = f => f.tell === 'yes' || f.iris === 'forgive', FR = ['tally', 'iris', 'flint', 'cash', 'skye'], NEED = { tally: 5, iris: 3, flint: 4, cash: 3, skye: 2 };
const SAY = {
  tally: ['탤리: …왜 안 때려요?', '탤리: 계산이 안 맞잖아요. 이쪽이 손해라고요.', '탤리: 두 대면 어깨가 나가요. 알면서 왜 서 있어요.', '탤리: 하지 마세요. 맞고만 있는 거요. 그거 하지 마세요.', '탤리(down): …끌게요. 불. 눈부시죠.'],
  iris: ['아이리스: 맞을 자리에 서 있군.', '아이리스: 일부러다. 보였다.', '아이리스: 누군지 다 보인다. 그만 쏜다.'],
  flint: ['플린트: 야! 피하든가 치든가 해!', '플린트: 치라니까! 사람 이상하게 만들지 말고!', '플린트: …너 이거 언제까지 할 거야.', '플린트: …됐어. 주먹 아프다. 밥은 먹었냐.'],
  cash: ['캐시: 셈이 안 맞아. 한 대 받았으면 한 대 줘야지.', '캐시: 두 대째야. 장부에 달고 있어.', '캐시: …외상으로 해 둘게. 다 갚지 마.'],
  skye: ['스카이: 맞을 확률이 육십이었는데요. 왜 안 움직여요.', '스카이(down): …저 못 하겠어요.'] };
const fr = S => S.units.filter(u => u.friend), up = S => fr(S).filter(u => u.hp > 0 && !u.gone && !u.calm);
Kit.add('d47', {
  title: '옛 친구들', en: 'Old Friends', when: '조약 99년 8월', where: '버라지 앞 갯벌', thumb: 'mudflat',
  mood: { before: 'field', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 99년 8월 28일 : 버라지 앞, 불법 집회. 해산 예정. // 초대장을 받은 집회임
~ hq_office 0 0 1.05 4 0 1.12
<<poster 수확제 초대장
* 오는 토요일 해 질 때. ~~등대 앞.~~ 버라지 앞 갯벌.
먹을 것: 보리빵, 감, 오리는 아님
할 것: 줄다리기, 노래
! 싸우던 사람도 됨.
~ 콜트 필즈 씀. 글씨는 연습 중. 장소와 날짜는 탤리가 고침
>>

[에코 l, 리드 r]
열한 해 묵은 종이였다. 감 얼룩이 그대로 있었다. 갯벌에 사람들이 모여 있었다. 심장을 고원으로 보내라고 했다. 맨 앞에 등대가 앉아 있었다.

리드: 만나자는 뜻이다.
에코(down): 마지막이라는 뜻이기도 해.
---
~ hq_office 4 0 1.12 0 0 1.05
[체이스 l, 리드 r]
체이스가 도면을 폈다. 둑 위에 센트리를 한 대 세운 도면이었다.

체이스: 쏘는 거 아니야. 겨누기만 해. 저쪽이 총을 안 들면 아무 일도 없어. 안 그래?

사령관은 도면을 오래 보았다. 서기가 받아 적고 있었다.

리드: 쏘는 것은 안 된다.
체이스: 겨누는 건.
리드(down): …겨누기만 하는 것은 몰라도.
---
~ camp 0 0 1.05 4 0 1.12
[키트 l, 엠버 r]
키트 소위는 침대에서 총을 닦고 있었다. 사탕 봉투가 베개 옆에 있었다. 세 해 동안 한 개도 안 먹은 것이었다.

키트: 누나도 온대?
엠버: 온대. 초대장에 너도 되잖아. 싸우던 사람.
키트(down): 나는 안 싸웠어. 누나가 갔지.

엠버는 바늘에 실을 꿰었다. 한 번에 들어가지 않았다.

#if tell=yes
엠버: 나한테 말해 준 사람이 있었어. 다섯 해를 숨기다가 말하더라. 나는 그날 문을 걸어 잠갔고.
키트: 그래서?
엠버(down): 말 안 해 줬으면 지금도 잠그고 있겠지.
#elif iris=forgive
엠버: 너희 대장이 네 누나한테 용서한다고 했대. 열두 해 전에. 재판도 하기 전에.
키트: …그래서 뭐가 됐는데.
엠버(down): 그 뒤로 네 누나는 보이는 것만 쐈어.
#else
키트: 그 총 어디다 내려놔야 되는데. 만나면.
엠버(down): 그건 나도 모르겠다. 아무도 나한테 말 안 해 줬거든.
#end`,
  after: `
~ mudflat 0 0 1.05 4 0 1.12 dusk
{fallline}

[탤리 l, 리드 r]
리드(down): 의자를 가져왔어. 그때 모자랐잖아. 그랜트 원사가 서서 먹었고.
탤리: …몇 개요?
리드: 서른 개.

탤리는 의자를 세었다. 둥글게 놓인 자리를 한 바퀴 보았다. 연필을 귀에서 뽑지도 않았다.

탤리: 다 같이 둘러앉으면 고원 쪽 길이 막히네요. 서른 개면 딱 그만큼이에요.
리드(down): 같이 먹고 싶었던 건 진짜야.
탤리(down): 알아요. 진심인데 작전이기도 하잖아요.
---
[탤리 l]
탤리(down): 계산은 벌써 끝났어요. 둑에 심장을 다 넣어도 열두 해고, 그 뒤에는 똑같아요. 하기 싫어서 말 안 한 거예요. 말하면 우리가 갈라설 거니까요.
탤리(down): 비컨 심장은 제 거예요. 그거 하나로 골짜기 하나는 돼요.

탤리는 웃지 않았다. 서른 개 가운데 하나에 앉았다가, 일어나서 의자를 제자리에 밀어 넣었다.
---
~ mudflat 4 0 1.12 0 0 1.05 dusk
#if kitLive=yes
^ d47a wide 50 50 1.03
[키트 l, 아이리스 r]
아이리스가 걸어왔다. 빈손이었다. 키트도 총을 어깨에서 내렸다. 갯벌에 눕혀 놓고, 진흙이 묻는 것을 보고도 그냥 두었다.

키트: 나 잘 쏴. 누나보다.
아이리스: 봤다. 사실이다.
키트(down): …그런데 안 쐈어. 그것도 봤어?

아이리스는 대답 대신 옷깃을 펴 주었다. 키트의 옷깃은 늘 왼쪽이 접혀 있었다. 둘은 그날 밤에 산을 넘었다. 단것 봉투는 비어 있었다. 스물세 개를 걸으면서 나누어 먹었다고 한다.
#else
^ d47c wide 50 50 1.03
[아이리스 l]
아이리스가 걸어왔다. 빈손이었다. 키트도 걸어갔다. 총을 어깨에 멘 채였다. 어디에 내려놓아야 하는지 아무도 말해 준 적이 없었다. 누나 앞에 서서 멜빵을 풀려고 손을 올렸다.

둑 위에서 한 발이 났다.

<<verdict 센트리. 판단 기록 제88호
대상 | 무장 1. 손을 움직임
판단 | **적**
걸린 시간 | 0.2초
~ 판단에 이상 없음
>>

키트 베일 소위였다. 우리 편이었다. 아이리스가 받아 안았다. 옷깃의 왼쪽이 접혀 있었다. 아이리스는 그것부터 펴 주었다. 봉투에는 사탕이 스물세 개 그대로 들어 있었다.
#end
---
^ d47b wide 50 50 1.03
[]
비컨은 이레를 걸었다. 고원의 마른 언덕에 앉아 심장을 꺼내 우물에 물렸다. 남은 전지로 등을 켰다. 지나갈 배는 없었다. 바다까지 사흘 거리였다. 탤리는 새 일지를 펴고 첫 줄을 적었다. 지나간 배 없음.
---
~ mudflat 0 0 1.05 4 0 1.12
[조이 l, 에코 r]
갯벌에는 의자 서른 개가 남았다. 조이가 거기 있었다. 가운을 벗고 양쪽 사람의 팔을 번갈아 감고 있었다.

조이: 나 안 가. 여기 병원 할 거야. 간판은 없어. 그냥 가운데야.
에코: 지붕도 없잖아.
조이: 대기실은 있잖아.

이튿날 아침에 의자마다 사람이 앉아 있었다. 모자라서 두 사람은 서서 기다렸다.`,
  battle: {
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
      const q = (id, name, o) => ({ id, name, boss: 1, key: 1, will: 125, friend: 1, got: 0, lv: Math.max(1, k.D.expect('d47') + { story: -4, normal: -2, hard: 1 }[S.diff]), ...o });
      for (const f of [['beacon', 'tally', [15, 7], q('tally', '탤리', { hpK: 3 })], ['lynx', 'iris', [17, 2], q('iris', '아이리스', { hpK: 2.8 })], ['stray', 'flint', [12, 6], q('flint', '플린트', { hpK: 3.4 })], ['skimmer', 'cash', [13, 1], q('cash', '캐시', { hpK: 2.8 })], ['plover', 'skye', [12, 8], q('skye', '스카이', { hpK: 3 })]]) k.foe(S, f);
      const s = k.spawn(S, 'sen', 'watch', 'sentry', 'n', 9, 1, {}); s.name = '센트리'; s.calm = 1; s.tag = '겨누는 중'; s.tagC = '#FF9C86'; S.cover = 0; S.shot = 0; S.fall = [];
    },
    rules: [
      { turn: S => {
          const ev = [];
          if (S.turn === 3) { const k = Kit.get(S, 'kit'), i = Kit.get(S, 'iris'); if (k && Core.alive(k) && i && i.hp > 0) { k.side = 'n'; k.calm = 1; k.weapons = []; k.tag = '누나 앞'; k.tagC = '#CFE6D6'; ev.push(...Kit.walk(S, k, i, 30), ...Kit.talk('*키트: 비켜 봐. 다들 비켜 봐. 이 사람은 내가 볼 거야.\n아이리스: 키트. 거기 서지 마.\n*키트: 어디 설지는 내가 정해.\n에코: …쏘지 마. 누구도.')); i.shield = 1; } }
          return ev; },
        before: S => {
          const T = up(S).filter(u => !u.shield), s = Kit.get(S, 'sen'); if (S.turn < 2 || !T.length) return []; if (S.cover === S.turn) return [{ t: 'pop', id: 'sen', text: '가려짐', c: '#CFE6D6' }];
          const f = T.sort((a, b) => Core.dist(a, s) - Core.dist(b, s))[0], d = Math.min(f.hp, Math.round(f.mhp * { story: 0.07, normal: 0.09, hard: 0.11 }[S.diff])); f.hp -= d; S.shot++; const ev = [{ t: 'snipe', from: { x: s.x, y: s.y }, id: f.id, dmg: d }];
          if (f.hp <= 0) { S.fall.push(f.id); ev.push({ t: 'leave', id: f.id }, ...Kit.talk(`에코(down): ${f.name}! …누가 쐈어. 누가 쏘라고 했어.\n슬론: 아무도요. 센트리입니다.`)); }
          if (Kit.once(S, 'sen1')) ev.push(...Kit.talk('*센트리: 무장 확인. 사격.\n리드: 겨누기만 하라고 했다!\n슬론: 무장한 상대는 예외입니다. 설명서 4쪽입니다. 옆에 서서 렌즈를 가리면 못 봅니다.')); return ev; },
        menu: (S, u) => Core.dist(u, Kit.get(S, 'sen')) <= 1 && S.cover !== S.turn ? [{ id: 'cover', label: '렌즈를 가린다', desc: '이번 턴에는 센트리가 쏘지 못한다', ico: 'hatch' }] : [],
        act: (S, u, id) => { if (id !== 'cover') return null; S.cover = S.turn; return [{ t: 'sound', id: 'cloth' }, { t: 'pop', id: 'sen', text: '안 보임', c: '#CFE6D6' }, ...(Kit.once(S, 'cov') ? Kit.talk({ joy: '조이: 눈 감아. 의사가 하는 말이야.', ember: '엠버: 앞치마가 크길 잘했네.' }[u.id] || '에코: 그대로 있어. 계속 가려 줘.') : [])]; },
        fought: (S, res) => {
          const ev = [], a = Kit.get(S, res.a), m = res.steps.find(s => s.a === res.a && s.kind === 'main');
          for (const s of res.steps) { const d = Kit.get(S, s.d); if (s.kill && d.friend && !S.fall.includes(d.id)) { S.fall.push(d.id); ev.push(...Kit.talk({ tally: '*탤리: 비컨, 앉을게요. …이번에는 넘어진 거예요.\n에코(down): 탤리.', iris: '*아이리스: 보였어. 네 얼굴.', flint: '*플린트: 잘 치네. 우리 아버지처럼.', cash: '*캐시: 비싸게 샀네, 대장.', skye: '*스카이: 저 다리 고치는 데 이 주 걸려요. 백 퍼센트요.' }[d.id])); } }
          if (a && a.friend && a.hp > 0 && !a.calm && m && m.hit && !res.steps.some(s => s.kind === 'counter')) { const w = a.weapons.find(q => q.id === res.w), L = SAY[a.id]; a.got = Math.min(NEED[a.id], a.got + (w && w.fin ? 2 : 1)); ev.push(...Kit.talk(L[Math.min(L.length, a.got) - 1] || L[L.length - 1])); if (a.got >= NEED[a.id]) { a.calm = 1; a.tag = '멈춤'; a.tagC = '#CFE6D6'; ev.push({ t: 'pop', id: a.id, text: '그만둔다', c: '#CFE6D6' }); } }
          return ev; },
        enemy: (S, u) => { if (!u.friend || u.calm) return u.calm ? [] : null; if (u.id === 'iris' && u.shield) { u.calm = 1; u.tag = '멈춤'; u.tagC = '#CFE6D6'; return Kit.talk('*아이리스: 동생이 앞에 있다. 못 쏜다. 사실이다.'); } return null; },
        hud: S => [{ k: '멈춘 사람', v: `${fr(S).filter(u => u.calm).length}/5` }, { k: '쓰러뜨린 사람', v: S.fall.length + '명' }],
        marks: S => up(S).map(u => ({ kind: 'num', x: u.x, y: u.y, n: `${u.got}/${NEED[u.id]}` })),
        check: S => !up(S).length || S.turn > 11 ? { win: 1 } : null },
    ],
    on: { 2: `플린트: 네가 우리한테 이 총을 가르쳤지. 받아 봐라, 그럼!\n엠버: 맞아 줘. 저 애들 멈출 때까지. 단추는 내가 달 테니까.`, 9: `스카이: 물이 들어와요! 이십 분 남았어요!\n에코: 만조야. 그 전에 끝내.` },
    intro: S => `
탤리: 왔네요. 싸우던 사람도 된다고 적어 놨어요.
리드: 해산해 주십시오.
탤리: 그 말투로는 안 해요.
플린트: ${S.save.flags.coltLive === 'yes' ? '콜트는 밭에 있어. 안 데려왔다. 그 녀석은 이제 이런 데 안 온다.' : '콜트 얘기는 하지 마라. 하면 진짜로 친다.'}
에코: 리드. 저 사람들 기술, 우리가 다 알아. 저 사람들도 우리 거 다 알고.`,
    goal: ['옛 친구들을 멈춘다', '반격하지 않고 방어로 맞아 주면 숫자가 오른다. 필살기는 두 번 몫이다. 다 차면 멈춘다. 쓰러뜨려도 이기지만, 쓰러진 사람은 돌아오지 않는다. 센트리는 턴마다 한 사람을 쏜다. 옆에 서서 가릴 수 있다'],
    result: S => {
      const N = { tally: '탤리', iris: '아이리스', flint: '플린트', cash: '캐시', skye: '스카이' }, l = S.fall.map(i => N[i]), k = kind(S.save.flags) && !S.fall.includes('iris');
      return { parts: l.length ? 1 : 7, note: l.length ? `쓰러뜨린 사람 ${l.length}명` : '아무도 쓰러뜨리지 않았다', dead: k ? [] : ['kit'], flags: { kitLive: k ? 'yes' : 'no', oldfall: l.length, fallline: l.length ? `${l.join(', ')}. 쓰러진 기체의 문을 조이가 하나씩 열었다. 다들 살아 있었다. 업혀 가면서 아무도 이쪽을 보지 않았다. 그 뒤로 편지를 보내도 답장은 오지 않았다.` : '아무도 쓰러지지 않았다. 우리 기체에는 익숙한 자국이 나 있었다. 누가 낸 자국인지 하나씩 다 알 수 있었다.' } }; },
    outro: `탤리: …끝났네요. 해도 지고요. 해 질 때라고 적었거든요.\n조이: 다친 사람 손 들어! 어느 쪽인지는 안 물어봐!`,
  },
});
}
