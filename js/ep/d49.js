// 둑 49화 「겨누는 사람」: 체이스의 부대는 거울이다. 우리가 움직이면 반대편에서 똑같이 움직인다. 에코에게는 거울이 없다
{
const W = 20, WIRE = [['w1', '첫째 연결선', 16, 2], ['w2', '둘째 연결선', 16, 8], ['w3', '셋째 연결선', 18, 4], ['w4', '넷째 연결선', 18, 6]], sec = S => Math.max(0, S.max - (S.turn - 1) * 4);
const SAID = ['*체이스: "이번만." 96년 1월. 누가 한 말이지?\n에코: …리드.', '*체이스: "확인이 끝날 때까지다." 99년 4월, 의사당 계단에서. 나도 거기 있었어.', '*체이스: "의회는 그 숫자를 모른다. 사령부는 안다." 좋은 말이야. 그래서 의회를 안 불렀어. 안 그래?', '*체이스: "구별할 시간이 없었다." 98년 8월. 그래서 시간을 만들어 주는 거야. 사십 초.', '*체이스: "필요한 일이다." 이건 날짜를 못 고르겠더라. 너무 많아서.', '*체이스: "겨누기만 하는 것은 몰라도." 밑줄 그어 놨어. 두 번.'];
const live = S => S.wire.filter(w => !w.off), mirOf = (S, id) => S.units.find(u => u.mir === id && u.hp > 0 && !u.gone);
Kit.add('d49', {
  title: '겨누는 사람', en: 'The Man Who Aims', when: '조약 99년 12월', where: '빅타이드 포대', thumb: 'bigtide_gun',
  mood: { before: 'elegy', after: 'elegy', prep: 'final' },
  before: `
= 조약 99년 12월 20일 : 새해에도 국경은 안전함. // 어떻게 안전한지는 적지 말라고 함. 적음
~ hq_office 0 0 1.05 4 0 1.12
[퀼 l, 리드 r]
퀼이 회의록을 한 권 가져왔다. 지난 한 해 치였다. 연필로 밑줄이 그어져 있었다. 부사령관의 연필이었다.

<<paper 사령부 회의록. 발췌
1월 | 사령관: 필요한 일이다.
4월 | 사령관: 확인이 끝날 때까지다.
8월 | 사령관: 쏘는 것은 안 된다.
8월 | 부사령관: 겨누는 건.
8월 | 사령관: **겨누기만 하는 것은 몰라도.**
~ 마지막 줄 밑줄 두 번
>>

퀼: 기록상으로는 사령관님의 말입니다. 부사령관님은 오늘 아침에 이 말대로 하러 가셨습니다.
---
~ bigtide_gun 0 0 1.05 4 0 1.12
빅타이드는 삼 년 전부터 바다 쪽을 보고 있었다. 그날 정오에 돌아가기 시작했다. 포신이 길어서 도는 데 네 시간이 걸린다. 끝에 가면 국경을 전부 겨누게 된다. 센트리의 눈이 거기에 붙는다.

[]
<<card 빅타이드 자동 조준 계획. 체이스 스털링
쏘는 사람 | 없음
겨누는 사람 | 없음
망설이는 시간 | ~~40분~~ **40초**
~ 이제 아무도 늦지 않는다
>>
---
~ hq_office 4 0 1.12 0 0 1.05
[에코 l, 리드 r]
리드: 저 도면에 서명한 적 없다.
에코: 서명은 안 했지. 말은 했잖아.

사령관은 밑줄을 한참 보았다. 지우개는 책상에 없었다.

퀼: 드릴 말씀이 하나 더 있습니다. 부사령관님의 전술은 사령관님과 같습니다. 누가 누구에게 배웠는지는 기록이 갈립니다.
에코: 똑같으면 못 이겨?
퀼: 똑같이 움직이는 한은 그렇습니다.

에코는 신발 끈을 묶었다. 왼쪽이 끝나고 오른쪽을 묶으면서 말했다.

에코: 저쪽에는 나 같은 사람이 없네.`,
  after: `
~ bigtide_gun 0 0 1.05 4 0 1.12 dusk
[퀼 l, 체이스 r]
프리깃은 한쪽 날개로 서 있었다. 체이스는 포대의 조종대로 걸어갔다. 쇠로 된 손잡이가 하나 있었다. 잡고 있는 동안에는 포가 겨누고, 놓으면 내려온다. 체이스는 그것을 잡고 있었다.

퀼: 기록에 없는 말을 하겠습니다. 부사령관님은 그날 도망치셨습니다.
체이스: …
퀼: 그리고 그 뒤로 한 번도 도망치지 않으셨습니다. 한 번쯤은 하셔도 됩니다.
---
[체이스:down l, 리드 r]
체이스(down): 그날 네가 들은 거 말이야. '먼저 가'가 아니야.
리드: …
체이스(down): '나 먼저 간다'였어. 나, 너 두고 뛰었어. 그래서 다시는 안 뛰려고 했어.
#if chaseLive=yes
---
리드: 다리에서 네가 셋까지 셌지.
체이스(down): …왼발부터.
리드: 네 왼발.

체이스가 웃었는지 숨을 쉬었는지 알 수 없었다. 손가락이 하나씩 펴졌다. 새끼손가락이 먼저였다. 다섯 개가 다 펴지는 데 오래 걸렸다.

^ d49a wide 50 50 1.03
포신이 내려왔다. 천천히 내려와서 땅에 닿았다. 체이스는 조종대에서 한 걸음 물러섰다. 그러고 한 걸음 더 물러섰다.

체이스: 뛰는 거 아니야. 걷는 거야.
에코: 알아. 세고 있어.
---
[퀼 l, 체이스 r]
퀼은 상자를 내밀었다. 부치지 않은 편지가 서른한 통 들어 있었다. 받는 사람은 모두 리드였다.

퀼: 이건 직접 부치시는 게 좋겠습니다.
체이스: 바로 옆에 있는데 우표가 왜 필요해. …안 그래?
#else
---
리드: 손을 떼라.
체이스(down): 못 떼. 떼면 뛰는 거 같아서.
리드: 명령이다.
체이스(down): 응. 알아. 그런데 이건 네가 한 말이잖아.

^ d49b wide 50 50 1.03
체이스의 옆구리에서 장갑으로 피가 번졌다. 프리깃이 쓰러질 때 다친 것이었다. 아무 말도 하지 않고 서 있었다. 포신은 국경을 겨누고 있었다. 해가 다 질 때까지 겨누고 있었다.

그러다가 천천히 내려왔다.
---
[퀼:down l, 에코 r]
퀼이 손가락을 하나씩 폈다. 다섯 개를 다 펴는 데 오래 걸렸다. 퀼은 시각을 적지 않았다. 스물다섯 해 동안 처음이었다.

에코: 체이스 스털링. 서른넷.
퀼(down): 서른넷입니다. 확인했습니다.
---
[퀼 l, 리드:down r]
퀼은 상자를 내밀었다. 부치지 않은 편지가 서른한 통 들어 있었다. 받는 사람은 모두 리드였다. 전부 첫 줄에서 멈춰 있었다. 서른한째 편지는 이랬다. "리드에게. 네가 들은 건"
#end
---
~ radar 0 0 1.05 4 0 1.12 night
[슬론 l, 리드 r]
빅타이드는 섰다. 센트리는 서지 않았다. 심장 넷을 물고 있었고, 전선이 이미 국경까지 깔려 있었다. 밤에 슬론이 종이를 한 장 가져왔다. 기계가 스스로 찍은 것이었다.

<<verdict 센트리. 예정 판단
날짜 | 조약 99년 12월 31일 24시 00분
사유 | 조약이 끝남. 조약이 없는 상태는 **전쟁**
확인 | 23시 59분 20초부터 40초
이상이 있으면 | 전 국경 발사
>>

슬론: 열하루 남았습니다.

난로 위에서 주전자가 끓었다. 아무도 내려놓지 않았다. 사령관은 종이의 위아래를 뒤집어 보았다. 끄는 방법은 적혀 있지 않았다. 명령한 사람의 칸에 이름이 하나 있었다. 리드 위트록이었다.`,
  battle: {
    look: 'dusk', ground: 'gd49', base: ',', music: 'final', item: 'letter31',
    map: [
      '##,,,,,,,,,,,,,,,,##',
      '#,,,,,,,h,,h,,,,,,,#',
      ',,,1,,,,,,,,,,,,,,,,',
      ',,,,,hh,,,,,,hh,,,,,',
      ',1,,,,,,,RR,,,,,,,,,',
      ',,1,,,,,,,,,,,,,,,,,',
      ',1,,,,,,,RR,,,,,,,,,',
      ',,,,,hh,,,,,,hh,,,,,',
      ',,,1,,,,,,,,,,,,,,,,',
      '#,,,,,,,h,,h,,,,,,,#',
      '##,,,,,,,,,,,,,,,,##'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo'], pick: ['ember', 'newt', 'lexi', 'lefty', 'sloane', 'paige'], not: ['chase'], n: 5 },
    foes: [],
    props: [{ img: 'bollard', x: 9, y: 0 }, { img: 'bollard', x: 10, y: 0 }],
    preload: ['bigtide'],
    setup(S, k) {
      const mine = S.units.filter(u => u.side === 'p'), P = { reed: [2, 5], echo: [1, 6] }, Q = [[1, 4], [4, 3], [4, 7]]; let i = 0; for (const u of mine) [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.max = 40 + (S.save.flags.gunheart === 'yes' ? 8 : 0) + (S.diff === 'story' ? 8 : 0); S.brake = 4; S.wire = WIRE.map(([id, n, x, y]) => ({ id, n, x, y, bx: W - 1 - x, off: 0 })); S.said = 0; const ec = Kit.get(S, 'echo'); ec.unseen = 1; ec.tag = '거울 없음'; ec.tagC = '#FFE9A8';
      const g = k.spawn(S, 'big', 'none', 'gun_big', 'n', 19, 5, { hpK: 1 }); g.x = 19; g.y = 5; g.calm = 1; g.name = '빅타이드'; g.tag = '도는 중'; g.tagC = '#FF9C86'; g.prop = 'bigtide';
      let n = 0; for (const u of mine) { if (u.id === 'echo') continue; const b = u.id === 'reed', x = W - 1 - u.x, f = k.foe(S, b ? ['frigate', 'chase', [x, u.y], { id: 'chase2', name: '체이스', boss: 1, key: 1, ai: 'hold', hpK: { story: 2.4, normal: 3.5, hard: 4 }[S.diff] }] : ['cormorant', 'stern', [x, u.y], { name: ['거울 하나', '거울 둘', '거울 셋'][n++], key: 1, ai: 'hold', hpK: 1.7 }]); f.x = x; f.y = u.y; f.mir = u.id; f.tag = '거울: ' + (b ? '리드' : u.name || Data.PILOTS[u.id].name); f.tagC = '#CFE3FF'; }
    },
    rules: [
      { uses: ['cormorant', 'frigate'], turn: S => {
          const ev = []; for (const w of S.wire) { if (w.cut) continue; const m = S.units.find(u => u.mir && u.hp > 0 && !u.gone && u.x === w.bx && u.y === w.y); if (m && !w.brk) { w.brk = 1; S.brake--; ev.push({ t: 'look', id: m.id }, { t: 'sound', id: 'clank' }, { t: 'pop', id: m.id, text: '제동기를 풀었다', c: '#FF9C86' }, ...(Kit.once(S, 'brk') ? Kit.talk('*체이스: 네가 내 쪽에 가면, 나는 네 쪽에 가 있어. 당연하잖아.\n에코: 내가 갈게. 나는 저쪽에 없으니까.') : [])); } }
          const e = Kit.get(S, 'echo'); if (e.loud && e.loud < S.turn) { e.loud = 0; e.unseen = 1; }
          if (S.turn % 2 === 0 && S.said < SAID.length && mirOf(S, 'reed')) ev.push(...Kit.talk(SAID[S.said++])); return ev; },
        // 거울: 우리가 움직인 만큼 곧바로 반대편에서 움직인다
        moved: (S, u, p) => { const m = u.side === 'p' && mirOf(S, u.id); if (!m || !p || !p.length) return []; const path = [{ x: m.x, y: m.y }], T = { x: W - 1 - u.x, y: u.y }; if (!Core.at(S, T.x, T.y) || Core.at(S, T.x, T.y) === m) { for (const c of p) path.push({ x: W - 1 - c.x, y: c.y }); m.x = T.x; m.y = T.y; } else { const c = Kit.free(S, T.x, T.y, 3); path.push(c); m.x = c.x; m.y = c.y; } return [{ t: 'move', id: m.id, path }, ...(Kit.once(S, 'mir') ? Kit.talk('에코: 봤어? 우리가 가니까 저쪽도 왔어. 거울이야.') : [])]; },
        // 저쪽은 자기 짝만 본다. 에코가 쏘면 그때부터 한 턴 동안 들킨다
        fought: (S, r) => { const e = Kit.get(S, 'echo'); if (!r.steps || !r.steps.some(x => x.a === 'echo' && x.kind !== 'counter')) return []; e.unseen = 0; e.loud = S.turn + 1; return Kit.once(S, 'loud') ? Kit.talk('*체이스: 에코, 너 거기 있었어? 이제 보여.') : []; },
        menu: (S, u) => { const w = live(S).find(w => w.x === u.x && w.y === u.y); return w ? [{ id: 'cut', label: `${w.n}을 뽑는다`, desc: u.id === 'echo' ? '에코에게는 거울이 없다. 저쪽은 모른다' : '이 자리의 반대편에 거울이 서 있으면 우리 제동기도 풀린다', ico: 'hatch' }] : []; },
        act: (S, u, id) => { if (id !== 'cut') return null; const w = live(S).find(w => w.x === u.x && w.y === u.y); w.off = w.cut = 1; const L = 4 - live(S).length; return [{ t: 'sound', id: 'cut' }, { t: 'done', x: w.x, y: w.y }, ...Kit.talk(['에코: 하나. 다음은.', '*체이스: 누가 건드렸어. 리드는 저기 있는데.\n에코: 나야.', '*체이스: 에코. 너는 왜 늘 옆에 있는데. 한 번도 앞에 안 서면서.\n에코: 옆이 잘 보여.', '에코: 넷. 끝났어, 체이스.'][L - 1])]; },
        hud: S => [{ k: '조준까지', v: sec(S) + '초' }, { k: '연결선', v: `${4 - live(S).length}/4` }, { k: '제동기', v: S.brake + '/4' }],
        marks: S => [...live(S).map(w => ({ kind: 'spot', x: w.x, y: w.y, n: '연결선', near: 0 })), ...S.wire.filter(w => !w.brk && !w.cut).map(w => ({ kind: 'spot', x: w.bx, y: w.y, n: '제동기', soft: 1 }))],
        check: S => { const c = Kit.get(S, 'chase2'); return !live(S).length || c.hp <= 0 ? { win: 1 } : S.brake <= 1 ? { lose: '제동기가 풀려 빅타이드가 다 돌았다' } : sec(S) <= 0 ? { lose: '빅타이드가 국경을 겨누었다' } : null; } },
      Kit.R.boss('chase2', { half: '*체이스: 너 여기서 왼쪽으로 빠지지. 알아. 내가 그렇게 가르쳤잖아.\n리드: 나도 안다. 여기서 네가 웃는 것도.\n*체이스: …안 웃었어.' }),
    ],
    intro: `
*체이스: 왔네. 이 시간에 올 줄 알았어. 나라도 이 시간에 왔을 테니까.
리드: 포를 내려라, 체이스.
*체이스: 쏘는 거 아니야. 겨누기만 하는 거야. 네가 된다고 했잖아.
에코: 네 시간이나 늦었네, 우리.`,
    goal: ['빅타이드의 연결선 넷을 뽑거나, 체이스를 멈춘다', '체이스의 부대는 우리가 움직이면 반대편에서 똑같이 움직인다. 거울이 우리 제동기 위에서 턴을 맞으면 제동기가 풀린다. 셋이 풀리면 진다. 에코에게는 거울이 없어서, 먼저 쏘지 않으면 저쪽이 알아채지 못한다'],
    result: S => { const y = S.save.flags.bridge === 'with'; return { parts: S.brake === 4 ? 6 : 3, note: `남은 제동기 ${S.brake} / 4`, dead: y ? [] : ['chase'], flags: { chaseLive: y ? 'yes' : 'no' } }; },
    outro: `*체이스: 프리깃, 정지. …또 졌네. 열두 해째야.\n에코: 내려와. 다리 다쳤잖아.\n*체이스: 조금 있다가.`,
  },
});
}
