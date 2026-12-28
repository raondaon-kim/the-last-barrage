// 둑 42화 「농부들」: 보리 속에 움직이는 것이 있다. 가까이 가야 총인지 낫인지 보인다. 멀리서 쏘면 빠르다
{
const T0 = [['t1', 1, 4, 1], ['t2', 0, 8, 0], ['t3', 1, 12, 1], ['t4', 0, 16, 1], ['t5', 0, 6, 3], ['t6', 1, 14, 3], ['t7', 0, 10, 2], ['t8', 1, 17, 4], ['t9', 0, 3, 3]], RAIL = 9;
const SHY = ['flint', 'echo', 'joy', 'cash', 'ember'];
const open = (S, t, k) => { if (t.known) return []; t.known = 1; if (!t.gun) { t.name = '낫을 든 농부들'; t.sit = 1; t.tag = '낫'; t.tagC = '#7FA05A'; S.farm += 3; return [{ t: 'pop', id: t.id, text: '낫이다', c: '#CFE6D6' }, ...(Kit.once(S, 'farm') ? Kit.talk('*농부: 보리 베는 중이에요! 올해 거예요! 내년에는 없대요!\n에코: 낫이야. 셋 다.') : [])]; } t.gone = 1; S.guns += 3; const u = Battles.d42.foe(S, [['stray', 'badger', 'jackal'][S.guns / 3 % 3 | 0], 'raider', [t.x, t.y], { name: '총을 든 농부들' }]); return [{ t: 'leave', id: t.id }, { t: 'join', id: u.id, quiet: 1 }, { t: 'pop', id: u.id, text: '총이다', c: '#FF9C86' }]; };
Kit.add('d42', {
  title: '농부들', en: 'Farmers', when: '조약 98년 8월', where: '점령지의 보리밭', thumb: 'occupied_field',
  mood: { before: 'field', after: 'elegy', prep: 'night' },
  before: `
= 조약 98년 8월 6일 : 점령지, 저항 세력 27 제압. // 스물일곱 명임. 열두 명은 총, 열다섯 명은 낫
~ occupied_field 0 0 1.05 4 0 1.12
<<notebook 글짓기 숙제. 제목: 우리 대장
우리 대장은 맞춤법을 틀리면 밥을 안 준다. 대장도 안 먹는다.
그래서 우리는 글씨를 잘 쓴다.
군인들이 보리를 가져간 다음부터는 틀려도 밥을 준다. 밥이 없는 날은 맞춤법을 안 본다.
대장은 열아홉 살이다. 대장한테도 어릴 때 대장이 있었다고 한다. 그 대장은 귀 한쪽이 찢어졌다고 한다.
! 참 잘했음. 띄어쓰기 하나 틀림.
>>

[플린트:down l, 콜트 r]
점령지 학교에서 걷어 온 것이었다. 수상한 말이 있는지 보라고 해서 플린트가 소리 내어 읽고 있었다. 마지막 줄 앞에서 소리가 멈추었다.

콜트: 왜 그래요, 형?
플린트(down): 로완이야. 아홉 살 때 양말 짝을 맞춰 신겼어. 휴전하던 해에 고향으로 보냈는데.
콜트: 고향이 여기예요?
플린트(down): 여기야.
---
~ map_room 0 0 1.05 4 0 1.12
[플린트 l, 리드 r]
사령관은 지도에 빨간 핀을 꽂고 있었다. 철길을 따라 여섯 개였다. 한 달 동안 열차 여섯 대가 멈추었다.

플린트: 내가 가서 말해 볼게. 하루만 줘.
리드: 하루에 열차가 두 대 지나간다. 북부 국경이 그 보리를 먹는다.
플린트: 저쪽도 그 보리를 먹어. 저쪽이 심은 거니까.
리드: 저항 세력의 대장이다, 플린트 상사.
플린트: 열아홉 살이야.
리드: 나이는 보고에 없었다. 불허한다.

콜트가 옆에서 경례했다. 확인, 하고 말했다. 요즘은 그 말을 할 때 고개를 들지 않았다.
---
~ occupied_field 4 0 1.12 0 0 1.05 dusk
[캐시 l, 에코 r]
캐시는 군대에 보리를 대고 있었다. 장부를 보다가 줄 하나에 손가락을 올려놓았다.

캐시: 내가 여기서 한 가마를 사면 헌병이 두 가마를 걷어 와. 셈이 안 맞아.
에코: 언제부터.
캐시(down): 처음부터. 나는 셈은 안 틀려. 못 본 척은 했어도.`,
  after: `
~ occupied_field 0 0 1.05 4 0 1.12 dusk
보리는 반쯤 누웠다. {shotline}

[플린트 l]
플린트는 밭 가운데에 앉아 있었다. 옆에 덩치 큰 청년이 앉아 있었다. 양말의 짝이 맞았다. 둘은 아무 말도 하지 않고 보리 이삭을 하나씩 까먹고 있었다.
---
~ hq_office 0 0 1.05 4 0 1.12
[쏜 l, 리드 r]
작전과장이 보고서를 들고 왔다. 사령관이 쓴 것이었다.

<<verdict 작전 결과 보고
저항 세력 | **27** 제압
아군 피해 | 4
~ 사령관 리드 위트록
>>

쏜: 결론부터 말하겠습니다. 이 칸은 틀렸습니다. 총을 든 사람은 열둘입니다.
리드: 구별할 시간이 없었다.
쏜(down): 제가 하얀 깃발의 밤에 쓴 말과 같습니다. 기록실에서 찾아 대 보았습니다. 글자까지 같습니다.

사령관은 칸을 보았다. 펜이 옆에 있었다. 뚜껑이 열려 있었다.

리드: 확인했다. 나가도 좋다.

펜 뚜껑이 닫히는 소리가 났다.
---
~ camp 0 0 1.05 4 0 1.12
^ d42a wide 50 50 1.03
[플린트 l, 리드 r]
의자 위에 군복이 개어져 있었다. 네모반듯했다. 벗고 나니 상사가 아니라 플린트였다.

플린트: 나 간다. 이제 가.
리드: 탈영이다.
플린트: 응. 신고해. 우리 아버지도 했어.

플린트는 문에서 한 번 멈추었다. 뒤를 보지는 않았다.

플린트: 애가 물어보더라. 우리가 뭐를 틀렸느냐고. 밥을 안 줄 정도로.
---
~ dry_harbor 0 0 1.05 4 0 1.12
[캐시 l, 에코 r]
캐시도 그 주에 갔다. 군수 계약서를 반으로 접어 사령부 우편함에 넣고, 어머니가 있는 하버스엔드로 갔다. 떠나기 전에 에코에게 장부를 맡겼다. 스물여덟 해 치였다.

캐시: 심심할 때 읽어 봐. 뒤에서부터 말고, 앞에서부터.
에코: 뭐가 있는데.
캐시: 값. 전부 값이야.
---
~ name_office 0 0 1.05 4 0 1.12 night
[에코:down l]
에코는 앞에서부터 읽었다. 사흘째 밤에 풀로 붙인 장이 나왔다. 김을 쐬어 떼었다.

<<ledger 캐시의 장부. 87년 3월. 풀로 붙인 장
판 것 | 솔트필드 지하
산 사람 | 카르덴 정보과
받은 것 | 통행증
**200**
>>

그 밑에는 아무 말도 없었다. 말하지 못했다는 말도 없었다. 에코는 등을 끄고 한참 앉아 있었다. 광장의 시계가 두 번 울렸다.
---
^ d42b wide 50 50 1.03
[]
아침에 에코는 하버스엔드로 편지를 부쳤다. 인사도 없고 서명도 없었다. 마흔네 이름만 적었다. 봉투에 붙인 우표는 장부 사이에 끼워져 있던 것이었다. 캐시가 미리 넣어 둔 값이었다.`,
  battle: {
    look: 'barley', ground: 'gd42', base: ',', music: 'night', item: 'bellrope', soft: 1,
    map: [
      'tt,,,,,,,,,,,,,,,,tt',
      ',,bbbbbbb,,bbbbbbb,,',
      ',,bbbbbbb,,bbbbbbb,,',
      ',,bbbbbbb,,bbbbbbb,,',
      ',,bbbbbbb,,bbbbbbb,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,bbbb,,,,,,,,bbbb,,',
      ',,bbbb,1,1,1,1bbbb,,',
      ',,,,,,1,1,1,1,,,,,,,',
      'gggggggggggggggggggg',
      ',,,,,,,,,,,,,,,,,,,,'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'flint', 'colt'], pick: ['cash', 'chase', 'newt', 'joy', 'dash', 'ember', 'paige', 'basil', 'kit', 'sunny', 'sloane'], n: 8 },
    foes: [],
    props: [{ img: 'train', x: 8, y: 10, w: 2, h: 1 }, { img: 'silo', x: 0, y: 5, tall: 1 }, { img: 'scarecrow', x: 9, y: 2 }, { img: 'scarecrow', x: 10, y: 4 }],
    preload: ['folk', 'depot', 'train'],
    setup(S, k) {
      const d = k.spawn(S, 'rail', 'none', 'depot', 'n', 10, RAIL, { hpK: { story: 2, normal: 1.6, hard: 1.3 }[S.diff] }); d.name = '보급 열차'; d.x = 10; d.y = RAIL; S.farm = 0; S.guns = 0; S.shotF = 0;
      S.tok = T0.map(([id, gun, x, y]) => { const u = k.spawn(S, id, 'none', 'folk', 'n', x, y, {}); u.name = '움직이는 것'; u.gun = gun; u.calm = 1; u.x = x; u.y = y; u.tag = '?'; u.tagC = '#FFE9A8'; return u; });
    },
    rules: [
      Kit.R.keep('rail', '보급 열차가 터졌다', { hud: '보급 열차' }),
      Kit.R.waves({ 4: { foes: [['stray', 'elder', [9, 0], { id: 'rowan2', name: '대장 로완', hpK: 1.5, boss: 1, ai: 'seek' }], ['badger', 'raider', [11, 0], { name: '총을 든 농부들' }]], say: '*로완: 줄 맞춰! 보리는 밟지 말고! …저 목소리 누구야?\n플린트(shout): 로완! 양말 짝 맞췄냐!\n*로완: …대장?' }, 6: { foes: [['jackal', 'raider', [18, 5], { name: '총을 든 농부들' }], ['jackal', 'raider', [1, 5], { name: '총을 든 농부들' }]], hard: [['wolverine', 'raider', [19, 6], { name: '총을 든 농부들' }]] } }),
      { turn: S => {
          if (S.turn === 3 && !S.no) { S.no = 1; const f = Kit.get(S, 'flint'); const ev = Kit.talk('*사령부: 시간이 없다. 지금부터 움직이는 것은 적으로 본다. 원거리 사격을 허가한다.\n콜트: 확인.\n플린트: 싫은데.\n리드: 뭐라고 했나, 상사.\n플린트: 쏘기 전에 말하는 거야. 이번에는. 싫어.'); if (f && Core.alive(f)) { f.weapons = []; f.bare = 1; ev.push({ t: 'note', text: '플린트가 무기를 내려놓았다. 대신 부를 수 있다' }); } return ev; } return []; },
        before: S => { const ev = [], R = Kit.get(S, 'rail'); for (const t of S.tok) { if (t.gone || t.sit) continue; let y = t.y, x = t.x; for (let i = 0; i < 2; i++) { const go = y < RAIL - 1 ? [[x, y + 1], [x + Math.sign(10 - x), y]] : [[x + Math.sign(10 - x), y]]; const c = go.find(([a, b]) => !(a === x && b === y) && !Core.at(S, a, b) && Core.terr(S, a, b).cost < 9); if (!c) break; [x, y] = c; } if (x !== t.x || y !== t.y) { const p = [{ x: t.x, y: t.y }, { x, y: t.y }, { x, y }].filter((c, i, l) => !i || c.x !== l[i - 1].x || c.y !== l[i - 1].y); t.x = x; t.y = y; ev.push({ t: 'move', id: t.id, path: p }); } if (Core.dist(t, R) <= 1) { t.gone = 1; if (t.gun) { S.guns += 3; const d = Math.round(R.mhp * 0.3); R.hp = Math.max(0, R.hp - d); ev.push({ t: 'sound', id: 'boom' }, { t: 'shake', ms: 500 }, { t: 'pop', id: 'rail', text: '폭약 ' + d, c: '#FF9C86' }); } else { S.farm += 3; ev.push({ t: 'leave', id: t.id }, ...(Kit.once(S, 'spill') ? Kit.talk('에코: 흘린 보리를 줍고 갔어. 그것뿐이야.') : [])); } if (t.gun) ev.push({ t: 'leave', id: t.id }); } } return ev; },
        moved: (S, u) => u.side === 'p' ? S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= (u.id === 'echo' ? 3 : 2)).flatMap(t => open(S, t)) : [],
        menu: (S, u) => { const out = []; if (u.id === 'flint' && S.no) { out.push({ id: 'call', label: '큰 소리로 부른다', desc: '네 칸 안의 사람들이 멈추고 총인지 낫인지 드러난다', ico: 'mic' }); const r = Kit.get(S, 'rowan2'); if (r && Core.alive(r) && Core.dist(u, r) <= 1) out.push({ id: 'rowan', label: '로완 옆에 앉는다', desc: '밥은 먹었냐', ico: 'ladle' }); } const t = S.no && !SHY.includes(u.id) && S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 6).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; if (t) out.push({ id: 'far', label: '멀리서 쏜다', desc: '총인지 낫인지는 모른다', ico: 'watch' }); return out; },
        act: (S, u, id) => {
          if (id === 'call') { const L = S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 4); return [...Kit.talk(['플린트(shout): 밥은 먹었냐! 다들 앉아! 앉으라고!', '플린트(shout): 낫은 땅에 놔! 총도 놔! 둘 다 놔!', '플린트(shout): 틀려도 밥 줄 테니까 나와!'][(S.calls = (S.calls || 0) + 1) % 3]), ...L.flatMap(t => open(S, t))]; }
          if (id === 'rowan') { const r = Kit.get(S, 'rowan2'); r.gone = 1; S.rowan = 1; const ev = [{ t: 'leave', id: r.id }]; for (const f of Kit.foes(S)) if (Core.dist(f, u) <= 6) { f.gone = 1; ev.push({ t: 'leave', id: f.id }); } return [...ev, ...Kit.talk('*로완: 대장. 저희 뭐 틀렸어요?\n플린트: 띄어쓰기 하나.\n*로완: …그거로 이렇게까지 해요?\n플린트: 앉아라. 다리 아프겠다.')]; }
          if (id === 'far') { const t = S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 6).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; t.gone = 1; t.known = 1; if (t.gun) S.guns += 3; else { S.farm += 3; S.shotF += 3; } return [{ t: 'snipe', from: { x: u.x, y: u.y }, id: t.id, dmg: 1 }, { t: 'leave', id: t.id }, ...(t.gun ? [{ t: 'note', text: '총이었다' }] : [{ t: 'note', text: '낫이었다' }, ...(Kit.once(S, 'sickle') ? Kit.talk('콜트: 확인. …낫입니다.\n플린트(shout): 봤냐! 봤으면 말해 봐!') : [])])]; }
          return null; },
        marks: S => S.tok.filter(t => !t.gone && !t.known).map(t => ({ kind: 'num', x: t.x, y: t.y, n: '?' })),
        hud: S => [{ k: '아직 모르는 것', v: S.tok.filter(t => !t.gone && !t.known).length }, { k: '총 / 낫', v: `${S.guns} / ${S.farm}` }],
        check: S => S.tok.every(t => t.gone || t.known) && S.turn >= 6 && !Kit.foes(S).length ? { win: 1 } : S.turn > 13 ? { win: 1 } : null },
    ],
    intro: `
리드: 철길까지 못 오게 막는다. 총을 든 자가 섞여 있다.
에코: 두 칸 안까지 가야 보여. 총인지 낫인지.
플린트: 추수철이야. 낫 든 사람이 더 많아.
리드: 그래서 섞여 있는 거다.`,
    goal: ['보급 열차를 지킨다', '보리 속에서 움직이는 사람은 두 칸 안까지 가야 총인지 낫인지 보인다. 셋째 턴부터 멀리서 쏠 수도 있다. 플린트는 쏘지 않고 부른다'],
    result: S => ({ parts: S.shotF ? 0 : 5, note: S.shotF ? `낫을 든 사람 ${S.shotF}명을 쏘았다` : '낫을 든 사람은 쏘지 않았다', flags: { shotF: S.shotF, shotline: S.shotF ? `밭에 낫이 ${Data.hangul(S.shotF)} 자루 떨어져 있었다. 콜트가 한 자루씩 주워서 밭둑에 나란히 놓았다. 다 놓고 나서 그 앞에 서 있었다. 확인이라는 말은 하지 않았다.` : '낫은 한 자루도 떨어지지 않았다. 콜트가 확인하고, 다시 확인했다. 이번에는 고개를 들고 말했다.' } }),
    outro: `에코: 끝났어. 다들 앉아 있어.\n리드: 스물일곱. 보고해.`,
  },
});
}
