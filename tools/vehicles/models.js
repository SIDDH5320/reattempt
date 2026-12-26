import { T, mat, mesh, skin, hull, panel, mirror, both, spin, cyl, rod, block, slab } from './kit.js';
const V = (x, y, z) => new T.Vector3(x, y, z);

/* ---------- Twin-engine delta fighter with canards (Rafale proportions, metres, nose +z) ---------- */
export function jet() {
  const g = new T.Group();
  const cuts = { zc: [6.35, 5.0, 2.7, 1.2, -0.4, -2.0, -3.6, -5.0], lw: 0.014, dark: .5 };
  const body = mat('#f3dfc4', cuts), wingM = mat('#f3dfc4', { xc: [2.1, 3.3, 4.5, -2.1, -3.3, -4.5], lw: .014, dark: .5 }), flap = mat('#7a1f1c'), dark = mat('#3a090c', { roughness: .5 }), radome = mat('#5a1013'), metal = mat('#8d7468', { metalness: .9, roughness: .32, clearcoat: 0 }), hot = mat('#2a0f0c', { metalness: .6, roughness: .5 }), store = mat('#fff0da');
  const glass = mat('#1c0507', { roughness: .06, metalness: .4, clearcoat: 1, clearcoatRoughness: .03 });
  g.add(mesh(hull([[7.75, .02, .02, .02, -.28, 2], [7.3, .17, .16, .16, -.26, 2], [6.6, .36, .33, .32, -.22, 2], [6.36, .415, .385, .365, -.2, 2]]), radome));
  g.add(mesh(hull([[6.36, .415, .385, .365, -.2, 2], [5.6, .56, .55, .46, -.13, 2.1], [4.6, .68, .7, .55, -.05, 2.2], [3.4, .74, .82, .6, 0, 2.3], [2.2, .85, .86, .62, .02, 2.4], [.8, 1.15, .82, .66, .02, 2.5], [-1.2, 1.36, .74, .7, 0, 2.6], [-3.2, 1.3, .64, .66, 0, 2.6], [-5, 1.12, .52, .56, 0, 2.6], [-5.7, 1.02, .45, .5, 0, 2.6]]), body));
  // canopy and spine
  g.add(mesh(hull([[5.55, .05, .05, .1, .36, 2], [5.1, .3, .36, .2, .42, 2], [4.5, .4, .6, .3, .48, 2], [3.8, .42, .66, .3, .52, 2], [3.1, .38, .5, .3, .58, 2]]), glass));
  g.add(mesh(hull([[3.2, .36, .46, .3, .6, 2], [2.4, .36, .38, .3, .66, 2], [.5, .32, .3, .3, .62, 2], [-2, .26, .22, .3, .55, 2], [-5.4, .16, .14, .3, .38, 2]]), body));
  for (const z of [4.72, 3.35]) { const a = mesh(new T.TorusGeometry(.43, .028, 10, 40, Math.PI), body, 0, .44, z); a.scale.set(.97, z > 4 ? 1.36 : 1.42, 1); g.add(a); }
  // cheek intakes
  const duct = hull([[2.75, .4, .46, .44, -.42, 2.4], [2.0, .46, .5, .48, -.42, 2.4], [.4, .52, .52, .5, -.36, 2.6], [-2, .5, .5, .5, -.25, 2.6], [-5, .42, .4, .42, -.1, 2.4]], { x: .86 });
  both(g, duct, body); both(g, hull([[2.78, .345, .4, .385, -.42, 2.4], [2.6, .33, .38, .37, -.42, 2.4]], { x: .86 }), dark);
  // wings: inboard strake + main delta, elevons in the accent colour
  both(g, panel({ p: [.9, .02], z0: 2.3, z1: -4.2, t: .17 }, { p: [5.2, -.1], z0: -2.75, z1: -4.02, t: .045 }), wingM);
  for (const [a, b] of [[1.25, 3.05], [3.12, 5.1]]) { const y = (x) => .02 - .12 * (x - .9) / 4.3, h = (x) => .055 - .035 * (x - .9) / 4.3, zt = (x) => -4.23 + .2 * (x - .9) / 4.3; both(g, skin([a, b].map((x) => [[x, y(x) + h(x), zt(x) + .1], [x, y(x) + .012, zt(x) - .72 + .05 * (x - 1)], [x, y(x) - .012, zt(x) - .72 + .05 * (x - 1)], [x, y(x) - h(x), zt(x) + .1]]), { flat: true }), flap); }
  both(g, panel({ p: [.6, .46], z0: 3.0, z1: 1.45, t: .07 }, { p: [2.5, .56], z0: 1.4, z1: .85, t: .02 }), flap);
  // fin
  g.add(mesh(panel({ p: [0, .55], z0: -1.5, z1: -5.7, t: .12 }, { p: [0, 3.35], z0: -4.35, z1: -5.75, t: .04 }, 14, true), mat('#f3dfc4', { yc: [1.3, 2.9], lw: .014, dark: .5 })));
  g.add(mesh(panel({ p: [0, .95], z0: -5.6, z1: -6.35, t: .05 }, { p: [0, 2.85], z0: -5.68, z1: -6.2, t: .02 }, 14, true), flap));
  g.add(mesh(spin([[-3.9, .01], [-4.2, .08], [-5.9, .09], [-6.15, .02]]), radome, 0, 3.35, 0), mesh(spin([[-4.4, .02], [-4.7, .12], [-6.6, .12], [-6.8, .03]]), body, 0, .72, 0));
  // engines
  for (const s of [-1, 1]) {
    g.add(mesh(spin([[-5.4, .5], [-5.8, .5], [-6.35, .43], [-6.75, .36], [-6.7, .32], [-6.2, .36], [-6.0, .02]]), metal, s * .52, -.02, 0));
    for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; g.add(rod([s * .52 + Math.cos(a) * .505, -.02 + Math.sin(a) * .505, -5.82], [s * .52 + Math.cos(a) * .37, -.02 + Math.sin(a) * .37, -6.74], .014, hot)); }
    // wingtip and underwing stores
    const mis = (x, y, z, k = 1) => { const m = new T.Group(); m.add(mesh(spin([[1.5, .005], [1.35, .05], [1.1, .08], [-1.45, .08], [-1.5, .06]], 24), store)); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, f = mesh(panel({ p: [.07, 0], z0: -.95, z1: -1.4, t: .012 }, { p: [.24, 0], z0: -1.2, z1: -1.42, t: .008 }), flap); f.rotation.z = a; m.add(f); const f2 = mesh(panel({ p: [.07, 0], z0: .5, z1: -.6, t: .01 }, { p: [.14, 0], z0: .2, z1: -.6, t: .006 }), flap); f2.rotation.z = a; m.add(f2); } m.position.set(x, y, z); m.scale.setScalar(k); g.add(m); };
    mis(s * 5.3, -.1, -3.0); mis(s * 4.0, -.5, -2.3); g.add(mesh(block(.07, 1.3, .36), body, s * 4, -.48, -2.4));
    g.add(mesh(spin([[2.6, .01], [2.1, .17], [1.2, .29], [-1.2, .29], [-2.3, .15], [-2.7, .02]]), store, s * 2.6, -.78, -1.0), mesh(block(.09, 1.9, .5), body, s * 2.6, -.55, -1.3));
  }
  // refuelling probe, pitot
  g.add(rod([.34, .16, 5.35], [.52, .46, 5.75], .055, body), rod([.52, .46, 5.75], [.52, .5, 7.0], .045, metal), rod([.52, .5, 6.95], [.52, .5, 7.2], .062, dark), rod([0, -.28, 7.7], [0, -.28, 8.15], .016, metal));
  return g;
}

