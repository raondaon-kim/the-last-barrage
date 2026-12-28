// 파티클: 중력, 바람, 공기 저항, 땅에 튕기기를 계산하고 셀 그림처럼 납작한 색과 먹선으로 그린다.
// 물리는 초당 24번만 갱신한다. 손그림 효과와 같은 박자로 끊어 움직이게 하려는 것이다.
// 좌표는 전투 장면의 세계 좌표다: x는 공격하는 쪽이 보는 방향이 +, y는 땅이 0이고 위로 갈수록 작아진다
(function (root) {
  'use strict';
  const INK = '#26242e', STEP = 1 / 24;

  // 배경마다 땅에서 튀는 것의 색: [밝은 면, 그늘]
  const DIRT = { salt: ['#EEF1F8', '#A9B6D2'], night: ['#A9BCEB', '#5F76B4'], barley: ['#B98A5C', '#7E5638'], earth: ['#A88A6C', '#6E5646'], stone: ['#B9BAC4', '#74768A'] };
  const PUFF = { salt: ['#F4F6FB', '#B9C4DC'], night: ['#A5B6E6', '#6A7FBE'], barley: ['#D9BE93', '#A98558'], earth: ['#CDB79C', '#9A8068'], stone: ['#D3D5DE', '#979AAE'], smoke: ['#8D8A94', '#5A5763'], dark: ['#5D5A66', '#3A3844'], white: ['#FFFFFF', '#D6DBE8'] };

  class Particles {
    constructor(seed) { this.list = []; this.acc = 0; this.seed = seed || 1; this.wind = 0; }
    rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
    range(a, b) { return a + (b - a) * this.rnd(); }
    add(p) { if (this.list.length < 1400) this.list.push(Object.assign({ x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, r: 8, t: 0, life: 1, g: 0, drag: 0, layer: 1 }, p)); }
    clear() { this.list.length = 0; }

    /* ───── 뿌리기 ───── */
    // 땅이나 장갑에서 떨어져 나온 덩어리
    chunks(x, y, n, look, o = {}) {
      const c = o.color || DIRT[look] || DIRT.salt;
      for (let i = 0; i < n; i++) {
        const an = this.range(o.a0 == null ? -2.7 : o.a0, o.a1 == null ? -0.4 : o.a1), v = this.range(0.35, 1) * (o.v || 900);
        const k = 5 + Math.floor(this.rnd() * 3), shape = Array.from({ length: k }, (_, j) => [j / k * 6.283 + this.range(-0.25, 0.25), this.range(0.65, 1.15)]);
        this.add({ kind: 'chunk', x: x + this.range(-1, 1) * (o.w || 30), y, vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v, a: this.rnd() * 6, va: this.range(-14, 14), r: this.range(0.4, 1) * (o.r || 13), g: 2300, drag: 0.4, life: this.range(0.8, 1.6), c, shape, layer: this.rnd() < 0.3 ? 0 : 1 });
      }
    }
    // 불꽃: 진행 방향으로 늘어난 뾰족한 조각
    sparks(x, y, n, o = {}) {
      const cols = o.cols || ['#FFFFFF', '#FFE28A', '#FFC23D', '#F07F2E'];
      for (let i = 0; i < n; i++) { const an = this.range(o.a0 == null ? -3.14 : o.a0, o.a1 == null ? 3.14 : o.a1), v = this.range(0.3, 1) * (o.v || 1500); this.add({ kind: 'spark', x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, r: this.range(0.5, 1) * (o.r || 7), g: 900, drag: 3.2, life: this.range(0.16, 0.42), c: cols[Math.floor(this.rnd() * cols.length)] }); }
    }
    // 뭉게뭉게: 커졌다가 줄어들며 사라진다
    puffs(x, y, n, tone, o = {}) {
      n = Math.round(n * 1.7); for (let i = 0; i < n; i++) { const an = this.range(o.a0 == null ? -3.14 : o.a0, o.a1 == null ? 0 : o.a1), v = this.range(0.15, 1) * (o.v || 300); this.add({ kind: 'puff', x: x + this.range(-1, 1) * (o.w || 40), y: y - this.rnd() * (o.h || 14), vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v * (o.flat || 0.6) - (o.up || 0), r: (0.28 + 0.72 * Math.pow(this.rnd(), 1.6)) * (o.r || 46), drag: 2.6, life: this.range(0.45, 0.95) * (o.life || 1), t: -this.rnd() * (o.spread || 0), tone, layer: o.layer == null ? (this.rnd() < 0.5 ? 0 : 1) : o.layer }); }
    }
    straw(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const an = this.range(-2.8, -0.35), v = this.range(0.3, 1) * (o.v || 800); this.add({ kind: 'straw', x: x + this.range(-1, 1) * (o.w || 50), y, vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v, a: this.rnd() * 6, va: this.range(-11, 11), r: this.range(14, 34), g: 1000, drag: 1.7, life: this.range(0.8, 1.7), c: ['#E9C25F', '#C9992F', '#A6761F'][i % 3], layer: this.rnd() < 0.35 ? 0 : 1 }); } }
    casing(x, y) { this.add({ kind: 'casing', x, y, vx: this.range(-420, -180), vy: this.range(-720, -430), a: 0, va: this.range(-24, 24), r: 8, g: 2400, drag: 0.3, life: 1.3 }); }
    drops(x, y, n, c, o = {}) { for (let i = 0; i < n; i++) { const an = this.range(o.a0 == null ? -3.0 : o.a0, o.a1 == null ? -0.1 : o.a1), v = this.range(0.3, 1) * (o.v || 760); this.add({ kind: 'drop', x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, r: this.range(4, 13), g: 2100, drag: 0.7, life: 1.3, c }); } }
    // 부서진 판: 손으로 그린 조각(fx/debris의 칸 번호)
    plates(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const an = this.range(-2.6, -0.5), v = this.range(0.45, 1) * (o.v || 1250); this.add({ kind: 'plate', cell: (o.cells || [0, 1, 2, 3, 4, 5])[Math.floor(this.rnd() * (o.cells || [0, 1, 2, 3, 4, 5]).length)], x: x + this.range(-60, 60), y: y + this.range(-50, 50), vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v, a: this.rnd() * 6, va: this.range(-13, 13), r: this.range(0.55, 1) * (o.r || 66), g: 2300, drag: 0.25, life: this.range(1.3, 2.2) }); } }
    // 땅을 따라 퍼지는 고리
    ring(x, y, o = {}) { this.add({ kind: 'ring', x, y, r: o.r || 420, life: o.life || 0.42, c: o.c || '#FFFFFF', flat: o.flat == null ? 0.2 : o.flat, layer: o.layer == null ? 0 : o.layer }); }

    /* ───── 움직이기 ───── */
    update(dt) {
      this.acc += dt; let moved = false;
      while (this.acc >= STEP) {
        this.acc -= STEP; moved = true;
        for (const p of this.list) {
          p.t += STEP; if (p.t < 0 || p.kind === 'ring') continue;
          const d = Math.exp(-p.drag * STEP); p.vx = p.vx * d + this.wind * STEP * (p.kind === 'puff' || p.kind === 'straw' ? 1 : 0.1); p.vy = p.vy * (p.kind === 'puff' || p.kind === 'straw' || p.kind === 'spark' ? d : 1) + p.g * STEP; p.x += p.vx * STEP; p.y += p.vy * STEP; p.a += p.va * STEP;
          const floor = -p.r * (p.kind === 'plate' ? 0.25 : 0.4);
          if (p.kind !== 'puff' && p.kind !== 'spark' && p.y > floor && p.vy > 0) {
            p.y = floor; if (p.kind === 'drop') { p.flat = 1; p.vx = p.vy = 0; p.g = 0; continue; }
            p.vy *= p.kind === 'straw' ? 0 : -0.36; p.vx *= 0.55; p.va *= 0.5; if (Math.abs(p.vy) < 110) { p.vy = 0; p.g = 0; p.va = 0; p.vx *= 0.4; }
          }
        }
      }
      if (moved) this.list = this.list.filter(p => p.t < p.life);
      return moved;
    }

    /* ───── 그리기 ───── */
    draw(g, layer, debris) {
      const L = this.list.filter(p => p.layer === layer && p.t >= 0); if (!L.length) return;
      // 뭉게구름은 먹선 → 그늘 → 밝은 면 순서로 한꺼번에 칠해 서로 붙게 한다
      const puffs = L.filter(p => p.kind === 'puff');
      if (puffs.length) {
        const size = p => { const k = p.t / p.life; return p.r * (k < 0.22 ? 0.35 + 0.65 * k / 0.22 : k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45); };
        g.fillStyle = INK; g.beginPath(); for (const p of puffs) { const r = size(p); if (r < 2) continue; g.moveTo(p.x + r + 3.5, p.y); g.arc(p.x, p.y, r + 3.5, 0, 6.3); } g.fill();
        for (const [i, off] of [[1, 0], [0, 0.24]]) for (const tone of new Set(puffs.map(p => p.tone))) { g.fillStyle = PUFF[tone][i]; g.beginPath(); for (const p of puffs) { if (p.tone !== tone) continue; const r = size(p); if (r < 2) continue; const q = i ? r : r * 0.8; g.moveTo(p.x - r * off * 0.6 + q, p.y - r * off); g.arc(p.x - r * off * 0.6, p.y - r * off, q, 0, 6.3); } g.fill(); }
      }
      for (const p of L) {
        if (p.kind === 'puff') continue; const end = Math.min(1, (p.life - p.t) / 0.25);
        if (p.kind === 'ring') { const k = p.t / p.life, r = p.r * (1 - Math.pow(1 - k, 3)), w = 46 * (1 - k); g.fillStyle = p.c; g.strokeStyle = INK; g.lineWidth = 3.5; g.beginPath(); g.ellipse(p.x, p.y, r, r * p.flat, 0, 0, 6.3); g.ellipse(p.x, p.y, Math.max(1, r - w), Math.max(1, (r - w) * p.flat), 0, 6.3, 0, true); g.fill('evenodd'); g.stroke(); continue; }
        if (p.kind === 'spark') { const v = Math.hypot(p.vx, p.vy) || 1, l = Math.min(190, 24 + v * 0.085), ux = p.vx / v, uy = p.vy / v, w = p.r * end; g.fillStyle = p.c; g.beginPath(); g.moveTo(p.x + ux * w * 1.6, p.y + uy * w * 1.6); g.lineTo(p.x - uy * w * 0.5, p.y + ux * w * 0.5); g.lineTo(p.x - ux * l, p.y - uy * l); g.lineTo(p.x + uy * w * 0.5, p.y - ux * w * 0.5); g.fill(); continue; }
        g.save(); g.translate(p.x, p.y);
        if (p.kind === 'drop') { g.fillStyle = p.c; g.beginPath(); if (p.flat) g.ellipse(0, p.r * 0.4, p.r * 1.7 * end, p.r * 0.45 * end, 0, 0, 6.3); else { const an = Math.atan2(p.vy, p.vx); g.rotate(an); g.moveTo(p.r, 0); g.arc(0, 0, p.r, -1.2, 1.2); g.lineTo(-p.r * 2.4, 0); } g.closePath(); g.lineWidth = 5; g.strokeStyle = INK; g.stroke(); g.fill(); }
        else {
          g.rotate(p.a); g.scale(end, end);
          if (p.kind === 'chunk') { const path = q => { g.beginPath(); p.shape.forEach(([a, r], i) => g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r * p.r * q, Math.sin(a) * r * p.r * q)); g.closePath(); }; path(1); g.lineWidth = 5; g.lineJoin = 'round'; g.strokeStyle = INK; g.stroke(); g.fillStyle = p.c[1]; g.fill(); g.rotate(-p.a); g.translate(-p.r * 0.14, -p.r * 0.2); g.rotate(p.a); path(0.68); g.fillStyle = p.c[0]; g.fill(); }
          else if (p.kind === 'straw') { g.strokeStyle = INK; g.lineCap = 'round'; g.lineWidth = 6.5; g.beginPath(); g.moveTo(-p.r, 0); g.quadraticCurveTo(0, p.r * 0.3, p.r, 0); g.stroke(); g.strokeStyle = p.c; g.lineWidth = 3.4; g.stroke(); }
          else if (p.kind === 'casing') { g.fillStyle = '#D9A93A'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.rect(-10, -4, 20, 8); g.stroke(); g.fill(); g.fillStyle = '#8C6420'; g.fillRect(-10, 1, 20, 3); }
          else if (p.kind === 'plate' && debris && debris.ok) { const w = debris.width / 4, h = debris.height / 2, s = p.r * 2 / w; g.drawImage(debris, (p.cell % 4) * w, Math.floor(p.cell / 4) * h, w, h, -w * s / 2, -h * s / 2, w * s, h * s); }
        }
        g.restore();
      }
    }
  }
  root.Particles = Particles; root.Particles.DIRT = DIRT;
})(typeof window !== 'undefined' ? window : globalThis);
