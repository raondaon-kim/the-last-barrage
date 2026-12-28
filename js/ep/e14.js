// 14화 「편지 열차」: 한 발도 쏘지 않고 열차를 스무 칸 민다. 언덕 위의 포대가 보고 있다
Kit.add(14, {
  title: '편지 열차', en: 'The Mail Train', when: '조약 89년 12월', where: '매그너스의 사거리 안', thumb: 'mail_train',
  mood: { before: 'field', after: 'wind', prep: 'field' },
  before: `
= 조약 89년 12월 20일 : 우편은 정상 배달 중. 연말 인사는 일찍 부칠 것.
~ mail_train 0 0 1.05 5 0 1.14 snow
<<letter 부치지 못한 편지 (받는 사람이 이사함)
엄마, 여기는 안 추워요. 양말은 두 켤레 신으면 되고요.
돌아가면 지붕부터 고칠게요. 사다리는 옆집 것을 빌려요.
>>
<<letter 부치지 못한 편지 (주소가 물에 젖음)
네가 보낸 사과는 셋이 나눠 먹었어. 씨는 심었어. 여기는 흙이 없어서 모자에다.
>>

열차에는 편지가 사만 통 실려 있었다. 부상병도 쉰세 명 있었다. 기관사가 배탈이 난 것은 아니었다. 기관차가 얼었다. 선 자리가 나빴다. 언덕 위에 카르덴 포대가 있었다.
---
[조이 l, 리드 r]
위생병 조이가 객차에서 뛰어내렸다. 머리에 붕대를 감았는데, 자기가 다친 것이 아니라 감을 데가 없어서였다.

조이(down): 부상병 쉰셋, 진통제 열둘. 모자란 만큼은 농담으로 처방하고 있어요.
리드: 농담이요?
조이: 재미없는 것부터요. 센 것부터 쓰면 내성이 생기거든요. 들어 보실래요?
리드: 아니, 저는 안 다쳤는데.
조이: 예방이에요. 열차가 왜 섰게요? 앉으면 표를 다시 끊어야 돼서.

객차 안에서 누가 신음했다. 조이가 고개를 끄덕였다. "듣네요."
---
[캐시 l, 에코 r]
캐시도 타 있었다. 표는 없었다. 적의 편지 자루를 깔고 앉아 있었다. 카르덴 병사들의 것이라고 했다.

에코: 이걸 왜 네가 갖고 있어?
캐시: 저쪽 우체부가 나한테 외상이 있어. 편지는 어느 나라 것이든 무게가 같더라고.
---
~ hill_battery 0 0 1.05 -3 0 1.12
[매그너스 l, 슬론 r]
언덕 위에서 한 장군이 망원경을 들고 있었다. 매그너스 그레이. 카르덴의 회색 사단장이다. 곁에서 부관이 시계를 보았다.

슬론: 13시 02분 10초. 표적은 정지. 사격 가능합니다.
매그너스: 무엇이 실려 있소.
슬론: 모릅니다. 군용 열차입니다. 규정으로는 13시 30분까지 쏘셔야 합니다.
매그너스: 그럼 아직 시간이 있구려.
---
~ mail_train 5 0 1.14 0 0 1.05 snow
[그랜트 l, 리드 r]
그랜트: 우리가 먼저 쏘면 저쪽도 쏩니다.
리드: 안 쏘면요?
그랜트: 모릅니다. 쏘지 않은 적이 없어서요.

리드는 총의 안전장치를 걸었다. 걸고 나서 한 번 더 확인했다. 그리고 열차 뒤에 어깨를 댔다.`,
  after: `
~ hill_battery 0 0 1.12 0 0 1.04
열차는 13시 31분에 굽은 길을 돌아 보이지 않게 되었다.

[매그너스 l, 슬론 r]
슬론: 사격 시한에서 1분 04초 지났습니다. 사유를 적어야 합니다.
매그너스: 연기 때문에 안 보였다고 쓰시오.
슬론: 맑은 날입니다, 장군님.
매그너스: 그렇구려.

^ k14a wide 50 45 1
슬론은 썼다. "연기로 표적 확인 불가." 글씨가 평소보다 컸다. 매그너스는 장갑을 벗어 난로에 말렸다. 두 해 전 봄에 그 손으로 좌표 하나에 서명한 적이 있었다. 솔트필드라는 곳이었다. 그날도 맑았다.
---
~ mail_train 0 0 1.1 3 0 1.03 snow
[조이 l, 리드 r]
조이는 쉰세 명을 다시 세었다. 쉰셋이었다. 그제야 바닥에 앉았다.

조이: 이번 건 진짜 웃긴 거예요. 우리, 총 한 발도 안 쐈어요.
리드: 그게 농담이에요?
조이(down): 석 달 만에 제일 웃겨요.

웃지는 않았다. 조이는 농담을 하지 않을 때 손이 떨렸다. 바질이 국을 한 그릇 쥐여 주자 멈추었다. 조이는 그날부터 부대에 남았다. 아무도 배치하지 않았고, 아무도 돌려보내지 않았다.
---
[캐시 l, 에코 r]
편지는 사흘에 걸쳐 나갔다. 카르덴 것은 캐시가 들고 갔다. 에코가 주소를 다시 써 주었다. 물에 젖은 것이 많았다.

캐시: 배달료는 달아 둘게.
에코: 누구한테?
캐시: 글쎄. 이 전쟁한테.
---
[]
한 통이 남았다. 받을 사람이 이사했고, 보낸 사람은 석 달 전에 죽었다. 에코는 봉투를 공책 사이에 끼웠다.

봄에 주소를 알아냈다. 어머니는 새집 지붕을 고쳐 놓고 있었다. 사다리는 옆집 것이었다.`,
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
          if (d) out.push({ id: 'dig', label: '눈을 치운다', desc: `${d.n}번 더 치우면 길이 난다`, ico: 'wrench' }); if (g) out.push({ id: 'talk', label: '비켜 달라고 한다', desc: '손을 들고 말한다', ico: 'candle' });
          if (Core.dist(u, t) === 1 || (u.y !== t.y && Math.abs(u.x - t.x) <= 1 && Math.abs(u.y - t.y) === 1)) { const b = railAhead14(S, ahead); out.push(b ? { id: 'nopush', label: b, desc: '먼저 앞을 비워야 한다', ico: 'log' } : { id: 'push', label: '열차를 민다', desc: '한 칸 나아간다. 큰 기체는 두 칸', ico: 'push' }); } return out; },
        act: (S, u, id) => { const t = Kit.get(S, 'train');
          if (id === 'nopush') { u.acted = false; return Kit.talk('그랜트: 앞이 막혔습니다. 밀면 부서집니다.'); }
          if (id === 'dig') { const d = S.drift.find(d => d.n > 0 && Core.dist(u, d) <= 1); d.n--; return d.n ? [{ t: 'pop', id: u.id, text: '영차', c: '#fff' }] : [{ t: 'done', x: d.x, y: d.y }]; }
          if (id === 'talk') { const g = S.units.find(v => v.side === 'e' && Core.alive(v) && !v.calm && Core.dist(u, v) === 1); g.calm = 1; const n = S.flags.talked = (S.flags.talked || 0) + 1, from = { x: g.x, y: g.y }, c = Kit.free(S, g.x, g.y < 5 ? 3 : 7, 5); g.x = c.x; g.y = c.y; const T = u.id === 'joy' ? '조이: 다친 사람이 쉰셋이에요. 농담도 있는데, 하나 드려요?\n*카르덴 정찰병: …하나만.' : u.id === 'cash' ? '캐시: 너희 부대 편지도 탔어. 이름 대 봐, 찾아 줄게.\n*카르덴 정찰병: 루크. 토머스 루크요. …있어요?' : u.id === 'grant' ? '그랜트: 춥습니다. 국이 있습니다. 비켜 주시면 한 그릇 드리겠습니다.\n*카르덴 정찰병: 뜨거운 거요?' : [`${u.name}: 편지 열차예요. 편지랑 다친 사람만 있어요.\n*카르덴 정찰병: 쏘라는 명령은 아직 없었다. …지나가.`, `${u.name}: 손 들었어요. 양쪽 다요.\n*카르덴 정찰병: 우리 어머니 편지도 거기 있나?`, `${u.name}: 밀고만 갈게요. 여기 안 멈춰요.\n*카르덴 정찰병: 빨리 가. 다른 쪽이 보기 전에.`][n % 3]; return [{ t: 'shift', id: g.id, from }, ...Kit.talk(T)]; }
          if (id === 'push') { let n = u.size === 'L' || u.id === 'grant' ? 2 : 1; const path = [{ x: t.x, y: t.y }], ev = []; while (n-- > 0 && !railAhead14(S, t.x + 1)) { const f = Core.at(S, t.x + 1, 5); if (f) { const from = { x: f.x, y: f.y }, c = Kit.free(S, f.x, f.y < 5 ? 3 : 6, 5); f.x = c.x; f.y = c.y; ev.push({ t: 'shift', id: f.id, from }); } t.x++; path.push({ x: t.x, y: t.y }); } if (t.x >= 23) S.flags.through = 1; return [...ev, { t: 'move', id: 'train', path }, ...(Kit.once(S, 'p1') ? Kit.talk('그랜트: 하나, 둘. 허리 말고 다리로 미십시오.') : [])]; } return null; },
        before: S => { const ev = [], t = Kit.get(S, 'train'); for (const g of S.look1) if (!g.calm && Core.alive(g) && S.turn >= g.late) { const x = Math.max(g.track, Math.min(22, t.x + 2)), c = Core.at(S, x, 5); if (g.y !== 5 && !c && !S.look1.some(o => o !== g && o.y === 5 && !o.calm)) { const p = Kit.walk(S, g, { x, y: 5 }, 9); ev.push(...p); if (p.length && Kit.once(S, 'gb' + g.id)) ev.push(...Kit.talk(['*카르덴 정찰병: 정지. 뭘 싣고 가는 거야.', '*카르덴 정찰병: 거기 서. 손 보여.', '*카르덴 정찰병: 이 길은 우리가 본다.'][S.look1.indexOf(g) % 3])); } } return ev; },
        enemy: (S, u) => [], // 저쪽도 쏘지 않는다. 보고만 있다
        fought: (S, res) => { if (!res.steps.some(s => Kit.get(S, s.a).side === 'p')) return []; S.flags.fired++; const c = []; const t = Kit.get(S, 'train'); const ev = [{ t: 'barrage', cells: [{ x: t.x, y: t.y }], hits: [], quick: 1 }]; const d = Math.round(t.mhp * 0.6); t.hp = Math.max(0, t.hp - d); ev.push({ t: 'pop', id: 'train', text: String(d), c: '#FF9C86' }, ...Kit.talk('*슬론: 저쪽이 먼저 쏘았습니다. 13시 09분 40초.\n그랜트: 쏘지 마십시오! 저쪽이 셉니다!')); return ev; },
        marks: S => { const t = Kit.get(S, 'train'), m = S.drift.filter(d => d.n > 0).map(d => ({ kind: 'spot', x: d.x, y: d.y, near: 1, n: `눈더미 ${d.n}` })); for (const g of S.look1) if (!g.calm && Core.alive(g) && g.y === 5) m.push({ kind: 'near', x: g.x, y: g.y }); m.push({ kind: 'near', x: t.x, y: t.y }, { kind: 'path', path: [[t.x, t.y], [23, 5]] }); return m; },
        hud: S => [{ k: '남은 길', v: 23 - Kit.get(S, 'train').x + '칸' }, { k: '사격 시한', v: `${Math.max(0, S.flags.cap - S.turn + 1)}턴` }],
        check: S => S.flags.through ? { win: 1 } : S.turn > S.flags.cap ? { lose: '사격 시한이 지났다' } : null },
    ],
    on: { 3: `*슬론: 13시 11분 20초. 표적이 움직입니다. 사람이 밀고 있습니다.\n*매그너스: 사람이 민다고 했소?`, 5: `조이: 농담 두 번째 거요. 편지가 왜 무겁게요?\n리드: …왜요?\n조이: 답장을 안 해서요. 자, 밀어요!`, 7: `*슬론: 13시 24분. 6분 남았습니다, 장군님.\n*매그너스: 알고 있소. 시계가 빠른 것 아니오.\n*슬론: 제 시계는 빠르지 않습니다.` },
    intro: `
그랜트: 총은 내려놓고 밉니다. 스물한 칸입니다.
에코: 위에서 보고 있어. 포가 여덟 문이야.
조이: 흔들면 안 돼요. 꿰맨 지 얼마 안 됐어요.
리드: 안전장치 다들 확인했지? …한 번 더. 확인.`,
    goal: ['열차를 오른쪽 끝까지 민다', '열차 옆에 붙어서 민다. 한 발이라도 쏘면 언덕 위의 포대가 쏜다'],
    result: S => ({ parts: S.flags.fired ? 0 : 5, flags: { fired: S.flags.fired ? 1 : 0 }, note: S.flags.fired ? '열차가 지나갔다' : '아무도 쏘지 않았다' }),
    outro: `조이: 굽은 길이에요! 언덕에서 안 보여요!\n에코: …안 쐈어. 저쪽이.\n리드: 왜?\n그랜트: 묻지 말고 미십시오. 국이 식습니다.`,
  },
});
function railAhead14(S, x) { const d = S.drift.find(d => d.x === x && d.n > 0), o = Core.at(S, x, 5); return x > 23 ? '끝이다' : d ? '눈더미가 막고 있다' : o && o.side === 'e' ? '정찰병이 막고 있다' : ''; }