/* ---------- Main battle tank (Arjun proportions, metres, gun +z) ---------- */
export function tank() {
  const g = new T.Group();
  const C = '#d8ab2a', camo = '#5d6420', body = mat(C, { roughness: .55, camo }), pan = mat(C, { roughness: .5, zc: [-2.4, -1.2, 0, 1.2, 2.4], lw: .018 }), dk = mat('#0a2c19', { roughness: .6 }), rub = mat('#0d2015', { roughness: .8, clearcoat: 0 }), steel = mat('#8b8a5c', { metalness: .8, roughness: .4 }), gls = mat('#04160c', { roughness: .08, clearcoat: 1 }), pale = mat('#fce7a7'), red = mat('#e63c1e');
  // hull: side outline swept across the width
  g.add(mesh(slab([[3.55, 1.02], [3.75, .82], [3.1, .42], [-3.3, .42], [-3.65, .8], [-3.6, 1.42], [1.5, 1.5]], 1.2), body));
  g.add(mesh(slab([[3.45, 1.04], [3.5, .98], [-3.6, .98], [-3.62, 1.44], [1.45, 1.52]], 1.9), body));
  for (const s of [-1, 1]) {
    // track loop
    const P = []; const W = [[-2.75, .4], [2.75, .4]]; const R = .4, top = 1.0;
    const arc = (cz, cy, r, a0, a1, k = 12) => { for (let i = 0; i <= k; i++) { const a = a0 + (a1 - a0) * i / k; P.push([cz + Math.cos(a) * r, cy + Math.sin(a) * r]); } };
    arc(3.12, .72, .36, 1.57, -.7); arc(2.45, .4, .4, -.9, -1.57); arc(-2.5, .4, .4, -1.57, -2.2); arc(-3.12, .72, .36, -2.4, -4.71);
    const c = new T.CatmullRomCurve3(P.map(([z, y]) => V(0, y, z)), true, 'centripetal'), N = 92;
    for (let i = 0; i < N; i++) { const p = c.getPointAt(i / N), t = c.getTangentAt(i / N); const m = mesh(block(.58, .165, .07, .56, .15, 0, .015), rub, s * 1.55, p.y, p.z); m.rotation.x = -Math.atan2(t.y, t.z); g.add(m); const h = mesh(block(.6, .05, .1, .6, .03, 0, .01), steel, s * 1.55, p.y, p.z); h.rotation.x = m.rotation.x + Math.PI; g.add(h); }
    const wheel = (z, y, r, hub = pale) => { const w = new T.Group(); const tyre = mesh(cyl(r, .5, 48), rub); const rim = mesh(cyl(r * .8, .54, 48), body); const dish = mesh(cyl(r * .62, .5, 48, r * .5), dk); const h = mesh(cyl(r * .3, .62, 24, r * .24), hub); w.add(tyre, rim, dish, h); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; w.add(mesh(cyl(.025, .58, 8), steel, Math.cos(a) * r * .42, 0, Math.sin(a) * r * .42)); } w.rotation.z = -s * Math.PI / 2; w.position.set(s * 1.57, y, z); g.add(w); };
    for (let i = 0; i < 7; i++) wheel(2.42 - i * .815, .43, .37); wheel(3.12, .72, .3); wheel(-3.12, .72, .32);
    // skirts
    for (let i = 0; i < 6; i++) { const m = mesh(block(.06, 1.08, .56, .05, 1.06, 0, .02), body, s * 1.93, .88 - (i < 2 ? .06 : 0), 2.62 - i * 1.13); g.add(m); for (const q of [-.35, .35]) { const b = mesh(cyl(.035, .05, 10), steel, s * 1.965, 1.3, 2.62 - i * 1.13 + q); b.rotation.z = 1.57; g.add(b); } }
    g.add(mesh(block(.62, .75, .06, .62, .7, 0, .02), body, s * 1.55, 1.05, 3.4)); // mudguard
    const lamp = mesh(cyl(.11, .16, 24), steel, s * 1.3, 1.27, 3.12); lamp.rotation.x = 1.4; g.add(lamp); const lens = mesh(cyl(.09, .03, 24), pale, s * 1.3, 1.285, 3.21); lens.rotation.x = 1.4; g.add(lens);
    const hook = mesh(new T.TorusGeometry(.1, .035, 10, 24), steel, s * .8, .75, 3.66); hook.rotation.y = 1.57; g.add(hook);
    g.add(mesh(block(.4, 1.5, .3, .38, 1.46, 0, .03), body, s * 1.62, 1.5, -1.9), mesh(block(.38, .9, .24, .36, .86, 0, .03), body, s * 1.64, 1.48, .3));
    // tow cable
    g.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(s * .95, 1.17, 3.0), V(s * 1.15, 1.33, 2.3), V(s * 1.18, 1.5, 1.5), V(s * 1.2, 1.56, .8)]), 40, .03, 8), steel));
  }
  // glacis details
  g.add(mesh(block(.95, .6, .07, .9, .55), body, 0, 1.36, 2.0)); g.children.at(-1).rotation.x = .24;
  for (const x of [-.28, 0, .28]) { const p = mesh(block(.22, .1, .1), gls, x, 1.46, 2.05); g.add(p); }
  g.add(mesh(slab([[3.35, 1.06], [3.35, 1.16], [3.31, 1.16], [3.31, 1.06]], 1.05), steel));
  for (let i = 0; i < 9; i++) g.add(mesh(block(2.1, .07, .05), dk, 0, 1.43, -2.1 - i * .16));
  // turret: long angular box with slab cheeks
  const tr = new T.Group(); tr.position.set(0, 1.52, -.1); g.add(tr); const add = (...m) => tr.add(...m);
  add(mesh(cyl(1.2, .14, 64), dk));
  const plan = (k, y, f = 0) => [[.42, 2.05 - f], [1.42 * k, 1.35 - f], [1.6 * k, .3], [1.52 * k, -1.35], [1.25 * k, -2.35 + f], [-1.25 * k, -2.35 + f], [-1.52 * k, -1.35], [-1.6 * k, .3], [-1.42 * k, 1.35 - f], [-.42, 2.05 - f]].map(([x, z]) => [x, y, z]);
  const tm = mat(C, { roughness: .55, camo, zc: [-1.35, .3], lw: .014 });
  add(mesh(skin([plan(.96, .1), plan(1, .32), plan(.98, .74, .06), plan(.92, .88, .2)], { flat: true }), tm));
  for (const s of [-1, 1]) { // applique plates
    const P = (a, o) => [[.5, .2, 2.06], [1.44, .2, 1.4], [1.42, .72, 1.34], [.5, .72, 2.0]].map(([x, y, z]) => [s * (x + o * .6), y, z + o - .03]); add(mesh(skin([P(0, 0), P(0, .07)], { flat: true }), body));
    for (let i = 0; i < 4; i++) { const t = mesh(cyl(.055, .34, 16), dk, s * (1.64), .42 + (i % 2) * .16, -.15 - Math.floor(i / 2) * .2); t.rotation.set(.9, 0, -s * .5); add(t); }
    add(mesh(block(.16, .9, .34, .14, .88), body, s * 1.6, .28, -1.0));
  }
  // bustle rack
  for (const y of [.2, .5, .78]) { add(rod([-1.3, y, -2.95], [1.3, y, -2.95], .022, steel), rod([-1.3, y, -2.95], [-1.3, y, -2.3], .022, steel), rod([1.3, y, -2.95], [1.3, y, -2.3], .022, steel)); }
  for (let i = 0; i <= 8; i++) add(rod([-1.3 + i * .325, .2, -2.95], [-1.3 + i * .325, .78, -2.95], .016, steel));
  add(mesh(block(1.1, .45, .4), dk, -.55, .22, -2.65), mesh(block(.95, .42, .32), pale, .65, .22, -2.65));
  // gun
  add(mesh(block(.84, .5, .56, .74, .46, 0, .06), body, 0, .2, 2.05));
  const gun = new T.Group(); gun.position.set(0, .48, 2.2); gun.rotation.x = -.035; add(gun);
  gun.add(mesh(spin([[0, .22], [.35, .2], [.4, .125], [1.9, .12], [1.92, .165], [2.0, .175], [2.7, .175], [2.78, .165], [2.8, .11], [4.55, .098], [4.56, .118], [4.85, .118], [4.86, .062], [4.5, .06]]), body));
  for (const z of [.95, 1.45, 3.35, 3.95]) gun.add(mesh(spin([[z, .1], [z, .134], [z + .06, .134], [z + .06, .1]]), dk));
  gun.add(mesh(spin([[4.5, .06], [4.87, .06]]), gls));
  // roof: hatches, sights, machine gun, aerials
  const hatch = (x, z, r) => { add(mesh(cyl(r, .13, 40), body, x, .93, z), mesh(cyl(r * .8, .07, 40, r * .74), pale, x, 1.02, z)); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, m = mesh(block(.15, .08, .1), gls, x + Math.cos(a) * r * .92, .95, z + Math.sin(a) * r * .92); m.rotation.y = -a + 1.57; add(m); } };
  hatch(.62, -.35, .42); hatch(-.62, -.4, .36);
  add(mesh(block(.46, .5, .36, .42, .46), body, .72, .86, .85), mesh(block(.34, .03, .22), gls, .72, .93, 1.1), mesh(cyl(.17, .2, 24), body, .15, .95, .1), mesh(block(.32, .32, .34, .3, .3), body, .15, 1.04, .1), mesh(block(.22, .02, .18), gls, .15, 1.12, .265));
  add(rod([-.62, 1.05, -.05], [-.62, 1.3, -.02], .035, steel), mesh(block(.13, .62, .16), dk, -.62, 1.26, -.05), rod([-.62, 1.34, .2], [-.62, 1.4, 1.25], .026, dk), mesh(block(.16, .24, .2), pale, -.79, 1.24, .02));
  add(rod([1.2, .85, -1.95], [1.28, 2.5, -2.15], .012, dk), rod([-1.2, .85, -1.95], [-1.28, 2.3, -2.15], .012, dk), mesh(cyl(.05, .14, 12), dk, 1.2, .9, -1.95), mesh(cyl(.05, .14, 12), dk, -1.2, .9, -1.95), rod([.2, .85, -1.7], [.2, 1.35, -1.7], .03, steel), mesh(cyl(.07, .1, 16), dk, .2, 1.38, -1.7));
  return g;
}

