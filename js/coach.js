// 조작 안내: 1화에서 지금 할 일을 한두 문장으로 알려 준다. 누르는 것을 막지 않고, 시킨 일을 하면 스스로 다음으로 넘어간다
// 1화는 통신실의 레인이 알려 주고, 포격이 시작되면 에코가 이어받는다. 필살기처럼 나중에 처음 나오는 것은 그때 한 번만 알려 준다
(function (root) {
  'use strict';
  const { el, esc, calm, Settings, saveSettings, Snd } = root.UI, KEY = 'lastbarrage.coach';
  let done = {}, box = null, cur = null, ep = 0, tiles = [], spot = '', last = 0, was = {}, born = 0;
  const near = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y), mine = S => S.units.filter(u => u.side === 'p' && !u.gone && u.hp > 0);
  const eul = n => n + ((n.charCodeAt(n.length - 1) - 0xac00) % 28 ? '을' : '를');
  const free = (S, x, y) => x >= 0 && y >= 0 && x < S.w && y < S.h && !S.units.some(u => !u.gone && u.hp > 0 && u.x === x && u.y === y);
  const zone = s => s.marks.filter(m => m.kind === 'zone'), line = s => s.marks.filter(m => m.kind === 'line' && !m.dead), bad = s => new Set(s.marks.filter(m => m.kind === 'shell').map(m => m.x + ',' + m.y));
  const far = (s, ok) => { const L = (s.reach || []).filter(ok).sort((a, b) => a.y - b.y || a.c - b.c); return L.slice(0, 1); };
  // t 제목, p 글, on 지금 보일 때인가, off 다 배웠는가, tile 반짝일 칸, hi 반짝일 단추
  const A = s => s.ep === 1 && s.phase !== 'B' && !s.hold, Z = s => s.ep === 1 && s.phase === 'B' && !s.hold, other = s => mine(s.S).find(u => !u.acted), first = s => mine(s.S).find(u => u.acted);
  const L = [
    { id: 'pick', t: '기체 고르기', on: s => A(s) && s.mode === 'idle', off: s => !!s.sel, p: () => '리드, 네 기체를 눌러 봐. 발밑에 <b>노란 고리</b>가 있으면 우리 편이야.', tile: s => mine(s.S).filter(u => u.id === 'reed') },
    { id: 'move', t: '움직이기', on: s => A(s) && s.mode === 'move', off: s => mine(s.S).some(u => u.moved), p: () => '<b>파란 칸</b>은 갈 수 있는 곳이야. 반짝이는 칸을 눌러. 노란 선 바로 옆에 서야 감점이 없어.', tile: s => far(s, c => zone(s).some(z => near(z, c) <= 1)) },
    { id: 'wait', t: '차례 끝내기', on: s => A(s) && s.mode === 'menu' && !s.targets, off: s => !!first(s), p: () => '아직 적이 멀어. <b>대기</b>를 누르면 이 기체의 차례가 끝나. 잘못 갔으면 <b>되돌리기</b>를 눌러.', hi: '.cmd [data-c="wait"]' },
    { id: 'pair', t: '엄호 사격 준비', on: s => A(s) && !!first(s) && !!other(s) && (s.mode === 'idle' || s.mode === 'move' || s.mode === 'menu'), off: s => s.S.turn > 2 || !!was.pair && s.S.turn > 1,
      p: s => s.sel && near(first(s), other(s)) === 1 ? '좋아, 바로 옆에 붙었어. 이제 <b>대기</b>를 누르면 돼. 다음부터 붙어서 싸우면 같이 쏠 거야.' : `이제 ${eul(esc(other(s).name))} ${esc(first(s).name)} <b>바로 옆 칸</b>에 세워. 붙어 있으면 한 사람이 공격할 때 다른 사람도 같이 쏴. 이게 <b>지원 공격</b>, 엄호 사격이야.`,
      tile: s => { const f = first(s), o = other(s); if (s.mode === 'idle') return [o]; if (near(f, o) === 1) return []; const N = [[0, -1], [-1, 0], [1, 0], [0, 1]].map(([x, y]) => ({ x: f.x + x, y: f.y + y })).filter(c => free(s.S, c.x, c.y)); return s.reach ? N.filter(c => s.reach.some(r => r.x === c.x && r.y === c.y)) : N; }, hi: '.cmd [data-c="wait"]' },
    { id: 'resp', t: '공격받을 때', on: s => A(s) && s.resp, off: s => was.resp && !s.resp, p: () => '적이 쏜다! <b>반격</b>은 맞받아 공격하기, <b>방어</b>는 피해 절반, <b>회피</b>는 맞을 확률 절반이야. HP가 적으면 방어나 회피를 골라.' },
    { id: 'atk', t: '공격하기', on: s => A(s) && s.mode === 'menu' && s.targets > 0, off: s => s.fore, p: () => '적이 사거리 안에 있어. <b>공격</b>을 누르고 빨간 칸의 적을 골라.', hi: '.cmd [data-c="atk"]' },
    { id: 'fore', t: '공격 창 보기', on: s => A(s) && s.fore && !s.sup, off: s => was.fore && !s.fore, p: () => '왼쪽은 네 공격, 오른쪽은 상대의 반격이야. 위에서 <b>무기</b>를 바꿀 수 있어. 지금은 옆에 우리 편이 없어서 <b>지원 공격</b>이 없어.', hi: '.fore2 .go' },
    { id: 'sup', t: '지원 공격', on: s => A(s) && s.fore && s.sup, off: s => was.sup && !s.fore, p: s => `<b>지원 공격: ${esc(s.sup)}</b> 줄이 보이지? 옆에 있는 ${esc(s.sup)}도 같이 쏜다는 뜻이야. 맞을 확률과 피해를 보고 <b>공격</b>을 눌러.`, hi: '.fore2 .go, .fore2 .fc-s' },
    { id: 'info', t: '적의 사거리 보기', on: s => A(s) && s.mode === 'idle' && s.S.turn >= 2 && !first(s), off: s => s.danger, p: () => '적을 누르면 그 적의 <b>공격이 닿는 칸</b>이 빨갛게 보여. 들어가도 되는지 먼저 확인해.', tile: s => s.S.units.filter(u => u.side === 'e' && !u.gone && u.hp > 0).sort((a, b) => b.y - a.y).slice(0, 1), ok: 1 },
    { id: 'spirit', t: '정신', on: s => A(s) && s.mode === 'menu' && s.S.turn >= 2, off: s => s.deep, p: () => '<b>정신</b>은 SP를 써서 잠깐 강해지는 명령이야. 써도 차례가 끝나지 않으니까 공격하기 전에 써.', hi: '.cmd [data-c="sp"]', ok: 1 },
    { id: 'end', t: '턴 마치기', on: s => A(s) && s.mode === 'idle' && s.S.turn >= 2 && !!first(s) && !!other(s), off: s => s.S.turn > 4, p: () => '모두 움직이면 턴이 저절로 끝나. 남은 기체를 안 움직이려면 위쪽의 <b>턴 마치기</b>를 눌러.', hi: '.top .end', ok: 1 },
    { id: 'shell', who: '에코', t: '포격 피하기', on: s => Z(s) && (s.mode === 'idle' || s.mode === 'move'), off: s => s.S.flags.k > 1, p: s => s.mode === 'move' ? '반짝이는 칸으로 가! <b>노란 선 위</b>에서 빨간 원이 없는 칸이야!' : '<b>빨간 원</b>은 포탄이 떨어질 칸이야! 턴을 마치기 전에 둘 다 <b>노란 선 위</b>로 올라가야 해!', tile: s => s.mode === 'move' ? far(s, c => line(s).some(z => z.x === c.x && z.y === c.y) && !bad(s).has(c.x + ',' + c.y)) : mine(s.S).filter(u => !u.acted) },
    { id: 'top', who: '에코', t: '훈련장 탈출', on: s => Z(s) && s.mode === 'idle' && s.S.flags.k > 1, off: s => s.S.flags.k > 3, p: () => '우리 둘 다 <b>맨 위 칸</b>까지 가면 살 수 있어! 아래쪽부터 포탄이 따라오니까 계속 위로 달려!', ok: 1 },
    { id: 'fin', once: 1, who: '도움말', t: '필살기', on: s => s.ep !== 1 && s.fore && s.fin, off: s => was.fin && !s.fore, p: () => '별이 붙은 무기는 <b>필살기</b>입니다. 투지가 110이 되면 쓸 수 있습니다. 투지는 싸울수록 오릅니다.', ok: 1 },
    { id: 'joint', once: 1, who: '도움말', t: '합동 기술', on: s => s.ep !== 1 && s.fore && s.joint, off: s => was.joint && !s.fore, p: () => '인연이 깊은 두 사람이 세 칸 안에 있으면 <b>합동 기술</b>을 쓸 수 있습니다. 두 사람이 함께 공격합니다.', ok: 1 },
  ];
  const kept = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const keep = id => { try { localStorage.setItem(KEY, JSON.stringify({ ...kept(), [id]: 1 })); } catch (e) { /* 저장을 못 쓰는 환경 */ } };
  function finish(l) { done[l.id] = 1; if (l.once) keep(l.id); }
  function hide() { cur = null; tiles = []; if (spot) document.querySelectorAll('.coachhi').forEach(b => b.classList.remove('coachhi')); spot = ''; if (box) { const b = box; box = null; b.classList.add('out'); setTimeout(() => b.remove(), 160); } }
  function show(l, s, dom) {
    const fresh = !box; if (fresh) { box = el('div', 'coach'); dom.box.append(box); box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation(); Snd.play('click'); if (b.classList.contains('ko')) { if (cur) finish(cur); hide(); } else { Settings.guide = 'off'; saveSettings(); hide(); } }); }
    const who = l.who || '레인', html = `<div class="co-h">${who === '도움말' ? '' : '<svg viewBox="0 0 34 20" aria-hidden="true"><path d="M1 10h5l3-7 4 14 4-12 3 8 3-3h10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>'}<span>${who}</span><b>${l.t}</b></div><p>${l.p(s)}</p><div class="co-b"><button class="no">안내 끄기</button><button class="ko">알겠어</button></div>`.replace('알겠어<', who === '도움말' ? '확인<' : '알겠어<');
    if (box.dataset.html !== html) { box.dataset.html = html; box.innerHTML = html; if (!fresh || cur !== l) { box.classList.remove('in'); void box.offsetWidth; } box.classList.add('in'); if (cur !== l) { born = performance.now(); if (who !== '도움말') Snd.play('radio'); } }
    cur = l; tiles = l.tile ? l.tile(s) : []; const q = l.hi || ''; document.querySelectorAll('.coachhi').forEach(b => { if (!q || !b.matches(q)) b.classList.remove('coachhi'); }); if (q) document.querySelectorAll(q).forEach(b => b.classList.add('coachhi')); spot = q; seat(dom, s);
  }
  // 목표 판, 명령 창, 공격 창과 겹치지 않는 자리를 고른다. 반짝이는 칸도 가리지 않는다
  function seat(dom, s) {
    const R = [...dom.box.querySelectorAll('.goal, .top > *, .cmd.on, .fore2.on, .resp, .toast, .card.on')].map(n => n.getBoundingClientRect()).filter(r => r.width), T = tiles.slice(0, 4).map(t => { const [x, y] = s.screen(t.x, t.y), k = s.zoom; return { left: x - 40 * k, right: x + 40 * k, top: y - 90 * k, bottom: y + 32 * k }; }), w = box.offsetWidth, h = box.offsetHeight, W = innerWidth, H = innerHeight, g = dom.goal.getBoundingClientRect(), topY = dom.box.querySelector('.top').getBoundingClientRect().bottom + 10, hit = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const P = [[(W - w) / 2, 14], [Math.max(14, Math.min(W - w - 14, g.right + 12)), 14], [14, g.bottom + 10], [(W - w) / 2, g.bottom + 10], [W - w - 14, topY], [(W - w) / 2, H - h - 18], [14, H - h - 18], [W - w - 14, H - h - 18]].filter(([x, y]) => x >= 4 && y >= 4 && x + w <= W - 4 && y + h <= H - 4), bad2 = ([x, y]) => { const r = { left: x, right: x + w, top: y, bottom: y + h }; const area = q => hit(r, q) ? (Math.min(r.right, q.right) - Math.max(r.left, q.left)) * (Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top)) : 0; return R.reduce((n, q) => n + area(q) * 8, 0) + T.reduce((n, q) => n + area(q), 0); };
    if (box.dataset.at) { const old = box.dataset.at.split(',').map(Number); if (P.length && !bad2(old) && old[2] === W) return; } const best = P.map(p => [bad2(p), p]).sort((a, b) => a[0] - b[0])[0]; const [x, y] = best ? best[1] : [(W - w) / 2, H - h - 8]; box.style.left = Math.round(x) + 'px'; box.style.top = Math.round(y) + 'px'; box.dataset.at = [x, y, W].join(',');
  }
  root.Coach = {
    get done() { return done; },
    start(k, d) { hide(); ep = k; done = { ...d }; was = {}; const o = kept(); for (const l of L) if (l.once && o[l.id]) done[l.id] = 1; },
    stop() { hide(); ep = 0; },
    // 전투 화면이 그려질 때마다 부른다. 0.12초마다 한 번만 살핀다
    tick(get, dom) {
      const t = performance.now(); if (!ep || t - last < 120) return; last = t; if (Settings.guide === 'off') { if (box) hide(); return; } const s = get(); if (!s) { if (box) hide(); return; }
      for (const l of L) if (!done[l.id] && l.off(s) && (was[l.id] || !l.once)) finish(l);
      if (s.resp) was.resp = 1; if (s.fore) { was.fore = 1; if (s.sup) was.sup = 1; if (s.fin) was.fin = 1; if (s.joint) was.joint = 1; }
      const l = L.find(q => !done[q.id] && q.on(s)); if (!l) { if (box) hide(); return; } was[l.id] = 1; show(l, s, dom);
    },
    // 지도 위의 반짝이는 칸
    draw(g, TW, TH) {
      if (!tiles.length || !box) return; const k = calm() ? 0.5 : 0.5 + 0.5 * Math.sin(performance.now() / 170); for (const t of tiles) { const o = 3 + k * 6, x0 = t.x * TW - o, y0 = t.y * TH - o, x1 = (t.x + 1) * TW + o, y1 = (t.y + 1) * TH + o, q = 22; g.fillStyle = `rgba(255,214,90,${0.12 + k * 0.2})`; g.fillRect(t.x * TW + 2, t.y * TH + 2, TW - 4, TH - 4); g.lineCap = 'butt'; g.lineJoin = 'miter'; for (const [w, c] of [[10, '#26242e'], [5, '#FFD65A']]) { g.lineWidth = w; g.strokeStyle = c; g.beginPath(); for (const [x, y, a, b] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) { g.moveTo(x + a * q, y); g.lineTo(x, y); g.lineTo(x, y + b * q); } g.stroke(); } }
    },
    get tiles() { return tiles; }, get now() { return cur && cur.id; }, get done() { return done; },
    // 설정에서 언제든 다시 볼 수 있는 전투 방법
    HELP: [
      ['움직이기', '내 기체를 누르면 갈 수 있는 칸이 파랗게 보입니다. 움직인 뒤에도 되돌리기로 원래 자리에 돌아갈 수 있습니다.'],
      ['공격', '빨간 칸의 적을 고르면 맞을 확률과 피해가 먼저 나옵니다. 무기마다 사거리와 남은 탄이 다릅니다. 무거운 대포는 움직인 뒤에 쏠 수 없습니다.'],
      ['지원 공격 (엄호 사격)', '공격하는 기체의 위, 아래, 왼쪽, 오른쪽 칸에 우리 편이 있으면 함께 공격합니다. 한 사람이 한 턴에 한 번 도울 수 있습니다.'],
      ['공격받을 때', '반격은 맞받아 공격합니다. 방어는 피해를 절반으로 줄입니다. 회피는 맞을 확률을 절반으로 줄입니다.'],
      ['정신', 'SP를 써서 잠깐 강해집니다. 써도 차례가 끝나지 않습니다. 필중은 반드시 맞고, 열혈은 피해가 1.5배입니다.'],
      ['투지와 필살기', '투지는 때리고 맞고 적을 쓰러뜨리면 오릅니다. 투지가 110이 되면 별이 붙은 필살기를 쓸 수 있습니다.'],
      ['인연과 합동 기술', '붙어서 함께 싸우면 인연이 쌓입니다. 인연이 10이 되면 세 칸 안에서 두 사람이 함께 쓰는 합동 기술이 생깁니다.'],
      ['지형', '상자, 소금 더미, 구덩이, 보리밭, 숲에 서면 덜 맞습니다. 얕은 물과 진흙에서는 더 잘 맞습니다.'],
      ['31화부터 나오는 강한 적', '아이언 울버린과 헤비 샌드파이퍼는 옆에 있는 적이 쓰러질 공격을 한 턴에 한 번 대신 맞습니다. HP가 절반 아래인 적은 한 턴에 한 번 방어하기도 합니다. 공격하기 전에 창에 표시됩니다.'],
      ['적 지휘관의 정신', '적 지휘관은 다음 차례에 쓸 정신을 머리 위에 미리 알립니다. 필중은 공격이 반드시 맞고, 철벽은 받는 피해가 절반이 됩니다. 알린 다음에 우리 차례가 한 번 있으니 그때 대비하면 됩니다.'],
      ['적의 사거리', '적을 누르면 그 적이 움직여서 공격할 수 있는 칸이 모두 보입니다.'],
    ],
  };
})(window);
