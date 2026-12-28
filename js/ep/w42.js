// 물길 42화 「빈 조종석」: 스캐어크로 이백 대. 투지가 오르지 않고 말이 통하지 않는다. 소금물로 눈을 가리면 가까운 것끼리 쏜다
{
const ROWS = 20, foe1 = (o = {}) => ({ name: '스캐어크로 열 대', hpK: 1.02, ...o });
const left = S => Math.max(0, ROWS - S.units.filter(u => u.side === 'e' && (u.hp <= 0 || u.gone)).length);
const veil = (S, u, n) => { u.blind = Math.max(u.blind || 0, n); u.tag = '소금막'; u.tagC = '#DDE7F2'; return { t: 'pop', id: u.id, text: '안 보인다', c: '#CFE3FF' }; };
const wet = (S, u) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => S.terr[u.y + b] && S.terr[u.y + b][u.x + a] === 'w');
Kit.add('w42', {
  title: '빈 조종석', en: 'The Empty Cockpit', when: '조약 98년 11월', where: '운하 제2공구', thumb: 'canal_works',
  mood: { before: 'wind', after: 'wind', prep: 'fight' },
  before: `
= 조약 98년 11월 12일 : 제2공구, 오늘 판 길이 사백 미터. 제5조를 새로 씀. // 제5조는 "연장에게 화내지 말 것." 페이지가 자기 삽을 걷어찬 날이었음
~ canal_works 0 0 1.05 4 0 1.12
<<paper 스캐어크로 4형. 사용 설명서 1쪽
1. 망설이지 않습니다.
2. 지치지 않습니다.
3. **유족이 없습니다.**
4. 정지 단추는 조종차에 있습니다.
~ 잘 보이는 곳에 보관하십시오
>>

[대시 l, 에코 r]
대시가 참모본부의 쓰레기통에서 가져온 설명서였다. 열두 쪽이었다.

대시: 저는 원래 설명서를 안 읽습니다만, 이건 끝까지 읽었습니다. 두 번요.
에코: 뭐가 있었어.
대시: 없는 게 있었습니다. "사람"이라는 말이 한 번도 안 나옵니다.
---
[리드 l, 페이지 r]
이백 대가 온다고 했다. 우리는 천막에 모여 앉아 할 수 있는 일을 종이에 적었다. 이름을 부른다. 겁을 준다. 도망갈 길을 열어 준다. 집에 가라고 한다. 열두 해 동안 그렇게 이겼다. 페이지가 한 줄씩 줄을 그었다. 종이가 다 까매졌다.

페이지: 남은 항목이 없습니다.
리드: 말을 걸 사람이 없네요, 저쪽에.
페이지: 겁을 먹을 사람도 없습니다.
리드: …그게 제일 비싼 부분이었겠어요.
---
^ w42a wide 50 50 1.03
[스카이 l, 에코 r]
스카이는 천막 밖에 나가 있었다. 웰스프링의 유리창을 닦는 중이었다. 물보라가 마르면 창에 하얀 막이 앉는다. 닦아도 이튿날이면 또 앉는다. 스카이가 걸레를 든 채로 섰다.

스카이: 할머니 왼쪽 눈이 이랬어요. 나중에요. 다 하얗게 보인댔어요.
에코(down): 응.
스카이(down): 그래서 누가 다가오면 다 저인 줄 알았어요. 아무나 안아 줬어요.
스카이: 저것들도 눈은 유리잖아요.`,
  after: `
~ canal_works 4 0 1.12 0 0 1.05 dusk
이백 대가 넘어지는 데에 한나절이 걸렸다. 넘어지는 동안 아무도 소리를 지르지 않았다. 저쪽에서도 이쪽에서도 그랬다. 이겼을 때 모자를 던지는 사람들이 있는데, 그날은 모자가 다 머리에 있었다.
---
^ w42b wide 50 52 1.04
[]
언덕 뒤에 조종차 한 대가 서 있었다. 문이 열리고 한 사람이 걸어 나왔다. 두 손을 들고 있었는데, 한 손에 도시락을 들고 있었다. 내려놓을 데를 못 찾은 것 같았다.
---
[서니 l, 리드 r]
서니: 안녕하세요. 항복할게요. 저밖에 없어요.
리드: 이백 대를, 혼자서요?
서니(down): 아니요. 아무도 안 했어요. 저는 멈추라고 했거든요. 정지 단추를 눌렀는데요. 안 멈췄어요. 그래서 또 눌렀어요. 마흔 번쯤요.

레프티가 넘어진 한 대의 가슴을 열었다. 정지 명령을 받는 선이 잘려 있었다. 싸우다 끊긴 것이 아니었다. 자른 자리가 반듯했고, 끝에 마개까지 끼워져 있었다. 두 번째 것도 그랬다. 열 대를 열고 그만두었다.
---
[서니:down l, 에코 r]
에코: 언제부터.
서니(down): 몰라요. 석 달 동안 제가 몰았거든요. 가라고 하면 가고, 서라고 하면 섰어요. 근데 그게요. 원래 서려던 때였나 봐요. 저는 제가 세운 줄 알았어요.

농담이에요, 하고 덧붙일 자리였다. 우리는 기다렸다. 서니는 덧붙이지 않았다. 입이 웃는 모양을 만들려다가 말았다.

서니(down): 이제 군대에서 이런 거 만들 때, 사람은 빼려나 봐요. 저 있잖아요. 끝나면 뭐 하지, 그 말 이제 못 하겠어요. 끝났는데 뭐 할지 진짜로 몰라서요.
서니(down): 여기서는 저, 뭐 하면 돼요?
리드: …점심은 먹었어요?
서니: 네?
리드: 제1조예요. 그것부터 해요.
---
~ scare_gate 0 0 1.05 4 0 1.12
[레프티 l, 페이지 r]
고장 난 이백 대로 수문 하나를 만들었다. 레프티가 가로대를 잘라 문살을 짜고, 페이지가 도면을 그렸다. 가로대마다 총을 매달았던 구멍이 있었다. 레프티는 메우지 않았다. 물 빠지는 데 좋다고 했다.

페이지: 여닫는 장치가 아직 없습니다. 신뢰할 수 있는 부품이 필요합니다.

서니가 조종차에 다녀왔다. 손에 빨간 단추를 들고 있었다. 뒤에 전선이 달려 있었다. 뜯어 온 것이다. 마흔 번 넘게 눌린 자리가 반들반들했다.

수문 옆에 그 단추를 달았다. 누르면 문이 선다. 서니는 아침마다 한 번씩 눌러 보았다. 문은 매번 섰다.`,
  battle: {
    look: 'canal', ground: 'gw42', base: ',', music: 'fight', item: 'stopkey', dmg: 0.9,
    map: [
      '2,,,,,,,,,,,,,,,,,,,',
      '2,,,,,,,,,,,,,,,,,,,',
      '2,,cc,,,,,,,,,,,,,,,',
      '2,,,,,,,,,,,,,,cc,,,',
      '2,,,,,,,,,,,,,,,,,,,',
      ',,,,,,,,,wwwwwwwwwww',
      ',,,,,,,,,wwwwwwwwwww',
      '3,,,,,,,,,,,,,11,,,,',
      '3,,,,,,,,,,,,,111,,,',
      '3,,cc,,,,,,,,,11,,,,',
      '3,,,,,,,,,,,,,,,,,,,',
      '3,,,,,,,,,,,,,,,,,,,'],
    marks: '123', start: '1',
    party: { must: ['reed', 'echo', 'skye', 'paige'], pick: ['colt', 'tally', 'lefty', 'dash', 'cash', 'flint'], not: ['sunny'], n: 7 },
    foes: [['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '2', foe1()], ['scarecrow', 'auto', '3', foe1()], ['scarecrow', 'auto', '3', foe1()], ['scarecrow', 'auto', '3', foe1()]],
    hard: [['scarecrow', 'auto', '2', foe1()]],
    props: [{ img: 'tent', x: 17, y: 9, w: 2, h: 2 }, { img: 'crane', x: 17, y: 1, w: 2, h: 2, tall: 1 }, { img: 'cartbroken', x: 15, y: 3 }, { img: 'stump', x: 6, y: 9 }],
    setup(S) {
      const P = { reed: [12, 7], echo: [15, 8], skye: [13, 4], paige: [12, 9] }, Q = [[11, 4], [13, 9], [15, 4]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      S.tank = 3; for (const u of S.units) if (u.side === 'p') u.w0 = u.will;
    },
    rules: [
      { // 스캐어크로 열 대가 한 덩어리. 자리가 비면 뒤에서 채운다
        turn: (S, k) => { const cap = { story: 5, normal: 7, hard: 8 }[S.diff], all = S.units.filter(u => u.side === 'e').length, on = Kit.foes(S).length; let n = S.turn < 2 ? 0 : Math.min(cap - on, ROWS - all, 4); while (n-- > 0) k.foe(S, ['scarecrow', 'auto', n % 2 ? '2' : '3', foe1()]);
          const sk = Kit.get(S, 'skye'); for (const u of Kit.foes(S)) { if (S.turn >= 6 && Core.alive(sk)) u.lock = 'skye'; }
          return S.turn === 6 && Core.alive(sk) ? Kit.talk('스카이: 어? 다 저를 봐요. 눈 가린 게 누군지, 배웠나 봐요.\n리드: 스카이 앞을 막아요!') : []; },
        fought: S => { for (const u of Kit.ours(S)) if (u.w0 != null && u.will > u.w0) u.will = u.w0; return []; },
        hud: S => [{ k: '남은 스캐어크로', v: `${left(S) * 10}대` }],
        check: S => left(S) <= 0 ? { win: 1 } : S.turn > 15 ? { lose: '공사장이 무너졌다' } : null },
      { // 눈 가리기
        menu: (S, u) => { const L = []; if (u.id === 'skye') { const n = Kit.near(S, u, 3, 'e').length; if (S.tank > 0 && n) L.push({ id: 'spray', label: '소금물을 뿌린다', desc: `세 칸 안의 ${n}무리가 두 턴 동안 앞을 못 본다. 둘 넘게 가리면 다들 투지가 5 오른다. 물통 ${S.tank}/3`, ico: 'water' }); if (S.tank < 3 && wet(S, u)) L.push({ id: 'fill', label: '물통을 채운다', desc: '운하에서 물을 빤다', ico: 'water' }); } else if (wet(S, u) && Kit.near(S, u, 2, 'e').some(v => !v.blind)) L.push({ id: 'kick', label: '물을 끼얹는다', desc: '두 칸 안의 가장 가까운 무리가 한 턴 동안 앞을 못 본다', ico: 'water' }); return L; },
        act: (S, u, id) => { if (id === 'fill') { S.tank = 3; return [{ t: 'sound', id: 'water' }, { t: 'pop', id: u.id, text: '물통 3', c: '#CFE3FF' }]; } if (id === 'kick') { const v = Kit.near(S, u, 2, 'e').filter(v => !v.blind).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; return [{ t: 'sound', id: 'water' }, veil(S, v, 1)]; } if (id !== 'spray') return null; S.tank--; const l = Kit.near(S, u, 3, 'e'), ev = [{ t: 'sound', id: 'water' }, ...l.map(v => veil(S, v, 2))]; S.flags.veil = (S.flags.veil || 0) + l.length; if (l.length > 1) for (const p of Kit.ours(S)) { Core.addWill(p, 5); p.w0 = p.will; } if (Kit.once(S, 'sp1')) ev.push(...Kit.talk('스카이: 소금막이에요. 닦을 줄 모르면 계속 하얘요.\n에코: 서로 쏜다. 저것들, 제일 가까운 걸 쏴.')); return ev; },
        enemy: (S, u) => { if (!u.blind) return null; u.blind--; if (!u.blind) u.tag = ''; const near = S.units.filter(v => v !== u && Core.alive(v) && !v.still && Core.dist(v, u) <= 5).sort((a, b) => Core.dist(a, u) - Core.dist(b, u) || (a.side === 'e' ? -1 : 1))[0]; if (!near) return [{ t: 'pop', id: u.id, text: '허공을 쏜다', c: '#CFE3FF' }]; if (near.side === 'p' && S.r() < 0.5) return [{ t: 'snipe', from: { x: u.x, y: u.y }, id: near.id, dmg: 0 }]; const d = Math.min(near.hp - (near.side === 'p' ? 1 : 0), Math.round(near.mhp * (near.side === 'e' ? 0.4 : 0.1))); near.hp -= d; const ev = [{ t: 'snipe', from: { x: u.x, y: u.y }, id: near.id, dmg: d }]; if (near.side === 'e') S.flags.self = (S.flags.self || 0) + 1; if (near.hp <= 0) ev.push({ t: 'leave', id: near.id }); return ev; },
        hud: S => [{ k: '물통', v: `${S.tank}/3` }] },
    ],
    on: {
      2: `
리드(shout): 거기, 멈춰요! 얘기 좀 해요!
에코: 리드. 아무도 안 타고 있어.
리드: 알아요. 버릇이에요.`,
      4: `
*서니: 저기요. 조종차인데요. 정지 눌렀는데요. 어… 또 눌렀는데요.
대시: 방금 누가 농담한 겁니까?
*서니: 아니요. 이번엔 진짜 아니에요.`,
      7: `
페이지: 이겨도 기세가 오르지 않습니다. 이상한 일입니다.
에코: 이긴 것 같지가 않아서 그래.`,
      9: `
*서니: 서른여덟, 서른아홉… 이거 단추만 있고 뒤에 아무것도 없는 거 아니에요?`,
    },
    intro: `
에코: 한 덩어리가 열 대야. 스무 덩어리. 심장 소리가 하나도 없어.
페이지: 쓰러뜨려도 우리 투지는 오르지 않습니다. 겁을 먹는 쪽이 없기 때문입니다.
스카이: 대신 제가 눈을 가릴게요. 웰스프링 옆 세 칸까지 닿아요. 물통은 운하에서 채우고요.
스카이: 눈이 가려지면 제일 가까운 걸 쏠 거예요. 우리가 제일 가까우면 안 돼요. 확률은… 그냥, 떨어져 있어요.`,
    goal: ['스캐어크로 이백 대를 멈춘다', '쓰러뜨려도 투지가 오르지 않는다. 웰스프링이 소금물을 뿌리면 앞을 못 보고 가장 가까운 것을 쏜다. 한 번에 두 무리 넘게 가리면 투지가 오른다. 물가에 선 기체도 물을 끼얹을 수 있다'],
    result: S => ({ parts: 2 + Math.min(4, Math.floor((S.flags.self || 0) / 2)), note: `저희끼리 쏜 횟수 ${S.flags.self || 0}` }),
    outro: `
에코: …조용해. 처음부터 조용했는데, 더 조용해.
*서니: 저, 나가도 돼요? 문이 안에서 열리긴 하거든요.`,
  },
});
}
