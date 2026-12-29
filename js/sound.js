// 소리: 배경음은 assets/music의 mp3를 두 대의 재생기로 번갈아 틀고, 효과음은 assets/sound/fx.js에 묶어 둔 것을 쓴다. 출처는 assets/sound/CREDITS.txt
(function (root) {
  'use strict';
  const { Settings } = root.UI, FILE = location.protocol === 'file:';

  // 장면 이름마다 쓰는 곡. s는 이야기와 정비소, b는 전투. 한 줄에 여러 곡이면 들은 지 오래된 것부터 튼다
  const SONGS = {
    title: { s: ['the-hope'] },
    wind: { s: ['patience-party', 'la-citadelle', 'lonely-mountain'], b: ['lonely-mountain', 'dreams-of-vain'] },
    mock: { s: ['the-britons', 'magic-in-the-garden'], b: ['adventure'] },
    field: { s: ['champ-de-tournesol', 'landras-dream', 'painting-room', 'pond'], b: ['adventure', 'dreams-of-vain', 'black-knight'] },
    night: { s: ['night-vigil', 'hidden-truth', 'bleu', 'village-ruins'], b: ['guerilla-tactics', 'travelers-notebook', 'lonely-mountain'] },
    elegy: { s: ['aftermath', 'piano-magic-motive', 'nostalgic-piano', 'the-promise', 'what-is-left'], b: ['the-sad-battle', 'go-on-without-me'] },
    parade: { s: ['goldcrest'], b: ['some-militaristic-tune'] },
    victory: { s: ['heroic-adventure'] },
    tide: { s: ['aquatic-city-vanished'], b: ['rulers-of-our-lands'] },
    storm: { s: ['night-attack'], b: ['night-attack'] },
    snow: { s: ['ice-and-snow', 'snowfall'], b: ['nordic-wist'] },
    harbor: { s: ['windy-old-weather'], b: ['qazijamjam'] },
    route_w: { s: ['romantic-inspiration', 'shining-stars', 'fantasy-orchestral-theme'], b: ['go-on-without-me'] },
    route_d: { s: ['think-about-it', 'mothership', 'rulers-of-our-lands'], b: ['black-knight'] },
    barrage: { b: ['evil-incoming', 'the-battlefield'] },
    fight: { b: ['action-strike', 'determined-pursuit', 'kings-trailer'] },
    march: { b: ['laments-of-the-war', 'black-knight'] },
    boss: { b: ['epic-boss-battle', 'determined-pursuit'] },
    final: { s: ['fantasy-orchestral-theme'], b: ['honor-bound', 'emotional-blockbuster-2'] },
  };
  const XF = 2.4; // 곡이 끝나기 전에 처음과 겹쳐 잇는 시간(초)
  const SILENT = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIAfAAABAAgAZGF0YQAAAAA=';
  const heard = {}; let beat = 0;

  // 재생기 한 대. 크기는 목표까지 조금씩 옮긴다
  function deck() {
    const a = new Audio(); a.preload = 'auto'; const d = { a, g: null, k: 0, to: 0, step: 0.05, id: '' };
    d.put = () => { if (d.g) d.g.gain.value = d.k; else a.volume = Math.max(0, Math.min(1, d.k * level())); };
    d.fade = (to, ms) => { d.to = to; d.step = Math.abs(to - d.k) / Math.max(1, ms / 40); run(); };
    a.addEventListener('timeupdate', () => { if (d === Snd.on && d.id && a.duration && a.duration - a.currentTime < XF) Snd.swap(d.id, XF * 1000, true); });
    a.addEventListener('ended', () => { if (d === Snd.on && d.id) { a.currentTime = 0; a.play().catch(() => { }); } });
    a.addEventListener('error', () => { if (d === Snd.on) d.id = ''; }); return d;
  }
  const level = () => Settings.music * 0.9;
  let timer = 0;
  function run() {
    if (timer) return; timer = setInterval(() => {
      let busy = false; for (const d of Snd.decks) { if (d.k === d.to) continue; d.k = Math.abs(d.to - d.k) <= d.step ? d.to : d.k + Math.sign(d.to - d.k) * d.step; d.put(); if (d.k !== d.to) busy = true; else if (!d.k) { d.a.pause(); d.id = ''; } }
      if (!busy) { clearInterval(timer); timer = 0; }
    }, 40);
  }

  const Snd = {
    ctx: null, out: null, mus: null, decks: [], on: null, song: null, want: undefined, bufs: {}, last: {}, seed: '',
    // 첫 누름에서 연다. 브라우저는 그 전에 소리를 내지 못하게 한다
    init() {
      if (this.ctx) { if (this.ctx.state === 'suspended' && !document.hidden) this.ctx.resume().catch(() => { }); return; }
      const A = root.AudioContext || root.webkitAudioContext; if (!A) return; try { this.ctx = new A(); } catch (e) { return; }
      const c = this.ctx, lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 8; lim.attack.value = 0.002; lim.release.value = 0.16;
      this.out = c.createGain(); this.mus = c.createGain(); this.duck = c.createGain(); this.out.connect(lim); lim.connect(c.destination); this.mus.connect(this.duck); this.duck.connect(c.destination); this.level();
      this.decks = [deck(), deck()]; for (const d of this.decks) {
        // 파일로 바로 열면 재생기를 섞는 길이 막혀 있어 재생기의 크기를 직접 바꾼다
        if (!FILE) try { d.g = c.createGain(); d.g.gain.value = 0; c.createMediaElementSource(d.a).connect(d.g); d.g.connect(this.mus); } catch (e) { d.g = null; }
        d.a.src = SILENT; d.a.play().catch(() => { });
      }
      this.fetch(); if (this.want !== undefined) { const w = this.want; this.want = undefined; this.music(...w); }
      if (this.windy) { const w = this.windy; this.windy = null; this.wind(true, w); }
      document.addEventListener('visibilitychange', () => { if (document.hidden) { for (const d of this.decks) d.a.pause(); c.suspend().catch(() => { }); } else { c.resume().catch(() => { }); if (this.on && this.on.id) this.on.a.play().catch(() => { }); } });
    },
    level() { if (!this.ctx) return; this.out.gain.value = Settings.sound; this.mus.gain.value = level(); for (const d of this.decks) d.put(); },

    /* 효과음 */
    fetch() { // 묶음을 받아 풀어 둔다. 첫 누름보다 먼저 불러도 된다
      if (this.got) return this.got; return (this.got = new Promise(done => { const s = document.createElement('script'); s.src = 'assets/sound/fx.js'; s.async = true; s.onload = () => this.unpack().then(done, done); s.onerror = () => { this.got = null; done(); }; document.head.append(s); }));
    },
    async unpack() {
      const O = root.OfflineAudioContext || root.webkitOfflineAudioContext, P = root.SoundPack || {}; if (!O) return; const c = new O(1, 1, 44100);
      for (const n in P) { this.bufs[n] = []; for (const q of P[n]) { const t = atob(q.d), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); q.d = ''; try { const b = await new Promise((r, x) => { const p = c.decodeAudioData(u.buffer, r, x); if (p && p.catch) p.catch(x); }); this.bufs[n].push({ b, v: q.v || 1, r: q.r || 0 }); } catch (e) { /* 풀지 못한 소리는 건너뛴다 */ } } }
      if (this.windy && this.ctx) { const w = this.windy; this.windy = null; this.wind(true, w); }
    },
    play(n, k) {
      if (!this.ctx || this.ctx.state !== 'running' || !Settings.sound) return; const L = this.bufs[n]; if (!L || !L.length) return; const c = this.ctx, now = c.currentTime, w = this.last[n] || (this.last[n] = { t: -1, i: -1 });
      if (now - w.t < 0.034) return; let i = Math.floor(Math.random() * L.length); if (L.length > 1 && i === w.i) i = (i + 1) % L.length; w.t = now; w.i = i;
      const q = L[i], s = c.createBufferSource(), g = c.createGain(); s.buffer = q.b; if (q.r) s.playbackRate.value = 1 + (Math.random() * 2 - 1) * q.r; g.gain.value = q.v * (k || 1); s.connect(g); g.connect(this.out); s.start();
      if (n === 'bigshot' || n === 'boom' || n === 'slam') { const d = this.duck.gain, low = n === 'bigshot' ? 0.25 : 0.55; d.cancelScheduledValues(now); d.setTargetAtTime(low, now, 0.02); d.setTargetAtTime(1, now + (n === 'bigshot' ? 1.4 : 0.35), 0.5); }
    },
    wind(on, v) {
      if (!on) { this.windy = null; const w = this.gust; if (w) { this.gust = null; w.g.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4); setTimeout(() => { try { w.s.stop(); } catch (e) { /* 이미 멎었다 */ } }, 2400); } return; }
      const k = v || 0.05; if (this.gust) return; const L = this.bufs.wind; if (!this.ctx || !L || !L.length) { this.windy = k; return; }
      const c = this.ctx, s = c.createBufferSource(), g = c.createGain(); s.buffer = L[0].b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(L[0].v * k * 20, c.currentTime, 0.8); s.connect(g); g.connect(this.out); s.start(0, Math.random() * L[0].b.duration); this.gust = { s, g };
    },

    /* 배경음 */
    pick(name, where) {
      const S = SONGS[name]; if (!S) return ''; const L = S[where] || S.s || S.b, h = id => { let x = 7; for (const ch of this.seed + id) x = (x * 31 + ch.charCodeAt(0)) % 9973; return x; };
      return L.slice().sort((a, b) => (heard[a] || 0) - (heard[b] || 0) || h(a) - h(b))[0];
    },
    music(name, where) {
      where = where || 's'; if (!this.ctx) { this.want = [name, where]; return; } const key = name ? name + '.' + where : null; if (this.song === key) return; this.song = key;
      const id = name ? this.pick(name, where) : ''; if (!id) { if (this.on) { this.on.fade(0, 900); this.on = null; } return; } if (this.on && this.on.id === id) return; heard[id] = ++beat; this.swap(id, this.on ? 1100 : 500);
    },
    swap(id, ms, loop) {
      const old = this.on, d = this.decks.find(x => x !== old && x.to === 0) || this.decks.find(x => x !== old); this.on = d; if (old) old.fade(0, ms);
      d.k = 0; d.put(); d.id = id; d.a.src = `assets/music/${id}.mp3`; d.a.play().then(() => { if (this.on === d) d.fade(1, loop ? ms * 0.6 : ms); }).catch(() => { d.fade(1, ms); });
    },
  };
  Snd.SONGS = SONGS; root.UI.Snd = Snd;
  addEventListener('load', () => setTimeout(() => Snd.fetch(), 600)); // 첫 화면이 뜬 뒤에 받는다
})(window);
