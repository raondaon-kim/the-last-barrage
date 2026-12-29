// 손으로 하는 장면. 한 화에 하나, 누구나 할 수 있고 건너뛸 수 있다
(function (root) {
  'use strict';
  const { el, esc, Press, wait, Snd } = root.UI;
  const click = b => new Promise(r => { b.onclick = () => { b.onclick = null; r(); }; });

  // 1화: 막사 벽의 낙서를 읽고 리드의 줄을 적는다
  async function wall(c) {
    const { WALL, REED } = root.Stories[1]; const w = el('div', 'wall hand'), sheet = el('div', 'planks'); w.append(sheet);
    WALL.forEach(([n, t, h], i) => { const e = el('button', 'scr h' + h, `<span>${esc(t)}</span>`); e.style.setProperty('--r', ((i * 37) % 7 - 3) * 0.7 + 'deg'); e.style.setProperty('--up', ((i * 53) % 23) + 'px'); e.title = n; e.onclick = () => { w.querySelectorAll('.scr.on').forEach(x => x.classList.remove('on')); e.classList.add('on'); who.textContent = n; seen.add(n); count.textContent = `${seen.size} / 46`; Snd.play('click'); }; sheet.append(e); });
    const bar = el('div', 'wallbar'), who = el('b', '', '벽의 글을 눌러 보면 누가 썼는지 나온다'), count = el('span', '', '0 / 46'), seen = new Set(), go = el('button', 'act', '리드의 줄을 적는다'); bar.append(who, count, go); w.append(bar); c.over.append(w);
    let drag = null; sheet.addEventListener('pointerdown', e => { drag = { x: e.clientX, l: sheet.scrollLeft }; }); addEventListener('pointerup', () => { drag = null; }); sheet.addEventListener('pointermove', e => { if (drag && e.pointerType === 'mouse') sheet.scrollLeft = drag.l - (e.clientX - drag.x); });
    c.line('narr st', '벽에는 마흔여섯 줄이 있었다. 옆으로 끌면 더 보인다.'); await click(go);
    go.remove(); who.textContent = '무엇이라고 적을까'; count.textContent = ''; const list = el('div', 'picks'); bar.append(list);
    const pick = await new Promise(r => { for (const q of REED) { const b = el('button', 'scr h0 pick', esc(q.text)); b.onclick = () => r(q); list.append(b); } });
    c.save.flags.wall = pick.id; bar.remove(); const mine = el('div', 'scr h0 mine', ''); sheet.append(mine); sheet.scrollTo({ left: sheet.scrollWidth, behavior: 'smooth' });
    for (const ch of pick.text) { mine.textContent += ch; if (ch !== ' ') Snd.play('pencil'); await wait(40); } await wait(350); c.clearOver();
  }

  // 2화: 담요 마흔다섯 장을 편다. 이름은 에코가 부른다
  async function blankets(c) {
    const NAMES = [...root.Stories[2].NAMES, '체이스']; const bg = c.setBg({ bg: 'ep2_flat', pan: [0, 0, 1.02, 0, 0, 1.02] }); bg.classList.add('still', 'nightflat'); const layer = el('div', 'flat'); bg.append(layer); const yell = el('div', 'called'); c.over.append(yell);
    const ROW = [[33.5, 4.7], [39.6, 5.5], [47, 6.4], [55.6, 7.4], [65.6, 8.6]];
    const put = i => { const r = Math.floor(i / 9), k = i % 9, [y, wd] = ROW[r], e = el('img', 'blk'); e.src = 'assets/prop/blanket.webp'; e.alt = ''; e.style.cssText = `left:${57 + (k - 4) * wd * 1.14}%;top:${y}%;width:${wd}%`; layer.append(e); Snd.play('cloth'); return e; };
    const call = n => { yell.textContent = n; yell.classList.remove('pop'); void yell.offsetWidth; yell.classList.add('pop'); };
    put(0); let e = c.line('say'); e.append(el('b', '', '리드')); await c.type(e, '여기는 누구야?'); await Press.wait(); e = c.line('say names'); e.append(el('b', '', '에코')); const roll = el('span'); e.append(roll); roll.textContent = '애비.'; call('애비');
    const btn = el('button', 'act lay', '다음 장을 편다'); c.over.append(btn); const hint = el('div', 'hint', '누르고 있으면 계속 편다'); c.over.append(hint);
    // 누르고 있으면 계속 편다
    let held = false, tap = 0; const down = ev => { if (ev.target === btn || ev.key === ' ' || ev.key === 'Enter') { ev.preventDefault(); if (!ev.repeat) { held = true; tap++; } } }, up = () => { held = false; }; btn.addEventListener('pointerdown', down); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keydown', down); addEventListener('keyup', up);
    const next = async fast => { const t0 = performance.now(); while (!c.isSkipped()) { if (tap > 0) { tap = 0; return; } if (held && performance.now() - t0 > fast) return; await new Promise(r => setTimeout(r, 30)); } };
    const lay = async (i, fast) => { await next(fast); if (c.isSkipped()) return null; const b = put(i); call(NAMES[i]); roll.textContent += ' ' + NAMES[i] + '.'; c.col.scrollTop = c.col.scrollHeight; return b; };
    const pause = async f => { held = false; tap = 0; btn.hidden = hint.hidden = true; await f(); btn.hidden = hint.hidden = false; tap = 0; };
    for (let i = 1; i < 22 && !c.isSkipped(); i++) { await lay(i, i < 4 ? 380 : 220); if (i === 2) await pause(async () => { await c.type(c.line('narr'), '담요와 담요 사이는 막사의 침대 사이만큼 떨어져 있었다. 그러자고 말한 사람은 없었다.'); await Press.wait(); }); }
    if (c.isSkipped()) return end();
    await next(380); const lane = put(22);
    await pause(async () => {
      await c.type(c.line('narr'), '스물세 번째 담요 앞에서 에코는 오래 걸렸다. 모서리가 안 맞는다고 했다.'); await Press.wait(); await c.type(c.line('narr'), '맞아 있었다.'); await Press.wait(); lane.remove(); Snd.play('cloth'); await c.type(c.line('narr'), '에코는 그 담요를 걷어서 처음부터 다시 폈다.'); await wait(150); put(22); call('레인'); await Press.wait();
      const s = c.line('say'); s.append(el('b', '', '에코')); await c.type(s, '레인.'); await Press.wait(); await c.type(c.line('narr'), '그리고 리드를 보았다.'); await Press.wait(); const q = c.line('say'); q.append(el('b', '', '에코')); await c.type(q, '할 말 없어?'); await Press.wait(); await c.type(c.line('narr'), '리드에게는 할 말이 있었다.');
      const no = el('button', 'act', '…없어.'); c.over.append(no); await click(no); no.remove(); const a = c.line('say'); a.append(el('b', '', '리드'), document.createTextNode('…없어.')); await wait(300); const g = c.line('say'); g.append(el('b', '', '에코')); await c.type(g, '그래.'); await Press.wait(); await c.type(c.line('narr'), '에코는 스물네 번째 담요를 가지러 갔다.'); await Press.wait();
    });
    e = c.line('say names'); e.append(el('b', '', '에코')); e.append(roll); roll.textContent = '';
    for (let i = 23; i < 44 && !c.isSkipped(); i++) await lay(i, 220);
    if (c.isSkipped()) return end();
    await pause(async () => { await c.type(c.line('narr'), '마지막 자리는 체이스의 것이었다. 리드는 체이스가 무전으로 먼저 가라고 했다고 말했다. 자기가 들었다고 했다.'); await Press.wait(); await c.type(c.line('narr'), '에코는 소금을 네 개 골라 왔다.'); await Press.wait(); });
    await next(380); if (!c.isSkipped()) { put(44); call('체이스'); await wait(600); } end();
    function end() { btn.remove(); hint.remove(); yell.remove(); btn.removeEventListener('pointerdown', down); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keydown', down); removeEventListener('keyup', up); }
  }

  const leaf = ([d, w, a, b], old) => `<div class="lpage${old ? ' old' : ''}"><div class="ld"><span>${d}</span><span>${w}</span></div><div class="lt">${a}</div><div class="lt">${b}</div></div>`;
  // 3화 앞: 등대 일지를 뒤로 넘긴다
  async function log(c) {
    const L = root.Stories[3].LOG; let i = 0; const b = el('div', 'logbook hand', '<div class="lb-in"></div><div class="lb-nav"><button class="act back">더 옛날로</button><button class="act fwd">더 요즘으로</button><button class="act logshut">일지를 덮는다</button></div>'); c.over.append(b); const inn = b.querySelector('.lb-in'), back = b.querySelector('.back'), fwd = b.querySelector('.fwd');
    c.line('narr st', '등대 일지. 날마다 한 줄씩 적혀 있다.'); const draw = () => { inn.innerHTML = leaf(L[i], i === L.length - 1); back.disabled = i === L.length - 1; fwd.disabled = i === 0; }; draw(); back.onclick = () => { i++; draw(); Snd.play('page'); }; fwd.onclick = () => { i--; draw(); Snd.play('page'); };
    await click(b.querySelector(".logshut")); Snd.play('page'); c.clearOver();
  }
  // 3화 뒤: 한 줄을 더 적는다
  async function logwrite(c) {
    const b = el('div', 'logbook tilt hand', `<div class="lb-in">${leaf(['조약 87년 5월 2일', '맑음', '', ''])}</div><div class="lb-nav"><button class="act w">적는다</button></div>`); c.over.append(b); const lt = b.querySelectorAll('.lt'), w = b.querySelector('.w');
    const put = async (e, t) => { for (const ch of t) { e.textContent += ch; if (ch !== ' ') Snd.play('pencil'); await wait(50); } };
    await click(w); w.hidden = true; await put(lt[0], '지나간 배 없음.'); await wait(250); await c.type(c.line('narr'), '에이머스는 연필을 내려놓았다. 연필이 굴러갔다. 주워서 다시 쥐었다.'); w.hidden = false; await click(w); w.remove(); await put(lt[1], '등대가 걸었음.'); await wait(300); b.classList.remove('hand'); await Press.wait();
  }
  /* ───────── 여러 화가 함께 쓰는 손장면 ───────── */
  // 하나씩 눌러 본다. args: [모양, 배경?]  rows: '앞면 | 뒷면(본문 한 줄)'  모양: cards(뒤집는 종이) names(이름 줄) items(물건)
  async function tap(c) {
    const [style, bg] = c.args; if (bg) c.setBg({ bg }); c.setCast([]); c.clearOver(); const w = el('div', 'tapbox t-' + style), list = c.rows.map(r => r.split('|').map(s => s.trim())), seen = new Set(), bar = el('div', 'tapbar'), cnt = el('span', '', `0 / ${list.length}`), go = el('button', 'act', '다 보았다'); go.disabled = true;
    const need = style === 'names' ? Math.min(6, list.length) : list.length; list.forEach(([a, b], i) => { const e = el('button', 'tp', `<b>${esc(a)}</b>${b && style === 'cards' ? `<i>${esc(b)}</i>` : ''}`); e.style.setProperty('--r', ((i * 41) % 7 - 3) * 0.55 + 'deg'); e.onclick = () => { if (!seen.has(i)) { seen.add(i); e.classList.add('on'); Snd.play(style === 'cards' ? 'page' : 'click'); cnt.textContent = `${seen.size} / ${list.length}`; go.disabled = seen.size < need; } if (b && style !== 'cards') { const o = c.col.querySelector('.tapline'); if (o) o.remove(); c.line('narr tapline', esc(b)); } }; w.append(e); });
    bar.append(cnt, go); const box = el('div', 'tapwrap'); box.append(w, bar); c.over.append(box); c.line('narr st', list.length > 3 ? '하나씩 눌러 본다.' : '눌러 본다.'); await click(go); c.clearOver();
  }
  // 누르고 있으면 진행된다. rows는 진행하는 동안 나오는 글. args: [배경, 단추 글…]
  async function press(c) {
    const known = c.args[0] === '-' || (root.Assets.scene || []).includes(c.args[0]), label = known ? c.args.slice(1) : c.args; if (known && c.args[0] !== '-') c.setBg({ bg: c.args[0] }); c.setCast([]); c.clearOver(); const box = el('div', 'pressbox'), bar = el('div', 'pbar', '<i></i>'), btn = el('button', 'act', esc(label.join(' ') || '누르고 있는다')); box.append(bar, btn); c.over.append(box); let on = false, k = 0, shown = 0; const down = e => { if (e.type !== 'keydown' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); on = true; } }, up = () => { on = false; };
    btn.addEventListener('pointerdown', down); btn.addEventListener('keydown', down); addEventListener('pointerup', up); addEventListener('pointercancel', up); addEventListener('keyup', up); let beat = 0; const n = c.rows.length || 1;
    while (k < 1 && !c.isSkipped()) { await new Promise(r => setTimeout(r, 40)); if (on) { k = Math.min(1, k + 0.0095 + 0.02 / n); if (++beat % 9 === 0) Snd.play('cloth'); bar.firstChild.style.width = k * 100 + '%'; while (shown < n && k >= (shown + 0.6) / n) { if (c.rows[shown]) c.line('narr', esc(c.rows[shown])); shown++; } } }
    removeEventListener('pointerup', up); removeEventListener('pointercancel', up); removeEventListener('keyup', up); if (c.isSkipped()) return; Snd.play('clank'); btn.disabled = true; await wait(200); await Press.wait(); c.clearOver();
  }
  // 이름을 부른다. rows의 이름을 쉼표로 나눠 하나씩. args: [부르는 사람 id, 배경?]
  async function call(c) {
    const [who, bg] = c.args; if (bg) c.setBg({ bg }); const L = c.rows.join(',').split(',').map(s => s.trim()).filter(Boolean), yell = el('div', 'called'), e = c.line('say names'); c.over.append(yell); e.append(el('b', '', esc(root.Data.NAMES[who] || who))); const t = el('span'); e.append(t); let fast = false; const hint = el('div', 'hint', '누를 때마다 한 사람'); c.over.append(hint);
    for (let i = 0; i < L.length && !c.isSkipped(); i++) { yell.textContent = L[i]; yell.classList.remove('pop'); void yell.offsetWidth; yell.classList.add('pop'); t.textContent += (i ? ' ' : '') + L[i] + '.'; c.col.scrollTop = c.col.scrollHeight; Snd.play('tick'); await Press.wait(); } hint.remove(); c.clearOver();
  }
  // 한 줄을 적는다. args: [종이 모양, 글씨 번호]  rows: 앞서 적힌 줄들, 마지막 줄이 이번에 적는 것
  async function write(c) {
    const [kind, hw, ...lb] = c.args; c.setCast([]); c.clearOver(); const d = el('div', 'paper hand k-' + (kind || 'log')), old = c.rows.slice(0, -1), last = c.rows[c.rows.length - 1]; d.innerHTML = old.map(r => (r[0] === '#' ? `<h4>${esc(r.slice(1).trim())}</h4>` : `<p class="pen" style="font-family:H${hw || 6}">${esc(r)}</p>`)).join('') + `<p class="pen new" style="font-family:H${hw || 6}"></p>`; c.over.append(d); const go = el('button', 'act', esc(lb.join(' ') || '적는다')); c.over.append(go); await click(go); go.remove(); const p = d.querySelector('.new'); for (const ch of last) { p.textContent += ch; if (ch !== ' ') Snd.play('pencil'); if (!c.isSkipped()) await wait(45); } await Press.wait(); c.clearOver();
  }

  // 물길 48화: 렌즈로 보고 한 발을 쏜다. args: [배경, 표적 x%, 표적 y%]  빗나가지 않는다. 숨이 안 맞으면 다시 고른다
  async function scope(c) {
    const [bg, px, py] = [c.args[0], +c.args[1] || 50, +c.args[2] || 50]; c.setCast([]); c.clearOver();
    const im = new Image(); im.src = `assets/scene/${bg}.webp`; await new Promise(r => { im.onload = im.onerror = r; });
    const box = el('div', 'scope hand', '<canvas width="960" height="540"></canvas><div class="scbar"><div class="scstep"></div><div class="scbtn"></div></div>'); c.over.append(box); const cv = box.querySelector('canvas'), g = cv.getContext('2d'), step = box.querySelector('.scstep'), btn = box.querySelector('.scbtn');
    let phase = 0, wind = -5, dial = 0, turn = d => { if (wind + dial === 0) return; dial = Math.max(-2, Math.min(9, dial + d)); Snd.play('click'); }, focus = 5, hold = 0, tired = 0, on = false, raf = 0, done = null, off = { x: 0, y: 0 }, fired = 0; const t0 = performance.now();
    const draw = now => { const t = (now - t0) / 1000, W = 960, H = 540, R = 236, calm = phase < 2 ? 0.55 : Math.max(0.05, 1 - hold * 1.05 + tired * 1.3); off = { x: (wind + dial) * 26 + (Math.sin(t * 1.1) * 26 + Math.sin(t * 2.7) * 9) * calm, y: (Math.cos(t * 0.9) * 20 + Math.sin(t * 3.1) * 7) * calm };
      g.clearRect(0, 0, W, H); g.fillStyle = '#0D0F16'; g.fillRect(0, 0, W, H); g.save(); g.beginPath(); g.arc(W / 2, H / 2, R, 0, 7); g.clip(); const z = 1.9, iw = W * z, ih = iw * (im.height || 9) / (im.width || 16); if (focus > 0 && phase < 2) g.filter = `blur(${focus * 1.6}px)`; if (im.width) g.drawImage(im, W / 2 - iw * px / 100 + off.x, H / 2 - ih * py / 100 + off.y, iw, ih); g.filter = 'none';
      if (fired) { const k = Math.min(1, (now - fired) / 900); g.fillStyle = `rgba(255,244,214,${1 - k})`; g.fillRect(0, 0, W, H); } g.restore();
      g.strokeStyle = '#1B1E2B'; g.lineWidth = 16; g.beginPath(); g.arc(W / 2, H / 2, R + 7, 0, 7); g.stroke(); g.strokeStyle = 'rgba(27,30,43,.85)'; g.lineWidth = 2; g.beginPath(); g.moveTo(W / 2 - R, H / 2); g.lineTo(W / 2 - 16, H / 2); g.moveTo(W / 2 + 16, H / 2); g.lineTo(W / 2 + R, H / 2); g.moveTo(W / 2, H / 2 + 16); g.lineTo(W / 2, H / 2 + R); g.stroke(); for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(W / 2 + i * 34, H / 2 - 6); g.lineTo(W / 2 + i * 34, H / 2 + 6); g.moveTo(W / 2 - i * 34, H / 2 - 6); g.lineTo(W / 2 - i * 34, H / 2 + 6); g.stroke(); }
      if (phase === 2) { g.strokeStyle = tired > 0 ? '#C4553D' : '#F0BE3C'; g.lineWidth = 6; g.beginPath(); g.arc(W / 2, H / 2, R + 22, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, hold)); g.stroke(); }
      if (phase === 2 && !fired) { if (on) { hold = Math.min(1, hold + 0.011); if (hold >= 1) tired = Math.min(1, tired + 0.006); } else { hold = Math.max(0, hold - 0.03); tired = Math.max(0, tired - 0.02); } } raf = requestAnimationFrame(draw); };
    raf = requestAnimationFrame(draw); const mk = (t, f) => { const b = el('button', 'act', t); b.onclick = f; btn.append(b); return b; }, say = t => { step.textContent = t; };
    const until = f => new Promise(r => { const k = setInterval(() => { if (c.isSkipped() || f()) { clearInterval(k); r(); } }, 60); });
    say(c.rows[0] || '바람. 왼쪽으로 밀린다. 가운데로 맞춘다'); mk('왼쪽으로', () => turn(-1)); mk('오른쪽으로', () => turn(1)); await until(() => wind + dial === 0); if (!c.isSkipped()) { Snd.play('clank'); await wait(250); }
    phase = 1; btn.innerHTML = ''; say(c.rows[1] || '거리. 흐린 것을 또렷하게 한다'); mk('렌즈를 돌린다', () => { focus = Math.max(0, focus - 1); Snd.play('click'); }); await until(() => focus === 0); if (!c.isSkipped()) { Snd.play('clank'); await wait(250); }
    phase = 2; btn.innerHTML = ''; say(c.rows[2] || '숨. 누르고 있으면 멈춘다. 흔들림이 멎을 때 놓는다'); const b = mk('숨을 멈춘다', () => {}); const down = e => { if (e.type !== 'keydown' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!on) { on = true; Snd.play('tick'); } } }, up = () => { if (!on) return; on = false; if (Math.hypot(off.x, off.y) < 15 && hold > 0.7) { fired = performance.now(); done = 1; } else say('아직이다. 다시 숨을 고른다'); }; b.addEventListener('pointerdown', down); b.addEventListener('keydown', down); addEventListener('pointerup', up); addEventListener('keyup', up); await until(() => done);
    removeEventListener('pointerup', up); removeEventListener('keyup', up); if (!c.isSkipped()) { btn.innerHTML = ''; step.textContent = ''; Snd.play('bigshot'); await wait(1300); } cancelAnimationFrame(raf); c.clearOver();
  }

  root.Hands = { wall, blankets, log, logwrite, tap, press, call, write, scope };
})(window);
