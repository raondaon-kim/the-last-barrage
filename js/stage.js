// 이야기 재생기: 화면 가득 무대, 아래에 대화창. 그림 한 장으로 끝내지 않고 무대, 컷, 서류, 손으로 하는 장면을 섞는다
(function (root) {
  'use strict';
  const { $, el, esc, Press, wait, rest, reveal, img, pic, ahead, Snd, calm } = root.UI, D = root.Data, HAS = Object.fromEntries(Object.entries(root.Assets).map(([k, v]) => [k, new Set(v)]));
  const NAMES = D.NAMES;
  // 밤 장면: 사람 그림도 어둡게 맞춘다. 앞쪽에 울타리나 말뚝이 지나가는 배경도 여기서 정한다
  const NIGHT = new Set('pump_house library_fire field_kitchen studio radar ep2_bed name_office oldlight_dark dam_storm parliament_night twelve_cups buttons hq_dawn archive ledger_night dam_wall_night expo barracks_night advance museum_plover snow_square fort_night expo_corner sentry_wall floating_boat elevator valley_map valley_bare trench_rain salt_night gallows blueprint hut_storm truck_night basement tape map_room giants_rest highcrown'.split(' ')); // 밤이나 어두운 실내로 그린 배경
  const FORE = { after_dust: 'posts', truck_night: 'posts', salt_night: 'posts', oldlight: 'fence', oldlight_spring: 'fence', oldlight_bare: 'fence', rise: 'fence', harvest_carts: 'fence', salt_road: 'posts', plough_egret: 'fence', flags_field: 'fence', duck_pond: 'fence', scarecrow_line: 'fence' };
  let save, box, scene, col, castBox, over, bgNow, castNow = {}, later = false, past = [], lastBg = '';
  // 얼굴은 그 화의 나이에 맞춘다. 그 나이의 표정이 없으면 같은 나이의 보통 얼굴, 그것도 없으면 젊은 얼굴을 쓴다
  const MOB = { gunner: 'scout', vet: 'trooper', ranger: 'trooper', nighter: 'trooper', commander: 'gunchief', haven: 'cadet', guardman: 'mp', stern: 'hardliner', elder: 'mother' }, BLANK = new Set(['auto', 'watch', 'robot', 'none']);
  const portrait = (who, f) => { who = MOB[who] || who; if (!who || BLANK.has(who)) return ''; const a = D.faceOf(who, later ? 'later' : save.ep, save), y = who === 'reed' ? 'reed_' + save.reed : who; for (const n of f ? [a + '_' + f, a, y + '_' + f, y] : [a, y]) if (HAS.bust.has(n)) return n; return ''; };

  function open(sv) {
    save = sv; later = false; box = el('div', 'stage'); box.innerHTML = '<div class="scene"><div class="bgs"></div><div class="fore"></div><div class="cast"></div><div class="over"></div><canvas class="wave" width="640" height="120" hidden></canvas></div><div class="book"><div class="thread"></div><div class="col" aria-live="polite"></div><div class="foot"><button class="pastb">지난 대화</button><button class="autob">자동</button><button class="skip">건너뛰기</button></div><i class="next"></i></div>'; past = [];
    $('#game').replaceChildren(box); scene = box.querySelector('.scene'); col = box.querySelector('.col'); castBox = box.querySelector('.cast'); over = box.querySelector('.over'); castNow = {}; bgNow = null;
    box.addEventListener('click', e => { if (!e.target.closest('button,.hand')) Press.fire(); }); box.querySelector('.autob').classList.toggle('on', root.UI.Settings.read === 'auto'); box.querySelector('.autob').onclick = () => { Snd.play('click'); Press.auto(root.UI.Settings.read !== 'auto'); }; box.querySelector('.pastb').onclick = showPast; box.addEventListener('wheel', e => { if (e.deltaY < 0 && !box.querySelector('.past') && !e.target.closest('.hand, .paper, .asks')) showPast(); }, { passive: true });
    if (!calm()) box.addEventListener('pointermove', e => { const r = scene.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5; scene.style.setProperty('--mx', x.toFixed(3)); });
    return box;
  }

  function setBg(b) {
    const wrap = box.querySelector('.bgs'), old = bgNow; if (b.keep && old) { bgNow.classList.add('kept'); return bgNow; }
    const d = el('div', 'bg'), [x0, y0, s0, x1, y1, s1] = b.pan || [0, 0, 1.08, 0, 0, 1.02]; d.style.setProperty('--from', `translate(${x0}%,${y0}%) scale(${s0})`); d.style.setProperty('--to', `translate(${x1}%,${y1}%) scale(${s1})`);
    if (b.bg === 'white') d.classList.add('white'); else if (!HAS.scene.has(b.bg)) d.classList.add('blankbg'); else { const i = el('img'); i.src = `assets/scene/${b.bg}.webp`; i.alt = ''; i.onerror = () => i.remove(); d.append(i); }
    if (b.dusk) d.classList.add('dusk'); if (b.night && !NIGHT.has(b.bg)) d.classList.add('darken'); /* 낮에 그린 배경을 밤으로 */ if (b.slow) d.classList.add('slow');
    if (!old || b.bg !== lastBg) scene.querySelectorAll('.placecap').forEach(x => x.remove()); lastBg = b.bg; wrap.append(d); bgNow = d; if (old) setTimeout(() => old.remove(), 340);
    scene.classList.toggle('night', NIGHT.has(b.bg) || !!b.night); d.classList.toggle('rainy', !!b.rain); d.classList.toggle('snowy', !!b.snow); scene.classList.remove('dark');
    const f = box.querySelector('.fore'), k = FORE[b.bg]; f.className = 'fore' + (k ? ' on' : ''); f.style.backgroundImage = k ? `url(assets/prop/${k}.webp)` : 'none';
    clearOver(); return d;
  }
  function clearOver() { over.replaceChildren(); over.className = 'over'; }
  function setCast(list) {
    const want = new Set(list.map(c => c[0])); for (const w in castNow) if (!want.has(w)) { const e = castNow[w]; e.classList.add('gone'); setTimeout(() => e.remove(), 180); delete castNow[w]; }
    for (const [who, f, side] of list) { let e = castNow[who]; if (!e) { e = el('div', 'fig in'); e.append(el('img')); e.firstChild.alt = NAMES[who] || ''; castBox.append(e); castNow[who] = e; } e.dataset.side = side; e.classList.toggle('edge', who === 'chase'); const src = portrait(who, f); e.hidden = !src; if (src) e.firstChild.src = `assets/bust/${src}.webp`; }
    if (list.length) clearOver(); scene.classList.toggle('two', list.length > 1); scene.classList.toggle('three', list.length > 2);
  }
  function speak(who, f) { for (const w in castNow) castNow[w].classList.toggle('dim', !!who && w !== who); const src = who && castNow[who] && portrait(who, f); if (src) castNow[who].firstChild.src = `assets/bust/${src}.webp`; }

  // 지난 대화를 다시 본다. 대화창에는 지금 한 마디만 남기 때문이다
  function keep() { const n = col.querySelector('.ln.now:not(.st):not(.ask)'); if (!n || n.kept) return; n.kept = true; const b = n.querySelector('b'), i = b && b.querySelector('i'), name = b ? b.textContent.slice(0, b.textContent.length - (i ? i.textContent.length : 0)) : '', t = n.textContent.slice(b ? b.textContent.length : 0).trim(); if (t) past.push([name, t]); }
  function showPast() {
    if (!past.length || box.querySelector('.past')) return; if (root.UI.Settings.read === 'auto') Press.auto(false); Snd.play('page'); const d = el('div', 'past hand', `<h3>지난 대화</h3>${past.map(([n, t]) => (n ? `<p><b>${esc(n)}</b><span>${esc(t)}</span></p>` : `<p class="n"><b></b><span>${esc(t)}</span></p>`)).join('')}`), x = el('button', 'act', '닫기'), shut = e => { e.stopPropagation(); removeEventListener('keydown', key, true); d.remove(); }, key = e => { if (['Escape', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); shut(e); } };
    x.onclick = shut; d.append(x); d.addEventListener('wheel', e => e.stopPropagation()); addEventListener('keydown', key, true); box.append(d); d.scrollTop = d.scrollHeight;
  }

  function line(cls, html) { keep(); const e = el('div', 'ln ' + cls, html); col.querySelectorAll('.now').forEach(n => n.classList.remove('now')); e.classList.add('now'); col.append(e); col.scrollTop = col.scrollHeight; return e; }
  // 글이 조금씩 나타난다. 누르면 바로 다 나온다
  function type(e, text) { const p = reveal(e, text); col.scrollTop = col.scrollHeight; return p; }

  async function bulletin(b) {
    clearOver(); setCast([]); const d = el('div', 'bulletin', `<div class="bl-in"><div class="bl-k">${save && save.route === 'w' ? '라디오 방송' : save && save.route === 'd' ? '사령부 발표' : '군 발표'}</div><div class="bl-d">${esc(b.date)}</div><div class="bl-t"></div>${b.foot ? `<div class="bl-f">${esc(b.foot)}</div>` : ''}</div>`); box.append(d); box.classList.add('lit'); Snd.play('radio');
    await reveal(d.querySelector('.bl-t'), b.bulletin, 1.6); d.classList.add('full'); await Press.wait(); d.classList.add('out'); box.classList.remove('lit'); setTimeout(() => d.remove(), 230);
  }

  const DOC = {
    roster: () => `<h4>통신 당번표</h4><p class="sub">솔트필드 훈련장 · 4월 9일</p><table><tr><td>00:00 ~ 04:00</td><td>로건 소위</td></tr><tr class="hot"><td>04:00 ~ 08:00</td><td>리드 위트록 소위 <i class="hw lane">레인</i></td></tr><tr><td>08:00 ~ 12:00</td><td>아침 점호 후 배정</td></tr></table><p class="sub">당번을 바꿀 때는 그랜트 상사에게 신고할 것.</p>`,
    slip: s => `<h4>수송 전표 제2207호</h4><p>보내는 곳: 헤이븐포트 제3보급창<br>받는 곳: 솔트필드 훈련장</p><table><tr><td>담요</td><td class="n">47</td></tr><tr><td>아침 식사</td><td class="n">47</td></tr><tr><td>소금 1포대</td><td class="s">그쪽에 많은 줄 압니다만 규정입니다</td></tr></table><p class="sign">수령 확인 <u>${s ? '<i class="hw forty">47</i>' : ''}</u></p>`,
    receipt: () => '<h4>영수증</h4><p class="sub">카르덴 고원 제3징발대</p><table><tr><td>곡식</td><td class="n">40자루</td></tr><tr><td>수령</td><td class="hw2">받지 못함</td></tr></table><p class="hw2 big">반드시 갚겠음</p>',
  };
  // 자유 서류: 종류마다 종이가 다르다. 줄 앞의 표시로 표, 손글씨, 작은 글, 강조를 가린다
  const KIND = { paper: '', order: '명령서', ledger: '장부', letter: '', newspaper: '', card: '', map: '', log: '', poster: '', notebook: '', radio: '통신 기록', wire: '전보', verdict: '', menu: '', plan: '', tag: '' };
  function free(b) {
    const cell = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/~~(.+?)~~/g, '<s>$1</s>'); let h = b.title ? `<h4>${cell(b.title)}</h4>` : '', tab = [];
    const flush = () => { if (tab.length) { h += `<table>${tab.map(([c, hot]) => `<tr${hot ? ' class="hot"' : ''}>${c.map((x, i) => `<td${i && /^[\d,.+\-]+[^ ]{0,3}$/.test(x) ? ' class="n"' : ''}>${x[0] === '!' ? `<i class="pen">${cell(x.slice(1).trim())}</i>` : cell(x)}</td>`).join('')}</tr>`).join('')}</table>`; tab = []; } };
    for (let r of b.rows) { if (!r) continue; const hot = r[0] === '*' && r[1] === ' '; if (hot) r = r.slice(2); if (r.includes(' | ')) { tab.push([r.split(' | ').map(x => x.trim()), hot]); continue; } flush(); if (r === '-') h += '<hr>'; else if (r[0] === '!') h += `<p class="pen">${cell(r.slice(1).trim())}</p>`; else if (r[0] === '~') h += `<p class="sub">${cell(r.slice(1).trim())}</p>`; else if (r[0] === '>') h += `<p class="right">${cell(r.slice(1).trim())}</p>`; else h += `<p${hot ? ' class="hotp"' : ''}>${cell(r)}</p>`; } flush(); return h;
  }
  async function freeDoc(b) { clearOver(); setCast([]); const d = el('div', 'paper hand k-' + b.kind, free(b)); d.onclick = e => { e.stopPropagation(); if (d.scrollTop + d.clientHeight < d.scrollHeight - 8) d.scrollBy({ top: d.clientHeight * 0.8, behavior: 'smooth' }); else Press.fire(); }; over.append(d); Snd.play('page'); await wait(60); if (d.scrollHeight > d.clientHeight + 4) d.classList.add('long'); Press.len = d.textContent.length; await Press.wait(); }
  // 고르기: 선택은 이야기의 갈래가 된다. 건너뛰기를 눌러도 여기서는 멈춘다
  async function ask(b) {
    speak(null); const q = line('ask', `<b>${esc(b.ask)}</b>`), w = el('div', 'asks'); for (const o of b.opts) { const x = el('button', '', `<b>${esc(o.label)}</b>${o.note ? `<span>${esc(o.note)}</span>` : ''}`); x.o = o; w.append(x); } col.append(w); col.scrollTop = col.scrollHeight; box.classList.add('asking');
    const o = await new Promise(r => { w.onclick = e => { const x = e.target.closest('button'); if (x) { x.classList.add('on'); r(x.o); } }; }); Snd.play('pencil'); box.classList.remove('asking'); save.flags[o.k] = o.v; q.classList.remove('now'); w.querySelectorAll('button').forEach(x => { x.disabled = true; if (!x.classList.contains('on')) x.remove(); }); await wait(110); Press.drop();
  }

  async function doc(b) {
    if (b.doc === 'free') return freeDoc(b);
    clearOver(); const d = el('div', 'paper hand ' + b.doc, DOC[b.doc === 'signed' ? 'slip' : b.doc](b.doc === 'signed')); over.append(d); Snd.play('page');
    if (b.doc === 'roster') { await rest(200); d.classList.add('wrote'); Snd.play('pencil'); }
    if (b.doc === 'signed') { const go = el('button', 'act', '수령 확인란에 적는다'); over.append(go); await new Promise(r => { go.onclick = r; }); go.remove(); d.classList.add('wrote'); Snd.play('pencil'); await wait(180); Snd.play('pencil'); await rest(350); line('narr doc-line', '<b>수령 확인: 47</b>'); }
    d.classList.remove('hand'); Press.len = d.textContent.length; await Press.wait();
  }

  async function cuts(b) {
    clearOver(); setCast([]); over.classList.add('cuts');
    let all = false; // 누르면 남은 칸이 한꺼번에 나온다
    for (const c of b.cuts) { const e = el('div', 'cut ' + c.at + (c.night ? ' night' : '')); const i = el('img'); i.src = `assets/scene/${c.img}.webp`; i.alt = ''; i.style.transformOrigin = c.focus; i.style.objectPosition = c.focus; i.style.transform = `scale(${c.zoom || 1})`; e.append(i); over.append(e); if (!all) { Snd.play('page'); all = await rest(210); } }
  }
  async function staticWave() {
    const cv = box.querySelector('.wave'), g = cv.getContext('2d'); cv.hidden = false; Snd.play('static'); line('narr st', '(잡음)'); let stop = false; const p = Press.wait().then(() => { stop = true; });
    const t0 = performance.now(); while (!stop && performance.now() - t0 < 900) { g.clearRect(0, 0, 640, 120); g.strokeStyle = '#26242e'; g.lineWidth = 3; g.beginPath(); const amp = 34 * Math.max(0, 1 - (performance.now() - t0) / 850) + 2; for (let x = 0; x <= 640; x += 8) g.lineTo(x, 60 + (Math.random() * 2 - 1) * amp); g.stroke(); await new Promise(r => setTimeout(r, 83)); }
    g.clearRect(0, 0, 640, 120); g.beginPath(); g.moveTo(0, 60); g.lineTo(640, 60); g.stroke(); if (!stop) await p; cv.hidden = true;
  }

  // 장면이 바뀔 때 왼쪽 위에 뜨는 장소와 때
  function place([name, when]) { scene.querySelectorAll('.placecap').forEach(x => x.remove()); scene.append(el('div', 'placecap', `<b>${esc(name)}</b>${when ? `<span>${esc(when)}</span>` : ''}`)); }
  // 화 첫머리의 상황 정리: 지난 일, 지금 일, 할 일
  async function sit(b) {
    clearOver(); setCast([]); const d = el('div', 'bulletin sit', `<div class="bl-in"><div class="bl-k">상황</div><dl>${b.sit.map(([k, t], i) => `<div style="--i:${i}"><dt>${esc(k)}</dt><dd>${esc(t || '')}</dd></div>`).join('')}</dl></div>`); box.append(d); box.classList.add('lit'); Snd.play('page');
    Press.len = b.sit.reduce((n, r) => n + (r[1] || '').length, 0); await Press.wait(); d.classList.add('out'); box.classList.remove('lit'); setTimeout(() => d.remove(), 230);
  }
  const tagOf = (who, name) => { const r = D.roleOf ? D.roleOf(who, later ? 'd50' : save.ep) : '', e = el('b', '', esc(name)); if (r) e.append(el('i', '', esc(r))); return e; };

  async function beat(b, dead) {
    if (b.bulletin) await bulletin(b);
    else if (b.sit) await sit(b);
    else if (b.place) place(b.place);
    else if (b.bg) { setBg(b); if (b.cast) setCast(b.cast); await wait(60); }
    else if (b.cast) setCast(b.cast);
    else if (b.page) { keep(); col.replaceChildren(); clearOver(); }
    else if (b.doc) await doc(b);
    else if (b.ask) await ask(b);
    else if (b.cuts) await cuts(b);
    else if (b.static) await staticWave();
    else if (b.dark) { setCast([]); clearOver(); scene.classList.add('dark'); await rest(260); }
    else if (b.later) later = true;
    else if (b.sunrise) { if (bgNow) bgNow.classList.add('sunrise'); await rest(450); }
    else if (b.hand) await root.Hands[b.hand]({ box, over, scene, col, line, type, setCast, setBg, save, speak, clearOver, args: b.args || [], rows: b.rows || [], get bg() { return bgNow; }, isSkipped: dead });
    else if (b.p) { speak(null); await type(line('narr'), b.p); await Press.wait(); }
    else if (b.d) { speak(b.d, b.f); const e = line('say'); e.append(tagOf(b.d, NAMES[b.d])); await type(e, b.t); await Press.wait(); }
    else if (b.v) { speak(null); const e = line('say voice'), n = tagOf(b.v, b.v); n.dataset.v = b.v; e.append(n); await type(e, b.t); await Press.wait(); }
  }
  // 건너뛴 사람에게 보이는 짧은 요약. {키=값?가|나}는 고른 것에 따라 하나만 남는다
  const brief = (o, nth) => { const b = o && root.Briefs && root.Briefs[o.key], t = b && b[o.part] && b[o.part][nth]; return t ? t.replace(/\{(\w+)=([^?{}]+)\?([^|{}]*)\|([^{}]*)\}/g, (m, k, v, x, y) => (String(save.flags[k]) === v ? x : y)) : ''; };
  async function recap(o, nth, more) {
    const t = brief(o, nth); if (!t) return; const e = el('div', 'recap', `<div class="rc"><span>${esc((D.label ? D.label(o.key) : o.key) + '')} · ${o.part === 'b' ? '싸움 앞' : '싸움 뒤'}</span><p>${esc(t).replace(/([.]) /g, '$1<br>')}</p><em>${more ? '누르면 고르는 곳으로' : o.part === 'b' ? '누르면 싸움으로' : '누르면 다음으로'}</em></div>`); box.append(e); Snd.play('page'); Press.len = t.length; await Press.wait(); if (more) e.remove();
  }
  // 그림 컷은 다음 한마디가 나오는 동안 화면에 남는다. 컷 바로 뒤에 인물 배치가 오면 그 한마디 다음으로 미룬다(배치하면 컷이 걷힌다)
  function order(B) {
    const L = B.slice(), says = b => b.p || b.d || b.v;
    for (let i = 0; i + 1 < L.length; i++) {
      if (!L[i].cuts || !(L[i + 1].cast || []).length) continue; const n = L.findIndex((b, k) => k > i + 1 && says(b)); if (n < 0 || L.slice(i + 2, n).some(b => b.page || b.bg || b.cast || b.cuts || b.ask || b.hand)) continue;
      const c = L.splice(i + 1, 1)[0], next = L.findIndex((b, k) => k >= n && (says(b) || b.cast)); if (next < 0 || !L[next].cast) L.splice(n, 0, c);
    }
    return L;
  }
  // 이야기 한 토막을 끝까지 재생한다. src는 비트 목록이거나, 고른 것에 따라 다시 읽는 함수다. 건너뛰면 다음 고르기까지 간다
  async function run(src, sv, o) {
    open(sv); const read = () => order((typeof src === 'function' ? src(save.flags) : src) || []); let beats = read(), i = 0, no = 0, skipped = false, stop; const btn = box.querySelector('.skip'); btn.onclick = () => { if (box.classList.contains('asking')) return; stop('skip'); Press.fire(); };
    for (; ;) {
      const me = ++no, dead = () => me !== no, skip = new Promise(r => { stop = r; });
      const job = (async () => { while (i < beats.length && !dead()) { const b = beats[i]; await beat(b, dead); if (dead()) return; if (b.ask) { const nth = beats.slice(0, i + 1).filter(x => x.ask).length; beats = read(); let k = 0; i = beats.findIndex(x => x.ask && ++k === nth); } i++; } })();
      if (await Promise.race([job, skip]) !== 'skip') break; no++; skipped = true; Press.drop(); Press.run(false); const n = beats.findIndex((b, k) => k >= i && b.ask), nth = beats.slice(0, i).filter(b => b.ask).length; await recap(o, nth, n >= 0); if (n < 0) break; box.querySelectorAll('.bulletin').forEach(x => x.remove()); box.classList.remove('lit'); box.querySelector('.wave').hidden = true; col.replaceChildren(); clearOver(); const back = beats.slice(0, n).reverse(); later = back.some(b => b.later); const g = back.find(b => b.bg), c = back.find(b => b.cast); if (g) setBg(g); if (c) setCast(c.cast); i = Math.max(0, n - 2); while (i < n && !(beats[i].p || beats[i].d || beats[i].v)) i++;
    }
    Press.drop(); if (!(o && o.keep)) { box.classList.add('leave'); await wait(110); } return skipped;
  }

  // 이 토막에 나올 배경, 컷, 얼굴을 나오는 순서대로 미리 받는다. 인터넷으로 할 때 그림이 늦게 뜨지 않게 한다
  function fetchFor(src, sv) {
    save = sv; later = false; const out = [], put = (d, n) => { if (n && HAS[d].has(n)) out.push(d + '/' + n); };
    for (const b of (typeof src === 'function' ? src(save.flags) : src) || []) { if (b.later) later = true; put('scene', b.bg); put('prop', FORE[b.bg]); for (const c of b.cuts || []) put('scene', c.img); for (const [who, f] of b.cast || []) put('bust', portrait(who, f)); if (b.d) put('bust', portrait(b.d, b.f)); }
    later = false; return ahead('story', out, p => img('assets/' + p + '.webp'));
  }

  root.Stage = { run, ahead: fetchFor, NAMES, HAS, free, portrait: (sv, who, f) => { save = sv; later = false; return portrait(who, f); } };
})(window);
