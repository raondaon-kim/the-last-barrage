// 물길 35화 「지워진 설계도」: 싸우지 않고 숨어 들어간다. 지나간 칸에 발자국이 남고 5턴 뒤에 눈에 덮인다. 싸움 뒤에 등대 불로 지워진 운하를 찾는다
{
const KEEP = { story: 5, normal: 5, hard: 5 }; // 자국이 덮이기까지 걸리는 턴
const DAWN = { story: 24, normal: 20, hard: 14 };
Kit.add('w35', {
  title: '지워진 설계도', en: 'The Erased Plan', when: '조약 97년 1월', where: '헤이븐포트 기록 보관소', thumb: 'archive',
  mood: { before: 'night', after: 'title', prep: 'night' },
  before: `
@상황
+ 지난 이야기 | 리드 일행은 솔트필드에 경고를 보냈던 매그너스 장군을 구해 노맨스타운으로 왔다.
+ 지금 | 우물이 계속 마른다. 노맨스타운도 카르덴 고원도 마실 물이 모자란다.
+ 할 일 | 밤에 기록 보관소에 몰래 들어가 둑의 원본 설계도를 꺼내 온다.
~ dry_wells 0 0 1.05 4 0 1.1
@곳 노맨스타운 우물 앞 | 조약 97년 1월
[조이 l, 리드 r]
조이: 우물물이 무릎 높이밖에 안 남았어요. 이러다 환자한테 줄 물도 없겠어요.
리드: 카르덴 고원은 더 심하대요. 작년에만 우물이 8개나 말랐대요.
조이: 우물이 왜 자꾸 마르는 거예요?
리드: 바다를 막은 둑, 그랜드 버라지 때문이에요. 바다가 없어진 뒤로 비가 줄었거든요.
---
~ camp 0 0 1.05 4 0 1.1 night
@곳 노맨스타운 밖 | 그날 밤
[페이지 l, 리드 r]
리드: 페이지 씨! 둑 점검관이 여기까지 웬일이에요?
페이지: 우물 문제를 풀 방법이 있을지도 모릅니다. 그래서 왔습니다.
페이지: 둑이 새는 까닭을 찾으려고 원본 설계도를 봤습니다. 그런데 누가 지운 선이 있었습니다.
리드: 지운 선이요? 무슨 선인데요?
페이지: 문 닫을 시간이라 자세히 보지 못했습니다. 규정을 지키느라 그냥 나왔습니다.
---
[페이지 l, 리드 r]
리드: 그 설계도는 누가 그렸어요?
페이지: 에드먼드 위트록입니다. 리드 씨의 증조할아버지이십니다.
리드: 교과서에 나오는 분이에요. 바다를 막아서 땅을 만든 영웅이라고 배웠어요.
페이지: 대출 카드를 보니, 90년 동안 저 말고 아무도 그 설계도를 안 봤습니다.
페이지: 지운 선은 바다에서 시작합니다. 물을 보내는 길일 수도 있습니다.
리드: 그럼 꼭 봐야겠네요. 같이 가요.
페이지: 지금은 군대가 보관소를 지킵니다. 저도 못 들어갑니다. 밤에 몰래 들어가야 합니다.
---
@곳 헤이븐포트 기록 보관소 | 며칠 뒤, 눈 오는 밤
^ w35a wide 50 50 1.03
[대시 l, 에코 r]
대시: 마당에 순찰대가 돕니다. 싸우면 군대가 몰려오니 들키지 말고 피해야 합니다.
에코: 눈이 쌓였어. 걸으면 발자국이 남아.
대시: 맞습니다. 순찰대가 발자국을 보면 따라옵니다. 그래도 조금 지나면 눈에 덮입니다.
에코: 나올 때도 발자국이 남겠네.
대시: 이미 난 발자국을 다시 밟으면 됩니다. 그러면 새 발자국이 안 생깁니다.
---
[페이지 l, 리드 r]
페이지: 저는 건물 뒷문까지 가야 합니다. 자물쇠를 열고 설계도를 찾겠습니다.
리드: 찾으면 들어온 담으로 다시 나와요. 날이 밝으면 다 보이니까 그 전에요.
페이지: 들키면 어떻게 됩니까?
리드: 우리는 잡혀가고, 설계도는 다시 못 봐요. 물을 찾을 방법도 없어지고요.
페이지: …알겠습니다. 이번에는 규정을 어기겠습니다.`,
  after: `
~ archive 0 0 1.05 4 0 1.12 night
@곳 기록 보관소 당직실 | 그날 자정
[퀼 l]
순찰대: 부관님, 마당에 발자국이 있었습니다. 기록에 적을까요?
퀼: 제가 창문으로 확인했습니다. 발자국은 없었습니다. 그렇게 적으십시오.
순찰대: …알겠습니다.
퀼: (저는 지금까지 군대의 잘못을 숨겼습니다. 오늘은 위트록 씨를 숨기겠습니다.)
---
~ lamp_room_bare 0 0 1.05 4 0 1.1 night
@곳 올드라이트 등대 | 이틀 뒤 밤
[탤리 l, 리드 r]
리드: 탤리, 등대 불을 잠깐만 켜 줘요. 설계도를 밝은 불에 비춰 봐야 해요.
탤리: 카르덴군이 물러가서 지난가을에 다들 돌아왔지만, 불은 계속 꺼 뒀어요.
탤리: 군대가 볼까 봐서요. …그래도 잠깐이면 괜찮아요. 켤게요.
---
^ w35b wide 50 50 1.04
[페이지 l, 리드 r]
페이지: 보입니다! 지운 선은 운하입니다. 바다에서 카르덴 고원까지 이어집니다.
리드: 고원에 물을 보내려고 했던 거예요?
페이지: 예. 옆에 글도 적혀 있습니다.
<<plan 원본 설계도에 적힌 글
고원으로 가는 운하는 예산이 모자라서 뺀다.
둑은 조약 99년까지만 버티게 짓는다.
**그때까지 다음 사람들이 방법을 찾을 것이다.**
~ 에드먼드 위트록
>>
---
[리드:down l, 페이지 r]
리드(down): 우물이 마를 걸 알면서 돈 때문에 운하를 뺐네요. 영웅이라고 배웠는데….
페이지: 둑도 99년까지만 버팁니다. 이제 3년이 안 남았습니다.
리드(down): 증조할아버지가 미룬 일이에요. 그러니까 제가 할게요.
리드: 지금이라도 운하를 파면 고원에 물이 가요?
페이지: 예. 바닷물이 고원까지 들어오면 비가 다시 내립니다. 40만 명이 살 수 있습니다.
리드: 물이 생기면 두 나라가 싸울 이유도 없어져요!
---
[탤리 l, 페이지 r]
탤리: 잠깐만요. 그 운하는 어디로 지나가요?
페이지(down): …이곳입니다. 올드라이트 한가운데를 지납니다.
탤리: 그럼 우리 마을은 어떻게 돼요?
---
[탤리 l, 리드:down r]
리드(down): 바다보다 낮은 땅이라서 지붕까지 물에 잠겨요. 등대만 남아요.
리드(down): 다른 사람들한테 말하기 전에, 탤리한테 먼저 말하고 싶었어요. 미안해요.
탤리(down): 고원은 40만 명이고, 여기는 221명이에요. 계산은 쉬워요.
탤리(down): 그런데 대답은 못 하겠어요. 여기는 할아버지가 평생 지킨 곳이에요.
리드: 제가 정하지 않을게요. 여기 사는 사람들이 정해야 해요.
탤리: 그럼 마을 사람들을 다 모을게요. 투표로 정해요.`,
  battle: {
    late: 0, easy: 1,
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
          const hit = P.find(v => Core.dist(v, u) <= 2); if (hit) { S.alarm += u.trail ? 2 : 1; u.trail = 0; u.stun = 1; u.stunWord = '두리번'; ev.push({ t: 'sound', id: 'alert' }, { t: 'pop', id: u.id, text: '거기 누구냐!', c: '#FF9C86' }); if (Kit.once(S, 'seen')) ev.push(...Kit.talk('*순찰대: 거기 누구냐! …고양이인가?\n대시(down): 야옹!\n에코(down): 들킬 뻔했어. 순찰대한테서 두 칸 넘게 떨어져!')); }
          else if (saw) { S.alarm++; u.trail = 2; ev.push({ t: 'sound', id: 'alert' }, { t: 'pop', id: u.id, text: '발자국이다', c: '#FFE9A8' }); if (Kit.once(S, 'trail')) ev.push(...Kit.talk('*순찰대: 발자국이 있다. 따라가 보자.\n대시(down): 발자국을 들켰습니다! 순찰대가 쫓아옵니다. 멀리 피하십시오!')); }
          else if (u.trail) u.trail--;
          if (S.alarm >= S.max && Kit.once(S, 'quill')) { S.alarm = S.max - 1; for (const v of Kit.foes(S)) v.trail = 0; ev.push(...Kit.talk('*퀼: 당직 퀼입니다. 창문으로 마당을 보고 있습니다. 아무도 없습니다.\n*순찰대: 부관님, 여기 분명히 발자국이…\n*퀼: 없습니다. 원래 순찰하던 길로 돌아가십시오.\n에코(down): 퀼이 우리를 보고도 도와줬어. 하지만 한 번 더 들키면 끝이야!')); } return ev; },
        hud: S => [{ k: '의심', v: `${S.alarm}/${S.max}` }, { k: '날이 밝기까지', v: Math.max(0, DAWN[S.diff] - S.turn + 1) }],
        marks: S => [...Object.entries(S.prints).map(([k, t]) => { const [x, y] = k.split(',').map(Number); return { kind: 'print', x, y, a: 1 - (S.turn - t) / KEEP[S.diff] }; }), ...Kit.foes(S).flatMap(u => { const v = u.way[u.leg], l = [{ kind: 'path', path: [[u.x, u.y], v] }]; for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) if (Math.abs(x) + Math.abs(y) <= 2 && Kit.inside(S, u.x + x, u.y + y)) l.push({ kind: 'deny', x: u.x + x, y: u.y + y }); return l; })],
        check: S => S.alarm >= S.max ? { lose: '순찰대에 들켰다' } : S.turn > DAWN[S.diff] ? { lose: '날이 밝았다' } : null },
      { // 보관소: 페이지가 두 번 일해야 도면이 나온다
        menu: (S, u) => u.id === 'paige' && S.flags.plan < 2 && Core.dist(u, { x: 9, y: 3 }) <= 1 ? [{ id: 'plan', label: S.flags.plan ? '설계도를 찾는다' : '뒷문의 자물쇠를 연다', desc: S.flags.plan ? '찾으면 들어온 담으로 나간다' : '자물쇠를 연 다음에 설계도를 찾을 수 있다', ico: 'line' }] : [],
        act: (S, u, id) => { if (id !== 'plan') return null; S.flags.plan++; return S.flags.plan === 1 ? Kit.talk('페이지(down): 문을 열었습니다. 이제 설계도를 찾겠습니다.\n리드(down): 서두르지 마요. 순찰대는 우리가 보고 있을게요.') : [{ t: 'sound', id: 'page' }, { t: 'banner', text: '설계도를 찾았다', sub: '들어온 담으로 되돌아 나간다' }, ...Kit.talk('페이지(down): 찾았습니다! 이제 저와 리드 씨가 나가면 됩니다.\n대시(down): 남아 있는 발자국을 밟으십시오. 새 발자국이 안 생깁니다.')]; },
        marks: S => S.flags.plan < 2 ? [{ kind: 'spot', x: 9, y: 3, n: '뒷문', near: 1 }] : [] },
      Kit.R.exit([[0, 10], [0, 11], [1, 11], [2, 11]], { when: S => S.flags.plan >= 2, must: ['reed', 'paige'], label: '담을 넘는다', k: '나간 사람' }),
    ],
    on: {
      3: `
리드(down): 눈이 깊어서 발자국이 크게 남아요.
대시(down): 앞사람 발자국을 그대로 밟으십시오. 넷이 가도 한 줄만 남습니다.`,
      7: `
페이지(down): 규정을 어긴 것은 처음입니다. 손이 떨립니다.
리드(down): 무서우면 제가 앞에 설게요.
페이지(down): 괜찮습니다. 규정보다 물이 더 급합니다.`,
    },
    intro: `
대시(down): 순찰대 두 칸 안에 들어가면 들킵니다. 멀리 돌아가십시오.
에코(down): 발자국은 다섯 턴이 지나면 눈에 덮여. 순찰대가 지나는 길에는 남기지 마.
페이지(down): 저는 뒷문에서 두 번 일해야 합니다. 자물쇠를 열고, 설계도를 찾습니다.
리드(down): 설계도를 찾으면 들어온 담으로 다시 나가요. 싸우지 말고요.
에코(down): 의심이 끝까지 차거나 날이 밝으면 실패야. 조용히 가자.`,
    goal: S => S.flags.plan >= 2 ? ['리드와 페이지가 들어온 담으로 되돌아 나간다', '이미 있는 발자국을 밟으면 새 발자국이 생기지 않는다. 의심이 가득 차거나 날이 밝으면 진다'] : ['페이지가 보관소 뒷문에서 두 번 행동해 설계도를 꺼낸다', '지나간 칸에 발자국이 남고 5턴 뒤에 덮인다. 순찰대가 발자국을 밟거나 두 칸 안에 사람이 있으면 의심이 오른다'],
    result: S => ({ parts: Math.max(1, 6 - S.alarm * 2), note: `의심 ${S.alarm}. 설계도를 들고 무사히 나왔다` }),
    outro: `
대시: 모두 나왔습니다! 설계도도 무사합니다!
에코: 창문에 퀼이 있어. 우리를 봤는데 커튼을 쳤어.
리드: 퀼 씨가 못 본 척해 줬네. 나중에 고맙다고 해야겠다.
페이지: 지운 선을 보려면 아주 밝은 불에 비춰야 합니다.
리드: 밝은 불이라면… 올드라이트 등대로 가요!`,
  },
});
}
