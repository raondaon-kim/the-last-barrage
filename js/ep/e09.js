// 9화 「도적들의 학교」: 셋째 턴부터 목표가 바뀐다
Kit.add(9, {
  title: '도적들의 학교', en: "The Raiders' School", when: '조약 88년 6월', where: '올드라이트 창고', thumb: 'school_barn',
  mood: { before: 'field', after: 'field', prep: 'field' },
  before: `
= 조약 88년 6월 11일 : 동부 지역, 도적 없음. 신고 전화 폐지.
~ school_barn 0 0 1.05 4 0 1.14
<<notebook 글짓기 숙제. 제목: 우리 대장
우리 대장은 글씨를 틀리면 밥을 안 준다. 대장도 안 먹는다.
그래서 우리는 글씨를 잘 쓴다.
대장은 셈도 가르친다. 보리 한 가마를 스물한 명이 먹으면 나흘.
모자라면 가지러 간다. 대장은 그걸 출장이라고 한다.
~~훔친다~~ 빌린다.
! 맞춤법 하나 틀림. "출장"은 맞음. 다음 줄 맞춰 쓰기.
>>

글짓기는 길에서 주웠다. 콜트가 주워서 소리 내어 읽었다. 틀린 글자가 없었다.

[콜트 l, 리드 r]
콜트: 저보다 잘 쓰는데요.
리드: 몇 살이 쓴 걸까?
콜트: 종이 밑에 있어요. 로완, 아홉 살.

에코는 숙제를 접어서 공책 사이에 끼웠다. 숙제는 돌려줘야 한다고 했다.
---
[거스 l, 탤리 r]
그 주에 이웃 마을 세 군데가 털렸다. 없어진 것은 보리, 분필, 그리고 짝이 맞는 양말이었다.

탤리: 창고에 서른 가마 있어요. 열흘 안에 우리 차례예요.
거스: …대장이라는 놈 생김새는 들었고?
탤리: 덩치가 크대요. 귀 한쪽이 찢어졌고요. 왜요?
거스(down): 그냥. 날이 덥네.

그날 거스는 망치를 두 번 잃어버렸다. 두 번 다 손에 들고 있었다.
---
[그랜트 l, 리드 r]
그랜트: 창고를 비우고 기다립니까, 두고 기다립니까.
리드: 두고요. 비우면 헛걸음하잖아요.
그랜트: 도둑이 헛걸음하는 게 싫으십니까.
리드(down): …제가 방금 이상한 말 했죠.
그랜트: 아닙니다. 저녁을 넉넉히 하겠습니다.`,
  after: `
~ school_barn 4 0 1.2 0 0 1.08
싸움은 이상하게 끝났다. 아무도 이기지 않았고, 고물 기체들은 제 발로 돌아갔다. 뒤처진 하나를 플로버가 밀어 주었다.

#if hurt>0
다친 아이가 {hurt:han} 명 있었다. 무릎과 이마였다. 그랜트가 약을 바르고 사탕을 물렸다. 아이는 사탕 값을 물었다.
#else
다친 아이는 없었다. 그랜트가 두 번 확인했다. 한 번은 이마를, 한 번은 도시락을 보았다.
#end

[플린트 l, 거스 r]
도적 대장은 맨 뒤에 남아 있었다. 기체에서 내리지 않았다. 거스도 내리지 않았다. 둘 사이에 보리밭이 여섯 칸 있었다.

플린트: 애들 앞이라 욕은 안 하겠소.
거스(down): …밥은 먹고 다니냐.
플린트: 그쪽이 알 일이 아니오.
---
[콜트 l, 거스 r]
콜트: 아는 사람이에요?
거스(down): 아니.
콜트: 할아버지 귀 만지셨어요. 거짓말할 때 만지시잖아요.
거스: 모기 물렸다.
---
[]
밤에 거스는 수레를 끌고 나갔다. 바퀴가 덜컹거려서 보리를 옮긴다고 했다. 창고에서 창고로 가는 길인데 강을 건넜다.

^ k09a wide 50 55 1.05
돌아왔을 때 수레는 비어 있었다. 길이 나빠서 스무 가마가 떨어졌다고 했다. 떨어진 자리마다 가마니가 똑바로 서 있었다는 말을 콜트가 나중에 했다.

[리비 l, 거스 r]
리비: 스무 가마면 우리 두 달이우.
거스: 내 몫에서 빼.
리비: 자네 몫은 두 가마야.
거스(down): …그럼 열 해 빼.
---
[]
거스는 일할 때 노래를 부른다. 4절까지 있는 노래인데 언제나 3절에서 멈춘다. 4절은 잊었다고 했다. 그날은 1절도 부르지 않았다.

리비가 장부를 폈다. "거스 브릭스, 보리 스무 가마." 적다가 손을 멈추었다. 도적 대장의 이름도 브릭스라고, 이웃 마을 수배 종이에 적혀 있었다.

수배를 처음 신고한 사람의 이름도 있었다. 다섯 해 전의 것이었다. 탈영병 신고. 신고인, 거스 브릭스. 리비는 수배 종이로 아궁이에 불을 붙였다.`,
  battle: {
    look: 'barley', ground: 'g09', base: ',', music: 'fight', item: 'essay',
    map: [
      'tttbbbbbg,,,,,bbtt',
      'ttbbbbbbg,bb,,,bbt',
      'tbbbb,,,g,bb,,,,,3',
      'bbb,,,,,g,bb,,,,,,',
      'bbb,##,,g,,,,,,3,,',
      'b,,,##1,gggggggggg',
      'b,,,,11,g,,,,,,,3,',
      'bb,,,1,,g,,bbb,,,,',
      'bbb,,,,,g,,bbbb,,,',
      'tbbb,##,g,,bbbbb,,',
      'ttbb,##,g,,,bbbbbt',
      'tttbb,,,g,,,,bbbtt'],
    party: { must: ['reed', 'echo', 'gus'], pick: ['grant', 'tally', 'iris', 'cash'], n: 5 },
    foes: [['jackal', 'raider', [15, 4], { id: 'k0', name: '고물 기체' }], ['jackal', 'raider', [16, 6], { id: 'k1', name: '고물 기체' }], ['jackal', 'raider', [17, 2], { id: 'k2', name: '고물 기체' }], ['stray', 'flint', [16, 5], { id: 'flint', boss: 1, ai: 'hold', name: '도적 대장' }]],
    hard: [['jackal', 'raider', [15, 8], { id: 'k5', name: '고물 기체' }]],
    props: [{ img: 'granary', x: 4, y: 4, w: 2, h: 2 }, { img: 'house_grey', x: 5, y: 9, w: 2, h: 2 }],
    rules: [
      Kit.R.keep('gus', '거스가 쓰러졌다'),
      { // 셋째 턴부터: 쓰러뜨리지 않고 돌려보낸다. 옆에 가서 말을 걸면 돌아간다
        turn: S => { if (S.turn !== 3) return []; S.flags.soft = 1; S.flags.kids = 1; S.flags.hurt = 0; for (const u of S.units) if (u.pilot === 'raider') u.gentle = 1; return [...Kit.talk(`*고물 기체(shout): 대장, 저 발 끼었어요! 안 빠져요!\n리드: …방금 목소리.\n*에코(down): 열 살도 안 됐어.\n리드(shout): 다들 멈춰요! 쏘지 마세요! 조종석에 애들이 있어요!\n거스: …그놈이 애들을 태우고 다녀.`), { t: 'banner', text: '쓰러뜨리지 않는다', sub: '곁에 가서 돌려보낸다' }]; },
        menu: (S, u) => S.flags.kids && S.units.some(v => v.gentle && Core.alive(v) && Core.dist(u, v) === 1) ? [{ id: 'home', label: '집에 가라고 한다', desc: '고물 기체가 돌아간다', ico: 'candle' }] : [],
        act: (S, u, id) => { if (id !== 'home') return null; const v = S.units.find(v => v.gentle && Core.alive(v) && Core.dist(u, v) === 1); v.gone = 1; S.flags.sent = (S.flags.sent || 0) + 1; const T = u.id === 'grant' ? ['그랜트: 저녁 먹고 가십시오. 도시락으로 싸 드리겠습니다.', '아이 도적: 도시락에 뭐 들었는데요?'] : u.id === 'echo' ? ['에코: 이름이 뭐야. 불리는 이름.', '아이 도적: 로완이요. 아홉 살이요. …이거 말하면 안 되는데.'] : u.id === 'gus' ? ['거스: 발은 뒤로 빼고, 엉덩이부터 나와. 그렇지.', '아이 도적: 우리 대장이랑 똑같이 말해요.'] : [`${u.name}: 집에 가. 데려다줄까?`, ['아이 도적: 집이 학교예요.', '아이 도적: 숙제가 아직 남았는데요.', '아이 도적: 양말은 돌려줄게요. 한 짝은 신었어요.'][S.flags.sent % 3]]; return [...Kit.talk(T.join('\n')), { t: 'leave', id: v.id }]; },
        fought: (S, res) => { const ev = []; if (!S.flags.kids) return ev; for (const s of res.steps) { const d = Kit.get(S, s.d); if (d.gentle && s.hit) { S.flags.hurt++; ev.push(...Kit.talk(['아이 도적: 아야! 무릎!', '*플린트: 애를 쐈어? 애를?', '아이 도적: 대장, 저 피 나요. 조금요.'][(S.flags.hurt - 1) % 3])); const f = Kit.get(S, 'flint'); if (f) { f.ai = 'seek'; f.angry = 1; Core.addWill(f, 15); } } } return ev; },
        hud: S => S.flags.kids ? [{ k: '남은 아이', v: S.units.filter(u => u.gentle && Core.alive(u)).length }, { k: '다친 아이', v: `${S.flags.hurt}/3` }] : [{ k: '남은 적', v: Kit.foes(S).length }],
        marks: S => S.flags.kids ? S.units.filter(u => u.gentle && Core.alive(u)).map(u => ({ kind: 'near', x: u.x, y: u.y })) : [],
        check: S => S.flags.kids ? S.flags.hurt >= 3 ? { lose: '아이들이 너무 많이 다쳤다' } : !S.units.some(u => u.gentle && Core.alive(u)) && S.turn >= 4 ? { win: 1 } : null : null },
      Kit.R.waves({ 2: { foes: [['jackal', 'raider', [13, 0], { id: 'k3', name: '고물 기체' }], ['jackal', 'raider', [12, 11], { id: 'k4', name: '고물 기체' }]], say: `*플린트: 곡식만 챙겨. 사람은 건드리지 마. 줄 맞춰서 가.\n그랜트: 도적이 줄을 맞춥니다.` }, 4: { foes: [['jackal', 'raider', [17, 9], { id: 'k6', name: '고물 기체', gentle: 1 }]], say: `*아이 도적: 대장! 저도 왔어요! 숙제 다 했어요!\n*플린트(shout): 오지 말랬잖아!` } }),
    ],
    fought(S, res) { const f = Kit.get(S, 'flint'); if (f && f.hp <= f.mhp * 0.5 && !f.gone && Kit.once(S, 'fl')) { f.gone = 1; return [...Kit.talk('*플린트: 됐다. 나는 물러난다. 애들부터 보내.\n거스: 플린… 어이. 발밑 조심해.'), { t: 'leave', id: 'flint' }]; } return []; },
    intro: `
탤리: 서른 가마예요. 한 가마도 그냥은 안 돼요.
리드: 도적이라니까 이번엔 쏴도 되는 거겠죠? …되는 거죠?
에코: 모르면 발부터 쏴.
거스: 저 대장 기체는 내가 맡을게. 자네들은 가지 마.`,
    goal: S => S.flags.kids ? ['아이들을 모두 돌려보낸다', '옆에 가서 말을 걸면 돌아간다. 세 번 다치게 하면 진다'] : ['창고를 지킨다', '도적의 고물 기체를 물리친다'],
    result: S => ({ parts: S.flags.hurt ? 0 : 4, flags: { hurt: S.flags.hurt || 0 }, note: S.flags.hurt ? '아이들이 돌아갔다' : '아무도 다치지 않고 돌아갔다' }),
  },
});
