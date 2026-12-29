// 둑 48화 「케인의 마지막 공격」: 케인이 둑을 부수러 온다. 케인의 부대는 턴마다 남은 HP를 똑같이 나눈다. 포탄은 구간 옆에 서서 막는다
{
const SEC = [['s1', '첫째 구간', 1], ['s2', '둘째 구간', 4], ['s3', '셋째 구간', 7], ['s4', '넷째 구간', 10]], COL = 1;
const C12 = [['howler', 'cain', [18, 5], { id: 'cain', name: '케인', boss: 1, key: 1, ai: 'hold', calm: 1 }], ['wolverine', 'elder', [14, 2]], ['wolverine', 'elder', [14, 8]], ['badger', 'raider', [13, 4]], ['badger', 'raider', [13, 6]], ['jackal', 'ranger', [16, 1]], ['jackal', 'ranger', [16, 9]], ['cutter', 'raider', [12, 1], { ai: 'raid' }], ['cutter', 'raider', [12, 9], { ai: 'raid' }]];
const twelve = S => S.units.filter(u => u.cup && u.hp > 0 && !u.gone), sum = (l, k) => l.reduce((n, u) => n + Math.max(0, u[k]), 0), avg = S => { const l = twelve(S); return l.length ? sum(l, 'hp') / sum(l, 'mhp') : 0; }, pool = S => sum(twelve(S), 'hp') / sum(S.units.filter(u => u.cup), 'mhp');
const secs = S => S.sec.filter(c => c.hp > 0), nearSec = (S, u) => secs(S).filter(c => Core.dist(c, u) <= 1).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0];
const share = S => { const k = avg(S); for (const u of twelve(S)) u.hp = Math.max(1, Math.round(u.mhp * k)); };
const FIX = { lefty: [0.3, '쇳물로 메운다', '레프티: 쇳물을 붓겠소! 뜨거우니 물러서시오!'], sunny: [0.22, '돌로 메운다', '서니: 돌을 채우니까 금이 막혀요! 저도 고칠 수 있어요!'], paige: [0.24, '쐐기로 메운다', '페이지: 금 하나에 쐐기를 세 개씩 박으십시오. 그러면 버팁니다.'] };
Kit.add('d48', {
  title: '케인의 마지막 공격', en: 'Cain’s Last Attack', when: '조약 99년 10월', where: '그랜드 버라지', thumb: 'twelve_cups',
  mood: { before: 'elegy', after: 'elegy', prep: 'route_d' },
  before: `
@상황
+ 지난 이야기 | 옛 친구들은 고원으로 떠났다. 점검관 페이지는 둑의 수명을 숨기는 데 반대해 그만두었다.
+ 지금 | 카르덴의 지도자였던 케인이 마지막 부하들과 둑 앞에 왔다. 대포로 둑을 부수려고 한다.
+ 할 일 | 둑의 네 구간을 지키고 케인의 부대를 멈춘다. 둑이 뚫리면 30만 명이 물에 잠긴다.
~ twelve_cups 0 0 1.05 4 0 1.12
@곳 둑 앞, 케인의 진지 | 10월 2일 밤
[케인 l, 마일스 r]
마일스: 장군님, 이제 12명 남았습니다. 물도 이 12잔이 마지막입니다.
케인: 똑같이 나눠라. 나도 병사들과 똑같이 마신다.
마일스: 대포 24발이면 둑이 무너집니다. 그러면 바닷물이 헤이븐 땅을 모두 덮습니다.
마일스(down): 그런데 물은 고원 아래의 카르덴 마을까지 갑니다. 제 고향도 잠깁니다.
케인: 알고 있다. 우리는 나라도 우물도 되찾지 못한다.
케인: 카르덴은 물이 없어서 죽어 갔다. 헤이븐은 그동안 둑 뒤에서 편하게 살았다.
케인: 그러니 두 나라가 똑같이 잃어야 한다. 그래야 공평하다.
마일스(down): …알겠습니다. 계산한 대로 쏘겠습니다.
마일스(down): (정말 이래도 되는 걸까. 고향 사람들까지 다 죽는데.)
---
~ dam_crack 0 0 1.05 4 0 1.14
@곳 그랜드 버라지 앞 | 10월 3일 새벽
[레프티 l, 서니 r]
서니: 어젯밤에 케인의 포탄 여섯 발이 둑에 맞았어요! 금이 더 벌어졌어요!
레프티: 시험으로 쏜 거요. 오늘은 둑이 무너질 때까지 쏠 거요.
서니: 금을 메울 수 있어요? 저는 포병이라 쏘는 것밖에 안 해 봤어요.
레프티: 나는 쇳물을 붓겠소. 당신은 돌을 날라서 금에 채우시오. 누구나 할 수 있소.
---
[에코 l, 리드 r]
에코: 둑을 제일 잘 아는 사람은 페이지인데. 페이지가 없으니까 어디가 약한지 모르겠어.
리드(down): 내가 쫓아낸 거나 마찬가지야. 둑의 수명을 알리자고 했는데, 내가 숨겼잖아.
에코: …너, 말투가 예전으로 돌아왔어.
리드: 갯벌에서 친구들이 다 떠났잖아. 그 뒤로 명령만 하는 내 말투가 싫어졌어.
에코: 잘됐다. 그 말투, 웨이트 총장하고 똑같았거든.
리드: 오늘 둑을 지키고 나면 페이지한테 사과할 거야. 지금은 우리끼리 막자.
---
~ dam_top 0 0 1.05 4 0 1.12
@곳 그랜드 버라지 위 | 아침
[슬론 l, 리드 r]
슬론: 케인의 부대는 기체 9대와 대포 3문입니다. 둑의 네 구간을 노리고 있습니다.
슬론: 한 구간이라도 부서지면 바닷물이 쏟아져 들어옵니다.
리드: 날아오는 포탄을 막을 방법이 있어요?
슬론: 기체가 그 구간 옆에 서서 대신 맞으면 됩니다. 대포를 부수면 포탄도 줄어듭니다.
[에코 l, 리드 r]
에코: 둑 밑에 30만 명이 살아. 대피한 사람은 한 명도 없어.
리드: 내가 위험하다고 안 알려서 그래. 그러니까 오늘은 꼭 막아야 해. 가자!`,
  after: `
~ dam_dawn 0 0 1.05 4 0 1.12
@곳 그랜드 버라지 | 10월 4일 새벽
[에코 l, 리드 r]
에코: 둑이 버텼어! 둑 밑에 사는 30만 명 모두 무사해!
리드: 정말 다행이다. 케인의 부하들은?
에코: 손을 들고 올라왔어. 마일스까지 11명이야. 그런데 케인은 안 왔어.
[마일스:down l, 리드 r]
마일스(down): 장군님은 진지에 남으셨습니다. 거기는 밤새 바닷물이 차올랐습니다.
---
~ twelve_cups 4 0 1.12 0 0 1.05 night
@곳 케인의 진지 | 몇 시간 전
^ d48a wide 50 50 1.03
[케인:down l, 마일스:down r]
케인(down): 마지막 물이다. 네가 마셔라.
마일스(down): 장군님도 다치셨습니다. 같이 올라가셔야 합니다.
케인(down): 마일스. 마지막 포탄은 모두 둑에 못 미쳤다. 네 계산은 틀린 적이 없는데.
마일스(down): …일부러 틀리게 계산했습니다. 둑이 무너지면 제 고향 사람들도 죽습니다.
케인(down): …그래. 네가 옳다.
케인(down): 너는 올라가라. 살아서, 물이 없는 마을을 도와라. 나는 여기 남는다.
마일스(down): …알겠습니다, 장군님.
케인은 물이 차오르는 진지에 혼자 남아 숨을 거두었다.
---
~ dam_wall_night 0 0 1.05 0 -4 1.12 dusk
@곳 그랜드 버라지 아래 | 3일 뒤
[서니 l, 바질 r]
바질: 3일 내내 돌만 나르네. 도시락 먹고 해.
서니: 둑 고치는 일은 오늘 안 끝나요. 내년에도 안 끝난대요. 그래서 좋아요!
바질: 힘든 일이 안 끝나는데 뭐가 좋아?
서니: 전쟁이 끝나면 할 일이 없을까 봐 무서웠거든요. 이제 할 일이 생겼어요.
서니: 저는 군대를 그만두고 여기서 계속 둑을 고칠래요!
---
~ dam_top 0 0 1.05 4 0 1.12
@곳 그랜드 버라지의 정문 | 같은 날
[페이지 l, 리드 r]
리드: 페이지 씨, 제가 틀렸어요. 둑이 12년 뒤에 무너진다는 걸 숨기면 안 됐어요. 미안합니다.
페이지: 저도 21년 동안 점검표에 "이상 없음"이라고 거짓말을 적었습니다.
페이지: 오늘은 사실대로 써서 정문에 붙이겠습니다. 막지 마십시오.
리드: 안 막아요. 붙여 주세요.
^ d48b wide 50 50 1.03
<<card 그랜드 버라지 점검표
상태 | **이상 있음**
남은 수명 | 12년
~ 누구나 볼 것. 점검관 페이지
>>
주민: 둑이 12년 뒤에 무너진다고? 그럼 이제 누가 우리를 지켜 주는 거야?
페이지: 12년이면 이사할 시간은 충분합니다. 그래서 알리는 것입니다.
[에코 l, 페이지 r]
에코: 페이지, 두고 간 규정집이야. 내가 갖고 있었어.
페이지: 고맙습니다. 또 쓸 일이 있을 겁니다.
---
~ bigtide_gun 0 0 1.05 4 0 1.12 dusk
@곳 빅타이드 포대 | 그날 저녁
[체이스:down l, 퀼 r]
퀼: 부사령관님, 주민들이 무서워하고 있습니다. 더 강한 무기로 지켜 달라고 합니다.
체이스(down): 사람은 결정할 때 망설여. 망설이면 늦어. 솔트필드에서도 그랬잖아.
체이스: 빅타이드를 센트리에 연결하자. 기계는 망설이지 않으니까.`,
  battle: {
    look: 'dam', ground: 'gd48', base: ',', music: 'tide', item: 'cups12',
    map: [
      'k,,,,,,,,,,,,,,,,,,,',
      'k,,,,,,,,c,,,,,,,,,,',
      'k,,1,,,,,,,,,,,h,,,,',
      'k,,,,,,h,,,,,,,,,,,,',
      'k,,1,,,,,,,,,,,,,,,,',
      'k,,1,,,,,,,,,,,,,,,,',
      'k,,1,,,,,,,,,,,,,,,,',
      'k,,,,,,h,,,,,,,,,,,,',
      'k,,1,,,,,,,,,,,h,,,,',
      'k,,,,,,,,c,,,,,,,,,,',
      'k,,,,,,,,,,,,,,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'sunny', 'lefty'], pick: ['chase', 'ember', 'newt', 'lexi', 'sloane'], not: ['paige'], n: 7 },
    foes: [],
    props: [{ img: 'scaffold', x: 0, y: 2 }, { img: 'crates3', x: 9, y: 5 }, { img: 'barrel', x: 5, y: 10 }],
    preload: ['shellbox'],
    setup(S, k) {
      Object.assign(S, { aim: [], shorts: 0 });
      S.sec = SEC.map(([id, n, y]) => { const u = k.spawn(S, id, 'none', 'gate', 'n', COL, y, { hpK: { story: 2.2, normal: 1.8, hard: 1.5 }[S.diff] }); u.name = n; u.prop = 'scaffold'; u.x = COL; u.y = y; return u; });
      for (const [m, p, at, q] of C12) { const u = k.foe(S, [m, p, at, { name: '케인의 병사', hpK: { story: 2.8, normal: 3.8, hard: 3.8 }[S.diff] * (p === 'cain' ? 1.2 : 1), ...q }]); u.cup = 1; if (u.calm) { u.tag = '아직 움직이지 않는다'; u.tagC = '#F4EBD3'; } }
      S.gun = [[18, 2], [18, 8], [19, 5]].map(([x, y], i) => { const u = k.spawn(S, 'gun' + i, 'none', 'depot', 'e', x, y, { hpK: 0.55 }); u.name = '케인의 대포'; u.prop = 'shellbox'; u.weapons = []; u.x = x; u.y = y; u.cup = 1; return u; });
    },
    rules: [
      { turn: (S, k) => {
          const ev = []; if (S.turn > 1) { const lo = Math.min(...twelve(S).map(u => u.hp / u.mhp)), hi = Math.max(...twelve(S).map(u => u.hp / u.mhp)); share(S); if (hi - lo > 0.04) ev.push({ t: 'note', text: `케인의 부대가 남은 HP를 똑같이 나누었다. 모두 ${Math.round(avg(S) * 100)}%` }); if (Kit.once(S, 'sh')) ev.push(...Kit.talk('*케인: 한 사람만 다치게 하지 마라. 피해는 모두 똑같이 나눈다.\n에코: 누구를 때려도 부대 전체의 HP가 줄어! 가까운 적부터 때리면 돼!')); }
          const cn = Kit.get(S, 'cain'); if (cn.calm && pool(S) <= 0.62) { cn.calm = 0; cn.tag = null; ev.push({ t: 'look', id: 'cain' }, ...Kit.talk('*케인: 이제 나도 나간다. 부하들만 싸우게 하지 않는다.\n에코: 케인이 직접 움직여! 조심해!')); }
          if (S.turn === 3) { const u = k.spawn(S, 'paige', 'paige', 'gatekeeper', 'p', 2, 9, { ...k.D.gear(S.save, 'paige', 'd48'), will: 115 }); ev.push({ t: 'banner', text: '게이트키퍼', sub: '점검관 페이지가 도우러 왔다' }, { t: 'look', id: u.id }, { t: 'join', id: u.id }, ...Kit.talk('페이지: 게이트키퍼, 도착했습니다. 넷째 구간은 제가 지키겠습니다!\n에코: 페이지! 와 줬구나!\n페이지: 사령관님 때문에 온 것이 아닙니다. 둑을 지키러 왔습니다.\n리드: 그래도 고마워요, 페이지 씨. 정말로요.')); }
          const g = S.gun.filter(u => u.hp > 0 && !u.gone).length, n = Math.min(g, S.turn < 3 ? 1 : 2), l = secs(S).slice(); S.aim = []; for (let i = 0; i < n && l.length; i++) S.aim.push(l.splice(Math.floor(S.r() * l.length), 1)[0].id);
          if (S.turn === 7) ev.push(...Kit.talk('에코: 이번 포탄은 둑까지 안 와! 전부 앞에 떨어져!\n슬론: 적의 포격은 마일스가 계산합니다. 계산을 틀린 적이 없는 사람입니다.\n에코: 그럼 일부러 틀린 거야. 마일스는 둑을 부수기 싫은 거야!')); return ev; },
        before: S => {
          const ev = []; for (const id of S.aim) { const c = Kit.get(S, id); if (!c || c.hp <= 0) continue; if (S.turn >= 7) { S.shorts++; ev.push({ t: 'sound', id: 'cannon' }, { t: 'wait', ms: 200 }, { t: 'sound', id: 'boom' }, { t: 'pop', id, text: '못 미쳤다', c: '#CFE6D6' }); continue; }
            const b = S.units.filter(u => u.side === 'p' && Core.alive(u) && Core.dist(u, c) <= 1).sort((a, b) => (b.wall || 0) - (a.wall || 0) || b.hp - a.hp)[0]; ev.push({ t: 'sound', id: 'cannon' }, { t: 'wait', ms: 240 }, { t: 'shake', ms: 420 }, { t: 'sound', id: 'boom' });
            if (b) { const d = Math.min(b.hp - 1, Math.round(b.mhp * (b.wall ? 0.12 : 0.2))); b.hp -= d; ev.push({ t: 'pop', id: b.id, text: '막았다 ' + d, c: '#F0BE3C' }); } else { const d = Math.min(c.hp, Math.round(c.mhp * { story: 0.2, normal: 0.26, hard: 0.3 }[S.diff])); c.hp -= d; ev.push({ t: 'pop', id, text: String(d), c: '#FF9C86' }); } }
          for (const u of S.units) u.wall = 0; return ev; },
        menu: (S, u) => { const c = nearSec(S, u); if (!c) return []; const out = [], f = FIX[u.id] || [0.12, '금을 메운다']; if (c.hp < c.mhp) out.push({ id: 'fix', label: f[1], desc: `${c.name} +${Math.round(f[0] * 100)}%`, ico: 'mend' }); if (S.aim.includes(c.id)) out.push({ id: 'wall', label: '몸으로 막는다', desc: '포탄을 대신 맞는다. 그냥 서 있을 때보다 덜 다친다', ico: 'hatch' }); return out; },
        act: (S, u, id) => { const c = nearSec(S, u); if (id === 'fix') { const f = FIX[u.id] || [0.12], n = Math.min(c.mhp - c.hp, Math.round(c.mhp * f[0])); c.hp += n; return [{ t: 'sound', id: 'hammer' }, { t: 'pop', id: c.id, text: '+' + n, c: '#CFE6D6' }, ...(f[2] && Kit.once(S, 'fx' + u.id) ? Kit.talk(f[2]) : [])]; } if (id === 'wall') { u.wall = 1; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: '막을 준비를 했다', c: '#F0BE3C' }]; } return null; },
        hud: S => { const m = secs(S).slice().sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0]; return [{ k: '케인 부대의 HP', v: Math.round(pool(S) * 100) + '%' }, ...(m ? [{ k: m.name, v: Math.round(m.hp / m.mhp * 100) + '%' }] : [])]; },
        marks: S => S.aim.map(i => Kit.get(S, i)).filter(c => c && c.hp > 0).map(c => ({ kind: 'shell', x: c.x, y: c.y })),
        check: S => { const b = S.sec.find(c => c.hp <= 0); if (b) return { lose: `${b.name}이 부서져 둑이 뚫렸다` }; const c = Kit.get(S, 'cain'); return pool(S) <= 0.3 || c.hp <= 0 ? { win: 1 } : S.turn > 14 ? { win: 1 } : null; } },
    ],
    on: { 5: '레프티: 저 대포는 내가 만든 게 아니오. 약해서 금방 부술 수 있소!\n에코: 대포를 부수면 둑에 떨어지는 포탄이 줄어!' },
    intro: `
*케인: 리드 위트록, 나는 케인이다. 오늘 이 둑을 부순다.
리드: 멈춰요! 둑이 무너지면 30만 명이 죽어요! 카르덴 마을도 잠겨요!
*케인: 알고 있다. 우리만 잃는 것은 공평하지 않다. 너희도 똑같이 잃어라.
리드: 다 같이 죽는 게 뭐가 공평해요! …안 되겠어. 다들, 둑을 지켜!
에코: 표시가 뜬 구간에 포탄이 떨어져! 그 구간 옆에 서서 막아 줘!
레프티: 금이 벌어진 곳은 내가 메우겠소! 서니도 도와주시오!`,
    goal: ['둑의 네 구간을 지키면서, 케인 부대의 전체 HP를 30%까지 줄인다', '한 구간이라도 부서지면 진다. 케인의 부대는 턴마다 남은 HP를 똑같이 나눈다. 포탄이 떨어질 구간은 미리 표시된다. 그 옆에 서면 대신 맞는다. 대포를 부수면 포탄이 줄어든다. 케인을 쓰러뜨리거나 14턴을 버텨도 이긴다'],
    result: S => { const m = Math.min(...S.sec.map(c => c.hp / c.mhp)); return { parts: m > 0.6 ? 6 : m > 0.3 ? 4 : 2, note: `가장 많이 부서진 구간의 HP ${Math.round(m * 100)}%`, flags: {} }; },
    outro: `
*케인: …사격을 멈춰라. 너희는 손을 들고 둑 위로 올라가라. 여기는 곧 물에 잠긴다.
*마일스: 장군님은 같이 안 가십니까?
*케인: 나는 남는다. 가라. 명령이다.`,
  },
});
}
