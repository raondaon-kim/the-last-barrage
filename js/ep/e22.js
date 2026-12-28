// 22화 「박람회」: 네 턴은 관중이 점수를 매기는 시범 경기, 그 뒤에는 멈추지 않는 스캐어크로. 그것들은 가장 많이 움직인 것을 쏜다
Kit.add(22, {
  title: '박람회', en: 'The Exhibition', when: '조약 93년 5월', where: '헤이븐포트 박람회장', thumb: 'expo',
  mood: { before: 'victory', after: 'night', prep: 'field' },
  before: `
= 조약 93년 5월 8일 : 박람회 첫날, 관람객 오만 명. 사고 없음. // 오후 두 시까지는
~ expo 0 0 1.05 4 0 1.12
열네 번째 집은 전차 종점에 있었다. 루비의 어머니는 상자를 받고 나서 봉투를 하나 주었다. 박람회 입장권 두 장이 들어 있었다.

[에코 l, 리드 r]
에코: "어린이"라고 찍혀 있어.
리드: 우리 스물여덟인데.
에코: 지난번 박람회 표래. 루비 여덟 살 때. 비가 와서 못 갔대.

문 앞의 안내원은 표를 오래 들여다보았다. 그러고는 구멍을 뚫어 주었다. 이름표에 렉시라고 적혀 있었다.
---
~ expo 4 0 1.12 0 0 1.06
<<radio 텔레비전 첫 중계 대본
(음악) 미래가 옵니다!
땅에 발을 대지 않는 기계. **프리깃**. 조종, 체이스 스털링 소령.
사람이 타지 않는 기계. **스캐어크로**. 조종, 없음.
* 이제 아무도 다치지 않습니다.
~ (이 문장에서 웃을 것)
>>

[렉시 l, 에코 r]
렉시: 왼쪽을 보시면 미래가 있습니다! 오른쪽을 보시면, 음, 과거가 있습니다. 둑을 쌓은 거인입니다. 키 18미터. 아무도 안 봅니다.
에코: 저는 보고 있는데요.
렉시: 네! 오늘 두 번째 관람객이십니다. 첫 번째는 비를 피하러 오셨습니다.
---
~ soup_shop 0 0 1.04 0 0 1.1
[바질 l, 대시 r]
네온 간판이 켜지는 거리에 바질의 식당이 있었다. 탁자 여섯 개에 의자가 스물한 개였다.
#if basil=keep
첫 손님은 부대원 전부였다고 했다. 전원 외상이었다. 벽에 외상 장부가 액자로 걸려 있었다.
#else
첫 손님은 리드였다고 바질은 말했다. 개업 날 문밖에서 십 분을 서 있었다고. 바질이 문을 열고 밥은 먹었느냐고 물었다. 그 이야기를 할 때마다 십 분이 이십 분으로 늘었다.
#end

바질: 시범 경기가 두 시래. 그 사람이 상대를 못 구했다던데.
리드: 누가요.
대시: 신문에 나온 사람이요. 다들 질 것 같아서 안 나간대요.

문이 열렸다. 체이스가 서 있었다. 새 제복이었다. 머리에 기름을 발랐다.

[체이스 l, 리드 r]
체이스: 위트록. 너 이그렛 아직 있지?
리드: 있어. 쟁기 달고.
체이스: 떼지 마. 그게 더 재밌어. 안 그래?`,
  after: `
~ expo_corner 0 0 1.05 4 0 1.12
마지막 스캐어크로는 회전목마 앞에서 멈추었다. 체이스가 조종석 덮개를 뜯었다. 의자가 없었다. 안전띠도 없었다. 전선이 땋은 머리처럼 묶여 있었다.

^ k22a a 50 45 1.02
관람석이 조용했다. 누군가 손뼉을 쳤다. 그러자 다들 쳤다. 다친 사람이 없었기 때문이다.

[웨이트 l, 리드 r]
웨이트: 보았나, 자네. 아무도 다치지 않았네.
리드: 저것들이 관람석을 쐈습니다.
웨이트: 원인은 확인 중일세. 중요한 건, 조종석이 비어 있었다는 걸세. 편지를 쓸 집이 없다는 말이야.

웨이트는 하루에 마흔네 통의 편지에 서명한 적이 있는 사람이었다. 서명은 끝까지 같은 크기였다. 리드는 그 편지를 받은 집을 열네 군데 가 보았다.
---
[서니 l, 에코 r]
서니는 스캐어크로를 시험하던 사람이었다. 이마에 반창고를 붙이고 웃고 있었다. 빈 조종석을 들여다보고 말했다.

서니(down): 그럼 저는 이제 뭐 해요?
에코: 쉬어요. 이틀은.
서니(down): 끝나면 뭐 하지, 이거 우리끼리 농담이거든요. 근데 이번엔 진짜 끝난 것 같네. 농담이에요.
---
~ expo_gun 0 0 1.05 -4 0 1.12
[레프티 l, 리드 r]
빅타이드는 3번 전시장에 있었다. 포신에 색종이가 감겨 있었다. 아이들이 줄을 서서 구멍 안에 머리를 넣어 보았다. 앞에 레프티가 서 있었다. 왼쪽 소매가 접혀 있었다.

레프티: 설명판이 틀렸어. 사거리 구십이라고 썼는데, 구십칠이야.
리드: 말해 주지 그래요.
레프티(down): 세 번 썼다가 지웠어. …거기, 올드라이트 애 신발. 발에 맞게 컸나?
리드: 스카이가 물려 신었어요.
레프티: 그럼 됐네.
---
~ expo_corner 4 0 1.12 0 0 1.05
[메이슨:down l, 리드 r]
문 닫을 시간에 메이슨이 이그렛 앞에 와 있었다. 쟁기를 만져 보고, 어깨의 볼트 구멍을 만져 보았다.

메이슨: 여기 구멍은… 원래 포를 달려고 뚫은 게 아닙니다. 처음 도면에는…
리드: 처음 도면에는요?
메이슨: 저, 할 말이 있는데요.
리드: 네.
메이슨: …아닙니다. 아무것도.

기침을 했다. 손수건이 하얗지 않았다. 소금 가루였다.
---
[체이스 l, 리드 r]
#if expo=us
체이스: 관중이 술에 취했어. 점수판이 거꾸로였고.
리드: 내가 이겼지?
체이스: 쟁기한테 진 거야. 너한테 진 게 아니라.
#else
체이스: 13승. 드디어 적는다.
리드: 쟁기 달고 그만하면 잘했지.
체이스: 그건 인정. …야, 좋더라. 오늘은 진짜 좋더라.
#end

^ k22b wide 50 50 1
체이스는 분필을 꺼내 이그렛의 정강이에 동그라미를 그렸다. 옛날 동그라미의 자국이 옆에 남아 있었다. 정강이를 갈았는데도 남아 있었다. 리드가 덧칠할 때마다 따라 그렸기 때문이다.

[]
밤에 박람회장의 불이 꺼졌다. 네온이 하나씩 꺼지고, 거인이 있는 구석이 제일 나중에 꺼졌다. 안내원이 스위치를 내리며 인사했다. 관람해 주셔서 감사합니다. 듣는 사람은 거인뿐이었다.`,
  battle: {
    look: 'city', ground: 'g22', base: ',', music: 'parade', item: 'ticket2', dmg: 1,
    map: [
      ',,,,,,,,,,,,,,,,,,',
      ',,gggggggggggggg,,',
      ',gg,,,,,c,,,,,,gg,',
      ',g,,,,,,,,,,c,,,g,',
      ',g,,c,,,,h,,,,,,g,',
      ',g,,,,,,,,,,,,,,g,',
      ',g,,,,,h,,,,c,,,g,',
      ',g,,c,,,,,,,,,,,g,',
      ',gg,,,,,,c,,,,,gg,',
      ',,gggggggggggggg,,',
      ',,,,,,,,,,,,,,,,,,'],
    start: '1', marks: '1',
    party: { must: ['reed', 'echo'], n: 2 },
    foes: [['frigate', 'chase', [13, 5], { id: 'chase', boss: 1, lock: 'reed' }]],
    props: [{ img: 'streetlamp', x: 0, y: 2 }, { img: 'streetlamp', x: 17, y: 2 }, { img: 'streetlamp', x: 0, y: 8 }, { img: 'streetlamp', x: 17, y: 8 }, { img: 'balloon', x: 9, y: 0 }],
    preload: ['stage', 'cablebox'],
    setup(S, k) { const r = Kit.get(S, 'reed'), e = Kit.get(S, 'echo'); r.x = 4; r.y = 5; e.gone = 1; e.x = 1; e.y = 10; S.flags.mock = 1; S.flags.us = 0; S.flags.him = 0; S.last = {};
      S.stands = [[4, 0, '서쪽 관람석'], [13, 0, '동쪽 관람석'], [8, 10, '어린이 관람석']].map(([x, y, n], i) => { const u = k.spawn(S, 'st' + i, 'none', 'hall', 'n', x, y, { hpK: S.diff === 'hard' ? 1 : 1.25 }); u.name = n; u.prop = 'stage'; u.arm = Math.round(u.arm * 0.9); return u; }); },
    rules: [
      { // 시범 경기: 맞히고 피하고 넘을 때마다 환호. 같은 무기를 거듭 쓰면 절반
        fought: (S, res) => { if (S.flags.b) return []; const ev = []; let down = 0; for (const s of res.steps) { const k = s.a === 'reed' ? 'us' : 'him', o = k === 'us' ? 'him' : 'us', a = Kit.get(S, s.a), w = a.weapons.find(q => q.id === s.w); if (s.hit) { const n = Math.round((10 + (s.crit ? 10 : 0) + (w.type === 'melee' ? 6 : 0) + (w.fin ? 20 : 0)) * (S.last[k] === s.w ? 0.5 : 1)); S.flags[k] += n; ev.push({ t: 'pop', id: s.a, text: `환호 +${n}`, c: '#F0BE3C' }); } else { S.flags[o] += 12; ev.push({ t: 'pop', id: s.d, text: '피했다 +12', c: '#F0BE3C' }); } S.last[k] = s.w; if (s.down) down = s.d; } if (down) { S.flags[down === 'reed' ? 'him' : 'us'] += 25; S.flags.early = 1; } ev.push({ t: 'sound', id: 'clap' }); return ev; },
        moved: (S, u, p) => { if (S.flags.b || !p || !p.length) return []; const n = p.filter(c => 'ch'.includes(S.terr[c.y][c.x])).length; if (!n) return []; const k = u.id === 'reed' ? 'us' : 'him'; S.flags[k] += n * 5; return [{ t: 'pop', id: u.id, text: `뛰어넘기 +${n * 5}`, c: '#F0BE3C' }]; },
        menu: (S, u) => { if (S.flags.b) return []; const t = S.stands.find(q => !q.waved && Core.dist(q, u) <= 2); return t ? [{ id: 'wave', label: '관람석에 손을 흔든다', desc: `${t.name}. 환호 +18, 한 번씩만`, ico: 'flare' }] : []; },
        act: (S, u, id) => { if (id !== 'wave') return null; const t = S.stands.find(q => !q.waved && Core.dist(q, u) <= 2); t.waved = 1; S.flags.us += 18; return [{ t: 'sound', id: 'clap' }, { t: 'pop', id: u.id, text: '환호 +18', c: '#F0BE3C' }, ...Kit.talk(t.id === 'st2' ? '*렉시: 앞을 보시면! 쟁기가 손을 흔들고 있습니다!\n리드: 쟁기 말고요. 저요.' : Kit.once(S, 'wv') ? '체이스: 야, 반칙이야! 손을 왜 흔들어!\n리드: 규칙에 있어?\n체이스: …없네.' : '')]; },
        hud: S => S.flags.b ? [] : [{ k: '리드', v: S.flags.us }, { k: '체이스', v: S.flags.him }, { k: '남은 경기', v: Math.max(0, 5 - S.turn) + '턴' }] },
      { // 다섯째 턴: 스캐어크로가 멈추지 않는다
        turn: (S, k) => { if (S.flags.b || !(S.turn >= 5 || S.flags.early)) { if (S.flags.b && S.turn === S.flags.b + 3) { for (const at of [[10, 1], [9, 9], ...(S.diff === 'hard' ? [[3, 5]] : [])]) k.foe(S, ['scarecrow', 'auto', at, { hpK: { story: 1.4, normal: 1.8, hard: 2.2 }[S.diff] }]); return Kit.talk('*퀼: 기록상으로는 전시용이 다섯 대인데, 창고에 두 대가 더 있습니다. 있었습니다.'); } return []; }
          S.flags.b = S.turn; S.flags.mock = 0; S.flags.expo = S.flags.us >= S.flags.him ? 'us' : 'chase'; const r = Kit.get(S, 'reed'), c = Kit.get(S, 'chase'), e = Kit.get(S, 'echo'); r.hp = Math.max(r.hp, Math.round(r.mhp * 0.85)); r.en = r.men; c.side = 'p'; c.boss = 0; c.lock = 0; Kit.ride(S, c, 'frigate'); c.hp = Math.round(c.mhp * 0.85); e.gone = 0; const p = Kit.free(S, 1, 9, 5); e.x = p.x; e.y = p.y;
          const sun = k.spawn(S, 'sunny', 'sunny', 'surge', 'p', 2, 9, { lv: k.D.expect(22) }); sun.guest = 1; for (const [x, y] of [[15, 3], [15, 7], [12, 1], [12, 9], [8, 3], ...(S.diff === 'story' ? [] : [[10, 7]])]) k.foe(S, ['scarecrow', 'auto', [x, y], { hpK: { story: 1.6, normal: 2, hard: 2.5 }[S.diff], lv: k.D.expect(22) + 2 }]); S.fresh.push(e, sun);
          return [{ t: 'note', text: `경기 중단. 리드 ${S.flags.us} : 체이스 ${S.flags.him}` }, { t: 'shake', ms: 500 }, { t: 'sound', id: 'boom' }, { t: 'join', id: 'chase' }, { t: 'join', id: 'echo' }, { t: 'join', id: 'sunny' }, { t: 'music', id: 'fight' }, { t: 'banner', text: '스캐어크로가 멈추지 않는다', sub: '가장 많이 움직인 것을 쏜다' }, ...Kit.talk(`
*렉시: 뒤를 보시면! 허수아비가 걸어 나오고 있습니다! 순서에는 없습니다!
서니: 정지 신호 안 먹어요. 저것들 눈은 움직이는 것만 봐요. 제일 많이 움직이는 거.
에코: 관람석도 움직여. 사람들이 일어났어.
체이스: 그럼 우리가 더 움직이면 되겠네. 위트록, 뛰어!
리드: 방금까지 나 쏘던 사람이!`)]; },
        enemy: (S, u) => { if (u.pilot !== 'auto') return null; const L = [...Kit.ours(S).filter(v => v.moved > 0).map(v => ({ id: v.id, m: v.moved, v })), ...S.stands.filter(v => v.hp > 0).map(v => ({ id: v.id, m: 2.5, v }))].sort((a, b) => b.m - a.m || Core.dist(a.v, u) - Core.dist(b.v, u)); u.lock = L[0] && L[0].id; return null; },
        hud: S => { if (!S.flags.b) return []; const m = Kit.ours(S).filter(v => v.moved > 2).sort((a, b) => b.moved - a.moved)[0]; return [{ k: '남은 허수아비', v: Kit.foes(S).length }, { k: '보고 있는 것', v: m ? `${m.name} ${m.moved}칸` : '관람석' }]; },
        marks: S => S.flags.b ? S.stands.filter(v => v.hp > 0).map(v => ({ kind: 'path', path: [[v.x, v.y], [v.x, v.y]] })) : S.stands.filter(q => !q.waved).map(q => ({ kind: 'near', x: q.x, y: q.y === 0 ? 1 : 9 })),
        check: S => S.stands.some(v => v.hp <= 0) ? { lose: '관람석이 무너졌다' } : S.flags.b && S.turn > S.flags.b + 3 && !Kit.foes(S).length ? { win: 1 } : null },
      { // 전선을 뽑으면 가까운 두 대가 선다
        init: (S, k) => { S.box = [[0, 5], [17, 5], [8, 1]].map(([x, y], i) => { const u = k.spawn(S, 'bx' + i, 'none', 'cable', 'n', x, y, { hpK: 3 }); u.name = '전원 상자'; u.prop = 'cablebox'; u.size = 'M'; u.calm = 1; return u; }); },
        menu: (S, u) => { if (!S.flags.b) return []; const b = S.box.find(q => !q.off && q.hp > 0 && Core.dist(q, u) <= 1); return b ? [{ id: 'plug', label: '전원을 뽑는다', desc: '가장 가까운 스캐어크로 하나가 선다', ico: 'boltw' }] : []; },
        act: (S, u, id) => { if (id !== 'plug') return null; const b = S.box.find(q => !q.off && q.hp > 0 && Core.dist(q, u) <= 1); b.off = 1; const f = Kit.foes(S).filter(v => v.pilot === 'auto').sort((p, q) => Core.dist(p, b) - Core.dist(q, b)).slice(0, 1); for (const v of f) v.gone = 1; S.flags.plug = (S.flags.plug || 0) + 1; return [{ t: 'done', x: b.x, y: b.y }, { t: 'sound', id: 'click' }, ...f.map(v => ({ t: 'leave', id: v.id })), ...Kit.talk(['서니: 하나 섰어요! 플러그라니. 저 저거 반년 탔는데 몰랐어요. 농담이에요.', '체이스: 전선 뽑아서 이기는 건 신문에 못 싣는데.', '*렉시: 왼쪽을 보시면 정전입니다!'][S.flags.plug - 1] || '')]; },
        marks: S => S.flags.b ? S.box.filter(q => !q.off).map(q => ({ kind: 'spot', x: q.x, y: q.y, n: '전원', near: 1 })) : [] },
    ],
    intro: `
체이스: 네 턴이야. 관중이 점수를 매겨. 죽이면 실격.
리드: 규칙은 그게 다야?
체이스: 하나 더. 지루하면 감점. 같은 재주 두 번 하지 마.
*렉시: 가운데를 보시면! 왼쪽이 미래, 오른쪽이 쟁기입니다!`,
    goal: S => S.flags.b ? ['스캐어크로를 모두 세운다', '가장 많이 움직인 것을 쏜다. 우리가 세 칸 넘게 움직이지 않으면 관람석을 본다. 전원 상자로도 세울 수 있다'] : ['네 턴 동안 관중의 환호를 모은다', '맞히고, 피하고, 뛰어넘는다. 같은 무기를 거듭 쓰면 환호가 절반이 된다'],
    result: S => ({ parts: (S.flags.expo === 'us' ? 4 : 1) + (S.flags.plug || 0), flags: { expo: S.flags.expo || 'chase' }, note: `환호 ${S.flags.us} 대 ${S.flags.him}` }),
    outro: `
체이스: 저거 마지막 거, 내가 세웠지?
리드: 전선은 내가 뽑았는데.
체이스: 그러니까 뽑기 전에. 됐다. 다친 사람은?
에코: 없어. 한 명도.
체이스: …이런 날도 있네.`,
  },
});
