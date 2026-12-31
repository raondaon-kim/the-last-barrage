// 물길 43화 「결혼식」: 콜트의 결혼식에 배고픈 도적이 온다. 케이크를 든 기체는 싸울 수 없다. 옆 기체에 건네며 식장까지 나른다
{
const TIER = { story: 9, normal: 5, hard: 3 }, ALTAR = { x: 17, y: 5 };
const who = S => Kit.get(S, S.cake), mark = S => { const u = who(S); if (u) { u.tag = `케이크 ${S.tier}단`; u.tagC = '#F7D9DF'; } };
const take = (S, u) => { S.cake = u.id; u.w1 = u.weapons; u.weapons = []; u.mv1 = u.mv; u.mv = 2; mark(S); }, free = u => { u.weapons = u.w1; u.mv = u.mv1; u.tag = ''; };
const HUNGRY = ['아이 도적: 케이크 가져왔어요! 다들 도망가요!', '도적: 됐다, 한 단 뺏었다! 나는 간다!', '도적: 미안합니다! 3일을 굶었어요!', '도적: 결혼 축하합니다! 케이크 잘 먹을게요!'];
Kit.add('w43', {
  title: '결혼식', en: 'The Wedding', when: '조약 99년 2월', where: '운하 제7공구', thumb: 'wedding',
  mood: { before: 'field', after: 'route_w', prep: 'route_w' },
  before: `
@상황
+ 지난 이야기 | 운하 공사장에서는 헤이븐 사람과 카르덴 사람이 함께 일한다.
+ 지금 | 콜트가 카르덴 석공의 딸 노라와 결혼한다. 두 나라에서 하객 310명이 왔다.
+ 할 일 | 배고픈 도적들에게서 케이크를 지키고, 결혼식을 무사히 끝낸다.
~ wedding 0 0 1.05 4 0 1.12
@곳 운하 제7공구, 결혼식장 | 조약 99년 2월, 점심 전
[콜트 l, 노라 r]
콜트: 대장! 와 줘서 고마워요! 여기는 신부 노라예요!
노라: 안녕하세요, 리드 씨. 콜트한테 얘기 많이 들었어요.
[콜트 l, 리드 r]
리드: 처음 만났을 때는 12살이었는데 벌써 결혼을 하네. 축하해, 콜트.
콜트: 저 지금 엄청 떨려요! 싸우러 나갈 때보다 더 떨려요!
---
[브램 l, 플린트 r]
브램: 내가 노라의 아버지 브램이오. 솔직히 헤이븐 사람한테 딸을 보내기 싫었소.
플린트: 나는 플린트. 콜트는 내 동생이야. 피는 안 섞였지만.
브램: 그래도 콜트와 같이 운하를 파 보니 알겠소. 성실한 사람이더군.
플린트: 우리 아버지가 일을 가르쳤거든. 거스라고, 둑을 고치던 기술자였어.
---
[에코 l, 슬론 r]
슬론: 하객 310명이 두 나라에서 왔습니다. 얼마 전까지 서로 싸우던 사람들입니다.
에코: 총은 입구에서 다 맡아 뒀어. 자리도 두 나라 사람을 섞어서 앉혔고.
슬론: 다들 말이 없습니다. 작은 일로도 싸움이 날 수 있습니다.
---
^ w43a wide 50 50 1.03
[바질 l, 슬론 r]
바질: 케이크 다 됐다! 3일 동안 잠도 안 자고 쌓았어!
슬론: 너무 높습니다. 식장 문을 지나갈 수 없습니다.
바질: 그럼 문을 떼. 케이크는 못 자른다!
슬론: …문을 떼겠습니다. 케이크는 서약이 끝나면 식장으로 가져오십시오.
---
[탤리 l, 리드 r]
탤리: 리드 씨, 언덕에서 낡은 기체들이 내려와요! 도적이에요!
리드: 몇 명이나 돼요?
탤리: 34명이요. 그런데 다들 케이크만 보고 있어요.
리드: 겨울이라 먹을 게 없었나 봐요. 사람을 해치러 온 건 아니에요.
탤리: 그냥 달라고 했으면 나눠 줬을 텐데요.
리드: 우리를 못 믿는 거죠. 우선 막고, 그다음에 밥을 먹여서 보내요.
---
[플린트 l, 브램 r]
브램: 하객들이 놀라서 총을 찾으면 큰일 나오. 식장에서 서로 쏠 거요.
플린트: 그러니까 우리가 조용히 막아야지. 브램, 같이 싸울래?
브램: 좋소. 딸의 결혼식이오. 케이크 하나도 못 지키면 아버지가 아니지.
[리드 l, 바질 r]
리드: 도적들도 다치게 하지 말아요. 서약이 끝나면 케이크를 식장으로 옮겨요!`,
  after: `
~ wedding 0 0 1.05 4 0 1.12
@곳 운하 제7공구, 결혼식장 | 오후
[슬론 l, 리드 r]
슬론: 케이크가 도착했고, 하객은 아무도 총을 찾지 않았습니다. 결혼식은 성공입니다.
콜트(happy): 반지도 잘 끼웠어요! 애벗 할아버지가 준 다리 볼트로 제가 만들었어요!
리드: 축하해! 그런데 도적들은 어떻게 됐어요?
[뉴트 l, 플린트 r]
뉴트: 저기서 국을 먹고 있어요. 배고프면 그냥 말하라고 했어요. 우리 규칙이잖아요.
플린트: 두목이 겨우 19살이야. 일하고 싶으면 운하로 오라고 했어. 여기는 밥이 나오니까.
---
^ w43b wide 50 50 1.04
[콜트:happy l, 노라 r]
콜트(happy): 이제 제가 노래할게요! 거스 할아버지가 일할 때 부르던 노래예요!
콜트가 노래하자 카르덴 하객들도 따라 불렀다. 곡이 같고 가사만 달랐다.
[콜트 l, 브램 r]
콜트: 어? 카르덴 사람들이 이 노래를 어떻게 알아요?
브램: 우리 할아버지가 둑 공사장에서 배워 온 노래요. 우리는 우물을 팔 때 부르오.
[리드 l, 브램 r]
리드: 그 둑은 두 나라가 같이 쌓았죠. 그때 다 함께 부르던 노래였네요.
브램: 그렇소. 그때는 헤이븐과 카르덴이 적이 아니었소.
---
[콜트 l, 노라 r]
노라: 콜트, 왜 3절에서 멈춰? 우리는 4절까지 있어.
콜트: 우리 4절은 거스 할아버지가 따로 지은 거야. 결혼식에 부르기에는 슬퍼서.
콜트: 카르덴 4절도 불러 줘! 적어 둘게!
노라: 지금? 결혼식인데?
콜트(happy): 응, 지금! 다 같이 처음부터 한 번 더 불러요!
[에코 l, 슬론 r]
에코: 310명이 다 같이 부르네. 아까까지 서로 말도 안 했는데.
슬론: 저도 불렀습니다. 두 번 불렀습니다.
---
~ wedding 4 0 1.12 0 0 1.05 night
@곳 운하 제7공구 | 밤
[바질 l, 뉴트 r]
뉴트: 케이크가 세 조각 남았네요. 하나 먹어도 돼요?
바질(down): 안 돼. 그건 거스하고 그랜트하고 윌로우 몫이야.
뉴트(down): …다 돌아가신 분들이네요.
바질: 살아 있었으면 오늘 제일 좋아했을 사람들이야. 그래서 남겨 뒀어.
---
[에코 l, 리드 r]
에코: 카르덴의 케인이 오늘도 방송했어. 운하는 헤이븐의 속임수니까 믿지 말래.
리드: 물이 나오는 걸 보면 케인도 믿을 거야. 그때까지 계속 파자.
에코: 그 전에 운하를 공격할지도 몰라. 조심해야 해.`,
  battle: {
    late: 0,
    look: 'canal', ground: 'gw43', base: ',', music: 'field', item: 'ring', soft: 1, dmg: 0.85,
    map: [
      ',,,2,,,,,2,,,,,2,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      'gg,,,cc,,,,,cc,,,,,,',
      'gggggggggggggggggggg',
      'gg,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,,,cc,,,,,cc,,,,,,',
      ',,,,,,,,,,,,,,,,,,,,',
      ',,,3,,,,,3,,,,,3,,,,'],
    marks: '23', start: '1',
    party: { must: ['reed', 'echo', 'basil', 'flint', 'colt', 'sloane'], pick: ['tally', 'dash', 'joy', 'sunny', 'newt', 'magnus'], n: 7 },
    foes: [['jackal', 'raider', '2', { name: '겨울 도적' }], ['jackal', 'raider', '2', { name: '겨울 도적', ai: 'raid' }], ['badger', 'raider', '3', { name: '겨울 도적' }], ['jackal', 'raider', '3', { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', [13, 1], { name: '겨울 도적' }]],
    norm: [['jackal', 'raider', [11, 9], { name: '겨울 도적', ai: 'raid' }]],
    hard: [['badger', 'raider', [13, 9], { name: '겨울 도적', ai: 'raid' }]],
    props: [{ img: 'longtable', x: 5, y: 2, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 2, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 4, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 4, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 6, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 6, w: 2, h: 1 }, { img: 'longtable', x: 5, y: 8, w: 2, h: 1 }, { img: 'longtable', x: 12, y: 8, w: 2, h: 1 }, { img: 'tent', x: 0, y: 2, w: 2, h: 2 }, { img: 'stage', x: 18, y: 4, w: 2, h: 2, tall: 1 }],
    setup(S, k) {
      const P = { basil: [1, 5], reed: [3, 4], echo: [3, 6], flint: [8, 4], colt: [16, 5], sloane: [15, 4] }, Q = [[8, 7]]; let i = 0; for (const u of S.units) if (u.side === 'p') [u.x, u.y] = P[u.id] || Q[i++] || [u.x, u.y];
      const b = k.spawn(S, 'bram', 'vet', 'cutter', 'p', 9, 4, { hpK: 1.9 }); b.name = '신부 아버지 브램'; b.guest = 1; S.tier = TIER[S.diff]; take(S, Kit.get(S, 'basil'));
    },
    rules: [
      { turn: S => { let h = who(S); if (!Core.alive(h)) { const n = Kit.ours(S).sort((a, b) => Core.dist(a, h) - Core.dist(b, h))[0]; free(h); if (!n) return []; S.tier--; take(S, n); return [{ t: 'pop', id: n.id, text: '케이크를 받았다', c: '#F7D9DF' }]; }
          for (const u of Kit.foes(S)) if (u.ai === 'raid' || S.turn >= 4) u.lock = h.id; return []; },
        menu: (S, u) => { if (u.id !== S.cake) return []; const L = []; if (Core.dist(u, ALTAR) <= 1 && S.turn >= 6) return [{ id: 'serve', label: '케이크를 내려놓는다', desc: '식장에 도착했다. 여기에 내려놓으면 끝난다', ico: 'ladle' }]; if (S.passT === S.turn) return []; for (const v of Kit.ours(S)) if (v !== u && Core.dist(u, v) <= (u.size === 'L' || v.size === 'L' ? 3 : 2)) L.push({ id: 'pass:' + v.id, label: `${v.name}에게 건넨다`, desc: '한 턴에 한 번만 할 수 있다. 받은 기체가 아직 움직이지 않았으면 이어서 두 칸을 나른다', ico: 'ladle' }); return L.slice(0, 5); },
        act: (S, u, id) => { if (id === 'serve') { S.flags.served = S.tier; return [{ t: 'sound', id: 'bell' }]; } if (!id.startsWith('pass:')) return null; const v = Kit.get(S, id.slice(5)); free(u); take(S, v); S.passT = S.turn; S.flags.pass = (S.flags.pass || 0) + 1; for (const e of Kit.foes(S)) if (e.lock) e.lock = v.id; return [{ t: 'sound', id: 'whoosh' }, { t: 'pop', id: v.id, text: '받았다!', c: '#F7D9DF' }, ...(Kit.once(S, 'ps' + v.id) ? Kit.talk({ reed: '리드: 받았어요! 이거 생각보다 무겁네요!', echo: '에코: 받았어. 기울지 않게 천천히 갈게.', flint: '플린트: 받았다! 도적들은 가까이 오지 마!', colt: '콜트: 제 결혼식 케이크를 제가 나르네요!', sloane: '슬론: 받았습니다. 식장까지 옮기겠습니다.', bram: '브램: 우리 딸 케이크요! 다들 비키시오!', basil: '바질: 이리 줘. 모양이 망가졌는지 봐야겠어.', tally: '탤리: 저한테요? 절대 안 떨어뜨릴게요!', dash: '대시: 싸우는 것보다 이게 낫군요. 맡겠습니다.', joy: '조이: 받았어요! 조심조심 옮길게요!', sunny: '서니: 제가 들어도 돼요? 열심히 나를게요!', newt: '뉴트: 저요? 떨어뜨리면 어떡해요!', magnus: '매그너스: 내가 맡겠소. 케이크를 나르는 건 처음이오.' }[v.id] || '') : [])]; },
        fought: (S, res) => { const ev = []; for (const s of res.steps) { const a = Kit.get(S, s.a); if (s.d !== S.cake || !s.hit || a.side !== 'e' || a.hp <= 0 || a.gone) continue; S.tier--; a.gone = 1; mark(S); S.flags.ate = (S.flags.ate || 0) + 1; ev.push({ t: 'sound', id: 'cloth' }, { t: 'pop', id: S.cake, text: '한 단 빼앗겼다', c: '#FF9C86' }, { t: 'leave', id: a.id }); const q = HUNGRY[(S.flags.ate - 1) % HUNGRY.length], [w, t] = q.split(': '); ev.push(...Kit.talk(`${w === '도적' ? '*겨울 도적' : '*꼬마 도적'}: ${t}`)); } return ev; },
        marks: S => S.turn >= 6 ? [{ kind: 'exit', x: ALTAR.x, y: ALTAR.y }] : [{ kind: 'spot', x: ALTAR.x, y: ALTAR.y, n: '식장', soft: 1, near: 1 }],
        hud: S => [{ k: '케이크', v: `${S.tier}단` }, { k: S.turn < 6 ? '서약이 끝날 때까지' : '케이크를 옮길 턴', v: S.turn < 6 ? 6 - S.turn : Math.max(0, 11 - S.turn) }],
        check: S => S.flags.served ? { win: 1 } : S.tier <= 0 ? { lose: '도적들이 케이크를 모두 가져갔다' } : S.turn > 10 ? { lose: '너무 늦었다. 결혼식이 케이크 없이 끝났다' } : null },
      Kit.R.waves({
        3: { foes: [['jackal', 'raider', '3', { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', '2', { name: '겨울 도적' }]], opt: 1, say: '브램: 도적이 더 오오! 플린트, 뒤는 내가 막겠소!\n플린트: 고마워, 브램! 앞은 내가 막을게!' },
        5: { foes: [['badger', 'raider', [15, 1], { name: '도적 두목', hpK: 1.5 }], ['jackal', 'raider', [15, 9], { name: '겨울 도적', ai: 'raid' }]], norm: [['jackal', 'raider', [14, 3], { name: '겨울 도적', ai: 'raid' }]], hard: [['jackal', 'raider', '2', { name: '겨울 도적', ai: 'raid' }]], opt: 1 },
        7: { foes: [['jackal', 'raider', [12, 1], { name: '겨울 도적', ai: 'raid' }], ['jackal', 'raider', [12, 9], { name: '겨울 도적', ai: 'raid' }]], opt: 1 } }),
    ],
    on: {
      2: `
*꼬마 도적: 두목! 저 하얀 게 케이크예요? 진짜 먹는 거예요?
*도적 두목: 그래! 한 단만 뺏어서 바로 달아나!
리드: 케이크를 든 사람은 뒤로 빠져요! 다른 사람이 앞을 막아요!`,
      4: `
~ bell
슬론: 신부가 입장했습니다. 지금부터 도적들이 모두 케이크를 노립니다.
콜트: 저도 신부 보고 싶어요! 빨리 막고 갈게요!`,
      6: `
~ bell
슬론: 신랑이 무전으로 서약했습니다. 이제 케이크를 오른쪽 끝 식장으로 옮기십시오!
*노라: 콜트! 대답 잘 들었어! 얼른 케이크 가지고 와!`,
      8: `
바질: 10턴 안에 식장까지 못 가면 끝이야! 한 단이라도 꼭 가져가!`,
    },
    intro: `
슬론: 케이크를 든 기체는 싸울 수 없습니다. 한 턴에 두 칸만 움직입니다.
바질: 두 칸 안에 있는 기체에 건네도 돼. 한 턴에 한 번만. 더 옮기면 무너져!
플린트: 도적한테 맞으면 케이크를 한 단 뺏겨. 뺏은 놈은 바로 달아나고.
브램: 서약이 끝날 때까지 지키고, 그다음에 식장으로 옮기면 되는 거요?
리드: 네! 케이크를 다 뺏기기 전에요. 도적들도 다치게 하지 말아요!
콜트: 제 결혼식이에요! 다들 잘 부탁해요!`,
    goal: S => S.turn < 6 ? ['5턴이 끝날 때까지 케이크를 지킨다', '케이크를 든 기체는 싸우지 못하고 두 칸만 움직인다. 두 칸 안의 기체에 한 턴에 한 번 건넬 수 있다. 도적에게 맞으면 한 단을 빼앗긴다. 다 빼앗기면 진다'] : ['10턴 안에 케이크를 식장까지 나른다', '오른쪽 끝 무대 옆에서 케이크를 내려놓는다. 두 칸 안의 기체에 한 턴에 한 번 건넬 수 있고, 받은 기체가 이어서 두 칸을 나를 수 있다'],
    result: S => ({ parts: Math.min(6, S.flags.served || 0), note: `결혼식을 지켰다. 식장에 들어간 케이크 ${S.flags.served}단`, flags: { cake: S.flags.served, gift: 'candle1' } }), gift2: 'candle1',
    outro: `
바질: 도착했다! 케이크가 식장에 도착했어!
브램: 수고했소, 사돈.
플린트: 이제 사돈이라고 불러 주네? 고마워, 사돈.
리드: 도적들도 불러요. 배고픈 사람은 같이 먹으면 되죠.`,
  },
});
}
