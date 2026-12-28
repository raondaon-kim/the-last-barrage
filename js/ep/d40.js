// 둑 40화 「전쟁이 끝난 줄 모르는 초소」: 아홉 사람이 저마다 다른 말을 믿는다. 근무 일지를 읽어 두면 답이 보인다
{
const MEN = [ // id, 이름, 자리, 맞는 말, 틀린 말 둘, 대답
  ['m1', '한네스', [3, 14], '교대하러 왔습니다.', ['항복하십시오.', '전쟁이 끝났습니다.'], '한네스: …교대요? 진짜로요? 예순하루를 섰어요!\n슬론: 예순하루 세 시간입니다. 수고했습니다.'],
  ['m2', '요른', [9, 13], '저녁은 감자입니다. 콩이 아닙니다.', ['총을 버리십시오.', '밥은 드셨습니까.'], '요른: 콩이 아니에요? 맹세해요?\n뉴트: 감자예요. 버터도 있어요.\n요른: 내려갈래요. 노래는 관둘게요.'],
  ['m3', '에리크', [6, 11], '우체국이 다시 문을 열었습니다.', ['고향에 가십시오.', '편지는 버리십시오.'], '에리크: 열네 통인데 우표가 없어요.\n에코: 내가 붙여 줄게. 다 줘.'],
  ['m4', '시그리드', [2, 9], '1월 암호는 "서리"입니다.', ['라디오에서 들으셨죠.', '저희를 믿으십시오.'], '시그리드: …맞아요. 우리 암호예요. 라디오 말고 사람이 말했어.\n슬론: 3월 암호는 없습니다. 만들 사람이 없습니다.'],
  ['m5', '그레타', [10, 9], '설거지는 저희가 하겠습니다.', ['요리를 그만두십시오.', '배가 고픕니다.'], '그레타: 냄비가 아홉 개예요. 눌어붙었어요. 진짜 할 거예요?\n리드: …네. 하겠습니다.'],
  ['m6', '토르벤', [5, 7], '속임수일지도 모릅니다. 내려와서 보십시오.', ['속임수가 아닙니다.', '거짓말한 적 없습니다.'], '토르벤: 거봐! 속임수라고 인정했어! …인정하는 속임수는 처음인데. 가서 봐야겠네.'],
  ['m7', '마티아스', [8, 5], '염소는 여동생이 보고 있습니다.', ['가족은 잘 있습니다.', '집을 새로 지어 드리겠습니다.'], '마티아스: 밀라가요? 밀라는 염소를 무서워하는데. …그럼 빨리 가야겠네.'],
  ['m8', '막내 유리', [4, 4], '생일 축하합니다. 늦었지만요.', ['너는 아직 어려.', '무섭지 않습니까.'], '유리: 어떻게 아셨어요? 3월 1일인데요. 콩에 초를 꽂았어요. 초도 콩 깡통으로 만들었어요.'],
  ['m9', '소대장 랄프', [6, 2], null, ['소위님, 전쟁이 끝났습니다.', '부하들은 다 내려갔습니다.', '명령입니다. 내려오십시오.'], ''],
];
Kit.add('d40', {
  title: '전쟁이 끝난 줄 모르는 초소', en: "The Post That Didn't Know", when: '조약 98년 3월', where: '설산 꼭대기의 카르덴 초소', thumb: 'snow_post',
  mood: { before: 'victory', after: 'title', prep: 'wind' },
  before: `
= 조약 98년 2월 17일 : 카르덴 항복. 전 전선 사격 중지. // 사실. 덧붙일 것 없음
~ victory 0 0 1.05 4 0 1.12
<<newspaper 조약 98년 2월 17일. 호외
**카르덴 항복**
열한 해 만에 | 전 전선 사격 중지
케인 로크 | 행방 모름
~ 오늘 하루 빵값을 받지 않습니다. 중앙로 빵집 일동
>>

광장에서 모두 울었다. 모르는 사람끼리 안았다. 모자를 던진 사람은 남의 모자를 쓰고 돌아갔다. 바질은 냄비를 두드렸고, 체이스는 하늘에 대고 물감 탄을 쏘았다. 노란 물감이 비처럼 내렸다.

[리드 l, 에코 r]
리드는 창가에 서 있었다. 광장으로 내려가지 않았다.

에코: 끝났어, 리드.
리드(down): 응. 다음은 국경 정리야.
---
~ snow_post 0 0 1.05 4 0 1.12
한 달 뒤에 설산에서 총소리가 났다. 꼭대기의 카르덴 초소가 우편배달부를 쏘았다. 맞히지는 않았다. 이튿날 배달부가 눈 속에서 주운 일지를 가져왔다. 누가 바람에 날린 것이었다.

<<notebook 제9초소 근무 일지
1월 3일 | 통신 끊김. 전쟁 계속됨
1월 9일 | 교대 안 옴. 한네스가 계속 서 있음
1월 20일 | 콩 마흔 깡통 남음. 요른이 콩 노래를 지음. 다들 싫어함
2월 2일 | 에리크 편지 열네 통째. 부칠 데 없음
2월 17일 | 라디오가 항복했다고 함. 시그리드 말로는 암호가 없으니 가짜
2월 20일 | 토르벤: "아니라고 할수록 속임수다"
2월 26일 | 마티아스가 또 염소 걱정. 그레타는 냄비가 눌었다고 화냄
**3월 1일** | 막내 유리 열여덟. 콩에 초를 꽂음
~ 소대장 랄프. 이상 없음
>>
---
[슬론 l, 뉴트 r]
슬론(down): 랄프 소위는 제 부하였습니다. 보고가 늘 늦었습니다. 예순하루 늦은 것은 처음입니다.
뉴트: 라디오를 크게 틀어 주면 안 돼요? 끝났다고요.
슬론: 틀었습니다. 열두 번. 라디오를 쏘았습니다.
리드: 총은 안 씁니다. 걸어 올라가서 말합니다.
뉴트: 뭐라고 말해요?
슬론: 아홉 명입니다. 말도 아홉 개가 있어야 합니다.`,
  after: `
~ snow_post 4 0 1.12 0 0 1.05
아홉 명이 내려왔다. 한 줄이었다. 총은 한군데에 모아 두고, 냄비 아홉 개를 들고 왔다. 그레타가 정말로 우리한테 주었다. 우리는 약속대로 닦았다. 두 개는 끝내 안 닦였다.
---
^ d40a wide 50 50 1.03
[뉴트 r]
막내 유리가 뉴트 옆에서 걸었다. 새 신발을 신고 있었다. 뉴트의 것이었다. 뉴트는 열여덟에 훈련소에서 나왔고, 여덟 가운데 혼자 남았고, 지금 상사였다.

목소리: 상사님. 그럼 우리가 이겼어요?

뉴트는 입을 열었다가 닫았다. 늘 하던 말이 있었다. 금방 끝난대요. 이제는 그 말도 쓸 데가 없었다. 끝난 뒤였다.

목소리: 네? 이겼어요?
뉴트(down): …감자 먹자. 식는다.
---
~ camp 0 0 1.05 4 0 1.12 night
[슬론 l, 에코 r]
슬론이 랄프의 일지에 마지막 줄을 적게 했다. 랄프는 연필을 오래 들고 있었다.

<<notebook 제9초소 근무 일지
3월 16일 | 전쟁 끝남. 교대자 없음
~ 소대장 랄프. 이상 없음
>>

슬론(down): 스물여덟 날 늦었습니다. …접수했습니다.
---
~ hut_storm 0 0 1.05 3 0 1.1 slow
[리드 l, 에코 r]
4월이 가까워지면 리드는 밤마다 마흔네 이름을 읽었다. 종이 없이 읽었다. 열한 해 동안 그랬다. 그날은 산장의 난로 앞이었다.

리드: 이선. 에번. 페이. 헤일리. 잭. 제이드. 카이. 레인.

에코의 손가락이 하나 접혔다.

리드: 리아. 리언. 리엄. 로건. 미아. 네이트. 오언. 피비.

두 개가 더 접혔다. 리드는 끝까지 읽고 찻잔을 들었다.

에코: 셋 빠졌어.
리드(down): 뭐가.
에코(down): 조나. 니나. 노아.

난로에서 장작이 무너졌다. 리드의 입이 한 번 열렸다가 닫혔다.

리드: 확인했다.
---
^ d40b wide 50 50 1.03
[에코 r]
에코는 리드의 얼굴을 보았다. 처음 만난 사람의 이름을 외울 때 하듯이, 오래 보았다.
---
[]
에코는 자기 전에 종이에 이름 셋을 적어 리드의 찻잔 밑에 끼워 두었다.

아침에 찻잔은 비어 있었다. 종이는 그 자리에 있었다. 접힌 데가 없었다.`,
  battle: {
    look: 'snow', ground: 'gd40', base: 's', music: 'snow', item: 'postlog',
    map: [
      'RRRRssssssRRR',
      'RRssss##ssssR',
      'RssssssssssSR',
      'sssSSsssssSSs',
      'ssssssssssssR',
      'RsssRssssssss',
      'ssSSssssSSsst',
      'ssssssssssRss',
      'tssssRssssssR',
      'sssssssSsssss',
      'RsSSssssssSss',
      'ssssssssRssst',
      'tsssRsssssSSs',
      'ssssssssssss,',
      'ssssSSssssRss',
      'tsssssssssst,',
      'ss1s1s1s1ssst',
      's1s1s1s1sssss'],
    marks: '1', start: '1',
    party: { must: ['reed', 'echo', 'newt'], pick: ['joy', 'basil', 'dash', 'colt', 'flint', 'ember', 'chase', 'paige', 'cash', 'kit'], n: 6 },
    foes: [],
    props: [{ img: 'hut', x: 6, y: 1, w: 2, h: 1 }, { img: 'mast', x: 9, y: 1, tall: 1 }, { img: 'snowbags', x: 5, y: 3 }, { img: 'firebarrel', x: 7, y: 2 }],
    preload: ['folk', 'sandbags', 'snowbags'],
    setup(S, k) {
      S.men = MEN.map(([id, name, [x, y]]) => { const u = k.spawn(S, id, 'none', 'depot', 'n', x, y, {}); u.name = name; u.prop = 'snowbags'; u.calm = 1; u.x = x; u.y = y; return u; });
      const s = k.spawn(S, 'sloane', 'sloane', 'ibex', 'p', 6, 15, {}); s.guest = 1; S.heard = 0; S.down = 0; S.opt = {};
    },
    rules: [
      Kit.R.limit(16, '눈보라가 와서 내려가야 했다', { k: '눈보라까지' }),
      { before: S => {
          const ev = [], P = Kit.ours(S), shot = {};
          for (const m of S.men) { if (m.gone) continue; const r = { story: 4, normal: 5, hard: 6 }[S.diff], T = P.filter(u => Core.dist(u, m) <= r && !(u.hands >= S.turn) && u.hp > 0 && (shot[u.id] || 0) < 2).sort((a, b) => Core.dist(a, m) - Core.dist(b, m)), t = T[0]; if (!t) continue; shot[t.id] = (shot[t.id] || 0) + 1; const d = Math.min(t.hp, Math.round(t.mhp * { story: 0.08, normal: 0.11, hard: 0.145 }[S.diff])); t.hp -= d; ev.push({ t: 'snipe', from: { x: m.x, y: m.y }, id: t.id, dmg: d }); if (Kit.once(S, 'sh')) ev.push(...Kit.talk(`*${m.name}(shout): 가까이 오지 마! 전쟁 중이야!\n뉴트(shout): 아니야! 끝났어!\n*${m.name}(shout): 다들 그렇게 말해!`)); if (t.hp <= 0) { t.gone = 1; S.down++; ev.push({ t: 'leave', id: t.id }, { t: 'note', text: `${t.name}, 산 밑으로 내려간다` }); if (t.id === 'reed') S.lost = '리드가 더 오르지 못했다'; if (t.id === 'sloane') S.lost = '슬론이 더 오르지 못했다. 소대장을 설득할 사람이 없다'; } }
          for (const u of P) if (u.hands >= S.turn) u.slow = Math.floor(u.mv / 2); else u.slow = 0; return ev; },
        turn: S => { for (const u of Kit.ours(S)) { const n = S.men.filter(m => !m.gone && Core.dist(m, u) <= 1); for (const m of n) S.opt[m.id] = null; } return []; },
        menu: (S, u) => {
          const out = [], m = S.men.find(m => !m.gone && Core.dist(m, u) <= 1); if (m) { const M = MEN.find(q => q[0] === m.id); if (m.id === 'm9' && u.id === 'sloane') out.push({ id: 'curse', label: '늦은 보고를 꾸짖는다', desc: '랄프 소위', ico: 'watch' }); else { const o = S.opt[m.id] = S.opt[m.id] || (M[3] ? [[M[3], 1], ...M[4].map(t => [t, 0])] : M[4].map(t => [t, 0])).map(q => [q, S.r()]).sort((a, b) => a[1] - b[1]).map(q => q[0]); o.forEach((q, i) => out.push({ id: 'w:' + m.id + ':' + i, label: `"${q[0]}"`, desc: m.name, ico: 'mic' })); } }
          if (!(u.hands >= S.turn)) out.push({ id: 'hands', label: '손을 들고 선다', desc: '쏘지 않는다. 다음 턴에 걸음이 절반이 된다', ico: 'whiteflag' }); return out; },
        act: (S, u, id) => {
          if (id === 'hands') { u.hands = S.turn; return [{ t: 'pop', id: u.id, text: '빈손', c: '#F6F0DE' }]; }
          const off = m => { m.gone = 1; S.heard++; return [{ t: 'done', x: m.x, y: m.y }, { t: 'leave', id: m.id }]; };
          if (id === 'curse') { const m = S.men[8]; return [...off(m), ...Kit.talk('슬론: 랄프 소위. 귀관의 보고는 예순하루하고 네 시간 십이 분 늦었습니다.\n*랄프: …목소리는 비슷한데.\n슬론: 이 굼벵이만도 못한 인간아! 시계는 폼으로 찼나! 거북이가 업고 와도 두 번은 왔겠다!\n*랄프: 부관님이다! 진짜 부관님이다! 전원, 총 내려!\n슬론: …실례했습니다. 11초였습니다.')]; }
          if (id.startsWith('w:')) { const [, mid, i] = id.split(':'), m = S.men.find(q => q.id === mid), q = S.opt[mid][+i], M = MEN.find(z => z[0] === mid); if (q[1]) return [...off(m), ...Kit.talk(M[5].replace(/^(한네스|요른|에리크|시그리드|그레타|토르벤|마티아스|유리):/gm, '*$1:'))]; const d = Math.min(u.hp - 1, Math.round(u.mhp * 0.18)); u.hp -= d; S.opt[mid] = null; S.wrong = (S.wrong || 0) + 1; return [{ t: 'snipe', from: { x: m.x, y: m.y }, id: u.id, dmg: d }, ...Kit.talk(mid === 'm9' ? (S.wrong % 2 ? '*랄프: 속임수다! 부관님을 데려와 보시지!' : '*랄프: 안 믿어!') : `*${m.name}: ${['라디오하고 똑같은 말이네!', '누가 그걸 믿어!', '그 말은 어제도 들었어!'][S.wrong % 3]}`), ...(S.wrong === 1 ? Kit.talk('에코: 일지에 있던 거. 이 사람이 뭘 기다렸는지.') : [])]; }
          return null; },
        marks: S => S.men.filter(m => !m.gone).map(m => ({ kind: 'spot', x: m.x, y: m.y, n: m.name, near: 1, soft: 1 })),
        hud: S => [{ k: '내려온 사람', v: `${S.heard}/9` }],
        check: S => S.lost ? { lose: S.lost } : S.heard >= 9 ? { win: 1 } : null },
    ],
    intro: `
슬론: 아홉 명입니다. 각자 다른 구덩이에 있습니다. 저쪽은 쏩니다. 우리는 안 쏩니다.
리드: 손을 들고 서면 쏘지 않을 겁니다. 천천히 가십시오.
뉴트: 제가 먼저 갈게요. 저는 맞을 때 소리를 잘 질러요.
에코: 일지, 다들 읽었지?`,
    goal: ['초소의 아홉 사람을 모두 데리고 내려온다', '쏘지 않는다. 구덩이 옆에 서서 세 마디 가운데 하나를 고른다. 무엇을 믿을지는 근무 일지에 있다. 손을 들고 선 사람은 쏘지 않지만 다음 턴에 걸음이 느리다. 소대장은 슬론의 말만 듣는다'],
    result: S => ({ parts: Math.max(0, 6 - (S.wrong || 0)), note: (S.wrong || 0) === 0 ? '한 번도 틀리지 않았다' : `틀린 말 ${S.wrong}번` }),
    outro: `*랄프: 제9초소, 하산합니다. 아홉 명. 이상 없음.\n슬론: 확인했습니다. …춥습니다. 뛰십시오.`,
  },
});
}
