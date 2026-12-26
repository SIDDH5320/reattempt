import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
export { T };
export const mat = (color, o = {}) => {
  const { zc = [], xc = [], yc = [], lw = 0.012, dark = 0.45, camo, ...r } = o;
  const m = new T.MeshPhysicalMaterial({ color, roughness: 0.42, metalness: 0.15, clearcoat: 0.35, clearcoatRoughness: 0.3, side: T.DoubleSide, ...r });
  if (camo || zc.length + xc.length + yc.length) {
    const f = (n, a) => a.map((v) => `d=min(d,abs(${n}-(${v.toFixed(4)})));`).join('');
    m.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=position; vW=(modelMatrix*vec4(position,1.)).xyz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vQ; varying vec3 vW;
float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5);} float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
        .replace('#include <color_fragment>', `#include <color_fragment>\n${camo ? `{float c=vn(vW*vec3(1.05,1.2,.8)+vec3(3.,7.,1.))+.22*vn(vW*3.1); if(c>.76) diffuseColor.rgb=vec3(${new T.Color(camo).toArray().map((v) => v.toFixed(4))});}` : ''}{float d=1e3;${f('vQ.z', zc)}${f('vQ.x', xc)}${f('vQ.y', yc)} if(d<${lw.toFixed(4)}) diffuseColor.rgb*=${dark.toFixed(2)};}`);
    };
    m.customProgramCacheKey = () => JSON.stringify([zc, xc, yc, lw, dark, camo]);
  }
  return m;
};
export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
/** rings: arrays of [x,y,z] with the same count. */
export function skin(rings, { cap = true, close = true, flat = false } = {}) {
  const n = rings[0].length, p = [], ix = [];
  rings.forEach((r) => r.forEach((q) => p.push(...q)));
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < (close ? n : n - 1); j++) {
    const a = i * n + j, b = i * n + ((j + 1) % n), c = a + n, d = b + n; ix.push(a, b, c, b, d, c);
  }
  let g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  if (cap) for (const [r, s] of [[0, 1], [rings.length - 1, 0]]) {
    const base = p.length / 3, R = rings[r]; R.forEach((q) => p.push(...q));
    const c = R.reduce((a, q) => [a[0] + q[0] / n, a[1] + q[1] / n, a[2] + q[2] / n], [0, 0, 0]); p.push(...c);
    for (let j = 0; j < n; j++) { const a = base + j, b = base + ((j + 1) % n); s ? ix.push(b, a, base + n) : ix.push(a, b, base + n); }
  }
  g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  if (flat) g = g.toNonIndexed(); g.computeVertexNormals(); return g;
}
const lerp = (a, b, t) => a + (b - a) * t;
/** sections: [z, halfW, up, down, y, power]; smooth Catmull interpolation. */
export function hull(secs, { n = 48, sub = 8, x = 0 } = {}) {
  const S = []; const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
  for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < sub; k++) {
    const g = (j) => secs[Math.max(0, Math.min(secs.length - 1, j))], t = k / sub;
    S.push(g(i).map((_, q) => q === 0 ? lerp(g(i)[0], g(i + 1)[0], t) : cr(g(i - 1)[q], g(i)[q], g(i + 1)[q], g(i + 2)[q], t)));
  }
  S.push(secs[secs.length - 1]);
  return skin(S.map(([z, w, u, d, y, e]) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), f = 2 / (e || 2);
    return [x + Math.sign(c) * Math.abs(c) ** f * Math.max(w, 0.003), y + Math.sign(s) * Math.abs(s) ** f * Math.max(s > 0 ? u : d, 0.003), z];
  })));
}
/** Wing panel between two chords. a,b = {p:[x,y], z0 (front), z1 (back), t thickness}; axis 'x' wing or 'y' fin. */
export function panel(a, b, k = 14, vertical = false) {
  const ring = (c) => { const r = []; for (let s = 0; s < 2; s++) for (let i = 0; i < k; i++) {
    const u = s ? 1 - i / k : i / k, th = c.t * (1.48 * Math.sqrt(u) - 0.63 * u - 1.76 * u * u + 1.42 * u ** 3 - 0.51 * u ** 4) * (s ? -1 : 1) + (s ? -0.004 : 0.004);
    const z = lerp(c.z0, c.z1, u); r.push(vertical ? [c.p[0] + th, c.p[1], z] : [c.p[0], c.p[1] + th, z]); } return r; };
  return skin([ring(a), ring(b)]);
}
export const mirror = (g) => { const h = g.clone(); h.scale(-1, 1, 1); if (h.index) { const i = h.index.array; for (let k = 0; k < i.length; k += 3) [i[k], i[k + 1]] = [i[k + 1], i[k]]; } h.computeVertexNormals(); return h; };
export const both = (grp, g, m) => grp.add(mesh(g, m), mesh(mirror(g), m));
/** lathe along z: [z,r][] */
export function spin(pts, n = 48) { return skin(pts.map(([z, r]) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 6.283185) * Math.max(r, .002), Math.sin(i / n * 6.283185) * Math.max(r, .002), z]))); }
export const cyl = (r, h, n = 32, r2 = r) => new T.CylinderGeometry(r2, r, h, n);
export const rod = (a, b, r, m) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), o = mesh(cyl(r, A.distanceTo(B), 12), m); o.position.copy(A).lerp(B, .5); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return o; };
/** Box with sloped sides and small bevels: bottom w,d ; top w,d ; height; top offset z */
export function block(w, d, h, tw = w, td = d, oz = 0, bev = 0.04) {
  const ring = (W, D, y, z) => { const a = W / 2, c = D / 2, b = Math.min(bev, a * .4, c * .4); return [[a - b, y, z + c], [a, y, z + c - b], [a, y, z - c + b], [a - b, y, z - c], [-a + b, y, z - c], [-a, y, z - c + b], [-a, y, z + c - b], [-a + b, y, z + c]]; };
  const b = Math.min(bev, h * .3), t = 1 - b / h;
  return skin([ring(w, d, 0, 0), ring(lerp(w, tw, t), lerp(d, td, t), h - b, oz * t), ring(tw - b * 1.5, td - b * 1.5, h, oz)], { flat: true });
}
/** Extrude a side/plan outline. pts [z,y] across x from -w to w */
export function slab(pts, w, w2 = w) { const r = (x) => pts.map(([z, y]) => [x, y, z]); return skin([r(-w), r(w2)], { flat: true }); }