/* ---------- Guided-missile destroyer (Kolkata/Visakhapatnam proportions, 1 unit = 10 m, bow +z) ---------- */
export function ship() {
  const g = new T.Group();
  const C = '#c3cdf2', side = mat(C, { zc: [-6.4, -4.9, -3.3, -1.7, 0, 1.7, 3.3, 4.9, 6.4], lw: .008, dark: .72 }), body = mat(C), deck = mat('#6473b4', { roughness: .7, clearcoat: 0 }), dk = mat('#1a2560', { roughness: .5 }), red = mat('#ff8a47'), gls = mat('#0a1138', { roughness: .08, clearcoat: 1 }), pale = mat('#fff0da'), steel = mat('#8b97cc', { metalness: .5 });
  // hull
  const HB = (z) => z > 0 ? .87 * Math.max(0, 1 - (z / 8.35) ** 2.6) ** .8 : .87 - .12 * (-z / 8) ** 2.4;
  const DK = (z) => .72 + (z > 1 ? .42 * ((z - 1) / 7.3) ** 1.7 : 0);
  const Z = Array.from({ length: 70 }, (_, i) => -8.05 + 16.35 * (i / 69));
  const sec = (z, lvls) => { const b = HB(z), t = DK(z), wl = z > 0 ? b * .93 * Math.max(0, 1 - (z / 7.9) ** 2.4) ** .9 : b * .93; const f = (u) => u >= 0 ? wl + (b - wl) * (u ** 1.5) : wl * Math.max(0, 1 - (-u) ** 2.6) ** .6; const L = lvls.map((u) => [Math.max(f(u), .004), u >= 0 ? u * t : u * .5 * (z < -5 ? 1 - .7 * ((-z - 5) / 3.05) ** 1.4 : 1)]); return [...L.map(([x, y]) => [x, y, z + (y > 0 && z > 5 ? 0 : 0)]), ...L.reverse().map(([x, y]) => [-x, y, z])]; };
  g.add(mesh(skin(Z.map((z) => sec(z, [1, .8, .6, .4, .2, .1])), { close: false, cap: false }).toNonIndexed(), side));
  const strip = (lv, m, close = false) => { for (const s of [0, 1]) { const rings = Z.map((z) => { const q = sec(z, lv); return s ? q.slice(lv.length) : q.slice(0, lv.length); }); g.add(mesh(skin(rings, { close: false, cap: false }), m)); } };
  g.children.pop(); strip([1, .85, .7, .55, .4, .25, .1], side); strip([.1, .05, 0], dk); strip([0, -.1, -.25, -.4, -.55, -.7, -.85, -.95, -1], red);
  g.add(mesh(skin(Z.map((z) => [[HB(z) - .005, DK(z) - .015, z], [-HB(z) + .005, DK(z) - .015, z]]), { close: false, cap: false }), deck));
  g.add(mesh(skin([1, .5, .1, 0, -.4, -.8].map((u) => { const a = sec(-8.05, [u]); return [a[0], a[1]]; }), { close: false, cap: false }), side));
  const bulb = mesh(hull([[8.3, .02, .02, .02, -.34, 2], [8.15, .1, .1, .12, -.34, 2], [7.6, .15, .16, .17, -.33, 2], [6.6, .14, .15, .16, -.33, 2], [5.6, .05, .1, .1, -.32, 2]]), red); g.add(bulb);
  // superstructure tiers: [w,d,h, topW, topD, z, y]
  const tier = (w, d, h, tw, td, z, y, m = body, oz = 0) => { const o = mesh(block(w, d, h, tw, td, oz, .025), m, 0, y, z); g.add(o); return o; };
  const D = .71;
  tier(1.66, 2.9, .48, 1.5, 2.8, 1.75, D); tier(1.46, 2.2, .36, 1.32, 2.05, 1.6, D + .48); tier(1.36, 1.25, .3, 1.24, 1.12, 1.85, D + .84);
  // bridge windows
  for (let i = -6; i <= 6; i++) { const m = mesh(block(.075, .02, .1, .07, .02, 0, .004), gls, i * .093, D + .965, 2.462); m.rotation.x = -.2; g.add(m); }
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const m = mesh(block(.02, .1, .1, .02, .09, 0, .004), gls, s * .655, D + .965, 2.3 - i * .15); m.rotation.z = s * .2; g.add(m); }
  // forward mast with four flat radar faces
  tier(.92, .92, 1.0, .5, .5, 1.45, D + 1.14); tier(.6, .6, .34, .52, .52, 1.45, D + 2.12);
  for (let i = 0; i < 4; i++) { const h = new T.Group(); const p = mesh(block(.42, .04, .42, .42, .04, 0, .01), pale, 0, D + 1.52, .415); p.rotation.x = -.2; const q = mesh(block(.34, .02, .34, .34, .02, 0, .005), dk, 0, D + 1.56, .432); q.rotation.x = -.2; h.add(p, q); h.position.z = 1.45; h.rotation.y = i * Math.PI / 2; g.add(h); }
  const up = D + 2.45; g.add(rod([0, up, 1.45], [0, up + .95, 1.45], .035, steel), rod([-.42, up + .3, 1.45], [.42, up + .3, 1.45], .018, steel), rod([-.3, up + .55, 1.45], [.3, up + .55, 1.45], .015, steel), mesh(new T.SphereGeometry(.1, 24, 16), pale, 0, up + .98, 1.45));
  for (const x of [-.42, -.2, .2, .42]) g.add(rod([x, up + .3, 1.45], [x, up + .52, 1.45], .01, steel));
  // funnels
  for (const [z, w] of [[-.55, 1], [-3.05, 1]]) { tier(1.5, 1.75, .5, 1.36, 1.65, z, D); tier(.98, 1.15, .75, .72, .82, z, D + .5, body, -.08); tier(.62, .7, .1, .58, .66, z - .08, D + 1.25, dk); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const l = mesh(block(.02, .62 - i * .03, .035), dk, s * (.455 - i * .021), D + .68 + i * .09, z - .03); g.add(l); } g.add(mesh(block(.74, .84, .05, .73, .83), red, 0, D + 1.16, z - .078)); }
  // aft mast + rotating long-range radar
  tier(1.44, 1.3, .62, 1.3, 1.2, -1.8, D); tier(.5, .5, .85, .28, .28, -1.8, D + .62);
  { const r = new T.Group(); for (let i = 0; i < 7; i++) r.add(rod([-.62, -.18 + i * .06, .05 - (i - 3) ** 2 * .008], [.62, -.18 + i * .06, .05 - (i - 3) ** 2 * .008], .012, pale)); for (let i = 0; i < 9; i++) r.add(rod([-.62 + i * .155, -.18, 0], [-.62 + i * .155, .18, 0], .012, pale)); r.position.set(0, D + 1.68, -1.8); r.rotation.y = .55; g.add(r, mesh(cyl(.07, .2, 20), steel, 0, D + 1.5, -1.8)); }
  // hangar, flight deck, safe marks
  tier(1.5, 1.35, .74, 1.38, 1.28, -4.55, D); for (const s of [-1, 1]) g.add(mesh(block(.52, .02, .52, .52, .02, 0, .004), dk, s * .32, D + .04, -5.215)); tier(.7, .6, .2, .6, .5, -4.5, D + .74);
  { const y = D + .012, ring = mesh(new T.RingGeometry(.42, .46, 64), pale, 0, y, -6.55); ring.rotation.x = -1.5708; g.add(ring); const L = (x, z, w, d) => g.add(mesh(new T.BoxGeometry(w, .006, d), pale, x, y, z)); L(-.13, -6.55, .05, .42); L(.13, -6.55, .05, .42); L(0, -6.55, .24, .05); L(0, -5.5, 1.2, .025); L(-.6, -6.55, .025, 2.1); L(.6, -6.55, .025, 2.1); L(0, -7.6, 1.2, .025); }
  // main gun
  { const z = 5.35, y = DK(5.35) - .02; g.add(mesh(cyl(.3, .06, 40), steel, 0, y, z)); g.add(mesh(block(.46, .6, .34, .3, .36, -.05, .03), body, 0, y + .03, z)); g.add(rod([0, y + .22, z + .2], [0, y + .36, z + 1.05], .03, steel), rod([0, y + .22, z + .2], [0, y + .265, z + .48], .05, body)); }
  // vertical launch cells
  const vls = (z, nx, nz, y) => { g.add(mesh(block(nx * .15 + .08, nz * .15 + .08, .1, undefined, undefined, 0, .01), body, 0, y, z)); for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) g.add(mesh(block(.115, .115, .022, .1, .1, 0, .006), dk, (i - (nx - 1) / 2) * .15, y + .095, z + (j - (nz - 1) / 2) * .15)); };
  vls(4.25, 6, 4, DK(4.25) - .02); vls(-4.55 + .0, 0, 0, 0);
  { const y = DK(3.55) - .03; for (const s of [-1, 1]) { g.add(mesh(cyl(.1, .1, 20), steel, s * .42, y + .05, 3.5)); for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283; g.add(rod([s * .42 + Math.cos(a) * .06, y + .16 + Math.sin(a) * .06, 3.38], [s * .42 + Math.cos(a) * .06, y + .24 + Math.sin(a) * .06, 3.66], .028, dk)); } } }
  // close-in guns, boats, domes, decoys, rails
  for (const s of [-1, 1]) {
    for (const z of [-3.95, -.0]) { g.add(mesh(cyl(.1, .12, 20), steel, s * .66, D + .52, z), mesh(new T.SphereGeometry(.1, 20, 14), body, s * .66, D + .62, z), rod([s * .68, D + .63, z], [s * .8, D + .68, z + .28], .018, dk)); }
    g.add(mesh(hull([[.42, .01, .02, .03, 0, 2], [.25, .09, .05, .1, 0, 2], [-.3, .1, .05, .1, 0, 2], [-.4, .08, .04, .08, 0, 2]]), red, s * .79, D + .3, -1.75));
    g.add(mesh(new T.SphereGeometry(.15, 28, 20), pale, s * .5, D + 1.0, .75), mesh(cyl(.06, .16, 16), body, s * .5, D + .86, .75));
    for (const z of [2.95, .35, -2.4]) g.add(mesh(block(.02, .16, .26, .02, .16, 0, .004), dk, s * .785, D + .06, z - .3));
    const pts = Z.filter((_, i) => i % 2 === 0).filter((z) => z > 3.4 || z < -5.3); let prev = null;
    for (const z of pts) { const p = [s * (HB(z) - .03), DK(z), z]; if (z < 8.1) { g.add(rod(p, [p[0], p[1] + .11, p[2]], .005, steel)); if (prev && z - prev[2] < 1) for (const h of [.055, .11]) g.add(rod([prev[0], prev[1] + h, prev[2]], [p[0], p[1] + h, p[2]], .004, steel)); prev = p; } }
    const an = mesh(cyl(.05, .03, 16), dk, s * (HB(6.9) - .1), DK(6.9) + .02, 6.7); g.add(an);
  }
  g.add(rod([0, DK(8.1), 8.12], [0, DK(8.1) + .32, 8.14], .008, steel));
  return g;
}

