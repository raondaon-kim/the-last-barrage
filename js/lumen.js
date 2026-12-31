// 빛 무대: 전투 장면의 세계(배경, 땅, 기체, 연기, 불꽃)를 그래픽 카드로 그린다.
// 무엇을 보여 줄지는 그대로 cutin.js 쪽이 정하고, 여기서는 같은 장면 상태(sc)를 빛과 함께 한 장 그린다.
// 셀 그림의 색은 건드리지 않는다. 빛은 언제나 경계가 또렷한 띠로만 얹고, 번짐은 스스로 빛나는 것에서만 나온다.
// WebGL2가 없거나 그림을 읽지 못하면(파일로 바로 열었을 때) ready()가 false이고, cel.js가 예전 방식으로 그린다
(function (root) {
  'use strict';
  const W = 1600, H = 900, MAXL = 6, FEET = 150, DEPTH = 520; // DEPTH: 땅의 깊이 1이 세계 좌표로 몇인지
  let gl = null, cvs = null, state = 0, P = {}, T = {}, tex = new Map(), quad = null, inst = null, puffTex = null, RS = 1;

  /* ───────── 셰이더 ───────── */
  const HEAD = `#version 300 es
precision highp float; precision highp int;
const vec2 WH = vec2(1600., 900.);
float h11(float p){ p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return vn(p) * .55 + vn(p * 2.1 + 7.) * .3 + vn(p * 4.3 + 3.) * .15; }
vec3 tame(vec3 c){ float m = max(c.r, max(c.g, c.b)); return m > 1. ? c / m * mix(1., .97, clamp(m - 1., 0., 1.)) : c; }
float cut(float e, float x){ float w = fwidth(x) * .75 + 1e-5; return smoothstep(e - w, e + w, x); }
`;
  const VH = HEAD.replace(/float cut[^\n]*\n/, ''); // 꼭짓점 쪽에서는 쓸 수 없는 것을 뺀다
  // 광원: 화면 좌표(xy), 앞뒤 거리(z), 세기를 뺀 반지름(w). w가 0이면 해처럼 방향만 있는 빛
  const LIGHTS = `
uniform int uLN; uniform vec4 uLP[${MAXL}]; uniform vec4 uLC[${MAXL}]; uniform vec3 uAmb;
vec3 celLight(vec2 px, vec3 n, float lo, float hi){
  vec3 s = vec3(0.);
  for (int i = 0; i < uLN; i++) {
    vec4 p = uLP[i]; vec3 c = uLC[i].rgb; float k = uLC[i].a; vec3 d; float a = 1.;
    if (p.w > 0.) { d = vec3(p.xy - px, p.z); a = 1. / (1. + dot(d.xy, d.xy) / (p.w * p.w)); } else d = vec3(p.xyz);
    float q = dot(n, normalize(d)) * mix(1., a, .75);
    s += c * k * a * (cut(lo, q) * .62 + cut(hi, q) * .6);
  }
  return s;
}`;
  const VS_FULL = VH + `out vec2 v; void main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); v = p; gl_Position = vec4(p * 2. - 1., 0., 1.); }`;

  // 배경과 땅
  const FS_BACK = HEAD + LIGHTS + `
in vec2 v; out vec4 o;
uniform sampler2D uPlate, uGround, uS0, uS1; uniform vec4 uPl; uniform vec4 uCam; uniform vec4 uRot; uniform vec2 uGr; uniform vec4 uHz; uniform float uSoft, uTime, uDark;
uniform vec4 uA0[2], uA1[2], uA2[2]; uniform vec4 uSun; uniform vec3 uShade; uniform vec4 uLine; uniform vec4 uLine2; uniform vec4 uScar[4]; uniform vec4 uFlash;
float shadow(int i, vec2 w){
  vec4 f = uA0[i], p = uA1[i], q = uA2[i]; if (q.w <= 0.) return 0.; float up = w.y / uSun.y; if (up < -6.) return 0.; float x = w.x - up * uSun.x;
  vec2 s = vec2((x - p.x) * p.z / p.w + q.x, (-up - p.y) / p.w + q.y); if (s.x < 0. || s.y < 0. || s.x > f.z || s.y > f.w) return 0.;
  vec2 uv = (f.xy + s); float b = clamp(up / 260., 0., 2.6); return (i == 0 ? textureLod(uS0, uv / vec2(textureSize(uS0, 0)), b).a : textureLod(uS1, uv / vec2(textureSize(uS1, 0)), b).a) * q.w;
}
vec3 soft(sampler2D t, vec2 uv, float b){ if (b <= .01) return texture(t, uv).rgb; vec2 e = exp2(b) * .7 / vec2(textureSize(t, 0)); return (texture(t, uv, b).rgb * 2. + texture(t, uv + vec2(e.x, 0.), b).rgb + texture(t, uv - vec2(e.x, 0.), b).rgb + texture(t, uv + vec2(0., e.y), b).rgb + texture(t, uv - vec2(0., e.y), b).rgb) / 6.; }
void main(){
  vec2 px = vec2(v.x, 1. - v.y) * WH, q = px - WH * .5 - uRot.zw; q = vec2(uRot.x * q.x + uRot.y * q.y, -uRot.y * q.x + uRot.x * q.y) + WH * .5;
  float hy = uHz.x, gy = uHz.y; vec2 ps = vec2(textureSize(uPlate, 0)); vec3 c;
  vec2 pu = vec2(uPl.x + q.x / uPl.y, uPl.z - (hy - q.y) / uPl.y) / ps; vec3 far = soft(uPlate, pu, uSoft);
  float m = q.y - hy;
  if (m <= 0. || uHz.z < .5) c = far;
  else {
    float y0 = gy - hy, D = y0 / m, s = uCam.z * m / y0, X = uCam.x * uCam.w + (q.x - 800.) / s; vec2 w = vec2(X * uCam.w, (1. - D) * ${DEPTH}.);
    vec2 gs = vec2(textureSize(uGround, 0)), gu = vec2(X / 1.15 / gs.x, 330. * D / (gs.y * .42)); float nearB = smoothstep(1.9, 4.5, m / y0) * 1.6;
    vec3 pulse = vec3(0.); vec3 g = soft(uGround, gu, nearB); float rough = dot(g, vec3(.34)), n = fbm(w * vec2(.021, .035));
    if (uLine.w > 0.) { // 땅에 칠한 노란 선. 갈라진 자리와 닳은 자리는 비어 있다
      float e = abs(D - uLine.z) / uLine2.x, wob = (vn(vec2(w.x * .04, 3.)) - .5) * .16, on = cut(.0, 1. - e + wob) * step(uLine.x, w.x) * (1. - cut(uLine.y, w.x + n * 60.)), worn = cut(.30, n + rough * .28 - .16 * (1. - e));
      float hot = uLine2.y * (exp(-abs(w.x - uLine2.z) / 420.) * 1.6 + .5 * step(w.x, uLine2.z)); vec3 y = mix(vec3(.80, .55, .11), vec3(.95, .71, .17), cut(.5, n + .12)); g = mix(g, y * (.72 + rough * .32), on * worn * uLine.w); pulse += vec3(1.05, .62, .12) * hot * on * worn;
      pulse += vec3(.55, .34, .08) * hot * .10 * exp(-max(0., e - 1.) * 1.1) * step(uLine.x, w.x) * (1. - step(uLine.y, w.x));
    }
    for (int i = 0; i < 4; i++) { vec4 k = uScar[i]; if (k.w <= 0.) continue; vec2 d = vec2((w.x - k.x) / k.y, w.y / k.z); float r = length(d) + (n - .5) * .7; vec3 dark = g * mix(vec3(1.), vec3(.36, .34, .42), .9 * k.w); g = mix(g, dark, cut(0., 1. - r) * .55 + cut(0., .66 - r) * .45); }
    float sh = max(shadow(0, w), shadow(1, w)); sh = cut(.42, sh); g = mix(g, g * uShade, sh * .92);
    g *= uAmb; vec3 lit = vec3(0.);
    for (int i = 0; i < uLN; i++) { // 땅에 떨어지는 빛: 물결치는 경계를 가진 세 겹의 고리
      vec4 p = uLP[i]; if (p.w <= 0.) continue; vec2 a = vec2((q.x - p.x) / s, w.y); float hgt = max(20., (gy - p.y) / uCam.z), r2 = dot(a, a) + hgt * hgt, R = p.w / uCam.z, f = uLC[i].a / (1. + r2 / (R * R)) * (.55 + .45 * hgt / sqrt(r2)); f *= .82 + .36 * n;
      float b = cut(.16, f) * .22 + cut(.42, f) * .32 + cut(.85, f) * .46; lit += uLC[i].rgb * b * (1. - sh * .8);
    }
    g = tame(g + (g * .8 + .10) * lit) + pulse;
    c = mix(far * uAmb, g, smoothstep(0., 10., m));
  }
  if (m <= 0. || uHz.z < .5) { c *= mix(vec3(1.), uAmb, .8); float sky = 1. - .86 * smoothstep(.42, .92, dot(c, vec3(.3, .59, .11))); vec3 c0 = c; for (int i = 0; i < uLN; i++) if (uLP[i].w > 0.) { vec2 d = (q - uLP[i].xy) / (uLP[i].w * 2.6); c += c0 * uLC[i].rgb * uLC[i].a * .16 * sky / (1. + dot(d, d)); } c = min(c, max(c0, vec3(1.))); }
  c = mix(c, uFlash.rgb, uFlash.a); o = vec4(c, 0.);
}`;

  // 기체 셀 한 장
  const VS_SPR = VH + `layout(location=0) in vec2 c; uniform vec4 uFr; uniform vec4 uOrg; uniform mat2 uM; uniform vec2 uT; uniform vec2 uGrow; out vec2 uv; out vec2 px; out vec2 cell;
void main(){ vec2 g = uGrow; cell = c; vec2 l = (vec2(c * .5 + .5) * (uFr.zw + 2. * g) - g); uv = uFr.xy + l; vec2 w = (l - uOrg.xy) * uOrg.z; px = uM * w + uT; gl_Position = vec4(px.x / 800. - 1., 1. - px.y / 450., 0., 1.); }`;
  const FS_SPR = HEAD + LIGHTS + `in vec2 uv, px, cell; out vec4 o; uniform sampler2D uTex, uNrm; uniform vec4 uFr; uniform float uHasN; uniform mat2 uNM; uniform vec4 uFlash, uTint; uniform vec4 uSmear; uniform float uBias, uAlpha, uTime, uGain;
vec4 at(vec2 p){ if (p.x < uFr.x || p.y < uFr.y || p.x > uFr.x + uFr.z || p.y > uFr.y + uFr.w) return vec4(0.); return texture(uTex, p / vec2(textureSize(uTex, 0)), uBias); }
void main(){
  vec4 t;
  if (uSmear.z > 0.) { // 붓으로 끈 자국: 지나온 쪽으로 색을 길게 끌고, 결을 따라 끊는다
    float id = floor(dot(uv, vec2(-uSmear.y, uSmear.x)) / 3.), keep = h11(id * 1.7 + floor(uTime * 24.) * 3.1); t = vec4(0.); float hit = 1.; for (int i = 1; i <= 14; i++) { float k = float(i) / 14.; vec4 s = at(uv + uSmear.xy * uSmear.z * k); if (s.a > .6 && dot(s.rgb, vec3(.3, .59, .11)) > .22) { t = s; hit = k; break; } }
    if (t.a < .6 || keep < .28 + hit * .62) discard; t.rgb = mix(t.rgb, t.rgb * 1.12 + .04, .5); o = vec4(t.rgb * uAmb, 1.) * uAlpha; o.a = uAlpha; return;
  }
  t = at(uv); if (t.a < .004) discard; vec3 c = t.rgb / t.a, base = c;
  c = mix(c, uTint.rgb, uTint.a); c *= uAmb;
  if (uFlash.a < .99) { vec3 n = vec3(0., 0., 1.); if (uHasN > .5) { vec3 k = texture(uNrm, uv / vec2(textureSize(uTex, 0))).rgb * 2. - 1.; k.xy = uNM * k.xy; n = normalize(vec3(k.xy, max(.05, k.z))); } float lum = dot(base, vec3(.3, .59, .11)); vec3 l = celLight(px, n, .34, .66); c += (base * 1.15 + .07) * l * smoothstep(.06, .3, lum) * uGain; c = tame(c); }
  c = mix(c, uFlash.rgb, uFlash.a); float a = t.a * uAlpha; o = vec4(c * a, a);
}`;

  // 뭉게구름 한 덩이의 높이와 방향을 미리 굽는다: 작은 공 여러 개를 겹친 꽃양배추 모양 네 가지
  const FS_BAKE = HEAD + `in vec2 v; out vec4 o; void main(){ float id = floor(v.x * 4.); vec2 p = (vec2(fract(v.x * 4.), v.y) * 2. - 1.) * 1.06; float best = 0.; vec2 n = vec2(0.); float second = 0.;
  for (int i = 0; i < 17; i++) { float s = float(i) + id * 41., a = float(i) * 2.399 + h11(s) * .9, r = i == 0 ? 0. : .24 + .44 * sqrt(float(i) / 16.); r *= .92 + .16 * h11(s + 3.); vec2 c = vec2(cos(a), sin(a)) * r; float R = mix(.37, .225, smoothstep(.1, .7, r)) * (.84 + .36 * h11(s + 9.)); vec2 d = p - c; float q = R * R - dot(d, d); if (q <= 0.) continue; float z = .62 * sqrt(max(0., 1. - r * r * 1.3)) + sqrt(q) + .10 * h11(s + 5.) - .04; if (z > best) { second = best; best = z; n = d / R; } else second = max(second, z); }
  if (best <= 0.) { o = vec4(0.); return; } vec2 m = p * .62 + n * .62; o = vec4(m, best, clamp((best - second) * 2.6, 0., 1.)); }`;
  const VS_PUFF = VH + `layout(location=0) in vec2 c; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec4 d; uniform mat2 uM; uniform vec2 uT; out vec2 uv; flat out vec4 A; flat out vec4 B; flat out vec2 R;
void main(){ uv = c; A = a; B = b; float s = sin(b.x), k = cos(b.x); R = vec2(k, s); vec2 q = vec2(k * c.x - s * c.y, s * c.x + k * c.y) * a.z * vec2(d.y, d.z); vec2 p = uM * (a.xy + q) + uT; A.w = a.w; B.w = b.w + d.x * 8.; gl_Position = vec4(p.x / 800. - 1., 1. - p.y / 450., 0., 1.); }`;
  const FS_PUFF = HEAD + `in vec2 uv; flat in vec4 A; flat in vec4 B; flat in vec2 R; uniform sampler2D uPuff; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
void main(){ float vr = mod(B.w, 8.), tone = floor(B.w / 8.); vec2 q = uv / 1.06 * .5 + .5; if (q.x < .01 || q.y < .01 || q.x > .99 || q.y > .99) discard; vec4 k = textureLod(uPuff, vec2((vr + q.x) / 4., q.y), 0.); if (k.z + (vn(q * 7. + vr * 13. + A.xy * .001) - .5) * 1.5 * min(1., B.z * 2.) <= .02 + B.z * 1.12) discard;
  vec2 n = vec2(R.x * k.x - R.y * k.y, R.y * k.x + R.x * k.y); float z = A.w + k.z * A.z; gl_FragDepth = clamp(.5 - z / 6000., 0., 1.); o0 = vec4(n, z, B.y); o1 = vec4(tone / 8., k.w, B.z, 1.); }`;
  // 덩이들을 한 몸으로 보고 칠한다. 불은 온도로, 연기는 빛의 방향으로 색을 고르고 선은 검정 대신 그 색의 짙은 쪽을 쓴다
  const FS_SMOKE = HEAD + LIGHTS + `in vec2 v; out vec4 o; uniform sampler2D uB0, uB1; uniform vec3 uPal[32]; uniform vec3 uKey; uniform float uZ, uTime; uniform vec4 uFlash;
void main(){
  ivec2 p = ivec2(gl_FragCoord.xy); vec4 g1 = texelFetch(uB1, p, 0); if (g1.a < .5) discard; vec4 g0 = texelFetch(uB0, p, 0); vec2 px = vec2(v.x, 1. - v.y) * WH;
  float line = 0., jump = 26.; for (int i = 0; i < 8; i++) { ivec2 e = ivec2(round(vec2(cos(float(i) * .7854), sin(float(i) * .7854)) * 2.2)); vec4 k1 = texelFetch(uB1, p + e, 0); if (k1.a < .5) line = max(line, 1.); else { float dz = texelFetch(uB0, p + e, 0).z - g0.z; line = max(line, smoothstep(jump, jump + 14., dz) * .85); } }
  vec3 n = normalize(vec3(g0.xy, sqrt(max(.04, 1. - dot(g0.xy, g0.xy))))); int t = int(g1.r * 8. + .5) * 4; float k = dot(n, normalize(uKey)); vec3 hi = uPal[t], mid = uPal[t + 1], lo = uPal[t + 2], ink = uPal[t + 3];
  vec3 c = mix(lo, mid, cut(.02, k)); c = mix(c, hi, cut(.56, k)); c = mix(c, ink, line); c *= uAmb; c += (c * .8 + .1) * celLight(px, n, .16, .52) * (1. - line * .6); c = tame(c);
  float h = g0.w; if (h > .02) { // 뜨거운 곳: 골이 깊은 곳일수록 밝다
    float q = h * 1.32 + (1. - g1.g) * .30 * smoothstep(0., .5, h) - .20 * n.z - .12; vec3 f = c; f = mix(f, vec3(.45, .12, .10), cut(.24, q)); f = mix(f, vec3(.86, .24, .07), cut(.36, q)); f = mix(f, vec3(1.35, .50, .07), cut(.52, q)); f = mix(f, vec3(1.75, 1.05, .22), cut(.72, q)); f = mix(f, vec3(2.3, 1.95, 1.05), cut(.94, q)); c = f; }
  c = mix(c, uFlash.rgb, uFlash.a); o = vec4(c, 1.);
}`;

  // 불꽃 줄기, 별, 파편: 모두 네모 하나에 모양을 계산해 그린다
  const VS_BIT = VH + `layout(location=0) in vec2 c; layout(location=1) in vec4 a; layout(location=2) in vec4 b; layout(location=3) in vec4 d; uniform mat2 uM; uniform vec2 uT; out vec2 uv; flat out vec4 B; flat out vec4 D; flat out float ang;
void main(){ uv = c; B = b; D = d; ang = a.w; float s = sin(a.w), k = cos(a.w); vec2 z = d.x < .5 || d.x > 6.5 ? vec2(c.x * a.z, c.y * b.w) : c * a.z * vec2(1., d.x > 3.5 && d.x < 4.5 ? b.w : 1.); vec2 q = vec2(k * z.x - s * z.y, s * z.x + k * z.y); vec2 p = uM * (a.xy + q) + uT; gl_Position = vec4(p.x / 800. - 1., 1. - p.y / 450., 0., 1.); }`;
  const FS_BIT = HEAD + `in vec2 uv; flat in vec4 B; flat in vec4 D; flat in float ang; out vec4 o; uniform float uTime; uniform vec3 uAmb;
// D.x 종류: 0 줄기 1 별 2 원판 3 돌조각 4 고리 5 부드러운 빛
void main(){ int k = int(D.x + .5); vec3 c = B.rgb; float r = length(uv), a = atan(uv.y, uv.x);
  if (k == 0) { float w = (1. - abs(uv.y)) , t = uv.x * .5 + .5; float s = smoothstep(0., .92, t) * (1. - smoothstep(.93, 1., t)); if (abs(uv.y) > s) discard; float core = step(abs(uv.y), s * .45); o = vec4(mix(c, vec3(max(c.r, 1.) * 1.1, max(c.r, 1.) * .98, max(c.r, 1.) * .7), core * D.y), D.z); return; }
  if (k == 1) { float n = D.y, sp = pow(abs(cos(a * n * .5 + D.w)), 7.) , j = h11(floor((a + 3.1416) / 6.2832 * n + .5) + floor(D.w * 7.)), R = .13 + (.30 + .57 * j) * pow(sp, 1.7); if (r > R) discard; float co = step(r, R * .62); o = vec4(mix(c, vec3(1.9, 1.8, 1.55), co), D.z); return; }
  if (k == 2) { if (r > 1. - .03 * sin(a * 9. + D.w)) discard; o = vec4(c, D.z); return; }
  if (k == 3) { float n = 5. + floor(h11(D.w) * 3.), s = (a + 3.1416) / 6.2832 * n, i = floor(s), f = fract(s), r0 = .62 + .36 * h11(i + D.w * 5.), r1 = .62 + .36 * h11(mod(i + 1., n) + D.w * 5.); float A = 6.2832 / n, R = r0 * r1 * sin(A) / (r0 * sin(f * A) + r1 * sin((1. - f) * A)); if (r > R) discard; float edge = step(R - .17, r); vec2 w = vec2(cos(ang), sin(ang)); vec2 q = vec2(w.x * uv.x - w.y * uv.y, w.y * uv.x + w.x * uv.y); float up = step(q.y * .8 + q.x * .35, -.02); vec3 z = c * mix(.62, 1., up); z = mix(z, c * .28, edge); o = vec4(z * uAmb, 1.); return; }
  if (k == 4) { float w = D.y, br = .75 + .5 * vn(vec2(a * 5. + D.w, uTime * 9.)); if (r > 1. || r < 1. - w * br) discard; o = vec4(c, D.z); return; }
  if (k == 7) { float t = uv.x * .5 + .5, w = mix(D.y, 1., t) * (.90 + .16 * vn(vec2(uv.x * 9. - uTime * 34., floor(uTime * 24.)))); if (t > .95) w *= sqrt(max(.0001, 1. - (t - .95) * (t - .95) * 400.)); float q = abs(uv.y) / w; if (q > 1.) discard; vec3 hot = vec3(1.9, 1.85, 1.6); o = vec4(q < .34 ? hot : q < .7 ? mix(c, hot, .42) : c * .82, D.z); return; }
  float g = exp(-r * r * 4.5) * (1. - smoothstep(.8, 1., r)); o = vec4(c * g * D.z, 0.);
}`;

  // 번짐
  const FS_DOWN = HEAD + `in vec2 v; out vec4 o; uniform sampler2D uTex; uniform float uFirst; void main(){ vec2 e = .5 / vec2(textureSize(uTex, 0)) * 2.; vec3 c = texture(uTex, v + e * vec2(-1, -1) * .5).rgb + texture(uTex, v + e * vec2(1, -1) * .5).rgb + texture(uTex, v + e * vec2(-1, 1) * .5).rgb + texture(uTex, v + e * vec2(1, 1) * .5).rgb; c *= .25; if (uFirst > .5) { float m = max(c.r, max(c.g, c.b)); c *= smoothstep(1.02, 1.5, m); c = min(c, vec3(4.)); } o = vec4(c, 1.); }`;
  const FS_UP = HEAD + `in vec2 v; out vec4 o; uniform sampler2D uTex; uniform float uK; void main(){ vec2 e = 1. / vec2(textureSize(uTex, 0)); vec3 c = texture(uTex, v).rgb * 4.; c += (texture(uTex, v + vec2(e.x, 0.)).rgb + texture(uTex, v - vec2(e.x, 0.)).rgb + texture(uTex, v + vec2(0., e.y)).rgb + texture(uTex, v - vec2(0., e.y)).rgb) * 2.; c += texture(uTex, v + e).rgb + texture(uTex, v - e).rgb + texture(uTex, v + vec2(e.x, -e.y)).rgb + texture(uTex, v + vec2(-e.x, e.y)).rgb; o = vec4(c / 16. * uK, 1.); }`;
  // 마무리: 충격파와 아지랑이로 휘고, 번짐을 얹고, 가장자리를 다듬고, 필름 알갱이를 뿌린다
  const FS_POST = HEAD + `in vec2 v; out vec4 o; uniform sampler2D uScene, uBloom, uHeat; uniform float uTime, uGlow, uHaze, uVig, uGrain, uAber; uniform vec4 uWave[3]; uniform vec4 uRad; uniform vec3 uLift, uGainC;
vec3 scene(vec2 u){ return texture(uScene, u).rgb; }
void main(){
  vec2 u = v, px = vec2(v.x, 1. - v.y) * WH, off = vec2(0.);
  for (int i = 0; i < 3; i++) { vec4 w = uWave[i]; if (w.w <= 0.) continue; vec2 d = px - w.xy; float r = length(d) + 1e-3, b = (r - w.z) / (46. + w.z * .16); off += d / r * b * exp(-b * b) * 1.9 * w.w; }
  if (uHaze > 0.) { float h = dot(texture(uHeat, v - vec2(0., .055)).rgb, vec3(.5)) * uHaze; h = min(h, 1.); off += (vec2(vn(vec2(px.x * .035, px.y * .028 + uTime * 9.)), vn(vec2(px.x * .03 + 40., px.y * .03 + uTime * 8.))) - .5) * h * 15.; }
  u += vec2(off.x, -off.y) / WH; vec3 c;
  if (uRad.z > .001) { vec2 ctr = vec2(uRad.x, 1. - uRad.y), d = (u - ctr) * uRad.z; float j = h21(gl_FragCoord.xy) * .6; c = vec3(0.); for (int i = 0; i < 10; i++) c += scene(u - d * (float(i) + j) / 10.); c *= .1; }
  else {
    c = scene(u); vec2 e = 1. / WH; // 뭉게구름과 파편의 계단만 다듬는다(알파에 표시해 둔 곳)
    float mk = texture(uScene, u).a; if (mk > .02) { vec3 n1 = scene(u + vec2(0., e.y)), s1 = scene(u - vec2(0., e.y)), w1 = scene(u - vec2(e.x, 0.)), e1 = scene(u + vec2(e.x, 0.)); vec3 lw = vec3(.3, .59, .11); float ln = dot(n1, lw), ls = dot(s1, lw), lw1 = dot(w1, lw), le = dot(e1, lw), lc = dot(c, lw), rg = max(max(ln, ls), max(lw1, max(le, lc))) - min(min(ln, ls), min(lw1, min(le, lc))); if (rg > .08) { vec2 g = vec2(ln - ls, le - lw1); g = normalize(vec2(-g.x, g.y) + 1e-5); vec2 t = vec2(g.x, g.y) * e; c = mix(c, (scene(u + t * .9) + scene(u - t * .9) + scene(u + t * 1.9) * .5 + scene(u - t * 1.9) * .5) / 3., .78); } }
    if (uAber > 0.) { vec2 d = (v - .5) * uAber; c.r = scene(u + d).r; c.b = scene(u - d).b; }
  }
  vec3 b = texture(uBloom, u).rgb; c += b * uGlow * vec3(1.06, .98, .92);
  c = c * uGainC + uLift; float over = max(0., max(c.r, max(c.g, c.b)) - 1.); c = min(c + over * vec3(.10, .16, .12), vec3(1.));
  vec2 q = v - .5; c *= 1. - uVig * smoothstep(.30, .95, dot(q, q) * 2.3); float gr = h21(gl_FragCoord.xy + floor(uTime * 24.) * 17.3) - .5; c += gr * uGrain * (1.1 - dot(c, vec3(.33))); o = vec4(c, 1.);
}`;

  /* ───────── 준비 ───────── */
  function prog(vs, fs, name) {
    const mk = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(name + ': ' + gl.getShaderInfoLog(h)); return h; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(name + ': ' + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i), k = a.name.replace('[0]', ''); u[k] = gl.getUniformLocation(p, a.name); } return { p, u };
  }
  function target(w, h, n, depth, fmt) {
    const f = gl.createFramebuffer(), t = []; gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    for (let i = 0; i < n; i++) { const x = gl.createTexture(), [a, b, c] = fmt && fmt[i] ? fmt[i] : [gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT]; gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, a, w, h, 0, b, c, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0); t.push(x); }
    if (depth) { const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); }
    gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('그림판을 만들지 못했다'); return { f, t, w, h };
  }
  function init() {
    if (state) return state > 0; state = -1;
    try {
      if (location.protocol === 'file:') return false; // 파일로 바로 열면 그림을 그래픽 카드로 보낼 수 없다
      cvs = document.createElement('canvas'); cvs.width = W * RS; cvs.height = H * RS; gl = cvs.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance' }); if (!gl || !gl.getExtension('EXT_color_buffer_float')) return false;
      cvs.addEventListener('webglcontextlost', e => { e.preventDefault(); state = -1; }); gl.getExtension('OES_texture_float_linear'); T.aniso = gl.getExtension('EXT_texture_filter_anisotropic');
      P = { back: prog(VS_FULL, FS_BACK, 'back'), spr: prog(VS_SPR, FS_SPR, 'spr'), bake: prog(VS_FULL, FS_BAKE, 'bake'), puff: prog(VS_PUFF, FS_PUFF, 'puff'), smoke: prog(VS_FULL, FS_SMOKE, 'smoke'), bit: prog(VS_BIT, FS_BIT, 'bit'), down: prog(VS_FULL, FS_DOWN, 'down'), up: prog(VS_FULL, FS_UP, 'up'), post: prog(VS_FULL, FS_POST, 'post') };
      quad = gl.createVertexArray(); gl.bindVertexArray(quad); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      inst = { vao: gl.createVertexArray(), buf: gl.createBuffer(), data: new Float32Array(12 * 3000) }; gl.bindVertexArray(inst.vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ARRAY_BUFFER, inst.buf); gl.bufferData(gl.ARRAY_BUFFER, inst.data.byteLength, gl.DYNAMIC_DRAW); for (let i = 0; i < 3; i++) { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, 4, gl.FLOAT, false, 48, i * 16); gl.vertexAttribDivisor(i + 1, 1); }
      size(); const bk = target(1024, 256, 1); gl.viewport(0, 0, 1024, 256); use(P.bake); full(); puffTex = bk.t[0]; state = 1; return true;
    } catch (e) { console.warn('빛 무대를 쓰지 못해 예전 방식으로 그린다:', e.message); state = -1; return false; }
  }
  // 그림판의 크기. 느린 기기에서는 작게 그려 늘린다
  function size() { const w = Math.round(W * RS), h = Math.round(H * RS); cvs.width = w; cvs.height = h; for (const t of [T.scene, T.smoke, ...(T.bloom || [])]) if (t) { for (const x of t.t) gl.deleteTexture(x); gl.deleteFramebuffer(t.f); } T.scene = target(w, h, 1); T.smoke = target(w, h, 2, true, [[gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT], [gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE]]); T.bloom = []; for (let i = 1; i <= 6; i++) T.bloom.push(target(Math.max(2, w >> i), Math.max(2, h >> i), 1)); }
  function scale(k) { if (k && k !== RS) { RS = k; if (state > 0) size(); } return RS; }
  let cur = null;
  const use = p => { cur = p; gl.useProgram(p.p); };
  const full = () => { gl.bindVertexArray(quad); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const U = { f: (n, ...v) => { const l = cur.u[n]; if (l) gl['uniform' + v.length + 'f'](l, ...v); }, i: (n, v) => { const l = cur.u[n]; if (l) gl.uniform1i(l, v); }, v3: (n, a) => { const l = cur.u[n]; if (l) gl.uniform3fv(l, a); }, v4: (n, a) => { const l = cur.u[n]; if (l) gl.uniform4fv(l, a); }, m2: (n, a) => { const l = cur.u[n]; if (l) gl.uniformMatrix2fv(l, false, a); } };
  const bind = (n, unit, t) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); U.i(n, unit); };
  // 그림을 한 번만 올린다. 올린 크기의 합이 한도를 넘으면 오래 쓰지 않은 것부터 버리되, 지금 그리는 한 장에 쓰인 것은 버리지 않는다
  const TEXMAX = matchMedia('(pointer: coarse)').matches ? 130e6 : 400e6; let held = 0, now0 = 0;
  function drop(src) { const e = tex.get(src); if (!e) return; tex.delete(src); held -= e.n; gl.deleteTexture(e.t); }
  let blank1 = null; const none = () => { if (!blank1) { blank1 = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, blank1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); } return blank1; };
  function texOf(src, wrap) {
    if (!src || !(src.width || src.naturalWidth)) return null; const old = tex.get(src); if (old) { old.at = ++texOf.n; return old; } const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height, t = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src); } catch (e) { state = -1; throw e; } gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); const r = wrap ? gl.MIRRORED_REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, r); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap === 2 ? r : gl.CLAMP_TO_EDGE); if (T.aniso) gl.texParameterf(gl.TEXTURE_2D, T.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    const e = { t, w, h, at: ++texOf.n, n: w * h * 16 / 3 }; tex.set(src, e); held += e.n; if (held > TEXMAX) for (const [k, v] of [...tex].sort((a, b) => a[1].at - b[1].at)) { if (held <= TEXMAX || v.at > now0 || v === e) break; drop(k); } return e;
  }
  texOf.n = 0;

  /* ───────── 뭉게구름과 불꽃의 움직임 ───────── */
  // 색: [밝은 면, 가운데, 그늘, 선]
  const hex = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  const TONES = { salt: ['#FBF7FA', '#D9DAEC', '#A9AFD0', '#7780AC'], smoke: ['#8C8794', '#625E70', '#403D51', '#252334'], water: ['#E8F6FF', '#8FC4EC', '#4F8FCB', '#2C5C96'], steam: ['#FFFFFF', '#E6EAF6', '#BFC7E0', '#8E99C0'], barley: ['#E8CF9F', '#C39C66', '#8E6A47', '#5B422F'], night: ['#A9BCEB', '#7288C8', '#495C99', '#2B3768'], earth: ['#DCC6AA', '#B3977B', '#84695A', '#544040'], stone: ['#DADBE3', '#AEB0BF', '#7E8197', '#54566C'] }, NAMES = Object.keys(TONES);
  class Air {
    constructor(seed) { this.puffs = []; this.bits = []; this.acc = 0; this.seed = seed || 11; this.now = 0; this.trails = []; this.wind = -26; this.tone = 'salt'; this.rock = [[0.92, 0.92, 0.97], [0.78, 0.80, 0.90]]; }
    rnd() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
    r(a, b) { return a + (b - a) * this.rnd(); }
    puff(o) { if (this.puffs.length < 420) this.puffs.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, r: 60, grow: 1.5, t: 0, life: 1.2, heat: 0, cool: 2, tone: this.tone, v: Math.floor(this.rnd() * 4), rot: this.rnd() * 6.283, vr: this.r(-0.6, 0.6), drag: 2.4, up: 0, back: 0, sx: 1, sy: 1, ...o }); }
    bit(o) { if (this.bits.length < 1600) this.bits.push({ x: 0, y: 0, vx: 0, vy: 0, a: 0, va: 0, r: 6, w: 3, c: [2.4, 1.5, 0.4], k: 0, g: 900, drag: 2, t: 0, life: 0.5, al: 1, seed: this.rnd() * 9, ...o }); }
    // 땅에서 피어오르는 흙먼지. dir: 밀려나는 쪽
    dust(x, y, n, o = {}) { const s = o.s || 1; for (let i = 0; i < n; i++) { const q = this.rnd(); this.puff({ x: x + this.r(-1, 1) * (o.w || 30) * s, y: y - this.rnd() * 10 * s, z: this.r(-60, 60) + (o.z || 0), vx: (o.vx || 0) * (0.35 + q) + this.r(-1, 1) * (o.v || 160) * s, vy: -this.r(0.1, 1) * (o.up || 130) * s, r: this.r(0.45, 1) * (o.r || 44) * s, grow: this.r(1.4, 2.3), life: this.r(0.55, 1.05) * (o.life || 1), tone: o.tone || this.tone, drag: 2.8, up: 24, back: o.back == null ? +(this.rnd() < 0.45) : o.back, t: -this.rnd() * (o.spread || 0) }); } }
    // 불티와 쇳조각 불꽃
    sparks(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const an = this.r(o.a0 == null ? -3.14 : o.a0, o.a1 == null ? 3.14 : o.a1), v = this.r(0.18, 1) * (o.v || 1500), q = this.rnd(); this.bit({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, w: this.r(1.6, 4.2) * (o.w || 1), c: q < 0.35 ? [2.3, 1.8, 0.9] : q < 0.75 ? [2.0, 1.0, 0.22] : [1.6, 0.5, 0.1], life: this.r(0.18, 0.62) * (o.life || 1), g: o.g == null ? 1500 : o.g, drag: 2.6, streak: 1, floor: 1 }); } }
    embers(x, y, n, o = {}) { for (let i = 0; i < n; i++) this.bit({ x: x + this.r(-1, 1) * (o.w || 200), y: y - this.rnd() * (o.h || 160), vx: this.r(-60, 60) + (o.vx || 0), vy: -this.r(40, 220), w: this.r(1.4, 3.4), r: 3, c: [2.6, 1.0, 0.2], life: this.r(0.7, 2) * (o.life || 1), g: -90, drag: 0.9, wander: 1, t: -this.rnd() * (o.spread || 0.3), k: 2 }); }
    rocks(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const an = this.r(o.a0 == null ? -2.7 : o.a0, o.a1 == null ? -0.4 : o.a1), v = this.r(0.3, 1) * (o.v || 900); this.bit({ k: 3, x: x + this.r(-1, 1) * (o.w || 30), y, vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v, a: this.rnd() * 6, va: this.r(-13, 13), r: this.r(0.35, 1) * (o.r || 13), c: (o.c || this.rock)[i % 2], g: 2300, drag: 0.35, life: this.r(0.8, 1.7), solid: 1, floor: 1 }); } }
    // 폭발: 흰 섬광 → 불덩이 → 식으면서 구르는 연기. s: 크기
    burst(x, y, s, o = {}) {
      const n = Math.round((o.n || 30) * Math.min(1.5, 0.7 + s * 0.4)), tone = o.tone || 'smoke';
      for (let i = 0; i < n; i++) { const an = i / n * 6.283 + this.r(-0.3, 0.3), q = Math.sqrt(this.rnd()), v = (0.25 + 0.75 * q) * 900 * s; this.puff({ x: x + Math.cos(an) * 24 * s * q, y: y + Math.sin(an) * 20 * s * q, z: (1 - q) * 130 * s + this.r(-40, 40), vx: Math.cos(an) * v, vy: Math.sin(an) * v * (Math.sin(an) < 0 ? 1.05 : 0.6) - 90 * s, r: this.r(48, 88) * s * (1.15 - q * 0.4), grow: this.r(1.3, 1.7), life: this.r(0.85, 1.7) * (o.life || 1) * (1.1 - 0.25 * q), heat: this.r(0.92, 1.12), cool: this.r(1.0, 1.9) + q * 0.6, tone, drag: 5, up: (260 + 240 * (1 - q)) * s, back: o.back == null ? 0 : o.back, floor: 1 }); }
      const arms = o.arms == null ? 7 : o.arms; for (let i = 0; i < arms; i++) { const an = this.r(-2.95, -0.2), v = this.r(900, 1700) * Math.sqrt(s); this.trails.push({ x, y, vx: Math.cos(an) * v, vy: Math.sin(an) * v, t: 0, life: this.r(0.3, 0.62), s: s * this.r(0.26, 0.44), tone, heat: 0.95 }); }
      this.flare(x, y, 360 * s, { life: 0.09, n: 11, c: [2.0, 1.2, 0.35] }); this.bit({ k: 2, x, y, r: 120 * s, c: [2.4, 2.1, 1.5], life: 0.085, g: 0, drag: 0, grow: 5 }); this.sparks(x, y, Math.round(34 * s), { v: 2300 * Math.sqrt(s), w: 1.2 }); this.embers(x, y, Math.round(26 * s), { w: 190 * s, h: 150 * s, spread: 0.5 });
    }
    // 부서진 판: 손으로 그린 조각을 빛 속에서 돌린다
    plates(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const an = this.r(o.a0 == null ? -2.6 : o.a0, o.a1 == null ? -0.5 : o.a1), v = this.r(0.4, 1) * (o.v || 1250), L = o.cells || [0, 5, 1, 0, 3]; this.bit({ k: 6, cell: L[Math.floor(this.rnd() * L.length)], x: x + this.r(-40, 40), y: y + this.r(-40, 40), vx: Math.cos(an) * v + (o.vx || 0), vy: Math.sin(an) * v, a: this.rnd() * 6, va: this.r(-12, 12), r: this.r(0.5, 1) * (o.r || 46), g: 2300, drag: 0.25, life: this.r(1.2, 2), floor: 1 }); } }
    flare(x, y, r, o = {}) { this.bit({ k: 1, x, y, r, c: o.c || [2.6, 1.5, 0.4], life: o.life || 0.12, g: 0, drag: 0, n: o.n || 7, a: this.rnd() * 6, grow: o.grow || 1.5, va: 0, behind: o.behind ? 1 : 0 }); }
    ring(x, y, r, o = {}) { this.bit({ k: 4, x, y, r, w: o.flat == null ? 0.2 : o.flat, c: o.c || [1.15, 1.12, 1.1], life: o.life || 0.4, g: 0, drag: 0, thick: o.thick || 0.16, ease: 1, solid: o.glow ? 0 : 1, under: o.under == null ? 1 : o.under }); }
    update(dt) {
      this.acc += dt; const S = 1 / 24; while (this.acc >= S - 1e-6) {
        this.acc -= S; this.now += S;
        for (const q of this.trails) { q.t += S; q.vy += 1500 * S; for (let i = 0; i < 2; i++) this.puff({ x: q.x + q.vx * S * i / 2, y: q.y + q.vy * S * i / 2, r: 70 * q.s * (1.2 - q.t / q.life * 0.6), grow: 1.5, life: this.r(0.35, 0.75), heat: q.heat * (1 - q.t / q.life * 0.8), cool: 2.6, tone: q.tone, vx: q.vx * 0.05, vy: q.vy * 0.05, z: 60 }); q.x += q.vx * S; q.y += q.vy * S; } this.trails = this.trails.filter(q => q.t < q.life && q.y < 10);
        for (const p of this.puffs) { p.t += S; if (p.t < 0) continue; const d = Math.exp(-p.drag * S); p.vx = p.vx * d + this.wind * S; p.vy = p.vy * d - p.up * S; p.x += p.vx * S; p.y += p.vy * S; p.rot += p.vr * S; p.heat = Math.max(0, p.heat - p.cool * S * (0.35 + p.t)); if (p.floor && p.y > -p.r * 0.35) { p.y = -p.r * 0.35; p.vx *= 1.08; if (p.vy > 0) p.vy = 0; } }
        for (const p of this.bits) { p.t += S; if (p.t < 0) continue; const d = Math.exp(-p.drag * S); p.vx *= d; p.vy = p.vy * d + p.g * S; if (p.wander) { p.vx += this.r(-1, 1) * 900 * S; } p.x += p.vx * S; p.y += p.vy * S; p.a += p.va * S; if (p.floor && p.y > -2 && p.vy > 0) { p.y = -2; p.vy *= -0.34; p.vx *= 0.6; p.va *= 0.5; if (Math.abs(p.vy) < 120) { p.vy = 0; p.va = 0; p.vx *= 0.4; p.g = 0; } } }
        this.puffs = this.puffs.filter(p => p.t < p.life); this.bits = this.bits.filter(p => p.t < p.life);
      }
    }
    clear() { this.puffs.length = this.bits.length = this.trails.length = 0; }
  }

  /* ───────── 한 장 그리기 ───────── */
  function drawInst(n) { gl.bindVertexArray(inst.vao); gl.bindBuffer(gl.ARRAY_BUFFER, inst.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst.data.subarray(0, n * 12)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); }
  function view(sc) { // 카메라: 세계 좌표 → 화면 좌표
    const c = sc.cam, n24 = Math.floor(sc.rt / 42), s = sc.shake, qx = s ? (n24 % 2 ? s : -s) : 0, qy = s ? ((n24 % 3) - 1) * s * 0.8 : 0, k = 1 + Math.abs(c.r) * 1.1 + s / 420, z = c.z * k, a = Math.cos(c.r), b = Math.sin(c.r), d = sc.dir;
    return { M: [a * z * d, b * z * d, -b * z, a * z], T: [W / 2 + qx - (a * z * d * c.x - b * z * c.y), H / 2 + qy - (b * z * d * c.x + a * z * c.y)], rot: [a / k, b / k, qx, qy], z, k, c, d };
  }
  const toScreen = (V, x, y) => [V.M[0] * x + V.M[2] * y + V.T[0], V.M[1] * x + V.M[3] * y + V.T[1]];
  function lightsOf(sc, V) {
    const pos = new Float32Array(MAXL * 4), col = new Float32Array(MAXL * 4); let n = 0; const all = []; for (const s of sc.shells || []) if (!s.hide && (s.k === 'tracer' || s.k === 'shell')) all.push([0.8, { x: s.x, y: s.y, r: s.k === 'shell' ? 230 : 150, z: 70, c: [1.25, 0.62, 0.2] }]); if (sc.beam && sc.beam.k > 0) { const b = sc.beam; for (const u of [0.02, 0.5]) all.push([1.5 * b.k, { x: b.x + b.len * u, y: b.y + (b.y2 - b.y) * u, r: 420, z: 60, c: [1.3, 1.05, 0.55] }]); }
    for (const l of sc.lights || []) { let k = l.k == null ? 1 : l.k; if (l.life) { const t = (sc.t - l.t0) / l.life; if (t < 0 || t >= 1) continue; k *= Math.pow(1 - t, l.pow || 1.6); if (l.flick) k *= 0.86 + 0.28 * Math.abs(Math.sin(Math.floor(sc.t / 42) * 2.7)); } if (k >= 0.01) all.push([k, l]); }
    if (all.length > MAXL) all.sort((a, b) => (b[1].dir ? 9 : b[0]) - (a[1].dir ? 9 : a[0])); for (const [k, l] of all) { if (n >= MAXL) break; if (l.dir) pos.set([l.dir[0], l.dir[1], l.dir[2], 0], n * 4); else { const p = l.screen ? [l.x, l.y] : toScreen(V, l.x, l.y); pos.set([p[0], p[1], (l.z == null ? 120 : l.z) * V.z, l.r * V.z], n * 4); } col.set([...l.c, k], n * 4); n++; }
    return { n, pos, col };
  }
  function putLights(L, amb) { U.i('uLN', L.n); U.v4('uLP', L.pos); U.v4('uLC', L.col); U.v3('uAmb', amb); }
  const rgba = (c, k) => { if (!c) return [0, 0, 0, 0]; if (Array.isArray(c)) return c; if (c[0] === '#') return [...hex(c), k == null ? 1 : k]; const m = c.match(/[\d.]+/g).map(Number); return [m[0] / 255, m[1] / 255, m[2] / 255, m[3] == null ? 1 : m[3]]; };

  // 그림 한 장(기체 셀이나 컷의 셀). o: {tex, nrm, fr:[x,y,w,h], org:[ox,oy], k, x, y, rot, sx, sy, flip, …}
  function sprite(V, o, L, amb) {
    const t = texOf(o.src); if (!t) return; const c = Math.cos(o.rot || 0), s = Math.sin(o.rot || 0), fx = (o.flip ? -1 : 1) * (o.sx || 1), fy = o.sy || 1, a = [c * fx, s * fx, -s * fy, c * fy], M = V.M, m = [M[0] * a[0] + M[2] * a[1], M[1] * a[0] + M[3] * a[1], M[0] * a[2] + M[2] * a[3], M[1] * a[2] + M[3] * a[3]], p = toScreen(V, o.x, o.y); use(P.spr); bind('uTex', 0, t.t); const n = o.nrm && texOf(o.nrm); bind('uNrm', 1, n ? n.t : none()); U.f('uHasN', n ? 1 : 0);
    const l0 = Math.hypot(m[0], m[1]) || 1, l1 = Math.hypot(m[2], m[3]) || 1; U.m2('uNM', [m[0] / l0, m[1] / l0, m[2] / l1, m[3] / l1]); U.f('uFr', ...o.fr); U.f('uOrg', o.org[0], o.org[1], o.k, 0); U.m2('uM', m); U.f('uT', p[0], p[1]); U.f('uFlash', ...rgba(o.flash)); U.f('uTint', ...rgba(o.tint)); U.f('uBias', o.bias || -0.35); U.f('uAlpha', o.alpha == null ? 1 : o.alpha); U.f('uTime', V.now); U.f('uGain', o.gain == null ? 1 : o.gain); putLights(L, o.amb || amb); gl.bindVertexArray(quad);
    if (o.smear) { const g = Math.max(Math.abs(o.smear[0]), Math.abs(o.smear[1])) * o.smear[2]; U.f('uGrow', g, g); U.f('uSmear', o.smear[0], o.smear[1], o.smear[2], 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    U.f('uGrow', 0, 0); U.f('uSmear', 0, 0, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function puffs(sc, V, back, L, amb) {
    const A = sc.air, list = A.puffs.filter(p => p.t >= 0 && !!p.back === !!back); if (!list.length) return; let n = 0; const D = inst.data;
    for (const p of list) { const k = p.t / p.life, g = 1 - Math.pow(1 - Math.min(1, k * 2.6), 2.4), r = p.r * (0.5 + (p.grow - 0.5) * g), er = k < 0.42 ? 0 : Math.pow((k - 0.42) / 0.58, 1.25); D.set([p.x, p.y, r, p.z, p.rot, p.heat, er, p.v, NAMES.indexOf(p.tone), p.sx, p.sy, 0], n * 12); if (++n >= 420) break; }
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.smoke.f); gl.clearBufferfv(gl.COLOR, 0, [0, 0, -9999, 0]); gl.clearBufferfv(gl.COLOR, 1, [0, 0, 0, 0]); gl.clearBufferfv(gl.DEPTH, 0, [1]); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); use(P.puff); bind('uPuff', 0, puffTex); U.m2('uM', V.M); U.f('uT', ...V.T); drawInst(n); gl.disable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.scene.f); use(P.smoke); bind('uB0', 0, T.smoke.t[0]); bind('uB1', 1, T.smoke.t[1]); const pal = new Float32Array(96); NAMES.forEach((k, i) => TONES[k].forEach((c, j) => pal.set(hex(c), (i * 4 + j) * 3))); U.v3('uPal', pal); U.f('uKey', ...(sc.key || [-0.5 * V.d, -0.72, 0.52])); U.f('uZ', V.z); U.f('uTime', V.now); U.f('uFlash', ...rgba(sc.sil && sc.sil[1])); putLights(L, amb); full();
  }
  function bits(sc, V, pass, amb) { // pass 0: 땅에 깔리는 고리, 1: 덩어리, 2: 빛, 3: 기체 뒤의 빛
    const A = sc.air; let n = 0; const D = inst.data; for (const p of A.bits) {
      if (p.t < 0 || p.k === 6) continue; const solid = p.k === 3 || (p.k === 4 && p.solid), k = p.t / p.life; if (!!p.behind !== (pass === 3)) continue; if (pass === 0 ? !(p.k === 4 && p.under) : pass === 1 ? !solid || (p.k === 4 && p.under) : solid || (p.k === 4 && p.under)) continue; let r = p.r, w = p.w, a = p.a, x = p.x, y = p.y, c = p.c, e1 = 0, al = 1; const end = Math.min(1, (p.life - p.t) / 0.22);
      if (p.streak) { const v = Math.hypot(p.vx, p.vy); a = Math.atan2(p.vy, p.vx); r = Math.min(150, 7 + v * 0.036); w = p.w * end; x -= Math.cos(a) * r * 0.8; y -= Math.sin(a) * r * 0.8; e1 = 1; D.set([x, y, r, a, ...c, w, 0, e1, 1, p.seed], n * 12); }
      else if (p.k === 2) { const g = p.grow ? 1 + p.t * p.grow : 1; D.set([x, y, (p.grow ? r * g : p.w * (0.6 + 0.4 * end)), 0, ...c, 1, 2, 0, 1, p.seed], n * 12); }
      else if (p.k === 1) D.set([x, y, r * (0.75 + p.t * (p.grow || 1) * 3), a, ...c, 1, 1, p.n, 1, p.seed], n * 12); else if (p.k === 4) { const q = 1 - Math.pow(1 - k, 3); D.set([x, y, r * q, 0, ...c, w, 4, p.thick * (1 - k), 1, p.seed], n * 12); } else if (p.k === 5) D.set([x, y, r, 0, ...c, 1, 5, 0, (p.al || 1) * Math.min(1, k * 8, (1 - k) * 5), p.seed], n * 12); else D.set([x, y, r * end, a, ...c, 1, 3, 0, 1, p.seed], n * 12); if (++n >= 2900) break;
    }
    if (pass === 2 && !sc.shot) { for (const s of sc.shells || []) if (!s.hide && (s.k === 'tracer' || s.k === 'shell')) { const q = s.k === 'shell' ? 1.5 * (s.s || 1) : 1, a = Math.atan2(s.vy || 0, s.vx || 1), r = 105 * q; D.set([s.x - Math.cos(a) * r * (s.k === 'shell' ? 1.25 : 0.9), s.y - Math.sin(a) * r * (s.k === 'shell' ? 1.25 : 0.9), r, a, ...(s.k === 'shell' ? [1.7, 1.15, 0.6] : [2.2, 1.05, 0.25]), (s.k === 'shell' ? 13 : 8) * q, 0, 1, 1, 0], n * 12); n++; }
      const b = sc.beam; if (b && b.k > 0) { const dx = b.len, dy = b.y2 - b.y, l = Math.hypot(dx, dy); D.set([b.x + dx / 2, b.y + dy / 2, l / 2, Math.atan2(dy, dx), ...(b.c || [1.9, 1.45, 0.62]), b.w * b.k, 7, b.from || 0.13, 1, 0], n * 12); n++; } }
    if (!n) return; use(P.bit); U.m2('uM', V.M); U.f('uT', ...V.T); U.f('uTime', V.now); U.v3('uAmb', amb); if (pass >= 2) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); } drawInst(n); gl.disable(gl.BLEND);
  }

  // sc.gl이 켜진 장면 한 장을 그리고 캔버스를 돌려준다. A: cel.js가 준 도구 {pic, FR, sheet, nrm, places}
  function draw(sc, A) {
    now0 = texOf.n; const V = view(sc), amb = sc.amb || [1, 1, 1], FR = A.FR; V.now = sc.rt / 1000; const L = lightsOf(sc, V), hold = gl.canvas; gl.viewport(0, 0, hold.width, hold.height); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    const shot = sc.shot, sil = sc.sil, actors = shot ? [] : sc.actors.filter(a => !a.hide).slice().sort((a, b) => (a.z || 0) - (b.z || 0));
    // 배경
    gl.bindFramebuffer(gl.FRAMEBUFFER, T.scene.f); use(P.back); U.f('uFlash', ...rgba(sil ? sil[0] : null)); U.f('uRot', ...V.rot); U.f('uTime', V.now); U.f('uSoft', sc.dof || 0); putLights(L, amb);
    if (shot) { const b = shot.bg, i = A.pic(b.src), t = texOf(i, 1), z = (b.z || 1) * Math.max(W / t.w, H / t.h); bind('uPlate', 0, t.t); bind('uGround', 1, none()); bind('uS0', 2, none()); bind('uS1', 3, none()); U.f('uPl', (t.w - W / z) * (b.x == null ? 0.5 : b.x), z, (t.h - H / z) * (b.y == null ? 0.5 : b.y), 0); U.f('uHz', 0, 0, 0, 0); U.f('uRot', 1, 0, V.rot[2] * 0.6, V.rot[3] * 0.6); full(); }
    else {
      const Q = A.placeOf(sc.place), z = sc.cam.z, cx = sc.cam.x * sc.dir, gy = H / 2 - sc.cam.y * z, hy = gy - FEET * Math.pow(z, 0.55), tall = sc.sky && A.pic(sc.sky), pl = texOf(tall || A.pic('bt/bt_' + sc.place), 1), gr = texOf(A.pic('bt/gt_' + A.groundPic(sc.place)), 2), hf = tall ? sc.skyH || 0.93 : Q.h || 0.62, h0 = pl.h * hf, k = tall ? W / pl.w * 1.16 : Math.max(1.04 * (1 + (z - 1) * 0.22), (hy + 6) / h0), room = Math.max(0, pl.w * (tall ? 1 : 1) - W / k), far = tall ? room * 0.5 + cx * 0.012 : Math.max(0, cx * 0.045);
      const lift = tall ? hy - Math.max(0, hy - 720) * (1 - (sc.skyK || 0.5)) : hy; // 하늘은 땅보다 느리게 내려간다
      bind('uPlate', 0, pl.t); bind('uGround', 1, gr.t); U.f('uPl', far, k, h0, 0); U.f('uHz', hy < H ? hy : lift, gy, hy < H ? 1 : 0, 0); U.f('uCam', sc.cam.x, 0, z, sc.dir); const sun = sc.sun || [-0.55, 1.15]; U.f('uSun', sun[0], sun[1], 0, 0); U.f('uShade', ...(sc.shade || [0.60, 0.62, 0.80]));
      const ln = sc.line; U.f('uLine', ln ? ln.x0 : 0, ln ? ln.x1 : 0, 0.86, ln ? 1 : 0); U.f('uLine2', 0.055, ln ? ln.hot || 0 : 0, ln ? (ln.at == null ? ln.x1 : ln.at) : 0, 0); const sc4 = new Float32Array(16); (sc.scars || []).slice(-4).forEach((s, i) => sc4.set([s.x, s.w, s.d || s.w * 0.55, s.k == null ? 1 : s.k], i * 4)); U.v4('uScar', sc4);
      const a0 = new Float32Array(8), a1 = new Float32Array(8), a2 = new Float32Array(8); [0, 1].forEach(i => { const a = actors.filter(q => FR.pose[q.img + '_' + q.pose[0]])[i]; let t = null; if (a) { const p = FR.pose[a.img + '_' + a.pose[0]], f = p.f[a.pose[1]], src = A.sheet(a); t = texOf(src); if (t) { a0.set([f[0], f[1], f[2], f[3]], i * 4); a1.set([a.x, a.y - (a.lift || 0), a.dir, a.h * p.s], i * 4); a2.set([f[4], f[5], 0, 1], i * 4); } } bind('uS' + i, 2 + i, t ? t.t : none()); }); U.v4('uA0', a0); U.v4('uA1', a1); U.v4('uA2', a2); full();
    }
    // 땅에 깔리는 고리 → 뒤쪽 연기 → 기체 → 앞쪽 연기 → 파편 → 불꽃
    bits(sc, V, 0, amb); if (!sil) bits(sc, V, 3, amb); if (!sil) puffs(sc, V, 1, L, amb); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA);
    for (const a of actors) { const key = a.img + '_' + a.pose[0], p = FR.pose[key]; if (!p) continue; const f = p.f[a.pose[1]], n24 = Math.floor(sc.rt / 42), hh = a.h * 0.45, r = (a.rot || 0) * a.dir; const ax = a.x + (a.vib ? (n24 % 2 ? a.vib : -a.vib) : 0), ay = a.y - (a.lift || 0); // 몸통 가운데를 축으로 돈다
      const px = ax - Math.sin(r) * hh, py = ay - hh + Math.cos(r) * hh; sprite(V, { src: A.sheet(a), nrm: A.nrm(key), fr: f.slice(0, 4), org: [f[4], f[5]], k: a.h * p.s, x: px, y: py, rot: r, flip: a.dir < 0, sx: a.sx, sy: a.sy, flash: a.flash || (sil ? sil[1] : null), tint: a.tint || A.placeOf(sc.place).shade, smear: a.smear && [a.smear[0] * a.dir, a.smear[1], a.smear[2]], gain: a.gain, amb: a.amb }, L, amb); }
    if (shot) for (const c of shot.cels) { if (c.hide) continue; const i = A.pic(c.src); if (!i || !(i.width || i.naturalWidth)) continue; const w = i.naturalWidth || i.width, h = i.naturalHeight || i.height; sprite({ ...V, M: [1, 0, 0, 1], T: [W / 2 + V.rot[2] * (c.shake == null ? 1 : c.shake), H / 2 + V.rot[3] * (c.shake == null ? 1 : c.shake)] }, { src: i, nrm: A.nrm(c.src), fr: [0, 0, w, h], org: [w * (c.u == null ? 0.5 : c.u), h * (c.v == null ? 0.5 : c.v)], k: (c.z || 1) * W / w, x: c.x || 0, y: c.y || 0, rot: c.rot, sx: c.sx, sy: c.sy, smear: c.smear, gain: c.gain, amb: c.amb, alpha: c.alpha, bias: c.blur, flash: sil ? sil[1] : c.flash, tint: c.tint }, L, amb); }
    if (!sil) { const i = A.pic('fx/debris'), cw = (i.naturalWidth || i.width) / 4, ch = (i.naturalHeight || i.height) / 2; if (cw) for (const p of sc.air.bits) if (p.k === 6 && p.t >= 0) { const e = Math.min(1, (p.life - p.t) / 0.2); sprite(V, { src: i, nrm: A.nrm('fx/debris'), fr: [(p.cell % 4) * cw + 2, (p.cell >> 2) * ch + 2, cw - 4, ch - 4], org: [cw / 2, ch / 2], k: p.r * 2 / cw * e, x: p.x, y: p.y - p.r * 0.3, rot: p.a }, L, amb); } }
    gl.disable(gl.BLEND); if (!sil) puffs(sc, V, 0, L, amb); bits(sc, V, 1, amb);
    if (sc.front && !shot && !sil && A.frontOf(sc)) { const i = A.pic('bt/fg_' + A.frontOf(sc)), t = texOf(i, 1); if (t) { gl.enable(gl.BLEND); const k = 0.86 * sc.cam.z, y = H - t.h * k * 0.62 * sc.front + (H / 2 - sc.cam.y * sc.cam.z - 700) * 1.3, span = t.w * k, off = ((sc.cam.x * sc.dir * 1.9) % (span * 2) + span * 2) % (span * 2); for (let j = 0; j < 4; j++) { const x = j * span - off; if (x > W || x + span < 0) continue; sprite({ M: [1, 0, 0, 1], T: [0, 0], z: 1, now: V.now, d: 1 }, { src: i, fr: [0, 0, t.w, t.h], org: [j % 2 ? t.w : 0, 0], k, x, y, flip: j % 2, bias: 1.6, tint: A.placeOf(sc.place).shade }, { n: 0, pos: L.pos, col: L.col }, amb); } gl.disable(gl.BLEND); } }
    bits(sc, V, 2, amb);
    // 번짐
    let prev = T.scene.t[0]; use(P.down); for (let i = 0; i < T.bloom.length; i++) { const b = T.bloom[i]; gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.viewport(0, 0, b.w, b.h); bind('uTex', 0, prev); U.f('uFirst', i === 0 ? 1 : 0); full(); prev = b.t[0]; }
    use(P.up); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = T.bloom.length - 1; i > 0; i--) { const b = T.bloom[i - 1]; gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.viewport(0, 0, b.w, b.h); bind('uTex', 0, T.bloom[i].t[0]); U.f('uK', 0.82); full(); } gl.disable(gl.BLEND);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, hold.width, hold.height); use(P.post); bind('uScene', 0, T.scene.t[0]); bind('uBloom', 1, T.bloom[0].t[0]); bind('uHeat', 2, T.bloom[3].t[0]); const w = new Float32Array(12); let n = 0; for (const q of sc.waves || []) { const t = (sc.t - q.t0) / q.life; if (t < 0 || t >= 1 || n > 2) continue; const p = toScreen(V, q.x, q.y); w.set([p[0], p[1], q.r * V.z * (1 - Math.pow(1 - t, 2.2)), (q.k || 26) * Math.pow(1 - t, 1.5)], n++ * 4); }
    U.v4('uWave', w); U.f('uTime', V.now); U.f('uGlow', sil ? 0 : sc.glow == null ? 0.2 : sc.glow); U.f('uHaze', sil ? 0 : 0.8); U.f('uVig', sil ? 0 : sc.vig == null ? 0.26 : sc.vig); U.f('uGrain', 0.03); U.f('uAber', sil ? 0 : (sc.aber || 0)); const rd = sc.radial; U.f('uRad', rd ? rd.x : 0.5, rd ? rd.y : 0.5, rd ? rd.k : 0, 0); U.f('uLift', ...(sc.lift || [0, 0, 0])); U.f('uGainC', ...(sc.gain || [1, 1, 1])); full(); return cvs;
  }
  root.Lumen = { ready: init, scale, draw, Air, view, toScreen, drop, clear() { for (const k of [...tex.keys()]) drop(k); }, get held() { return held; }, /* 그림을 미리 그래픽 카드에 올린다. 배경과 땅은 이어 붙이는 방식이 다르다 */ warm(keys, pic) { if (state > 0) for (const k of keys) { now0 = texOf.n; const i = pic(k); if (i && (i.width || i.naturalWidth) && i.ok !== false) texOf(i, k.startsWith('bt/gt_') ? 2 : k.startsWith('bt/') ? 1 : 0); } }, get canvas() { return cvs; }, get gl() { return gl; }, TONES };
})(window);
