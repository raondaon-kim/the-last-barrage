// 공통 도구: 요소 만들기, 기다리기, 설정, 저장. 소리는 sound.js
(function (root) {
  'use strict';
  const $ = s => document.querySelector(s);
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MQ = matchMedia('(prefers-reduced-motion: reduce)'), calm = () => MQ.matches; // 그릴 때마다 부르므로 한 번만 만든다

  const SKEY = 'lastbarrage.settings', GKEY = 'lastbarrage.save';
  const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch (e) { return { ...d }; } };
  const Settings = load(SKEY, { sound: 0.7, music: 0.5, cutin: 'on', light: 'on', speed: 1, auto: 'ask', text: 'fast', read: 'hand', guide: 'on' });
  const saveSettings = () => { try { localStorage.setItem(SKEY, JSON.stringify(Settings)); } catch (e) { } };
  // 이어하기 한 칸, 손으로 저장하는 세 칸, 갈림길 한 칸. 지나온 화의 목록은 저장을 지워도 남는다
  const Store = {
    key: n => GKEY + (n ? '.' + n : ''),
    read(n) { try { return root.Data.migrate(JSON.parse(localStorage.getItem(this.key(n)))); } catch (e) { return null; } },
    write(s, n) { try { localStorage.setItem(this.key(n), JSON.stringify(s)); return true; } catch (e) { return false; } },
    // 싸우던 전투. 이어하기 저장과 짝이 맞을 때(같은 판, 같은 화, 같은 난이도)만 돌려준다
    hold(o) { try { localStorage.setItem(GKEY + '.now', JSON.stringify(o)); } catch (e) { this.drop(); } },
    held(s) { try { const o = JSON.parse(localStorage.getItem(GKEY + '.now')); return o && s && o.v === 1 && o.fight === s.fight && o.ep === s.ep && o.diff === s.diff ? o : null; } catch (e) { return null; } },
    drop() { try { localStorage.removeItem(GKEY + '.now'); } catch (e) { /* 저장을 못 쓰는 환경 */ } },
    clear() { this.drop(); try { localStorage.removeItem(GKEY); } catch (e) { /* 저장을 못 쓰는 환경 */ } },
    slots() { return [1, 2, 3].map(n => this.read(n)); },
    seen() { let o = {}; try { o = JSON.parse(localStorage.getItem(GKEY + '.seen')) || {}; } catch (e) { o = {}; } const s = this.read(); return s ? { ...o, ...s.done, [s.ep]: 1 } : o; },
    mark(k) { try { const o = this.seen(); o[k] = 1; localStorage.setItem(GKEY + '.seen', JSON.stringify(o)); } catch (e) { /* 저장을 못 쓰는 환경 */ } },
  };

  const wait = ms => new Promise(r => setTimeout(r, Press.ff ? Math.min(ms, 24) : ms / (Settings.speed || 1)));

  // 한 번 누르면 하나만 넘어간다. 빠르게 여러 번 눌러도 겹치지 않는다
  const Press = {
    pending: null, last: 0, ff: 0, len: 0,
    // 방금 글이 나왔고 자동으로 넘기는 중이면, 읽을 만큼 두었다가 스스로 넘어간다
    wait() { return new Promise(r => { this.pending = r; const n = this.len; this.len = 0; if (n) this.arm(r, n); }); },
    arm(r, n) { this.now = n; if (Settings.read === 'auto') setTimeout(() => { if (this.pending === r && Settings.read === 'auto') this.fire(); }, 650 + n * 68); },
    fire() { const t = performance.now(); if (!this.ff && t - this.last < 70) return; this.last = t; const p = this.pending; if (p) { this.pending = null; p(); } },
    drop() { this.pending = null; },
    // 길게 누르고 있으면 빨리 넘어간다. 고르는 곳에서는 저절로 멈춘다
    run(on) { if (on === !!this.ff) return; clearInterval(this.ff); this.ff = on ? setInterval(() => this.fire(), 95) : 0; this.last = performance.now(); document.body.classList.toggle('ff', on); },
    auto(on) { Settings.read = on ? 'auto' : 'hand'; saveSettings(); if (on && this.pending) this.arm(this.pending, this.now || 20); document.querySelectorAll('.autob').forEach(b => b.classList.toggle('on', on)); },
  };
  addEventListener('keydown', e => {
    if (e.target.closest('input,select,textarea')) return; const go = e.key === ' ' || e.key === 'Enter' || e.key === 'Control';
    if (e.repeat) { if (go && document.querySelector('.stage, .battle .talk.on, .fullcut')) { e.preventDefault(); Press.run(true); } return; }
    if ((e.key === 'a' || e.key === 'A' || e.key === 'ㅁ') && !e.ctrlKey && !e.metaKey && document.querySelector('.stage, .battle .talk.on')) Press.auto(Settings.read !== 'auto');
    if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); Press.fire(); }
  });

  // 마우스나 손가락으로 누른 단추에는 초점을 남기지 않는다. 남기면 스페이스가 글을 넘기지 않고 그 단추를 또 누른다
  addEventListener('click', e => { const b = e.detail > 0 && e.target.closest('button'); if (b) b.blur(); });
  addEventListener('keyup', () => Press.run(false)); addEventListener('blur', () => Press.run(false));
  { let t = 0; const stop = () => { clearTimeout(t); Press.run(false); }; addEventListener('pointerdown', e => { if (e.button || !e.target.closest('.stage, .talk, .fullcut') || e.target.closest('button, a, input, .hand, .hold, .lay, .tapbox')) return; clearTimeout(t); t = setTimeout(() => Press.run(true), 420); }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, stop); }

  // 당겨서 새로고침 막이. 손가락으로 끄는 쪽으로 굴릴 상자가 없으면 그 동작을 브라우저에 넘기지 않는다. overscroll-behavior를 모르는 오래된 아이폰과 앱 안의 브라우저 때문에 둔다
  { let x0 = 0, y0 = 0; const room = (p, dx, dy) => { const s = getComputedStyle(p), v = Math.abs(dy) >= Math.abs(dx); if (v) return /auto|scroll/.test(s.overflowY) && (dy > 0 ? p.scrollTop > 0 : p.scrollTop + p.clientHeight < p.scrollHeight - 1); return /auto|scroll/.test(s.overflowX) && (dx > 0 ? p.scrollLeft > 0 : p.scrollLeft + p.clientWidth < p.scrollWidth - 1); };
    addEventListener('touchstart', e => { const t = e.touches[0]; x0 = t.clientX; y0 = t.clientY; }, { passive: true });
    addEventListener('touchmove', e => { if (e.touches.length > 1 || !e.cancelable || !e.target.closest || e.target.closest('input, select, textarea')) return; const t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0; if (!dx && !dy) return; for (let p = e.target; p && p !== document.documentElement; p = p.parentElement) if (room(p, dx, dy)) return; e.preventDefault(); }, { passive: false }); }

  // 글이 한 줄씩 빠르게 쓸려 나온다. 줄이 길어도 정한 시간을 넘기지 않는다: [초당 글자, 가장 길게 ms]
  const PACE = { slow: [90, 2600], norm: [230, 620], fast: [480, 190], now: [1, 0] };
  async function reveal(e, text, k) {
    const all = [...text], [cps, max] = PACE[Settings.text] || PACE.fast, ms = Press.ff || calm() ? 0 : Math.min(all.length * 1000 / cps, max) * (k || 1), s = el('span'), rest = el('span', 'rest'); e.append(s, rest); rest.textContent = text;
    if (ms > 20) {
      let hit = false; Press.wait().then(() => { hit = true; }); const t0 = performance.now();
      await new Promise(ok => { const f = () => { const q = hit || !e.isConnected ? 1 : (performance.now() - t0) / ms; if (q >= 1) return ok(); const i = Math.ceil(all.length * q); s.textContent = all.slice(0, i).join(''); rest.textContent = all.slice(i).join(''); requestAnimationFrame(f); }; f(); });
      if (!hit) Press.drop();
    }
    s.textContent = text; rest.textContent = ''; Press.len = all.length;
  }

  // 잠깐 쉰다. 기다리기 싫으면 누르면 된다. 눌러서 끝났는지 돌려준다
  const rest = async ms => { let hit = false; await Promise.race([wait(ms), Press.wait().then(() => { hit = true; })]); if (!hit) Press.drop(); return hit; };

  // 색을 입힌 그림을 두는 곳. 오래 안 쓴 것부터 비운다. 아이폰은 이런 그림이 너무 많아지면 빈 그림을 내놓는다
  // 휴대폰은 한 쪽이 메모리를 많이 쓰면 그 쪽을 말없이 다시 연다. 그래서 손가락으로 쓰는 기기에서는 한도를 낮게 잡고, 버린 그림은 그래픽 카드의 복사본까지 지운다
  const TOUCH = matchMedia('(pointer: coarse)').matches, gone = d => { if (root.Lumen) root.Lumen.drop(d); };
  const Dye = {
    m: new Map(), used: 0, max: TOUCH ? 80e6 : 200e6,
    get(k) { const c = this.m.get(k); if (c) { this.m.delete(k); this.m.set(k, c); } return c; },
    put(k, c) { c.ok = true; this.m.set(k, c); this.used += c.width * c.height * 4; for (const [o, d] of this.m) { if (this.used <= this.max || this.m.size < 4) break; if (o === k) continue; this.out(o, d); } return c; },
    out(o, d) { this.used -= d.width * d.height * 4; this.m.delete(o); gone(d); d.width = d.height = 0; },
    clear() { for (const [o, d] of [...this.m]) this.out(o, d); },
  };

  function img(src) { const i = new Image(); i.src = src; return i; }
  let cache = {};
  function pic(path) { if (!cache[path]) { const i = img('assets/' + path + '.webp'); i.ok = false; i.onload = () => { i.ok = true; }; i.onerror = () => { i.bad = true; }; cache[path] = i; } return cache[path]; }
  // 불러온 뒤 미리 풀어 두어야 첫 장면에서 멈칫하지 않는다
  const ready = paths => Promise.all(paths.map(async p => { const i = pic(p); if (!i.ok && !i.bad) await new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); }); try { if (i.ok) await i.decode(); } catch (e) { /* 풀지 못해도 그릴 때 다시 시도한다 */ } }));

  // 전투 장면의 그림은 다른 일꾼이 미리 풀어 둔다. 처음 그리는 순간에 풀면 화면이 멈칫한다. 파일로 바로 열면 쓰지 못해 원래 그림을 그대로 쓴다
  // file: 받아 둔 파일(풀기 전이라 작다), m: 풀어 놓은 그림, pin: 지금 나오는 장면의 그림이라 버리면 안 되는 것
  const Bmp = {
    m: new Map(), used: 0, max: TOUCH ? 145e6 : 300e6, on: location.protocol !== 'file:' && !!root.createImageBitmap, busy: new Map(), file: new Map(), pin: new Set(), gen: 0,
    get(p) { return this.m.get(p); },
    async fetch(p) { let f = this.file.get(p); if (f) return f; const G = this.gen, q = await fetch('assets/' + p + '.webp'); if (!q.ok) return null; f = await q.blob(); if (G === this.gen) this.file.set(p, f); return f; },
    // 버릴 때는 바로 닫는다. 닫지 않으면 언제 비워질지 모르는 채로 쌓인다
    out(o, d) { this.used -= d.width * d.height * 4; this.m.delete(o); gone(d); d.close(); },
    async one(p, hold) {
      if (!this.on || this.m.has(p)) { const b = this.m.get(p); if (b) { this.m.delete(p); this.m.set(p, b); } return; } if (this.busy.has(p)) return this.busy.get(p);
      const G = this.gen, job = (async () => { try {
        const f = await this.fetch(p); if (!f) return; const b = await createImageBitmap(f), n = b.width * b.height * 4;
        if (G === this.gen) for (const [o, d] of [...this.m]) { if (this.used + n <= this.max) break; if (hold.has(o) || this.pin.has(o)) continue; this.out(o, d); }
        if (G !== this.gen || this.used + n > this.max) { b.close(); return; } b.ok = true; this.m.set(p, b); this.used += n;
      } catch (e) { /* 풀지 못하면 원래 그림을 쓴다 */ } })(); this.busy.set(p, job); await job; if (this.busy.get(p) === job) this.busy.delete(p);
    },
    async load(list) { const G = this.gen, hold = new Set(list), q = [...hold]; await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (q.length && G === this.gen) await this.one(q.shift(), hold); })); },
    clear() { this.gen++; for (const [o, d] of [...this.m]) this.out(o, d); this.file.clear(); this.busy.clear(); this.pin = new Set(); },
  };
  // 한 전투가 끝나면 그 전투의 그림을 모두 놓아준다. 단추와 얼굴처럼 어디서나 쓰는 작은 그림은 남긴다
  function tidy() { Bmp.clear(); Dye.clear(); if (root.Lumen) root.Lumen.clear(); if (root.Cel) root.Cel.tidy(); const keep = {}; for (const k in cache) if (/^(ui|face)\//.test(k)) keep[k] = cache[k]; cache = keep; }

  // 곧 쓸 그림을 뒤에서 미리 받는다. 지금 화면에 필요한 그림을 막지 않게 몇 장씩만 받고, 새로 부르면 앞의 일은 그만둔다
  const line = {};
  async function ahead(name, paths, get = pic) {
    const q = [...new Set(paths)], me = line[name] = { keep: [] }; const work = async () => { while (q.length && line[name] === me) { const i = get(q.shift()); me.keep.push(i); if (!i.complete) await new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); }); } };
    await Promise.all([1, 2, 3, 4].map(work));
  }

  root.UI = { $, el, esc, calm, Settings, saveSettings, Store, wait, rest, reveal, Press, img, pic, ready, ahead, tidy, TOUCH, Bmp, Dye };
})(window);
