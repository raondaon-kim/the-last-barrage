// 조종사, 기체, 무기. 화면을 모른다
(function (root) {
  'use strict';
  const P = (id, name, melee, shoot, def, hit, eva, skill, sp, spirits, quotes) => ({ id, name, melee, shoot, def, hit, eva, skill, sp, spirits, quotes: quotes || {} });
  const PILOTS = {
    reed: P('reed', '리드', 108, 112, 98, 112, 112, 106, 45, ['calm', 'aim', 'might']),
    echo: P('echo', '에코', 100, 108, 100, 116, 110, 110, 50, ['wit', 'aim', 'vow']),
    grant: P('grant', '그랜트', 110, 118, 110, 124, 100, 120, 45, ['aim', 'guard', 'might']),
    chase: P('chase', '체이스', 114, 114, 100, 112, 108, 110, 40, []),
    abby: P('abby', '애비', 100, 108, 96, 112, 98, 104, 40, []),
    aiden: P('aiden', '에이든', 100, 102, 96, 104, 96, 98, 40, []),
    tally: P('tally', '탤리', 116, 112, 108, 106, 82, 102, 45, ['guard', 'might', 'grit']),
    gus: P('gus', '거스', 122, 112, 118, 108, 80, 112, 40, ['guard', 'grit', 'might']),
    scout: P('scout', '카르덴 정찰병', 100, 100, 100, 106, 96, 100, 40, []),
    gunner: P('gunner', '카르덴 포병', 108, 108, 106, 100, 82, 100, 40, []),
    requis: P('requis', '징발대장', 112, 112, 112, 106, 88, 112, 40, []),
    none: P('none', '', 0, 0, 100, 0, 0, 0, 0, []),
  };

  const W = (id, name, type, pow, min, max, o) => ({ id, name, type, pow, min, max, ...o });
  const MECHS = {
    // 1화 모의전용: 물감탄이라 위력이 고르다
    plover_paint: { id: 'plover_paint', name: '플로버', hp: 3600, arm: 900, mob: 20, en: 100, mv: 5, size: 'M', img: 'plover_plain', weapons: [
      W('kick', '로우 킥', 'melee', 2200, 1, 1, { acc: 15, fx: 'hit' }), W('paint', '페인트 샷', 'shoot', 2000, 1, 4, { acc: 5, ammo: 14, fx: 'paint' }), W('aimpaint', '페인트 스나이프', 'shoot', 2700, 2, 5, { acc: 0, ammo: 4, heavy: 1, fx: 'paint' })] },
    plover: { id: 'plover', name: '플로버', hp: 4300, arm: 980, mob: 20, en: 100, mv: 5, size: 'M', img: 'plover_reed', weapons: [
      W('kick', '로우 킥', 'melee', 2300, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '머신건', 'shoot', 2100, 1, 4, { acc: 5, ammo: 14, fx: 'gun' }), W('aimed', '에임 샷', 'shoot', 2900, 2, 5, { acc: 0, ammo: 4, heavy: 1, fx: 'gun' }),
      W('fin', '라인 브레이커', 'melee', 4300, 1, 2, { acc: 15, will: 110, en: 35, fin: 'fin_plover', fx: 'line' })] },
    plover_radio: { id: 'plover_radio', name: '플로버 통신형', hp: 4000, arm: 950, mob: 20, en: 110, mv: 5, size: 'M', img: 'plover_echo', weapons: [
      W('kick', '로우 킥', 'melee', 2200, 1, 1, { acc: 15, fx: 'hit' }), W('gun', '머신건', 'shoot', 2100, 1, 4, { acc: 5, ammo: 14, fx: 'gun' }), W('guide', '소나 샷', 'shoot', 2700, 2, 6, { acc: 25, ammo: 5, heavy: 1, fx: 'gun' })] },
    heron: { id: 'heron', name: '헤론', hp: 4100, arm: 1000, mob: 14, en: 100, mv: 4, size: 'M', img: 'heron', weapons: [
      W('beak', '비크 스트라이크', 'melee', 2300, 1, 1, { acc: 10, fx: 'hit' }), W('rifle', '롱 캐논', 'shoot', 3000, 3, 7, { acc: 10, ammo: 8, heavy: 1, fx: 'cannon' }), W('short', '래피드 캐논', 'shoot', 2100, 2, 5, { acc: 5, ammo: 8, fx: 'cannon' })] },
    piledriver: { id: 'piledriver', name: '파일드라이버', hp: 7200, arm: 1500, mob: -5, en: 100, mv: 4, size: 'L', img: 'piledriver', weapons: [
      W('fist', '아이언 피스트', 'melee', 2700, 1, 1, { acc: 10, fx: 'hit' }), W('log', '팀버 스로우', 'shoot', 2400, 2, 4, { acc: 5, ammo: 5, fx: 'log' }), W('fin', '파일 벙커', 'melee', 5000, 1, 1, { acc: 10, will: 110, en: 40, fin: 'fin_pile', fx: 'pile' })] },
    beacon: { id: 'beacon', name: '비컨', hp: 7800, arm: 1550, mob: -10, en: 120, mv: 4, size: 'L', img: 'beacon', weapons: [
      W('palm', '팜 스트라이크', 'melee', 2800, 1, 1, { acc: 10, fx: 'hit' }), W('lamp', '서치 빔', 'shoot', 2300, 2, 5, { acc: 20, en: 10, fx: 'light' }), W('fin', '비컨 버스트', 'shoot', 4800, 1, 5, { acc: 20, will: 115, en: 50, fin: 'fin_beacon', fx: 'light' })] },
    jackal: { id: 'jackal', name: '자칼', hp: 3300, arm: 850, mob: 15, en: 100, mv: 5, size: 'M', img: 'jackal', weapons: [
      W('bite', '파워 바이트', 'melee', 2200, 1, 1, { acc: 10, fx: 'hit' }), W('gun', '머신건', 'shoot', 1900, 1, 4, { acc: 5, ammo: 12, fx: 'gun' })] },
    boar: { id: 'boar', name: '보어', hp: 5400, arm: 1200, mob: -5, en: 100, mv: 4, size: 'L', img: 'boar', weapons: [
      W('tusk', '터스크 차지', 'melee', 2900, 1, 1, { acc: 10, fx: 'hit' }), W('mortar', '봄 런처', 'shoot', 2600, 3, 6, { acc: -5, ammo: 6, heavy: 1, fx: 'cannon' })] },
    boar_boss: { id: 'boar_boss', name: '보어 징발형', hp: 11000, arm: 1300, mob: 0, en: 120, mv: 4, size: 'L', img: 'boar', weapons: [
      W('tusk', '터스크 차지', 'melee', 3200, 1, 1, { acc: 15, fx: 'hit' }), W('mortar', '봄 런처', 'shoot', 2900, 2, 6, { acc: 5, ammo: 8, fx: 'cannon' })] },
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
