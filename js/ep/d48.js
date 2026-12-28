// 둑 48화 「공평한 바다」: 케인의 열두 대는 다친 것도 똑같이 나눈다. 턴이 바뀔 때마다 남은 힘이 고르게 된다. 포탄은 한 턴 먼저 자리가 보이고, 누가 서서 막는다
{
const SEC = [['s1', '첫째 구간', 1], ['s2', '둘째 구간', 4], ['s3', '셋째 구간', 7], ['s4', '넷째 구간', 10]], COL = 1;
const C12 = [['howler', 'cain', [18, 5], { id: 'cain', name: '케인', boss: 1, key: 1, ai: 'hold', calm: 1 }], ['wolverine', 'elder', [14, 2]], ['wolverine', 'elder', [14, 8]], ['badger', 'raider', [13, 4]], ['badger', 'raider', [13, 6]], ['jackal', 'ranger', [16, 1]], ['jackal', 'ranger', [16, 9]], ['cutter', 'raider', [12, 1], { ai: 'raid' }], ['cutter', 'raider', [12, 9], { ai: 'raid' }]];
const twelve = S => S.units.filter(u => u.cup && u.hp > 0 && !u.gone), sum = (l, k) => l.reduce((n, u) => n + Math.max(0, u[k]), 0), avg = S => { const l = twelve(S); return l.length ? sum(l, 'hp') / sum(l, 'mhp') : 0; }, pool = S => sum(twelve(S), 'hp') / sum(S.units.filter(u => u.cup), 'mhp');
const secs = S => S.sec.filter(c => c.hp > 0), nearSec = (S, u) => secs(S).filter(c => Core.dist(c, u) <= 1).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0];
const share = S => { const k = avg(S); for (const u of twelve(S)) u.hp = Math.max(1, Math.round(u.mhp * k)); };
const FIX = { lefty: [0.3, '쇳물로 메운다', '레프티: 뜨거운 놈 간다. 손 치워. 나는 치울 손도 없지만.'], sunny: [0.22, '돌을 나른다', '서니: 이거 재밌어요! 넣으면 메워져요! 농담 아니에요!'], paige: [0.24, '규정대로 메운다', '페이지: 금 하나에 쐐기 셋. 규정에 없습니다. 제가 어제 만들었습니다.'] };
Kit.add('d48', {
  title: '공평한 바다', en: 'An Even Sea', when: '조약 99년 10월', where: '그랜드 버라지', thumb: 'twelve_cups',
  mood: { before: 'elegy', after: 'elegy', prep: 'route_d' },
  before: `
= 조약 99년 10월 3일 : 버라지 주변, 이상 없음. // 어젯밤 포성 여섯 발. 시험으로 쏜 것 같음
~ twelve_cups 0 0 1.05 4 0 1.12
<<ledger 물 배급표. 10월 2일 저녁
병사 열 명 | 한 사람에 백 밀리
마일스 | 백 밀리
대장 | 백 밀리
! 잔 열두 개. 똑같이
~ 이제 물통이 비었음
>>

[케인 l, 마일스 r]
케인에게 남은 사람은 열둘이었다. 자기까지 세어서였다. 케인은 잔을 눈높이로 들어 줄을 맞추었다. 한 잔이 손톱만큼 많았다. 옆 잔에 덜었다.

케인: 계산은.
마일스: 스물네 발이면 둑이 열립니다. 둑이 열리고 사십 분 뒤에 바닷물이 고원 밑의 낮은 마을까지 갑니다.
케인: 거기가 자네 고향이었지.
마일스: 계산은 맞습니다.
---
[케인 l]
케인: 나라도 우물도 되찾을 수 없네. 그러면 남은 건 하나야. 저쪽도 똑같이 잃으면 되네.
케인: 공평한 바다지. 누구 것도 아니고.

열두 사람이 잔을 비웠다. 아무도 남기지 않았다. 케인은 허리에 찬 작은 물통은 꺼내지 않았다. 아이가 쓰는 물통이었다.
---
~ dam_crack 0 0 1.05 4 0 1.14
[레프티 l, 서니 r]
레프티: 이 벽은 내가 부은 게 아니라 마음 놓고 욕을 하겠네. 누가 이따위로 부었어.
서니: 거인들이요. 구십 년 전에요.
레프티: 그럼 취소.
---
[에코 l, 리드 r]
에코의 책상에는 여덟 달 전부터 규정집이 놓여 있었다. 주인은 연락이 없었다.

에코(down): 둑을 제일 잘 아는 사람이 없어.
리드: 필요한 인원은 다 있다.
에코: 점검관이 없다고.

사령관은 대답하지 않고 점검표를 폈다. 인쇄된 칸이 스물네 개였다. 어디부터 보아야 하는지 적혀 있지 않았다.`,
  after: `
~ dam_dawn 0 0 1.05 4 0 1.12
둑이 버텼다. 그 밑에서 삼십만 명이 잤다. 대부분은 깨지도 않았다. 이 자리까지 군대를 끌고 온 사람이 있어서 된 일이었다. 그것은 사실이라 적어 둔다.
---
^ d48a wide 50 50 1.03
[케인 l, 마일스 r]
케인의 포대는 둑 앞에서 가장 낮은 데 있었다. 밤새 샌 물이 그리로 모였다. 열 사람은 손을 들고 올라왔다. 케인은 탄약 상자에 앉아 있었다. 옆구리를 누르고 있었다. 잔이 하나 남아 있었다. 물통의 마지막 물이었다.

케인: 마시게.
마일스(down): 똑같이 나누라고 하셨습니다.
케인(down): 열둘이 아니라 열하나로 다시 나누게. 셈은 자네가 하지 않나.
마일스(down): …계산이 안 맞습니다.
케인: 마지막 여섯 발은 자네 계산이 틀렸네. 처음으로.

마일스는 바닥을 보고 있었다. 여섯 발이 모두 짧게 떨어졌다. 짧은 거리가 여섯 번 다 똑같았다.
---
[케인:down l]
마일스는 잔을 비우고 올라왔다. 돌아보지 말라고 해서 돌아보지 않았다. 물이 케인의 장화를 넘었다. 케인이 손을 담갔다가 입에 댔다. 고원에서 난 사람이었다. 바다를 만져 본 것은 처음이었다.

케인(down): …짜군.

아침에 우리가 내려갔을 때 물통이 떠 있었다. 아이가 쓰는 작은 물통이었다. 뚜껑이 닫혀 있었다.
---
~ dam_wall_night 0 0 1.05 0 -4 1.12 dusk
[서니 l, 바질 r]
서니는 사흘째 돌을 날랐다. 손바닥에 물집이 네 개 생겼다. 셋은 터졌다. 학교 식당에서 온 바질이 도시락을 내려놓았다.

바질: 언제까지 할 거야.
서니: 이거요, 오늘 안 끝나요. 내일도 안 끝나고요. 내년에도 안 끝난대요!

농담이라고 말하지 않았다. 서니는 다음 돌을 집었다. 셋째 날에 처음으로 자기 이름을 돌 밑에 적었다.
---
~ dam_top 0 0 1.05 4 0 1.12
^ d48b wide 50 50 1.03
[페이지 l, 리드 r]
페이지는 점검표를 둑의 정문에 못으로 박았다. 봉투에 넣지도 않았고 청장의 승인도 받지 않았다.

<<card 그랜드 버라지 점검표. 99년 10월 4일
상태 | **이상 있음**
남은 수명 | 열두 해. 어쩌면 열한 해
~ 누구나 볼 것. 점검관 페이지 올던
>>

리드: 발표는 확인한 다음에—
페이지: 확인했습니다. 스물두 해 동안 했습니다.

사람들이 문 앞에 모였다. 소리 내어 읽는 사람이 있었고, 처음부터 다시 읽는 사람이 있었다. 맨 뒤에서 누가 물었다. 그럼 이제 무엇이 우리를 지켜 주느냐고. 옆 사람이 바다 쪽의 큰 대포를 보았다.

에코가 규정집을 페이지에게 돌려주었다. 깃털은 23쪽에 그대로 있었다.`,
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
      for (const [m, p, at, q] of C12) { const u = k.foe(S, [m, p, at, { name: '케인의 병사', hpK: { story: 2.8, normal: 3.8, hard: 3.8 }[S.diff] * (p === 'cain' ? 1.2 : 1), ...q }]); u.cup = 1; if (u.calm) { u.tag = '잔을 들고 앉아 있다'; u.tagC = '#F4EBD3'; } }
      S.gun = [[18, 2], [18, 8], [19, 5]].map(([x, y], i) => { const u = k.spawn(S, 'gun' + i, 'none', 'depot', 'e', x, y, { hpK: 0.55 }); u.name = '케인의 포'; u.prop = 'shellbox'; u.weapons = []; u.x = x; u.y = y; u.cup = 1; return u; });
    },
    rules: [
      { turn: (S, k) => {
          const ev = []; if (S.turn > 1) { const lo = Math.min(...twelve(S).map(u => u.hp / u.mhp)), hi = Math.max(...twelve(S).map(u => u.hp / u.mhp)); share(S); if (hi - lo > 0.04) ev.push({ t: 'note', text: `케인의 부대가 힘을 똑같이 나누었다. 모두 ${Math.round(avg(S) * 100)}%` }); if (Kit.once(S, 'sh')) ev.push(...Kit.talk('*케인: 다친 만큼 나누게. 한 사람만 아프면 안 되네.\n에코: 한 대를 때려도 열둘이 나눠 맞아. 한 대만 노리지 말고 골고루 때려도 돼.')); }
          const cn = Kit.get(S, 'cain'); if (cn.calm && pool(S) <= 0.62) { cn.calm = 0; cn.tag = null; ev.push({ t: 'look', id: 'cain' }, ...Kit.talk('*케인: 이제 내 차례군. 나만 앉아 있으면 셈이 안 맞지.')); }
          if (S.turn === 3) { const u = k.spawn(S, 'paige', 'paige', 'gatekeeper', 'p', 2, 9, { ...k.D.gear(S.save, 'paige', 'd48'), will: 115 }); ev.push({ t: 'banner', text: '게이트키퍼', sub: '페이지 올던, 스스로 옴' }, { t: 'look', id: u.id }, { t: 'join', id: u.id }, ...Kit.talk('페이지: 넷째 구간이 가장 약합니다. 거기 서 계신 분, 두 걸음 왼쪽입니다.\n에코: 왔네.\n페이지: 사령관님 때문에 온 게 아닙니다. 둑 때문에 왔습니다.\n리드: …확인했다.')); }
          const g = S.gun.filter(u => u.hp > 0 && !u.gone).length, n = Math.min(g, S.turn < 3 ? 1 : 2), l = secs(S).slice(); S.aim = []; for (let i = 0; i < n && l.length; i++) S.aim.push(l.splice(Math.floor(S.r() * l.length), 1)[0].id);
          if (S.turn === 7) ev.push(...Kit.talk('에코: 이번 것들 짧아. 전부 같은 만큼 짧아.\n슬론: 마일스 루크는 틀린 적이 없는 사람입니다.\n에코: 그러니까.')); return ev; },
        before: S => {
          const ev = []; for (const id of S.aim) { const c = Kit.get(S, id); if (!c || c.hp <= 0) continue; if (S.turn >= 7) { S.shorts++; ev.push({ t: 'sound', id: 'cannon' }, { t: 'wait', ms: 200 }, { t: 'sound', id: 'boom' }, { t: 'pop', id, text: '짧다', c: '#CFE6D6' }); continue; }
            const b = S.units.filter(u => u.side === 'p' && Core.alive(u) && Core.dist(u, c) <= 1).sort((a, b) => (b.wall || 0) - (a.wall || 0) || b.hp - a.hp)[0]; ev.push({ t: 'sound', id: 'cannon' }, { t: 'wait', ms: 240 }, { t: 'shake', ms: 420 }, { t: 'sound', id: 'boom' });
            if (b) { const d = Math.min(b.hp - 1, Math.round(b.mhp * (b.wall ? 0.12 : 0.2))); b.hp -= d; ev.push({ t: 'pop', id: b.id, text: '막았다 ' + d, c: '#F0BE3C' }); } else { const d = Math.min(c.hp, Math.round(c.mhp * { story: 0.2, normal: 0.26, hard: 0.3 }[S.diff])); c.hp -= d; ev.push({ t: 'pop', id, text: String(d), c: '#FF9C86' }); } }
          for (const u of S.units) u.wall = 0; return ev; },
        menu: (S, u) => { const c = nearSec(S, u); if (!c) return []; const out = [], f = FIX[u.id] || [0.12, '금을 메운다']; if (c.hp < c.mhp) out.push({ id: 'fix', label: f[1], desc: `${c.name} +${Math.round(f[0] * 100)}%`, ico: 'mend' }); if (S.aim.includes(c.id)) out.push({ id: 'wall', label: '몸으로 막는다', desc: '다음 포탄을 대신 맞는다. 덜 다친다', ico: 'hatch' }); return out; },
        act: (S, u, id) => { const c = nearSec(S, u); if (id === 'fix') { const f = FIX[u.id] || [0.12], n = Math.min(c.mhp - c.hp, Math.round(c.mhp * f[0])); c.hp += n; return [{ t: 'sound', id: 'hammer' }, { t: 'pop', id: c.id, text: '+' + n, c: '#CFE6D6' }, ...(f[2] && Kit.once(S, 'fx' + u.id) ? Kit.talk(f[2]) : [])]; } if (id === 'wall') { u.wall = 1; return [{ t: 'sound', id: 'clank' }, { t: 'pop', id: u.id, text: '막고 선다', c: '#F0BE3C' }]; } return null; },
        hud: S => { const m = secs(S).slice().sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0]; return [{ k: '케인의 열두 대', v: Math.round(pool(S) * 100) + '%' }, ...(m ? [{ k: m.name, v: Math.round(m.hp / m.mhp * 100) + '%' }] : [])]; },
        marks: S => S.aim.map(i => Kit.get(S, i)).filter(c => c && c.hp > 0).map(c => ({ kind: 'shell', x: c.x, y: c.y })),
        check: S => { const b = S.sec.find(c => c.hp <= 0); if (b) return { lose: `${b.name}이 열렸다` }; const c = Kit.get(S, 'cain'); return pool(S) <= 0.3 || c.hp <= 0 ? { win: 1 } : S.turn > 14 ? { win: 1 } : null; } },
    ],
    on: { 5: '레프티: 저 포, 내가 만든 거 아니야. 그래서 더 화가 나. 못 만들었잖아!\n*케인: 물러설 데가 없는 사람은 못 만든 것도 쓰네.' },
    intro: `
*케인: 듣고 있나. 케인 로크다. 이제 셈을 끝내러 왔네.
리드: 투항하면 규정대로 대우한다.
*케인: 자네 우물은 아직 젖어 있나.
리드: …
*케인: 그 벽 뒤에 다 있지 않나. 똑같이 나누세.`,
    goal: ['네 구간을 지키면서 케인의 열두 대를 멈춘다', '턴이 바뀌면 케인의 부대는 남은 HP를 똑같이 나눈다. 모두 합쳐 30%까지 깎으면 끝난다. 포탄이 떨어질 구간은 한 턴 먼저 보인다. 옆에 서 있으면 대신 맞고, 포를 부수면 줄어든다'],
    result: S => { const m = Math.min(...S.sec.map(c => c.hp / c.mhp)); return { parts: m > 0.6 ? 6 : m > 0.3 ? 4 : 2, note: `가장 약한 구간 ${Math.round(m * 100)}%`, flags: {} }; },
    outro: `*케인: …그만 쏘게. 다들 손 들고 올라가게. 물이 들어오네.\n*마일스: 대장님은요.\n*케인: 나는 조금 앉아 있겠네.`,
  },
});
}
