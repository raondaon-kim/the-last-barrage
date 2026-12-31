// 둑 35화 「징발」: 탤리의 등대 로봇 비컨이 마을 앞을 막는다. 다섯 사람이 설득하거나 비컨의 HP를 절반으로 줄이면 끝난다. 밭을 밟으면 보리 싹이 쓰러진다
{
const BAND = c => [c - 1, c, c + 1], LINE = [2, 8, 3, 9];
const SAY = {
  reed: `리드: 탤리, 나야. 불빛을 끄고 이야기하면 안 될까?\n탤리(down): 명령서 말고 리드 씨 말로 해 주세요.\n리드: 미안해. 너한테 먼저 와서 물어봤어야 했어.\n탤리: …그 말을 이제야 하네요.`,
  echo: `에코: 탤리, 너를 다치게 하러 온 게 아니야.\n탤리(down): 알아요. 그래도 비컨은 못 드려요.\n에코: 네가 싫다는 걸 리드한테 분명히 말해. 내가 옆에서 같이 들을게.`,
  flint: `플린트: 우리 아버지라면 지금 네 옆에 서 있었을 거다.\n탤리: 그럼 플린트는 왜 거기 있어요?\n플린트: 군대 월급으로 애들을 먹이니까. …그래도 네가 다치는 건 싫다.`,
  colt: `콜트: 탤리 누나! 저는 누나랑 싸우기 싫어요!\n탤리: 저도 싫어요, 콜트. 그래도 비컨은 제 가족이에요.\n콜트: 그럼 내려와서 같이 방법을 찾아봐요!`,
  chase: `체이스: 레이더가 있으면 14분을 벌어. 10년 전에 있었으면 44명이 살았어.\n탤리: 그래서 땅은 드린다고 했어요. 비컨까지 왜 필요해요?\n체이스: …솔직히 나도 그건 너무하다고 생각해.`,
  newt: `뉴트: 여기서 탤리 씨가 국을 떠 줬어요! 저한테는 늘 조금 더 주셨죠!\n탤리: 뉴트가 늘 배고파 보였으니까요.\n뉴트: 저는 탤리 씨랑 못 싸워요. 내려오세요. 부탁이에요!`,
  basil: `바질: 새벽부터 서 있었지? 배 안 고프냐?\n탤리(down): 고파요. 그런데 내려가면 비컨을 빼앗기잖아요.\n바질: 밥 먹는 동안은 아무도 못 가져가게 할게. 국 데워 놨다.`,
  joy: `조이: 비컨 왼쪽 어깨에 금이 갔어요! 제가 봐도 될까요?\n탤리: 지금 싸우는 중이잖아요.\n조이: 그러니까 봐야죠. 탤리 씨도 비컨도 다치면 안 돼요.`,
  paige: `페이지: 규정을 찾아보았습니다. 비컨을 가져가도 된다는 규정은 없습니다.\n탤리: 정말요?\n페이지: 네. 사령관님께도 그렇게 말씀드리겠습니다. 그러니 내려오십시오.`,
  cash: `캐시: 탤리, 비컨 팔 생각 없어? 비싸게 사 줄게.\n탤리: 안 팔아요!\n캐시: 그럴 줄 알았어. 주인이 안 판다는데 뺏으면 안 되지. 내가 리드한테 말할게.`,
  ember: `엠버: 얘, 추운데 거기 오래 있었지? 내려와서 몸 좀 녹이렴.\n탤리(down): 내려가면 비컨을 가져갈 거잖아요.\n엠버: 그러면 나도 같이 말릴게. 약속해.`,
  dash: `대시: 뒤쪽 언덕길은 비어 있습니다. 비컨을 타고 떠나실 수 있습니다.\n탤리: 저보고 도망가라고요?\n대시: 싸우지 않고 비컨을 지키는 방법입니다. 저는 그런 길을 잘 압니다.`,
  kit: `키트: 저 등대는 총도 안 들었는데 왜 이렇게 많이 온 거야?\n에코: 싸우러 온 게 아니야. 설득하러 왔어.\n탤리: 그럼 총부터 내려 주세요. 그러면 들을게요.`,
};
Kit.add('d35', {
  title: '징발', en: 'Requisition', when: '조약 97년 1월', where: '올드라이트', thumb: 'lamp_room_bare',
  mood: { before: 'field', after: 'elegy', prep: 'wind' },
  before: `
@상황
+ 지난 이야기 | 리드는 매그너스 장군을 이겼다. 웨이트의 녹음은 전쟁이 끝나면 공개하겠다며 아직 숨기고 있다.
+ 지금 | 솔트필드를 지키려면 올드라이트 마을에 레이더를 세워야 한다. 적이 오는 것을 미리 알려 주는 장치다.
+ 할 일 | 마을 땅과 탤리의 등대 로봇 비컨을 거두어 간다. 탤리가 막으면 말로 설득한다.
~ lamp_room_bare 0 0 1.05 4 0 1.12
@곳 올드라이트 마을, 등대 | 조약 97년 1월
[리비 l, 리드 r]
리비: 리드! 오랜만이네. 우리 작년 가을에 마을로 돌아왔어. 보리도 다시 심었지.
리드: 네, 리비 씨. …오늘은 부탁이 아니라 명령서를 가져왔어요.
<<order 명령서 제211호
받는 사람 | 올드라이트 주민 대표
1. 마을 땅을 레이더 기지로 내놓을 것.
2. 마을에 있는 거대 로봇을 모두 내놓을 것.
보낸 사람 | **헤이븐군 사령관 리드 위트록**
>>
[리비 l, 리드 r]
리비: 거대 로봇이면 탤리의 비컨이잖아. 비컨을 가져가겠다고?
리드: 카르덴이 또 포격하면 솔트필드 기지에 있는 3천 명이 위험해요.
리드: 여기 레이더를 세우면 14분 먼저 알 수 있어요. 그러면 모두 대피할 수 있고요.
---
^ d35a wide 50 50 1.03
[리비 l, 리드 r]
리비: 이것 좀 봐. 10년 전에 트렌트 중위가 들고 온 명령서야. 곡식을 전부 내놓으라고 했지.
리비: 네 명령서랑 글자까지 똑같아. 그때 너는 우리 편에서 같이 고민해 줬는데.
리드(down): …같은 양식을 썼어요. 새로 만들 시간이 없었어요.
#if grain=give
리비: 그때 트렌트 중위는 씨앗 두 자루를 도로 내려놓고 갔어. 이번에는 누가 그렇게 해 주니?
#else
리비: 그때 트렌트 중위는 우리를 위해 거짓으로 적어 주고 갔어. 이번에는 누가 그렇게 해 주니?
#end
---
[탤리 l, 리드 r]
탤리: 리드 씨, 저도 계산해 봤어요. 레이더는 필요해요. 땅은 쓰셔도 돼요.
리드: 고마워, 탤리. 그런데 비컨도 가져가야 해. 비컨의 동력로가 필요하거든.
탤리: 동력로는 로봇을 움직이는 장치잖아요. 그걸 빼면 비컨은 다시 못 걸어요.
리드: 둑에서 물을 퍼내는 펌프가 멈췄어. 동력로를 달아야 둑이 버텨.
탤리: 그것도 맞는 말이에요. 사령관님 말씀은 다 맞아요.
리드(down): (탤리가 나를 사령관님이라고 부른 건 처음이다.)
---
[탤리 l, 리드 r]
탤리(down): 그래도 비컨은 물건이 아니에요. 할아버지 때부터 마을을 지켰고, 저랑 같이 싸웠어요.
탤리(down): 저한테 먼저 부탁할 수도 있었잖아요. 왜 명령서부터 가져왔어요?
리드(down): …시간이 없었어. 네가 싫다고 하면 곤란하니까.
탤리: 그럼 제 대답은 들을 생각도 없었네요. 비컨은 못 드려요.
---
~ oldlight_dark 0 0 1.05 4 0 1.12 dusk
@곳 올드라이트 마을 | 같은 날 저녁
[윌로우 l, 스카이 r]
스카이: 할머니, 저 레이더 봐요! 전파를 쏘고, 돌아오는 걸 듣고 적을 찾는대요!
윌로우(down): 스카이, 요즘은 군대 기계만 보는구나. 할머니는 걱정이란다.
스카이: 저걸 배우면 사람을 살릴 수 있어요. 솔트필드에 학교가 생긴대요!
윌로우(down): 거기서는 사람을 죽이는 것도 가르친단다.
---
~ oldlight_dark 4 0 1.12 0 0 1.05
@곳 올드라이트 마을 앞 | 다음 날 새벽
[에코 l, 리드 r]
에코: 리드, 큰일이야. 탤리가 비컨을 타고 마을 앞길을 막았어.
리드: 총을 들었어?
에코: 아니. 등대 불빛만 켜고 서 있어. 비컨을 못 데려가게 하려는 거야.
리드(down): 탤리를 쏠 수는 없어. 가까이 가서 말로 설득하자.
에코: 밭은 밟지 마. 보리 싹이 났어. 밟으면 마을 사람들이 굶어.
---
[플린트 l, 리드 r]
플린트: 사령관, 문제가 하나 더 있어. 징발대가 비컨을 가지러 오고 있어.
리드: 내가 부르지 않았는데?
플린트: 명령서에 네가 서명했잖아. 서명하면 다들 알아서 움직이는 거야.
리드(down): …징발대가 먼저 비컨을 묶으면 탤리는 우리 말을 안 들을 거야. 우리가 가서 멈추자.`,
  after: `
~ oldlight_dark 0 0 1.05 4 0 1.12 dusk
@곳 올드라이트 마을 앞 | 같은 날 저녁
[탤리 l, 에코 r]
#if how35=talk
에코: 탤리, 내려와 줘서 고마워. 우리 말을 들어 줘서 안 싸우고 끝났어.
탤리(down): 다섯 명이나 와서 말해 줬으니까요. 더는 못 막고 있겠어요.
#elif how35=force
에코: 탤리, 괜찮아? 비컨이 많이 부서졌어.
탤리(down): 저는 괜찮아요. 비컨은 무릎이 부서졌어요. …정말 쏘셨네요.
#else
에코: 해가 졌어, 탤리. 이제 내려와. 오늘은 여기까지 하자.
탤리(down): 네. 비컨도 하루 종일 서 있었으니까요.
#end
[탤리 l, 리드 r]
탤리: {trodline}
---
[탤리 l, 리드 r]
탤리: 땅은 쓰세요. 레이더가 있으면 솔트필드 사람들이 사니까요.
탤리: 하지만 비컨은 안 드려요. 제가 데리고 떠날게요.
리드(down): 어디로 갈 건데?
탤리(down): 몰라요. 이번에는 계산 안 해 봤어요.
리드(down): 미안해, 탤리.
탤리(down): 리드 씨는 나쁜 사람이 아니에요. 그런데 요즘 웨이트 참모총장하고 똑같은 말을 해요.
탤리(down): 사람을 살리려면 어쩔 수 없다고요.
---
^ d35b wide 50 50 1.03
[탤리 l, 에코 r]
탤리: 에코 씨, 이 등대 일지를 맡아 주세요. 할아버지 때부터 매일 쓴 기록이에요.
에코: 알았어. 내가 매일 한 줄씩 이어서 쓸게.
---
[에코 l, 리드 r]
에코: 명령서에 결과를 적어야 해. 비컨을 놓아줬다고 쓰면 군대가 탤리를 쫓아갈 거야.
#if grain=give
리드: 거대 로봇을 모두 받았다고 적을게.
에코: 트렌트 중위도 그때 곡식을 모두 받았다고 적어 줬지.
#else
리드: 홍수로 로봇을 잃어버렸다고 적을게.
에코: 트렌트 중위도 그렇게 적어 줬지. …그런데 지금은 1월이야. 비도 안 왔어.
#end
리드(down): 거짓말인 건 알아. 그래도 탤리를 지키려는 거잖아.
에코(down): 어떤 거짓말이 괜찮은지 이제 네가 정하네.
---
~ radar 0 0 1.05 4 0 1.12
@곳 올드라이트 레이더 기지 | 2주 뒤
[리비 l, 플린트 r]
리비: 레이더가 생겨서 마을은 안전하대. 대신 적이 볼까 봐 밤에 불을 못 켜.
플린트(down): 미안해. 나도 군복을 입고 있어서 할 말이 없어.
[플린트 l, 리드 r]
플린트: 사령관, 묻기 전에 말할게. 나는 아직 안 떠나. 아직은.
리드(down): …고맙다, 플린트.
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 참모본부 4층, 이름의 방 | 같은 날 밤
[에코 l]
에코: 탤리가 맡긴 등대 일지야. 날마다 바다를 보고 지나간 배를 적었지.
에코: 여기서는 바다가 안 보이지만, 약속했으니까 오늘 것을 써야지.

@ write 오늘의 등대 일지 | 지나간 배 없음.

에코: 4월에는 솔트필드에 훈련 학교가 문을 열어. 이번에는 레이더가 있으니까 꼭 지킬 거야.`,
  battle: {
    late: 0, easy: 1,
    look: 'stubble', ground: 'gd35', base: ',', music: 'elegy', item: 'oillamp', soft: 1, tree: ['pine', 'pines'],
    map: [
      'tt,,bbbbbbb,,,,,,,tt',
      ',,,,bbbbbbb,,bbb,,,,',
      ',1,,bbbbbbb,,bbb,,,,',
      '1,1,bbbbbbb,,bbb,##,',
      ',1,,,,,,,,,,,,,,,##,',
      'gggggggggggggggggggg',
      ',1,,,,,,,,,,,,,,,,,,',
      '1,1,bbbbbbb,,bbb,##,',
      ',1,,bbbbbbb,,bbb,##,',
      ',,,,bbbbbbb,,bbb,,,,',
      't,,,bbbbbbb,,,,,,,tt'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'flint'], pick: ['colt', 'chase', 'newt', 'basil', 'joy', 'paige', 'cash', 'ember', 'dash', 'kit'], not: ['tally'], n: 7 },
    foes: [['beacon', 'tally', [15, 5], { id: 'tally', name: '탤리', boss: 1, ai: 'hold', key: 1, hpK: 2.6, up: { hp: 2, arm: 1, wpn: 0 } }]],
    props: [{ img: 'house_red', x: 17, y: 3, w: 2, h: 2 }, { img: 'house_grey', x: 17, y: 7, w: 2, h: 2 }, { img: 'well', x: 16, y: 6 }, { img: 'bench', x: 16, y: 4 }, { img: 'fence', x: 19, y: 9 }],
    setup(S) { S.said = []; S.trod = 0; S.crewN = 0; S.levy = []; S.band = 5; },
    rules: [
      { // 불빛: 세 줄을 쓸고 지나간다. 그 줄에 선 기체는 서쪽으로 밀린다
        turn: S => {
          const t = Kit.get(S, 'tally'); if (S.how) return []; const ev = [];
          if (S.turn > 1) { const hit = S.units.filter(u => u !== t && Core.alive(u) && u.side !== 'e' && u.x < t.x && Math.abs(u.y - S.band) <= 1).sort((a, b) => a.x - b.x); if (hit.length) { ev.push({ t: 'sound', id: 'light' }, { t: 'note', text: '등대 불빛이 표시된 줄을 비춘다. 맞은 기체는 서쪽으로 밀려난다' }); for (const u of hit) { let x = u.x; const n = u.side === 'n' ? 2 : 3; while (u.x - x < n && x > 0 && Core.terr(S, x - 1, u.y).cost < 9 && !Core.at(S, x - 1, u.y)) x--; const path = []; for (let i = u.x; i >= x; i--) path.push({ x: i, y: u.y }); if (path.length > 1) { u.x = x; ev.push({ t: 'move', id: u.id, path }); ev.push(...tread(S, path.slice(-1))); } if (u.side === 'p') { const d = Math.min(u.hp - 1, Core.soak(u, Math.round(u.mhp * 0.1), { late: 1, env: 1 })); u.hp -= d; ev.push({ t: 'pop', id: u.id, text: '눈부심 ' + d, c: '#FFE9A8' }); } } if (Kit.once(S, 'beam')) ev.push(...Kit.talk('탤리: 더 오지 마세요! 불빛에 맞으면 밀려나요!\n에코: 표시된 줄은 다음 턴에 불빛이 지나갈 곳이야. 거기서 나와!')); } }
          const P = Kit.ours(S), n = c => P.filter(u => Math.abs(u.y - c) <= 1 && u.x < t.x).length + (c === 5 ? 0.5 : 0); let b = 5; for (let c = 1; c < 10; c++) if (n(c) > n(b)) b = c; S.band = b; return ev;
        },
        marks: S => { const t = Kit.get(S, 'tally'); return S.how || !t ? [] : BAND(S.band).flatMap(y => Array.from({ length: t.x }, (_, x) => ({ kind: 'warn', x, y }))).filter(m => m.y >= 0 && m.y < S.h); } },
      { // 밭: 지나간 칸의 싹이 눕는다
        moved: (S, u, p) => u.side === 'p' && p ? tread(S, p) : [],
        hud: S => [{ k: '밟은 보리', v: S.trod + '칸' }] },
      { // 징발대: 서명을 받은 명령서대로 곧장 걸어온다
        turn: (S, k) => { const w = { 2: 0, 4: 1, 6: 2, 8: 3 }[S.turn]; if (w == null || S.how || (S.diff === 'story' && w === 3)) return []; const u = k.spawn(S, 'levy' + w, 'guardman', 'sandpiper', 'n', 0, LINE[w], { name: '징발대', hpK: 2 }); S.levy.push(u); return [{ t: 'look', id: u.id }, ...Kit.talk(['*징발대장: 명령서에 따라 비컨을 가지러 왔습니다! 바로 갑니다!\n리드: 멈춰라! 밭으로 가지 마라!\n에코: 안 들리나 봐. 누가 옆에 가서 멈춰야 해!', '*징발대장: 두 번째 조입니다! 비컨을 가지러 갑니다!', '*징발대장: 세 번째 조입니다! 비컨을 가지러 갑니다!', '*징발대장: 마지막 조입니다! 비컨을 가지러 갑니다!'][w])]; },
        before: S => { const ev = [], t = Kit.get(S, 'tally'); for (const u of S.levy) { if (u.gone || u.off || u.hp <= 0 || S.how) continue; const p = [{ x: u.x, y: u.y }]; let x = u.x, y = u.y; for (let i = 0; i < 3; i++) { const nx = x < 14 ? x + 1 : x, ny = x < 14 ? y : y + Math.sign(5 - y); if (nx === x && ny === y || Core.at(S, nx, ny) || Core.terr(S, nx, ny).cost >= 9) break; x = nx; y = ny; p.push({ x, y }); } if (p.length > 1) { u.x = x; u.y = y; ev.push({ t: 'move', id: u.id, path: p }, ...tread(S, p)); } if (Core.dist(u, t) <= 2) { u.off = u.gone = 1; S.chain = (S.chain || 0) + 1; t.hp = Math.max(1, t.hp - Math.round(t.mhp * 0.08)); ev.push({ t: 'sound', id: 'clank' }, { t: 'pop', id: 'tally', text: '쇠사슬', c: '#FF9C86' }, { t: 'leave', id: u.id }); if (S.said.length) { S.said.pop(); ev.push({ t: 'note', text: '탤리가 화가 났다. 설득 한 번이 취소되었다' }); } ev.push(...Kit.talk(S.chain === 1 ? '탤리: 이게 뭐예요? 말하는 중에 쇠사슬을 걸어요?\n리드: 그만! 당장 풀어라!' : '탤리: 또 쇠사슬이에요? 이러면 못 믿겠어요!')); } } return ev; },
        menu: (S, u) => S.levy.some(v => !v.gone && !v.off && v.hp > 0 && Core.dist(u, v) <= 1) ? [{ id: 'halt', label: '징발대를 멈춘다', desc: '명령을 취소하고 돌려보낸다', ico: 'stop' }] : [],
        act: (S, u, id) => { if (id !== 'halt') return null; const v = S.levy.find(v => !v.gone && !v.off && v.hp > 0 && Core.dist(u, v) <= 1); v.off = v.gone = 1; S.crewN++; return [{ t: 'sound', id: 'page' }, { t: 'leave', id: v.id }, ...Kit.talk(u.id === 'reed' ? (Kit.once(S, 'haltR') ? '리드: 멈춰라! 내가 서명한 사령관이다!\n*징발대장: 그 명령대로 가던 중입니다.\n리드: 명령을 취소한다. 돌아가라.' : '리드: 이 조도 돌아가라. 명령은 취소했다.') : u.id === 'echo' ? '에코: 돌아가. 지금 탤리를 설득하는 중이야.\n*징발대장: 명령서에는 그런 말이 없습니다.\n에코: 사령관이 저기 있어. 직접 물어봐.' : Kit.once(S, 'halt') ? '*징발대장: 비키십시오! 사령관님 명령입니다!\n플린트: 그 사령관이 지금 멈추라고 했다. 돌아가!' : '')]; } },
      { // 말 걸기: 한 턴에 한 사람. 그 턴에 등대를 쏘았으면 듣지 않는다
        menu: (S, u) => { const t = Kit.get(S, 'tally'); return SAY[u.id] && !S.said.includes(u.id) && !S.saidAll.includes(u.id) && S.sayT !== S.turn && S.shotT !== S.turn && Core.dist(u, t) <= 2 ? [{ id: 'say35', label: '탤리를 설득한다', desc: `${S.said.length + 1} / 5. 한 턴에 한 명`, ico: 'candle' }] : []; },
        init: S => { S.saidAll = []; },
        act: (S, u, id) => { if (id !== 'say35') return null; S.said.push(u.id); S.saidAll.push(u.id); S.sayT = S.turn; if (S.said.length >= 5) S.how = 'talk'; return Kit.talk(SAY[u.id]); },
        fought: (S, res) => { const t = Kit.get(S, 'tally'), ev = []; if (res.steps.some(s => s.d === 'tally' && Kit.get(S, s.a).side === 'p' && s.a === res.steps[0].a)) { S.shotT = S.turn; if (Kit.once(S, 'shot')) ev.push(...Kit.talk('탤리: …정말 쏘네요. 그럼 저도 안 비킬 거예요.\n에코: 쏜 턴에는 탤리가 말을 안 들어. 설득하려면 쏘지 마.')); } if (!S.how && t.hp <= t.mhp * 0.5) { S.how = 'force'; ev.push(...Kit.talk('리드: 사격 중지! 그만 쏴라!\n탤리(down): 비컨, 이제 앉아. 괜찮아. 더 싸우지 마.')); } return ev; },
        hud: S => [{ k: '설득', v: `${S.said.length}/5` }],
        check: S => { if (!S.how && S.turn > 13) S.how = 'late'; return S.how ? { win: 1 } : null; } },
    ],
    intro: `
에코: 불빛이 지나갈 줄은 한 턴 먼저 표시돼. 거기 서 있으면 서쪽으로 세 칸 밀려나.
플린트: 그럼 밭으로 피하면 되잖아.
리드: 안 돼. 보리 싹을 밟으면 마을 사람들이 먹을 게 없어져.
에코: 탤리한테 두 칸 안으로 가면 말을 걸 수 있어. 한 턴에 한 명씩, 5명이 설득하면 끝나.
플린트: 비컨의 HP를 절반으로 깎아도 끝나. …나는 그러기 싫지만.
리드: 되도록 말로 하자. 징발대가 오면 옆에 가서 멈춰 줘.`,
    on: { 2: `탤리: 저는 여기서 태어났어요! 등대 불도 제가 매일 켰어요! 비컨은 못 드려요!\n콜트: 탤리 누나… 대장, 꼭 이래야 해요?` },
    goal: ['다섯 사람이 탤리를 설득한다. 또는 비컨의 HP를 절반으로 줄인다', '탤리에게 두 칸 안으로 가면 설득할 수 있다. 한 턴에 한 명, 서로 다른 다섯 명이다. 비컨을 쏜 턴에는 설득할 수 없다. 표시된 줄에 서 있으면 다음 턴에 세 칸 밀려난다. 밭을 지나가면 보리 싹이 쓰러진다. 징발대가 비컨에 닿으면 설득 하나가 취소되니 옆에 가서 멈춘다. 13턴이 지나면 해가 져서 싸움이 끝난다'],
    result: S => ({ parts: ({ talk: 4, late: 1 }[S.how] || 0) + (S.trod <= 6 ? 3 : S.trod <= 14 ? 1 : 0), note: `밟은 보리 싹 ${S.trod}칸`, flags: { how35: S.how, trod: S.trod, trodline: S.trod <= 6 ? '보리 싹은 거의 안 밟으셨네요. 피해서 걸은 발자국이 보여요. 그건 고마워요.' : S.trod <= 16 ? `보리 싹이 ${Data.hangul(S.trod)} 칸 쓰러졌어요. 다시 세워 봐도 안 서요.` : '밭이 다 망가졌어요. 올해 보리는 못 거둬요. 마을 사람들이 굶을 거예요.' } }),
  },
});
function tread(S, p) { const cells = []; for (const c of p) if (S.terr[c.y][c.x] === 'b') { S.terr[c.y][c.x] = '_'; S.trod++; cells.push({ x: c.x, y: c.y }); } if (!cells.length) return []; const ev = [{ t: 'terr', cells }]; if (Kit.once(S, 'tread')) ev.push(...Kit.talk('에코: 보리를 밟았어! 이러면 마을 사람들이 먹을 게 없어져.\n리드(down): …알아. 조심하자.')); return ev; }
}
