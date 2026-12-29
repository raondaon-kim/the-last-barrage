// 공통 도구: 요소 만들기, 기다리기, 설정, 저장, 소리
(function (root) {
  'use strict';
  const $ = s => document.querySelector(s);
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SKEY = 'lastbarrage.settings', GKEY = 'lastbarrage.save';
  const load = (k, d) => { try { return { ...d, ...JSON.parse(localStorage.getItem(k) || '{}') }; } catch (e) { return { ...d }; } };
  const Settings = load(SKEY, { sound: 0.7, music: 0.5, cutin: 'on', speed: 1, auto: 'ask' });
  const saveSettings = () => { try { localStorage.setItem(SKEY, JSON.stringify(Settings)); } catch (e) { } };
  // 이어하기 한 칸, 손으로 저장하는 세 칸, 갈림길 한 칸. 지나온 화의 목록은 저장을 지워도 남는다
  const Store = {
    key: n => GKEY + (n ? '.' + n : ''),
    read(n) { try { return root.Data.migrate(JSON.parse(localStorage.getItem(this.key(n)))); } catch (e) { return null; } },
    write(s, n) { try { localStorage.setItem(this.key(n), JSON.stringify(s)); return true; } catch (e) { return false; } },
    clear() { try { localStorage.removeItem(GKEY); } catch (e) { /* 저장을 못 쓰는 환경 */ } },
    slots() { return [1, 2, 3].map(n => this.read(n)); },
    seen() { let o = {}; try { o = JSON.parse(localStorage.getItem(GKEY + '.seen')) || {}; } catch (e) { o = {}; } const s = this.read(); return s ? { ...o, ...s.done, [s.ep]: 1 } : o; },
    mark(k) { try { const o = this.seen(); o[k] = 1; localStorage.setItem(GKEY + '.seen', JSON.stringify(o)); } catch (e) { /* 저장을 못 쓰는 환경 */ } },
  };

  const wait = ms => new Promise(r => setTimeout(r, ms / (Settings.speed || 1)));

  // 한 번 누르면 하나만 넘어간다. 빠르게 여러 번 눌러도 겹치지 않는다
  const Press = {
    pending: null, last: 0,
    wait() { return new Promise(r => { this.pending = r; }); },
    fire() { const t = performance.now(); if (t - this.last < 90) return; this.last = t; const p = this.pending; if (p) { this.pending = null; p(); } },
    drop() { this.pending = null; },
  };
  addEventListener('keydown', e => {
    if (e.repeat || e.target.closest('input,select,textarea')) return;
    if ((e.key === ' ' || e.key === 'Enter') && !e.target.closest('button')) { e.preventDefault(); Press.fire(); }
  });

  // 잠깐 쉰다. 기다리기 싫으면 누르면 된다. 눌러서 끝났는지 돌려준다
  const rest = async ms => { let hit = false; await Promise.race([wait(ms), Press.wait().then(() => { hit = true; })]); if (!hit) Press.drop(); return hit; };

  // 색을 입힌 그림을 두는 곳. 오래 안 쓴 것부터 비운다. 아이폰은 이런 그림이 너무 많아지면 빈 그림을 내놓는다
  const Dye = {
    m: new Map(), used: 0, max: matchMedia('(pointer: coarse)').matches ? 90e6 : 200e6,
    get(k) { const c = this.m.get(k); if (c) { this.m.delete(k); this.m.set(k, c); } return c; },
    put(k, c) { c.ok = true; this.m.set(k, c); this.used += c.width * c.height * 4; for (const [o, d] of this.m) { if (this.used <= this.max || this.m.size < 4) break; if (o === k) continue; this.used -= d.width * d.height * 4; this.m.delete(o); d.width = d.height = 0; } return c; },
  };

  function img(src) { const i = new Image(); i.src = src; return i; }
  const cache = {};
  function pic(path) { if (!cache[path]) { const i = img('assets/' + path + '.webp'); i.ok = false; i.onload = () => { i.ok = true; }; i.onerror = () => { i.bad = true; }; cache[path] = i; } return cache[path]; }
  // 불러온 뒤 미리 풀어 두어야 첫 장면에서 멈칫하지 않는다
  const ready = paths => Promise.all(paths.map(async p => { const i = pic(p); if (!i.ok && !i.bad) await new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); }); try { if (i.ok) await i.decode(); } catch (e) { /* 풀지 못해도 그릴 때 다시 시도한다 */ } }));

  // 곧 쓸 그림을 뒤에서 미리 받는다. 지금 화면에 필요한 그림을 막지 않게 몇 장씩만 받고, 새로 부르면 앞의 일은 그만둔다
  const line = {};
  async function ahead(name, paths, get = pic) {
    const q = [...new Set(paths)], me = line[name] = { keep: [] }; const work = async () => { while (q.length && line[name] === me) { const i = get(q.shift()); me.keep.push(i); if (!i.complete) await new Promise(r => { i.addEventListener('load', r); i.addEventListener('error', r); }); } };
    await Promise.all([1, 2, 3, 4].map(work));
  }

  /* ───────── 소리: 파일 없이 그때그때 만든다 ───────── */
  const Snd = {
    ctx: null, out: null, mus: null, loops: {},
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
      const A = root.AudioContext || root.webkitAudioContext; if (!A) return;
      try { this.ctx = new A(); } catch (e) { return; }
      this.out = this.ctx.createGain(); this.mus = this.ctx.createGain(); this.out.connect(this.ctx.destination); this.mus.connect(this.ctx.destination); this.level();
      const n = this.ctx.sampleRate * 2, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; this.noiseBuf = b;
      if (this.want) { const w = this.want; this.want = null; this.music(w); }
    },
    level() { if (!this.ctx) return; this.out.gain.value = Settings.sound; this.mus.gain.value = Settings.music * 0.6; },
    env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); },
    noise(o) {
      if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (o.at || 0), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noiseBuf; s.loop = true;
      f.type = o.type || 'lowpass'; f.frequency.setValueAtTime(o.f || 800, t); if (o.f2) f.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); f.Q.value = o.q || 0.8; this.env(g, t, o.a || 0.004, o.v || 0.4, o.d || 0.2);
      s.connect(f); f.connect(g); g.connect(this.out); s.start(t, Math.random()); s.stop(t + (o.d || 0.2) + 0.1);
    },
    tone(o) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime + (o.at || 0), s = c.createOscillator(), g = c.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.f2) s.frequency.exponentialRampToValueAtTime(o.f2, t + o.d); this.env(g, t, o.a || 0.005, o.v || 0.3, o.d || 0.2); s.connect(g); g.connect(this.out); s.start(t); s.stop(t + (o.d || 0.2) + 0.1); },
    play(n) {
      if (!this.ctx) return;
      ({
        click: () => this.noise({ f: 2400, type: 'bandpass', q: 2, v: 0.16, d: 0.03 }), page: () => this.noise({ f: 3600, f2: 1200, type: 'bandpass', v: 0.14, d: 0.16, a: 0.03 }),
        pencil: () => this.noise({ f: 5200, type: 'bandpass', q: 1.4, v: 0.12, d: 0.09, a: 0.02 }), radio: () => { this.tone({ f: 1180, type: 'square', v: 0.035, d: 0.06 }); this.noise({ f: 2600, type: 'bandpass', v: 0.06, d: 0.12, at: 0.05 }); },
        static: () => { for (let i = 0; i < 7; i++) this.noise({ f: 1400 + Math.random() * 2600, type: 'bandpass', q: 1.5, v: 0.1 + Math.random() * 0.12, d: 0.05 + Math.random() * 0.2, at: i * 0.16 + Math.random() * 0.06 }); },
        step: () => { this.noise({ f: 260, v: 0.22, d: 0.09 }); this.tone({ f: 90, f2: 55, v: 0.14, d: 0.08 }); }, heavy: () => { this.noise({ f: 180, v: 0.5, d: 0.2 }); this.tone({ f: 62, f2: 34, v: 0.42, d: 0.22 }); },
        gun: () => { for (let i = 0; i < 5; i++) this.noise({ f: 2400, f2: 500, v: 0.32, d: 0.07, at: i * 0.085 }); }, paint: () => { this.tone({ f: 420, f2: 180, v: 0.18, d: 0.08 }); this.noise({ f: 1500, v: 0.18, d: 0.07 }); },
        splat: () => this.noise({ f: 900, f2: 300, v: 0.35, d: 0.14 }), cannon: () => { this.noise({ f: 1200, f2: 90, v: 0.75, d: 0.55 }); this.tone({ f: 120, f2: 36, v: 0.6, d: 0.4 }); },
        hit: () => { this.noise({ f: 1900, f2: 220, v: 0.6, d: 0.22 }); this.tone({ f: 190, f2: 60, type: 'triangle', v: 0.35, d: 0.18 }); }, miss: () => this.noise({ f: 900, f2: 3000, type: 'bandpass', v: 0.14, d: 0.16, a: 0.05 }),
        boom: () => { this.noise({ f: 700, f2: 60, v: 0.9, d: 1.1 }); this.tone({ f: 80, f2: 26, v: 0.7, d: 0.8 }); }, light: () => { this.tone({ f: 220, f2: 880, type: 'triangle', v: 0.2, d: 0.6, a: 0.3 }); this.noise({ f: 6000, type: 'highpass', v: 0.05, d: 0.6, a: 0.2 }); },
        shot: () => { this.noise({ f: 3200, f2: 380, v: 0.5, d: 0.09 }); this.tone({ f: 210, f2: 70, type: 'triangle', v: 0.3, d: 0.07 }); }, clank: () => { this.tone({ f: 1320, f2: 900, type: 'triangle', v: 0.12, d: 0.12 }); this.noise({ f: 3400, type: 'bandpass', q: 5, v: 0.22, d: 0.06 }); },
        whoosh: () => this.noise({ f: 500, f2: 3200, type: 'bandpass', q: 0.9, v: 0.34, d: 0.24, a: 0.07 }), skid: () => this.noise({ f: 1500, f2: 420, type: 'bandpass', q: 0.8, v: 0.3, d: 0.42, a: 0.03 }), whistle: () => { this.tone({ f: 1500, f2: 420, v: 0.1, d: 0.62, a: 0.08 }); this.noise({ f: 2600, f2: 700, type: 'bandpass', q: 3, v: 0.12, d: 0.62, a: 0.1 }); },
        slam: () => { this.noise({ f: 2600, f2: 120, v: 0.85, d: 0.34 }); this.tone({ f: 150, f2: 32, v: 0.75, d: 0.42 }); this.tone({ f: 940, f2: 320, type: 'square', v: 0.07, d: 0.14 }); }, crack: () => { for (let i = 0; i < 4; i++) this.noise({ f: 2800 - i * 500, type: 'bandpass', q: 2, v: 0.3, d: 0.05, at: i * 0.045 }); }, cut: () => { this.noise({ f: 900, f2: 5200, type: 'bandpass', v: 0.32, d: 0.18, a: 0.03 }); this.tone({ f: 196, f2: 392, type: 'sawtooth', v: 0.05, d: 0.2 }); },
        gear: () => { for (let i = 0; i < 6; i++) { this.noise({ f: 700, type: 'bandpass', q: 3, v: 0.3, d: 0.05, at: i * 0.11 }); this.tone({ f: 88, f2: 60, v: 0.2, d: 0.08, at: i * 0.11 }); } },
        siren: () => { this.tone({ f: 290, f2: 520, type: 'triangle', v: 0.16, d: 1.3, a: 0.25 }); this.tone({ f: 520, f2: 280, type: 'triangle', v: 0.16, d: 1.6, at: 1.25 }); },
        cloth: () => this.noise({ f: 700, f2: 1800, type: 'bandpass', q: 0.6, v: 0.24, d: 0.22, a: 0.06 }), spirit: () => { this.tone({ f: 523, type: 'triangle', v: 0.14, d: 0.25 }); this.tone({ f: 784, type: 'triangle', v: 0.12, d: 0.35, at: 0.09 }); },
        alert: () => { this.tone({ f: 740, type: 'square', v: 0.05, d: 0.09 }); this.tone({ f: 740, type: 'square', v: 0.05, d: 0.09, at: 0.15 }); }, tick: () => this.noise({ f: 3800, type: 'bandpass', q: 9, v: 0.16, d: 0.025 }),
        water: () => { this.noise({ f: 500, f2: 1600, type: 'bandpass', q: 0.7, v: 0.4, d: 0.9, a: 0.2 }); for (let i = 0; i < 6; i++) this.tone({ f: 500 + Math.random() * 700, f2: 900 + Math.random() * 600, v: 0.03, d: 0.07, at: 0.1 + i * 0.11 }); },
        bigshot: () => { this.noise({ f: 900, f2: 40, v: 1, d: 2.2 }); this.tone({ f: 58, f2: 20, v: 0.9, d: 1.8 }); this.noise({ f: 300, f2: 90, v: 0.4, d: 1.6, at: 0.7, a: 0.4 }); },
        bell: () => { for (const [m, v] of [[1, 0.2], [2.01, 0.12], [2.76, 0.08], [5.4, 0.03]]) this.tone({ f: 392 * m, v, d: 2.6 / m, a: 0.004 }); }, phone: () => { for (let i = 0; i < 8; i++) this.tone({ f: i % 2 ? 960 : 800, type: 'triangle', v: 0.09, d: 0.05, at: i * 0.06 }); },
        clap: () => { for (let i = 0; i < 26; i++) this.noise({ f: 1500 + Math.random() * 900, type: 'bandpass', q: 1.4, v: 0.07 + Math.random() * 0.07, d: 0.04, at: Math.random() * 1.3 }); }, hammer: () => { for (let i = 0; i < 3; i++) { this.tone({ f: 640, f2: 420, type: 'triangle', v: 0.16, d: 0.14, at: i * 0.32 }); this.noise({ f: 2600, type: 'bandpass', q: 3, v: 0.26, d: 0.05, at: i * 0.32 }); } },
        thunder: () => { this.noise({ f: 500, f2: 70, v: 0.7, d: 1.8, a: 0.05 }); this.noise({ f: 1800, f2: 200, v: 0.35, d: 0.4 }); }, engine: () => { for (let i = 0; i < 12; i++) this.tone({ f: 70 + i * 2, f2: 52, type: 'sawtooth', v: 0.09, d: 0.07, at: i * 0.075 }); }, duck: () => { for (let i = 0; i < 2; i++) this.tone({ f: 430, f2: 300, type: 'sawtooth', v: 0.08, d: 0.12, at: i * 0.2 }); },
      }[n] || (() => { }))();
    },
    wind(on, v) {
      if (!this.ctx) return; if (!on) { if (this.loops.wind) { const w = this.loops.wind; w.g.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 1); setTimeout(() => { try { w.s.stop(); } catch (e) { } }, 1300); delete this.loops.wind; } return; }
      if (this.loops.wind) return; const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain(); s.buffer = this.noiseBuf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 0.7; g.gain.value = v || 0.05; l.frequency.value = 0.11; lg.gain.value = 190; l.connect(lg); lg.connect(f.frequency); s.connect(f); f.connect(g); g.connect(this.out); s.start(); l.start(); this.loops.wind = { s, g };
    },
    // 기타 줄: 칼플러스-스트롱
    pluck(f, t, v, len, dull) {
      const c = this.ctx, sr = c.sampleRate, n = Math.round(sr / f), L = Math.round(sr * (len || 1.8)), b = c.createBuffer(1, L, sr), d = b.getChannelData(0); let p = 0;
      const ring = new Float32Array(n); for (let i = 0; i < n; i++) { const r = Math.random() * 2 - 1; p = p * (dull || 0.5) + r * (1 - (dull || 0.5)); ring[i] = p; }
      for (let i = 0; i < L; i++) { const k = i % n, m = (k + 1) % n; d[i] = ring[k]; ring[k] = (ring[k] * 0.5 + ring[m] * 0.5) * 0.9965; }
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(this.mus); s.start(t);
    },
    drum(t, f, v, d) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.4, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(this.mus); o.start(t); o.stop(t + d + 0.05); },
    snare(t, v) { const c = this.ctx, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noiseBuf; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.6; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11); s.connect(f); f.connect(g); g.connect(this.mus); s.start(t, Math.random()); s.stop(t + 0.15); },
    music(name) {
      if (!this.ctx) { this.want = name; return; } if (this.song === name) return; this.song = name; clearInterval(this.timer); const S = SONGS[name]; if (!S) return;
      let step = 0, next = this.ctx.currentTime + 0.15; const hz = m => 440 * Math.pow(2, (m - 69) / 12);
      this.timer = setInterval(() => {
        while (next < this.ctx.currentTime + 0.35) {
          const bar = Math.floor(step / S.len) % S.bars.length, i = step % S.len, B = S.bars[bar];
          const low = B.l && B.l[i], hi = B.h && B.h[i]; if (low) this.pluck(hz(low), next, 0.34, 2.2, 0.72); if (hi) this.pluck(hz(hi), next, 0.26, 2, 0.42);
          const p = S.drum && S.drum[i % S.drum.length]; if (p === 'k') this.drum(next, 96, 0.5, 0.16); if (p === 's') this.snare(next, 0.12); if (p === 'g') this.snare(next, 0.05); if (p === 'b') this.drum(next, 58, 0.8, 0.5);
          step++; next += S.beat;
        }
      }, 90);
    },
  };
  const _ = 0;
  const SONGS = {
    title: { beat: 0.42, len: 8, bars: [{ l: [50, _, _, _, 57, _, _, _], h: [_, _, 74, _, 73, _, 69, _] }, { l: [47, _, _, _, 54, _, _, _], h: [66, _, _, 69, _, _, 62, _] }, { l: [43, _, _, _, 50, _, _, _], h: [_, _, 71, _, 69, _, 66, _] }, { l: [45, _, _, _, 52, _, _, _], h: [64, _, _, _, 61, _, _, _] }] },
    wind: { beat: 0.46, len: 8, bars: [{ l: [50, _, _, _, 57, _, _, _], h: [_, _, 66, _, 69, _, _, _] }, { l: [45, _, _, _, 52, _, _, _], h: [_, _, 64, _, 61, _, _, _] }, { l: [47, _, _, _, 54, _, _, _], h: [_, _, 62, _, 66, _, _, _] }, { l: [43, _, _, _, _, _, _, _], h: [62, _, _, _, _, _, _, _] }] },
    mock: { beat: 0.19, len: 16, drum: 'k.g.s.gkk.g.s.gg', bars: [{ l: [38, _, _, 38, _, _, 45, _, 38, _, _, 38, _, 45, _, _], h: [62, _, 66, _, 69, _, _, 66, _, _, 62, _, 64, _, 66, _] }, { l: [43, _, _, 43, _, _, 50, _, 43, _, _, 43, _, 50, _, _], h: [71, _, 69, _, 66, _, _, 62, _, _, 64, _, _, _, _, _] }, { l: [38, _, _, 38, _, _, 45, _, 38, _, _, 38, _, 45, _, _], h: [62, _, 66, _, 69, _, _, 74, _, _, 73, _, 69, _, 66, _] }, { l: [45, _, _, 45, _, _, 52, _, 45, _, _, 45, _, 47, _, 49], h: [64, _, _, 66, _, _, 64, _, 61, _, _, _, _, _, _, _] }] },
    barrage: { beat: 0.25, len: 8, drum: 'b...b.b.', bars: [{ l: [26, _, _, _, _, _, _, _] }, { l: [26, _, _, _, 27, _, _, _] }] },
    night: { beat: 0.55, len: 8, bars: [{ l: [38, _, _, _, _, _, _, _], h: [_, _, _, _, 65, _, _, _] }, { l: [36, _, _, _, _, _, _, _], h: [_, _, 64, _, _, _, _, _] }, { l: [34, _, _, _, _, _, _, _], h: [_, _, _, _, 62, _, 65, _] }, { l: [33, _, _, _, _, _, _, _], h: [61, _, _, _, _, _, _, _] }] },
    fight: { beat: 0.17, len: 16, drum: 'k..gs..kk.kgs.gg', bars: [{ l: [40, _, 40, _, _, 47, _, _, 40, _, 40, _, 43, _, 47, _], h: [64, _, _, 67, _, _, 71, _, _, _, 69, _, 67, _, _, _] }, { l: [36, _, 36, _, _, 43, _, _, 36, _, 36, _, 40, _, 43, _], h: [64, _, _, 67, _, _, 72, _, _, _, 71, _, 67, _, _, _] }, { l: [43, _, 43, _, _, 50, _, _, 43, _, 43, _, 47, _, 50, _], h: [67, _, _, 71, _, _, 74, _, _, _, 71, _, 69, _, _, _] }, { l: [38, _, 38, _, _, 45, _, _, 38, _, 38, _, 42, _, 45, _], h: [66, _, _, 69, _, _, 66, _, _, _, 62, _, 63, _, _, _] }] },
    field: { beat: 0.3, len: 6, bars: [{ l: [43, _, 50, _, 50, _], h: [71, _, _, 74, _, 71] }, { l: [36, _, 48, _, 48, _], h: [72, _, _, 67, _, _] }, { l: [43, _, 50, _, 50, _], h: [71, _, 69, 67, _, 62] }, { l: [38, _, 50, _, 50, _], h: [66, _, _, 69, _, _] }] },
  };
  // 글로 적은 악보: 숫자는 음높이, 점은 쉼. 처음 화면의 가락(74 73 69)이 때마다 다른 옷을 입고 돌아온다
  const N = t => t.trim().split(/\s+/).map(x => (x === '.' ? _ : +x)), B = (l, h) => ({ l: N(l), h: N(h) }), roll = (r, f, o) => B(`${r} . ${f} . ${o} . ${f} . ${o} . ${f} .`, '. . . . . . . . . . . .');
  const R = (r, f, o, h) => ({ ...roll(r, f, o), h: N(h) }), M = (r, f) => N(`${r} . . . ${f} . . . ${r} . . . ${f} . . .`), G = (r, f) => N(`${r} . ${r} . ${f} . ${r} . ${r + 12} . ${f} . ${r} . ${f} .`), T = (r, f) => N(`${r} ${r} . ${r} . ${r} ${f} . ${r} ${r} . ${r} . ${r} ${f} .`);
  Object.assign(SONGS, {
    elegy: { beat: 0.6, len: 8, bars: [B('38 . . . 45 . . .', '. . 74 . 72 . 69 .'), B('34 . . . 41 . . .', '65 . . 69 . . 62 .'), B('43 . . . 50 . . .', '. . 70 . 69 . 65 .'), B('33 . . . 45 . . .', '64 . . . 61 . . .'), B('38 . . . 45 . . .', '. . 62 . 65 . 69 .'), B('41 . . . 48 . . .', '72 . . 69 . . 65 .'), B('43 . . . 50 . . .', '. . 67 . 65 . 64 .'), B('38 . . . . . . .', '62 . . . . . . .')] },
    parade: { beat: 0.21, len: 16, drum: 'k...s...k.k.s.ss', bars: [{ l: M(38, 45), h: N('69 . 69 69 74 . . . 73 . . . 74 . . .') }, { l: M(43, 50), h: N('76 . . . 74 . . . 71 . . . . . . .') }, { l: M(45, 52), h: N('73 . 73 73 76 . . . 74 . . . 73 . . .') }, { l: M(38, 45), h: N('74 . . . 69 . . . 66 . . . 62 . . .') }] },
    victory: { beat: 0.19, len: 12, drum: 'k..g.gs..g.g', bars: [R(43, 50, 55, '74 . . 71 . . 74 . . 79 . .'), R(36, 43, 48, '76 . . 72 . . 67 . . . . .'), R(38, 45, 50, '74 . . 69 . . 66 . . 69 . .'), R(43, 50, 55, '71 . . 67 . . 62 . . . . .')] },
    tide: { beat: 0.2, len: 12, drum: 'b...........', bars: [R(38, 45, 50, '. . . . . . 74 . . 73 . 69'), R(35, 42, 47, '66 . . . . . 69 . . 62 . .'), R(43, 50, 55, '. . . . . . 71 . . 69 . 66'), R(33, 40, 45, '64 . . . . . 61 . . . . .'), R(42, 49, 54, '69 . . 73 . . 76 . . 73 . .'), R(43, 50, 55, '74 . . 71 . . 67 . . . . .'), R(40, 47, 52, '67 . . 71 . . 76 . . 74 . .'), R(33, 40, 45, '73 . . . . . 69 . . . . .')] },
    storm: { beat: 0.15, len: 16, drum: 'b..kb..kb.k.b.ss', bars: [{ l: T(40, 43), h: N('76 . . . . . . . 75 . . . 71 . . .') }, { l: T(36, 40), h: N('72 . . . . . 71 . 67 . . . . . . .') }, { l: T(45, 48), h: N('69 . . 72 . . 76 . . . 75 . . . . .') }, { l: T(35, 42), h: N('71 . . . 75 . . . 78 . . . 75 . 71 .') }] },
    march: { beat: 0.2, len: 16, drum: 'k..gs.gsk..gs.gg', bars: [{ l: M(38, 45), h: N('62 . . . 65 . . 69 . . 69 . 67 . 65 .') }, { l: M(34, 41), h: N('70 . . . 69 . . 65 . . . . 62 . . .') }, { l: M(43, 50), h: N('67 . . . 70 . . 74 . . 72 . 70 . 67 .') }, { l: M(45, 52), h: N('69 . . . 73 . . 69 . . . . 64 . . .') }, { l: M(41, 48), h: N('72 . . . 69 . . 65 . . 69 . 72 . . .') }, { l: M(36, 43), h: N('70 . . . 67 . . 64 . . . . 67 . . .') }, { l: M(34, 41), h: N('65 . 67 . 69 . . 74 . . 72 . 70 . 69 .') }, { l: M(45, 49), h: N('67 . . . 64 . . . 61 . . . . . . .') }] },
    snow: { beat: 0.5, len: 8, bars: [B('38 . . . . . . .', '81 . . . 77 . . .'), B('45 . . . . . . .', '. . 76 . . . . .'), B('34 . . . . . . .', '77 . . . 74 . . .'), B('41 . . . . . . .', '. . 72 . . . 69 .'), B('43 . . . . . . .', '74 . . . 70 . . .'), B('38 . . . . . . .', '. . 69 . . . . .'), B('40 . . . . . . .', '67 . . . 64 . . .'), B('45 . . . 33 . . .', '. . 61 . . . . .')] },
    harbor: { beat: 0.2, len: 12, drum: 'k..g..s..g.g', bars: [R(40, 47, 52, '71 . 74 76 . . 74 . 71 69 . .'), R(38, 45, 50, '69 . 71 74 . . 69 . 66 62 . .'), R(36, 43, 48, '67 . 71 72 . . 76 . 74 71 . .'), R(35, 42, 47, '71 . . 66 . . 63 . . . . .')] },
    boss: { beat: 0.16, len: 16, drum: 'k.k.s..kk.k.s.gg', bars: [{ l: G(38, 41), h: N('74 . . . 73 . . . 69 . . . 68 . . .') }, { l: G(39, 42), h: N('70 . . . . . 69 . 66 . . . 63 . . .') }, { l: G(38, 41), h: N('62 . 65 . 69 . 74 . . . 77 . 76 . . .') }, { l: G(33, 37), h: N('73 . . . 76 . . . 69 . . . . . . .') }] },
    final: { beat: 0.17, len: 16, drum: 'k..gk.s.k.kgs.gg', bars: [{ l: G(35, 42), h: N('66 . . . 74 . . . 73 . . . 69 . . .') }, { l: G(43, 50), h: N('71 . . . . . 69 . 66 . . . 62 . . .') }, { l: G(38, 45), h: N('66 . . 69 . . 74 . . . 76 . 78 . . .') }, { l: G(33, 40), h: N('76 . . . 73 . . . 69 . . . 64 . . .') }, { l: G(35, 42), h: N('78 . . . . . 76 . 74 . . . 73 . . .') }, { l: G(43, 50), h: N('71 . . 74 . . 79 . . . 78 . 74 . . .') }, { l: G(40, 47), h: N('76 . . . 74 . . . 71 . . . 67 . . .') }, { l: G(33, 40), h: N('69 . . . 73 . . . 76 . . . 69 . . .') }] },
    route_w: { beat: 0.32, len: 6, bars: [B('43 . 50 . 55 .', '74 . . 73 . 71'), B('42 . 50 . 54 .', '69 . . . . .'), B('40 . 47 . 52 .', '67 . . 71 . 74'), B('36 . 43 . 48 .', '76 . . . . .'), B('43 . 50 . 55 .', '79 . . 78 . 74'), B('38 . 45 . 50 .', '73 . . 74 . 69'), B('36 . 43 . 48 .', '72 . . 71 . 67'), B('43 . . . . .', '67 . . . . .')] },
    route_d: { beat: 0.4, len: 8, drum: 'b..gs..g', bars: [B('38 . . 38 45 . . .', '. . 74 . 73 . 69 .'), B('34 . . 34 41 . . .', '65 . . 69 . . 62 .'), B('43 . . 43 50 . . .', '. . 70 . 69 . 65 .'), B('45 . . 45 52 . . .', '64 . . . 61 . . .'), B('41 . . 41 48 . . .', '69 . . 72 . . 77 .'), B('36 . . 36 43 . . .', '76 . . . 72 . . .'), B('34 . . 34 41 . . .', '74 . . 70 . . 65 .'), B('45 . . 45 33 . . .', '69 . . . . . . .')] },
  });

  root.UI = { $, el, esc, calm, Settings, saveSettings, Store, wait, rest, Press, img, pic, ready, ahead, Dye, Snd };
})(window);
