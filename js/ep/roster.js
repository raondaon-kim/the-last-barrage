// 사람과 기체의 명부: 화의 순서, 누가 언제 함께하는지, 무엇을 타는지, 나이에 따른 얼굴, 버릇, 물건, 갈래 개조, 합동 기술
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', D = node ? require('./data.js') : root.Data, T = node ? require('./script.js') : root.Script, LINES = node ? require('./lines.js') : root.Lines;
  const { PILOTS, MECHS } = D;

  /* ───────── 화의 순서 ───────── */
  const order = k => (typeof k === 'number' ? k : +String(k).replace(/\D/g, '')), route = k => (typeof k === 'string' && /^[wd]/.test(k) ? k[0] : '');
  const label = k => order(k) + '화', key = (n, r) => (n <= 30 ? n : (r || 'w') + n);
  const next = (k, r) => { const n = order(k) + 1; return n > 50 ? null : key(n, r); };
  const list = r => { const l = []; for (let i = 1; i <= 50; i++) if (i <= 30 || r) l.push(key(i, r)); return l; };
  const expect = k => 1 + Math.floor((order(k) - 1) * 0.6), income = n => Math.round((n - 1) * (8.5 + 0.02 * n)); // n번째 화를 시작할 때까지 모으는 부품. 통째 대전(tools/campaign.js)에서 잰 값
  const grow = k => 1 + 0.012 * (order(k) - 1), era = k => grow(k) * (1 + 0.004 * Math.max(0, order(k) - 3));
  // 적도 화가 갈수록 개조된다. 지켜야 할 사람과 물건, 손님 기체도 같은 만큼 튼튼해진다. 적은 무기와 운동성을 주로 올려, 더 아프게 때리지만 싸움이 길어지지는 않게 한다
  const FOE = { from: 3, step: { story: 0.14, normal: 0.7, hard: 0.85 }, trim: { // 화마다 재서 맞춘 값: 적의 개조를 몇 단 더하거나 뺀다 (tools/campaign.js로 잰 승률이 기준)
    4: { normal: 3, hard: 4 }, 7: { hard: 1 }, 8: { normal: 5, hard: 3 }, 11: { normal: 8, hard: 3 }, 12: { normal: 8, hard: 4 }, 13: { normal: 4, hard: 12 }, 15: { normal: 4, hard: 4 }, 16: { hard: -1 }, 18: { normal: 8 }, 22: { normal: 6 }, 23: { normal: 2, hard: -2 }, 30: { normal: -4, hard: -5 },
    10: { normal: 7, hard: 7 }, 20: { normal: 8, hard: 2 }, 28: { normal: 14, hard: 14 }, 6: { hard: 4 }, w31: { hard: -2 }, w32: { normal: -8, hard: -8 }, w33: { normal: 8, hard: 3 }, w34: { normal: 21, hard: 7 }, w36: { normal: 1, hard: -5 }, w37: { normal: 5, hard: 18 }, w38: { normal: 6, hard: 6 }, w39: { normal: 21, hard: 6 }, w40: { normal: 18, hard: 17 }, w41: { normal: -4, hard: -5 }, w42: { normal: 15, hard: 25 }, w43: { normal: 14, hard: 2 }, w44: { normal: -1, hard: 11 }, w45: { normal: -1, hard: -3 }, w47: { hard: -3 }, w48: { normal: -5, hard: -21 }, w49: { normal: 12, hard: 22 }, w50: { normal: 25, hard: 15 }, d31: { normal: 2, hard: -9 }, d32: { normal: 3, hard: -4 }, d33: { normal: 30, hard: 15 }, d34: { normal: 11, hard: -2 }, d36: { normal: 20, hard: 16 }, d37: { normal: 37, hard: 17 }, d38: { normal: 14, hard: 2 }, d41: { normal: 9, hard: 4 }, d42: { normal: 16, hard: 24 }, d44: { hard: 3 }, d45: { normal: 5, hard: -6 }, d46: { normal: 4, hard: -5 }, d47: { normal: 26, hard: 34 }, d48: { normal: -2, hard: -1 }, d49: { normal: 30, hard: 12 }, d50: { normal: 29, hard: 9 } } }, foeUp = (k, diff, side) => { const n = Math.max(0, Math.round((order(k) - FOE.from) * (FOE.step[diff] || FOE.step.normal)) + ((side === 'e' && (FOE.trim[k] || {})[diff]) || 0)), at = i => Math.floor((n + 3 - i) / 4), of = r => Math.round(n * r); return side === 'e' ? { wpn: of(0.4), hp: of(0.15), arm: of(0.15), mob: of(0.3) } : { wpn: at(0), hp: at(1), arm: at(2), mob: at(3) }; };
  // 화가 범위 안에 있나. '3-10', 'w31-w47', '20-' 처럼 적는다
  const at = (k, spec) => spec.split(',').some(s => { const [a, b] = s.trim().split('-'), ra = a && /^[wd]/.test(a) ? a[0] : '', rk = route(k), n = order(k); if (ra && ra !== rk) return false; return n >= order(a) && (b === undefined ? n === order(a) : b === '' ? true : n <= order(b)) && !(ra === '' && b && !/^[wd]/.test(b) && rk && order(b) > 30 && false); });

  /* ───────── 조종사 ───────── */
  const P = (id, name, s, spirits, sp) => { PILOTS[id] = { id, name, melee: s[0], shoot: s[1], def: s[2], hit: s[3], eva: s[4], skill: s[5], sp: sp || 45, spirits }; };
  PILOTS.reed.spirits = ['calm', 'aim', 'might', 'vow', 'again']; PILOTS.echo.spirits = ['wit', 'aim', 'vow', 'cheer', 'might']; PILOTS.grant.spirits = ['aim', 'guard', 'might', 'mend']; PILOTS.tally.spirits = ['guard', 'might', 'grit', 'cheer']; PILOTS.gus.spirits = ['guard', 'grit', 'might', 'vow']; PILOTS.chase.spirits = ['wit', 'dash', 'might', 'aim'];
  Object.assign(PILOTS.chase, { melee: 118, shoot: 116, def: 102, hit: 118, eva: 118, skill: 116, sp: 45 });
  P('iris', '아이리스', [100, 122, 98, 128, 108, 124], ['aim', 'calm', 'wit', 'might']);
  P('cash', '캐시', [104, 112, 98, 112, 116, 114], ['luck', 'dash', 'wit', 'mend']);
  P('paige', '페이지', [116, 108, 118, 106, 80, 110], ['guard', 'grit', 'mend', 'might']);
  P('willow', '윌로우', [106, 116, 112, 110, 82, 118], ['mend', 'guard', 'cheer', 'vow']);
  P('flint', '플린트', [120, 108, 104, 110, 108, 112], ['might', 'dash', 'grit', 'vow']);
  P('ember', '엠버', [108, 112, 108, 112, 98, 108], ['guard', 'aim', 'mend', 'might']);
  P('dash', '대시', [116, 106, 98, 112, 124, 112], ['dash', 'wit', 'calm', 'might']);
  P('joy', '조이', [100, 104, 106, 106, 100, 106], ['mend', 'cheer', 'guard', 'wit']);
  P('basil', '바질', [114, 106, 116, 104, 84, 104], ['mend', 'guard', 'cheer', 'grit']);
  P('newt', '뉴트', [106, 110, 104, 110, 104, 106], ['vow', 'aim', 'guard', 'might']);
  P('lexi', '렉시', [116, 108, 116, 108, 80, 106], ['grit', 'guard', 'vow', 'might']);
  P('lefty', '레프티', [120, 112, 118, 106, 78, 116], ['might', 'grit', 'mend', 'guard']);
  P('sunny', '서니', [112, 120, 104, 114, 96, 104], ['might', 'aim', 'calm', 'grit']);
  P('kit', '키트', [102, 122, 98, 126, 116, 120], ['aim', 'calm', 'wit', 'dash']);
  P('colt', '콜트', [122, 110, 114, 110, 88, 108], ['guard', 'might', 'grit', 'vow']);
  P('skye', '스카이', [104, 114, 108, 112, 88, 116], ['mend', 'aim', 'cheer', 'wit']);
  P('sloane', '슬론', [116, 112, 108, 120, 110, 122], ['aim', 'guard', 'wit', 'might']);
  P('magnus', '매그너스', [126, 114, 122, 116, 92, 126], ['might', 'grit', 'guard', 'cheer']);
  P('thorne', '쏜', [122, 118, 112, 118, 100, 118], ['might', 'aim', 'guard', 'grit']);
  P('quill', '퀼', [110, 114, 104, 118, 116, 118], ['aim', 'wit', 'calm', 'guard']);
  P('hunter', '헌터', [108, 110, 104, 110, 100, 104], ['aim', 'guard', 'vow']);
  // 맞은편
  P('cain', '케인', [126, 118, 116, 120, 112, 128], []);
  P('vet', '카르덴 고참병', [110, 110, 108, 114, 104, 110], []);
  P('ranger', '카르덴 저격병', [96, 116, 98, 122, 106, 114], []);
  P('nighter', '카르덴 야간병', [116, 112, 108, 116, 114, 114], []);
  P('commander', '카르덴 지휘관', [118, 114, 114, 116, 104, 118], []);
  P('auto', '스캐어크로', [106, 112, 106, 118, 96, 104], []);
  P('watch', '센트리', [108, 118, 114, 120, 80, 110], []);
  P('haven', '헤이븐 병사', [108, 110, 106, 112, 104, 108], []);
  P('guardman', '헤이븐 헌병', [114, 114, 110, 114, 106, 112], []);
  P('stern', '강경파 장교', [118, 118, 112, 118, 108, 116], []);
  P('raider', '도적', [106, 104, 100, 104, 104, 102], []);
  P('elder', '피난민', [100, 100, 104, 100, 90, 100], []);
  P('robot', '콜로서스', [118, 112, 118, 108, 80, 106], []);

  /* ───────── 기체 ───────── */
  const W = (id, name, type, pow, min, max, o) => ({ id, name, type, pow, min, max, ...o });
  const M = (id, name, s, img, weapons, o) => { MECHS[id] = { id, name, hp: s[0], arm: s[1], mob: s[2], en: s[3], mv: s[4], size: s[5] || 'M', img, weapons, ...o }; };
  const fin = (name, type, pow, min, max, id, fx, o) => W('fin', name, type, pow, min, max, { acc: 15, will: 110, en: 35, fin: id, fx, ...o });
  M('egret', '이그렛', [4600, 1020, 24, 110, 6], 'egret', [W('spear', '비크 랜스', 'melee', 2500, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '버스트 건', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('aimed', '에임 샷', 'shoot', 3000, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' }), fin('라인 브레이커', 'melee', 4600, 1, 2, 'fin_egret', 'show')]);
  M('egret_plough', '이그렛 (쟁기)', [4900, 1100, 18, 110, 5], 'egret', [W('plough', '플라우 크래시', 'melee', 2700, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '라이트 머신건', 'shoot', 2100, 1, 4, { acc: 8, ammo: 12, fx: 'gun' }), W('aimed', '에임 샷', 'shoot', 2800, 2, 5, { ammo: 5, heavy: 1, fx: 'log' }), fin('라인 브레이커', 'melee', 4600, 1, 2, 'fin_egret', 'show')]);
  M('egret2', '그레이트 이그렛', [5000, 1080, 26, 120, 6], 'egret2', [W('spear', '롱 랜스', 'melee', 2700, 1, 2, { acc: 12, fx: 'hit' }), W('gun', '버스트 건', 'shoot', 2300, 1, 5, { acc: 8, ammo: 16, fx: 'gun' }), W('aimed', '프리시전 샷', 'shoot', 3200, 2, 7, { acc: 12, ammo: 5, heavy: 1, fx: 'cannon' }), fin('라인 브레이커', 'melee', 4900, 1, 3, 'fin_great', 'show')]);
  M('blackheron', '블랙헤론', [5600, 1180, 18, 130, 5], 'blackheron', [W('ribs', '블레이드 러시', 'melee', 2800, 1, 2, { acc: 12, fx: 'hit' }), W('volley', '볼리 파이어', 'shoot', 2500, 1, 5, { acc: 10, ammo: 14, fx: 'gun' }), W('cannon', '숄더 캐논', 'shoot', 3300, 3, 7, { acc: 8, ammo: 6, heavy: 1, fx: 'cannon' }), fin('풀 어설트', 'shoot', 5200, 1, 5, 'fin_black', 'show')]);
  M('plover_last', '노란 플로버', [4700, 1050, 28, 110, 6], 'plover_reed', [W('kick', '로우 킥', 'melee', 2600, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '머신건', 'shoot', 2300, 1, 5, { acc: 8, ammo: 16, fx: 'gun' }), W('aimed', '에임 샷', 'shoot', 3100, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' }), W('fin', '라인 브레이커', 'melee', 5000, 1, 3, { acc: 20, will: 105, en: 30, fin: 'fin_plover', fx: 'line' })]);
  M('heron_echo', '헤론', [4400, 1020, 18, 120, 5], 'heron', [W('beak', '비크 스트라이크', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('short', '래피드 캐논', 'shoot', 2300, 2, 5, { acc: 10, ammo: 10, fx: 'cannon' }), W('rifle', '소나 캐논', 'shoot', 3200, 3, 8, { acc: 20, ammo: 8, heavy: 1, fx: 'cannon' }), fin('크로스 파이어', 'shoot', 4900, 2, 8, 'fin_heron', 'show')]);
  MECHS.heron.weapons.push(fin('트리플 버스트', 'shoot', 4700, 2, 7, 'fin_grant', 'show'));
  M('cormorant', '코모런트', [4500, 1000, 24, 110, 6], 'cormorant', [W('hook', '훅 비크', 'melee', 2700, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '버스트 건', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('dive', '다이브 샷', 'shoot', 2900, 2, 5, { ammo: 5, fx: 'gun' }), fin('퍼스트 스트라이크', 'melee', 4700, 1, 2, 'fin_cormo', 'show')]);
  M('frigate', '프리깃', [4400, 960, 32, 120, 7], 'frigate', [W('wing', '윙 슬래시', 'melee', 2800, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '에어 샷', 'shoot', 2300, 1, 5, { acc: 10, ammo: 14, fx: 'gun' }), W('lance', '글라이드 캐논', 'shoot', 3000, 2, 6, { ammo: 6, fx: 'cannon' }), fin('퍼스트 스트라이크', 'melee', 4900, 1, 3, 'fin_frigate', 'show')]);
  M('lynx', '링스', [3900, 940, 22, 100, 5], 'lynx', [W('claw', '클로 스트라이크', 'melee', 2100, 1, 1, { acc: 10, fx: 'hit' }), W('short', '래피드 샷', 'shoot', 2300, 2, 5, { acc: 15, ammo: 8, fx: 'gun' }), W('rifle', '스나이퍼 라이플', 'shoot', 3200, 3, 9, { acc: 25, ammo: 8, heavy: 1, fx: 'cannon' }), fin('원 샷 스나이프', 'shoot', 4800, 3, 9, 'fin_lynx', 'show', { acc: 40 })]);
  M('skimmer', '스키머', [4000, 920, 26, 110, 7], 'skimmer', [W('ram', '램 어택', 'melee', 2400, 1, 1, { acc: 8, fx: 'hit' }), W('gun', '사이드 머신건', 'shoot', 2200, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('mortar', '솔트 런처', 'shoot', 2600, 2, 5, { ammo: 6, fx: 'cannon' }), fin('브로드사이드', 'shoot', 4500, 1, 5, 'fin_skim', 'show')]);
  M('gatekeeper', '게이트키퍼', [8200, 1650, -10, 120, 4, 'L'], 'gatekeeper', [W('push', '실드 배시', 'melee', 2800, 1, 1, { acc: 10, fx: 'hit' }), W('throw', '볼트 스로우', 'shoot', 2300, 2, 4, { acc: 5, ammo: 8, fx: 'log' }), fin('게이트 슬램', 'melee', 5000, 1, 1, 'fin_gate', 'show', { en: 45 })]);
  M('wellspring', '웰스프링', [7600, 1450, -5, 140, 4, 'L'], 'wellspring', [W('trunk', '펌프 해머', 'melee', 2600, 1, 1, { acc: 10, fx: 'hit' }), W('jet', '워터 캐논', 'shoot', 2500, 1, 5, { acc: 15, en: 10, fx: 'water' }), fin('하이드로 버스트', 'shoot', 4800, 1, 5, 'fin_well', 'show', { en: 50 })]);
  M('icebreaker', '아이스브레이커', [8400, 1700, -5, 120, 5, 'L'], 'icebreaker', [W('prow', '헤비 램', 'melee', 3000, 1, 1, { acc: 8, fx: 'hit' }), W('chain', '앵커 체인', 'shoot', 2400, 1, 3, { acc: 8, ammo: 10, fx: 'log' }), fin('아이스 크러셔', 'melee', 5200, 1, 2, 'fin_ice', 'show', { en: 45 })]);
  M('crucible', '크루서블', [8000, 1600, -10, 130, 4, 'L'], 'crucible', [W('hammer', '헤비 해머', 'melee', 3000, 1, 1, { acc: 8, fx: 'hit' }), W('ladle', '멜트 샷', 'shoot', 2600, 1, 4, { acc: 5, en: 10, fx: 'log' }), fin('멜트다운', 'melee', 5200, 1, 1, 'fin_cruc', 'show', { en: 50 })]);
  M('surge', '서지', [7000, 1350, 5, 150, 5, 'L'], 'surge', [W('palm', '암 스매시', 'melee', 2600, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '라이트 캐논', 'shoot', 2500, 2, 6, { acc: 8, ammo: 12, fx: 'cannon' }), fin('오버로드', 'shoot', 5400, 2, 9, 'fin_surge', 'show', { en: 60 })]);
  M('sandpiper', '샌드파이퍼', [4300, 1000, 20, 100, 5], 'sandpiper', [W('peck', '숄더 태클', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '라이플', 'shoot', 2200, 1, 5, { acc: 8, ammo: 14, fx: 'gun' }), W('aimed', '스테디 샷', 'shoot', 2800, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' })]);
  M('sandpiper_ember', '샌드파이퍼', [4500, 1060, 20, 100, 5], 'sandpiper', [...MECHS.sandpiper.weapons, fin('커버 파이어', 'shoot', 4400, 1, 5, 'fin_ember', 'show')]);
  M('sandpiper_newt', '샌드파이퍼', [4600, 1080, 20, 100, 5], 'sandpiper', [...MECHS.sandpiper.weapons, fin('피니시 샷', 'shoot', 4400, 1, 4, 'fin_newt', 'show')]);
  M('kingfisher', '킹피셔', [3900, 920, 34, 110, 7], 'kingfisher', [W('lance', '비크 스러스트', 'melee', 2600, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '라이트 건', 'shoot', 2000, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), fin('러시 랜스', 'melee', 4600, 1, 3, 'fin_king', 'show')]);
  M('pelican', '펠리컨', [4800, 1050, 14, 120, 5], 'pelican', [W('jaw', '빅 바이트', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '플레어 건', 'shoot', 2000, 1, 4, { acc: 10, ammo: 12, fx: 'gun' }), fin('비크 크래시', 'melee', 4300, 1, 1, 'fin_peli', 'show')]);
  M('kettle', '케틀', [5400, 1300, 5, 110, 4], 'kettle', [W('ladle', '래들 스윙', 'melee', 2500, 1, 1, { acc: 10, fx: 'hit' }), W('soup', '핫 스플래시', 'shoot', 2200, 1, 3, { acc: 12, ammo: 10, fx: 'water' }), fin('케틀 드롭', 'melee', 4500, 1, 1, 'fin_kettle', 'show')]);
  M('stray', '스트레이', [4500, 1000, 22, 100, 6], 'stray', [W('bite', '스틸 팡', 'melee', 2600, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '올드 건', 'shoot', 2100, 1, 4, { acc: 3, ammo: 12, fx: 'gun' }), fin('스틸 팡 러시', 'melee', 4700, 1, 2, 'fin_stray', 'show')]);
  M('grizzly', '그리즐리', [7800, 1450, 5, 120, 5, 'L'], 'grizzly', [W('claw', '베어 클로', 'melee', 3000, 1, 1, { acc: 12, fx: 'hit' }), W('cannon', '숄더 캐논', 'shoot', 2800, 2, 6, { acc: 8, ammo: 8, fx: 'cannon' }), fin('그리즐리 차지', 'melee', 5000, 1, 2, 'fin_griz', 'show')]);
  M('ibex', '아이벡스', [4500, 1040, 26, 110, 6], 'ibex', [W('horn', '혼 태클', 'melee', 2600, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '마운틴 라이플', 'shoot', 2400, 2, 6, { acc: 14, ammo: 10, fx: 'gun' }), fin('싱크로 파이어', 'shoot', 4600, 1, 6, 'fin_ibex', 'show')]);
  M('howler', '하울러', [6200, 1200, 26, 130, 6], 'howler', [W('fang', '팡 바이트', 'melee', 2900, 1, 1, { acc: 15, fx: 'hit' }), W('battery', '백 캐논', 'shoot', 2800, 2, 7, { acc: 10, ammo: 10, fx: 'cannon' }), fin('하울링 러시', 'melee', 5000, 1, 3, 'fin_howl', 'show')]);
  M('redfox', '레드폭스', [4000, 940, 28, 100, 6], 'redfox', [W('pounce', '폭스 태클', 'melee', 2300, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '래피드 샷', 'shoot', 2300, 2, 5, { acc: 15, ammo: 10, fx: 'gun' }), W('rifle', '스나이퍼 라이플', 'shoot', 3100, 3, 8, { acc: 22, ammo: 8, heavy: 1, fx: 'cannon' }), fin('데드아이 샷', 'shoot', 4700, 3, 8, 'fin_fox', 'show', { acc: 35 })]);
  M('skua', '스쿠아', [5800, 1250, 10, 110, 5, 'L'], 'skua', [W('claw', '훅 클로', 'melee', 2900, 1, 1, { acc: 10, fx: 'hit' }), W('drum', '드럼 캐논', 'shoot', 2500, 1, 5, { acc: 6, ammo: 14, fx: 'gun' }), fin('풀 버스트', 'shoot', 4700, 1, 5, 'fin_skua', 'show')]);
  M('badger', '배저', [4000, 1050, 12, 100, 5], 'badger', [W('dig', '디그 클로', 'melee', 2500, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '트렌치 건', 'shoot', 2100, 1, 4, { acc: 6, ammo: 14, fx: 'gun' })]);
  M('wolverine', '울버린', [4300, 1080, 22, 100, 6], 'wolverine', [W('bite', '팡 바이트', 'melee', 2700, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '머신건', 'shoot', 2300, 1, 5, { acc: 8, ammo: 14, fx: 'gun' })]);
  // 30화 뒤에 나오는 후기형. cover: 옆 동료 대신 맞기, pack: 지원 공격을 더 하기, wary: 위험하면 방어하기, hunt: 약한 상대를 노리기 (규칙은 core.js)
  M('jackal2', '블랙 자칼', [3700, 910, 20, 110, 6], 'jackal2', [W('bite', '파워 바이트', 'melee', 2400, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '머신건', 'shoot', 2000, 1, 4, { acc: 6, ammo: 14, fx: 'gun' }), W('rocket', '로켓 샐보', 'shoot', 2700, 2, 5, { acc: 2, ammo: 4, fx: 'rocket' })], { pack: 1 });
  M('wolverine2', '아이언 울버린', [4900, 1180, 18, 110, 6], 'wolverine2', [W('bite', '아이언 클로', 'melee', 2800, 1, 1, { acc: 15, fx: 'hit' }), W('shock', '쇼크 캐논', 'shoot', 2500, 1, 4, { acc: 8, ammo: 12, fx: 'cannon' })], { cover: 1 });
  M('sandpiper2', '헤비 샌드파이퍼', [4900, 1120, 16, 110, 5], 'sandpiper2', [W('charge', '실드 차지', 'melee', 2600, 1, 1, { acc: 12, fx: 'hit' }), W('gun', '트윈 라이플', 'shoot', 2300, 1, 5, { acc: 8, ammo: 14, fx: 'gun' }), W('aimed', '스테디 샷', 'shoot', 2900, 2, 6, { ammo: 5, heavy: 1, fx: 'gun' })], { cover: 1, wary: 1 });
  M('cormorant2', '킹 코모런트', [4900, 1070, 30, 120, 7], 'cormorant2', [W('hook', '훅 비크', 'melee', 2800, 1, 1, { acc: 14, fx: 'hit' }), W('gun', '버스트 건', 'shoot', 2300, 1, 4, { acc: 8, ammo: 14, fx: 'gun' }), W('dive', '다이브 버스트', 'shoot', 3000, 1, 4, { acc: 10, ammo: 5, fx: 'dive' })], { hunt: 1 });
  // 어느 화부터 정규군의 몇 할이 후기형을 타나. 도적, 농부, 이름 있는 옛 동료는 헌 기체 그대로다
  const LATE = { jackal: 'jackal2', wolverine: 'wolverine2', sandpiper: 'sandpiper2', cormorant: 'cormorant2' }, LATE_AT = [[33, 0.3], [36, 0.4], [40, 0.55], [45, 0.75], [50, 1]], lateRate = n => n <= 30 ? 0 : LATE_AT.find(q => n <= q[0])[1];
  M('lynx_foe', '링스', [3300, 880, 18, 100, 4], 'lynx', [W('claw', '클로 스트라이크', 'melee', 1900, 1, 1, { acc: 8, fx: 'hit' }), W('rifle', '스나이퍼 라이플', 'shoot', 2700, 3, 8, { acc: 12, ammo: 10, fx: 'cannon' })]);
  M('scarecrow', '스캐어크로', [3400, 900, 14, 100, 5], 'scarecrow', [W('arm', '암 스윙', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '머신건', 'shoot', 2300, 1, 5, { acc: 12, ammo: 20, fx: 'gun' })]);
  M('marionette', '마리오네트', [9000, 1400, -5, 220, 5, 'L'], 'marionette', [W('slam', '더블 해머', 'melee', 2400, 1, 1, { acc: 8, fx: 'hit' }), W('gun', '개틀링', 'shoot', 1700, 1, 5, { acc: 8, ammo: 60, fx: 'gun' }), fin('쿼드 버스트', 'melee', 4200, 1, 3, 'fin_mario', 'show')]);
  M('sentry', '센트리', [6400, 1350, -10, 200, 3, 'L'], 'sentry', [W('gun', '오토 건', 'shoot', 2600, 1, 6, { acc: 14, ammo: 30, fx: 'gun' }), W('cannon', '센트리 캐논', 'shoot', 2900, 3, 8, { acc: 6, ammo: 10, heavy: 1, fx: 'cannon' })]);
  M('moth', '모스', [2400, 700, 34, 100, 8], 'moth', [W('drop', '봄 드롭', 'shoot', 2900, 1, 3, { acc: 5, ammo: 2, fx: 'cannon' })]);
  M('colossus', '이름 없는 콜로서스', [9000, 1500, -10, 120, 3, 'L'], 'colossus', [W('stone', '스톤 스매시', 'melee', 3000, 1, 1, { acc: 5, fx: 'hit' }), W('throw', '스톤 스로우', 'shoot', 2600, 2, 4, { ammo: 10, fx: 'log' })]);
  M('cutter', '카르덴 공병', [3600, 950, 5, 100, 4], 'badger', [W('drill', '락 드릴', 'melee', 2300, 1, 1, { acc: 8, fx: 'hit' }), W('gun', '트렌치 건', 'shoot', 1800, 1, 3, { acc: 5, ammo: 10, fx: 'gun' })]);
  // 스스로 움직이는 것과 서 있는 것: 지도 소품 그림을 쓴다
  const N = (id, name, hp, arm, mv, prop, o) => { MECHS[id] = { id, name, hp, arm, mob: 0, en: 0, mv, size: 'M', weapons: [], prop, mover: mv > 0, still: mv ? 0 : 1, ...o }; };
  N('cart', '곡식 수레', 4200, 750, 3, 'cart_grain'); N('watercart', '물수레', 3000, 600, 3, 'cart_water'); N('folk', '마을 사람들', 3000, 700, 3, 'folk'); N('truck', '블랭킷', 5200, 900, 4, 'truck'); N('train', '편지 열차', 12000, 1000, 4, 'train', { size: 'L' }); N('sled', '돛수레', 4000, 750, 5, 'sled'); N('stretcher', '들것', 2400, 600, 3, 'stretcher'); N('boat', '배', 5000, 850, 3, 'boat'); N('busload', '아이들 버스', 4200, 800, 4, 'bus'); N('ambulance', '구급차', 3600, 750, 5, 'ambulance'); N('breadcart', '빵 수레', 3600, 700, 3, 'cart_bread'); N('miner', '지뢰 찾는 사람들', 2600, 600, 2, 'folk');
  N('gate', '수문', 12000, 1300, 0, 'gate', { size: 'L' }); N('gun_big', '빅타이드', 26000, 1400, 0, 'bigtide', { size: 'L' }); N('pump', '펌프장', 9000, 1000, 0, 'pumphouse', { size: 'L' }); N('tower', '방송탑', 10000, 1000, 0, 'tower', { size: 'L' }); N('hall', '건물', 12000, 1000, 0, '', { size: 'L' }); N('bridge', '다리 기둥', 10000, 1200, 0, 'pier', { size: 'L' }); N('radar', '레이더', 9000, 950, 0, 'radar', { size: 'L' }); N('wellhead', '우물', 8000, 900, 0, 'wellhead', { size: 'M' }); N('school', '학교', 11000, 1000, 0, 'school', { size: 'L' }); N('cable', '전선 상자', 5200, 900, 0, 'cablebox', { size: 'M' }); N('tent', '병원 천막', 9000, 900, 0, 'tent', { size: 'L' }); N('depot', '보급 창고', 9000, 950, 0, 'depot', { size: 'L' });
  MECHS.house.prop = MECHS.granary.prop = '';

  /* ───────── 누가 언제 무엇을 타나 ───────── */
  const RIDE = { reed: [['1', 'plover_paint'], ['2-10', 'plover'], ['11-20', 'egret'], ['21-25', 'egret_plough'], ['26-30,w31-w38,d31-d32', 'egret2'], ['w39-w50', 'plover_last'], ['d33-d49', 'blackheron'], ['d50', 'plover_last']], echo: [['1-19', 'plover_radio'], ['20-', 'heron_echo']], grant: [['1-', 'heron']], tally: [['1-', 'beacon']], gus: [['1-', 'piledriver']], colt: [['1-', 'piledriver']], chase: [['1-21', 'cormorant'], ['22-', 'frigate']], iris: [['1-', 'lynx']], cash: [['1-', 'skimmer']], paige: [['1-', 'gatekeeper']], willow: [['1-', 'wellspring']], skye: [['1-', 'wellspring']], flint: [['1-', 'stray']], ember: [['1-', 'sandpiper_ember']], newt: [['1-', 'sandpiper_newt']], hunter: [['1-', 'sandpiper']], dash: [['1-', 'kingfisher']], joy: [['1-', 'pelican']], basil: [['1-', 'kettle']], lexi: [['1-', 'icebreaker']], lefty: [['1-', 'crucible']], sunny: [['1-', 'surge']], kit: [['1-', 'redfox']], sloane: [['1-', 'ibex']], magnus: [['1-', 'grizzly']], thorne: [['1-', 'skua']], quill: [['1-', 'cormorant']] };
  const mechOf = (p, k) => { const l = RIDE[p] || [['1-', 'sandpiper']]; const h = l.find(([s]) => at(k, s)); return (h || l[l.length - 1])[1]; };
  // 함께 다니는 때. 자리를 비우면 개조에 쓴 부품과 물건이 돌아온다 (docs/ARCS.md 4장)
  const CREW = { reed: '1-', echo: '1-', grant: '2-19', tally: '3-11,16,27-30,w31-w50,d31-d35', gus: '3-10,21-25', cash: '4-14,23,28-30,w31-w33,w41-w50,d31-d42', iris: '7-24,30,w31,w48-w50,d31-d34', willow: '6-10,24,w31-w40', paige: '8,25,29-30,w35-w50,d31-d44,d48-d50', chase: '11-15,20-22,27-30,d31-d49', dash: '12-19,29-30,w31-w50,d31-d45', newt: '13-19,26-30,w32-w50,d31-d50', ember: '13-19,28-30,w32-w50,d31-d50', joy: '14-19,26-30,w31-w50,d31-d47', basil: '11-19,28-30,w31-w50,d31-d44', flint: '25-30,w31-w50,d31-d42', colt: '27-30,w31-w50,d31-d46', lexi: 'w37-w50,d44-d50', lefty: 'w40-w50,d47-d50', sunny: 'w43-w50,d41-d48', kit: 'w46-w50,d35-d47', sloane: 'w34-w50,d41-d50', magnus: 'w34-w50', skye: 'w41-w50', hunter: 'w32-w50', thorne: 'w48-w50', quill: 'w49-w50' };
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
  const NAMES = { reed: '리드', echo: '에코', chase: '체이스', grant: '그랜트', ollie: '올리', tally: '탤리', amos: '에이머스', gus: '거스', colt: '콜트', libby: '리비', abby: '애비', aiden: '에이든', scout: '카르덴 정찰병', requis: '징발대장', iris: '아이리스', ember: '엠버', cash: '캐시', paige: '페이지', joy: '조이', flint: '플린트', dash: '대시', willow: '윌로우', skye: '스카이', kit: '키트', magnus: '매그너스', sloane: '슬론', lexi: '렉시', lefty: '레프티', thorne: '쏜', quill: '퀼', sunny: '서니', cain: '케인', miles: '마일스', waite: '웨이트', montrose: '몬트로즈', julian: '줄리언', stella: '스텔라', eden: '이든', newt: '뉴트', mason: '메이슨', coral: '코럴', gloria: '글로리아', hunter: '헌터', otto: '오토', trent: '트렌트', hugo: '휴고', abbott: '애벗', davy: '데이비', marta: '마르타', nora: '노라', bram: '브램', perry: '페리', chiefkid: '로완', bellkid: '종지기 아이', postlead: '초소장', postkid: '초소병', trooper: '카르덴 병사', mp: '헌병', raider: '아이 도적', mourner: '유족', tideman: '타이드포크 노인', hardliner: '강경파 장교', gunchief: '포대장', cadet: '훈련생', mother: '어머니', basil: '바질' };
  T.names(NAMES); T.ID['정찰병'] = 'scout';

  /* ───────── 리드의 말은 때에 따라 바뀐다 ───────── */
  const { Q, JOINT } = LINES; for (const id in PILOTS) PILOTS[id].quotes = Q[id] || {};
  const quotes = (p, k) => { if (p !== 'reed') return PILOTS[p] && PILOTS[p].quotes; const r = route(k), n = order(k); return r === 'w' ? Q.reedw : r === 'd' ? (n >= 48 ? Q.reedd9 : Q.reedd) : n >= 26 ? Q.reed4 : n >= 20 ? Q.reed3 : n >= 11 ? Q.reed2 : Q.reed; };
  // 쓰러졌을 때의 무전. 죽지는 않는다: 이름 있는 사람의 죽음은 이야기가 정한다
  const DOWN = Object.fromEntries(Object.entries(LINES.DOWN).map(([id, t]) => [id, `*${PILOTS[id].name}: ${t}`]));

  /* ───────── 버릇 ───────── */
  const HABIT = { shield: ['대신 막기', '', '', '쓰러질 공격을 옆에서 대신 막는다'], listen: ['소리 듣기', '', '', '더 잘 피한다'], close: ['근접전', '', '', '근접 피해가 오른다'], far: ['원거리 사격', '', '', '네 칸 밖에서 잘 맞힌다'], wait: ['매복', '', '', '움직이지 않으면 잘 맞히고 덜 다친다'], run: ['빠른 이동', '', '', '2단부터 한 칸 더 움직인다'], counter: ['반격', '', '', '반격이 세진다'], support: ['지원 공격', '', '', '지원 공격이 세진다'], finish: ['마무리', '', '', 'HP가 절반 아래인 적에게 피해가 커진다'], spare: ['부품 회수', '', '', '2단부터 적 둘을 멈춰 세울 때마다 부품을 하나 더 얻는다'], alone: ['단독 행동', '', '', '동료와 떨어져 있으면 덜 다친다'], last: ['끈기', '', '', '위급할 때 덜 다친다'] };
  const STEP = [8, 20, 40], lvOf = n => (n >= 40 ? 3 : n >= 20 ? 2 : n >= 8 ? 1 : 0);
  const habits = (save, p) => { const h = (save.hab || {})[p] || {}; return Object.keys(h).filter(k => HABIT[k] && lvOf(h[k])).sort((a, b) => h[b] - h[a]).slice(0, 3).map(k => ({ id: k, lv: lvOf(h[k]), n: h[k], name: HABIT[k][save.route === 'w' ? 1 : save.route === 'd' ? 2 : 0] || HABIT[k][0], desc: HABIT[k][3] })); };
  const growing = (save, p) => { const h = (save.hab || {})[p] || {}, top = habits(save, p).map(x => x.id); return Object.keys(h).filter(k => HABIT[k] && !top.includes(k) && h[k] >= 3).sort((a, b) => h[b] - h[a])[0]; };

  /* ───────── 물건 ───────── */
  const I = (id, name, desc, story, fx, icon) => ({ id, name, desc, story, fx, icon });
  const ITEMS = Object.fromEntries([
    I('door', '식당 문짝', '쓰러질 공격을 한 번 막고 떨어진다', '솔트필드 식당의 문짝. 리드의 기체를 고칠 때 장갑 대신 붙였다.', { save: 1 }, 'door'),
    I('blanket', '올리의 담요', '움직이지 않은 턴에는 적이 먼저 노리지 않는다', '올리가 솔트필드에 가져온 담요 47장 가운데 하나.', { quiet: 1, cutP: 3 }, 'blanket'),
    I('receipt', '징발 영수증', '적 둘을 물리칠 때마다 부품을 하나 더 얻는다', '카르덴 징발대가 곡식을 가져가며 주려던 영수증.', { parts: 1 }, 'paper'),
    I('shell', '소금 결정 부적', '회피 +5', '콜트가 마을 근처에서 주워 준 소금 결정.', { eva: 5 }, 'salt'),
    I('ledger', '캐시의 낡은 장부', 'SP +15', '캐시가 거래를 적던 장부. 맨 뒷장은 아무에게도 보여 주지 않는다.', { sp: 15 }, 'book'),
    I('basin', '대야', '턴마다 HP 4%를 되찾는다', '올드라이트에서 물을 나누어 줄 때 쓰던 대야.', { regen: 4 }, 'basin'),
    I('casing', '첫 탄피', '명중 +8', '아이리스가 처음 쏜 총알의 탄피.', { hit: 8 }, 'shell'),
    I('bell', '놋종', '투지 105에서 시작한다', '카르덴 마을 촌장이 약값 대신 준 종.', { will: 5 }, 'bell'),
    I('ticket', '벌금 고지서', '받는 피해 -6%', '둑 점검관 페이지가 올드라이트에 물린 벌금 고지서.', { cutP: 6 }, 'paper'),
    I('essay', '글짓기 "우리 대장"', '투지가 160까지 오른다', '도적 마을의 아이가 대장 플린트에 대해 쓴 글.', { maxWill: 10, will: 2 }, 'paper'),
    I('shoe', '신발 한 짝', '이동 +1', '포격당한 올드라이트에서 찾은 아이의 신발. 주인은 살아 있다.', { mv: 1 }, 'shoe'),
    I('medal', '훈장', '치명타 +12', '올드라이트 주민을 구한 공으로 받은 훈장.', { crit: 12 }, 'medal'),
    I('bolt', '다리 볼트', '장갑 +150', '휴고가 다리를 살리려고 미리 빼 둔 볼트.', { arm: 150 }, 'bolt'),
    I('button', '엠버가 단 단추', 'HP +12%', '엠버가 리드의 외투에 달아 준 단추.', { hpP: 12 }, 'button'),
    I('letter', '늦은 편지', '턴마다 SP +3', '편지 열차에서 나온 주인 없는 편지.', { spRegen: 3 }, 'letter'),
    I('flag', '하얀 천', '받는 피해 -8%, 피해 -4%', '라인포드 요새의 카르덴 사람들이 항복할 때 쓴 셔츠.', { cutP: 8, dmgP: -4 }, 'flag'),
    I('clapper', '종추', '필살기 위력 +500', '포격당한 벨모어의 종에서 떨어진 쇠추.', { finPow: 500 }, 'bell'),
    I('speech', '접힌 연설문', 'SP +20', '대시의 아버지 몬트로즈 의장이 쓴 연설문.', { sp: 20 }, 'paper'),
    I('menu', '그랜트의 식단표', '시작 투지 +5, HP +8%', '그랜트가 훈련생 47명의 식사를 적어 둔 수첩.', { will: 5, hpP: 8 }, 'book'),
    I('pan', '양은 냄비', '턴마다 EN 10을 더 채운다', '취사병 바질이 전선에서 쓰던 냄비.', { enRegen: 10 }, 'pan'),
    I('news', '세 번 접은 신문', '받는 피해 -5%, SP +10', '카르덴 고원에 34달째 비가 안 온다는 기사가 실린 신문.', { cutP: 5, sp: 10 }, 'paper'),
    I('duck', '오리 깃털', '회피 +8, 장갑 -80', '올드라이트 연못에 사는 오리의 깃털.', { eva: 8, arm: -80 }, 'feather'),
    I('mine', '녹슨 신관', '근접 위력 +250', '제대병 오토가 밭에서 찾아낸 지뢰의 신관.', { melPow: 250 }, 'bolt'),
    I('ticket2', '박람회 입장권', '경험치를 더 얻는다', '유족에게 받은 헤이븐포트 박람회 입장권.', { learn: 6 }, 'paper'),
    I('neon', '네온관 조각', '사격 위력 +200', '무인기가 부순 박람회 간판의 조각.', { shoPow: 200 }, 'bolt'),
    I('net', '낡은 그물', '이동 +1, 회피 +3', '물이 마른 포구 하버스엔드의 어부가 쓰던 그물.', { mv: 1, eva: 3 }, 'net'),
    I('scarf', '기념비의 분필', '치명타 +8, 명중 +5', '솔트필드 기념비의 이름을 따라 쓰던 분필.', { crit: 8, hit: 5 }, 'shell'),
    I('songbook', '거스의 노래책', '투지 170까지, 방어할 때 투지 +', '거스가 평생 부른 노래를 적은 책.', { maxWill: 20, hpP: 5 }, 'book'),
    I('cup', '찌그러진 컵', '턴마다 HP 6%를 되찾는다', '드라이웰 주민들이 우물가에서 함께 쓰던 컵.', { regen: 6 }, 'cup'),
    I('log', '등대 일지', '명중 +6, 안개 속에서 한 칸 더 본다', '올드라이트 등대지기들이 날마다 적은 일지.', { hit: 6, eye: 1 }, 'book'),
    I('calc', '메이슨의 계산식', '필살기 위력 +700', '이그렛을 설계한 메이슨이 남긴 계산식.', { finPow: 700 }, 'paper'),
    I('tape', '녹음 테이프', '필살기 위력 +400, 투지 +5', '솔트필드 포격 40분 전의 경고가 담긴 녹음테이프.', { finPow: 400, will: 5 }, 'tape'),
    I('script', '빨간 줄 대본', 'SP +25', '스텔라가 방송에서 전사자 이름을 읽을 때 쓴 대본.', { sp: 25 }, 'paper'),
    I('schedule', '집행 순서표', '명중 +6, 회피 +5', '매그너스 장군의 처형 순서표. 슬론이 탈출할 시각을 적어 두었다.', { hit: 6, eva: 5 }, 'paper'),
    I('ballot', '번진 투표용지', '받는 피해 -6%, HP +6%', '올드라이트 주민 투표에 쓴 투표용지.', { cutP: 6, hpP: 6 }, 'paper'),
    I('guide', '고쳐 쓴 해설문', '투지 +5, 장갑 +120', '렉시가 콜로서스에 대해 고쳐 쓴 해설문.', { will: 5, arm: 120 }, 'paper'),
    I('bean', '콩 통조림 뚜껑', '턴마다 HP 5%, SP +10', '소금 폭풍의 밤에 체이스와 나누어 먹은 통조림의 뚜껑.', { regen: 5, sp: 10 }, 'cup'),
    I('faucet', '별이 남은 꼭지', '턴마다 HP 7%를 되찾는다', '아이리스가 훈장을 녹여 만든 드라이웰의 수도꼭지.', { regen: 7 }, 'basin'),
    I('breech', '폐쇄기의 못', '필살기 위력 +600', '빅타이드를 쏘지 못하게 레프티가 빼낸 부품.', { finPow: 600 }, 'bolt'),
    I('stopkey', '빨간 단추', '받는 피해 -5%, 치명타 +10', '무인기를 멈추게 하는 비상 단추.', { cutP: 5, crit: 10 }, 'button'),
    I('candle1', '케이크 초', 'HP +10%, SP +10', '콜트와 노라의 결혼식 케이크에 꽂은 초.', { hpP: 10, sp: 10 }, 'loaf'),
    I('order44', '웨이트의 확인서', '투지 +6, 받는 피해 -5%', '웨이트가 경고를 무시했다고 인정한 확인서.', { will: 6, cutP: 5 }, 'paper'),
    I('calcsheet', '고친 계산표', '명중 +12', '마일스가 일부러 숫자 하나를 바꾼 포격 계산표.', { hit: 12 }, 'paper'),
    I('pawn', '휴고의 졸', '장갑 +200', '다리 기술자 휴고와 애벗이 두던 체스의 말.', { arm: 200 }, 'salt'),
    I('notice', '반송된 통지서', '명중 +8, 회피 +4', '잘못 보낸 전사 통지서. 병사는 살아서 돌아왔다.', { hit: 8, eva: 4 }, 'letter'),
    I('photo', '신문에 실린 사진', '투지 +10', '9일 작전이 성공한 다음 날 신문에 실린 리드의 사진.', { will: 10 }, 'paper'),
    I('oillamp', '등대의 심지', '장갑 +120, EN +15', '올드라이트 등대의 불을 끌 때 떼어 온 심지.', { arm: 120, en: 15 }, 'flask'),
    I('slip47', '담요 수령증', 'HP +12%', '다시 문을 연 솔트필드에서 콜트가 쓴 담요 수령증.', { hpP: 12 }, 'paper'),
    I('libcard', '도서 대출증', '명중 +6, 회피 +6', '두 나라에서 다 쓸 수 있는 도서 대출증.', { hit: 6, eva: 6 }, 'paper'),
    I('wcard', '물 배급표', '턴마다 HP 4%, EN 6', '드라이웰 주민이 물을 받을 때 내는 표.', { regen: 4, enRegen: 6 }, 'paper'),
    I('postlog', '초소 근무 일지', '받는 피해 -8%', '전쟁이 끝난 줄 모르고 싸운 초소의 근무 일지.', { cutP: 8 }, 'book'),
    I('report41', '한 장짜리 보고서', '사거리 +1', '8일 동안 전투가 없었다고 적은 보고서.', { rng: 1 }, 'paper'),
    I('bellrope', '플린트의 계급장', '장갑 +180', '플린트가 군대를 떠나며 떼어 놓은 대위 계급장.', { arm: 180 }, 'medal'),
    I('dollname', '무인기의 이름표', '회피 +10', '뉴트가 무인기에 붙여 주었던 이름표.', { eva: 10 }, 'flag'),
    I('trophy', '점검관 배지', '치명타 +12', '페이지가 떠나며 두고 간 둑 점검관 배지.', { crit: 12 }, 'medal'),
    I('resign', '한 줄짜리 사직서', '투지 +6, 회피 +6', '쏜이 리드에게 낸 사직서.', { will: 6, eva: 6 }, 'paper'),
    I('coltnote', '콜트의 수첩', '명중 +10, 치명타 +5', '콜트가 리드에게 배운 것을 적은 수첩.', { hit: 10, crit: 5 }, 'book'),
    I('empties', '의자 못', '지원 공격 한 번 더', '갯벌에서 다 같이 저녁을 먹은 의자에서 나온 못.', { sup: 1 }, 'bolt'),
    I('cups12', '물 잔', 'HP +8%, 장갑 +60', '케인의 부하 12명이 물을 나누어 마시던 잔.', { hpP: 8, arm: 60 }, 'cup'),
    I('letter31', '부치지 않은 편지', '명중 +8, 회피 +8', '체이스가 리드에게 쓰고 보내지 못한 편지.', { hit: 8, eva: 8 }, 'letter'),
    I('tape50', '레인의 테이프', '명중 +8, 회피 +8', '레인의 목소리가 담긴 솔트필드의 테이프.', { hit: 8, eva: 8 }, 'tape'),
    I('armband', '빈 완장', '받는 피해 -10%', '두 나라 어느 쪽도 아니라는 뜻으로 노맨스타운 사람들이 차는 완장.', { cutP: 10 }, 'flag'),
    I('loaf', '식은 빵', '턴마다 HP 5%, EN 5', '노맨스타운 사람들이 나누어 먹은 빵.', { regen: 5, enRegen: 5 }, 'loaf'),
    I('spade', '첫 삽', '근접 위력 +350, 진흙과 물에서도 잘 걷는다', '운하 공사의 첫날 윌로우가 쓴 삽.', { melPow: 350, sure: 1 }, 'spade'),
    I('ring', '볼트로 만든 반지', '지원 공격 한 번 더', '콜트가 트리티 브리지의 볼트로 만든 결혼반지.', { sup: 1 }, 'bolt'),
    I('seat', '사령관의 의자 못', '사거리 +1', '참모총장실 의자를 고치고 남은 못.', { rng: 1 }, 'bolt'),
    I('card', '이름 카드', '명중 +10, 받는 피해 -4%', '이름의 방에서 쓰는 전사자 확인 카드.', { hit: 10, cutP: 4 }, 'paper'),
    I('lens', '깨진 렌즈', '사격 위력 +300', '아이리스가 두고 간 저격총 렌즈.', { shoPow: 300 }, 'shell'),
    I('appleseed', '사과 씨앗', '턴마다 HP 8%를 되찾는다', '매그너스 장군이 국경 과수원에서 딴 사과의 씨.', { regen: 8 }, 'salt'),
    I('peel', '병에 담은 바닷물', 'HP +15%', '둑 바깥 바다에서 떠 온 바닷물.', { hpP: 15 }, 'cup'),
    I('chalk', '분필 동그라미', '투지 +8, 치명타 +8', '모의전에서 이긴 기체에 표시하던 분필.', { will: 8, crit: 8 }, 'shell'),
  ].map(i => [i.id, i]));

  /* ───────── 갈래 개조 ───────── */
  const BR = (a, ad, af, ac, b, bd, bf, bc) => ({ a: { name: a, desc: ad, fx: af, color: ac }, b: { name: b, desc: bd, fx: bf, color: bc } });
  const BRANCH = {
    plover: BR('다리 강화', '이동 +1, 근접 위력 +200', { mv: 1, melPow: 200 }, '#C9572E', '통신 강화', '사거리 +1, 명중 +6', { rng: 1, hit: 6 }, '#3F6FA8'),
    egret: BR('창 강화', '근접 위력 +350, 치명타 +10', { melPow: 350, crit: 10 }, '#B8452F', '이동 사격', '조준 사격도 움직인 뒤에 쏜다', { light: 1, shoPow: 100 }, '#3D6A8C'),
    egret_plough: BR('쟁기 강화', '근접 위력 +350, 장갑 +100', { melPow: 350, arm: 100 }, '#7A5A34', '수리 장치', '턴마다 HP 5%, 사격 위력 +150', { regen: 5, shoPow: 150 }, '#5E8A3E'),
    egret2: BR('기동 강화', '이동 +1, 회피 +6', { mv: 1, eva: 6 }, '#B8452F', '탐지 강화', '사거리 +1, 명중 +8', { rng: 1, hit: 8 }, '#3B4F86'),
    blackheron: BR('지휘 강화', '받는 피해 -8%, SP +15', { cutP: 8, sp: 15 }, '#4A4F78', '돌격 강화', '필살기 위력 +700, 근접 +250', { finPow: 700, melPow: 250 }, '#8E2F2F'),
    plover_last: BR('다리 강화', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#C9572E', '통신 강화', '명중 +10, 필살기 위력 +500', { hit: 10, finPow: 500 }, '#3F6FA8'),
    plover_radio: BR('안테나 추가', '명중 +8, SP +15', { hit: 8, sp: 15 }, '#3F6FA8', '탄약 추가', 'EN +40, 탄 +50%', { en: 40, ammoP: 50 }, '#8A6A3A'),
    heron: BR('짧은 포신', '장포도 움직인 뒤에 쏜다', { light: 1 }, '#7F3F2C', '긴 포신', '사거리 +1, 사격 위력 +200', { rng: 1, shoPow: 200 }, '#35557A'),
    heron_echo: BR('소리 조준', '명중 +12, 사거리 +1', { hit: 12, rng: 1 }, '#35557A', '이동 포격', '긴 포도 움직인 뒤에 쏜다', { light: 1 }, '#7F3F2C'),
    piledriver: BR('망치 강화', '근접 위력 +400', { melPow: 400 }, '#A8481F', '장갑 강화', '장갑 +200, HP +8%', { arm: 200, hpP: 8 }, '#4E6A45'),
    beacon: BR('팔 강화', '근접 위력 +350', { melPow: 350 }, '#B23B2A', '등불 강화', '사격 위력 +300, 명중 +8', { shoPow: 300, hit: 8 }, '#2F5F8A'),
    cormorant: BR('기동 강화', '이동 +1, 회피 +5', { mv: 1, eva: 5 }, '#2F6A5A', '갈고리 강화', '근접 위력 +300, 치명타 +10', { melPow: 300, crit: 10 }, '#8E2F2F'),
    frigate: BR('날개 강화', '근접 위력 +350, 치명타 +12', { melPow: 350, crit: 12 }, '#A33A2C', '비행 강화', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#4672A6'),
    lynx: BR('이동 저격', '긴 총도 움직인 뒤에 쏜다', { light: 1 }, '#5C6E4A', '조준경 강화', '사거리 +1, 치명타 +15', { rng: 1, crit: 15 }, '#7A3F2A'),
    skimmer: BR('돛 강화', '이동 +1, 회피 +6', { mv: 1, eva: 6 }, '#B8452F', '닻 강화', '장갑 +200, 근접 위력 +250', { arm: 200, melPow: 250 }, '#3C5870'),
    gatekeeper: BR('이중 장갑', '장갑 +250', { arm: 250 }, '#4A5A72', '팔 강화', '근접 위력 +400', { melPow: 400 }, '#9A4A24'),
    wellspring: BR('수리 장치', '턴마다 HP 6%', { regen: 6, hpP: 5 }, '#2F7A70', '워터 캐논 강화', '사격 위력 +350', { shoPow: 350 }, '#2F5F9A'),
    kingfisher: BR('기동 강화', '이동 +1, 회피 +8', { mv: 1, eva: 8 }, '#2F7F8E', '돌격 강화', '근접 위력 +400', { melPow: 400 }, '#B8452F'),
    pelican: BR('구호 물자 추가', '턴마다 HP 6%, SP +15', { regen: 6, sp: 15 }, '#C06A3A', '장갑 강화', '장갑 +200', { arm: 200 }, '#4E6A84'),
    kettle: BR('화력 강화', '근접 위력 +350', { melPow: 350 }, '#A8481F', '장갑 강화', '장갑 +200, HP +8%', { arm: 200, hpP: 8 }, '#3E4452'),
    stray: BR('다리 추가', '이동 +1', { mv: 1, eva: 4 }, '#7A6A3A', '이빨 강화', '근접 위력 +350', { melPow: 350 }, '#8E2F2F'),
    sandpiper_ember: BR('장갑 강화', 'HP +15%', { hpP: 15 }, '#8A5A6A', '소총 강화', '사격 위력 +300', { shoPow: 300 }, '#3F6FA8'),
    sandpiper_newt: BR('탄약 추가', '탄 +100%, 사격 위력 +150', { ammoP: 100, shoPow: 150 }, '#B8752F', '장갑 강화', '장갑 +200', { arm: 200 }, '#4A5A72'),
    icebreaker: BR('이중 장갑', '장갑 +250', { arm: 250 }, '#3C5870', '뱃머리 강화', '근접 위력 +400', { melPow: 400 }, '#A33A2C'),
    crucible: BR('용광로 강화', '필살기 위력 +700', { finPow: 700 }, '#B8752F', '망치 강화', '근접 위력 +400', { melPow: 400 }, '#5A4A44'),
    surge: BR('냉각 장치', 'EN +50, 사거리 +1', { en: 50, rng: 1 }, '#4672A6', '고열 사격', '사격 위력 +350', { shoPow: 350 }, '#A33A2C'),
    redfox: BR('이동 저격', '긴 총도 움직인 뒤에 쏜다', { light: 1 }, '#B8752F', '조준경 강화', '사거리 +1, 명중 +8', { rng: 1, hit: 8 }, '#6A3A5A'),
    ibex: BR('조준 강화', '명중 +12, 치명타 +8', { hit: 12, crit: 8 }, '#5A6A84', '기동 강화', '이동 +1', { mv: 1 }, '#8A6A3A'),
    grizzly: BR('장갑 강화', '장갑 +250', { arm: 250 }, '#5A4A3A', '발톱 강화', '근접 위력 +400', { melPow: 400 }, '#8E2F2F'),
    skua: BR('포격 강화', '필살기 위력 +700', { finPow: 700 }, '#8E2F2F', '탄약 추가', '탄 +100%, 명중 +8', { ammoP: 100, hit: 8 }, '#4A5A72'),
    sandpiper: BR('장갑 강화', 'HP +15%', { hpP: 15 }, '#8A5A6A', '소총 강화', '사격 위력 +300', { shoPow: 300 }, '#3F6FA8'),
  };

  /* ───────── 합동 기술 ───────── */
  const J = (id, a, b, type, pow, max) => ({ id, a, b, name: JOINT[id][0], type, pow, max, lines: JOINT[id].slice(1) });
  const JOINTS = [
    J('two_left', 'reed', 'echo', 'melee', 5600, 3),
    J('before_cold', 'echo', 'grant', 'shoot', 5800, 8),
    J('door_open', 'reed', 'grant', 'melee', 5500, 3),
    J('stake_light', 'tally', 'gus', 'melee', 6000, 2),
    J('same_wind', 'reed', 'chase', 'melee', 5900, 3),
    J('one_eye', 'iris', 'echo', 'shoot', 6000, 9),
    J('leg_only', 'reed', 'iris', 'shoot', 5700, 7),
    J('button_joy', 'ember', 'joy', 'shoot', 5400, 5),
    J('father_son', 'flint', 'gus', 'melee', 6200, 2),
    J('new_stake', 'colt', 'reed', 'melee', 5900, 2),
    J('water_light', 'tally', 'willow', 'shoot', 5800, 5),
    J('sail_king', 'cash', 'dash', 'melee', 5700, 3),
    J('old_young', 'newt', 'ember', 'shoot', 5500, 5),
    J('soup_king', 'basil', 'joy', 'melee', 5400, 2),
    J('gate_ice', 'paige', 'lexi', 'melee', 6300, 2),
    J('sib', 'iris', 'kit', 'shoot', 6300, 9),
    J('smith', 'lefty', 'colt', 'melee', 6300, 2),
    J('old_guard', 'magnus', 'sloane', 'melee', 6300, 3),
    J('sky_well', 'skye', 'tally', 'shoot', 6100, 6),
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
  const COST = [1, 2, 3, 5, 7], spent = up => Object.values(up || {}).reduce((s, v) => s + COST.slice(0, v).reduce((a, b) => a + b, 0), 0); // 단계마다 드는 부품

  // 화가 바뀔 때: 기체가 바뀌었거나 자리를 비운 사람의 부품과 물건을 돌려준다
  function settle(save, k) {
    const out = [], crew = crewAt(k, save); save.mk = save.mk || {}; save.up = save.up || {}; save.br = save.br || {}; save.eq = save.eq || {}; save.items = save.items || []; save.box = save.box || []; for (const q in save.done || {}) { const t = (root.Battles || {})[q]; if (t) for (const g of [t.gift, t.gift2]) if (g) give(save, g); } /* 지나온 화의 물건이 빠져 있으면 채운다 */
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

  Object.assign(D, { LATE, lateRate, COST, FOE, foeUp, order, route, label, key, next, list, expect, income, era, grow, at, mechOf, crewAt, party, pickable, need, faceOf, stage, NAMES, quotes, DOWN, HABIT, STEP, habits, growing, ITEMS, BRANCH, JOINTS, link, bondOf, gear, spent, settle, newSave, migrate, give, keep, build, FACE, CREW, RIDE });
  if (node) module.exports = D; else root.Data = D;
})(typeof window !== 'undefined' ? window : globalThis);
