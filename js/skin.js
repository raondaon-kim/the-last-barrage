// 갈래 개조의 겉모습: 기체 그림에서 칠이 진한 곳(표식 색)만 골라 고른 색으로 바꾼다. 선과 그늘은 그대로 둔다
(function (root) {
  'use strict';
  const plain = new Set(); // 픽셀을 읽지 못해 원래 색으로 두는 그림
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  function get(key, img, color) {
    const Dye = root.UI.Dye, k = 'skin' + key + color, old = Dye.get(k); if (old) return old; if (plain.has(k)) return img; const w = img.width || img.naturalWidth, h = img.height || img.naturalHeight; if (!w) return img; const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0);
    let d; try { d = x.getImageData(0, 0, w, h); } catch (e) { plain.add(k); return img; } // 파일로 바로 열면 픽셀을 읽지 못하는 브라우저가 있다. 그때는 원래 색 그대로 둔다
    const [R, G, B] = hex(color), tl = 0.3 * R + 0.59 * G + 0.11 * B, a = d.data; for (let i = 0; i < a.length; i += 4) { if (a[i + 3] < 30) continue; const r = a[i], g = a[i + 1], b = a[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = mx ? (mx - mn) / mx : 0; if (mx < 62 || s < 0.42) continue; const t = Math.min(1, (s - 0.42) / 0.16), l = (0.3 * r + 0.59 * g + 0.11 * b) / Math.max(70, tl) * 0.92; a[i] = r + (Math.min(255, R * l) - r) * t; a[i + 1] = g + (Math.min(255, G * l) - g) * t; a[i + 2] = b + (Math.min(255, B * l) - b) * t; }
    x.putImageData(d, 0, 0); return Dye.put(k, c);
  }
  root.Skin = { get };
})(window);