/* ---------- Long-endurance drone (MQ-9 proportions, metres, nose +z) ---------- */
export function drone() {
  const g = new T.Group();
  const C = '#6a1f8c', body = mat(C, { zc: [3.6, 2.2, .9, -.6, -2.2, -3.8], lw: .012 }), wing = mat(C, { xc: [1.6, 3.4, 5.2, 7.0, 8.6, -1.6, -3.4, -5.2, -7.0, -8.6], lw: .014 }), acc = mat('#ff5a3c'), dk = mat('#2d033f'), gls = mat('#14001d', { roughness: .05, clearcoat: 1 }), pale = mat('#f8f1ff'), steel = mat('#a08ab0', { metalness: .8, roughness: .35 });
  g.add(mesh(hull([[5.5, .04, .04, .04, .0, 2], [5.3, .26, .3, .2, .02, 2], [4.8, .46, .56, .34, .04, 2.1], [4.0, .56, .72, .44, .06, 2.2], [3.0, .56, .64, .48, .05, 2.3], [1.8, .52, .5, .48, .02, 2.4], [0, .5, .46, .47, 0, 2.4], [-2, .47, .46, .44, .02, 2.3], [-3.8, .42, .42, .38, .05, 2.2], [-4.9, .26, .26, .24, .06, 2], [-5.1, .2, .2, .2, .06, 2]]), body));
  // intake above the tail
  g.add(mesh(hull([[-1.5, .24, .2, .2, .55, 2.4], [-2.2, .28, .22, .24, .5, 2.4], [-3.6, .22, .16, .24, .42, 2.2], [-4.6, .1, .05, .16, .3, 2]]), body), mesh(hull([[-1.47, .195, .155, .1, .56, 2.4], [-1.56, .19, .15, .1, .56, 2.4]]), dk));
  // long straight wings
  const w1 = { p: [.35, .28], z0: 1.05, z1: -.75, t: .16 }, w2 = { p: [3.4, .4], z0: .85, z1: -.62, t: .12 }, w3 = { p: [9.6, .75], z0: .35, z1: -.4, t: .05 };
  both(g, panel(w1, w2, 18), wing); both(g, panel(w2, w3, 18), wing);
  const te = (x) => x < 3.4 ? -.75 + .13 * (x - .35) / 3.05 : -.62 + .22 * (x - 3.4) / 6.2, yy = (x) => x < 3.4 ? .28 + .12 * (x - .35) / 3.05 : .4 + .35 * (x - 3.4) / 6.2;
  for (const [a, b] of [[.9, 3.2], [3.4, 6.2], [6.3, 9.2]]) both(g, skin([a, b].map((x) => [[x, yy(x) + .03, te(x) + .1], [x, yy(x) + .01, te(x) - .24 + .012 * x], [x, yy(x) - .01, te(x) - .24 + .012 * x], [x, yy(x) - .03, te(x) + .1]]), { flat: true }), a > 6 ? acc : dk);
  both(g, panel({ p: [9.6, .75], z0: .35, z1: -.4, t: .05 }, { p: [9.95, 1.25], z0: -.05, z1: -.45, t: .02 }), acc);
  // V tail and ventral fin
  both(g, panel({ p: [.25, .25], z0: -3.4, z1: -4.75, t: .08 }, { p: [2.75, 1.85], z0: -4.3, z1: -5.0, t: .03 }), body);
  both(g, skin([[.55, .44], [2.6, 1.755]].map(([x, y], i) => { const z = i ? -4.97 : -4.76; return [[x - .012, y + .024, z + .1], [x, y + .008, z - .26 + i * .08], [x, y - .008, z - .26 + i * .08], [x + .012, y - .024, z + .1]]; }), { flat: true }), acc);
  g.add(mesh(panel({ p: [0, -.25], z0: -3.7, z1: -4.75, t: .06 }, { p: [0, -1.35], z0: -4.35, z1: -4.95, t: .03 }, 14, true), body));
  // pusher propeller
  g.add(mesh(spin([[-5.05, .2], [-5.3, .2], [-5.6, .14], [-5.8, .02]]), acc, 0, .06, 0));
  for (let i = 0; i < 4; i++) { const b = new T.Group(); const p = skin([[.15, .1, .5], [.6, .15, .7], [1.1, .13, .45], [1.4, .05, .3]].map(([r, c, a]) => [[r, -c * Math.sin(a), c * Math.cos(a) * .6], [r, .02, 0], [r, c * Math.sin(a), -c * Math.cos(a) * .6], [r, -.02, 0]])); b.add(mesh(p, dk)); b.rotation.z = i * Math.PI / 2 + .5; b.position.set(0, .06, -5.32); g.add(b); }
  // sensor ball
  g.add(mesh(cyl(.24, .2, 32), dk, 0, -.45, 4.1), mesh(new T.SphereGeometry(.29, 40, 28), steel, 0, -.68, 4.1)); { const l = mesh(cyl(.14, .08, 28), gls, 0, -.7, 4.37); l.rotation.x = 1.57; g.add(l); const l2 = mesh(cyl(.06, .08, 20), gls, .17, -.6, 4.32); l2.rotation.x = 1.57; l2.rotation.z = -.4; g.add(l2); }
  g.add(rod([.25, .1, 5.3], [.32, .1, 5.95], .015, steel), rod([0, .5, 1], [0, .95, .9], .015, dk), mesh(panel({ p: [0, .45], z0: 1.5, z1: 1.2, t: .03 }, { p: [0, .72], z0: 1.35, z1: 1.18, t: .02 }, 10, true), dk));
  // pylons and stores
  for (const s of [-1, 1]) for (const [x, k] of [[2.0, 1.25], [3.5, 1]]) { g.add(mesh(block(.08, .9, .4), body, s * x, -.12, .1)); for (const o of k > 1 ? [0] : [-.17, .17]) { const m = new T.Group(); m.add(mesh(spin(k > 1 ? [[1.5, .02], [1.3, .1], [.9, .15], [-1, .15], [-1.2, .1]] : [[.85, .01], [.75, .06], [.6, .085], [-.8, .085]], 24), k > 1 ? pale : pale)); for (let i = 0; i < 4; i++) { const f = mesh(panel({ p: [.06, 0], z0: -.4 * k, z1: -.8 * k, t: .012 }, { p: [.24 * k, 0], z0: -.62 * k, z1: -.82 * k, t: .008 }), acc); f.rotation.z = i * 1.5708 + .785; m.add(f); } m.position.set(s * x + o, k > 1 ? -.28 : -.22, .1); g.add(m); } }
  return g;
}
