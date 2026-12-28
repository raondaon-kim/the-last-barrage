// 둑 38화 「도서관」: 부서진 기체 자리에서 불이 난다. 빨리 이길수록 빨리 탄다. 다친 적은 길이 열려 있으면 스스로 물러난다
{
const H = (mech, pilot, at, q) => [mech, pilot, at, { name: '수도 수비대', ...q }], OUT = { x: 19, y: 6 };
const LIB = [[9, 4], [10, 4], [11, 4], [8, 2], [8, 3], [12, 2], [12, 3], [9, 1], [10, 1]];
const burn = (S, x, y) => { if (!Kit.inside(S, x, y) || '#'.includes(S.terr[y][x]) || S.burnt.has(x + ',' + y) || S.fires.some(f => f.x === x && f.y === y)) return 0; S.fires.push({ x, y, a: 0 }); return 1; };
Kit.add('d38', {
  title: '도서관', en: 'The Library at Highcrown', when: '조약 97년 10월', where: '카르덴의 수도 하이크라운', thumb: 'library',
  mood: { before: 'route_d', after: 'route_d', prep: 'barrage' },
  before: `
= 조약 97년 10월 9일 : 카르덴 수도 하이크라운 점령. 아군 피해 경미. // '경미' 자리에 서른한 명의 이름을 적어 넣음. 칸이 모자라 뒷면까지 씀
~ bell_city 0 0 1.05 4 0 1.12
우리는 벨모어를 지나서 갔다. 종탑에 종이 하나 걸려 있었다. 전에는 삼백예순다섯 개였다. 날마다 다른 종이 아침을 알렸다고 안내서에 적혀 있었다. 지금은 날마다 같은 종이 울린다. 에코가 그 앞에서 차를 세우게 했다가, 다시 가자고 했다.
---
~ valley_bare 0 0 1.05 4 0 1.12
[체이스 l, 대시 r]
<<plan 하이크라운
05시 | 남문으로 들어간다
09시 | 광장
**11시** | 케인의 사령부. 북문 앞
>>

체이스: 열한 시에 북문이야. 케인이 거기 있어. 잡으면 끝나. 겨울 전에 끝난다고.
대시: 저는 원래 퇴로만 그립니다만. 이번에는 저쪽 퇴로를 그렸습니다. 동쪽 큰길입니다.
체이스: 적의 퇴로를 왜 그려?
대시: 길이 있으면 달아납니다. 없으면 싸웁니다. 제가 잘 압니다.

[리드 r]
리드는 동쪽 큰길에 연필로 동그라미를 쳤다. 비워 두라는 표시였다.
---
~ library 0 0 1.05 4 0 1.12
<<notebook 하이크라운 도서관. 연체 도서
'산양 기르기' | 3주. 빌린 분 이사
'고원의 별자리' | 11주. 아이가 베고 잔다고 함
'항복하는 법' | 10년. 참모본부. **독촉 41회**
'바다' | 40년. 아직 기다림
~ 전쟁 중에도 문을 엽니다. 반납함은 현관에 있습니다
>>

[마르타 l, 줄리언 r]
사서 마르타는 창문이 깨지는 동안에도 카드를 넘기고 있었다. 그 옆에서 줄리언이 앞치마를 두르고 책을 꽂았다. 전에 이 나라의 총리였다. 산을 넘어 달아났다가 돌아왔는데, 받아 주는 데가 여기뿐이었다.

줄리언: 지, 지하에 천구백 명입니다. 서고까지 찼습니다.
마르타: 이천이에요. 방금 백 명 더 받았으니까.
줄리언: 여기는 안전합니까?
마르타: 종이가 사십만 권인데 안전하겠어요. 자, 과학은 오른쪽.`,
  after: `
~ library_fire 0 0 1.05 4 0 1.12
리드는 네 시간을 멈추었다. 앞서 가던 대대에도 멈추라고 했다. 서 있는 부대는 표적이 된다. 네 시간 동안 서른한 명이 죽었다.

이천 명이 나왔다. 나오는 사람마다 책을 한 권씩 안고 있었다. 마르타가 문 앞에서 한 권씩 들려 보냈다. 대출 카드도 썼다. 이천 장이었다.

{libline}
---
^ d38a wide 50 50 1.03
[마르타 l, 리드 r]
마르타: 거기 서 계신 분. 어른이 빈손으로 있네.
리드: 저는 헤이븐 사령관입니다.
마르타: 이름이요. 직업 말고.
리드(down): …리드 위트록입니다.

마르타는 새 카드를 꺼내 이름을 썼다. 빌리는 책 칸에는 '고원의 별자리'라고 적었다. 아까 돌아온 책이었다. 베고 잔 자국이 있었다.

마르타: 두 주예요. 나라는 바뀌어도 반납일은 안 바뀝니다.
---
~ highcrown 0 0 1.05 4 0 1.12 dusk
[체이스 l, 리드 r]
북문은 비어 있었다. 난로가 아직 따뜻했다. 케인은 그 네 시간에 빠져나갔다.

체이스: 열한 시에 여기 있었어. 네가 안 멈췄으면 끝났어.
리드(down): 이천 명이었어.
체이스: 알아. 케인이 살아 있으면 겨울까지 가. 겨울이 몇 명인지는 네가 제일 잘 알잖아. 안 그래?
리드(down): 알아.
체이스(down): 그럼 뭐라고 좀 해 봐. 네가 맞다고 하든가. 내가 맞다고 하든가.

둘 다 맞았다. 그래서 말이 없었다. 리드는 지도를 접었다. 접은 자리를 손톱으로 눌렀다.

리드: 다음 작전은 문서로 내리겠습니다. 부사령관.
체이스(down): …뭐?
리드: 부사령관.

체이스는 문까지 갔다가 한 번 돌아보았다. 사관학교에서 만난 날부터 위트록과 스털링이었다. 직책으로 부른 적은 없었다.
---
~ name_office 0 0 1.05 4 0 1.12 night
[에코 r]
서른한 장이 왔다. 에코는 한 장씩 읽었다. 스물둘째 장에서 멈추었다. 스물세 살이었고, 사망 장소가 '도서관 앞, 문을 잡고 있었음'이었다. 에코는 그 줄을 두 번 읽고 서랍을 열었다.
---
[]
리드의 외투 안주머니에는 대출증이 들어 있었다. 반납일에 도장이 찍혀 있었다. 조약 97년 10월 24일. 잉크가 덜 말라서 주머니 안쪽에 날짜가 거꾸로 묻었다.`,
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
    hard: [H('wolverine', 'vet', [11, 6]), H('ibex', 'gunner', [15, 5])],
    props: [{ img: 'libraryhall', x: 9, y: 2, w: 3, h: 2 }, { img: 'city_house', x: 2, y: 3, w: 2, h: 2 }, { img: 'city_house', x: 16, y: 3, w: 2, h: 2 }, { img: 'city_ruin', x: 4, y: 8, w: 2, h: 2 }, { img: 'house_grey', x: 9, y: 8, w: 2, h: 2 }, { img: 'city_ruin', x: 14, y: 8, w: 2, h: 2 }, { img: 'streetlamp', x: 7, y: 4, tall: 1 }, { img: 'streetlamp', x: 13, y: 5, tall: 1 }],
    preload: ['folk'],
    setup(S, k) { const u = k.spawn(S, 'lib', 'none', 'hall', 'n', 10, 3, { hpK: 1 }); u.name = '하이크라운 도서관'; u.x = 10; u.y = 3; u.calm = 1; S.fires = []; S.burnt = new Set(); S.fled = 0; S.fell = 0; },
    rules: [
      Kit.R.convoy([3, 4, 5, 6, 7].map((w, i) => ['cit' + i, 'folk', '책을 안은 사람들', [[10, 4], [10, 6], [0, 6]], { wait: w, mv: 3, hpK: 3 }]), { need: 4, why: '사람들을 너무 많이 잃었다', k: '광장을 나간 사람', arrive: (S, u) => Kit.once(S, 'c1') ? '마르타: 한 줄로! 뛰지 말고! 책은 가슴에 안아요! 귀퉁이 접지 말고!' : '' }),
      { init: S => { for (const u of S.convoy) u.calm = 1; }, hud: S => [{ k: '나온 사람', v: `${(S.flags.home || 0) * 400}/2000` }] },
      Kit.R.waves({ 4: { foes: [H('wolverine', 'vet', [18, 5]), H('ibex', 'gunner', [18, 8])] }, 6: { foes: [H('wolverine', 'vet', [18, 9]), H('boar', 'gunner', [17, 5])], hard: [H('grizzly', 'commander', [18, 6])], say: '*체이스: 케인의 깃발이다! 북문이야! 지금 뛰면 잡아!\n리드: …안 됩니다. 물통부터 채우세요.\n*체이스(shout): 위트록!\n리드: 물통이요.' } }),
      { // 불
        turn: S => {
          const ev = [], P = { story: 0.2, normal: 0.3, hard: 0.38 }[S.diff];
          if (S.turn === 2) { burn(S, 13, 7); burn(S, 6, 4); ev.push({ t: 'sound', id: 'crack' }, ...Kit.talk('에코: 불이야. 두 군데.\n줄리언: 여, 여기는 종이뿐입니다! 바람이 이쪽입니다!')); }
          for (const f of S.fires.slice()) { f.a++; if (f.a >= 1 && S.r() < P) { const D = [[1, 0], [-1, 0], [0, 1], [0, -1]].sort((a, b) => Math.hypot(f.x + a[0] - 10, f.y + a[1] - 3) - Math.hypot(f.x + b[0] - 10, f.y + b[1] - 3)), q = S.r() < 0.55 ? D : D.reverse(); for (const [dx, dy] of q) if (burn(S, f.x + dx, f.y + dy)) break; } }
          for (const f of S.fires.filter(f => f.a >= 5)) { S.burnt.add(f.x + ',' + f.y); if (S.terr[f.y][f.x] !== 'g') { S.terr[f.y][f.x] = 'r'; ev.push({ t: 'terr', cells: [{ x: f.x, y: f.y }] }); } }
          S.fires = S.fires.filter(f => f.a < 5);
          for (const u of S.units) if (Core.alive(u) && !u.still && S.fires.some(f => f.x === u.x && f.y === u.y)) { const d = Math.min(u.hp - (u.side === 'p' ? 1 : 0), Math.round(u.mhp * (u.side === 'n' ? 0.2 : 0.1))); u.hp -= d; ev.push({ t: 'pop', id: u.id, text: '불 ' + d, c: '#FFB27A' }); }
          const L = Kit.get(S, 'lib'), n = LIB.filter(c => S.fires.some(f => f.x === c[0] && f.y === c[1])).length; if (n) { const d = Math.round(L.mhp * 0.07 * n); L.hp = Math.max(0, L.hp - d); ev.push({ t: 'pop', id: 'lib', text: '불길 ' + d, c: '#FF9C86' }); if (Kit.once(S, 'lick')) ev.push(...Kit.talk('마르타: 창문 닫아요! 거기, 앞치마! 젖은 담요!\n줄리언: 네, 네!')); }
          return ev; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.side !== 'e') continue; S.fell++; burn(S, d.x, d.y); const D = [[1, 0], [-1, 0], [0, 1], [0, -1]].sort(() => S.r() - 0.5); for (const [dx, dy] of D) if (burn(S, d.x + dx, d.y + dy)) break; ev.push({ t: 'note', text: '부서진 기체에서 불이 번진다' }); if (S.fell === 2) ev.push(...Kit.talk('에코: 쓰러뜨린 자리마다 타. 빨리 이길수록 빨리 타.\n대시: 길을 비워 두면 다친 쪽은 갑니다. 동쪽이요. 거기 서지 마십시오.')); } return ev; },
        enemy: (S, u) => { if (u.hp > u.mhp * 0.5) return null; const open = !Kit.ours(S).some(p => p.x >= 17 && p.y >= 5 && p.y <= 7); if (!open) return null; const ev = Kit.walk(S, u, OUT, u.mv + 2); if (Core.dist(u, OUT) <= 1) { u.gone = 1; S.fled++; ev.push({ t: 'leave', id: u.id }); if (S.fled === 1) ev.push(...Kit.talk('*수비대: …길이 비어 있다. 왜 비어 있지?\n대시: 비워 뒀으니까요.')); } return ev.length ? ev : null; },
        menu: (S, u) => { const r = ['joy', 'basil'].includes(u.id) ? 2 : 1, n = S.fires.filter(f => Core.dist(u, f) <= r).length; return n ? [{ id: 'douse', label: '불을 끈다', desc: `${r}칸 안의 불 ${n}곳`, ico: 'water' }] : []; },
        act: (S, u, id) => { if (id !== 'douse') return null; const r = ['joy', 'basil'].includes(u.id) ? 2 : 1; S.fires = S.fires.filter(f => Core.dist(u, f) > r); return [{ t: 'sound', id: 'water' }, ...(Kit.once(S, 'dz') ? Kit.talk('리드: 물통 이쪽으로! 한 줄로 서서 넘겨 주세요!') : [])]; },
        marks: S => [...S.fires.map(f => ({ kind: 'fire', x: f.x, y: f.y, a: Math.min(1, 0.5 + f.a * 0.25) })), { kind: 'spot', x: OUT.x, y: OUT.y, n: '비워 둔 길', soft: 1 }],
        hud: S => { const L = Kit.get(S, 'lib'); return [{ k: '도서관', v: Math.round(L.hp / L.mhp * 100) + '%' }, { k: '물러난 적', v: S.fled }]; },
        check: S => { if (Kit.get(S, 'lib').hp <= 0) return { lose: '도서관이 탔다' }; const done = S.convoy.every(u => u.gone || u.hp <= 0); return done && (!Kit.foes(S).length || S.turn >= 12) ? { win: 1 } : { wait: 1 }; } },
    ],
    intro: `
대시: 동쪽 큰길은 비워 두십시오. 거기 서지만 않으면 됩니다.
체이스: 북문까지 두 시간이야. 여기서 오래 끌지 마.
*마르타: 거기 군인들! 도서관 앞에서는 조용히!
리드: …조용히 하랍니다. 되도록이요.`,
    goal: ['도서관에서 나오는 이천 명을 서쪽으로 내보낸다', '적이 부서진 자리에서 불이 난다. HP가 절반 밑으로 떨어진 적은 동쪽 길이 비어 있으면 스스로 물러난다. 불 옆에 서면 끌 수 있다'],
    result: S => { const L = Kit.get(S, 'lib'), p = L.hp / L.mhp; return { parts: Math.min(5, S.fled) + (p >= 0.7 ? 2 : 0), note: `물러난 적 ${S.fled}, 부서진 적 ${S.fell}`, flags: { libline: p >= 0.7 ? '도서관은 서 있었다. 유리창이 열한 장 깨졌고, 책은 네 권이 젖었다. 마르타는 네 권을 줄에 널었다.' : '도서관은 지붕이 반쯤 탔다. 동쪽 서고의 책은 건지지 못했다. 마르타는 재 속에서 카드 상자부터 찾았다. 누가 무엇을 읽었는지는 남았다.' } }; },
    outro: `
마르타: 이천. 마지막 한 분까지 이천. 문 닫습니다.
에코: 리드. 북문이 비었대.
리드: …알아.`,
  },
});
}
