// 물길 49화 「체이스」: 폭이 다섯 칸인 둑 위의 결투. 체이스가 묻고 리드가 대답한다. 아는 척하지 않는 대답만 닿는다
{
const near3 = (a, b) => Core.dist(a, b) <= 3;
const QS = f => [
  { q: '*체이스: 하나만 묻자. 네가 멈추면 저쪽도 멈추나?', a: [
    ['"멈춘다. 약속했어."', 0, '리드: 멈춘다. 약속했어.\n*체이스: 네 약속 말고 저쪽 말이야. 아는 척하지 마.\n에코: …방금 건 나도 못 믿겠어.'],
    ['"모른다."', 1, '리드: 몰라.\n*체이스: 뭐?\n리드: 모른다고. 나도 매일 그게 궁금해.\n*체이스: …그런 대답이 어디 있어.'],
    ['"네가 안 멈추니까 그렇지."', 0, '리드: 네가 안 멈추니까 저쪽도 안 멈추는 거잖아!\n*체이스: 그래. 다 내 탓이지. 그건 나도 알아.']] },
  { q: '*체이스: 둑의 물이 내려가면 캐피털에 불이 꺼져. 네가 꺼도 되는 불이야?', a: [
    ['"안 꺼져."', 0, '리드: 안 꺼져.\n*체이스: 발전소 보고서를 내가 읽었어. 너는 안 읽었지. 안 그래?'],
    ['"고원은 늘 꺼져 있었어."', 0, '리드: 고원은 백 년 동안 꺼져 있었어.\n*체이스: 맞는 말이야. 맞는 말로 이기려고 하지 마.'],
    ['"사흘 꺼진대. 사흘은 춥겠지."', 1, '리드: 사흘 꺼진대. 탤리 씨가 세 번 계산했어. 사흘은 춥겠지.\n*체이스: 그걸 알고도 연다고.\n리드: 응. 그래서 담요를 모으고 있어. 올리가.\n*체이스: …몇 장이나.\n리드: 모자라.']] },
  { q: '*체이스: 저쪽이 약속을 안 지키면. 그때는 누가 책임져?', a: [
    ['"내가 다 질게."', 0, '리드: 내가 다 질게.\n*체이스: 너 혼자? 그거 웨이트 총장님이 하던 말이야.'],
    ['"그건 총장이 알겠지."', 0, '리드: 그건 참모총장이 알겠지.\n*체이스: 지금 참모총장이 나야. 나는 모르겠다고.'],
    ['"못 져. 그때도 여기 있을게."', 1, '리드: 책임은 못 져. 사람이 질 수 있는 크기가 아니잖아. 그때도 여기 있을게.\n*체이스: …여기?\n리드: 여기. 둑 위에. 나는 다른 데 갈 데도 없어.']] },
  { q: '*체이스: 너 왜 나를 안 쏴? 여섯 번은 쏠 수 있었어.', a: [
    ['"너도 한 시간 셌잖아."', 1, '리드: 너도 한 시간 셌잖아. 소금 폭풍 때.\n*체이스: …누가 그래.\n퀼: 적지는 않았습니다. 말은 했습니다.'],
    ['"너한테 배운 거야. 안 쏘는 거."', 0, '리드: 너한테 배운 거야.\n*체이스: 나는 그런 거 가르친 적 없어. 나 좋은 사람 만들지 마.'],
    ['"총알이 아까워서."', 0, '리드: 총알이 아까워서.\n*체이스: 웃기지 마. 지금은 웃기지 마.']] },
  ...(f.bridge === 'with' ? [{ q: '*체이스: 다리 건널 때. 네가 뭐라고 했는지 기억나?', a: [
    ['"먼저 가라고 했지."', 0, '리드: 먼저 가라고 했지.\n*체이스: …그 말은 하지 마. 그 말만은 하지 마.'],
    ['"왼발부터. 네 왼발."', 1, '리드: 왼발부터야. 네 왼발.\n*체이스: 재미없는 녀석.\n리드: 열두 해째야.\n에코: 둘 다 발이 맞아 있어. 지금도.'],
    ['"기억 안 나."', 0, '리드: 기억 안 나.\n*체이스: 거짓말이네. 너 거짓말할 때 코 만지잖아.']] }] : []),
];
const LET = ['퀼: 셋째 편지입니다. "리드에게. 오늘 이겼다. 이긴 얘기를 할 사람이"\n*체이스: 읽지 마!', '퀼: 열여덟째 편지입니다. "리드에게. 폭풍이 그친 줄 알았는데"\n*체이스: 퀼. 그건 규정 위반이야.\n퀼: 예. 처음입니다.', '퀼: 스물일곱째 편지입니다. "리드에게. 콩은 백예순여덟 알이었다. 네가"\n*체이스: …거기까지밖에 못 썼어.'];
Kit.add('w49', {
  title: '체이스', en: 'Chase', when: '조약 99년 12월', where: '버라지 위', thumb: 'dam_top',
  mood: { before: 'elegy', after: 'elegy', prep: 'mock' },
  before: `
= 조약 99년 12월 20일 : 맑음. 둑 위에 한 사람 있음. 점심은 안 먹은 것 같음. // 운하 라디오. 이름은 부르지 않음
~ dam_top 0 0 1.05 4 0 1.12
빅타이드가 터지고 나서 참모총장은 병사들을 집으로 보냈다. 그리고 버라지의 마지막 문을 잠그고 열쇠를 목에 걸었다. 그 문이 안 열리면 물은 운하로 들어오지 않는다. 둑 위에는 프리깃이 한 대 서 있었다. 열하루째였다.

서른한 살의 참모총장이었다. 총장이 된 지 여덟 달이었다. 지휘할 사람이 없는 총장이었다.
---
[퀼 l, 리드 r]
퀼이 등대로 찾아왔다. 상자 하나를 들고 있었다. 기록실의 상자였고, 이번에는 비어 있지 않았다.

퀼: 서른한 통입니다. 부치지 않은 편지는 기록하지 않습니다만.
리드: 왜 저한테 주세요?
퀼: 받는 분이십니다.

상자 안의 봉투에는 모두 같은 이름이 적혀 있었다. 풀로 붙인 것은 한 통도 없었다.
---
[]
<<letter 첫째. 조약 87년 5월, 육군 병원
리드에게
잘 지내냐. 나는
>>
<<letter 일곱째. 조약 89년 3월
리드에게
오늘 훈장을 받았다. 네가 나한테 물었을 때 내가 바로
>>
<<letter 열두째. 조약 89년 6월
리드에게
#if bridge=with
왼발부터라고 한 게 너였는지 나였는지
#else
모의전은 내가 진 걸로 하자. 사실 그날도
#end
>>
<<letter 스물넷째. 조약 96년 1월
반역자에게
리드에게
>>
<<letter 서른한째. 지난주
리드에게
네가 들은 건
>>
---
[에코 l, 리드 r]
리드는 서른한 통을 다 읽었다. 읽는 데 삼 분이 걸렸다. 전부 첫 줄에서 멈추어 있었기 때문이다. 열두 해 동안 쓴 편지인데 다 합쳐도 한 장이 안 되었다.

에코: 뭐래.
리드: 잘 지내냐고.
에코: 그거 물어보는 데 서른한 통이야?
리드: 응. 대답하러 가자.

플로버는 둑까지 하루가 걸렸다. 에코가 옆에서 걸었고 퀼이 뒤에서 걸었다. 아무도 뛰지 않았다.`,
  after: `
#if chaseLive=yes
~ dam_top 4 0 1.12 0 0 1.05 night
[체이스:down l, 리드 r]
프리깃의 엔진이 꺼졌다. 체이스가 내려와서 둑의 가장자리에 앉았다. 왼쪽은 바다였고 오른쪽은 바다였던 데였다. 리드가 옆에 앉았다. 둘 사이에 한 사람 자리가 비었다.

체이스(down): 그날. 네가 들은 거.
리드: 응.
체이스(down): '먼저 가'가 아니야.
---
물결이 둑을 세 번 쳤다.

체이스(down): '나 먼저 간다'였어. 나, 너 두고 뛰었어.
---
^ w49a wide 50 50 1.04
리드는 한참 있다가 입을 열었다.

리드: 그 덕에 길이 비었어.
체이스(down): …뭐?
리드: 노란 선은 한 대 폭이야. 네가 뛰어서 길이 비었어. 나는 그 길로 뛰었고. 나는 네 덕에 살았어. 네가 뛰어서.
---
[]
체이스는 아무 말도 하지 않았다. 리드도 하지 않았다. 해가 뜰 때까지 그러고 있었다. 퀼은 계단에 앉아 연필을 들고 있었다. 한 자도 적지 않았다.
---
~ dam_dawn 0 0 1.05 4 0 1.12
[에코 l, 체이스 r]
에코: 체이스 스털링.

에코는 이 이름을 여섯 달 동안 소리 내어 읽은 적이 있다. 죽은 사람들 사이의 아홉째 줄이었다. 이번에는 끝이 올라갔다. 부르는 소리였다.

에코: 밥 먹어. 리드도.

체이스가 일어났다. 주머니에서 분필을 꺼내 플로버의 가슴에 동그라미를 그렸다. 옛날 동그라미가 있던 자리였다.

체이스: 모의전. 네가 이겼어, 리드.
리드: 방금 뭐라고 했어?
체이스: 못 들었으면 됐어.
---
^ w49b wide 50 50 1.03
[]
열쇠는 손바닥만 했다. 백 년 가까이 쓴 것이라 이가 닳아 있었다. 체이스는 그것을 목에서 벗어 리드에게 주었다. 끈이 따뜻했다.
#else
~ dam_wall_night 0 0 1.05 4 0 1.12 night
[퀼 l, 리드 r]
프리깃은 둑 위에 주저앉았다. 체이스는 제 발로 걸어 내려가 수문의 기계실로 들어갔다. 안에서 문을 잠갔다. 싸움 통에 권양기의 줄이 끊어졌다. 이제 그 문은 기계실 안에서 손으로 돌려야만 열린다. 문이 열리면 기계실은 물에 잠긴다.

퀼은 하루 세 번 국을 문 앞에 놓았다. 그릇은 비어서 나왔다. 아흐레째 되는 날 문 밑으로 봉투가 하나 나왔다. 풀로 붙어 있었다.
---
<<letter 서른두째
리드에게
네가 들은 건 '먼저 가'가 아니야. '나 먼저 간다'였어. 나, 너 두고 뛰었어.
여기까지 쓰는 데 열두 해 걸렸다. 쓰고 나니 두 줄이네.
**문은 내가 연다. 31일 자정이라고 했지. 이번에는 안 뛴다.**
열쇠는 밖에서는 이제 쓸모없다. 가지고 있어. 네가 이겼으니까.
~ 체이스
>>

봉투 안에 열쇠와 분필 토막이 들어 있었다.
---
^ w49c wide 50 50 1.04
[리드:down l]
리드는 문에 등을 대고 앉았다. 쇠가 차가웠다.

리드(down): 그 덕에 길이 비었어. 노란 선은 한 대 폭이잖아. 네가 뛰어서 길이 비었고, 나는 그 길로 뛰었어. 나는 네 덕에 살았어.

안에서는 대답이 없었다. 리드는 해가 뜰 때까지 앉아 있었다. 문의 저쪽에도 누가 등을 대고 앉은 것 같았다. 쇠의 그쪽만 조금 덜 차가웠다.
---
~ dam_dawn 0 0 1.05 4 0 1.12
[에코 l, 퀼 r]
에코: 체이스 스털링. 밥 먹어.

에코는 이 이름을 죽은 사람들 사이에 넣어 읽은 적이 있다. 이번에는 끝이 올라갔다. 부르는 소리였다. 퀼이 국을 놓았다. 그릇이 안으로 들어갔다가 비어서 나왔다. 그릇 바닥에 분필로 그린 동그라미가 있었다.
#end`,
  battle: {
    look: 'dam', ground: 'gw49', base: '=', music: 'elegy', item: 'chalk', soft: 1, dmg: 0.8,
    map: [
      'WWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWW',
      '====================',
      '=1==================',
      '11==================',
      '=1==================',
      '====================',
      'vvvvvvvvvvvvvvvvvvvv',
      'vvvvvvvvvvvvvvvvvvvv',
      'vvvvvvvvvvvvvvvvvvvv'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'quill'], n: 3, only: ['reed', 'echo', 'quill'] },
    foes: [['frigate', 'chase', [14, 4], { id: 'chase', name: '체이스', boss: 1, lock: 'reed', hpK: 2.6, up: { hp: 3, arm: 3, mob: 4, wpn: 3 } }]],
    props: [{ img: 'streetlamp', x: 5, y: 2 }, { img: 'streetlamp', x: 11, y: 2 }, { img: 'streetlamp', x: 17, y: 2 }],
    setup(S) { S.qs = QS(S.save.flags); S.qi = 0; S.nextAsk = 2; S.heart = 0; S.ask = 0; S.need = 4; S.sea = null; S.letters = 0; S.shot = 0; const c = Kit.get(S, 'echo'); if (c) c.x = 1, c.y = 3; },
    rules: [
      { // 묻고 대답하기
        turn: S => { const c = Kit.get(S, 'chase'); if (!c || !Core.alive(c)) return []; S.shot = 0; c.tag = `마음 ${S.heart}/${S.need}`; if (S.turn < S.nextAsk || S.qi >= S.qs.length || S.ask) return []; S.ask = 1; S.hint = 0; return [{ t: 'look', id: 'chase' }, ...Kit.talk(S.qs[S.qi].q)]; },
        menu: (S, u) => { const c = Kit.get(S, 'chase'), out = []; if (!S.ask || !c) return out; if (u.id === 'reed' && near3(u, c) && !S.shot) S.qs[S.qi].a.forEach((a, i) => out.push({ id: 'ans:' + i, label: a[0], desc: S.hint && !a[1] ? '에코: 그 말은 안 닿아' : S.hint ? '에코: 그건 진짜야' : '체이스에게 대답한다', ico: 'candle' })); if (u.id === 'echo' && Core.dist(u, c) <= 5 && !S.hint) out.push({ id: 'ear', label: '숨소리를 듣는다', desc: '어떤 대답이 닿을지 짐작한다', ico: 'mic' }); return out; },
        act: (S, u, id) => { const c = Kit.get(S, 'chase'); if (id === 'ear') { S.hint = 1; return [{ t: 'pop', id: 'chase', text: '숨이 짧다', c: '#CFE3FF' }, ...(Kit.once(S, 'ear') ? Kit.talk('에코: 이기려고 묻는 게 아니야. 진짜로 궁금해서 묻는 거야. 아는 척하면 안 돼.') : [])]; } if (!id.startsWith('ans:')) return null;
          const a = S.qs[S.qi].a[+id.slice(4)], ev = Kit.talk(a[2]); if (a[1]) { S.heart++; S.qi++; S.ask = 0; S.nextAsk = S.turn + 2; Core.addWill(c, -6); c.tag = `마음 ${S.heart}/${S.need}`; ev.push({ t: 'pop', id: 'chase', text: '흔들린다', c: '#BFE8C8' }); } else { S.flags.wrong = (S.flags.wrong || 0) + 1; Core.addWill(c, 8); ev.push({ t: 'pop', id: 'chase', text: '투지 +8', c: '#F2B8A0' }); if (S.qs.length - S.qi > S.need - S.heart) { S.qi++; S.ask = 0; S.nextAsk = S.turn + 2; } } return ev; },
        fought: (S, res) => { const a = Kit.get(S, res.steps[0] && res.steps[0].a); if (a && a.side === 'p' && a.id !== 'chase') { S.shot = 1; if (Kit.once(S, 'shot')) return Kit.talk('에코: 쏘고 나서 하는 말은 안 들려. 이번 턴은 틀렸어.'.replace('이번 턴은 틀렸어', '지금은 틀렸어')); } return []; },
        marks: S => { const c = Kit.get(S, 'chase'); return S.ask && c && Core.alive(c) ? [{ kind: 'zone', x: c.x, y: c.y, r: 3 }] : []; },
        hud: S => [{ k: '체이스의 마음', v: `${S.heart}/${S.need}` }, { k: '해 뜰 때까지', v: Math.max(0, 14 - S.turn) }],
        check: S => { const c = Kit.get(S, 'chase'), e = Kit.get(S, 'echo'), end = v => { S.flags.chaseLive = v; return { win: 1 }; }; if (e && e.hp <= 0) return { lose: '에코가 쓰러졌다' }; if (S.heart >= S.need) return end('yes'); if (!c || c.hp <= c.mhp * 0.25 || S.turn > 13) return end('no'); return null; } },
      { // 퀼이 편지를 읽는다
        menu: (S, u) => { const c = Kit.get(S, 'chase'); return u.id === 'quill' && c && Core.dist(u, c) <= 4 && S.letters < 3 ? [{ id: 'letter', label: '편지를 소리 내어 읽는다', desc: `남은 편지 ${3 - S.letters}통. 체이스가 한 차례 멈춘다`, ico: 't_paper' }] : []; },
        act: (S, u, id) => { if (id !== 'letter') return null; const c = Kit.get(S, 'chase'); c.stun = 1; c.stunWord = '편지를 듣는다'; return Kit.talk(LET[S.letters++]); } },
      { // 물결: 한 차례 먼저 보인다. 맞으면 빈 땅 쪽으로 밀린다
        turn: S => { const ev = []; if (S.sea) { ev.push({ t: 'sound', id: 'water' }, { t: 'shake' }); for (const u of S.units) { if (!Core.alive(u) || u.still || !S.sea.includes(u.x)) continue; const from = { x: u.x, y: u.y }; for (let i = 0; i < 2; i++) if (u.y < 6 && !Core.at(S, u.x, u.y + 1)) u.y++; const d = Math.min(u.hp - 1, Math.round(u.mhp * { story: 0.04, normal: 0.07, hard: 0.1 }[S.diff])); u.hp -= d; ev.push({ t: 'shift', id: u.id, from, dmg: d }); } } if (S.turn % 2 === 0) { const t = Kit.get(S, S.turn % 4 ? 'reed' : 'chase'), x = Math.max(1, Math.min(18, t.x + Math.floor(S.r() * 3) - 1)); S.sea = [x - 1, x, x + 1]; if (Kit.once(S, 'sea')) ev.push(...Kit.talk('퀼: 큰 물결이 옵니다. 줄 친 데에서 비키십시오.')); } else S.sea = null; return ev; },
        marks: S => S.sea ? S.sea.flatMap(x => [2, 3, 4, 5, 6].map(y => ({ kind: 'warn', x, y }))) : [] },
    ],
    on: {
      9: `
*체이스: 너는 왜 화를 안 내. 나 같으면 벌써 냈어.
리드: 추워서.`,
      12: `
퀼: 동쪽이 밝습니다. 곧 해가 뜹니다.`,
    },
    intro: `
*체이스: 거기 서. 위트록.
리드: 편지 받았어.
*체이스: …퀼.
퀼: 부쳤습니다. 우표는 제가 샀습니다.
*체이스: 이번엔 내가 먼저야. 안 그래?
에코: 걔 엔진 소리, 떨려. 추워서 떠는 소리 아니야.`,
    goal: S => ['체이스의 물음에 대답해서 마음을 네 번 흔든다', '리드가 세 칸 안에 있어야 말이 들린다. 우리가 먼저 공격한 차례에는 대답할 수 없다. 에코는 숨소리를 듣고, 퀼은 편지를 읽는다. 체이스의 HP가 25%가 되거나 해가 뜨면 말은 끝난다'],
    result: S => ({ parts: S.flags.chaseLive === 'yes' ? 7 : 3, note: S.flags.chaseLive === 'yes' ? `틀린 대답 ${S.flags.wrong || 0}번` : '말이 끝나기 전에 끝났다', dead: S.flags.chaseLive === 'yes' ? [] : ['chase'], flags: { chaseLive: S.flags.chaseLive || 'no' } }),
    outro: S => S.flags.chaseLive === 'yes' ? `
*체이스: …그만하자.
리드: 응.
*체이스: 나 내려갈게. 잠깐만. 잠깐만 있다가.` : `
*체이스: 졌네. 또 졌어.
리드: 체이스! 거기서 내려와!
*체이스: 안 뛰어. 이번에는 안 뛰어.`,
  },
});
}
