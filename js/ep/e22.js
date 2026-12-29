// 22화 「박람회」: 4턴 동안은 환호를 겨루는 시범 경기, 그 뒤에는 폭주한 무인기 스캐어크로를 멈춘다. 스캐어크로는 가장 많이 움직인 것을 쏜다
Kit.add(22, {
  title: '박람회', en: 'The Exhibition', when: '조약 93년 5월', where: '헤이븐포트 박람회장', thumb: 'expo',
  mood: { before: 'victory', after: 'night', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 리드와 에코는 솔트필드에서 죽은 동기 44명의 집을 찾아가 유품을 돌려주고 있다.
+ 지금 | 두 사람이 온 헤이븐포트에서는 새 로봇을 보여 주는 박람회가 열린다.
+ 할 일 | 체이스의 시범 경기 상대가 되어 관객 앞에서 싸운다.
~ soup_shop 0 0 1.04 0 0 1.1
@곳 헤이븐포트, 바질의 식당 | 저녁
[에코 l, 리드 r]
에코: 루비네까지 14번째 집이야. 루비 어머니가 고맙다고 박람회 입장권을 주셨어.
리드: 그런데 이거 어린이 표잖아. 우리 28살인데.
에코: 루비가 8살 때 산 표래. 비가 와서 못 갔대. 루비 대신 봐 달라고 하셨어.
리드: …그럼 꼭 가야겠다.
---
[바질 l, 대시 c, 리드 r]
#if basil=keep
바질: 어서 와! 전쟁이 끝나고 식당을 열었어. 우리 부대 사람한테는 밥값을 안 받아!
대시: 그래서 제가 매일 옵니다. 오늘도 공짜로 먹고 있습니다.
#else
바질: 어서 와. 전쟁이 끝나고 식당을 열었어. 부대에서 나를 내보냈는데도 와 줘서 고맙다.
리드: 이제 화 안 나요. 여기 밥이 제일 맛있어요.
대시: 저도 매일 옵니다. 돈은 나중에 내기로 했습니다.
#end
대시: 그런데 체이스 소령이 박람회에서 시범 경기를 하는데, 상대가 없답니다.
리드: 왜 없어?
대시: 질 것 같아서 다들 도망쳤습니다. 저도 도망쳤습니다.
---
~ expo 0 0 1.05 4 0 1.12
@곳 헤이븐포트 박람회장 | 밤
[렉시 l, 에코 r]
렉시: 어서 오십시오! 이쪽은 거대 로봇 콜로서스입니다! 바다를 막는 둑을 쌓은 로봇입니다!
에코: 정말 크네요. 지금도 움직여요?
렉시: 지금은 안 씁니다! 16대가 남았는데 전부 멈춰 있습니다!
에코: 그래서 구경하는 사람도 없군요.
렉시: 다들 새 로봇을 보러 가셨습니다! 저쪽이 오늘의 주인공, 무인기 스캐어크로입니다!
에코: 무인기가 뭐예요?
렉시: 사람이 타지 않는 로봇입니다! 혼자 움직이고 혼자 쏩니다! 이제 아무도 안 다칩니다!
에코: …그 총에 맞는 사람은 다치잖아요.
---
~ expo 4 0 1.12 0 0 1.06
[체이스 l, 리드 r]
체이스: 위트록, 여기 있었네! 이그렛 가져왔지? 나랑 시범 경기 하자!
리드: 이그렛은 이제 밭을 갈아. 어깨에 대포 대신 쟁기가 달려 있어.
체이스: 떼지 마, 그게 더 재밌어! 관객이 5만 명이야. 상대가 없으면 내가 창피하잖아.
리드: 좋아. 어떻게 하면 이겨?
체이스: 4턴 동안 관객의 환호를 더 많이 받으면 돼. 맞히거나 피하면 환호가 올라가.
체이스: 장애물을 뛰어넘거나 관람석에 손을 흔들어도 돼. 크게 다치게 하면 안 되고.
리드: 관객은 안전해?
체이스: 걱정 마. 옆에 전시한 스캐어크로도 전원을 꺼 놨어. 자, 시작하자!`,
  after: `
~ expo_corner 0 0 1.05 4 0 1.12
@곳 박람회 전시장 | 사고가 끝난 뒤
[체이스 l, 리드 r]
체이스: 스캐어크로는 전부 멈췄어. 관객도 모두 무사해.
리드: 누가 조종했길래 사람들을 쏜 거야?
^ k22a a 50 45 1.02
체이스: 봐, 조종석에 아무도 없어. 의자도 없어. 기계가 혼자서 누구를 쏠지 정한 거야.
---
[웨이트 l, 리드 r]
웨이트: 보았나, 위트록. 로봇이 부서졌는데도 우리 군인은 한 명도 죽지 않았네.
리드: 총장님, 저 기계는 관람석을 쐈습니다. 사람을 구별하지 못합니다.
웨이트: 고장 원인을 확인하고 있네. 고치면 되네.
웨이트: 나는 하루에 전사 통지서 44통에 서명한 적이 있네. 솔트필드가 포격당했을 때였지.
웨이트: 무인기가 싸우면 그런 통지서를 안 써도 되네. 그래서 계속 만들 걸세.
리드: 저는 그 통지서를 받은 집을 14곳 찾아갔습니다. 그래도 이 방법은 틀렸습니다.
웨이트: 자네도 부하를 더 많이 잃어 보면 생각이 바뀔 걸세.
---
[서니:down l, 에코 r]
서니(down): 저는 스캐어크로를 시험하던 조종사예요. 이제 조종사는 필요 없다고 해요.
에코: 오늘 저 기계를 멈춘 건 조종사들이에요. 서니 씨도 같이 멈췄잖아요.
서니: …그러네요. 고마워요. 또 고장 나는지 제가 계속 지켜볼게요.
---
~ expo_gun 0 0 1.05 -4 0 1.12
@곳 박람회 3번 전시장 | 밤
[레프티:down l, 리드 r]
레프티(down): 오랜만이오. 내가 만든 대포 빅타이드도 여기 전시했소. 아이들이 구경하러 오더군.
리드: 올드라이트를 부순 대포잖아요. 저는 보고 싶지 않았어요.
레프티(down): 나도 그렇소. 이걸 만들다가 왼손까지 잃었는데, 이제는 내 손으로 없애고 싶소.
레프티: …그 마을 사람들은 잘 지내오?
리드: 집을 다시 지었어요. 포탄 구덩이는 연못이 됐고 오리가 살아요. 한번 오세요.
레프티(down): 고맙소. 아직은 미안해서 못 가겠소.
---
~ expo_corner 4 0 1.12 0 0 1.05
@곳 박람회 전시장 | 문 닫을 시간
[메이슨 l, 리드 r]
메이슨: 콜록, 콜록. 리드 씨, 이그렛을 설계한 메이슨입니다. 드릴 말씀이 있습니다.
리드: 괜찮으세요? 손수건에 하얀 가루가 묻었어요.
메이슨: 소금입니다. 오래 일한 곳이 소금 먼지가 많아서요. 저… 이그렛은 말입니다.
메이슨: 원래 싸우려고 만든 기체가 아닙니다.
리드: 그럼 무엇에 쓰려고 만들었어요?
메이슨: (총장님이 말하지 말라고 했지. 말하면 큰일 난다.)
메이슨: …아닙니다. 못 들은 걸로 해 주십시오.
---
[체이스 l, 리드 r]
#if expo=us
체이스: 오늘 시범 경기는 네가 이겼어. 쟁기 단 기체한테 지다니!
리드: 솔트필드에서 한 마지막 모의전에 이어서 또 이겼네.
#else
체이스: 오늘 시범 경기는 내가 이겼다! 너한테 13번째 승리야, 위트록!
리드: 쟁기를 달고 그만큼 했으면 잘한 거지.
#end
^ k22b wide 50 50 1
체이스: 가만있어 봐. 이그렛 다리에 동그라미를 그려 줄게.
리드: 훈련생 때도 모의전에서 이기면 분필로 그려 줬잖아. 아직도 기억하네.
체이스: 당연하지. 오늘은 둘이서 관객을 다 지켰으니까, 둘 다 이긴 거야.
---
[에코 l, 리드 r]
에코: 리드, 내일은 15번째 집에 가야 해. 이제 30집 남았어.
리드: 응. 그런데 스캐어크로가 마음에 걸려. 저걸 전쟁에 쓰면 정말 큰일 나.`,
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
        fought: (S, res) => { if (S.flags.b) return []; const ev = []; let down = 0; for (const s of res.steps) { const k = s.a === 'reed' ? 'us' : 'him', o = k === 'us' ? 'him' : 'us', a = Kit.get(S, s.a), w = a.weapons.find(q => q.id === s.w); if (s.hit) { const n = Math.round((10 + (s.crit ? 10 : 0) + (w.type === 'melee' ? 6 : 0) + (w.fin ? 20 : 0)) * (S.last[k] === s.w ? 0.5 : 1)); S.flags[k] += n; ev.push({ t: 'pop', id: s.a, text: `환호 +${n}`, c: '#F0BE3C' }); } else { S.flags[o] += 12; ev.push({ t: 'pop', id: s.d, text: '회피! 환호 +12', c: '#F0BE3C' }); } S.last[k] = s.w; if (s.down) down = s.d; } if (down) { S.flags[down === 'reed' ? 'him' : 'us'] += 25; S.flags.early = 1; } ev.push({ t: 'sound', id: 'clap' }); return ev; },
        moved: (S, u, p) => { if (S.flags.b || !p || !p.length) return []; const n = p.filter(c => 'ch'.includes(S.terr[c.y][c.x])).length; if (!n) return []; const k = u.id === 'reed' ? 'us' : 'him'; S.flags[k] += n * 5; return [{ t: 'pop', id: u.id, text: `뛰어넘기! 환호 +${n * 5}`, c: '#F0BE3C' }]; },
        menu: (S, u) => { if (S.flags.b) return []; const t = S.stands.find(q => !q.waved && Core.dist(q, u) <= 2); return t ? [{ id: 'wave', label: '관람석에 손을 흔든다', desc: `${t.name}에서 환호 +18을 받는다. 관람석마다 한 번씩만 할 수 있다`, ico: 'flare' }] : []; },
        act: (S, u, id) => { if (id !== 'wave') return null; const t = S.stands.find(q => !q.waved && Core.dist(q, u) <= 2); t.waved = 1; S.flags.us += 18; return [{ t: 'sound', id: 'clap' }, { t: 'pop', id: u.id, text: '환호 +18', c: '#F0BE3C' }, ...Kit.talk(t.id === 'st2' ? '*렉시: 이그렛이 어린이 관람석에 손을 흔듭니다! 아이들이 아주 좋아합니다!\n리드: 응원 고마워! 꼭 이길게!' : Kit.once(S, 'wv') ? '체이스: 야, 싸우다 말고 왜 손을 흔들어! 반칙 아니야?\n리드: 손을 흔들어도 된다고 네가 말했잖아!\n체이스: …그랬지.' : '')]; },
        hud: S => S.flags.b ? [] : [{ k: '리드', v: S.flags.us }, { k: '체이스', v: S.flags.him }, { k: '남은 경기', v: Math.max(0, 5 - S.turn) + '턴' }] },
      { // 다섯째 턴: 스캐어크로가 멈추지 않는다
        turn: (S, k) => { if (S.flags.b || !(S.turn >= 5 || S.flags.early)) { if (S.flags.b && S.turn === S.flags.b + 3) { for (const at of [[10, 1], [9, 9], ...(S.diff === 'hard' ? [[3, 5]] : [])]) k.foe(S, ['scarecrow', 'auto', at, { hpK: { story: 1.4, normal: 1.8, hard: 2.2 }[S.diff] }]); return Kit.talk('*퀼: 창고에 있던 스캐어크로도 켜졌습니다. 경기장으로 더 나옵니다.\n체이스: 또 있다고? 위트록, 뒤도 조심해!'); } return []; }
          S.flags.b = S.turn; S.flags.mock = 0; S.flags.expo = S.flags.us >= S.flags.him ? 'us' : 'chase'; const r = Kit.get(S, 'reed'), c = Kit.get(S, 'chase'), e = Kit.get(S, 'echo'); r.hp = Math.max(r.hp, Math.round(r.mhp * 0.85)); r.en = r.men; c.side = 'p'; c.boss = 0; c.lock = 0; Kit.ride(S, c, 'frigate'); c.hp = Math.round(c.mhp * 0.85); e.gone = 0; const p = Kit.free(S, 1, 9, 5); e.x = p.x; e.y = p.y;
          const sun = k.spawn(S, 'sunny', 'sunny', 'surge', 'p', 2, 9, { lv: k.D.expect(22) }); sun.guest = 1; for (const [x, y] of [[15, 3], [15, 7], [12, 1], [12, 9], [8, 3], ...(S.diff === 'story' ? [] : [[10, 7]])]) k.foe(S, ['scarecrow', 'auto', [x, y], { hpK: { story: 1.6, normal: 2, hard: 2.5 }[S.diff], lv: k.D.expect(22) + 2 }]); S.fresh.push(e, sun);
          return [{ t: 'note', text: `시범 경기 중단. 환호는 리드 ${S.flags.us}, 체이스 ${S.flags.him}` }, { t: 'shake', ms: 500 }, { t: 'sound', id: 'boom' }, { t: 'join', id: 'chase' }, { t: 'join', id: 'echo' }, { t: 'join', id: 'sunny' }, { t: 'music', id: 'fight' }, { t: 'banner', text: '무인기 스캐어크로가 폭주한다', sub: '가장 많이 움직인 것을 쏜다' }, ...Kit.talk(`
*렉시: 큰일 났습니다! 전시해 둔 스캐어크로가 혼자서 걸어 나옵니다!
서니: 정지 신호를 보내도 안 멈춰요! 저 무인기는 가장 많이 움직이는 것을 쏴요!
에코: 관객들이 놀라서 뛰고 있어! 이대로면 관람석이 맞아!
리드: 그럼 우리가 더 많이 움직이자! 세 칸 이상 움직여서 우리를 쏘게 해!
체이스: 좋아, 경기는 끝이다! 같이 막자, 위트록!
서니: 전원 상자에서 전원을 뽑아도 한 대씩 멈출 수 있어요!`)]; },
        enemy: (S, u) => { if (u.pilot !== 'auto') return null; const L = [...Kit.ours(S).filter(v => v.moved > 0).map(v => ({ id: v.id, m: v.moved, v })), ...S.stands.filter(v => v.hp > 0).map(v => ({ id: v.id, m: 2.5, v }))].sort((a, b) => b.m - a.m || Core.dist(a.v, u) - Core.dist(b.v, u)); u.lock = L[0] && L[0].id; return null; },
        hud: S => { if (!S.flags.b) return []; const m = Kit.ours(S).filter(v => v.moved > 2).sort((a, b) => b.moved - a.moved)[0]; return [{ k: '남은 스캐어크로', v: Kit.foes(S).length }, { k: '지금 노리는 대상', v: m ? `${m.name} ${m.moved}칸` : '관람석' }]; },
        marks: S => S.flags.b ? S.stands.filter(v => v.hp > 0).map(v => ({ kind: 'path', path: [[v.x, v.y], [v.x, v.y]] })) : S.stands.filter(q => !q.waved).map(q => ({ kind: 'near', x: q.x, y: q.y === 0 ? 1 : 9 })),
        check: S => S.stands.some(v => v.hp <= 0) ? { lose: '관람석이 무너져서 관객이 다쳤다' } : S.flags.b && S.turn > S.flags.b + 3 && !Kit.foes(S).length ? { win: 1 } : null },
      { // 전선을 뽑으면 가까운 두 대가 선다
        init: (S, k) => { S.box = [[0, 5], [17, 5], [8, 1]].map(([x, y], i) => { const u = k.spawn(S, 'bx' + i, 'none', 'cable', 'n', x, y, { hpK: 3 }); u.name = '전원 상자'; u.prop = 'cablebox'; u.size = 'M'; u.calm = 1; return u; }); },
        menu: (S, u) => { if (!S.flags.b) return []; const b = S.box.find(q => !q.off && q.hp > 0 && Core.dist(q, u) <= 1); return b ? [{ id: 'plug', label: '전원을 뽑는다', desc: '가장 가까운 스캐어크로 한 대가 멈춘다', ico: 'boltw' }] : []; },
        act: (S, u, id) => { if (id !== 'plug') return null; const b = S.box.find(q => !q.off && q.hp > 0 && Core.dist(q, u) <= 1); b.off = 1; const f = Kit.foes(S).filter(v => v.pilot === 'auto').sort((p, q) => Core.dist(p, b) - Core.dist(q, b)).slice(0, 1); for (const v of f) v.gone = 1; S.flags.plug = (S.flags.plug || 0) + 1; return [{ t: 'done', x: b.x, y: b.y }, { t: 'sound', id: 'click' }, ...f.map(v => ({ t: 'leave', id: v.id })), ...Kit.talk(['서니: 한 대 멈췄어요! 다른 전원 상자도 찾아서 뽑아요!', '체이스: 또 한 대 멈췄다! 좋아, 이대로 가자!', '*렉시: 마지막 전원까지 뽑았습니다! 남은 무인기는 직접 부수셔야 합니다!'][S.flags.plug - 1] || '')]; },
        marks: S => S.flags.b ? S.box.filter(q => !q.off).map(q => ({ kind: 'spot', x: q.x, y: q.y, n: '전원', near: 1 })) : [] },
    ],
    intro: `
체이스: 4턴 동안 환호를 더 많이 받는 사람이 이긴다! 준비됐나, 위트록?
리드: 언제든지! 쟁기 달린 이그렛을 얕보지 마!
체이스: 같은 무기만 계속 쓰면 관객이 지루해해! 환호가 절반으로 줄어든다!
*렉시: 밭 가는 이그렛 대 최신 기체 프리깃! 시범 경기를 시작합니다!
리드: 장애물을 뛰어넘고, 관람석에도 손을 흔들어 보자!`,
    goal: S => S.flags.b ? ['스캐어크로를 모두 멈춘다', '가장 많이 움직인 것을 쏜다. 우리가 세 칸 이상 움직이지 않으면 관람석을 쏜다. 관람석이 하나라도 무너지면 진다. 전원 상자의 전원을 뽑으면 한 대씩 멈춘다'] : ['4턴 동안 체이스보다 환호를 많이 받는다', '맞히고, 피하고, 장애물을 뛰어넘으면 환호가 오른다. 같은 무기를 이어서 쓰면 절반만 오른다'],
    result: S => ({ parts: (S.flags.expo === 'us' ? 4 : 1) + (S.flags.plug || 0), flags: { expo: S.flags.expo || 'chase' }, note: `시범 경기 환호 ${S.flags.us} 대 ${S.flags.him}` }),
    outro: `
체이스: 마지막 한 대까지 멈췄다! 다친 사람은?
에코: 한 명도 없어. 관객은 모두 밖으로 나갔어.
리드: 다행이다. 우리가 많이 움직여서 관람석을 덜 쏜 거야.
체이스: 역시 우리 둘이 같이 싸우면 안 져. 안 그래?`,
  },
});
