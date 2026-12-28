// 조종사, 기체, 무기. 화면을 모른다
(function (root) {
  'use strict';
  const P = (id, name, melee, shoot, def, hit, eva, skill, sp, spirits, quotes) => ({ id, name, melee, shoot, def, hit, eva, skill, sp, spirits, quotes: quotes || {} });
  const PILOTS = {
    reed: P('reed', '리드', 108, 112, 98, 112, 112, 106, 45, ['calm', 'aim', 'might'], {
      atk: ['맞으면 미안!', '이거… 방아쇠 맞죠?', '쏩니다. 쏴도 되죠?'], fin: ['노란 선, 따라간다!'], hit: ['아, 문짝!', '괜찮아, 괜찮아. 안 괜찮아.'], miss: ['방금 거, 운이었어.'], kill: ['…이겼네. 이긴 거 맞지?'], low: ['에코, 나 아직 말하고 있지?'] }),
    echo: P('echo', '에코', 100, 108, 100, 116, 110, 110, 50, ['wit', 'aim', 'vow'], {
      atk: ['들렸어. 거기.', '송신.', '수신 확인 바람.'], hit: ['피격. 통신 이상 없음.'], miss: ['소리가 먼저 와.'], kill: ['응답 없음.'], low: ['조종간이 떨려. 손은 아니야.'], sup: ['리드, 고개 숙여.'] }),
    grant: P('grant', '그랜트', 110, 118, 110, 124, 100, 120, 45, ['aim', 'guard', 'might'], {
      atk: ['밥 식기 전에 끝냅니다.', '거리 확인. 발사합니다.'], hit: ['이 정도는 아침 식사 전입니다.'], miss: ['소위님, 지금입니다.'], kill: ['한 대 치웠습니다.'], low: ['아직 설거지가 남았습니다.'], sup: ['소위님, 제가 거듭니다.'] }),
    chase: P('chase', '체이스', 114, 114, 100, 112, 108, 110, 40, [], {
      atk: ['느려, 위트록.', '이건 시험에 안 나와.'], hit: ['야, 어제 빨았어!'], miss: ['어딜 봐. 안 그래?'], kill: ['다음.'] }),
    abby: P('abby', '애비', 100, 108, 96, 112, 98, 104, 40, [], { atk: ['코끼리도 이만하면 맞힌다.', '숨 참아. 금방 끝나.'], hit: ['우와, 파란색이네.'], miss: ['그거 조준한 거야?'], kill: ['내 점수.'] }),
    aiden: P('aiden', '에이든', 100, 102, 96, 104, 96, 98, 40, [], { atk: ['이거 편지에 쓸 거야!', '엄마 나 쏜다!'], hit: ['이건 편지에 안 써.'], miss: ['피했다! 봤어?'], kill: ['진짜 맞았어?'] }),
    tally: P('tally', '탤리', 116, 112, 108, 106, 82, 102, 45, ['guard', 'might', 'grit'], {
      atk: ['팔 길이 열두 걸음. 닿아요.', '무게 이백 톤. 피하세요, 진짜로.'], fin: ['쉰 해 만에 켜요. 눈 감으세요!'], hit: ['벽돌 네 장이요!', '바람 부는 날보다 덜 흔들려요.'], miss: ['계산에 있었어요.'], kill: ['하나 뺐어요.'], low: ['등대는 안 넘어져요. 안 넘어진다고요.'] }),
    gus: P('gus', '거스', 122, 112, 118, 108, 80, 112, 40, ['guard', 'grit', 'might'], {
      atk: ['박을 땐 한 번에 박아야지.', '물 들어오기 전에.'], fin: ['천 번째다. 허리 펴고!'], hit: ['둑은 더한 것도 맞아.'], miss: ['허허, 바람이 도왔네.'], kill: ['자네, 집에 가게.'], low: ['오래된 말뚝이 안 뽑히는 법이야.'] }),
    scout: P('scout', '카르덴 정찰병', 100, 100, 100, 106, 96, 100, 40, [], { atk: ['노란 놈부터.', '사격.'], hit: ['맞았다, 맞았어!'], miss: ['빗나갔다.'], kill: ['하나.'] }),
    gunner: P('gunner', '카르덴 포병', 108, 108, 106, 100, 82, 100, 40, [], { atk: ['장전 끝. 귀 막아.', '밀어붙여.'], hit: ['장갑이 버틴다.'], miss: ['바람이 세다.'], kill: ['치웠다.'] }),
    requis: P('requis', '징발관', 112, 112, 112, 106, 88, 112, 40, [], { atk: ['영수증은 써 드리겠소.', '비키시오. 곡식만 가져가면 되오.'], hit: ['이 기체도 나라 물건이오!'], miss: ['피했다고 적어 두시오.'], kill: ['유감이오. 진심으로.'] }),
    none: P('none', '', 0, 0, 100, 0, 0, 0, 0, []),
  };

  const W = (id, name, type, pow, min, max, o) => ({ id, name, type, pow, min, max, ...o });
  const MECHS = {
    // 1화 모의전용: 물감탄이라 위력이 고르다
    plover_paint: { id: 'plover_paint', name: '플로버', hp: 3600, arm: 900, mob: 20, en: 100, mv: 5, size: 'M', img: 'plover_plain', weapons: [
      W('kick', '정강이 차기', 'melee', 2200, 1, 1, { acc: 15, fx: 'hit' }), W('paint', '물감탄', 'shoot', 2000, 1, 4, { acc: 5, ammo: 14, fx: 'paint' }), W('aimpaint', '조준 물감탄', 'shoot', 2700, 2, 5, { acc: 0, ammo: 4, heavy: 1, fx: 'paint' })] },
    plover: { id: 'plover', name: '플로버', hp: 4300, arm: 980, mob: 20, en: 100, mv: 5, size: 'M', img: 'plover_reed', weapons: [
      W('kick', '정강이 차기', 'melee', 2300, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '훈련용 기관총', 'shoot', 2100, 1, 4, { acc: 5, ammo: 14, fx: 'gun' }), W('aimed', '조준 사격', 'shoot', 2900, 2, 5, { acc: 0, ammo: 4, heavy: 1, fx: 'gun' }),
      W('fin', '노란 선', 'melee', 4300, 1, 2, { acc: 15, will: 110, en: 35, fin: 'fin_plover', fx: 'line' })] },
    plover_radio: { id: 'plover_radio', name: '플로버 통신형', hp: 4000, arm: 950, mob: 20, en: 110, mv: 5, size: 'M', img: 'plover_echo', weapons: [
      W('kick', '정강이 차기', 'melee', 2200, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '훈련용 기관총', 'shoot', 2100, 1, 4, { acc: 5, ammo: 14, fx: 'gun' }), W('guide', '소리 유도 사격', 'shoot', 2700, 2, 6, { acc: 25, ammo: 5, heavy: 1, fx: 'gun' })] },
    heron: { id: 'heron', name: '헤론', hp: 4100, arm: 1000, mob: 14, en: 100, mv: 4, size: 'M', img: 'heron', weapons: [
      W('beak', '부리 찍기', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('rifle', '장포', 'shoot', 3000, 3, 7, { acc: 10, ammo: 8, heavy: 1, fx: 'cannon' }), W('short', '짧은 장전', 'shoot', 2100, 2, 5, { acc: 5, ammo: 8, fx: 'cannon' })] },
    piledriver: { id: 'piledriver', name: '파일드라이버', hp: 7200, arm: 1500, mob: -5, en: 100, mv: 4, size: 'L', img: 'piledriver', weapons: [
      W('fist', '흙 묻은 주먹', 'melee', 2700, 1, 1, { acc: 10, fx: 'hit' }), W('log', '통나무 던지기', 'shoot', 2400, 2, 4, { acc: 5, ammo: 5, fx: 'log' }), W('fin', '천 번째 말뚝', 'melee', 5000, 1, 1, { acc: 10, will: 110, en: 40, fin: 'fin_pile', fx: 'pile' })] },
    beacon: { id: 'beacon', name: '비컨', hp: 7800, arm: 1550, mob: -10, en: 120, mv: 4, size: 'L', img: 'beacon', weapons: [
      W('palm', '손바닥 밀기', 'melee', 2800, 1, 1, { acc: 10, fx: 'hit' }), W('lamp', '눈부신 등불', 'shoot', 2300, 2, 5, { acc: 20, en: 10, fx: 'light' }), W('fin', '첫 불', 'shoot', 4800, 1, 5, { acc: 20, will: 115, en: 50, fin: 'fin_beacon', fx: 'light' })] },
    jackal: { id: 'jackal', name: '자칼', hp: 3300, arm: 850, mob: 15, en: 100, mv: 5, size: 'M', img: 'jackal', weapons: [
      W('bite', '물어뜯기', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '턱밑 기관총', 'shoot', 1900, 1, 4, { acc: 5, ammo: 12, fx: 'gun' })] },
    boar: { id: 'boar', name: '보어', hp: 5400, arm: 1200, mob: -5, en: 100, mv: 4, size: 'L', img: 'boar', weapons: [
      W('tusk', '엄니 받기', 'melee', 2900, 1, 1, { acc: 10, fx: 'hit' }), W('mortar', '박격포', 'shoot', 2600, 3, 6, { acc: -5, ammo: 6, heavy: 1, fx: 'cannon' })] },
    boar_boss: { id: 'boar_boss', name: '보어 징발형', hp: 11000, arm: 1300, mob: 0, en: 120, mv: 4, size: 'L', img: 'boar', weapons: [
      W('tusk', '엄니 받기', 'melee', 3200, 1, 1, { acc: 15, fx: 'hit' }), W('mortar', '박격포', 'shoot', 2900, 2, 6, { acc: 5, ammo: 8, fx: 'cannon' })] },
    house: { id: 'house', name: '소금 창고', hp: 6000, arm: 700, mob: 0, en: 0, mv: 0, size: 'L', still: 1, weapons: [] },
    granary: { id: 'granary', name: '곡식 창고', hp: 8000, arm: 800, mob: 0, en: 0, mv: 0, size: 'L', still: 1, weapons: [] },
    foot: { id: 'foot', name: '', hp: 100, arm: 0, mob: 0, en: 0, mv: 4, size: 'S', foot: 1, weapons: [] },
  };

  const say = (who, text, face) => ({ t: 'say', who, text, face });
  const radio = (name, text) => ({ t: 'say', name, text, radio: true });
  const banner = (text, sub) => ({ t: 'banner', text, sub });

  // 한글 수: 27 → 스물일곱 (사람, 이랑을 셀 때)
  function hangul(n) {
    const one = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉'], ten = ['', '열', '스물', '서른', '마흔', '쉰', '예순', '일흔', '여든', '아흔'];
    if (n <= 0) return '영'; if (n >= 100) return '백' + (n % 100 ? ' ' + hangul(n % 100) : ''); if (n === 20) return '스무'; return ten[Math.floor(n / 10)] + one[n % 10];
  }

  // 사람 손이 가는 부대 상태: 화와 화 사이에 이어진다
  const newSave = reed => ({ v: 1, ep: 1, reed: reed || 'm', diff: 'normal', parts: 0, up: {}, lv: {}, exp: {}, flags: {}, done: {} });
  function build(core, save, pilot, mech, o) {
    return core.mkUnit(PILOTS[pilot], MECHS[mech], { ...o, lv: o.side === 'p' ? (save.lv[pilot] || 1) : o.lv, exp: save.exp[pilot] || 0, up: o.side === 'p' ? save.up[pilot] : o.up });
  }

  const api = { PILOTS, MECHS, say, radio, banner, hangul, newSave, build };
  if (typeof module !== 'undefined') module.exports = api; else root.Data = api;
})(typeof window !== 'undefined' ? window : globalThis);
