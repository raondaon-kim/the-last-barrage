// 둑 42화 「농부들」: 보리밭에서 움직이는 사람은 가까이 가야 총인지 낫인지 보인다. 멀리서 쏘면 빠르지만 농부를 쏠 수 있다
{
const T0 = [['t1', 1, 4, 1], ['t2', 0, 8, 0], ['t3', 1, 12, 1], ['t4', 0, 16, 1], ['t5', 0, 6, 3], ['t6', 1, 14, 3], ['t7', 0, 10, 2], ['t8', 1, 17, 4], ['t9', 0, 3, 3]], RAIL = 9;
const SHY = ['flint', 'echo', 'joy', 'cash', 'ember'];
const open = (S, t, k) => { if (t.known) return []; t.known = 1; if (!t.gun) { t.name = '낫을 든 농부들'; t.sit = 1; t.tag = '낫'; t.tagC = '#7FA05A'; S.farm += 3; return [{ t: 'pop', id: t.id, text: '낫이다', c: '#CFE6D6' }, ...(Kit.once(S, 'farm') ? Kit.talk('*농부: 쏘지 마세요! 보리를 베고 있었어요!\n에코: 낫이야! 그냥 농부들이야! 쏘면 안 돼!') : [])]; } t.gone = 1; S.guns += 3; const u = Battles.d42.foe(S, [['stray', 'badger', 'jackal'][S.guns / 3 % 3 | 0], 'raider', [t.x, t.y], { name: '총을 든 농부들' }]); return [{ t: 'leave', id: t.id }, { t: 'join', id: u.id, quiet: 1 }, { t: 'pop', id: u.id, text: '총이다', c: '#FF9C86' }]; };
Kit.add('d42', {
  title: '농부들', en: 'Farmers', when: '조약 98년 8월', where: '점령지의 보리밭', thumb: 'occupied_field',
  mood: { before: 'field', after: 'elegy', prep: 'night' },
  before: `
@상황
+ 지난 이야기 | 헤이븐군이 점령지의 곡식을 다 걷어 가자, 굶주린 농부들이 열차를 습격하고 있다.
+ 지금 | 보리밭 옆 철길에서 보급 열차 6대가 습격당했다. 대장은 플린트가 키운 19살 로완이다.
+ 할 일 | 보급 열차를 지킨다. 총을 든 사람과 낫을 든 농부를 구별해야 한다.
~ occupied_field 0 0 1.05 4 0 1.12
@곳 카르덴 점령지의 보리밭 | 8월
[플린트 l, 콜트 r]
콜트: 플린트 아저씨, 이거 점령지 학교 아이들의 글짓기 숙제예요. 제목이 '우리 대장'이에요.
플린트: "우리 대장은 맞춤법을 틀리면 밥을 안 준다"… 이거 내가 하던 말인데?
콜트: 이 대장이 누군지 아세요?
플린트(down): 로완이야. 9살 때부터 내가 데리고 키웠어. 휴전 때 고향으로 보냈는데, 여기였구나.
콜트(down): 그 로완이 지금 저항 세력의 대장이에요. 보급 열차를 6대나 습격했어요.
플린트: 로완이 왜 열차를 습격해?
콜트(down): 열차에 실린 보리가 이 마을 사람들 거예요. 우리 군이 다 걷어 갔거든요.
플린트: 그럼 잘못한 건 우리잖아. 로완은 자기네 보리를 되찾으려는 거고.
콜트(down): …그래도 명령이니까요. 저는 따라야 해요.
---
~ map_room 0 0 1.05 4 0 1.12
@곳 점령군 사령부 | 같은 날
[플린트 l, 리드 r]
플린트: 사령관, 내가 로완을 만나서 말로 풀게. 하루만 줘.
리드: 안 된다. 북부 국경의 병사들이 그 보리를 먹는다. 열차를 멈출 수 없다.
플린트: 여기 사람들도 먹어야지! 자기들이 심은 보리인데 굶고 있잖아!
리드: 로완은 저항 세력의 대장이다, 플린트 대위.
플린트: 아직 19살이야! 배고픈 애들을 먹이려고 그러는 거라고!
리드: 허락하지 않는다. 오늘 밤 열차를 지킨다. 철길로 오는 자는 막아라.
플린트(down): …내가 키운 애를 나보고 쏘라는 거야?
---
~ occupied_field 4 0 1.12 0 0 1.05 dusk
@곳 보리밭 옆 철길 | 저녁
[캐시 l, 에코 r]
캐시: 에코, 나는 농부들한테 돈을 주고 보리를 사서 군대에 팔아.
캐시: 그런데 내가 한 가마를 사면 헌병이 두 가마를 그냥 빼앗아 가.
에코: 리드도 알아?
캐시: 말했지. "필요한 조치다" 한마디로 끝이었어.
캐시(down): 나도 돈 때문에 못 본 척했어. 이제는 그렇게 못 하겠어.
---
[에코 l, 리드 r]
에코: 리드, 밭에 사람들이 숨어 있어. 추수철이라 그냥 농부가 더 많을 거야.
리드: 총과 폭약을 든 자가 섞여 있다. 열차가 부서지면 국경의 병사들이 굶는다.
[플린트 l, 리드 r]
플린트: 그러니까 가까이 가서 확인하고 싸우자. 멀리서 쏘면 농부가 맞아!
리드: 시간이 되는 데까지만 확인한다. 열차가 먼저다. 출격한다.`,
  after: `
~ occupied_field 0 0 1.05 4 0 1.12 dusk
@곳 보리밭 | 싸움이 끝난 뒤
[콜트 l, 리드 r]
콜트: 열차는 지켰습니다. 밭에 있던 27명 가운데 총을 든 사람은 12명, 농부가 15명입니다.
콜트: {shotline}
리드: 27명 모두 저항 세력으로 보고한다.
콜트(down): …농부 15명까지요?
리드: 대답은?
콜트(down): …확인했습니다, 사령관님.
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 점령군 사령부 | 다음 날
[쏜 l, 리드 r]
쏜: 결론부터 말하겠습니다. 이 보고서는 거짓입니다. 27명 가운데 15명은 농부였습니다.
리드: 구별할 시간이 없었다.
쏜(down): 저도 라인포드 요새에서 항복한 사람들을 쏘게 하고, 보고서에 똑같이 적었습니다.
쏜(down): 구별할 시간이 없었다고요. 거짓말이었습니다. 그 명령은 살인이었습니다.
쏜: 그때 저를 막은 것이 사령관님의 부대입니다. 이번에는 제가 말리겠습니다. 고쳐 주십시오.
리드: 확인했다. 나가도 좋다.
쏜(down): …고치지 않으시는군요.
---
~ camp 0 0 1.05 4 0 1.12
@곳 부대 막사 | 그날 저녁
[플린트 l, 리드 r]
플린트: 군복을 벗었어. 나는 로완하고 아이들한테 갈 거야.
리드: 탈영이다, 플린트 대위.
플린트: 신고해. 우리 아버지도 나를 탈영병으로 신고했어.
플린트: 나는 배고픈 애들을 지키려고 군인이 됐어. 그런데 이 군대가 애들 밥을 빼앗잖아.
플린트: 너는 그걸 알면서도 농부를 적이라고 적었어. 그래서 떠나는 거야.
리드: (가지 말라고 하고 싶다. 하지만 보고서를 고칠 수는 없다.)
^ d42a wide 50 50 1.03
플린트: 로완이 묻더라. 자기들이 뭘 잘못했냐고. 사령관, 너는 대답할 수 있어?
---
[캐시 l, 에코 r]
캐시: 에코, 나도 떠나. 군대와 하던 장사는 끝냈어. 어머니가 계신 하버스엔드로 갈 거야.
에코: 리드한테 말은 했어?
캐시: 해 봤자 "확인했다" 하고 끝이야. 이제 리드는 우리 말을 안 들어.
캐시(down): 이 장부를 맡길게. 내가 말하지 못한 일이 적혀 있어. 꼭 읽어 줘. 미안해.
---
~ name_office 0 0 1.05 4 0 1.12 night
@곳 헤이븐포트, 이름의 방 | 3일 뒤 밤
<<ledger 캐시의 장부. 조약 87년 3월
판 것 | 솔트필드 지하 공장이 있는 자리
산 곳 | 카르덴군
받은 것 | 고향 사람들의 통행증 **200장**
>>
[에코:down l]
에코(down): (캐시가 카르덴에 알려 준 거야. 솔트필드 훈련장 지하에 무기 공장이 있다고.)
에코(down): (그래서 포격이 온 거야. 고향 사람 200명을 피란시키려고 우리가 있는 곳을 팔았어.)
^ d42b wide 50 50 1.03
에코(down): (화가 나. 하지만 캐시는 11년이 지나서라도 말해 줬어.)
에코: (캐시한테 편지를 보내자. 솔트필드에서 죽은 44명의 이름을 다 적어서.)
---
~ hq_office 0 0 1.05 4 0 1.12
@곳 헤이븐포트, 총사령관실 | 다음 날
[에코 l, 리드 r]
에코: 플린트도 캐시도 떠났어. 네가 거짓 보고를 하고 우리 말을 안 들으니까 떠난 거야.
리드: 떠난 사람은 어쩔 수 없다. 북부 국경에는 사람이 타지 않는 무인기를 보낸다.
리드: 우리 병사가 죽지 않으면 아무도 떠나지 않을 거다.
에코(down): …사람들이 왜 떠났는지 정말 모르는구나.`,
  battle: {
    late: 0,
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
      const d = k.spawn(S, 'rail', 'none', 'depot', 'n', 10, RAIL, { hpK: { story: 2, normal: 0.36, hard: 0.42 }[S.diff] }); d.name = '보급 열차'; d.x = 10; d.y = RAIL; S.farm = 0; S.guns = 0; S.shotF = 0;
      S.tok = T0.map(([id, gun, x, y]) => { const u = k.spawn(S, id, 'none', 'folk', 'n', x, y, {}); u.name = '움직이는 것'; u.gun = gun; u.calm = 1; u.x = x; u.y = y; u.tag = '?'; u.tagC = '#FFE9A8'; return u; });
    },
    rules: [
      Kit.R.keep('rail', '보급 열차가 부서졌다', { hud: '보급 열차' }),
      Kit.R.waves({ 4: { foes: [['stray', 'elder', [9, 0], { id: 'rowan2', name: '대장 로완', hpK: 1.5, boss: 1, ai: 'seek' }], ['badger', 'raider', [11, 0], { name: '총을 든 농부들', ai: 'raid' }]], norm: [['jackal', 'raider', [6, 0], { name: '총을 든 농부들', ai: 'raid' }]], hard: [['badger', 'raider', [15, 0], { name: '총을 든 농부들', ai: 'raid' }]], say: '*로완: 다들 나와! 열차를 세워서 우리 보리를 되찾자!\n플린트: 로완! 나야, 플린트! 총 내려놔!\n*로완: 대장? 대장이 왜 헤이븐군에 있어요?' }, 6: { foes: [['jackal', 'raider', [18, 5], { name: '총을 든 농부들', ai: 'raid' }], ['jackal', 'raider', [1, 5], { name: '총을 든 농부들', ai: 'raid' }]], hard: [['wolverine', 'raider', [19, 6], { name: '총을 든 농부들' }]] } }),
      { turn: S => {
          if (S.turn === 3 && !S.no) { S.no = 1; const f = Kit.get(S, 'flint'); const ev = Kit.talk('리드: 시간이 없다. 지금부터 움직이는 자는 모두 적으로 본다. 멀리서 쏴도 좋다.\n플린트: 안 돼! 농부가 더 많다고 했잖아!\n리드: 명령이다, 플린트 대위.\n플린트: 거부한다! 나는 총을 내려놓고 저 사람들을 불러서 멈추겠어!'); if (f && Core.alive(f)) { f.weapons = []; f.bare = 1; ev.push({ t: 'note', text: '플린트가 무기를 내려놓았다. 대신 큰 소리로 불러서 사람들을 멈출 수 있다' }); } return ev; } return []; },
        before: S => { const ev = [], R = Kit.get(S, 'rail'); for (const t of S.tok) { if (t.gone || t.sit) continue; let y = t.y, x = t.x; for (let i = 0; i < 2; i++) { const go = y < RAIL - 1 ? [[x, y + 1], [x + Math.sign(10 - x), y]] : [[x + Math.sign(10 - x), y]]; const c = go.find(([a, b]) => !(a === x && b === y) && !Core.at(S, a, b) && Core.terr(S, a, b).cost < 9); if (!c) break; [x, y] = c; } if (x !== t.x || y !== t.y) { const p = [{ x: t.x, y: t.y }, { x, y: t.y }, { x, y }].filter((c, i, l) => !i || c.x !== l[i - 1].x || c.y !== l[i - 1].y); t.x = x; t.y = y; ev.push({ t: 'move', id: t.id, path: p }); } if (Core.dist(t, R) <= 1) { t.gone = 1; if (t.gun) { S.guns += 3; const d = Math.round(R.mhp * { story: 0.3, normal: 0.35, hard: 0.45 }[S.diff]); R.hp = Math.max(0, R.hp - d); ev.push({ t: 'sound', id: 'boom' }, { t: 'shake', ms: 500 }, { t: 'pop', id: 'rail', text: '폭약 ' + d, c: '#FF9C86' }); } else { S.farm += 3; ev.push({ t: 'leave', id: t.id }, ...(Kit.once(S, 'spill') ? Kit.talk('에코: 떨어진 보리만 주워 갔어. 열차는 건드리지 않았어.') : [])); } if (t.gun) ev.push({ t: 'leave', id: t.id }); } } return ev; },
        moved: (S, u) => u.side === 'p' ? S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= (u.id === 'echo' ? 3 : 2)).flatMap(t => open(S, t)) : [],
        menu: (S, u) => { const out = []; if (u.id === 'flint' && S.no) { out.push({ id: 'call', label: '큰 소리로 부른다', desc: '네 칸 안의 사람들이 멈추고, 총을 들었는지 낫을 들었는지 드러난다', ico: 'mic' }); const r = Kit.get(S, 'rowan2'); if (r && Core.alive(r) && Core.dist(u, r) <= 1) out.push({ id: 'rowan', label: '로완을 설득한다', desc: '로완과 여섯 칸 안의 적이 싸움을 그만둔다', ico: 'ladle' }); } const t = S.no && !SHY.includes(u.id) && S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 6).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; if (t) out.push({ id: 'far', label: '멀리서 쏜다', desc: '여섯 칸 안의 한 무리를 쏜다. 농부일 수도 있다', ico: 'watch' }); return out; },
        act: (S, u, id) => {
          if (id === 'call') { const L = S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 4); return [...Kit.talk(['플린트: 나는 플린트다! 안 쏠 테니까 다들 그 자리에 앉아!', '플린트: 총도 낫도 땅에 내려놔! 그럼 아무도 안 다쳐!', '플린트: 배고프지? 밥 줄 테니까 이리 나와!'][(S.calls = (S.calls || 0) + 1) % 3]), ...L.flatMap(t => open(S, t))]; }
          if (id === 'rowan') { const r = Kit.get(S, 'rowan2'); r.gone = 1; S.rowan = 1; const ev = [{ t: 'leave', id: r.id }]; for (const f of Kit.foes(S)) if (Core.dist(f, u) <= 6) { f.gone = 1; ev.push({ t: 'leave', id: f.id }); } return [...ev, ...Kit.talk('*로완: 대장, 우리 보리를 되찾으려던 거예요. 우리가 뭘 잘못했어요?\n플린트: 너희는 잘못한 거 없어. 다치기 전에 그만하자. 내가 같이 있을게.\n*로완: …네. 다들 총 내려놔!')]; }
          if (id === 'far') { const t = S.tok.filter(t => !t.gone && !t.known && Core.dist(t, u) <= 6).sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; t.gone = 1; t.known = 1; if (t.gun) S.guns += 3; else { S.farm += 3; S.shotF += 3; } return [{ t: 'snipe', from: { x: u.x, y: u.y }, id: t.id, dmg: 1 }, { t: 'leave', id: t.id }, ...(t.gun ? [{ t: 'note', text: '총을 든 사람들이었다' }] : [{ t: 'note', text: '낫을 든 농부들이었다' }, ...(Kit.once(S, 'sickle') ? Kit.talk('콜트: …낫입니다. 농부들을 쐈습니다.\n플린트: 그러니까 확인하라고 했잖아! 제발 그만 쏴!') : [])])]; }
          return null; },
        marks: S => S.tok.filter(t => !t.gone && !t.known).map(t => ({ kind: 'num', x: t.x, y: t.y, n: '?' })),
        hud: S => [{ k: '확인 못 한 무리', v: S.tok.filter(t => !t.gone && !t.known).length }, { k: '총 / 낫', v: `${S.guns} / ${S.farm}` }],
        check: S => S.tok.every(t => t.gone || t.known) && S.turn >= 6 && !Kit.foes(S).length ? { win: 1 } : S.turn > 13 ? { win: 1 } : null },
    ],
    intro: `
리드: 총을 든 자들이 열차를 부수려고 한다. 철길까지 못 오게 막아라!
에코: 두 칸 안까지 가야 총인지 낫인지 보여. 나는 세 칸 안이면 알아볼 수 있어.
플린트: 지금은 추수철이야! 낫을 든 농부가 더 많아! 함부로 쏘지 마!
콜트: 보리밭에서 9무리가 움직입니다. 철길 쪽으로 옵니다!
리드: 열차가 부서지면 실패다. 서둘러 확인해라!`,
    goal: ['보급 열차를 지키고 총을 든 사람을 막는다', '보리밭에서 움직이는 사람은 두 칸 안까지 가야 총을 들었는지 낫을 들었는지 보인다. 낫을 든 사람은 농부다. 셋째 턴부터 멀리서 쏠 수 있지만 농부가 맞을 수도 있다. 플린트는 셋째 턴부터 쏘지 않고 불러서 멈춘다'],
    result: S => ({ parts: S.shotF ? 0 : 5, note: S.shotF ? `낫을 든 농부 ${S.shotF}명을 쏘았다` : '낫을 든 농부는 쏘지 않았다', flags: { shotF: S.shotF, shotline: S.shotF ? `농부 ${Data.hangul(S.shotF)} 명이 우리 총에 맞았습니다. 낫만 들고 있던 사람들입니다.` : '농부는 한 명도 쏘지 않았습니다. 두 번 확인했습니다.' } }),
    outro: `
에코: 끝났어. 남은 사람들은 모두 앉아 있어. 더 싸울 생각은 없대.
리드: 모두 27명이다. 저항 세력을 제압했다고 보고한다.
플린트: 잠깐! 그중에 15명은 그냥 농부야!
리드: …열차부터 보낸다.`,
  },
});
}
