// 둑 38화 「도서관」: 도서관 지하의 시민 2000명을 내보낸다. 부서진 적 기체에서 불이 나고, 다친 적은 동쪽 길이 비어 있으면 스스로 물러난다
{
const H = (mech, pilot, at, q) => [mech, pilot, at, { name: '케인의 수비대', ...q }], OUT = { x: 19, y: 6 };
const LIB = [[9, 4], [10, 4], [11, 4], [8, 2], [8, 3], [12, 2], [12, 3], [9, 1], [10, 1]];
const burn = (S, x, y) => { if (!Kit.inside(S, x, y) || '#'.includes(S.terr[y][x]) || S.burnt.has(x + ',' + y) || S.fires.some(f => f.x === x && f.y === y)) return 0; S.fires.push({ x, y, a: 0 }); return 1; };
Kit.add('d38', {
  title: '도서관', en: 'The Library at Highcrown', when: '조약 97년 10월', where: '카르덴의 수도 하이크라운', thumb: 'library',
  mood: { before: 'route_d', after: 'route_d', prep: 'barrage' },
  before: `
@상황
+ 지난 이야기 | 리드는 탈영병 400명이 고개를 넘게 몰래 도왔다. 헤이븐군은 카르덴 땅 깊숙이 들어갔다.
+ 지금 | 헤이븐군이 카르덴의 수도 하이크라운에 왔다. 적의 지도자 케인은 북문에 있다.
+ 할 일 | 도서관 지하에 숨은 시민 2000명을 불이 번지기 전에 서쪽으로 내보낸다.
~ valley_bare 0 0 1.05 4 0 1.12
@곳 하이크라운 남쪽 골짜기 | 새벽 5시
[체이스 l, 리드 r]
체이스: 사령관님, 카르덴의 수도가 바로 앞이야. 케인은 북문 사령부에 있어.
리드: 케인은 카르덴의 지도자다. 잡으면 카르덴은 더 싸우지 못한다.
체이스: 오전 안에 북문까지 가면 잡을 수 있어. 그럼 오늘 전쟁이 끝나. 안 그래?
리드: 좋다. 남문으로 들어가서 광장을 지나 북문으로 간다.
---
[대시 l, 리드 r]
대시: 부탁이 하나 있습니다. 동쪽 큰길은 막지 말고 비워 두십시오.
리드: 적이 달아날 길을 왜 남겨 두나?
대시: 달아날 길이 없으면 끝까지 싸웁니다. 길이 있으면 도망갑니다. 저라면 그럽니다.
리드: 알겠다. 동쪽 길은 비워 둔다.
---
~ library 0 0 1.05 4 0 1.12
@곳 하이크라운 도서관 | 오전 9시
[마르타 l, 리드 r]
마르타: 여기서 싸우지 마세요! 이 건물 지하에 시민 2000명이 있어요!
리드: 2000명? 왜 도시 밖으로 피하지 않았습니까?
마르타: 새벽부터 포탄이 떨어졌어요. 지하실이 넓은 건물이 여기뿐이라 다 모인 거예요.
[줄리언 l, 리드 r]
줄리언: 저, 저는 줄리언입니다. 이 나라 총리였는데, 케인에게 쫓겨나 여기서 일합니다.
줄리언: 부서진 기체에서 불이 나면 여기까지 번집니다! 도서관이 타면 지하 사람들은 못 나옵니다!
---
[체이스 l, 리드 r]
체이스: 2000명을 다 내보내려면 4시간은 걸려. 그동안 케인이 달아난다고.
리드: 내보내지 않으면 모두 지하에서 죽는다.
체이스: 케인을 놓치면 전쟁이 겨울까지 가. 그럼 더 많이 죽어.
리드: (둘 다 맞는 말이다. 하지만 2000명은 지금 여기에 있다.)
리드: 시민부터 내보낸다. 앞서간 부대도 4시간 동안 멈춰 세워라.
체이스(down): 멈춰 있으면 적이 우리 부대를 노려. 우리 병사가 죽는다고.
리드: 알고 있다. 명령은 그대로다.
---
[에코 l, 대시 r]
에코: 케인의 수비대가 광장으로 와! 케인이 달아날 시간을 벌려는 거야.
대시: 다친 적은 동쪽 길로 보내십시오. 부서지는 기체가 줄면 불도 줄어듭니다.
---
[마르타 l, 리드 r]
마르타: 시민은 400명씩 5번에 나눠서 내보낼게요. 서쪽 길을 지켜 주세요!
리드: 맡겨 주십시오. 전 부대, 시민이 다 나갈 때까지 도서관을 지킨다!`,
  after: `
~ library_fire 0 0 1.05 4 0 1.12
@곳 하이크라운 도서관 | 오후 1시
[에코 l, 리드 r]
에코: 지하에 있던 시민들은 모두 밖으로 나왔어. 불도 꺼졌어.
리드: 도서관은 어떻게 됐나?
[마르타 l, 리드 r]
마르타: {libline}
---
~ library 0 0 1.05 4 0 1.12
^ d38a wide 50 50 1.03
마르타: 거기 사령관! 나가는 사람마다 책을 빌려줬어요. 당신도 한 권 가져가요.
리드: 저는 적군 사령관입니다.
마르타: 이름을 말해요. 대출증에는 직업이 아니라 이름을 적어요.
리드(down): …리드 위트록입니다.
마르타: 2주 뒤에 돌려줘요. 나라가 바뀌어도 빌린 책은 돌려줘야 해요.
마르타: 그리고 고마워요. 당신이 안 멈췄으면 우리는 다 죽었어요.
---
~ highcrown 0 0 1.05 4 0 1.12 dusk
@곳 하이크라운 북문 | 저녁
[체이스 l, 리드 r]
체이스: 북문은 비었어. 케인은 우리가 멈춘 4시간 동안 산으로 달아났어.
리드: 우리 쪽 피해는?
체이스: 31명이 죽었어. 앞서간 부대가 멈춰 서 있다가 포격을 맞았어.
체이스: 네가 안 멈췄으면 그 31명은 살았어. 케인도 잡고 전쟁도 끝났을 거야!
리드: 대신 시민 2000명이 죽었을 거다.
체이스(down): 그 말도 맞아. 그래도 31명한테 미안하다는 말은 해야지.
리드: (미안하다. 하지만 그 말을 하면 병사들이 내 명령을 믿지 않게 된다.)
리드: 피해는 31명. 작전은 계속한다.
체이스(down): …그게 다야?
리드: 다음 명령은 문서로 내린다, 부사령관.
체이스(down): 부사령관? 훈련생 때부터 이름으로 불렀잖아.
리드: 지금은 사령관과 부사령관이다.
체이스(down): …알겠습니다, 사령관님. 이렇게 하면 됩니까?
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 헤이븐포트, 이름의 방 | 며칠 뒤 밤
[에코 l, 리드 r]
에코: 전사자 31명의 이름이 왔어. 나는 다 읽었어. 너도 읽어 봐.
리드: 숫자는 보고받았다. 가족에게 통지서를 보내라.
에코: 이 병사는 23살이야. 시민이 다 나올 때까지 도서관 문을 잡고 있다가 죽었어.
에코: 전에는 네가 먼저 이름을 물었어. 요즘은 몇 명인지만 물어.
리드: 이름을 다 들으면 다음 명령을 내릴 수 없다.
에코(down): 그래도 들어야 해. 안 들으면 사람이 죽는 일에 익숙해져.
리드: 시간이 없다. 다음은 카르덴 고원의 드라이웰이다. 점령하고 주민에게 물을 나눠 준다.
에코(down): …알았어. 이 사람들 이름은 내가 기억할게.`,
  battle: {
    look: 'city', ground: 'gd38', base: ',', music: 'barrage', item: 'libcard', wind: 1,
    map: [
      '###,,####,,####,,###',
      '###,,####,,####,,###',
      ',,,,,,,,,###,,,,,,,,',
      ',,##,,,,,###,,,,##,,',
      ',,##,,,,,,,,,,,,##,,',
      ',,,,,,,,,,,,,,,,,,,,',
      'gggggggggggggggggggg',
      ',1,1,,,,,,,,,,,,,,,,',
      '1,1,##,,,##,,,##,,,,',
      ',1,1##,,,##,,,##,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      '###,,,###,,,###,,###'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'dash', 'chase'], pick: ['joy', 'basil', 'colt', 'newt', 'flint', 'ember', 'paige', 'cash', 'kit'], n: 8 },
    foes: [H('wolverine', 'vet', [7, 5]), H('boar', 'gunner', [10, 5]), H('wolverine', 'vet', [12, 7]), H('ibex', 'gunner', [13, 4]), H('badger', 'raider', [8, 7]), H('boar', 'gunner', [14, 6]), H('ibex', 'vet', [16, 7])],
    norm: [H('wolverine', 'vet', [14, 5], { ai: 'raid' })],
    hard: [H('wolverine', 'vet', [11, 6]), H('ibex', 'gunner', [15, 5])],
    props: [{ img: 'libraryhall', x: 9, y: 2, w: 3, h: 2 }, { img: 'city_house', x: 2, y: 3, w: 2, h: 2 }, { img: 'city_house', x: 16, y: 3, w: 2, h: 2 }, { img: 'city_ruin', x: 4, y: 8, w: 2, h: 2 }, { img: 'house_grey', x: 9, y: 8, w: 2, h: 2 }, { img: 'city_ruin', x: 14, y: 8, w: 2, h: 2 }, { img: 'streetlamp', x: 7, y: 4, tall: 1 }, { img: 'streetlamp', x: 13, y: 5, tall: 1 }],
    preload: ['folk'],
    setup(S, k) { const u = k.spawn(S, 'lib', 'none', 'hall', 'n', 10, 3, { hpK: 1 }); u.name = '하이크라운 도서관'; u.x = 10; u.y = 3; u.calm = 1; S.fires = []; S.burnt = new Set(); S.fled = 0; S.fell = 0; },
    rules: [
      Kit.R.convoy([3, 4, 5, 6, 7].map((w, i) => ['cit' + i, 'folk', '도서관의 시민들', [[10, 4], [10, 6], [0, 6]], { wait: w, mv: 3, hpK: 3 }]), { need: 4, why: '시민을 두 무리나 잃었다', k: '서쪽으로 나간 무리', arrive: (S, u) => Kit.once(S, 'c1') ? '마르타: 첫 무리 400명이 서쪽으로 나갔어요! 뛰지 말고 한 줄로 가세요!' : '' }),
      { init: S => { for (const u of S.convoy) u.calm = 1; }, hud: S => [{ k: '나간 시민', v: `${(S.flags.home || 0) * 400}/2000` }] },
      Kit.R.waves({ 4: { foes: [H('wolverine', 'vet', [18, 5]), H('ibex', 'gunner', [18, 8])], norm: [H('badger', 'raider', [18, 6], { ai: 'raid' })] }, 6: { foes: [H('wolverine', 'vet', [18, 9]), H('boar', 'gunner', [17, 5])], hard: [H('grizzly', 'commander', [18, 6])], say: '*체이스: 적이 더 온다! 케인이 북문에서 달아나려고 해! 지금 가면 잡을 수 있어!\n리드: 안 된다. 시민이 아직 다 나가지 못했다.\n*체이스: 사령관님! 지금 놓치면 전쟁이 길어진다고!\n리드: 명령이다. 자리를 지켜라.' } }),
      { // 불
        turn: S => {
          const ev = [], P = { story: 0.2, normal: 0.3, hard: 0.38 }[S.diff];
          if (S.turn === 2) { burn(S, 13, 7); burn(S, 6, 4); ev.push({ t: 'sound', id: 'crack' }, ...Kit.talk('에코: 불이 났어! 두 군데야! 옆에 서서 꺼야 해!\n줄리언: 바, 바람이 도서관 쪽으로 붑니다! 빨리 꺼 주십시오!')); }
          for (const f of S.fires.slice()) { f.a++; if (f.a >= 1 && S.r() < P) { const D = [[1, 0], [-1, 0], [0, 1], [0, -1]].sort((a, b) => Math.hypot(f.x + a[0] - 10, f.y + a[1] - 3) - Math.hypot(f.x + b[0] - 10, f.y + b[1] - 3)), q = S.r() < 0.55 ? D : D.reverse(); for (const [dx, dy] of q) if (burn(S, f.x + dx, f.y + dy)) break; } }
          for (const f of S.fires.filter(f => f.a >= 5)) { S.burnt.add(f.x + ',' + f.y); if (S.terr[f.y][f.x] !== 'g') { S.terr[f.y][f.x] = 'r'; ev.push({ t: 'terr', cells: [{ x: f.x, y: f.y }] }); } }
          S.fires = S.fires.filter(f => f.a < 5);
          for (const u of S.units) if (Core.alive(u) && !u.still && S.fires.some(f => f.x === u.x && f.y === u.y)) { const d = Math.min(u.hp - (u.side === 'p' ? 1 : 0), Math.round(u.mhp * (u.side === 'n' ? 0.2 : 0.1))); u.hp -= d; ev.push({ t: 'pop', id: u.id, text: '불 ' + d, c: '#FFB27A' }); }
          const L = Kit.get(S, 'lib'), n = LIB.filter(c => S.fires.some(f => f.x === c[0] && f.y === c[1])).length; if (n) { const d = Math.round(L.mhp * 0.07 * n); L.hp = Math.max(0, L.hp - d); ev.push({ t: 'pop', id: 'lib', text: '불길 ' + d, c: '#FF9C86' }); if (Kit.once(S, 'lick')) ev.push(...Kit.talk('마르타: 도서관에 불이 붙었어요! 불을 꺼 주세요!\n리드: 가까운 기체는 도서관으로 가라! 불부터 끈다!')); }
          return ev; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.side !== 'e') continue; S.fell++; burn(S, d.x, d.y); const D = [[1, 0], [-1, 0], [0, 1], [0, -1]].sort(() => S.r() - 0.5); for (const [dx, dy] of D) if (burn(S, d.x + dx, d.y + dy)) break; ev.push({ t: 'note', text: '부서진 기체에서 불이 번진다' }); if (S.fell === 2) ev.push(...Kit.talk('에코: 적을 부술 때마다 불이 나! 빨리 부수면 불도 빨리 번져!\n대시: 적을 반쯤만 부수십시오. 동쪽 길이 비어 있으면 스스로 물러납니다.')); } return ev; },
        enemy: (S, u) => { if (u.hp > u.mhp * 0.5) return null; const open = !Kit.ours(S).some(p => p.x >= 17 && p.y >= 5 && p.y <= 7); if (!open) return null; const ev = Kit.walk(S, u, OUT, u.mv + 2); if (Core.dist(u, OUT) <= 1) { u.gone = 1; S.fled++; ev.push({ t: 'leave', id: u.id }); if (S.fled === 1) ev.push(...Kit.talk('*수비대: 동쪽 길이 비었다! 다친 기체는 물러나라!\n대시: 됐습니다. 저 적은 그냥 보내 주십시오. 그러면 불이 안 납니다.')); } return ev.length ? ev : null; },
        menu: (S, u) => { const r = ['joy', 'basil'].includes(u.id) ? 2 : 1, n = S.fires.filter(f => Core.dist(u, f) <= r).length; return n ? [{ id: 'douse', label: '불을 끈다', desc: `${r}칸 안의 불 ${n}곳`, ico: 'water' }] : []; },
        act: (S, u, id) => { if (id !== 'douse') return null; const r = ['joy', 'basil'].includes(u.id) ? 2 : 1; S.fires = S.fires.filter(f => Core.dist(u, f) > r); return [{ t: 'sound', id: 'water' }, ...(Kit.once(S, 'dz') ? Kit.talk('리드: 물을 뿌려라! 도서관 쪽 불부터 끈다!') : [])]; },
        marks: S => [...S.fires.map(f => ({ kind: 'fire', x: f.x, y: f.y, a: Math.min(1, 0.5 + f.a * 0.25) })), { kind: 'spot', x: OUT.x, y: OUT.y, n: '적이 달아날 길', soft: 1 }],
        hud: S => { const L = Kit.get(S, 'lib'); return [{ k: '도서관', v: Math.round(L.hp / L.mhp * 100) + '%' }, { k: '물러난 적', v: S.fled }]; },
        check: S => { if (Kit.get(S, 'lib').hp <= 0) return { lose: '도서관이 불에 타서 시민이 나오지 못했다' }; const done = S.convoy.every(u => u.gone || u.hp <= 0); return done && (!Kit.foes(S).length || S.turn >= 12) ? { win: 1 } : { wait: 1 }; } },
    ],
    intro: `
대시: 동쪽 큰길에는 서지 마십시오. 다친 적이 그 길로 달아날 겁니다.
에코: 적 기체가 부서지면 그 자리에서 불이 나. 도서관 가까이에서 부수지 마.
*마르타: 조금 뒤에 첫 무리가 나가요! 서쪽 길을 열어 주세요!
체이스: 빨리 끝내고 북문으로 가자. 케인이 달아나기 전에!
리드: 시민이 먼저다. 불이 도서관에 붙으면 불부터 꺼라.
리드: 도서관이 타면 지하에 남은 시민이 다 죽는다. 전원 위치로!`,
    goal: ['도서관의 시민 2000명을 서쪽으로 내보낸다. 도서관이 타거나 시민을 두 무리 잃으면 진다', '부서진 적 기체에서 불이 난다. 불 옆에 서면 끌 수 있다. HP가 절반 밑으로 떨어진 적은 동쪽 길이 비어 있으면 스스로 물러난다'],
    result: S => { const L = Kit.get(S, 'lib'), p = L.hp / L.mhp; return { parts: Math.min(5, S.fled) + (p >= 0.7 ? 2 : 0), note: `물러난 적 ${S.fled}, 부서진 적 ${S.fell}`, flags: { libline: p >= 0.7 ? '도서관은 무사해요. 유리창이 깨지고 책 4권이 젖었을 뿐이에요. 고마워요.' : '지붕이 절반 타고 책도 많이 잃었어요. 그래도 사람은 살았으니 괜찮아요.' } }; },
    outro: `
마르타: 지하에 남은 사람은 없어요! 이제 문을 닫을게요!
에코: 리드, 정찰대가 북문에 도착했어. 비어 있대. 케인이 달아났어.
리드: …알았다. 남은 불부터 끈다.`,
  },
});
}
