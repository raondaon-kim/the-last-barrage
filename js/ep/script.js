// 원고 읽기: 짧은 표시로 쓴 글을 이야기 비트와 전투 대사로 바꾼다. 표시는 docs/GAME.md 7장
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined', D = node ? require('./data.js') : root.Data;
  // 이름표 → id. 없는 이름은 목소리(얼굴 없는 대사)가 된다
  const ID = {};
  const names = o => { for (const id in o) { ID[o[id]] = id; } };
  const who = n => ID[n.trim()];

  // 원고 전체에서 조건(#if)을 먼저 풀고, 줄마다 비트를 만든다
  function lines(src, flags) {
    const out = [], st = []; for (const raw of src.replace(/\r/g, '').split('\n')) { // st: 지금 갈래를 쓰는가(on), 앞에서 이미 고른 갈래가 있는가(done)
      const l = raw.trim(), top = st[st.length - 1]; let m;
      if ((m = l.match(/^#if (.+)$/))) { const on = test(m[1], flags); st.push({ on, done: on }); continue; }
      if ((m = l.match(/^#elif (.+)$/))) { top.on = !top.done && test(m[1], flags); top.done = top.done || top.on; continue; }
      if (l === '#else') { top.on = !top.done; top.done = true; continue; }
      if (l === '#end') { st.pop(); continue; }
      if (st.every(x => x.on)) out.push(l);
    } return out;
  }
  function test(c, f) { return c.split('&').every(p => { p = p.trim(); let m; if ((m = p.match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*(.+)$/))) { const a = f[m[1]], b = isNaN(+m[3]) ? m[3] : +m[3]; return m[2] === '=' ? a === b || String(a) === m[3] : m[2] === '!=' ? !(a === b || String(a) === m[3]) : m[2] === '>=' ? (a || 0) >= b : m[2] === '<=' ? (a || 0) <= b : m[2] === '>' ? (a || 0) > b : (a || 0) < b; } return p[0] === '!' ? !f[p.slice(1)] : !!f[p]; }); }
  const fill = (s, f) => s.replace(/\{(\w+)(:han)?\}/g, (_, k, h) => (h ? D.hangul(+f[k] || 0) : f[k] != null ? f[k] : ''));

  function story(src, flags) {
    const B = [], L = lines(src, flags || {}), F = flags || {}; let para = [];
    const flush = () => { if (para.length) { B.push({ p: fill(para.join(' '), F) }); para = []; } };
    for (let i = 0; i < L.length; i++) {
      const l = L[i]; let m; if (!l) { flush(); continue; }
      if (l[0] === '=') { flush(); const s = l.slice(1).trim(), k = s.indexOf(' : '), [t, foot] = s.slice(k + 3).split(' // '); B.push({ bulletin: fill(t, F), date: s.slice(0, k), foot }); }
      else if (l === '---') { flush(); B.push({ page: 1 }); }
      else if (l[0] === '~') { flush(); const a = l.slice(1).trim().split(/\s+/), n = a.slice(1).filter(x => !isNaN(+x)).map(Number), o = { bg: a[0] }; if (n.length === 6) o.pan = n; for (const w of a.slice(1)) if (isNaN(+w)) o[w] = 1; B.push(o); }
      else if (l[0] === '[' && l.endsWith(']')) { flush(); const s = l.slice(1, -1).trim(); B.push({ cast: s ? s.split(',').map((x, j) => { const h = x.trim().match(/^(.*?)(?:\s+([lrc]))?$/), sd = h[2], [nm, f] = h[1].split(':'); return [who(nm) || nm, f || '', sd || (j ? 'r' : 'l')]; }) : [] }); }
      else if (l.startsWith('<<')) { flush(); const h = l.slice(2).trim(), sp = h.indexOf(' '), kind = sp < 0 ? h : h.slice(0, sp), title = sp < 0 ? '' : h.slice(sp + 1), rows = []; while (++i < L.length && L[i] !== '>>') rows.push(fill(L[i], F)); B.push({ doc: 'free', kind, title: fill(title, F), rows }); }
      else if (l[0] === '^') { flush(); const list = [l]; while (L[i + 1] && L[i + 1][0] === '^') list.push(L[++i]); B.push({ cuts: list.map(c => { const [img, at, fx, fy, z, ...o] = c.slice(1).trim().split(/\s+/); return { img, at: at || 'full', focus: `${fx || 50}% ${fy || 50}%`, zoom: +z || 1, night: o.includes('night') }; }) }); }
      else if (l[0] === '?') { flush(); const ask = { ask: fill(l.slice(1).trim(), F), opts: [] }; while (L[i + 1] && L[i + 1][0] === '>') { const [kv, label, note] = L[++i].slice(1).split('|').map(s => s.trim()), [k, v] = kv.split('='); ask.opts.push({ k, v: isNaN(+v) ? v : +v, label: fill(label, F), note: note && fill(note, F) }); } B.push(ask); }
      else if (l[0] === '@') { flush(); const [h, ...a] = l.slice(1).trim().split(/\s+/); if (h === '잡음') B.push({ static: 1 }); else if (h === '곳') B.push({ place: fill(a.join(' '), F).split('|').map(s => s.trim()) }); else if (h === '상황') { const o = { sit: [] }; while (L[i + 1] && L[i + 1][0] === '+') o.sit.push(fill(L[++i].slice(1), F).split('|').map(s => s.trim())); B.push(o); } else if (h === '어둠') B.push({ dark: 1 }); else if (h === '해돋이') B.push({ sunrise: 1 }); else if (h === '세월') B.push({ later: 1 }); else { const o = { hand: h, args: a, rows: [] }, bar = a.join(' ').indexOf('|'); if (h === 'write' && bar >= 0) { const [lb, tx] = a.join(' ').split('|'); o.args = ['log', '5', ...lb.trim().split(' ')]; o.rows = [fill(tx.trim(), F)]; } while (L[i + 1] && (L[i + 1][0] === '+' || (h !== 'press' && L[i + 1].trim() && !/^(---|[~^[<?#@=])/.test(L[i + 1])))) { i++; o.rows.push(fill(L[i].replace(/^\+\s*/, '').trim(), F)); } B.push(o); } }
      else if ((m = l.match(/^([가-힣A-Za-z0-9 ]{1,14})(?:\((\w+)\))?: (.+)$/)) && !/^[가-힣]+ (은|는|이|가)$/.test(m[1])) { flush(); const id = who(m[1]); B.push(id ? { d: id, f: m[2], t: fill(m[3], F) } : { v: m[1], t: fill(m[3], F) }); }
      else para.push(l);
    }
    flush(); return B;
  }

  // 전투 대사: `이름: …` `*이름: …`(무전) `! …`(알림) `# 제목 | 부제` `^ 그림 | 글`(가운데 컷) `~소리`
  function talk(src, flags) {
    const ev = [], F = flags || {}; for (const l of lines(src, F)) {
      if (!l) continue; let m; if (l[0] === '!') ev.push({ t: 'note', text: fill(l.slice(1).trim(), F) }); else if (l[0] === '#') { const [a, b] = l.slice(1).split('|'); ev.push({ t: 'banner', text: fill(a.trim(), F), sub: b && fill(b.trim(), F) }); }
      else if (l[0] === '^') { const [pic, cap] = l.slice(1).split('|').map(s => s.trim()), [img, fx, fy] = pic.split(/\s+/); ev.push({ t: 'scene', img, at: fx ? `${fx}% ${fy || 50}%` : '', cap: fill(cap || '', F) }); } else if (l[0] === '~') ev.push({ t: 'sound', id: l.slice(1).trim() });
      else if ((m = l.match(/^(\*?)([가-힣A-Za-z0-9 ]{1,16})(?:\((\w+)\))?: (.+)$/))) { const id = who(m[2]); ev.push({ t: 'say', who: id, name: id ? undefined : m[2], face: m[3], text: fill(m[4], F), radio: !!m[1] || undefined }); }
    } return ev;
  }
  const api = { story, talk, names, who, ID, test, fill };
  if (node) module.exports = api; else root.Script = api;
})(typeof window !== 'undefined' ? window : globalThis);
