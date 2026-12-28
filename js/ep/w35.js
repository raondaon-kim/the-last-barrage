// 물길 35화 「지도 아래의 지도」: 싸우지 않는다. 눈 위의 발자국이 남고, 눈이 천천히 덮는다. 온 길로 되돌아가면 새 자국이 없다
{
const KEEP = { story: 5, normal: 5, hard: 5 }; // 자국이 덮이기까지 걸리는 턴
const DAWN = { story: 24, normal: 20, hard: 14 };
Kit.add('w35', {
  title: '지도 아래의 지도', en: 'The Map Under the Map', when: '조약 97년 1월', where: '헤이븐포트 기록 보관소', thumb: 'archive',
  mood: { before: 'night', after: 'title', prep: 'night' },
  before: `
= 조약 97년 1월 22일 : 헤이븐포트, 눈. 기록 보관소는 21시부터 순찰함. // 참모본부가 순찰대에 보낸 방송을 에코가 옮겨 적음
~ dry_wells 0 0 1.05 4 0 1.1
한 해 동안 우리는 물을 찾았다. 총을 내려놓은 사람은 목이 말랐다. 노맨스타운의 우물은 물이 허리에서 무릎으로 내려갔다. 고원의 우물은 여덟 개가 닫혔다. 누가 물었다. 바다가 저렇게 가득한데 왜 우리는 물을 찾으러 다니는가. 대답한 사람은 없었다.

그 겨울에 페이지가 노맨스타운에 왔다. 관리청의 외투를 입고, 규정집을 들고 있었다. 천이백 명이 길을 비켰다.
---
~ camp 0 0 1.05 4 0 1.1 night
[페이지 l, 리드 r]
<<paper 도서 대출 카드. 버라지 원본 설계도
조약 2년 3월 | 에드먼드 위트록 | 반납함
조약 95년 11월 | 페이지 오스틴 | 반납함
~ 사이에 빌린 사람 없음
>>

페이지: 88년에 새던 자리가 94년 폭풍에 터졌습니다. 같은 자리입니다. 이상해서 도면을 찾았습니다. 아흔세 해 동안 저 말고 아무도 안 빌렸더군요.
리드: 첫 줄에 있는 사람은 누구예요?
페이지: 설계자입니다. 성이 같으십니다.
리드(down): …증조할아버지예요. 교과서에 나와요. 바다를 막은 사람이요.
페이지: 도면에 지운 자국이 있었습니다. 불에 비추어 보아야 하는데, 그날은 폐관 시간이었습니다. 규정 9쪽입니다.
리드: 그래서 그냥 나오셨어요?
페이지: 폐관 시간이었으니까요.
---
^ w35a wide 50 50 1.03
[대시 l, 에코 r]
기록 보관소는 헤이븐포트의 언덕에 있다. 밤에는 순찰이 돈다. 그날은 눈이 왔다. 대시가 담 밑에서 손을 비볐다.

대시: 저는 원래 도둑질은 안 합니다만, 눈 오는 날은 좋습니다. 발자국이 남지요. 그리고 덮입니다.
에코: 덮이는 데 얼마나 걸려.
대시: 담배 다섯 대요. 저는 담배 안 피웁니다만.
리드: 순찰이 자국을 보면요?
대시: 따라옵니다. 사람은 발자국을 보면 따라가게 되어 있어요. 그러니까 나올 때는 들어간 자국을 밟고 나오세요. 그럼 한 줄입니다. 들어간 사람도 나온 사람도 없는 거예요.

페이지는 규정집을 담 밖에 내려놓았다. 가지고 들어가면 안 될 것 같다고 했다. 그러고는 그 위에 손수건을 덮었다.`,
  after: `
~ archive 0 0 1.05 4 0 1.12 night
[페이지 l, 리드 r]
도면은 식탁보만 했다. 페이지가 모서리를 잡고 리드가 등을 들었다. 등을 종이 뒤로 가져갔다. 선이 하나 더 떠올랐다. 지운 연필 자국이었다. 둑에서 시작해 마른바다를 지나고, 산을 넘어 고원으로 갔다.

페이지: 물길입니다. 둑보다 먼저 그렸습니다. 선이 아래에 있어요.
리드: 우물이 마를 줄 알았던 거네요. 처음부터.
페이지: 여백에 글이 있습니다. 읽으시겠습니까. 제가 읽을까요.
---
^ w35b wide 50 50 1.04
<<plan 버라지 원본 설계도. 오른쪽 아래 여백
둘째 물길. 예산 부족으로 뺌.
둑은 아흔아홉 해를 버티게 지음. 그 뒤는 보장하지 못함.
**아흔아홉 해면 다음 사람들이 답을 찾을 것.**
~ E. 위트록
>>

[리드:down r]
리드는 끝까지 읽고 처음부터 다시 읽었다. 교과서에는 그 사람의 동상 사진이 있다. 바다를 향해 팔을 뻗고 있다. 리드는 학교에서 그 팔을 그린 적이 있었다. 선생님이 잘 그렸다고 했다.

리드: 숙제를 미뤘네요.
페이지(down): …예.
리드: 이 년 남았어요.
페이지: 이 년하고 열한 달입니다. 공사 기간으로는, 규정에 없는 숫자입니다.
---
~ archive 4 0 1.12 0 0 1.05 night
[퀼 l]
야간 당직은 퀼이었다. 창가에 서 있었다. 마당에 난 자국을 처음부터 보고 있었다. 들어온 줄이 하나, 나간 줄이 없었다. 아니면 그 반대였다. 어느 쪽으로 읽어도 이상한 자국이었다.

<<paper 기록 보관소 야간 순찰 기록. 1월 22일
22:00 이상 없음
23:00 이상 없음
24:00 **발자국 없음**
~ 당직 퀼
>>

퀼은 잉크가 마르기를 기다렸다. 적지 않아도 되는 칸이었다. 순찰 기록에 발자국 칸은 없다. 그날 처음 생겼다.
---
~ oldlight_dark 0 0 1.05 4 0 1.12 night snow
[탤리 l, 리드 r]
물길은 바다에서 시작해야 한다. 문을 낼 자리는 하나뿐이었다. 지운 선은 올드라이트를 지나갔다. 마을 한가운데였다. 교회와 우물과 헛간을 지나 등대 밑으로 들어갔다.

리드는 도면을 노맨스타운에 보내기 전에 탤리에게 먼저 갔다. 밤새 걸었다. 새벽에 등대 문을 두드렸다. 전화로 할 수 있는 이야기가 아니었다.

탤리: 물이 얼마나 차요?
리드: …지붕까지요. 등대는 남아요.
탤리: 열아홉 집이에요. 221명이고, 오리가 마흔 마리고, 헛간이 하나예요. 우물은 두 개.
리드(down): 알아요.
탤리: 고원은 몇 명이에요?
리드: 사십만이요.

탤리는 암산을 하지 않았다. 할 필요가 없는 셈이었다. 창문을 열고 밖을 보았다. 눈이 보리밭에 쌓이고 있었다. 한참 뒤에 탤리가 말했다.

탤리(down): 저 혼자 답할 수 있는 거 아니죠, 이거.`,
  battle: {
    look: 'snow', ground: 'gw35', base: 's', music: 'snow', item: 'libcard', soft: 1,
    map: [
      'ssss############ssss',
      'sstsss########ssstss',
      'ssssssss####ssssssss',
      'ssssssssssssssssssss',
      'ssttssssshhsssssttss',
      'ssttssssssssssssttss',
      'ssssss##ssss##ssssss',
      'ssssss##ssss##ssssss',
      'sshsssssssssssssshss',
      'ssssssstssssstssssss',
      '111ssssssssssssssss2',
      '111sssshssssssshsss2'],
    marks: '12', start: '1',
    party: { must: ['reed', 'echo', 'paige', 'dash'], n: 4, only: ['reed', 'echo', 'paige', 'dash'] },
    foes: [],
    props: [{ img: 'libraryhall', x: 5, y: 0, w: 10, h: 3, tall: 1 }, { img: 'shed', x: 6, y: 6, w: 2, h: 2 }, { img: 'shed', x: 12, y: 6, w: 2, h: 2 }, { img: 'streetlamp', x: 8, y: 3 }, { img: 'streetlamp', x: 11, y: 3 }, { img: 'bench', x: 4, y: 8 }, { img: 'streetlamp', x: 15, y: 9 }],
    setup(S, k) {
      for (const u of S.units) if (u.side === 'p') { u.weapons = []; u.mv = Math.min(5, u.mv); if (u.id === 'paige') { u.mv = 4; } }
      const R = [[['a', [8, 4], [[8, 4], [3, 7], [3, 9], [9, 9], [9, 4]]], ['b', [11, 9], [[11, 9], [16, 9], [16, 3], [11, 3], [11, 9]]]], [['c', [14, 8], [[14, 8], [5, 8], [5, 3], [14, 3], [14, 8]]]]];
      const L = [...R[0], ...(S.diff === 'story' ? [] : R[1])];
      for (const [id, [x, y], way] of L) { const u = k.foe(S, ['sandpiper', 'guardman', [x, y], { id: 'pt' + id, name: '순찰대', ai: 'hold' }]); u.weapons = []; u.way = way; u.leg = 1; }
      S.prints = {}; S.alarm = 0; S.max = { story: 4, normal: 3, hard: 3 }[S.diff]; S.flags.plan = 0;
    },
    rules: [
      { // 발자국: 지나간 칸에 남는다. 이미 있는 자국을 밟으면 새로 생기지 않는다
        moved: (S, u, p) => { if (u.side !== 'p' || !p) return []; for (const c of p) { const k = c.x + ',' + c.y; if (S.prints[k] == null || S.turn - S.prints[k] >= KEEP[S.diff]) S.prints[k] = S.turn; } return []; },
        turn: S => { for (const k of Object.keys(S.prints)) if (S.turn - S.prints[k] >= KEEP[S.diff]) delete S.prints[k]; return []; },
        enemy: (S, u) => { const ev = [], P = Kit.ours(S), path = [{ x: u.x, y: u.y }]; let left = u.trail ? 4 : 3, saw = 0;
          const step = t => { const n = Core.reach(S, u, 60).sort((a, b) => Core.dist(a, t) - Core.dist(b, t) || a.c - b.c)[0]; let q = n; while (q && q.p && q.p.p) q = q.p; return q && (q.x !== u.x || q.y !== u.y) ? q : null; };
          while (left-- > 0) { const near = P.slice().sort((a, b) => Core.dist(a, u) - Core.dist(b, u))[0]; let t; if (u.trail && near) t = { x: near.x, y: near.y }; else { const w = u.way[u.leg]; if (u.x === w[0] && u.y === w[1]) u.leg = (u.leg + 1) % u.way.length; const v = u.way[u.leg]; t = { x: v[0], y: v[1] }; } const q = step(t); if (!q || Core.at(S, q.x, q.y)) break; u.x = q.x; u.y = q.y; path.push({ x: q.x, y: q.y });
            if (!u.trail && Object.keys(S.prints).some(k => { const [a, b] = k.split(',').map(Number); return Math.abs(a - u.x) + Math.abs(b - u.y) <= 0; })) { saw = 1; break; } }
          if (path.length > 1) ev.push({ t: 'move', id: u.id, path });
          const hit = P.find(v => Core.dist(v, u) <= 2); if (hit) { S.alarm += u.trail ? 2 : 1; u.trail = 0; u.stun = 1; u.stunWord = '두리번'; ev.push({ t: 'sound', id: 'alert' }, { t: 'pop', id: u.id, text: '거기 누구냐!', c: '#FF9C86' }); if (Kit.once(S, 'seen')) ev.push(...Kit.talk('*순찰대: 거기 누구냐! …고양인가.\n대시(down): 야옹.\n에코(down): …고양이는 야옹이라고 말하지 않아.')); }
          else if (saw) { S.alarm++; u.trail = 2; ev.push({ t: 'sound', id: 'alert' }, { t: 'pop', id: u.id, text: '발자국이다', c: '#FFE9A8' }); if (Kit.once(S, 'trail')) ev.push(...Kit.talk('*순찰대: 발자국이 있다. 따라가 보자.\n대시(down): 보셨죠. 꼭 따라갑니다.')); }
          else if (u.trail) u.trail--;
          if (S.alarm >= S.max && Kit.once(S, 'quill')) { S.alarm = S.max - 1; for (const v of Kit.foes(S)) v.trail = 0; ev.push(...Kit.talk('*퀼: 당직실입니다. 마당은 제가 창문으로 보고 있습니다. 발자국은 없습니다.\n*순찰대: 소령님? 아니, 대령님. 여기 분명히…\n*퀼: 없습니다. 돌던 길을 도십시오.\n에코(down): …퀼이야. 우리 봤어.')); } return ev; },
        hud: S => [{ k: '의심', v: `${S.alarm}/${S.max}` }, { k: '날이 밝기까지', v: Math.max(0, DAWN[S.diff] - S.turn + 1) }],
        marks: S => [...Object.entries(S.prints).map(([k, t]) => { const [x, y] = k.split(',').map(Number); return { kind: 'print', x, y, a: 1 - (S.turn - t) / KEEP[S.diff] }; }), ...Kit.foes(S).flatMap(u => { const v = u.way[u.leg], l = [{ kind: 'path', path: [[u.x, u.y], v] }]; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) + Math.abs(y) <= 2 && Kit.inside(S, u.x + x, u.y + y)) l.push({ kind: 'deny', x: u.x + x, y: u.y + y }); return l; })],
        check: S => S.alarm >= S.max ? { lose: '순찰대에 들켰다' } : S.turn > DAWN[S.diff] ? { lose: '날이 밝았다' } : null },
      { // 보관소: 페이지가 두 번 일해야 도면이 나온다
        menu: (S, u) => u.id === 'paige' && S.flags.plan < 2 && Core.dist(u, { x: 9, y: 3 }) <= 1 ? [{ id: 'plan', label: S.flags.plan ? '도면을 찾는다' : '뒷문의 자물쇠를 연다', desc: S.flags.plan ? '서랍 9번. 식탁보만 한 종이' : '관리청 열쇠. 규정으로는 근무 시간에만 쓴다', ico: 'line' }] : [],
        act: (S, u, id) => { if (id !== 'plan') return null; S.flags.plan++; return S.flags.plan === 1 ? Kit.talk('페이지: 열었습니다. …근무 시간이 아닌데요.\n리드(down): 제가 안 볼게요.') : [{ t: 'sound', id: 'page' }, { t: 'banner', text: '도면을 찾았다', sub: '온 길로 되돌아 나간다' }, ...Kit.talk('페이지: 찾았습니다. 93년 된 종이라 접으면 안 됩니다. 말아서 들겠습니다.\n대시: 자, 이제 뒷걸음입니다. 들어온 자국만 밟으세요.')]; },
        marks: S => S.flags.plan < 2 ? [{ kind: 'spot', x: 9, y: 3, n: '뒷문', near: 1 }] : [] },
      Kit.R.exit([[0, 10], [0, 11], [1, 11], [2, 11]], { when: S => S.flags.plan >= 2, must: ['reed', 'paige'], label: '담을 넘는다', k: '담을 넘은 사람' }),
    ],
    on: {
      3: `
리드(down): 발이 푹푹 들어가요.
대시(down): 앞사람 자국을 밟으세요. 넷이 가도 한 줄이면 하나입니다.`,
      7: `
페이지(down): 이 건물은 등기상 관리청 소유입니다. 저는 지금 제 직장에 무단으로 들어와 있습니다.
리드(down): 기분이 어때요?
페이지(down): …따뜻하네요. 난방이요.`,
    },
    intro: `
대시(down): 규칙은 셋입니다. 하나, 순찰대의 두 칸 안에 들어가지 말 것. 둘, 자국은 다섯 턴이면 덮입니다.
에코(down): 셋은.
대시(down): 순찰이 도는 길을 밟고 지나가지 말 것. 자국이 길을 건너면 바로 들킵니다.
페이지(down): 저는 뒷문까지만 가면 됩니다. 두 번 일해야 합니다. 자물쇠, 서랍.`,
    goal: S => S.flags.plan >= 2 ? ['리드와 페이지가 들어온 담으로 되돌아 나간다', '이미 있는 발자국을 밟으면 새 자국이 생기지 않는다. 의심이 가득 차면 들킨다'] : ['페이지가 보관소 뒷문에서 도면을 꺼낸다', '지나간 칸에 발자국이 남고 몇 턴 뒤 눈에 덮인다. 순찰대가 자국을 밟거나 두 칸 안에서 사람을 보면 의심이 오른다'],
    result: S => ({ parts: Math.max(1, 6 - S.alarm * 2), note: `의심 ${S.alarm}. 순찰 기록에는 발자국 없음` }),
    outro: `
대시: 한 줄입니다. 들어간 줄인지 나온 줄인지, 저도 모르겠군요.
에코: 창문에 사람이 있어. 커튼을 치고 있어.
리드(down): …인사는 다음에 해요.`,
  },
});
}
