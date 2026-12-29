// 둑 31화 「의자」: 참모본부 세 단을 오른다. 녹음을 틀면 듣는 사람이 비켜서고, 아는 사람이 말하면 바로 비켜선다. 때려서 지나가면 위층의 귀가 닫힌다
{
const SP = [[11, 11], [8, 7], [5, 2]], tier = y => (y >= 10 ? 0 : y >= 5 ? 1 : 2), DOOR = [[8, 0], [9, 0]];
const show = u => { u.tag = u.calm ? '비켜섰다' : u.ear ? '귀 ' + u.ear : ''; u.tagC = u.calm ? '#CFE8D2' : '#F4EBD2'; };
const aside = (S, u) => { u.calm = 1; u.side = 'n'; u.ai = null; S.flags.aside = (S.flags.aside || 0) + 1; show(u); return { t: 'pop', id: u.id, text: '비켜섰다', c: '#BFE8C8' }; };
const hear = (S, t) => { const ev = []; for (const v of S.units.slice()) if (v.side === 'e' && !v.calm && Core.alive(v) && v.ear && v.id !== 'foster' && tier(v.y) === t) { v.ear--; if (v.ear <= 0) ev.push(aside(S, v)); else { show(v); ev.push({ t: 'pop', id: v.id, text: '귀 ' + v.ear, c: '#F0BE3C' }); } } return ev; };
const G = (id, name, mech, at, ear, q) => [mech, 'guardman', at, { id, name, ear, key: 1, ai: 'hold', ...q }], M = (at, ear, q) => ['cormorant', 'stern', at, { name: '헌병', ear, ai: 'hold', hpK: 0.85, ...q }];
const KNOW = {
  bern: ['newt', '뉴트: 하사님! 저예요! 감자 같이 깎던 뉴트!\n당직 하사: 너 아직 안 죽었냐.\n뉴트: 네! 금방 끝난대요!\n당직 하사: …그 말을 아직도 하냐. 가라. 나는 졸았다.'],
  holly: ['basil', '바질: 너 우리 집에서 국 외상 긋고 간 놈이지.\n경비병 홀리: …세 그릇이요.\n바질: 오늘 비켜 주면 없던 걸로.\n경비병 홀리: 고기는요?\n바질: 얘가 군인 다 됐네.'],
  falk: ['ember', '엠버: 자네 소매 단추, 내가 달았지. 스톤게이트에서.\n경비 중사: 예. 아직 붙어 있습니다.\n엠버: 그럼 됐네. 밥은 먹고 다니고?\n경비 중사: …지나가십시오. 저는 단추를 보고 있었습니다.'],
  rowan: ['chase', '체이스: 루벤. 시험 비행대에서 네 낙하산을 내가 접어 줬어. 안 그래?\n부관실 경비: 그래서 두 번 확인하고 뛰었습니다.\n체이스: 잘했어. 이번에도 확인해 봐. 저 테이프.'],
  foster: ['echo', '에코: 블레이크네 형이죠. 재작년에 문 앞까지 나와 주셨잖아요.\n문지기: …동생 물건을 갖다 주신 분.\n에코: 이 안에 그날 아침이 들어 있어요. 사십 분이요.\n문지기: 들으면, 문을 열어야 합니까.\n에코: 아니요. 들으면 돼요.\n! 문지기는 듣고, 문을 열었다'] };
Kit.add('d31', {
  title: '의자', en: 'The Chair', when: '조약 96년 1월', where: '참모본부', thumb: 'hq_lobby',
  mood: { before: 'night', after: 'elegy', prep: 'mock' },
  before: `
= 조약 96년 1월 3일 : 참모본부, 이상 없음. // 창문 네 장 깨짐. 승강기 고장. 이상 있었음
~ hq_lobby 0 0 1.05 4 0 1.12 night
그날 밤 참모본부의 문은 열려 있었다. 예순한 걸음을 걸어가서 알았다. 열린 것은 1층까지였다.

<<poster 참모본부 층별 안내
1층 | 유족 상담실
2층 | 병무
3층 | 보급. **창구는 14시에 닫음**
4층 | 기록실
5층 | 식당
6층 | 작전 지도실
7층 | 회의실
8층 | 부관실
9층 | 참모총장실
~ 승강기 고장. 바깥 비탈길을 이용할 것
>>
---
[에코 l, 리드 r]
우리는 열사흘을 유족 상담실에서 지냈다. 긴 나무 의자가 여섯 개 있었다. 팔걸이마다 같은 자리가 닳아 있었다. 아홉 해 동안 사람들이 거기를 쥐고 기다린 것이다.

리드는 테이프를 외투 안에 넣고 잤다. 자는 동안에도 두 손으로 그 자리를 눌렀다. 에코는 리드가 잘 때만 시계를 보았다.
---
~ snow_square 0 0 1.05 -3 0 1.12 snow
[체이스 l, 리드 r]
창밖에는 병사들이 있었다. 첫날은 스무 명이었다. 사흘째에 이백 명이었고, 열흘째에는 셀 수 없었다. 총을 메고 있었는데 아무 데도 겨누지 않았다. 들려 달라고 했다. 소문은 테이프보다 빨랐다.

체이스: 저 사람들 풀면 오늘 끝나. 한 시간이면 9층이야.
리드: 몇 명 죽는데?
체이스: …적으면 서른.
리드: 그럼 걸어서 올라갈게요. 아는 사람들이잖아요, 위에 있는 사람들도.

체이스는 창에 입김을 불었다가 닦았다.

체이스: 너 방금 나한테 존댓말 했다.
리드: 어? …이번만.
---
^ d31a wide 50 50 1.03
[리드 l]
이번만. 리드는 그 말을 하고 나서 잠깐 서 있었다. 전에 한 번 한 적이 있는 말이었다. 졸린 새벽에, 당번 표 앞에서였다. 우리는 못 들은 척했다. 들은 사람은 둘이었다.

참모본부의 바깥벽에는 비탈길이 돌아 올라간다. 워커를 탄 채로 보고하러 가던 시절에 만든 길이다. 세 단이고, 단마다 확성기가 있다. 점심시간을 알리는 데 쓰던 것이다.`,
  after: `
~ hq_office 0 0 1.05 4 0 1.12 night
[웨이트 l, 리드 r]
9층의 문은 잠겨 있지 않았다. 잠근 적이 없다고 했다. 마커스 웨이트는 책상 앞에 앉아 있었다. 난로에 주전자가 끓고 찻잔이 두 개 나와 있었다.

웨이트: 오래 걸렸군. 승강기를 고치라고 했는데.
리드: 이걸 들어 주십시오.
웨이트: 들었네. 확성기가 아홉 층 다 켜져 있더군. 저 친구 목소리는 나도 기억하네. 05시 20분이었지.
---
[웨이트:down l, 리드 r]
웨이트: 자네라면 바로 깨웠겠지.
리드: 예.
웨이트: 나는 깨웠네. 스물아홉에. 똑같은 경고를 받고, 그 자리에서 대피를 시켰어. 이백 명이 살았네. 다들 나를 업고 다녔지.

웨이트는 차를 따랐다. 손이 떨리지 않았다.

웨이트: 경고가 새어 나간 걸 저쪽이 알았네. 정보원 열한 명이 그 주에 다 죽었어. 우리는 눈이 멀었지. 넉 달 뒤에 구백 명이 안개 속으로 걸어 들어갔네. 나한테 경고해 줄 사람이 없어서.
---
웨이트: 그다음부터는 확인을 하네. 확인이 끝나면 늦어 있더군. 늘 그랬네.
리드: 마흔네 명이었습니다.
웨이트: 아네. 구백에서 마흔넷을 빼 보기도 했네. 숫자가 자네를 용서해 주지는 않아. 의자가 익숙해질 뿐이지.

웨이트는 외투를 입고 찻잔을 씻어 엎어 놓았다. 나가면서 리드의 어깨를 한 번 짚었다. 모자는 두고 갔다.
---
~ parliament_night 0 0 1.05 4 0 1.12
[몬트로즈 l, 리드:down r]
의회는 새벽에 열렸다. 광장의 병사들이 집에 갈 생각을 하지 않았기 때문이다. 대시의 아버지가 의장석에 있었다.

몬트로즈: 테이프를 공개하면 정부가 무너지오. 정부가 무너지면 전선이 무너지지. 석 달만 덮읍시다. 그 대신 당신이 석 달 동안 저 의자에 앉으시오.
이든: 덮으면 안 돼요, 리드.
몬트로즈: 저 병사들은 지금 누구든 좋다고 하고 있소. 누구든이 당신이면 좋겠다는 뜻이오.

리드는 외투 안을 손으로 눌렀다.

리드(down): 석 달입니다. 끝나면 틀겠습니다.
몬트로즈: 물론이오.
리드(down): 이번만입니다.
---
^ d31b wide 50 50 1.04
[]
<<order 임명
리드 위트록 소령을 임시 준장, 참모총장 직무대리에 명함
기간 | 석 달
**녹음 자료 1점은 참모총장실 금고에 보관함**
~ 헤이븐 의회
>>

에코가 테이프를 금고에 넣었다. 넣고 나서 손을 빼는 데 시간이 걸렸다. 리드가 번호를 돌렸다. 0520이었다.

의자는 생각보다 편했다.`,
  battle: {
    look: 'city', ground: 'gd31', base: 'f', music: 'parade', item: 'seat', soft: 1, lv: -1,
    map: [
      '########ff##########',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'kkkggkkkkkkkkkkkkkkk',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'kkkkkkkkkkkkkkkggkkk',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'ffffffffffffffffffff',
      'f2ffff11111111ffff2f'],
    marks: '12', start: '1',
    party: { must: ['reed', 'echo', 'chase'], pick: ['newt', 'basil', 'ember', 'dash', 'colt', 'flint', 'joy', 'cash', 'iris', 'tally', 'paige'], n: 8 },
    foes: [
      G('bern', '당직 하사', 'sandpiper', [15, 10], 2), M([10, 10], 2), M([6, 11], 1), M([18, 11], 3),
      G('holly', '경비병 홀리', 'sandpiper', [12, 7], 2), G('falk', '경비 중사', 'frigate', [4, 5], 3), M([7, 6], 2), M([9, 8], 2),
      G('rowan', '부관실 경비', 'frigate', [6, 2], 4), M([12, 2], 3), M([3, 3], 2), G('foster', '문지기', 'cormorant', [9, 1], 9, { hpK: 1.8 })],
    hard: [M([13, 11], 2), M([14, 1], 3)],
    props: [{ img: 'speaker', x: 11, y: 11 }, { img: 'speaker', x: 8, y: 7 }, { img: 'speaker', x: 5, y: 2 }, { img: 'streetlamp', x: 1, y: 12 }, { img: 'streetlamp', x: 18, y: 12 }, { img: 'crates', x: 19, y: 6 }, { img: 'filing', x: 0, y: 6 }],
    setup(S) { S.on = [0, 0, 0]; S.hot = [0, 0, 0]; },
    rules: [
      Kit.R.exit(DOOR, { must: ['reed'], only: ['reed'], k: '9층', label: '총장실로 들어간다', desc: '리드가 들어가면 끝난다', when: S => { const f = Kit.get(S, 'foster'); return !f || f.calm || f.hp <= 0; } }),
      Kit.R.limit({ story: 21, normal: 20, hard: 20 }, '날이 밝았다. 헌병 사단이 광장에 들어왔다', { k: '동트기까지' }),
      { // 귀
        turn: S => { const ev = []; for (let t = 0; t < 3; t++) if (S.on[t]) ev.push(...hear(S, t)); for (const u of S.units) if (u.ear != null && u.side === 'e') show(u); return ev; },
        menu: (S, u) => { const o = []; if (u.id === 'echo') { const i = SP.findIndex(c => Core.dist(u, { x: c[0], y: c[1] }) <= 1); if (i >= 0 && !S.on[i]) o.push({ id: 'tape', label: '녹음을 튼다', desc: '이 단의 경비병이 차례마다 듣는다. 계속 돌아간다', ico: 'mic' }); } for (const v of Kit.near(S, u, 1, 'e')) if (KNOW[v.id] && KNOW[v.id][0] === u.id) o.push({ id: 'know:' + v.id, label: '아는 얼굴이다. 말을 건다', desc: v.name, ico: 'candle' }); return o; },
        act: (S, u, id) => { if (id === 'tape') { const t = tier(u.y), ev = [{ t: 'sound', id: 'radio' }, ...hear(S, t)]; S.on[t] = 1; if (Kit.once(S, 'tape' + t)) ev.push(...Kit.talk(['*레인: 총장님, 05시 20분 경고문입니다. 복창하겠습니다.\n헌병: …저거, 그날 거야?', '*웨이트: 확인 중일세. 기다리게.\n경비병 홀리: 총장님 목소리잖아. 진짜 총장님 목소리잖아.', '*레인: 총장님. 05시 58분입니다. 총장님.\n부관실 경비: …그만 틀어 주십시오. 다 들었습니다.'][t])); return ev; }
          if (id.startsWith('know:')) { const v = Kit.get(S, id.slice(5)); return [...Kit.talk(KNOW[v.id][1]), aside(S, v)]; } return null; },
        // 아는 얼굴은 먼저 쏘지 않는다. 그 단에서 아는 얼굴을 때리면 그때부터 싸운다
        enemy: (S, u) => (KNOW[u.id] && !S.hot[tier(u.y)] ? [] : null),
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const d = Kit.get(S, s.d); if (KNOW[s.d] && d.side === 'e') S.hot[tier(d.y)] = 1; } for (const s of res.steps) if (s.kill) { const d = Kit.get(S, s.d); if (d.ear != null) { S.flags.force = (S.flags.force || 0) + 1; const t = tier(d.y); for (const v of Kit.foes(S)) if (v.ear && tier(v.y) > t && v.id !== 'foster') { v.ear++; show(v); } if (t < 2) ev.push({ t: 'note', text: '싸우는 소리가 위층으로 올라갔다. 위층의 귀가 하나씩 닫힌다' }); if (Kit.once(S, 'force')) ev.push(...Kit.talk('에코: 때려서 지나가면 위에서 듣는 사람이 줄어.\n리드: 알아. …되도록 말로 하자.')); } } return ev; },
        hud: S => [{ k: '비켜선 사람', v: S.flags.aside || 0 }, { k: '쓰러뜨린 사람', v: S.flags.force || 0 }],
        marks: S => SP.map((c, i) => ({ kind: 'spot', x: c[0], y: c[1], n: ['3층 확성기', '6층 확성기', '9층 확성기'][i], near: 1, soft: 1 })) },
      Kit.R.waves({
        4: { foes: [['sandpiper', 'stern', '2', { name: '헌병', ear: 3 }], ['sandpiper', 'stern', '2', { name: '헌병', ear: 3 }]], say: '*헌병 장교: 아래에서 올라간다! 위로 몰아!', opt: 1 },
        8: { foes: [['cormorant', 'stern', '2', { name: '헌병', ear: 3 }], ['frigate', 'stern', '2', { name: '헌병 장교', ear: 4 }]], hard: [['cormorant', 'stern', '2', { name: '헌병', ear: 3 }]], opt: 1 } }),
    ],
    on: {
      3: `
체이스: 진짜로 걸어서 올라가네. 나 같으면 벌써 뛰었어.
리드: 안 그래?
체이스: …그거 내 말이야.`,
      6: `
*웨이트: 9층일세. 다들 다치지 말게. 차를 끓여 놓았네.
에코: 확성기로 답을 하네. 저 사람.`,
    },
    intro: `
리드: 다들 준비된 거 맞죠? 되도록 안 다치게요. 우리도, 저 사람들도.
에코: 테이프는 내가 들게. 확성기 옆에 가야 틀 수 있어.
뉴트: 저기 당직 하사님, 제가 아는 분인데요!
리드: 그럼 가서 인사해.`,
    goal: ['리드가 9층의 문으로 들어간다', '에코가 확성기 옆에서 녹음을 틀면 그 단의 경비병이 차례마다 듣는다. 귀가 0이 되면 비켜선다. 이름이 있는 경비병은 먼저 쏘지 않는다. 아는 사람이 옆에서 말하면 바로 비켜선다. 쓰러뜨리면 위층의 귀가 하나씩 닫힌다. 문지기는 에코의 말을 듣는다'],
    result: S => ({ parts: Math.max(2, 2 + Math.min(6, S.flags.aside || 0) - Math.floor((S.flags.force || 0) / 2)), note: `비켜선 사람 ${S.flags.aside || 0}명, 쓰러뜨린 사람 ${S.flags.force || 0}명`, flags: { chairForce: S.flags.force || 0 } }),
    outro: `
문지기: 9층입니다. 문은 안 잠겨 있습니다. 늘 안 잠겨 있었습니다.`,
  },
});
}
