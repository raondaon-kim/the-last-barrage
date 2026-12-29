// 14화 「편지 열차」: 한 발도 쏘지 않고, 부상병이 탄 열차를 21칸 밀어 옮긴다. 우리가 공격하면 언덕 위의 적 포대가 열차를 쏜다
Kit.add(14, {
  title: '편지 열차', en: 'The Mail Train', when: '조약 89년 12월', where: '매그너스의 사거리 안', thumb: 'mail_train',
  mood: { before: 'field', after: 'wind', prep: 'field' },
  before: `
@상황
+ 지난 이야기 | 그레이마시 참호에서 신병 7명이 죽고 뉴트만 남았다. 전쟁은 세 번째 겨울을 맞았다.
+ 지금 | 편지와 부상병을 실은 열차가 적의 대포 바로 앞에서 멈춰 버렸다.
+ 할 일 | 싸우지 않고 열차를 밀어, 적의 대포가 못 보는 곳까지 옮긴다.
~ mail_train 0 0 1.05 5 0 1.14 snow
@곳 매그너스 부대의 대포 앞, 눈 덮인 철길 | 오후 1시
[조이 l, 리드 r]
조이: 여기예요! 저는 위생병 조이예요. 열차에 부상병이 53명 타고 있어요!
리드: 위트록 중위입니다. 열차가 왜 멈췄어요?
조이: 기관차가 얼었어요. 하필 저 언덕 위에 적의 대포가 있고요.
리드: 여덟 문이나 있네요. 저기서 쏘면 열차가 다 부서지겠어요.
조이: 진통제도 거의 떨어졌어요. 그래서 제가 농담으로 버티게 하고 있어요.
리드: 농담으로요?
조이: 네! 열차가 왜 안 가게요? 추워서요!
리드: …그건 농담이 아니라 진짜잖아요.
---
[캐시 l, 에코 r]
에코: 캐시, 네가 왜 이 열차에 타고 있어? 그 자루는 뭐야?
캐시: 편지야. 이 자루는 카르덴 병사들이 집에 보내는 거야.
에코: 적의 편지를 왜 네가 날라?
캐시: 카르덴 우체부가 돈을 주고 맡겼거든. 편지를 기다리는 가족은 어느 나라에나 있잖아.
---
~ hill_battery 0 0 1.05 -3 0 1.12
@곳 언덕 위, 카르덴군 포대 | 같은 시각
[매그너스 l, 슬론 r]
슬론: 매그너스 장군님, 적의 열차가 멈췄습니다. 지금 쏘면 맞힐 수 있습니다.
매그너스: 저 열차에 무엇이 실려 있소?
슬론: 모릅니다. 군용 열차이니 규정대로면 13시 30분까지 쏴야 합니다.
매그너스: 그럼 아직 시간이 있구려. 좀 더 지켜보겠소.
슬론: 적이 먼저 공격하면 어떻게 합니까?
매그너스: 그때는 바로 쏘시오.
---
~ mail_train 5 0 1.14 0 0 1.05 snow
@곳 눈 덮인 철길 | 오후 1시 5분
[그랜트 l, 리드 r]
그랜트: 적이 우리를 보고 있습니다. 우리가 공격하면 저 대포들이 바로 열차를 쏠 겁니다.
리드: 그럼 부상병들이 죽어요. 싸우지 않고 열차를 옮길 방법이 있을까요?
그랜트: 기체로 밀면 됩니다. 저 굽은 길만 지나면 언덕에서 안 보입니다.
리드: 좋아요. 전원 안전장치를 걸어! 무슨 일이 있어도 공격하지 마!
---
[에코 l, 조이 c, 리드 r]
에코: 철길 옆에 카르덴 정찰병이 있어. 앞을 막으면 어떡해?
리드: 말로 부탁하자. 부상병이 탔다고 하면 비켜 줄지도 몰라.
조이: 저도 같이 갈게요! 53명 모두 살려서 집에 보내야 해요.
리드: 네. 한 명도 안 잃을게요. 가요!`,
  after: `
~ hill_battery 0 0 1.12 0 0 1.04
@곳 언덕 위, 카르덴군 포대 | 13시 31분
[매그너스 l, 슬론 r]
슬론: 열차가 굽은 길을 지나갔습니다. 쏴야 할 시간도 1분 지났습니다.
매그너스: 알고 있소.
슬론: 왜 열차를 보내 주셨는지 보고서에 적어야 합니다.
매그너스: 연기 때문에 안 보였다고 쓰시오.
슬론: 오늘은 맑은 날입니다, 장군님. 연기도 없었습니다.
^ k14a wide 50 45 1
매그너스: 나는 2년 전에 솔트필드를 포격하라는 명령서에 서명했소.
매그너스: 그 포격으로 훈련생 44명이 죽었소. 그런 일은 다시 하고 싶지 않소.
슬론: …알겠습니다. '연기 때문에 표적이 보이지 않음'이라고 적겠습니다.
---
~ mail_train 0 0 1.1 3 0 1.03 snow
@곳 굽은 길 너머 | 잠시 뒤
[조이 l, 리드 r]
조이: 부상병 53명, 모두 살았어요! 싸우지 않고도 사람을 살릴 수 있네요!
리드: 그런데 이상해요. 적은 열차를 부술 시간이 충분했는데 왜 보내 줬을까요?
조이: 적 중에도 쏘기 싫은 사람이 있었나 봐요.
조이(down): …어, 손이 떨려요. 이제야 무서워졌나 봐요. 농담도 생각이 안 나요.
리드: 이제 괜찮아요. 바질 아저씨가 끓인 국부터 먹어요.
조이: 중위님, 저 이 부대에 남아도 돼요? 여기는 위생병이 없잖아요.
리드: 그럼요. 우리한테 꼭 필요한 사람이에요.
---
[캐시 l, 에코 r]
캐시: 카르덴 편지는 내가 배달할게. 그래서 당분간 부대에는 못 와.
에코: 알았어. 조심해서 다녀.
캐시: 젖어서 안 보이는 주소는 네가 다시 써 줘.
에코: 알았어. 배달비는?
캐시: 이번에는 안 받을래. 다들 가족 소식을 기다리고 있을 테니까.
---
[에코 l, 리드 r]
에코: 리드, 엽서 한 장이 남았어. 보낸 병사는 3달 전에 죽었고, 어머니는 이사했대.
리드(down): 그럼 어머니는 아들의 마지막 소식을 못 받은 거네. 뭐라고 적혀 있어?
에코: '엄마, 돌아가면 지붕부터 고쳐 줄게요.'
리드(down): ……
에코: 새 주소를 찾아서 내가 직접 전할 거야.
리드: 나도 같이 찾을게. 봄이 되면 라인포드 요새로 가야 하니까, 그 전에 찾자.`,
  battle: {
    look: 'snow', ground: 'g14', base: 's', music: 'snow', item: 'letter', wind: 0,
    map: [
      'tts^^^^sss^^^^^sss^^^^tt',
      'tssss^^sssss^^sssss^sstt',
      'sssss4sssss4sssss4ssssss',
      'ssSSsssssssSSsssssssSsss',
      'sssss1s1ssssssssSSssssss',
      '________________________',
      'sssss1s1ssssssSSssssssss',
      'ssSssssssssSSsssssssSsss',
      'sssssss4ssssssss4sssssss',
      'ttssstsssssttsssssstssst',
      'tttssttssstttsssttttsstt'],
    party: { must: ['reed', 'echo', 'grant', 'joy'], pick: ['cash', 'ember', 'newt', 'basil', 'iris'], n: 6 },
    foes: [],
    props: [{ img: 'snowpine', x: 1, y: 4, w: 1, h: 1, flat: 1 }, { img: 'snowrock', x: 13, y: 3, w: 1, h: 1, flat: 1 }],
    preload: ['snowheap'],
    setup(S, k) { S.flags.cap = S.diff === 'hard' ? 8 : S.diff === 'story' ? 12 : 10; S.flags.fired = 0; const t = k.spawn(S, 'train', 'none', 'train', 'n', 2, 5, {}); t.name = '편지 열차'; t.x = 2; t.y = 5;
      S.drift = [8, 13, 18].map((x, i) => ({ x, y: 5, n: S.diff === 'hard' ? 3 : 2, id: i })); S.look1 = [['g0', 5, 2], ['g1', 11, 2], ['g2', 17, 2], ['g3', 7, 8], ['g4', 16, 8]].map(([id, x, y], i) => { const u = k.foe(S, ['jackal', 'scout', [x, y], { id, ai: 'watch' }]); u.name = '카르덴 정찰병'; u.track = [7, 11, 16, 9, 20][i]; u.late = [1, 3, 5, 4, 7][i]; return u; }); },
    rules: [
      Kit.R.keep('train', '열차가 부서졌다', { hud: '열차' }),
      { // 밀기: 열차 옆이나 뒤에 붙어서 민다. 눈더미와 정찰병은 말이나 삽으로 치운다. 쏘면 언덕의 포대가 쏜다
        menu: (S, u) => { const t = Kit.get(S, 'train'), out = [], ahead = t.x + 1, d = S.drift.find(d => d.n > 0 && Core.dist(u, d) <= 1), g = S.units.find(v => v.side === 'e' && Core.alive(v) && !v.calm && Core.dist(u, v) === 1);
          if (d) out.push({ id: 'dig', label: '눈을 치운다', desc: `${d.n}번 더 치우면 열차가 지나갈 수 있다`, ico: 'wrench' }); if (g) out.push({ id: 'talk', label: '비켜 달라고 한다', desc: '정찰병이 철길에서 비켜난다', ico: 'candle' });
          if (Core.dist(u, t) === 1 || (u.y !== t.y && Math.abs(u.x - t.x) <= 1 && Math.abs(u.y - t.y) === 1)) { const b = railAhead14(S, ahead); out.push(b ? { id: 'nopush', label: b, desc: '앞을 먼저 비워야 열차를 밀 수 있다', ico: 'log' } : { id: 'push', label: '열차를 민다', desc: '열차가 한 칸 나아간다. 그랜트와 큰 기체는 두 칸', ico: 'push' }); } return out; },
        act: (S, u, id) => { const t = Kit.get(S, 'train');
          if (id === 'nopush') { u.acted = false; return Kit.talk('그랜트: 앞이 막혔습니다. 눈은 치우고, 정찰병에게는 비켜 달라고 하십시오.'); }
          if (id === 'dig') { const d = S.drift.find(d => d.n > 0 && Core.dist(u, d) <= 1); d.n--; return d.n ? [{ t: 'pop', id: u.id, text: '영차', c: '#fff' }] : [{ t: 'done', x: d.x, y: d.y }]; }
          if (id === 'talk') { const g = S.units.find(v => v.side === 'e' && Core.alive(v) && !v.calm && Core.dist(u, v) === 1); g.calm = 1; const n = S.flags.talked = (S.flags.talked || 0) + 1, from = { x: g.x, y: g.y }, c = Kit.free(S, g.x, g.y < 5 ? 3 : 7, 5); g.x = c.x; g.y = c.y; const T = u.id === 'joy' ? '조이: 부상병이 53명이나 타고 있어요. 제발 지나가게 해 주세요!\n*카르덴 정찰병: …부상병이라고? 알았다. 빨리 지나가라.' : u.id === 'cash' ? '캐시: 카르덴 병사들 편지도 싣고 있어. 네 편지도 있을지 몰라.\n*카르덴 정찰병: 정말요? 그럼 꼭 배달해 주세요. 비킬게요!' : u.id === 'grant' ? '그랜트: 우리는 쏘지 않습니다. 추우실 텐데 뜨거운 국 한 그릇 드십시오.\n*카르덴 정찰병: …고맙습니다. 비켜 드리죠.' : [`${u.name}: 쏘지 마! 부상병이 탄 열차야!\n*카르덴 정찰병: 쏘라는 명령은 없었다. 지나가라.`, `${u.name}: 우리는 안 싸워! 열차만 밀고 갈게!\n*카르덴 정찰병: 편지도 실려 있나? …알았다. 비켜 주겠다.`, `${u.name}: 부상병이 위험해! 길을 비켜 줘!\n*카르덴 정찰병: 우리도 부상병은 안 쏜다. 빨리 가라.`][n % 3]; return [{ t: 'shift', id: g.id, from }, ...Kit.talk(T)]; }
          if (id === 'push') { let n = u.size === 'L' || u.id === 'grant' ? 2 : 1; const path = [{ x: t.x, y: t.y }], ev = []; while (n-- > 0 && !railAhead14(S, t.x + 1)) { const f = Core.at(S, t.x + 1, 5); if (f) { const from = { x: f.x, y: f.y }, c = Kit.free(S, f.x, f.y < 5 ? 3 : 6, 5); f.x = c.x; f.y = c.y; ev.push({ t: 'shift', id: f.id, from }); } t.x++; path.push({ x: t.x, y: t.y }); } if (t.x >= 23) S.flags.through = 1; return [...ev, { t: 'move', id: 'train', path }, ...(Kit.once(S, 'p1') ? Kit.talk('그랜트: 움직입니다! 부상병이 다치지 않게 천천히 미십시오.') : [])]; } return null; },
        before: S => { const ev = [], t = Kit.get(S, 'train'); for (const g of S.look1) if (!g.calm && Core.alive(g) && S.turn >= g.late) { const x = Math.max(g.track, Math.min(22, t.x + 2)), c = Core.at(S, x, 5); if (g.y !== 5 && !c && !S.look1.some(o => o !== g && o.y === 5 && !o.calm)) { const p = Kit.walk(S, g, { x, y: 5 }, 9); ev.push(...p); if (p.length && Kit.once(S, 'gb' + g.id)) ev.push(...Kit.talk(['*카르덴 정찰병: 멈춰라! 열차에 무엇을 실었나?\n에코: 정찰병이 철길을 막았어. 옆에 가서 비켜 달라고 하자.', '*카르덴 정찰병: 거기 서라! 이 철길은 못 지나간다!', '*카르덴 정찰병: 멈춰라! 여기는 우리가 지킨다!'][S.look1.indexOf(g) % 3])); } } return ev; },
        enemy: (S, u) => [], // 저쪽도 쏘지 않는다. 보고만 있다
        fought: (S, res) => { if (!res.steps.some(s => Kit.get(S, s.a).side === 'p')) return []; S.flags.fired++; const c = []; const t = Kit.get(S, 'train'); const ev = [{ t: 'barrage', cells: [{ x: t.x, y: t.y }], hits: [], quick: 1 }]; const d = Math.round(t.mhp * 0.6); t.hp = Math.max(0, t.hp - d); ev.push({ t: 'pop', id: 'train', text: String(d), c: '#FF9C86' }, ...Kit.talk('*슬론: 적이 먼저 공격했습니다! 포대, 열차를 쏘십시오!\n그랜트: 공격하지 마십시오! 우리가 공격하면 열차가 포탄에 맞습니다!')); return ev; },
        marks: S => { const t = Kit.get(S, 'train'), m = S.drift.filter(d => d.n > 0).map(d => ({ kind: 'spot', x: d.x, y: d.y, near: 1, n: `눈더미 ${d.n}` })); for (const g of S.look1) if (!g.calm && Core.alive(g) && g.y === 5) m.push({ kind: 'near', x: g.x, y: g.y }); m.push({ kind: 'near', x: t.x, y: t.y }, { kind: 'path', path: [[t.x, t.y], [23, 5]] }); return m; },
        hud: S => [{ k: '남은 길', v: 23 - Kit.get(S, 'train').x + '칸' }, { k: '사격 시한', v: `${Math.max(0, S.flags.cap - S.turn + 1)}턴` }],
        check: S => S.flags.through ? { win: 1 } : S.turn > S.flags.cap ? { lose: '사격 시한이 지나 적의 대포가 열차를 쐈다' } : null },
    ],
    on: { 3: `*슬론: 장군님, 적이 열차를 밀고 있습니다. 우리와 싸울 생각은 없어 보입니다.\n*매그너스: 그렇다면 좀 더 지켜보겠소.`, 5: `조이: 부상병들은 아직 괜찮아요! 조금만 더 가요!\n리드: 앞쪽 눈더미는 미리 치워 두자. 멈추면 시간이 모자라!`, 7: `*슬론: 13시 24분입니다. 6분 뒤에는 쏴야 합니다, 장군님.\n*매그너스: 알고 있소. 아직 6분이 남았소.\n에코: 시간이 얼마 안 남았어. 서둘러!` },
    intro: `
그랜트: 열차 옆에 서서 미십시오. 21칸을 가면 언덕에서 안 보입니다.
에코: 철길에 눈더미가 세 군데 있어. 먼저 가서 치워야 해.
조이: 꿰맨 지 얼마 안 된 환자도 있어요. 조심해서 밀어 주세요!
에코: 우리가 한 번이라도 공격하면 언덕의 대포가 열차를 쏠 거야.
리드: 전원 안전장치 확인! 공격하지 말고 열차만 민다!`,
    goal: ['사격 시한 안에 열차를 오른쪽 끝까지 민다', '열차 옆에 서서 민다. 눈더미와 정찰병은 먼저 비킨다. 우리가 공격하면 적의 대포가 열차를 쏜다'],
    result: S => ({ parts: S.flags.fired ? 0 : 5, flags: { fired: S.flags.fired ? 1 : 0 }, note: S.flags.fired ? '열차가 무사히 빠져나갔다' : '한 번도 공격하지 않고 열차를 옮겼다' }),
    outro: `
조이: 굽은 길을 지났어요! 이제 언덕에서 안 보여요!
에코: 적이 우리를 보내 줬어. 열차를 부술 시간은 충분했는데.
리드: 왜 그랬을까?
그랜트: 모르겠습니다. 지금은 부상병부터 옮기십시오.`,
  },
});
function railAhead14(S, x) { const d = S.drift.find(d => d.x === x && d.n > 0), o = Core.at(S, x, 5); return x > 23 ? '끝이다' : d ? '눈더미가 막고 있다' : o && o.side === 'e' ? '정찰병이 막고 있다' : ''; }
