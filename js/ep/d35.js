// 둑 35화 「징발」: 등대와 싸운다. 불빛이 쓰는 줄은 한 턴 먼저 보인다. 피하려고 밭에 들어가면 싹이 눕는다. 다섯 사람이 말을 걸면 총 없이 끝난다
{
const BAND = c => [c - 1, c, c + 1], LINE = [2, 8, 3, 9];
const SAY = {
  reed: `리드: 탤리. …나야.\n탤리(down): 그 말투 여섯 해 만이네요. 반칙이에요.\n리드: 불 끄고 얘기하면 안 돼?\n탤리: 끄면 안 보이잖아요. 얼굴이요.`,
  echo: `에코: 탤리. 일지 어디까지 썼어.\n탤리: 어젯밤까지요. 지나간 배 없음.\n에코: 오늘 것도 써야지.\n탤리(down): 쓸 거예요. 여기서든, 어디서든요.`,
  flint: `플린트: 야. 우리 아버지가 헛간 문 부순 거 기억하냐.\n탤리: 문값 아직 못 받았어요.\n플린트: 그 영감이면 지금 네 옆에 서 있을 거다.\n탤리: 그럼 플린트는요?\n플린트: …나는 군대 월급으로 애들 신발을 샀어.`,
  colt: `콜트: 누나. 방앗간 바퀴, 제가 하루 종일 돌렸잖아요.\n탤리: 두 번 반 돌리고 쉬었죠. 세고 있었어요.\n콜트: …세 번인데요.`,
  chase: `체이스: 십사 분이야. 솔트필드가 십사 분을 벌어. 그날 그게 있었으면, 안 그래?\n탤리: 알아요. 그래서 자리는 드린다고요. 제가 묻는 건 비컨이에요.\n체이스: …그건 대답을 안 갖고 왔네.`,
  newt: `뉴트: 여기서 국 먹은 거 기억나요. 한 그릇에 얼마인지까지 쟀잖아요.\n탤리: 이백 밀리요. 뉴트는 늘 이백오십 드렸어요.\n뉴트: …몰랐어요.`,
  basil: `바질: 배 안 고프냐. 새벽부터 서 있었지.\n탤리: 고파요. 그런데 내려가면 지는 거잖아요.\n바질: 먹고 다시 올라가면 되지. 국은 안 도망가.`,
  joy: `조이: 비컨 왼쪽 어깨에 금 갔어. 봐도 돼?\n탤리: 지금 싸우는 중인데요.\n조이: 진료는 싸우는 중에 하는 거야. 원래.`,
  paige: `페이지: 규정을 찾아보았습니다. 콜로서스의 주인을 적은 조항은 없습니다.\n탤리: 그럼요?\n페이지: 없다고 적어 왔습니다. 그뿐입니다.`,
  cash: `캐시: 그거 얼마면 팔래.\n탤리: 안 팔아요.\n캐시: 알아. 값은 물어봤다고 장부에 적어 두려고. 뺏은 게 아니라.`,
  ember: `엠버: 얘. 소매 단추 떨어졌다.\n탤리: …거기서 보여요?\n엠버: 내려오면 달아 줄게. 내려올 때.`,
  dash: `대시: 저는 원래 남의 집 앞에는 안 섭니다만. 뒤쪽 언덕길이 비어 있습니다.\n탤리: 도망가라고요?\n대시: 길이 있다고만 했습니다.`,
  kit: `키트: 저거 쏘는 거 아니야? 다 보이는데.\n에코: 쏘러 온 거 아니야.\n키트: 그럼 왜 이렇게 많이 왔어.\n탤리: 저도 그게 궁금해요.`,
};
Kit.add('d35', {
  title: '징발', en: 'Requisition', when: '조약 97년 1월', where: '올드라이트', thumb: 'lamp_room_bare',
  mood: { before: 'field', after: 'elegy', prep: 'wind' },
  before: `
= 조약 97년 1월 20일 : 동부 곡창 지대, 보급 원활. // 87년 7월 14일 발표와 같은 문장. 베낀 것은 아니고 양식이 같음
~ lamp_room_bare 0 0 1.05 4 0 1.12
올드라이트에 사람들이 돌아온 것은 지난가을이었다. 아흔세 명이 왔고, 구덩이를 메우고, 보리를 심었다. 1월이라 싹이 손가락만 했다.

<<order 명령서 제211호
받는 사람 | 올드라이트 주민 대표
* 1. 현 위치를 레이더 기지로 제공할 것.
* 2. 현 위치의 콜로서스를 전량 납부할 것.
3. 접수와 동시에 효력을 가짐.
-
보낸 사람 | 사령관 리드 위트록
받은 사람 | (서명)
>>

리드가 직접 들고 왔다. 리비는 다 읽고 안으로 들어갔다. 나올 때는 종이가 두 장이었다. 한 장은 접은 자리가 닳아 네 조각이 나려고 했다.
---
^ d35a wide 50 50 1.03
[리비 l, 리드 r]
리비는 탁자 위에 둘을 나란히 놓고 모서리를 맞추었다.

리비: 십 년 됐어. 창고 문에 붙여 놨었지. 봐요. 칸이 똑같아. '전량' 자리도 똑같고.
리드: 같은 양식을 씁니다. 새로 만들 시간이 없었습니다.
리비: 그때는 받은 사람 칸에 이름이 있었는데. 글씨가 덜덜 떨렸더라고.

리비의 손가락이 옆 종이로 건너갔다. 같은 이름이 한 칸 위에 있었다. 떨린 데가 없었다.

리비: 한 칸 올라갔네. 축하해야 하나.
#if grain=give
리비: 그때는 종자 자루 둘을 도로 내려놓고 간 사람이 있었지. 이번에는 누가 내려놔요?
#else
리비: 그때는 '수해로 유실'이라고 적어 주고 간 사람이 있었지. 이번에는 누가 적어 줘요?
#end
---
[탤리 l, 리드 r]
탤리는 등대 문턱에 앉아 있었다. 무릎에 종이가 있었고 계산이 끝나 있었다.

리드: 여기가 이 근방에서 제일 높습니다. 레이더를 세우면 솔트필드에 십사 분이 생겨요.
탤리: 삼천 명이 지하로 내려가고 문까지 닫는 시간이죠. 해 봤어요. 맞아요.
리드(down): 심장은 둑으로 갑니다. 배수펌프 열두 대가 섰어요.
탤리: 그것도 맞아요. 다 맞아요, 사령관님.

탤리는 '사령관님'이라고 부른 적이 없었다. 불러 놓고 자기가 먼저 웃었다.

탤리(down): 그런데 비컨은 물건이 아니잖아요. 이름도 있고요.
리드(down): 압니다.
탤리: 양식에 이름 칸이 없더라고요.
---
~ oldlight_dark 0 0 1.05 4 0 1.12 dusk
[윌로우 l, 스카이 r]
헛간 앞에서 윌로우가 감자를 깎고 있었다. 스카이는 트럭에 실린 레이더를 보고 있었다. 열아홉 살이었다.

스카이: 할머니. 저건 소리를 쏘아서 돌아오는 걸 듣는 거래. 내가 귀로 하는 거랑 똑같아.
윌로우(down): 너는 저쪽을 보는구나.
스카이: 여기도 보고 있어.
윌로우: 그래. 고개가 두 개면 좋겠지.

이튿날 새벽 다섯 시 사십 분에 등대가 일어섰다. 마을 앞으로 나와 길을 막고, 불을 켰다. 총은 들지 않았다.`,
  after: `
~ oldlight_dark 0 0 1.05 4 0 1.12 dusk
#if how35=talk
등대가 앉았다. 앉히려고 쏜 사람은 없었다. 다섯 사람의 말을 듣고 제 무릎으로 앉았다.
#elif how35=force
등대가 한쪽 무릎을 꿇었다. 어깨에서 돌조각이 떨어졌다. 리드가 사격을 멈추라고 했다. 이미 다들 멈춘 뒤였다.
#else
해가 기울도록 등대는 서 있었다. 그러다가 제 무릎으로 앉았다. 우리가 이긴 것은 아니었다.
#end

탤리가 내려왔다. 아흔두 칸이었다. 다 내려와서도 리드 쪽으로 오지 않고 밭을 먼저 보았다.

{trodline}
---
^ d35b wide 50 50 1.03
[탤리 l, 리드 r]
탤리: 자리는 쓰세요. 십사 분은 필요하니까요. 비컨은 안 드려요.
리드(down): 어디로 갈 겁니까.
탤리(down): 몰라요. 이번에는 계산 안 해 봤어요.

화난 얼굴이 아니었다. 잠깐 숫자를 찾다가 그만둔 얼굴이었다. 탤리는 등대 일지 한 묶음을 에코에게 안겨 주었다. 쉰일곱 해 치였다.

탤리(down): 이건 두고 갈게요. 배가 지나가면 적어 주세요.
---
[에코 l, 리드 r]
리드의 손에 양식이 있었다. '전량 납부' 밑에 결과를 적는 칸이 있었다. 에코가 옆에 서서 기다렸다.

#if grain=give
리드는 '전량 접수'라고 적었다. 등대가 앉았던 자리에는 움푹한 흙만 있었다. 리드는 그 흙을 보면서 적었다.

에코(down): 트렌트 중위도 그렇게 적었어.
#else
리드는 '수해로 유실'이라고 적었다. 1월이었다. 비는 석 달째 오지 않았다.

에코: 트렌트 중위 글씨가 더 나았어.
#end
리드(down): …그 사람은 이런 걸 며칠에 한 번 적었을까.

등대가 언덕을 넘어갔다. 불은 끄고 갔다. 앉아서 끄는 것이 규칙이었는데, 서서 껐다.
---
~ radar 0 0 1.05 4 0 1.12
[리비 l, 플린트 r]
두 주 뒤에 레이더가 섰다. 마을은 안전해졌다. 밤에는 아무 불빛도 켜지 못하게 되었다. 리비는 레이더 옆에 의자와 저울을 내놓았다. '보리 팝니다'라고 쓴 판자가 철조망에 걸렸다.

리비: 군인은 밥값이 있고, 손님은 없어. 저 양반은 뭐로 적나.
플린트: 저한테 묻지 마세요. 저도 군복이라.

리드가 트럭 옆에 서 있었다. 아무것도 묻지 않았는데 플린트가 먼저 말했다.

플린트(down): 나는 아직 안 가. 아직은.
---
~ name_office 0 0 1.05 4 0 1.12 night
[]
등대 일지는 빈 상자에 담겨 이름의 방으로 왔다. 서랍에는 들어가지 않았다. 에코는 창가에 자리를 비웠다. 맨 위의 것을 펴 보니 마지막 줄이 어제 것이었다.

@ write 일지의 다음 줄 | 지나간 배 없음.

에코는 새 줄에 날짜를 적고 같은 말을 썼다. 창밖은 광장이었다. 바다는 보이지 않았다.`,
  battle: {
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
          if (S.turn > 1) { const hit = S.units.filter(u => u !== t && Core.alive(u) && u.side !== 'e' && u.x < t.x && Math.abs(u.y - S.band) <= 1).sort((a, b) => a.x - b.x); if (hit.length) { ev.push({ t: 'sound', id: 'light' }, { t: 'note', text: '등대의 불이 줄을 쓸고 지나간다' }); for (const u of hit) { let x = u.x; const n = u.side === 'n' ? 2 : 3; while (u.x - x < n && x > 0 && Core.terr(S, x - 1, u.y).cost < 9 && !Core.at(S, x - 1, u.y)) x--; const path = []; for (let i = u.x; i >= x; i--) path.push({ x: i, y: u.y }); if (path.length > 1) { u.x = x; ev.push({ t: 'move', id: u.id, path }); ev.push(...tread(S, path.slice(-1))); } if (u.side === 'p') { const d = Math.min(u.hp - 1, Math.round(u.mhp * 0.1)); u.hp -= d; ev.push({ t: 'pop', id: u.id, text: '눈부심 ' + d, c: '#FFE9A8' }); } } if (Kit.once(S, 'beam')) ev.push(...Kit.talk('탤리: 거기 서 계시면 눈 버려요! 다들 아시잖아요!\n뉴트: 알아요. 매일 밤 봤어요.')); } }
          const P = Kit.ours(S), n = c => P.filter(u => Math.abs(u.y - c) <= 1 && u.x < t.x).length + (c === 5 ? 0.5 : 0); let b = 5; for (let c = 1; c < 10; c++) if (n(c) > n(b)) b = c; S.band = b; return ev;
        },
        marks: S => { const t = Kit.get(S, 'tally'); return S.how || !t ? [] : BAND(S.band).flatMap(y => Array.from({ length: t.x }, (_, x) => ({ kind: 'warn', x, y }))).filter(m => m.y >= 0 && m.y < S.h); } },
      { // 밭: 지나간 칸의 싹이 눕는다
        moved: (S, u, p) => u.side === 'p' && p ? tread(S, p) : [],
        hud: S => [{ k: '누운 싹', v: S.trod + '칸' }] },
      { // 징발대: 서명을 받은 명령서대로 곧장 걸어온다
        turn: (S, k) => { const w = { 2: 0, 4: 1, 6: 2, 8: 3 }[S.turn]; if (w == null || S.how || (S.diff === 'story' && w === 3)) return []; const u = k.spawn(S, 'levy' + w, 'guardman', 'sandpiper', 'n', 0, LINE[w], { name: '징발대', hpK: 2 }); S.levy.push(u); return [{ t: 'look', id: u.id }, ...Kit.talk(['*징발대장: 제211호. 접수와 동시에 효력. 곧장 갑니다.\n리드: 누가 오라고 했습니까.\n*징발대장: 사령관님이요. 여기 서명이 있습니다.\n리드: …옆에 가서 직접 멈춰야겠습니다. 길은 있는데 밭으로 가네요.', '*징발대장: 제211호. 둘째 조입니다. 곧장 갑니다.', '*징발대장: 제211호. 셋째 조입니다. 앞 조가 왜 섰는지는 못 들었습니다.', '*징발대장: 제211호. 마지막 조입니다.'][w])]; },
        before: S => { const ev = [], t = Kit.get(S, 'tally'); for (const u of S.levy) { if (u.gone || u.off || u.hp <= 0 || S.how) continue; const p = [{ x: u.x, y: u.y }]; let x = u.x, y = u.y; for (let i = 0; i < 3; i++) { const nx = x < 14 ? x + 1 : x, ny = x < 14 ? y : y + Math.sign(5 - y); if (nx === x && ny === y || Core.at(S, nx, ny) || Core.terr(S, nx, ny).cost >= 9) break; x = nx; y = ny; p.push({ x, y }); } if (p.length > 1) { u.x = x; u.y = y; ev.push({ t: 'move', id: u.id, path: p }, ...tread(S, p)); } if (Core.dist(u, t) <= 2) { u.off = u.gone = 1; S.chain = (S.chain || 0) + 1; t.hp = Math.max(1, t.hp - Math.round(t.mhp * 0.08)); ev.push({ t: 'sound', id: 'clank' }, { t: 'pop', id: 'tally', text: '사슬', c: '#FF9C86' }, { t: 'leave', id: u.id }); if (S.said.length) { S.said.pop(); ev.push({ t: 'note', text: '말 하나가 끊겼다' }); } ev.push(...Kit.talk(S.chain === 1 ? '탤리(shout): 이거 거는 거예요? 얘기하는 중에요?\n리드: 풀어. 지금 풀어!' : '탤리: 또요.')); } } return ev; },
        menu: (S, u) => S.levy.some(v => !v.gone && !v.off && v.hp > 0 && Core.dist(u, v) <= 1) ? [{ id: 'halt', label: '징발대를 멈춘다', desc: '명령서를 거두고 돌려보낸다', ico: 'stop' }] : [],
        act: (S, u, id) => { if (id !== 'halt') return null; const v = S.levy.find(v => !v.gone && !v.off && v.hp > 0 && Core.dist(u, v) <= 1); v.off = v.gone = 1; S.crewN++; return [{ t: 'sound', id: 'page' }, { t: 'leave', id: v.id }, ...Kit.talk(u.id === 'reed' ? (Kit.once(S, 'haltR') ? '리드: 멈추십시오. 제가 서명한 사람입니다.\n*징발대장: 그래서 가던 중입니다.\n리드: 그럼 제가 거두겠습니다. 종이 주세요.' : '리드: 이것도 주세요.') : u.id === 'echo' ? '에코: 돌아가. 말로 하는 중이야.\n*징발대장: 명령서에 그런 칸이 없습니다만.\n에코: 내가 방금 만들었어.' : Kit.once(S, 'halt') ? '*징발대장: 비키십시오. 서명이 있습니다.\n플린트: 서명한 사람 저기 있어. 가서 다시 받아 와.' : '')]; } },
      { // 말 걸기: 한 턴에 한 사람. 그 턴에 등대를 쏘았으면 듣지 않는다
        menu: (S, u) => { const t = Kit.get(S, 'tally'); return SAY[u.id] && !S.said.includes(u.id) && !S.saidAll.includes(u.id) && S.sayT !== S.turn && S.shotT !== S.turn && Core.dist(u, t) <= 2 ? [{ id: 'say35', label: '탤리에게 말을 건다', desc: `${S.said.length + 1} / 5. 한 턴에 한 사람`, ico: 'candle' }] : []; },
        init: S => { S.saidAll = []; },
        act: (S, u, id) => { if (id !== 'say35') return null; S.said.push(u.id); S.saidAll.push(u.id); S.sayT = S.turn; if (S.said.length >= 5) S.how = 'talk'; return Kit.talk(SAY[u.id]); },
        fought: (S, res) => { const t = Kit.get(S, 'tally'), ev = []; if (res.steps.some(s => s.d === 'tally' && Kit.get(S, s.a).side === 'p' && s.a === res.steps[0].a)) { S.shotT = S.turn; if (Kit.once(S, 'shot')) ev.push(...Kit.talk('탤리: …쏘셨네요. 그럼 저도 숫자로 할게요.')); } if (!S.how && t.hp <= t.mhp * 0.5) { S.how = 'force'; ev.push(...Kit.talk('리드: 사격 중지. 됐어. 그만.\n탤리(down): 비컨. 앉아. 괜찮아. 앉자.')); } return ev; },
        hud: S => [{ k: '건넨 말', v: `${S.said.length}/5` }],
        check: S => { if (!S.how && S.turn > 13) S.how = 'late'; return S.how ? { win: 1 } : null; } },
    ],
    intro: `
에코: 불빛이 쓸고 갈 줄이 보여. 한 턴 먼저.
플린트: 그럼 밭으로 피하면 되네.
리드: 밭을 밟으면 가을까지 비어. 세 칸이면 한 집이 한 달을 굶어요. …한 달을 굶습니다.
에코: 가까이 가서 말해. 너만 말고. 한 턴에 한 사람씩.`,
    on: { 2: `탤리: 저 여기서 태어났어요! 불도 제가 켰고요! 어제까지 이천사백 일이에요!\n콜트: 확인. …아니, 저도 알아요.` },
    goal: ['다섯 사람이 탤리에게 말을 건다. 또는 등대의 HP를 절반으로 줄인다', '불빛이 쓸 줄에 서 있으면 세 칸 밀려난다. 밭을 지나가면 싹이 눕는다. 징발대가 등대에 닿으면 말이 하나 끊긴다. 옆에 가서 멈출 수 있다'],
    result: S => ({ parts: ({ talk: 4, late: 1 }[S.how] || 0) + (S.trod <= 6 ? 3 : S.trod <= 14 ? 1 : 0), note: `누운 싹 ${S.trod}칸`, flags: { how35: S.how, trod: S.trod, trodline: S.trod <= 6 ? '싹은 거의 서 있었다. 발자국 몇 개가 고랑을 피해서 나 있었다. 탤리는 그 발자국의 폭을 보고 누구 것인지 알았다.' : S.trod <= 16 ? `싹이 ${Data.hangul(S.trod)} 칸 누워 있었다. 탤리는 하나를 손으로 일으켜 보았다. 놓으니까 도로 누웠다.` : '밭에 길이 여러 갈래 나 있었다. 탤리는 세지 않았다. 셀 수 있는 사람이 세지 않았다.' } }),
  },
});
function tread(S, p) { const cells = []; for (const c of p) if (S.terr[c.y][c.x] === 'b') { S.terr[c.y][c.x] = '_'; S.trod++; cells.push({ x: c.x, y: c.y }); } if (!cells.length) return []; const ev = [{ t: 'terr', cells }]; if (Kit.once(S, 'tread')) ev.push(...Kit.talk('에코: 밟았어.\n리드: …알아.')); return ev; }
}
