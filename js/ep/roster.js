// 사람과 기체의 명부: 화의 순서, 누가 언제 함께하는지, 무엇을 타는지, 나이에 따른 얼굴, 버릇, 물건, 갈래 개조, 합동 기술
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', D = node ? require('./data.js') : root.Data, T = node ? require('./script.js') : root.Script;
  const { PILOTS, MECHS } = D;

  /* ───────── 화의 순서 ───────── */
  const order = k => (typeof k === 'number' ? k : +String(k).replace(/\D/g, '')), route = k => (typeof k === 'string' && /^[wd]/.test(k) ? k[0] : '');
  const label = k => order(k) + '화', key = (n, r) => (n <= 30 ? n : (r || 'w') + n);
  const next = (k, r) => { const n = order(k) + 1; return n > 50 ? null : key(n, r); };
  const list = r => { const l = []; for (let i = 1; i <= 50; i++) if (i <= 30 || r) l.push(key(i, r)); return l; };
  const expect = k => 1 + Math.floor((order(k) - 1) * 0.6);
  const grow = k => 1 + 0.012 * (order(k) - 1), era = k => grow(k) * (1 + 0.004 * Math.max(0, order(k) - 3));
  // 화가 범위 안에 있나. '3-10', 'w31-w47', '20-' 처럼 적는다
  const at = (k, spec) => spec.split(',').some(s => { const [a, b] = s.trim().split('-'), ra = a && /^[wd]/.test(a) ? a[0] : '', rk = route(k), n = order(k); if (ra && ra !== rk) return false; return n >= order(a) && (b === undefined ? n === order(a) : b === '' ? true : n <= order(b)) && !(ra === '' && b && !/^[wd]/.test(b) && rk && order(b) > 30 && false); });

  /* ───────── 조종사 ───────── */
  const P = (id, name, s, spirits, q, sp) => { PILOTS[id] = { id, name, melee: s[0], shoot: s[1], def: s[2], hit: s[3], eva: s[4], skill: s[5], sp: sp || 45, spirits, quotes: q }; };
  PILOTS.reed.spirits = ['calm', 'aim', 'might', 'vow', 'again']; PILOTS.echo.spirits = ['wit', 'aim', 'vow', 'cheer', 'might']; PILOTS.grant.spirits = ['aim', 'guard', 'might', 'mend']; PILOTS.tally.spirits = ['guard', 'might', 'grit', 'cheer']; PILOTS.gus.spirits = ['guard', 'grit', 'might', 'vow']; PILOTS.chase.spirits = ['wit', 'dash', 'might', 'aim'];
  Object.assign(PILOTS.chase, { melee: 118, shoot: 116, def: 102, hit: 118, eva: 118, skill: 116, sp: 45 });
  Object.assign(PILOTS.echo.quotes, { fin: ['전원, 응답하라.', '들린다. 심장 소리까지.'] }); Object.assign(PILOTS.grant.quotes, { fin: ['식기 전에 끝냅니다. 세 발입니다.'] }); Object.assign(PILOTS.chase.quotes, { fin: ['내가 먼저 간다. 안 그래?'], low: ['안 뛰어. 안 뛴다고!'], sup: ['빚 하나야, 위트록.'], hit: ['야, 어제 칠했어!'], kill: ['봤지?'] });
  P('iris', '아이리스', [100, 122, 98, 128, 108, 124], ['aim', 'calm', 'wit', 'might'], { atk: ['보인다.', '왼쪽으로 두 뼘.', '다리만.'], fin: ['보이는 것만.'], hit: ['맞았다. 사실이다.'], miss: ['빗나갔다. 왼쪽으로 두 뼘.'], kill: ['사람은 없음. 다행이다.'], low: ['마흔넷에 하나를 더하지 마.'], sup: ['네 앞은 내가 본다.'] });
  P('cash', '캐시', [104, 112, 98, 112, 116, 114], ['luck', 'dash', 'wit', 'mend'], { atk: ['이건 파는 거 아니야. 그냥 줄게.', '탄값은 달아 둔다.', '바람 좋다. 간다!'], fin: ['외상값 받으러 왔어!'], hit: ['돛 하나에 얼마인 줄 알아?'], miss: ['흥정이 안 맞네.'], kill: ['정산 끝.'], low: ['이자까지 받고 죽을 거야.'], sup: ['이번 건 외상이야.'] });
  P('paige', '페이지', [116, 108, 118, 106, 80, 110], ['guard', 'grit', 'mend', 'might'], { atk: ['통행을 제한합니다. 12쪽입니다.', '규정에 따라, 비키십시오.'], fin: ['수문, 닫습니다.'], hit: ['파손 부위를 기록합니다.'], miss: ['측정 오차입니다.'], kill: ['철거를 마쳤습니다.'], low: ['설계 하중은… 아직 남았습니다.'], sup: ['그쪽은 제 구간입니다.'] });
  P('willow', '윌로우', [106, 116, 112, 110, 82, 118], ['mend', 'guard', 'cheer', 'vow'], { atk: ['물이 가요. 조심해요.', '오래 삼킨 물이에요.'], fin: ['바다가 있던 자리예요. 비켜요.'], hit: ['이 나이엔 다 아파요.'], miss: ['물은 돌아가면 돼요.'], kill: ['미안해요. 말라 있어요, 잠깐만.'], low: ['아직 하나 더 돌려줘야 해요.'], sup: ['앞에 물 뿌려 줄게요.'] });
  P('flint', '플린트', [120, 108, 104, 110, 108, 112], ['might', 'dash', 'grit', 'vow'], { atk: ['비켜. 애들 저녁 시간이야.', '맞춤법보다 이게 쉬워.'], fin: ['마침표다!'], hit: ['고철이라고 안 아픈 줄 알아?'], miss: ['오답.'], kill: ['다음 문제.'], low: ['애들이 밥 안 먹고 기다려.'], sup: ['혼자 풀지 마. 같이 풀어.'] });
  P('ember', '엠버', [108, 112, 108, 112, 98, 108], ['guard', 'aim', 'mend', 'might'], { atk: ['가만있어. 금방 꿰매.', '그렇지. 팔 들고.'], fin: ['마지막 단추까지 채워.'], hit: ['아이고. 괜찮아, 괜찮아.'], miss: ['실이 헛나갔네.'], kill: ['미안하다. 집에 엄마 있지?'], low: ['바늘은 부러져도 실은 남아.'], sup: ['옷깃 여며. 내가 볼게.'] });
  P('dash', '대시', [116, 106, 98, 112, 124, 112], ['dash', 'wit', 'calm', 'might'], { atk: ['저는 원래 배가 아픕니다만.', '빨리 끝내고 눕겠습니다.'], fin: ['핑계 없습니다. 갑니다!'], hit: ['보세요, 이래서 안 나온다고 했잖습니까.'], miss: ['발이 먼저 피했습니다.'], kill: ['이건 보고서에 제 이름으로 쓰시죠.'], low: ['아주 뒤에서 응원하고 싶어졌습니다.'], sup: ['지나가던 길입니다. 정말로요.'] });
  P('joy', '조이', [100, 104, 106, 106, 100, 106], ['mend', 'cheer', 'guard', 'wit'], { atk: ['따끔해요!', '아픈 농담 하나 갈게요.'], fin: ['입 벌리세요. 아니, 제가 벌릴게요!'], hit: ['의사도 아파요!'], miss: ['주사는 원래 도망가면 더 아파요.'], kill: ['푹 쉬세요. 진짜로요.'], low: ['…농담 떨어졌어요.'], sup: ['처방 나갑니다!'] });
  P('basil', '바질', [114, 106, 116, 104, 84, 104], ['mend', 'guard', 'cheer', 'grit'], { atk: ['국자가 이만하면 무기지.', '뜨거워. 비켜.'], fin: ['국물도 없다!'], hit: ['솥은 찌그러져도 밥은 돼.'], miss: ['간이 안 맞았네.'], kill: ['배부르지? 그럼 가.'], low: ['다 먹고 나서 욕해. 아직 안 끝났어.'], sup: ['한 그릇 더 간다.'] });
  P('newt', '뉴트', [106, 110, 104, 110, 104, 106], ['vow', 'aim', 'guard', 'might'], { atk: ['금방 끝난대요!', '갑니다, 갑니다!'], hit: ['이거 금방 안 끝나는데요?'], miss: ['와, 살았다! 봤어요?'], kill: ['끝났… 아, 아직이네.'], low: ['저 말이 많아지는 거 보이죠? 무서운 거예요.'], sup: ['저 여기 있어요! 아직 있어요!'], fin: ['끝낼게요. 이번엔 제가요.'] });
  P('lexi', '렉시', [116, 108, 116, 108, 80, 106], ['grit', 'guard', 'vow', 'might'], { atk: ['정면을 보시면, 부딪칩니다!', '손잡이를 꼭 잡아 주십시오!'], fin: ['쇄빙 시연입니다. 뒤로 물러나 주십시오!'], hit: ['지금 흔들림은 정상입니다! 아마도!'], miss: ['왼쪽으로 지나가셨습니다!'], kill: ['관람을 마칩니다.'], low: ['비상구는… 비상구는 제가 막고 있습니다!'], sup: ['안내해 드리겠습니다!'] });
  P('lefty', '레프티', [120, 112, 118, 106, 78, 116], ['might', 'grit', 'mend', 'guard'], { atk: ['쇳물은 급한 놈한테 튀어.', '그놈 참 잘 빠졌네. 이리 와.'], fin: ['녹여서 다시 붓는다!'], hit: ['이 손은 원래 없어.'], miss: ['식었네.'], kill: ['고철이 됐어. 쓸 데가 있을 거야.'], low: ['불이 꺼지면 내가 땔감이야.'], sup: ['그놈 잡아 둬. 내가 두드릴게.'] });
  P('sunny', '서니', [112, 120, 104, 114, 96, 104], ['might', 'aim', 'calm', 'grit'], { atk: ['발사할게요. 농담이에요. 아니에요.', '시험 번호 삼백사십.'], fin: ['최대 출력이에요. 귀 막아요!'], hit: ['측정값 나왔어요. 아파요.'], miss: ['오차 범위예요.'], kill: ['끝나면 뭐 하지?'], low: ['고장 나면 저 집에 가도 돼요?'], sup: ['같이 쏘면 덜 무서워요.'] });
  P('kit', '키트', [102, 122, 98, 126, 116, 120], ['aim', 'calm', 'wit', 'dash'], { atk: ['누나보다 빨라.', '보여. 다 보여.'], fin: ['이건 안 빗나가!'], hit: ['안 아파!'], miss: ['느려.'], kill: ['하나.'], low: ['…누나한테 말하지 마세요.'], sup: ['가만있어. 내가 쏴.'] });
  P('colt', '콜트', [122, 110, 114, 110, 88, 108], ['guard', 'might', 'grit', 'vow'], { atk: ['다들 준비된 거 맞죠?', '박습니다!'], fin: ['천 번째, 그다음 거!'], hit: ['할아버지는 더한 것도 맞았어!'], miss: ['허리 폈다!'], kill: ['집에 가세요. 진짜로요.'], low: ['말뚝은 안 뽑혀. 안 뽑힌다고!'], sup: ['대장, 옆에 저요!'] });
  P('skye', '스카이', [104, 114, 108, 112, 88, 116], ['mend', 'aim', 'cheer', 'wit'], { atk: ['수압 85퍼센트. 갑니다.', '물길 열어요!'], fin: ['거꾸로 돌리면, 이렇게 돼요!'], hit: ['예상보다 아파요.'], miss: ['가설 틀림. 다시.'], kill: ['멈췄어요. 고칠 수 있어요.'], low: ['할머니라면 어떻게 했을까.'], sup: ['계산 끝났어요. 같이 가요!'] });
  P('sloane', '슬론', [116, 112, 108, 120, 110, 122], ['aim', 'guard', 'wit', 'might'], { atk: ['06시 04분. 시작합니다.', '3초 드리겠습니다.'], fin: ['정각입니다.'], hit: ['피격 시각을 적겠습니다.'], miss: ['1초 늦으셨습니다.'], kill: ['종료 시각, 기록했습니다.'], low: ['아직 퇴근 시각이 아닙니다.'], sup: ['예정대로 지원합니다.'] });
  P('magnus', '매그너스', [126, 114, 122, 116, 92, 126], ['might', 'grit', 'guard', 'cheer'], { atk: ['물러서시오. 두 번 말하지 않겠소.', '젊은이들이 왜 이리 급하오.'], fin: ['산이 가오. 비키시오.'], hit: ['이 정도로 산이 무너지겠소.'], miss: ['성급하군.'], kill: ['연기 때문에 안 보였다고 하겠소.'], low: ['늙은 곰도 문 앞에서는 안 비키오.'], sup: ['등은 내가 맡겠소.'] });
  P('thorne', '쏜', [122, 118, 112, 118, 100, 118], ['might', 'aim', 'guard', 'grit'], { atk: ['명령은 간단합니다. 쓰러지십시오.', '결론부터 하겠습니다.'], fin: ['이유는 셋입니다. 받으십시오.'], hit: ['예상 손실입니다.'], miss: ['의미 없는 저항입니다.'], kill: ['처리했습니다.'], low: ['제가… 틀렸습니까?'], sup: ['명령 없이 돕습니다. 처음입니다.'] });
  P('quill', '퀼', [110, 114, 104, 118, 116, 118], ['aim', 'wit', 'calm', 'guard'], { atk: ['기록하겠습니다.', '기록상으로는, 명중입니다.'], hit: ['이 부분은 빼겠습니다.'], miss: ['사실과 다릅니다.'], kill: ['한 줄 줄었습니다.'], low: ['제 이름은 적지 마십시오.'], sup: ['입회하겠습니다.'], fin: ['삭제합니다.'] });
  P('hunter', '헌터', [108, 110, 104, 110, 100, 104], ['aim', 'guard', 'vow'], { atk: ['이번엔 듣고 쏩니다.', '갑니다.'], hit: ['괜찮습니다.'], miss: ['…다행이다.'], kill: ['끝났습니다.'], low: ['먼저 쏘는 건 안 합니다.'], sup: ['돕겠습니다.'] });
  // 맞은편
  P('cain', '케인', [126, 118, 116, 120, 112, 128], [], { atk: ['똑같이 하세.', '네 우물은 아직 젖어 있잖나.'], fin: ['우리가 마른 만큼.'], hit: ['견딜 만하네. 목마른 것보다는.'], miss: ['늦었네. 우리도 늦었지.'], kill: ['미안하네. 똑같이 됐어.'] });
  P('vet', '카르덴 고참병', [110, 110, 108, 114, 104, 110], [], { atk: ['천천히 해. 도망 못 가.', '왼쪽부터.'], hit: ['이 정도는 비 맞는 거지.'], miss: ['다 보인다.'], kill: ['한 줄 더.'] });
  P('ranger', '카르덴 저격병', [96, 116, 98, 122, 106, 114], [], { atk: ['숨 멈춰.', '바람 왼쪽 두 칸.'], hit: ['들켰다. 옮긴다.'], miss: ['못 봤지?'], kill: ['명중.'] });
  P('nighter', '카르덴 야간병', [116, 112, 108, 116, 114, 114], [], { atk: ['불 꺼.', '소리 내지 마.'], hit: ['눈부셔.'], miss: ['어둠은 우리 편이야.'], kill: ['조용해졌다.'] });
  P('commander', '카르덴 지휘관', [118, 114, 114, 116, 104, 118], [], { atk: ['대형 유지. 밀어붙여.', '우리 애들 물 마실 시간까지 끝낸다.'], hit: ['지휘소, 이상 없다.'], miss: ['흔들리지 마!'], kill: ['다음 줄로.'] });
  P('auto', '스캐어크로', [106, 112, 106, 118, 96, 104], [], { atk: ['(표적 확인)', '(발사)'], hit: ['(손상)'], miss: ['(재조준)'], kill: ['(다음 표적)'] });
  P('watch', '센트리', [108, 118, 114, 120, 80, 110], [], { atk: ['(판단까지 40초)', '(판단 완료)'], hit: ['(손상. 계속 판단 중)'], miss: ['(재조준)'], kill: ['(위협 제거)'] });
  P('haven', '헤이븐 병사', [108, 110, 106, 112, 104, 108], [], { atk: ['명령이야. 미안해.', '멈춰! 쏜다!'], hit: ['아군이 아군을 쏘네.'], miss: ['피했다. 휴.'], kill: ['…끝났습니다.'] });
  P('guardman', '헤이븐 헌병', [114, 114, 110, 114, 106, 112], [], { atk: ['체포합니다.', '저항하면 쏩니다.'], hit: ['공무 집행 중입니다!'], miss: ['도망치지 마십시오!'], kill: ['확보했습니다.'] });
  P('stern', '강경파 장교', [118, 118, 112, 118, 108, 116], [], { atk: ['배신자에게 경고는 없다.', '둑은 우리 것이다.'], hit: ['겨우 그건가.'], miss: ['도망이 빠르군.'], kill: ['본보기다.'] });
  P('raider', '도적', [106, 104, 100, 104, 104, 102], [], { atk: ['곡식만 두고 가!', '다 큰 어른이 쩨쩨하게!'], hit: ['아야! 아, 아니야!'], miss: ['못 맞히지롱!'], kill: ['어… 괜찮아요?'] });
  P('elder', '피난민', [100, 100, 104, 100, 90, 100], [], { atk: ['비켜요! 물만 가져가요!'], hit: ['아이가 타고 있어요!'], miss: ['오지 마요!'], kill: ['…미안해요.'] });
  P('robot', '콜로서스', [118, 112, 118, 108, 80, 106], [], { atk: ['(오래된 쇠가 운다)'], hit: ['(물이 새어 나온다)'], miss: ['(헛디딘다)'], kill: ['(고개를 든다)'] });

  /* ───────── 기체 ───────── */
  const W = (id, name, type, pow, min, max, o) => ({ id, name, type, pow, min, max, ...o });
  const M = (id, name, s, img, weapons, o) => { MECHS[id] = { id, name, hp: s[0], arm: s[1], mob: s[2], en: s[3], mv: s[4], size: s[5] || 'M', img, weapons, ...o }; };
  const fin = (name, type, pow, min, max, id, fx, o) => W('fin', name, type, pow, min, max, { acc: 15, will: 110, en: 35, fin: id, fx, ...o });
  M('egret', '이그렛', [4600, 1020, 24, 110, 6], 'egret', [W('spear', '부리 창', 'melee', 2500, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '연발총', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('aimed', '조준 사격', 'shoot', 3000, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' }), fin('노란 선', 'melee', 4600, 1, 2, 'fin_egret', 'show')]);
  M('egret_plough', '이그렛 (쟁기)', [4900, 1100, 18, 110, 5], 'egret', [W('plough', '쟁기 밀기', 'melee', 2700, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '참새 쫓는 총', 'shoot', 2100, 1, 4, { acc: 8, ammo: 12, fx: 'gun' }), W('aimed', '돌 고르기', 'shoot', 2800, 2, 5, { ammo: 5, heavy: 1, fx: 'log' }), fin('노란 선', 'melee', 4600, 1, 2, 'fin_egret', 'show')]);
  M('egret2', '그레이트 이그렛', [5000, 1080, 26, 120, 6], 'egret2', [W('spear', '긴 부리 창', 'melee', 2700, 1, 2, { acc: 12, fx: 'hit' }), W('gun', '연발총', 'shoot', 2300, 1, 5, { acc: 8, ammo: 16, fx: 'gun' }), W('aimed', '귀 세워 쏘기', 'shoot', 3200, 2, 7, { acc: 12, ammo: 5, heavy: 1, fx: 'cannon' }), fin('노란 선', 'melee', 4900, 1, 3, 'fin_egret', 'show')]);
  M('blackheron', '블랙헤론', [5600, 1180, 18, 130, 5], 'blackheron', [W('ribs', '우산살 찌르기', 'melee', 2800, 1, 2, { acc: 12, fx: 'hit' }), W('volley', '그늘 사격', 'shoot', 2500, 1, 5, { acc: 10, ammo: 14, fx: 'gun' }), W('cannon', '사령포', 'shoot', 3300, 3, 7, { acc: 8, ammo: 6, heavy: 1, fx: 'cannon' }), fin('전 부대, 따라와', 'shoot', 5200, 1, 5, 'fin_black', 'show')]);
  M('plover_last', '노란 플로버', [4700, 1050, 28, 110, 6], 'plover_reed', [W('kick', '정강이 차기', 'melee', 2600, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '훈련용 기관총', 'shoot', 2300, 1, 5, { acc: 8, ammo: 16, fx: 'gun' }), W('aimed', '조준 사격', 'shoot', 3100, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' }), W('fin', '노란 선', 'melee', 5000, 1, 3, { acc: 20, will: 105, en: 30, fin: 'fin_plover', fx: 'line' })]);
  M('heron_echo', '헤론', [4400, 1020, 18, 120, 5], 'heron', [W('beak', '부리 찍기', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('short', '짧은 장전', 'shoot', 2300, 2, 5, { acc: 10, ammo: 10, fx: 'cannon' }), W('rifle', '소리 재서 쏘기', 'shoot', 3200, 3, 8, { acc: 20, ammo: 8, heavy: 1, fx: 'cannon' }), fin('전원 응답', 'shoot', 4900, 2, 8, 'fin_heron', 'show')]);
  MECHS.heron.weapons.push(fin('식기 전에', 'shoot', 4700, 2, 7, 'fin_grant', 'show'));
  M('cormorant', '코모런트', [4500, 1000, 24, 110, 6], 'cormorant', [W('hook', '갈고리 부리', 'melee', 2700, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '연발총', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('dive', '잠수 사격', 'shoot', 2900, 2, 5, { ammo: 5, fx: 'gun' }), fin('먼저 간다', 'melee', 4700, 1, 2, 'fin_cormo', 'show')]);
  M('frigate', '프리깃', [4400, 960, 32, 120, 7], 'frigate', [W('wing', '날개 베기', 'melee', 2800, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '바람 사격', 'shoot', 2300, 1, 5, { acc: 10, ammo: 14, fx: 'gun' }), W('lance', '활강 포', 'shoot', 3000, 2, 6, { ammo: 6, fx: 'cannon' }), fin('먼저 간다', 'melee', 4900, 1, 3, 'fin_frigate', 'show')]);
  M('lynx', '링스', [3900, 940, 22, 100, 5], 'lynx', [W('claw', '앞발 치기', 'melee', 2100, 1, 1, { acc: 10, fx: 'hit' }), W('short', '속사', 'shoot', 2300, 2, 5, { acc: 15, ammo: 8, fx: 'gun' }), W('rifle', '긴 총', 'shoot', 3200, 3, 9, { acc: 25, ammo: 8, heavy: 1, fx: 'cannon' }), fin('보이는 것만', 'shoot', 4800, 3, 9, 'fin_lynx', 'show', { acc: 40 })]);
  M('skimmer', '스키머', [4000, 920, 26, 110, 7], 'skimmer', [W('ram', '뱃머리 받기', 'melee', 2400, 1, 1, { acc: 8, fx: 'hit' }), W('gun', '뱃전 기관총', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('mortar', '소금 폭죽', 'shoot', 2600, 2, 5, { ammo: 6, fx: 'cannon' }), fin('외상값', 'shoot', 4500, 1, 5, 'fin_skim', 'show')]);
  M('gatekeeper', '게이트키퍼', [8200, 1650, -10, 120, 4, 'L'], 'gatekeeper', [W('push', '문짝 밀기', 'melee', 2800, 1, 1, { acc: 10, fx: 'hit' }), W('throw', '볼트 던지기', 'shoot', 2300, 2, 4, { acc: 5, ammo: 8, fx: 'log' }), fin('수문 폐쇄', 'melee', 5000, 1, 1, 'fin_gate', 'show', { en: 45 })]);
  M('wellspring', '웰스프링', [7600, 1450, -5, 140, 4, 'L'], 'wellspring', [W('trunk', '펌프 코', 'melee', 2600, 1, 1, { acc: 10, fx: 'hit' }), W('jet', '물대포', 'shoot', 2500, 1, 5, { acc: 15, en: 10, fx: 'water' }), fin('바다가 있던 자리', 'shoot', 4800, 1, 5, 'fin_well', 'show', { en: 50 })]);
  M('icebreaker', '아이스브레이커', [8400, 1700, -5, 120, 5, 'L'], 'icebreaker', [W('prow', '뱃머리 돌진', 'melee', 3000, 1, 1, { acc: 8, fx: 'hit' }), W('chain', '닻사슬', 'shoot', 2400, 1, 3, { acc: 8, ammo: 10, fx: 'log' }), fin('쇄빙', 'melee', 5200, 1, 2, 'fin_ice', 'show', { en: 45 })]);
  M('crucible', '크루서블', [8000, 1600, -10, 130, 4, 'L'], 'crucible', [W('hammer', '망치질', 'melee', 3000, 1, 1, { acc: 8, fx: 'hit' }), W('ladle', '쇳물 국자', 'shoot', 2600, 1, 4, { acc: 5, en: 10, fx: 'log' }), fin('다시 붓기', 'melee', 5200, 1, 1, 'fin_cruc', 'show', { en: 50 })]);
  M('surge', '서지', [7000, 1350, 5, 150, 5, 'L'], 'surge', [W('palm', '물결 치기', 'melee', 2600, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '작은 포', 'shoot', 2500, 2, 6, { acc: 8, ammo: 12, fx: 'cannon' }), fin('최대 출력', 'shoot', 5400, 2, 9, 'fin_surge', 'show', { en: 60 })]);
  M('sandpiper', '샌드파이퍼', [4300, 1000, 20, 100, 5], 'sandpiper', [W('peck', '들이받기', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '소총', 'shoot', 2200, 1, 5, { acc: 8, ammo: 14, fx: 'gun' }), W('aimed', '무릎 쏘기', 'shoot', 2800, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' })]);
  M('sandpiper_ember', '샌드파이퍼', [4500, 1060, 20, 100, 5], 'sandpiper', [...MECHS.sandpiper.weapons, fin('마지막 단추', 'shoot', 4400, 1, 5, 'fin_ember', 'show')]);
  M('sandpiper_newt', '샌드파이퍼', [4600, 1080, 20, 100, 5], 'sandpiper', [...MECHS.sandpiper.weapons, fin('금방 끝난다', 'shoot', 4400, 1, 4, 'fin_newt', 'show')]);
  M('kingfisher', '킹피셔', [3900, 920, 34, 110, 7], 'kingfisher', [W('lance', '부리 찌르기', 'melee', 2600, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '가벼운 총', 'shoot', 2000, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), fin('핑계 없음', 'melee', 4600, 1, 3, 'fin_king', 'show')]);
  M('pelican', '펠리컨', [4800, 1050, 14, 120, 5], 'pelican', [W('jaw', '부리로 물기', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '신호총', 'shoot', 2000, 1, 4, { acc: 10, ammo: 12, fx: 'gun' }), fin('처방전', 'melee', 4300, 1, 1, 'fin_peli', 'show')]);
  M('kettle', '케틀', [5400, 1300, 5, 110, 4], 'kettle', [W('ladle', '국자 치기', 'melee', 2500, 1, 1, { acc: 10, fx: 'hit' }), W('soup', '끓는 국', 'shoot', 2200, 1, 3, { acc: 12, ammo: 10, fx: 'water' }), fin('국물도 없다', 'melee', 4500, 1, 1, 'fin_kettle', 'show')]);
  M('stray', '스트레이', [4500, 1000, 22, 100, 6], 'stray', [W('bite', '고철 이빨', 'melee', 2600, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '주운 총', 'shoot', 2100, 1, 4, { acc: 3, ammo: 12, fx: 'gun' }), fin('마침표', 'melee', 4700, 1, 2, 'fin_stray', 'show')]);
  M('grizzly', '그리즐리', [7800, 1450, 5, 120, 5, 'L'], 'grizzly', [W('claw', '곰 발', 'melee', 3000, 1, 1, { acc: 12, fx: 'hit' }), W('cannon', '어깨포', 'shoot', 2800, 2, 6, { acc: 8, ammo: 8, fx: 'cannon' }), fin('산이 온다', 'melee', 5000, 1, 2, 'fin_griz', 'show')]);
  M('ibex', '아이벡스', [4500, 1040, 26, 110, 6], 'ibex', [W('horn', '뿔 받기', 'melee', 2600, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '절벽 소총', 'shoot', 2400, 2, 6, { acc: 14, ammo: 10, fx: 'gun' }), fin('정각', 'shoot', 4600, 1, 6, 'fin_ibex', 'show')]);
  M('howler', '하울러', [6200, 1200, 26, 130, 6], 'howler', [W('fang', '마른 이빨', 'melee', 2900, 1, 1, { acc: 15, fx: 'hit' }), W('battery', '등짐 포대', 'shoot', 2800, 2, 7, { acc: 10, ammo: 10, fx: 'cannon' }), fin('마른 만큼', 'melee', 5000, 1, 3, 'fin_howl', 'show')]);
  M('redfox', '레드폭스', [4000, 940, 28, 100, 6], 'redfox', [W('pounce', '덮치기', 'melee', 2300, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '속사', 'shoot', 2300, 2, 5, { acc: 15, ammo: 10, fx: 'gun' }), W('rifle', '여우 총', 'shoot', 3100, 3, 8, { acc: 22, ammo: 8, heavy: 1, fx: 'cannon' }), fin('안 빗나가', 'shoot', 4700, 3, 8, 'fin_fox', 'show', { acc: 35 })]);
  M('skua', '스쿠아', [5800, 1250, 10, 110, 5, 'L'], 'skua', [W('claw', '갈고리 발', 'melee', 2900, 1, 1, { acc: 10, fx: 'hit' }), W('drum', '드럼 기관포', 'shoot', 2500, 1, 5, { acc: 6, ammo: 14, fx: 'gun' }), fin('세 가지 이유', 'shoot', 4700, 1, 5, 'fin_skua', 'show')]);
  M('badger', '배저', [4000, 1050, 12, 100, 5], 'badger', [W('dig', '파헤치기', 'melee', 2500, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '참호 기관총', 'shoot', 2100, 1, 4, { acc: 6, ammo: 14, fx: 'gun' })]);
  M('wolverine', '울버린', [4300, 1080, 22, 100, 6], 'wolverine', [W('bite', '물고 늘어지기', 'melee', 2700, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '밤 기관총', 'shoot', 2300, 1, 5, { acc: 8, ammo: 14, fx: 'gun' })]);
  M('lynx_foe', '링스', [3300, 880, 18, 100, 4], 'lynx', [W('claw', '앞발 치기', 'melee', 1900, 1, 1, { acc: 8, fx: 'hit' }), W('rifle', '긴 총', 'shoot', 2700, 3, 8, { acc: 12, ammo: 10, fx: 'cannon' })]);
  M('scarecrow', '스캐어크로', [3400, 900, 14, 100, 5], 'scarecrow', [W('arm', '가로대 휘두르기', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '매단 총', 'shoot', 2300, 1, 5, { acc: 12, ammo: 20, fx: 'gun' })]);
  M('sentry', '센트리', [6400, 1350, -10, 200, 3, 'L'], 'sentry', [W('gun', '자동 판단 사격', 'shoot', 2600, 1, 6, { acc: 14, ammo: 30, fx: 'gun' }), W('cannon', '경계포', 'shoot', 2900, 3, 8, { acc: 6, ammo: 10, heavy: 1, fx: 'cannon' })]);
  M('moth', '모스', [2400, 700, 34, 100, 8], 'moth', [W('drop', '내던지기', 'shoot', 2900, 1, 3, { acc: 5, ammo: 2, fx: 'cannon' })]);
  M('colossus', '이름 없는 콜로서스', [9000, 1500, -10, 120, 3, 'L'], 'colossus', [W('stone', '돌 휘두르기', 'melee', 3000, 1, 1, { acc: 5, fx: 'hit' }), W('throw', '돌 던지기', 'shoot', 2600, 2, 4, { ammo: 10, fx: 'log' })]);
  M('cutter', '카르덴 공병', [3600, 950, 5, 100, 4], 'badger', [W('drill', '착암기', 'melee', 2300, 1, 1, { acc: 8, fx: 'hit' }), W('gun', '참호 기관총', 'shoot', 1800, 1, 3, { acc: 5, ammo: 10, fx: 'gun' })]);
  // 스스로 움직이는 것과 서 있는 것: 지도 소품 그림을 쓴다
  const N = (id, name, hp, arm, mv, prop, o) => { MECHS[id] = { id, name, hp, arm, mob: 0, en: 0, mv, size: 'M', weapons: [], prop, mover: mv > 0, still: mv ? 0 : 1, ...o }; };
  N('cart', '곡식 수레', 4200, 750, 3, 'cart_grain'); N('watercart', '물수레', 3000, 600, 3, 'cart_water'); N('folk', '마을 사람들', 3000, 700, 3, 'folk'); N('truck', '블랭킷', 5200, 900, 4, 'truck'); N('train', '편지 열차', 12000, 1000, 4, 'train', { size: 'L' }); N('sled', '돛수레', 4000, 750, 5, 'sled'); N('stretcher', '들것', 2400, 600, 3, 'stretcher'); N('boat', '배', 5000, 850, 3, 'boat'); N('busload', '아이들 버스', 4200, 800, 4, 'bus'); N('ambulance', '구급차', 3600, 750, 5, 'ambulance'); N('breadcart', '빵 수레', 3600, 700, 3, 'cart_bread'); N('miner', '지뢰 찾는 사람들', 2600, 600, 2, 'folk');
  N('gate', '수문', 12000, 1300, 0, 'gate', { size: 'L' }); N('gun_big', '빅타이드', 26000, 1400, 0, 'bigtide', { size: 'L' }); N('pump', '펌프장', 9000, 1000, 0, 'pumphouse', { size: 'L' }); N('tower', '방송탑', 10000, 1000, 0, 'tower', { size: 'L' }); N('hall', '건물', 12000, 1000, 0, '', { size: 'L' }); N('bridge', '다리 기둥', 10000, 1200, 0, 'pier', { size: 'L' }); N('radar', '레이더', 9000, 950, 0, 'radar', { size: 'L' }); N('wellhead', '우물', 8000, 900, 0, 'wellhead', { size: 'M' }); N('school', '학교', 11000, 1000, 0, 'school', { size: 'L' }); N('cable', '전선 상자', 5200, 900, 0, 'cablebox', { size: 'M' }); N('tent', '병원 천막', 9000, 900, 0, 'tent', { size: 'L' }); N('depot', '보급 창고', 9000, 950, 0, 'depot', { size: 'L' });
  MECHS.house.prop = MECHS.granary.prop = '';

  /* ───────── 누가 언제 무엇을 타나 ───────── */
  const RIDE = { reed: [['1', 'plover_paint'], ['2-10', 'plover'], ['11-20', 'egret'], ['21-25', 'egret_plough'], ['26-30,w31-w38,d31-d32', 'egret2'], ['w39-w50', 'plover_last'], ['d33-d49', 'blackheron'], ['d50', 'plover_last']], echo: [['1-19', 'plover_radio'], ['20-', 'heron_echo']], grant: [['1-', 'heron']], tally: [['1-', 'beacon']], gus: [['1-', 'piledriver']], colt: [['1-', 'piledriver']], chase: [['1-21', 'cormorant'], ['22-', 'frigate']], iris: [['1-', 'lynx']], cash: [['1-', 'skimmer']], paige: [['1-', 'gatekeeper']], willow: [['1-', 'wellspring']], skye: [['1-', 'wellspring']], flint: [['1-', 'stray']], ember: [['1-', 'sandpiper_ember']], newt: [['1-', 'sandpiper_newt']], hunter: [['1-', 'sandpiper']], dash: [['1-', 'kingfisher']], joy: [['1-', 'pelican']], basil: [['1-', 'kettle']], lexi: [['1-', 'icebreaker']], lefty: [['1-', 'crucible']], sunny: [['1-', 'surge']], kit: [['1-', 'redfox']], sloane: [['1-', 'ibex']], magnus: [['1-', 'grizzly']], thorne: [['1-', 'skua']], quill: [['1-', 'cormorant']] };
  const mechOf = (p, k) => { const l = RIDE[p] || [['1-', 'sandpiper']]; const h = l.find(([s]) => at(k, s)); return (h || l[l.length - 1])[1]; };
  // 함께 다니는 때. 자리를 비우면 개조에 쓴 부품과 물건이 돌아온다 (docs/ARCS.md 4장)
  const CREW = { reed: '1-', echo: '1-', grant: '2-19', tally: '3-11,16,27-30,w31-w50,d31-d35', gus: '3-10,21-25', cash: '4-14,23,28-30,w31-w33,w41-w50,d31-d42', iris: '7-24,30,w31,w48-w50,d31-d34', willow: '5-10,24,w31-w40', paige: '8,25,29-30,w35-w50,d31-d44,d48-d50', chase: '11-15,20-22,27-30,d31-d49', dash: '12-19,29-30,w31-w50,d31-d45', newt: '13-19,26-30,w32-w50,d31-d50', ember: '13-19,28-30,w32-w50,d31-d50', joy: '14-19,26-30,w31-w50,d31-d47', basil: '11-19,28-30,w31-w50,d31-d44', flint: '25-30,w31-w50,d31-d42', colt: '27-30,w31-w50,d31-d46', lexi: 'w37-w50,d44-d50', lefty: 'w40-w50,d47-d50', sunny: 'w43-w50,d41-d48', kit: 'w46-w50,d35-d47', sloane: 'w34-w50,d41-d50', magnus: 'w34-w50', skye: 'w41-w50', hunter: 'w32-w50', thorne: 'w48-w50', quill: 'w49-w50' };
  const near = (k, s) => at(k, s);
  const crewAt = (k, save) => Object.keys(CREW).filter(p => near(k, CREW[p]) && !(save && save.dead && save.dead[p]));
  function party(save, k, pick) { const c = need(k, save); if (!c) return ['reed', 'echo']; const must = c.must.filter(p => !(save.dead && save.dead[p])), n = Math.max(must.length, c.n || must.length), opts = pickable(save, k); const chosen = (pick || save.pick || []).filter(p => opts.includes(p)); const l = [...must, ...chosen]; for (const p of [...(c.pick || []), ...opts]) if (l.length < n && opts.includes(p) && !l.includes(p)) l.push(p); return l.slice(0, n); }
  const need = (k, save) => { const st = (node ? globalThis.Stories : root.Stories) || {}; const s = st[k]; const p = s && s.src && s.src.battle.party; return typeof p === 'function' ? p((save && save.flags) || {}, save || {}) : p; };
  const pickable = (save, k) => { const c = need(k, save); if (!c) return []; const pool = c.only || crewAt(k, save); return pool.filter(p => !c.must.includes(p) && !(c.not || []).includes(p) && !(save.dead && save.dead[p])); };

  /* ───────── 나이에 따른 얼굴 ───────── */
  const FACE = { reed: [['1-10', ''], ['11-19', '2'], ['20-25', '3'], ['26-30', '4'], ['w31-w40', '5'], ['w41-w50', '6'], ['d31-d40', '7'], ['d41-d50', '8']], echo: [['1-10', ''], ['11-19', '2'], ['20-25', '3'], ['26-30', '4'], ['w31-w50', '5'], ['d31-d50', '6']], chase: [['1-10', ''], ['11-21', '2'], ['22-26', '3'], ['27-30,w31-w50', '4'], ['d31-d50', '5']], tally: [['1-10', ''], ['11-19', '2'], ['20-', '3']], colt: [['1-10', ''], ['11-19', '2'], ['20-30', '3'], ['w31-w50', '4'], ['d31-d50', '5']], iris: [['1-10', ''], ['11-23', '2'], ['24-', '3']], ember: [['1-24', ''], ['25-', '2']], cash: [['1-22', ''], ['23-', '2']], paige: [['1-24', ''], ['25-', '2']], joy: [['1-25', ''], ['26-', '2']], flint: [['1-24', ''], ['25-', '2']], dash: [['1-28', ''], ['29-', '2']], willow: [['1-23', ''], ['24-', '2']], skye: [['1-11', ''], ['12-30', '2'], ['w31-w50', '3'], ['d31-d50', '4']], kit: [['1-33', ''], ['w34-w50', ''], ['d34-d50', '2']], magnus: [['1-25', ''], ['26-', '2']], quill: [['1-27', ''], ['28-', '2']], sunny: [['1-30', ''], ['w31-w50,d31-d50', '2']], cain: [['1-25', ''], ['26-', '2']], waite: [['1-30,w31-w43,d31-d31', ''], ['w44-w50,d32-d50', '2']], julian: [['1-26', ''], ['27-', '2']], ollie: [['1-30', ''], ['w31-w50,d31-d50', '2']], libby: [['1-20', ''], ['21-', '2']], eden: [['1-28', ''], ['29-', '2']], newt: [['1-24', ''], ['25-', '2']], mason: [['1-26', ''], ['27-', '2']], gloria: [['1-30', ''], ['w31-w50,d31-d50', '2']], hunter: [['1-30', ''], ['w31-w50,d31-d50', '2']], lefty: [['1-18', ''], ['19-', '2']], basil: [['1-24', ''], ['25-', '2']] };
  const LATER = { reed: '9', echo: '7' }; // 둑 50화 뒤, 다섯 해가 흐른 다음 (이야기 속 '@ 세월')
  const stage = (who, k) => { if (k === 'later') { if (LATER[who]) return LATER[who]; k = 'd50'; } const l = FACE[who]; if (!l) return ''; const h = l.find(([s]) => at(k, s)); return h ? h[1] : ''; };
  const faceOf = (who, k, save) => (who === 'reed' ? 'reed_' + ((save && save.reed) || 'f') : who) + stage(who, k);

  /* ───────── 이름표 ───────── */
  const NAMES = { reed: '리드', echo: '에코', chase: '체이스', grant: '그랜트', ollie: '올리', tally: '탤리', amos: '에이머스', gus: '거스', colt: '콜트', libby: '리비', abby: '애비', aiden: '에이든', scout: '카르덴 정찰병', requis: '징발관', iris: '아이리스', ember: '엠버', cash: '캐시', paige: '페이지', joy: '조이', flint: '플린트', dash: '대시', willow: '윌로우', skye: '스카이', kit: '키트', magnus: '매그너스', sloane: '슬론', lexi: '렉시', lefty: '레프티', thorne: '쏜', quill: '퀼', sunny: '서니', cain: '케인', miles: '마일스', waite: '웨이트', montrose: '몬트로즈', julian: '줄리언', stella: '스텔라', eden: '이든', newt: '뉴트', mason: '메이슨', coral: '코럴', gloria: '글로리아', hunter: '헌터', otto: '오토', trent: '트렌트', hugo: '휴고', abbott: '애벗', davy: '데이비', marta: '마르타', nora: '노라', bram: '브램', perry: '페리', chiefkid: '로완', bellkid: '종지기 아이', postlead: '초소장', postkid: '초소병', trooper: '카르덴 병사', mp: '헌병', raider: '아이 도적', mourner: '유족', tideman: '타이드포크 노인', hardliner: '강경파 장교', gunchief: '포대장', cadet: '훈련생', mother: '어머니', basil: '바질' };
  T.names(NAMES); T.ID['정찰병'] = 'scout';

  /* ───────── 리드의 말은 때에 따라 바뀐다 ───────── */
  const REED = {
    2: { atk: ['거리 셋. 쏜다.', '왼쪽부터 정리합니다.', '신병은 뒤로. 내가 간다.'], fin: ['노란 선, 따라간다!'], hit: ['아직 걷습니다.', '무릎. 무릎만 봐 줘.'], miss: ['다음은 맞는다. 옮겨.'], kill: ['하나. …이름은 모르겠네.'], low: ['에코, 배치 다시 불러 줘.'], sup: ['제가 붙습니다!'] },
    3: { atk: ['쟁기 지나갑니다!', '밭에서 나가 주세요. 제발.'], fin: ['직선은 자신 있어. 노란 선!'], hit: ['쟁기 새로 산 건데.'], miss: ['허수아비가 더 빠르네요.'], kill: ['고철은 이쪽에 모아 주세요.'], low: ['추수 전엔 안 죽습니다.'], sup: ['이웃 일입니다.'] },
    4: { atk: ['제가 맡습니다.', '위트록이 간다.', '물러서지 않겠습니다.'], fin: ['노란 선! 이번엔 안다!'], hit: ['견딜 만합니다.'], miss: ['보고 있었습니다.'], kill: ['다음은 제 앞으로.'], low: ['아직 할 말이 남았습니다.'], sup: ['옆에 있습니다.'] },
    w: { atk: ['멈춰요. 부탁이에요.', '다리만 볼게요. 가만히요.', '이쪽 보지 말고 집을 봐요.'], fin: ['노란 선. 여기까지 와요.'], hit: ['괜찮아요. 나는요.'], miss: ['아직이에요. 말로 해도 돼요.'], kill: ['내려요. 물부터 마셔요.'], low: ['아직 갈 데가 있어요.'], sup: ['같이 해요.'] },
    d: { atk: ['정리한다.', '전 부대, 내 뒤로.', '필요한 일이다.'], fin: ['노란 선. 전 부대, 따라와.'], hit: ['손상 경미.'], miss: ['예상 범위다.'], kill: ['다음.'], low: ['물러서지 않는다.'], sup: ['좌측 지원.'] },
    d9: { atk: ['미안. 비켜 줘.', '쏩니다. 쏴도 되죠?'], fin: ['노란 선, 따라간다!'], hit: ['문짝은 아직 있어!'], miss: ['운이었어. 오랜만이네.'], kill: ['꺼졌네. 다행이다.'], low: ['에코, 나 아직 말하고 있지?'], sup: ['같이 가자.'] } };
  const quotes = (p, k) => { if (p !== 'reed') return PILOTS[p] && PILOTS[p].quotes; const r = route(k), n = order(k); return r === 'w' ? REED.w : r === 'd' ? (n >= 48 ? REED.d9 : REED.d) : n >= 26 ? REED[4] : n >= 20 ? REED[3] : n >= 11 ? REED[2] : PILOTS.reed.quotes; };
  // 쓰러졌을 때의 무전. 죽지는 않는다: 이름 있는 사람의 죽음은 이야기가 정한다
  const DOWN = { echo: '*에코: 기체 정지. 나는 멀쩡해. 계속해.', grant: '*그랜트: 다리가 나갔습니다. 걸어서 식사 준비하겠습니다.', tally: '*탤리: 비컨, 앉을게요! 넘어진 거 아니에요. 앉은 거예요!', gus: '*거스: 무릎이 풀렸네. 자네들 먼저 가.', iris: '*아이리스: 못 움직인다. 살아 있다. 둘 다 사실이다.', cash: '*캐시: 배 멈췄어! 견인료는 네가 내!', chase: '*체이스: 추락. 탈출했어. 안 뛰었다고 적어 줘.', paige: '*페이지: 기체를 세웁니다. 수리비는 추후 청구합니다.', willow: '*윌로우: 물이 다 빠졌어요. 쉬었다 갈게요.', flint: '*플린트: 고철로 돌아갔다. 나는 멀쩡해.', ember: '*엠버: 엄마는 괜찮다. 앞에 봐, 앞에.', newt: '*뉴트: 끝났어요! 제 기체가요! 저 말고!', dash: '*대시: 드디어 쉴 핑계가 생겼습니다.', joy: '*조이: 의사 하나 필요해요! 아, 저네요!', basil: '*바질: 솥이 엎어졌어. 저녁은 늦는다.', colt: '*콜트: 넘어졌어요! 일어날 거예요! 조금 이따가요!', lexi: '*렉시: 관람을 잠시 중단합니다! 기사는 무사합니다!', lefty: '*레프티: 불 꺼졌다. 나중에 다시 붙여.', sunny: '*서니: 고장이에요. 집에 가도 되죠? 농담이에요.', kit: '*키트: 안 다쳤어. 안 울어.', sloane: '*슬론: 기동 정지. 시각은 적었습니다.', magnus: '*매그너스: 늙은 곰은 잠시 앉겠소.', skye: '*스카이: 펌프 정지! 85퍼센트 확률로 고칠 수 있어요!', hunter: '*헌터: 멈췄습니다. 다친 데 없습니다.', thorne: '*쏜: 기동 불능입니다. 제 판단 착오입니다.', quill: '*퀼: 여기까지 기록하겠습니다.' };

  /* ───────── 버릇 ───────── */
  const HABIT = { shield: ['앞을 막는 버릇', '문간에 서는 버릇', '먼저 맞는 버릇', '쓰러질 공격을 옆에서 대신 막는다'], listen: ['귀 기울이는 버릇', '같이 듣는 버릇', '혼자 듣는 버릇', '더 잘 피한다'], close: ['다가서는 버릇', '손 내미는 버릇', '몰아세우는 버릇', '근접 피해가 오른다'], far: ['멀리 재는 버릇', '', '', '네 칸 밖에서 잘 맞힌다'], wait: ['기다리는 버릇', '', '', '움직이지 않으면 잘 맞히고 덜 다친다'], run: ['달리는 버릇', '', '', '2단부터 한 칸 더 걷는다'], counter: ['되돌려주는 버릇', '', '', '반격이 세진다'], support: ['거드는 버릇', '같이 드는 버릇', '', '지원 공격이 세진다'], finish: ['끝을 보는 버릇', '', '끝을 내는 버릇', '반쯤 부서진 적에게 세다'], spare: ['살려 두는 버릇', '일으켜 세우는 버릇', '', '2단부터 멈춘 적에게서 부품을 하나 더 얻는다'], alone: ['혼자 가는 버릇', '두리번거리는 버릇', '혼자 남는 버릇', '동료와 떨어져도 버틴다'], last: ['버티는 버릇', '', '', '위급할 때 덜 다친다'] };
  const STEP = [8, 20, 40], lvOf = n => (n >= 40 ? 3 : n >= 20 ? 2 : n >= 8 ? 1 : 0);
  const habits = (save, p) => { const h = (save.hab || {})[p] || {}; return Object.keys(h).filter(k => HABIT[k] && lvOf(h[k])).sort((a, b) => h[b] - h[a]).slice(0, 3).map(k => ({ id: k, lv: lvOf(h[k]), n: h[k], name: HABIT[k][save.route === 'w' ? 1 : save.route === 'd' ? 2 : 0] || HABIT[k][0], desc: HABIT[k][3] })); };
  const growing = (save, p) => { const h = (save.hab || {})[p] || {}, top = habits(save, p).map(x => x.id); return Object.keys(h).filter(k => HABIT[k] && !top.includes(k) && h[k] >= 3).sort((a, b) => h[b] - h[a])[0]; };

  /* ───────── 물건 ───────── */
  const I = (id, name, desc, story, fx, icon) => ({ id, name, desc, story, fx, icon });
  const ITEMS = Object.fromEntries([
    I('door', '식당 문짝', '쓰러질 공격을 한 번 막고 떨어진다', '솔트필드 식당의 문. 아직 "오늘의 국"이라고 적혀 있다.', { save: 1 }, 'door'),
    I('blanket', '올리의 담요', '움직이지 않은 턴에는 적이 먼저 노리지 않는다', '마흔일곱 장 가운데 두 장이 남았다.', { quiet: 1, cutP: 3 }, 'blanket'),
    I('receipt', '징발 영수증', '물리친 적마다 부품을 하나 더 얻는다', '"반드시 갚겠음." 이름은 비어 있다.', { parts: 1 }, 'paper'),
    I('shell', '소금 결정 부적', '회피 +5', '콜트가 발밑에서 주운 것. 네모반듯하다.', { eva: 5 }, 'salt'),
    I('ledger', '캐시의 낡은 장부', '전투마다 처음부터 마음 +15', '마지막 장은 풀로 붙어 있다.', { sp: 15 }, 'book'),
    I('basin', '대야', '턴마다 HP 4%를 되찾는다', '하루 한 대야. 아침마다 줄지어 놓여 있었다.', { regen: 4 }, 'basin'),
    I('casing', '첫 탄피', '명중 +8', '열한 번째 다리를 맞힌 탄피.', { hit: 8 }, 'shell'),
    I('bell', '놋종', '투지 105에서 시작한다', '무거워서 받지 않은 종. 문 앞에 놓여 있었다.', { will: 5 }, 'bell'),
    I('ticket', '벌금 고지서', '받는 피해 -6%', '오리 무단 점유, 23쪽. 뒷면에 영수증이 있다.', { cutP: 6 }, 'paper'),
    I('essay', '글짓기 "우리 대장"', '투지가 160까지 오른다', '맞춤법이 세 군데 틀렸다. 고치지 않았다.', { maxWill: 10, will: 2 }, 'paper'),
    I('shoe', '신발 한 짝', '이동 +1', '구덩이 옆에서 나왔다. 주인은 살아 있다.', { mv: 1 }, 'shoe'),
    I('medal', '훈장', '치명타 +12', '뒷면에 이름이 없다.', { crit: 12 }, 'medal'),
    I('bolt', '다리 볼트', '장갑 +150', '휴고가 뺀 것 가운데 하나.', { arm: 150 }, 'bolt'),
    I('button', '엠버가 단 단추', 'HP +12%', '색이 하나만 다르다.', { hpP: 12 }, 'button'),
    I('letter', '늦은 편지', '턴마다 마음 +3', '받을 사람이 이사했다.', { spRegen: 3 }, 'letter'),
    I('flag', '하얀 천', '받는 피해 -8%, 피해 -4%', '누군가의 셔츠였다.', { cutP: 8, dmgP: -4 }, 'flag'),
    I('clapper', '종추', '필살기 위력 +500', '벨모어의 종에서 떨어진 것.', { finPow: 500 }, 'bell'),
    I('speech', '접힌 연설문', '정신을 쓸 마음 +20', '"친애하는" 다음은 접혀 있다. 대시가 네 해째 갖고 다닌다.', { sp: 20 }, 'paper'),
    I('menu', '그랜트의 식단표', '전투마다 처음부터 투지 +5, HP +8%', '마흔일곱 명분. 못 먹는 것이 적혀 있다.', { will: 5, hpP: 8 }, 'book'),
    I('pan', '양은 냄비', '턴마다 EN 10을 더 채운다', '바닥이 두 번 때워졌다.', { enRegen: 10 }, 'pan'),
    I('news', '세 번 접은 신문', '받는 피해 -5%, 마음 +10', '고원의 날씨 기사. 서른네 달째 비가 오지 않았다.', { cutP: 5, sp: 10 }, 'paper'),
    I('duck', '오리 깃털', '회피 +8, 장갑 -80', '무단 점유의 증거물.', { eva: 8, arm: -80 }, 'feather'),
    I('mine', '녹슨 신관', '근접 위력 +250', '오토가 찾은 서른한 번째.', { melPow: 250 }, 'bolt'),
    I('ticket2', '박람회 입장권', '경험치를 더 얻는다', '"어린이"라고 찍혀 있다.', { learn: 6 }, 'paper'),
    I('neon', '네온관 조각', '사격 위력 +200', '아직 분홍색이 남아 있다.', { shoPow: 200 }, 'bolt'),
    I('net', '낡은 그물', '이동 +1, 회피 +3', '하버스엔드에서는 이제 쓸 일이 없다.', { mv: 1, eva: 3 }, 'net'),
    I('scarf', '비석의 분필', '치명타 +8, 명중 +5', '이름을 덧그리던 것.', { crit: 8, hit: 5 }, 'shell'),
    I('songbook', '거스의 노래책', '투지 170까지, 방어할 때 투지 +', '4절만 다른 사람의 글씨다.', { maxWill: 20, hpP: 5 }, 'book'),
    I('cup', '찌그러진 컵', '턴마다 HP 6%를 되찾는다', '우물 앞에서 돌아가며 썼다.', { regen: 6 }, 'cup'),
    I('log', '등대 일지', '명중 +6, 안개 속에서 한 칸 더 본다', '"지나간 배 없음."이 만 팔천 번 넘게 적혀 있다.', { hit: 6, eye: 1 }, 'book'),
    I('calc', '메이슨의 계산식', '필살기 위력 +700', '여백에 "미안합니다"라고 적혀 있다.', { finPow: 700 }, 'paper'),
    I('tape', '녹음 테이프', '필살기 위력 +400, 투지 +5', '40분 분량. 앞의 38분은 잡음이다.', { finPow: 400, will: 5 }, 'tape'),
    I('script', '빨간 줄 대본', '정신을 쓸 마음 +25', '지운 자리에 연필로 이름 마흔네 개가 적혀 있다.', { sp: 25 }, 'paper'),
    I('schedule', '집행 순서표', '명중 +6, 회피 +5', '같은 줄이 두 번 적혀 있다.', { hit: 6, eva: 5 }, 'paper'),
    I('libcard', '도서 대출 카드', '마음 +15, 안개 속에서 한 칸 더 본다', '아흔세 해 동안 두 사람이 빌렸다.', { sp: 15, eye: 1 }, 'paper'),
    I('ballot', '번진 투표용지', '받는 피해 -6%, HP +6%', '울어서 번진 것은 유효.', { cutP: 6, hpP: 6 }, 'paper'),
    I('guide', '고쳐 쓴 해설문', '투지 +5, 장갑 +120', '"만져도 됩니다"가 마지막 줄이다.', { will: 5, arm: 120 }, 'paper'),
    I('bean', '콩 통조림 뚜껑', '턴마다 HP 5%, 마음 +10', '접시가 모자란 날에 접시였다.', { regen: 5, sp: 10 }, 'cup'),
    I('faucet', '별이 남은 꼭지', '턴마다 HP 7%를 되찾는다', '훈장을 녹여 만들고 남은 놋쇠.', { regen: 7 }, 'basin'),
    I('breech', '폐쇄기의 못', '필살기 위력 +600', '이것이 없으면 대포는 그냥 큰 관이다.', { finPow: 600 }, 'bolt'),
    I('stopkey', '빨간 단추', '받는 피해 -5%, 치명타 +10', '누르면 선다. 아침마다 한 번씩 눌러 본다.', { cutP: 5, crit: 10 }, 'button'),
    I('candle1', '케이크 초', 'HP +10%, 마음 +10', '큰 것 하나만 켰다. 나머지는 셀 수가 없어서.', { hpP: 10, sp: 10 }, 'loaf'),
    I('order44', '열두 해 늦은 서명', '투지 +6, 받는 피해 -5%', '"경고 수신. 05시 20분. 본인이 묵살함."', { will: 6, cutP: 5 }, 'paper'),
    I('calcsheet', '고친 계산표', '명중 +12', '숫자 하나가 다르다. 계산은 맞다.', { hit: 12 }, 'paper'),
    I('pawn', '휴고의 졸', '장갑 +200', '두다 만 판에서 애벗이 집어 준 말.', { arm: 200 }, 'salt'),
    I('notice', '반송된 통지서', '명중 +8, 회피 +4', '뒷면의 글씨가 앞면보다 많다.', { hit: 8, eva: 4 }, 'letter'),
    I('photo', '신문에 난 사진', '투지 +10', '스물두 살 때처럼 웃고 있다.', { will: 10 }, 'paper'),
    I('oillamp', '등대의 심지', '장갑 +120, EN +15', '불이 꺼진 뒤에 떼어 온 것.', { arm: 120, en: 15 }, 'flask'),
    I('slip47', '수령 47', 'HP +12%', '남은 담요 없음. 콜트의 글씨다.', { hpP: 12 }, 'paper'),
    I('libcard', '도서 대출증', '명중 +6, 회피 +6', '나라는 바뀌어도 반납일은 안 바뀐다.', { hit: 6, eva: 6 }, 'paper'),
    I('wcard', '물 배급표', '턴마다 HP 4%, EN 6', '맨 위에 사령관의 이름이 인쇄되어 있다.', { regen: 4, enRegen: 6 }, 'paper'),
    I('postlog', '초소 근무 일지', '받는 피해 -8%', '전쟁이 끝나고도 열아흐레가 더 적혀 있다.', { cutP: 8 }, 'book'),
    I('report41', '한 장짜리 보고서', '사거리 +1', '여드레가 지나 있다.', { rng: 1 }, 'paper'),
    I('bellrope', '스물일곱 개의 손도장', '장갑 +180', '종 줄에 매달렸던 손들이다.', { arm: 180 }, 'flag'),
    I('dollname', '허수아비의 이름표', '회피 +10', '뉴트가 붙였다가 뗀 것.', { eva: 10 }, 'flag'),
    I('trophy', '두 번째 우승컵', '치명타 +12', '십이 년 만에 다시 새겼다.', { crit: 12 }, 'cup'),
    I('resign', '한 줄짜리 사직서', '투지 +6, 회피 +6', '"저는 여기 있겠습니다."', { will: 6, eva: 6 }, 'paper'),
    I('coltnote', '콜트의 수첩', '명중 +10, 치명타 +5', '이틀 뒤에 따라 한 말들이 적혀 있다.', { hit: 10, crit: 5 }, 'book'),
    I('empties', '빈 의자의 못', '지원 공격 한 번 더', '식당의 의자 하나가 늘 비어 있다.', { sup: 1 }, 'bolt'),
    I('cups12', '똑같은 잔 하나', 'HP +8%, 장갑 +60', '눈높이에서 줄을 맞춘 잔 가운데 하나.', { hpP: 8, arm: 60 }, 'cup'),
    I('letter31', '부치지 않은 편지', '명중 +8, 회피 +8', '서른한 통이 모두 첫 줄에서 멈춰 있다.', { hit: 8, eva: 8 }, 'letter'),
    I('tape50', '레인의 테이프', '명중 +8, 회피 +8', '늘어난 데가 세 군데 있다. 세 군데 다 "조금 더"다.', { hit: 8, eva: 8 }, 'tape'),
    I('armband', '빈 완장', '받는 피해 -10%', '아무 나라의 것도 아니다.', { cutP: 10 }, 'flag'),
    I('loaf', '식은 빵', '턴마다 HP 5%, EN 5', '반으로 나뉘어 있다.', { regen: 5, enRegen: 5 }, 'loaf'),
    I('spade', '첫 삽', '근접 위력 +350, 진흙과 물에서도 잘 걷는다', '자루에 이름 열두 개가 새겨져 있다.', { melPow: 350, sure: 1 }, 'spade'),
    I('ring', '볼트로 만든 반지', '지원 공격 한 번 더', '둘이 나눠 끼지 않고 하나를 둔다.', { sup: 1 }, 'bolt'),
    I('seat', '사령관의 의자 못', '사거리 +1', '의자를 고칠 때 하나 남았다.', { rng: 1 }, 'bolt'),
    I('card', '이름 카드', '명중 +10, 받는 피해 -4%', '반대편 군대의 이름이 적힌 칸이다.', { hit: 10, cutP: 4 }, 'paper'),
    I('lens', '깨진 렌즈', '사격 위력 +300', '아이리스가 두고 간 것.', { shoPow: 300 }, 'shell'),
    I('appleseed', '사과 씨앗', '턴마다 HP 8%를 되찾는다', '십 년이 지나야 열린다고 했다.', { regen: 8 }, 'salt'),
    I('peel', '병 속의 바닷물', 'HP +15%', '밖의 바다에서 떠 온 것. 짜다.', { hpP: 15 }, 'cup'),
    I('chalk', '분필 동그라미', '투지 +8, 치명타 +8', '이겼다는 표시. 지워진 적이 없다.', { will: 8, crit: 8 }, 'shell'),
  ].map(i => [i.id, i]));

  /* ───────── 갈래 개조 ───────── */
  const BR = (a, ad, af, ac, b, bd, bf, bc) => ({ a: { name: a, desc: ad, fx: af, color: ac }, b: { name: b, desc: bd, fx: bf, color: bc } });
  const BRANCH = {
    plover: BR('긴 다리', '이동 +1, 근접 위력 +200', { mv: 1, melPow: 200 }, '#C9572E', '큰 귀', '사거리 +1, 명중 +6', { rng: 1, hit: 6 }, '#3F6FA8'),
    egret: BR('찌르는 부리', '근접 위력 +350, 치명타 +10', { melPow: 350, crit: 10 }, '#B8452F', '걷는 포대', '조준 사격도 움직인 뒤에 쏜다', { light: 1, shoPow: 100 }, '#3D6A8C'),
    egret_plough: BR('깊은 날', '근접 위력 +350, 장갑 +100', { melPow: 350, arm: 100 }, '#7A5A34', '씨 뿌리는 팔', '턴마다 HP 5%, 사격 위력 +150', { regen: 5, shoPow: 150 }, '#5E8A3E'),
    egret2: BR('한 걸음 먼저', '이동 +1, 회피 +6', { mv: 1, eva: 6 }, '#B8452F', '밤의 귀', '사거리 +1, 명중 +8', { rng: 1, hit: 8 }, '#3B4F86'),
    blackheron: BR('넓은 그늘', '받는 피해 -8%, 마음 +15', { cutP: 8, sp: 15 }, '#4A4F78', '날 선 우산살', '필살기 위력 +700, 근접 +250', { finPow: 700, melPow: 250 }, '#8E2F2F'),
    plover_last: BR('그날의 다리', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#C9572E', '그날의 귀', '명중 +10, 필살기 위력 +500', { hit: 10, finPow: 500 }, '#3F6FA8'),
    plover_radio: BR('두 번째 접시', '명중 +8, 마음 +15', { hit: 8, sp: 15 }, '#3F6FA8', '짐칸', 'EN +40, 탄 +50%', { en: 40, ammoP: 50 }, '#8A6A3A'),
    heron: BR('짧은 총열', '장포도 움직인 뒤에 쏜다', { light: 1 }, '#7F3F2C', '긴 총열', '사거리 +1, 사격 위력 +200', { rng: 1, shoPow: 200 }, '#35557A'),
    heron_echo: BR('듣는 포', '명중 +12, 사거리 +1', { hit: 12, rng: 1 }, '#35557A', '걷는 포', '긴 포도 움직인 뒤에 쏜다', { light: 1 }, '#7F3F2C'),
    piledriver: BR('무거운 추', '근접 위력 +400', { melPow: 400 }, '#A8481F', '넓은 발판', '장갑 +200, HP +8%', { arm: 200, hpP: 8 }, '#4E6A45'),
    beacon: BR('등대의 팔', '근접 위력 +350', { melPow: 350 }, '#B23B2A', '등대의 눈', '사격 위력 +300, 명중 +8', { shoPow: 300, hit: 8 }, '#2F5F8A'),
    cormorant: BR('접은 날개', '이동 +1, 회피 +5', { mv: 1, eva: 5 }, '#2F6A5A', '젖은 갈고리', '근접 위력 +300, 치명타 +10', { melPow: 300, crit: 10 }, '#8E2F2F'),
    frigate: BR('뺏는 부리', '근접 위력 +350, 치명타 +12', { melPow: 350, crit: 12 }, '#A33A2C', '높은 바람', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#4672A6'),
    lynx: BR('눈 위의 발', '긴 총도 움직인 뒤에 쏜다', { light: 1 }, '#5C6E4A', '두 번째 눈', '사거리 +1, 치명타 +15', { rng: 1, crit: 15 }, '#7A3F2A'),
    skimmer: BR('큰 돛', '이동 +1, 회피 +6', { mv: 1, eva: 6 }, '#B8452F', '무거운 닻', '장갑 +200, 근접 위력 +250', { arm: 200, melPow: 250 }, '#3C5870'),
    gatekeeper: BR('두 겹 문', '장갑 +250', { arm: 250 }, '#4A5A72', '여닫이 팔', '근접 위력 +400', { melPow: 400 }, '#9A4A24'),
    wellspring: BR('깊은 우물', '턴마다 HP 6%', { regen: 6, hpP: 5 }, '#2F7A70', '센 물줄기', '사격 위력 +350', { shoPow: 350 }, '#2F5F9A'),
    kingfisher: BR('빠른 핑계', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#2F7F8E', '진심', '근접 위력 +400', { melPow: 400 }, '#B8452F'),
    pelican: BR('큰 주머니', '턴마다 HP 6%, 마음 +15', { regen: 6, sp: 15 }, '#C06A3A', '두꺼운 부리', '장갑 +200', { arm: 200 }, '#4E6A84'),
    kettle: BR('센 불', '근접 위력 +350', { melPow: 350 }, '#A8481F', '두꺼운 솥', '장갑 +200, HP +8%', { arm: 200, hpP: 8 }, '#3E4452'),
    stray: BR('네 번째 다리', '이동 +1', { mv: 1, eva: 4 }, '#7A6A3A', '새 이빨', '근접 위력 +350', { melPow: 350 }, '#8E2F2F'),
    sandpiper_ember: BR('안감', 'HP +15%', { hpP: 15 }, '#8A5A6A', '시침핀', '사격 위력 +300', { shoPow: 300 }, '#3F6FA8'),
    sandpiper_newt: BR('떠드는 총', '탄 +100%, 사격 위력 +150', { ammoP: 100, shoPow: 150 }, '#B8752F', '두꺼운 등짝', '장갑 +200', { arm: 200 }, '#4A5A72'),
    icebreaker: BR('이중 선체', '장갑 +250', { arm: 250 }, '#3C5870', '날카로운 뱃머리', '근접 위력 +400', { melPow: 400 }, '#A33A2C'),
    crucible: BR('흰 불', '필살기 위력 +700', { finPow: 700 }, '#B8752F', '큰 집게', '근접 위력 +400', { melPow: 400 }, '#5A4A44'),
    surge: BR('식힌 포신', 'EN +50, 사거리 +1', { en: 50, rng: 1 }, '#4672A6', '달군 포신', '사격 위력 +350', { shoPow: 350 }, '#A33A2C'),
    redfox: BR('여우 발', '긴 총도 움직인 뒤에 쏜다', { light: 1 }, '#B8752F', '여우 눈', '사거리 +1, 명중 +8', { rng: 1, hit: 8 }, '#6A3A5A'),
    ibex: BR('초침', '명중 +12, 치명타 +8', { hit: 12, crit: 8 }, '#5A6A84', '분침', '이동 +1', { mv: 1 }, '#8A6A3A'),
    grizzly: BR('겨울 털', '장갑 +250', { arm: 250 }, '#5A4A3A', '봄 발톱', '근접 위력 +400', { melPow: 400 }, '#8E2F2F'),
    skua: BR('하나만 듣기', '필살기 위력 +700', { finPow: 700 }, '#8E2F2F', '셋 다 듣기', '탄 +100%, 명중 +8', { ammoP: 100, hit: 8 }, '#4A5A72'),
    sandpiper: BR('안감', 'HP +15%', { hpP: 15 }, '#8A5A6A', '시침핀', '사격 위력 +300', { shoPow: 300 }, '#3F6FA8'),
  };

  /* ───────── 합동 기술 ───────── */
  const J = (id, a, b, name, type, pow, max, lines) => ({ id, a, b, name, type, pow, max, lines });
  const JOINTS = [
    J('two_left', 'reed', 'echo', '남은 두 사람', 'melee', 5600, 3, ['에코: 왼쪽.', '리드: 봤어. 네가 말하기 전에.']),
    J('before_cold', 'echo', 'grant', '식기 전에, 둘이서', 'shoot', 5800, 8, ['에코: 열한 시 방향. 여섯 걸음.', '그랜트: 받아 적었습니다. 발사합니다.']),
    J('door_open', 'reed', 'grant', '문 열어 드리겠습니다', 'melee', 5500, 3, ['그랜트: 소위님, 앞만 보십시오.', '리드: 앞만 봅니다!']),
    J('stake_light', 'tally', 'gus', '말뚝에 불 켜기', 'melee', 6000, 2, ['탤리: 거스 아저씨, 열두 걸음 앞이요!', '거스: 거기 박으면 되겠구먼.']),
    J('same_wind', 'reed', 'chase', '모의전 재시합', 'melee', 5900, 3, ['체이스: 내가 먼저야.', '리드: 이번엔 같이.']),
    J('one_eye', 'iris', 'echo', '귀와 눈', 'shoot', 6000, 9, ['에코: 들려.', '아이리스: 보인다.']),
    J('leg_only', 'reed', 'iris', '열두 번째 다리', 'shoot', 5700, 7, ['아이리스: 다리만.', '리드: 넘어지면 내가 받을게.']),
    J('button_joy', 'ember', 'joy', '꿰매고 붙이고', 'shoot', 5400, 5, ['조이: 실은 제가 들게요!', '엠버: 그렇지. 팽팽하게.']),
    J('father_son', 'flint', 'gus', '4절', 'melee', 6200, 2, ['플린트: 노래 끝까지 불러. 듣고 있으니까.', '거스: 허리 펴고, 아들.']),
    J('new_stake', 'colt', 'reed', '대장이 하던 대로', 'melee', 5900, 2, ['콜트: 다들 준비된 거 맞죠?', '리드: 그거 내 말인데.']),
    J('water_light', 'tally', 'willow', '물 위의 불빛', 'shoot', 5800, 5, ['윌로우: 물을 뿌릴게요. 비춰요.', '탤리: 무지개는 계산에 없었어요!']),
    J('sail_king', 'cash', 'dash', '도망의 달인들', 'melee', 5700, 3, ['캐시: 도망치는 것처럼 보여야 돼.', '대시: 그건 자신 있습니다.']),
    J('old_young', 'newt', 'ember', '금방 끝난대', 'shoot', 5500, 5, ['뉴트: 금방 끝난대요!', '엠버: 누가 그러디. 고개 숙여.']),
    J('soup_king', 'basil', 'joy', '밥 먹고 약 먹고', 'melee', 5400, 2, ['바질: 식후 삼십 분이다.', '조이: 지금은 식전이에요!']),
    J('gate_ice', 'paige', 'lexi', '여닫이', 'melee', 6300, 2, ['페이지: 문을 엽니다. 3초입니다.', '렉시: 입장하십시오!']),
    J('sib', 'iris', 'kit', '누나 먼저', 'shoot', 6300, 9, ['키트: 내가 먼저 쏠 거야.', '아이리스: 같이 세. 하나, 둘.']),
    J('smith', 'lefty', 'colt', '달군 말뚝', 'melee', 6300, 2, ['레프티: 뜨거울 때 박아.', '콜트: 할아버지도 그렇게 말했어요!']),
    J('old_guard', 'magnus', 'sloane', '산과 시계', 'melee', 6300, 3, ['매그너스: 몇 시요.', '슬론: 지금입니다, 장군님.']),
    J('sky_well', 'skye', 'tally', '거꾸로 흐르는 물', 'shoot', 6100, 6, ['스카이: 가설이에요. 비추면 갈라져요.', '탤리: 몇 퍼센트?']),
  ];
  const bondOf = (save, a, b) => ((save.bond || {})[[a, b].sort().join('+')] || 0);
  // 둘 다 전장에 있고 인연이 10이면 무기 목록에 합동 기술이 붙는다
  function link(S, save) { for (const j of JOINTS) { const a = S.units.find(u => u.id === j.a && u.side === 'p'), b = S.units.find(u => u.id === j.b && u.side === 'p'); if (!a || !b || bondOf(save, j.a, j.b) < 10 || a.weapons.some(w => w.joint === j.id)) continue; const g = grow(save.ep), w = (u, m) => ({ id: 'j_' + j.id, name: j.name, type: j.type, pow: Math.round((j.pow + bondOf(save, j.a, j.b) * 8) * g), min: 1, max: j.max, acc: 25, will: 110, en: 25, fin: 'joint', fx: 'joint', joint: j.id, mate: m, withName: PILOTS[m.pilot].name, lines: j.lines, left: 0 }); a.weapons.push(w(a, b)); b.weapons.push(w(b, a)); } }

  /* ───────── 저장과 정비 ───────── */
  const FXK = ['a', 'b'];
  function gear(save, p, k) {
    const m = mechOf(p, k), eq = ((save.eq || {})[p] || []).map(i => ITEMS[i] && ITEMS[i].fx).filter(Boolean), br = (save.br || {})[p], b = br && BRANCH[m] && BRANCH[m][br], hab = {}; for (const h of habits(save, p)) hab[h.id] = h.lv;
    return { lv: Math.max((save.lv || {})[p] || 1, expect(k) - 1), up: (save.up || {})[p], fx: b ? [...eq, b.fx] : eq, hab, route: save.route || '', era: grow(k), color: b && b.color, quotes: quotes(p, k) };
  }
  const spent = up => Object.values(up || {}).reduce((s, v) => s + v * (v + 1) / 2, 0);
  // 화가 바뀔 때: 기체가 바뀌었거나 자리를 비운 사람의 부품과 물건을 돌려준다
  function settle(save, k) {
    const out = [], crew = crewAt(k, save); save.mk = save.mk || {}; save.up = save.up || {}; save.br = save.br || {}; save.eq = save.eq || {}; save.items = save.items || []; save.box = save.box || [];
    for (const p in CREW) { const here = crew.includes(p), m = here ? mechOf(p, k) : null, was = save.mk[p], n = spent(save.up[p]); if (here && was === m) continue; if (was && (n || save.br[p] || (save.eq[p] || []).length)) { if (n) save.parts += n; delete save.up[p]; delete save.br[p]; if (!here && save.eq[p]) { delete save.eq[p]; } out.push({ p, from: was, to: m, n }); } if (here) save.mk[p] = m; else delete save.mk[p]; }
    return out;
  }
  const newSave = reed => ({ v: 2, ep: 1, step: 'before', route: '', reed: reed || 'm', diff: 'normal', parts: 0, up: {}, br: {}, items: [], eq: {}, hab: {}, bond: {}, lv: {}, exp: {}, flags: {}, done: {}, dead: {}, mk: {}, pick: null });
  function migrate(s) { if (!s || !s.flags || !s.up) return null; if (s.v === 2) { if (!(s.ep === 'end' || order(s.ep) >= 1)) return null; return { ...newSave(s.reed), ...s }; } if (s.v === 1 && s.ep >= 1) return { ...newSave(s.reed), ...s, v: 2, ep: s.done && s.done[3] ? 4 : s.ep, step: s.done && s.done[3] ? 'before' : s.step || 'before' }; return null; }
  function give(save, id) { if (!ITEMS[id] || save.items.includes(id)) return false; save.items.push(id); return true; }
  // 전투가 끝난 뒤 버릇과 인연을 옮겨 적는다. 새로 자란 것을 돌려준다
  function keep(save, S) {
    const news = []; for (const p in S.habit || {}) { const was = Object.fromEntries(habits(save, p).map(h => [h.id, h.lv])), h = (save.hab[p] = save.hab[p] || {}); for (const k in S.habit[p]) h[k] = (h[k] || 0) + Math.min(9, S.habit[p][k]); for (const n of habits(save, p)) if (n.lv > (was[n.id] || 0)) news.push({ p, ...n }); }
    const pairs = []; for (const k in S.bonds || {}) { const a = save.bond[k] || 0, b = a + Math.min(6, S.bonds[k]); save.bond[k] = b; if (a < 10 && b >= 10) { const j = JOINTS.find(j => [j.a, j.b].sort().join('+') === k); if (j) pairs.push(j); } } return { news, pairs };
  }
  const build = (core, save, pilot, mech, o) => { const g = o.side === 'p' && CREW[pilot] ? gear(save, pilot, save.ep) : {}, q = { ...g, ...o }, u = core.mkUnit(PILOTS[pilot], MECHS[mech], { ...q, exp: o.side === 'p' ? save.exp[pilot] || 0 : 0, lv: o.side === 'p' ? g.lv || save.lv[pilot] || o.lv || 1 : o.lv }); u.color = q.color; u.quotes = q.quotes || PILOTS[pilot].quotes; if (o.name) u.name = o.name; for (const k of ['key', 'calm', 'soft', 'extra', 'hid', 'raidTo', 'linger', 'mv', 'who', 'quiet', 'face', 'noise', 'lock', 'nat', 'ward']) if (o[k] != null) u[k] = o[k]; if (o.hpK) u.hp = u.mhp = Math.round(u.mhp * o.hpK); if (o.unarm) u.weapons = []; return u; };

  Object.assign(D, { order, route, label, key, next, list, expect, era, grow, at, mechOf, crewAt, party, pickable, need, faceOf, stage, NAMES, quotes, DOWN, HABIT, STEP, habits, growing, ITEMS, BRANCH, JOINTS, link, bondOf, gear, spent, settle, newSave, migrate, give, keep, build, FACE, CREW, RIDE });
  if (node) module.exports = D; else root.Data = D;
})(typeof window !== 'undefined' ? window : globalThis);
