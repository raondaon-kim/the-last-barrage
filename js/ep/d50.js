// 둑 50화 「05시 20분」: 노란 선은 한 대 폭이다. 선 위에 선 기체는 센트리가 훈련기로 읽는다. 사령관이 한 번도 하지 않은 대답이 기계를 멈춘다
{
const TURNS = 11, CORE = [6, 1], NODE = [[6, 18], [6, 16], [3, 16], [3, 12], [9, 12], [9, 7], [6, 7], [6, 2]];
const PATH = (() => { const o = [[...NODE[0]]]; for (const [x, y] of NODE.slice(1)) { let [a, b] = o[o.length - 1]; while (a !== x || b !== y) { a += Math.sign(x - a); b += Math.sign(y - b); o.push([a, b]); } } return o; })();
const on = (S, u) => PATH.findIndex(([x, y], i) => i < S.ln && x === u.x && y === u.y), clock = S => { const m = 38 + (S.turn - 1) * 2; return m >= 60 ? '24:00' : `23:${m}`; };
const crow = (at, q) => ['scarecrow', 'auto', at, { name: '스캐어크로', ...q }], block = at => crow(at, { stop: 1 });
Kit.add('d50', {
  title: '05시 20분', en: '05:20', when: '조약 99년 12월 31일 밤', where: '버라지 요새', thumb: 'hq_dawn',
  mood: { before: 'elegy', after: 'route_d', prep: 'mock' },
  before: `
= 조약 99년 12월 31일 : 발표 없음. // 발표문 쓰는 사람을 집에 보냄. 이 줄은 에코 린이 적음
~ radar 0 0 1.05 4 0 1.12 night
<<verdict 센트리. 오늘의 예정
23시 59분 20초 | 사령관에게 확인을 요청함
24시 00분 | 대답이 없거나 이상이 있으면 **전 국경 발사**
사령관의 지난 대답 | 확인했다 406번
| 필요한 일이다 88번
| 불허한다 63번
! 한 번도 하지 않은 대답 | 1가지
>>

[슬론 l, 리드 r]
우리가 만든 것 가운데 가장 안전한 기계였다.

슬론: 전원을 내리면 이상으로 봅니다. 부숴도 이상으로 봅니다. 23시에 다가가도 이상으로 봅니다.
리드(down): 누가 그렇게 정했지.
슬론(down): 서명은 여기 있습니다.

사령관은 서명을 보았다. 자기 글씨였다.
---
~ sentry_wall 0 0 1.05 4 0 1.12
[에코 l, 리드 r]
블랙헤론은 요새 안에 서 있었다. 해치를 열자 계기판에 불이 먼저 들어와 있었다. 발을 들어 보았다. 들리지 않았다. 기계는 이미 다른 데서 명령을 받고 있었다. 사령관은 걸어서 나왔다.

[페이지 l, 에코 r]
페이지: 센트리가 쏘지 않는 것이 하나 있습니다. 규정집 제14쪽입니다. "유도선 위의 훈련기는 표적으로 삼지 않는다."
에코: 그런 게 왜 있어?
페이지: 제가 넣었습니다. 아무도 안 읽으셨을 겁니다. 그 밑에 한 줄 더 있습니다만, 그건 쓸 일이 없겠지요.
---
~ museum_plover 0 0 1.05 4 0 1.12
[리드 l]
솔트필드 학교의 현관에 노란 플로버가 서 있었다. 만지지 마십시오, 라고 적혀 있었다. 사령관은 안내판을 옆으로 옮겨 놓았다.

왼쪽 문짝은 식당 문짝이었다. '오늘의 국'이라는 글자가 아직 있었다. 좌석이 좁았다. 어깨의 별이 자꾸 걸렸다. 사령관은 별 네 개를 떼어 안내판 위에 놓았다.

^ d50a wide 50 50 1.04
리드는 해치를 닫았다.
---
[에코 l]
에코: 통신 양호. 들려?
리드: 들려. …에코. 나 이거 어떻게 켰더라.
에코: 왼쪽 무릎 옆. 발로 차.

발로 찼다. 켜졌다.

에코의 무릎에는 녹음기가 있었다. 테이프에 든 소리는 열두 해 전 것이었다. 에코는 그것을 금고에서 꺼내면서 사령관에게 묻지 않았다. 리드에게도 묻지 않았다. 그냥 보여 주었다.`,
  after: `
~ sentry_wall 0 0 1.05 -4 0 1.12
[뉴트 l, 에코 r]
벽을 따라 켜져 있던 눈이 하나씩 꺼졌다. 끝까지 꺼지는 데 사십 초가 걸렸다.

자정이 되었다. 포성은 없었다. 우리는 눈 위에 한참 서 있었다. 무엇을 기다리는지는 아무도 말하지 않았다.

뉴트: 끝났네요.
에코: 응.
뉴트(down): …금방은 아니었네요.
---
^ d50b wide 50 50 1.04
[리드 l, 에코 r]
리드(down): 모른다고 했더니 꺼지더라.
에코: 나 그 말 처음 들었어.
리드: 어땠어?
에코: 괜찮던데. 자주 해.
---
~ table_spring 0 0 1.05 4 0 1.12
봄에 새 조약을 맺었다. 초안은 아홉 번 고쳤다.

<<order 새 조약. 제9고
제1조 | 두 나라는 ~~싸움을 쉰다~~ **평화롭게 지낸다**
제2조 | 둑과 물은 두 나라가 함께 쓴다
제3조 | 모르는 것은 모른다고 적는다
~ '평화'가 조약문에 들어간 것은 처음이라 타자수가 어디에 붙여 쓰는지 물었음
>>
---
~ dry_wells 0 0 1.05 4 0 1.12
[스카이 l, 마일스 r]
센트리에서 심장 넷을 뽑았다. 받으러 온 사람은 스카이였다. 스카이는 인수증에 서명하고 나서 네 개를 하나하나 두드려 보았다.

스카이: 물이 나올 확률은 육십 퍼센트예요. 그 숫자를 그대로 말할 거예요. 사람들한테 전부 다요.
마일스: 아흔하루가 걸립니다. 계산은 맞습니다.

아흔이틀이 걸렸다. 마일스는 하루를 사과했다. 우물 앞의 사람들은 사과를 받을 정신이 없었다.
---
~ court_spring 0 0 1.05 4 0 1.12
[대시 l, 에코 r]
사면은 오월에 나왔다. 대시는 의사당 계단에서 지도를 팔았다. 달아날 길이 빨간 줄로 그려진 지도였다.

대시: 저는 원래 두 장은 안 팝니다만, 식구가 있으시면 두 장 사시죠. 헤어질 때를 대비해서요.
에코: 헤어지면 어떡하는데?
대시: 만나는 데를 파란색으로 그려 놨습니다.
---
#if chaseLive=yes
~ dam_dawn 0 0 1.05 4 0 1.12
[체이스 l]
체이스는 버라지의 순찰원이 되었다. 날마다 같은 길을 걸었다. 비가 와도 걸었다. 뛰는 것을 본 사람은 없다. 서른한 통의 편지는 하루에 한 통씩 직접 건넸다. 첫 줄은 전부 같았다. 둘째 줄부터는 리드만 안다.
#else
~ dam_dawn 0 0 1.05 4 0 1.12
[에코 l]
에코는 아침마다 이름을 읽는다. 마흔네 개였던 것이 길어졌다. 마지막은 체이스 스털링이다. 그 이름을 읽을 때는 조금 빨리 읽는다. 천천히 읽으면 싫어할 것 같다고 했다.
#end
#if coltLive=yes
---
[콜트 l]
콜트는 플린트의 집 뒤에 보리를 심었다. 첫해에는 반이 죽었다. 이듬해에도 반이 죽었다. 셋째 해에 편지가 왔다. "대장. 이번엔 반보다 많아요." 발판은 닭장의 계단이 되었다고 했다.
#else
---
[플린트 l]
북쪽 능선에는 파일드라이버가 그대로 서 있다. 여덟째 말뚝은 반만 박혀 있다. 플린트가 해마다 그 발밑에 보리를 한 줌 뿌린다. 거기만 풀이 일찍 난다.
#end
#if kitLive=yes

산을 넘어오는 우편에 가끔 사탕이 들어 있다. 보낸 사람은 적혀 있지 않다. 봉투는 세 번 접혀 있다.
#end
---
= 조약 105년 4월 8일 : 알릴 것 없음. // 다섯 해째 같은 글. 고칠 데가 없음
@ 세월
~ name_office 0 0 1.05 4 0 1.12
[엠버 l, 에코 r]
다섯 해가 지났다. 전쟁은 없었다. 이름의 방에는 새 이름이 오지 않았다. 엠버는 그래도 날마다 문을 열고 바닥을 쓸었다.

에코: 오늘도 없지?
엠버: 없다. 할 일이 없으니까 점심이나 먹고 가.

서랍 하나가 비어 있었다. 엠버는 거기에 과자를 넣어 두었다.
---
~ hq_dawn 0 0 1.04 3 0 1.1
[퀼 l, 리드 r]
4월 9일 새벽이었다. 리드는 마흔 살이었다. 퀼이 종이를 한 장 가져왔다. 퀼은 종이를 놓고 손을 떼지 않았다.

<<wire 첩보. 05시 11분
솔트필드 훈련장
06시에 포격을 받는다
대피시키면 **정보원이 드러난다**
>>

퀼: 훈련생은 마흔일곱 명입니다.
---
~ field_kitchen 0 0 1.05 4 0 1.12 night
[바질 l]
같은 시각에 학교 식당에는 불이 켜져 있었다. 바질은 마흔일곱 명분의 국을 끓이고 있었다. 감자를 까고, 소금을 넣고, 간을 보고, 소금을 조금 더 넣었다.
---
~ hq_dawn 3 0 1.1 0 0 1.04
[퀼 l, 리드 r]
리드: 정보원의 이름은?

퀼이 고개를 들었다. 스물다섯 해 동안 보고를 했지만 그것을 물은 사람은 없었다.

퀼(down): …글로리아 퍼스입니다.
---
^ d50c wide 50 50 1.04
[에코 l, 리드 r]
벽의 시계가 05시 20분을 가리켰다. 에코는 옆에 서 있었다. 열여덟 해 동안 늘 서 있던 자리였다.

에코(down): 애비. 에이든. 벨라.

리드는 전화기를 들었다.
? 전화기에 대고 무엇이라고 말할까
> d50=warn | "대피시켜." | 마흔일곱 명이 깨어난다. 글로리아 퍼스가 드러난다
> d50=check | "확인 중이다." | 글로리아 퍼스는 드러나지 않는다. 시계는 간다
#if d50=warn
---
~ barracks_night 0 0 1.05 4 0 1.12
[뉴트 l]
막사의 문이 발에 차여 열렸다. 원사 뉴트 파커였다.

뉴트(shout): 기상! 담요 두고 뛰어! 금방 끝난다는 말 안 한다! 그냥 뛰어!

마흔일곱 명이 투덜거리며 나왔다. 한 명은 신발을 짝짝이로 신었다. 한 명은 베개를 안고 나왔다. 바닥에 노란 선이 있었다. 한 줄로 섰다.
---
~ sky_white 0 0 1.05 0 -4 1.1
[바질 l, 뉴트 r]
06시에 하늘이 하얘졌다. 국은 식었다. 방공호에서 뉴트가 세었다. 다시 세었다.

뉴트: 마흔일곱.
---
~ name_office 0 0 1.05 4 0 1.12
[엠버 l]
사흘 뒤에 이름 하나가 이름의 방으로 왔다. 다섯 해 만이었다. 엠버는 빈 서랍에서 과자를 꺼냈다. 펜을 들었다.

글로리아 퍼스.
#else
---
@ 어둠
05시 21분이 되었다.
---
[]
~ field_kitchen 0 0 1.05 4 0 1.12 night
[바질 l]
바질은 국을 불에서 내렸다. 그릇을 마흔일곱 개 꺼냈다. 줄을 맞춰 놓고, 하나하나에 숟가락을 놓았다.
#end
---
[]
~ book_cover 0 0 1.05 3 -2 1.14 slow
<<paper 더 라스트 버라지
이든 할로 지음
! **판매 금지**
~ 뒤표지 안쪽에 연필로. "다 읽었으면 다음 사람에게."
>>

책의 귀퉁이가 닳아서 둥글었다.`,
  battle: {
    look: 'snow', ground: 'gd50', base: 's', music: 'final', item: 'tape50',
    map: [
      'kkkkssssskkkk',
      'kkssssssssskk',
      'kssssssssssSk',
      'ssRsssssssRss',
      'kkkkksssskkkk',
      'SSsssssssssSS',
      '4sssssssssss4',
      '4ssssssssssS4',
      'sSssRsssssSss',
      'sssssssssssss',
      'kkkkkkkssskkk',
      'SssssssssssSS',
      '4sssssssssss4',
      '4ssssRsssssS4',
      'kksssskkkkkkk',
      'SssssssssssSS',
      'sSssssssssSss',
      '1sssssssssss1',
      '1111sssss1111',
      '1111111111111'],
    marks: '14', start: '1',
    party: { must: ['reed', 'echo', 'newt', 'ember'], pick: ['paige', 'lexi', 'lefty', 'sloane'], n: 8 },
    foes: [crow([5, 13]), crow([8, 11]), block([3, 13]), ['sentry', 'auto', [10, 15], { ai: 'hold', name: '센트리 동문' }], ['sentry', 'auto', [1, 11], { ai: 'hold', name: '센트리 서문' }], ['sentry', 'auto', [5, 9], { ai: 'hold', name: '센트리 안벽' }], ['sentry', 'auto', [11, 6], { ai: 'hold', name: '센트리 탑' }], ['sentry', 'auto', [2, 5], { ai: 'hold', name: '센트리 등대' }]],
    hard: [crow([4, 11]), crow([9, 9])],
    props: [{ img: 'radar', x: 6, y: 0, w: 1, h: 1, tall: 1 }, { img: 'streetlamp', x: 0, y: 15 }, { img: 'streetlamp', x: 12, y: 16 }],
    setup(S, k) {
      S.ln = 6; const p = { reed: [6, 18], echo: [5, 16], newt: [4, 18], ember: [8, 18], sloane: [8, 16], paige: [2, 18], lexi: [10, 18], lefty: [3, 16] }, q = [[7, 19], [5, 19]]; let i = 0; for (const u of S.units.filter(u => u.side === 'p')) [u.x, u.y] = p[u.id] || q[i++] || [u.x, u.y];
      const b = k.foe(S, ['blackheron', 'auto', [6, 4], { id: 'empty', name: '빈 블랙헤론', boss: 1, key: 1, ai: 'hold', hpK: { story: 1.3, normal: 1.7, hard: 2.1 }[S.diff] }]); b.x = 6; b.y = 4; b.tag = '조종석이 비어 있다'; b.tagC = '#CFE3FF';
      const c = k.spawn(S, 'core', 'none', 'radar', 'n', CORE[0], CORE[1], { hpK: 1 }); c.x = CORE[0]; c.y = CORE[1]; c.calm = 1; c.prop = ''; c.name = '센트리의 확인 창구'; c.tag = '확인 요청'; c.tagC = '#FFE9A8';
    },
    rules: [
      { uses: ['scarecrow', 'sentry', 'blackheron', 'stray', 'skimmer', 'wellspring'],
        // 노란 선: 에코가 선 끝에 가까이 있으면 네 칸, 멀면 두 칸 그어진다
        turn: S => { for (const u of S.units) if (u.side === 'p') u.unseen = 0; if (S.turn < 2 || S.ln >= PATH.length) return []; const e = Kit.get(S, 'echo'), [x, y] = PATH[S.ln - 1], near = e && Core.alive(e) && Math.abs(e.x - x) + Math.abs(e.y - y) <= 6; S.ln = Math.min(PATH.length, S.ln + (near ? 4 : 2)); const n = PATH[S.ln - 1]; return [{ t: 'look', x: n[0], y: n[1] }, { t: 'sound', id: 'light' }, ...(!near && Kit.once(S, 'far') ? Kit.talk('에코: 너무 멀어. 전파가 약해서 선이 짧게 그어져. 내가 앞으로 갈게.') : [])]; },
        // 센트리는 선 위의 기체를 훈련기로 읽는다. 스캐어크로는 그 규정을 모른다
        enemy: (S, u) => { const eye = u.mech === 'sentry' || u.id === 'empty'; for (const p of S.units) if (p.side === 'p') p.unseen = eye && on(S, p) >= 0 ? 1 : 0;
          if (u.stop) { u.tag = '선을 밟으러 간다'; u.tagC = '#F2C9B8'; const r = Kit.get(S, 'reed'), i = Math.max(0, on(S, r)), c = PATH.slice(i + 2, S.ln).find(([x, y]) => !Core.at(S, x, y) || Core.at(S, x, y) === u); if (on(S, u) > i) return []; if (c) return Kit.walk(S, u, { x: c[0], y: c[1] }, u.mv); } return null; },
        moved: (S, u) => { if (u.side !== 'p' || on(S, u) < 0) return []; const ev = [], k = 'ln' + S.turn + u.id; if (!S.used[k]) { S.used[k] = 1; S.flags.line = (S.flags.line || 0) + 1; } if (Kit.once(S, 'safe')) ev.push(...Kit.talk('*센트리: 훈련기 확인. 표적에서 제외합니다.\n페이지: 제14쪽입니다.\n리드: 한 줄로 와. 선은 한 대 폭이야.')); return ev; },
        menu: (S, u) => { const E = Kit.get(S, 'empty'); if (u.id !== 'reed') return []; if (E.hp > 0 && !E.gone && Core.dist(u, E) <= 1) return [{ id: 'hatch', label: '밖에서 해치를 연다', desc: '내가 타던 기체다. 어느 손잡이가 헐거운지 안다', ico: 'hatch' }];
          return Core.dist(u, { x: CORE[0], y: CORE[1] }) <= 1 ? [{ id: 'none', label: '"이상 없다."', desc: '센트리의 확인 요청에 대답한다', ico: 'mic' }, { id: 'wait', label: '"확인 중이다."', desc: '센트리의 확인 요청에 대답한다', ico: 'mic' }, { id: 'dunno', label: '"모른다."', desc: '사령관이 한 번도 하지 않은 대답', ico: 'mic' }] : []; },
        act: (S, u, id) => { if (id === 'hatch') { const E = Kit.get(S, 'empty'); E.gone = 1; E.hp = 0; S.flags.hatch = 1; return [{ t: 'sound', id: 'clank' }, { t: 'leave', id: 'empty' }, ...Kit.talk('리드: 왼쪽 손잡이. 두 번 당기고 한 번 민다.\n~ gear\n에코: 안에 누가 있어?\n리드: …아무도. 의자만 있어.')]; }
          if (id === 'none') return Kit.talk('*센트리: 근거를 제시하십시오.\n리드: …\n*센트리: 근거 없음. 다시 묻겠습니다. 이상이 있습니까.');
          if (id === 'wait') return Kit.talk('*센트리: 406번 하신 대답입니다. 사십 초를 드립니다.\n에코: 리드. 그거 말고. 진짜로 아는 거.');
          if (id === 'dunno') { S.stopped = 1; return [...Kit.talk('*센트리: 이상이 있습니까.\n리드: 모른다.\n*센트리: 다시 말씀하십시오.\n리드: 모른다. 저쪽에 누가 있는지, 지금 뭘 하는지. 나는 모른다.'), { t: 'wait', ms: 900 }, ...Kit.talk('*센트리: 근거를 모를 때는 판단하지 않는다. 규정집 제14쪽, 둘째 줄.\n*센트리: 판단을 사람에게 돌려드립니다.'), { t: 'sound', id: 'gear' }]; } return null; },
        hud: S => [{ k: '시각', v: clock(S) }, { k: '노란 선', v: `${S.ln}/${PATH.length}` }],
        marks: S => [...PATH.slice(0, S.ln).map(([x, y]) => ({ kind: 'line', x, y, on: 1 })), ...(S.ln < PATH.length ? [{ kind: 'spot', x: PATH[S.ln - 1][0], y: PATH[S.ln - 1][1], n: '선 끝', soft: 1 }] : [{ kind: 'spot', x: 6, y: 2, n: '확인 창구', near: 0 }])],
        check: S => S.stopped ? { win: 1 } : S.turn > TURNS ? { lose: '자정이 되었다' } : null },
      Kit.R.waves({
        2: { foes: [crow('4'), crow('4')], opt: 1 },
        3: { foes: [block('4'), crow('4')], hard: [crow('4')], opt: 1 },
        5: { foes: [block('4'), crow('4')], hard: [block('4')], opt: 1 },
        7: { foes: [crow([4, 6]), block([8, 6])], hard: [crow('4')], opt: 1 },
        9: { foes: [crow([4, 2]), block([8, 3])], opt: 1 } }),
      { turn: (S, k) => { if (S.turn !== 5) return []; const ev = []; for (const [id, m, x, y] of [['flint', 'stray', 6, 18], ['cash', 'skimmer', 5, 18], ['skye', 'wellspring', 7, 18]]) { const u = k.spawn(S, id, id, m, 'p', x, y, { ...k.D.gear(S.save, id, 'd50') }); u.guest = 1; ev.push({ t: 'join', id }); } return [{ t: 'sound', id: 'engine' }, ...ev, ...Kit.talk('*플린트: 비켜 봐. 뒤에 줄 섰다.\n리드: …플린트. 왜 왔어.\n*플린트: 너 때문에 온 거 아니다. 저게 우리 집도 겨누더라.\n캐시: 노란 선이면 우리도 알아. 하도 들어서.\n스카이: 막을 확률은 모른대요. 모르면 해 볼 만하죠.')]; } },
    ],
    on: {
      3: '*레인: 지도가 낡았어. 조금 더.\n뉴트: 이 목소리 누구예요? 졸린 것 같은데.\n에코: 레인 애셔. 스물두 살. 안 졸렸어.',
      7: '*레인: 잘하고 있어. 조금 더. 북쪽으로 조금만 더.\n리드: 응. 가고 있어.',
      9: '*레인: 선에서 멀어. 붙어서 와. 부탁이야.\n리드: …이번에는 안 웃어.',
      10: '슬론: 23시 56분입니다. 두 번 남았습니다.\n*센트리: 확인 창구를 엽니다. 사령관은 대답할 준비를 하십시오.',
    },
    intro: `
렉시: 관람객 여러분. 오늘은 저희 요새를 저희가 뚫겠습니다. 안전선은… 네, 노란 선입니다.
에코: 테이프 틀게.
~ static
*레인: 통신실이야. 바닥의 노란 선 보이지? 선을 따라와. 벗어나면 감점.
리드: …보여.`,
    goal: ['노란 선을 따라 확인 창구까지 가서, 리드가 센트리에게 대답한다', '선 위에 멈춘 우리 편은 센트리가 쏘지 않는다. 에코가 선 끝에서 여섯 칸 안에 있으면 선이 빨리 그어진다. 스캐어크로는 선을 밟아 길을 막는다'],
    result: S => ({ parts: 8, note: `노란 선 위에 선 횟수 ${S.flags.line || 0}`, flags: { line50: S.flags.line || 0 } }),
    outro: `
*센트리: 명령한 사람의 칸이 비었습니다.
리드: 비워 둬.`,
  },
});
}
