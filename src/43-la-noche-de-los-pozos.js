/* Lanza y Sal: la noche de los pozos. La construye el agente 31 */

const ACTS31 = ['antorchas', 'muro', 'barrios', 'capitan', 'amanece'];
const NOM31 = { antorchas: 'Antorchas', muro: 'El muro', barrios: 'Los barrios', capitan: 'El capitán', amanece: 'Amanece' };
const CART31 = {
  antorchas: ['Se encienden las antorchas', 'Tres brechas, tres barrios y un pozo. Aguantad hasta el alba.'],
  muro: ['La Balanza golpea el muro', 'El trabuquete abre las brechas. Que no crucen.'],
  barrios: ['Arden los barrios', 'Detrás de cada brecha hay gente que confía en ti.'],
  capitan: ['El Cabeza de la Balanza', 'Cae él y los suyos se van. Túmbale.'],
  amanece: ['Amanece en El Cruce', 'El pozo sigue limpio. La Balanza recoge a sus muertos.']
};
const OLEAS31 = {
  muro: [['bandido', 5], ['sayon', 4], ['virote', 3], ['quebrantahuesos', 1]],
  barrios: [['batidor', 4], ['sayon', 4], ['bandido', 4], ['tinajero', 2], ['virote', 3]],
  capitan: [['sayon', 4], ['virote', 3], ['guardia', 3]]
};
/* la noche se acorta: cada acto es un tramo de la madrugada, del cielo cerrado al alba */
const ALBA31 = {
  antorchas: [4.1, 4.6],
  muro: [4.6, 5.05],
  barrios: [5.05, 5.5],
  capitan: [5.5, 5.98],
  amanece: [6.08, 6.32]
};
const FNS31 = [];
let cq31 = [], cvis31 = 0, ct31 = 0;

function hora31(ns) {
  const a = ALBA31[ns.id] || ALBA31.antorchas;
  return mix(a[0], a[1], cl(ns.t / 55, 0, 1));
}

/* el cielo y la luz de la batalla pasan del azul de la noche al cobre del alba */
function cielo31(ns, fuerza) {
  if (!B) return;
  const h = hora31(ns), lim = B.v3 ? .015 : .07;
  if (!fuerza && ns.h31 != null && Math.abs(h - ns.h31) < lim) return;
  ns.h31 = h;
  if (B.v3) {
    if (typeof ponLuz != 'function' || typeof V3 == 'undefined' || !V3.ok || !V3.esc) return;
    try { ponLuz(h, B.o.clima || 'claro', { env: false, nubes: .46, sue: B.T3?.B1?.sue }); } catch (e) {}
  } else {
    try {
      luz(h);
      const w = Math.round(B.w * .72);
      B.bg = fondo(w, B.ar ? 'arena' : B.o.kind, h, B.tp == 'asalto' ? B.o.foe?.[0]?.f : B.tp == 'defensa' ? 'libre' : null);
    } catch (e) {}
  }
}

function alActo(f) {
  if (typeof f != 'function') return;
  FNS31.push(f);
  if (B?.ns) { try { f(B.ns.id, B.ns); } catch (e) {} }
}

function cartel(t, f) {
  cq31.push([t || '', f || '']);
  if (!cvis31) { cvis31 = 1; paso31(); }
}

function paso31() {
  const p = document.getElementById('cartel31');
  if (!p) { cvis31 = 0; return; }
  if (!cq31.length) {
    p.style.opacity = '0';
    clearTimeout(ct31);
    ct31 = setTimeout(() => {
      if (!cq31.length) { p.style.display = 'none'; cvis31 = 0; }
      else paso31();
    }, 350);
    return;
  }
  const [t, f] = cq31.shift();
  p.querySelector('b').textContent = t;
  p.querySelector('i').textContent = f;
  p.style.display = 'block';
  p.style.opacity = '1';
  clearTimeout(ct31);
  ct31 = setTimeout(() => paso31(), 3000);
}

function olas31(ns) {
  let n = 0;
  for (let i = ns.acto; i < ACTS31.length; i++) if (OLEAS31[ACTS31[i]]) n++;
  return n;
}

function pinta31() {
  const e = document.getElementById('ns31');
  if (!e || !B?.ns) return;
  const ns = B.ns;
  const est = (n, z) => {
    const cls = z.perdido ? 'pz31' : z.at ? 'rb31' : '';
    const v = z.perdido ? 'perdido' : Math.ceil(z.v);
    return `<span class="${cls}">${n} ${v}</span>`;
  };
  const luna31 = ns.id == 'amanece' ? '<span class="sol31">☀</span>' : ({ antorchas: '☾', muro: '☽', barrios: '🌔', capitan: '🌕' }[ns.id] || '☾');
  let h = [`<span class="ac31">${luna31} ${NOM31[ns.id] || ns.id}</span>`, ...ns.bar.map(z => est(z.n, z)), est('Pozo', ns.pozo)].join(' · ');
  if (ns.pozo.perdido) {
    const n = olas31(ns);
    h += ` <span class="ol31">${n ? 'quedan ' + n + (n == 1 ? ' oleada' : ' oleadas') : 'sin oleadas'} antes del alba</span>`;
  }
  e.innerHTML = h;
  alba31(ns);
  jefe31(0);
}

/* barra del alba: se llena acto a acto hasta el amanecer */
function alba31(ns) {
  const e = document.getElementById('alba31');
  if (!e) return;
  if (!ns) { e.style.width = '0%'; return; }
  const p = Math.max(0, Math.min(1, (ns.acto + Math.min(1, (ns.t || 0) / 55)) / 4));
  const f = e.querySelector('i');
  if (f) f.style.width = (p * 100).toFixed(1) + '%';
}

function jefe31(dt) {
  const e = document.getElementById('jefe31');
  if (!e) return;
  const ns = B?.ns, u = ns?.cap;
  const on = !!(ns && ns.id == 'capitan' && u && !u.dead && !u.rout && u.hp > 0 && !ns.capDown);
  if (!on) {
    if (ns?.capDown && ns.id == 'amanece') return;
    if (e.style.display != 'none') { e.style.display = 'none'; e.classList.remove('fur31'); }
    return;
  }
  if (e.style.display != 'block') { e.style.display = 'block'; e.classList.remove('roto31'); }
  const p = Math.max(0, Math.min(1, (u.hp || 0) / (u.max || 1)));
  const pc = Math.round(p * 1000) / 10;
  if (ns.j31 !== pc) {
    ns.j31 = pc;
    const i = e.querySelector('.b31 i'), s = e.querySelector('b span');
    if (i) i.style.width = pc + '%';
    if (s) s.textContent = Math.ceil(u.hp || 0) + ' / ' + Math.round(u.max || 0);
  }
  e.classList.toggle('fur31', p <= .25);
  est31();
  if (dt > 0 && B.v3 && !B.sim && !B.over) {
    ns.ch31 = (ns.ch31 == null ? .1 : ns.ch31) - dt;
    if (ns.ch31 <= 0) {
      ns.ch31 = .12;
      for (let i = 0; i < 2; i++) {
        parti({
          x: pX(u.x) + R(-.75, .75), y: pY(u.x, u.y) + R(.5, 2.1), z: pZ(u.y) + R(-.75, .75),
          vx: R(-.35, .35), vy: R(.5, 1.4), vz: R(-.35, .35),
          t: 0, T: R(.35, .75), r: R(.16, .32), g: -.1, fu: 1, c: p <= .25 ? [1, .25, .12] : [1, .55, .22], al: -.55, ro: 0
        });
      }
    }
  }
}

function rompe31() {
  const e = document.getElementById('jefe31');
  if (!e) return;
  e.style.display = 'block';
  e.classList.remove('fur31');
  e.classList.add('roto31');
  const i = e.querySelector('.b31 i'), s = e.querySelector('b span');
  if (i) i.style.width = '0%';
  if (s) s.textContent = '¡caído!';
}

/* estandarte rojo del Cabeza: ondea en 3D sobre los suyos y se pinta en 2D */
function est31() {
  try {
    const ns = B?.ns, u = ns?.cap;
    if (!u || u.dead || u.rout || B.ns.id != 'capitan') return;
    if (B.v3) {
      if (!u.est31 && V3 && V3.bat && V3.bat.g) {
        const O = new Geo(0), g0 = new THREE.Group();
        OBR.asta(O, lugarT(0, 0, 0), 0, 0, 0, 3.6);
        const pl = new THREE.PlaneGeometry(1.6, 1);
        pl.translate(.8, 0, 0);
        g0.add(mallaObra(O), new THREE.Mesh(pl, new THREE.MeshStandardMaterial({ color: 0xc9483f, side: THREE.DoubleSide, roughness: .9 })));
        V3.bat.g.add(g0);
        u.est31 = g0;
      }
      if (u.est31) {
        u.est31.position.set(pX(u.x) - Math.sin(u.a) * .32, pY(u.x, u.y, u.mz || 0) + .02, pZ(u.y) - Math.cos(u.a) * .32);
        u.est31.rotation.y = PI / 2 - (V3.a || 0) + Math.sin((ns.t || 0) * 3) * .25;
      }
    } else {
      const hz = u.m ? 118 : 80;
      cx.save();
      cx.translate(u.x, u.y - hz - 10);
      cx.fillStyle = '#62241e';
      cx.fillRect(-5, -28, 10, 28);
      cx.fillStyle = '#c9483f';
      cx.fillRect(-15, -32, 30, 4);
      cx.restore();
    }
  } catch (e) {}
}

function estadoFuego31(x, y) {
  const b = B, f = b?.ns31fue;
  if (!f || !b.ns) return null;
  for (const p of f.pozo) if (Math.abs(p[0] - x) < 3 && Math.abs(p[1] - y) < 3) return b.ns.pozo;
  for (let i = 0; i < f.bar.length; i++) {
    const p = f.bar[i];
    if (Math.abs(p[0] - x) < 3 && Math.abs(p[1] - y) < 3) return b.ns.bar[i];
  }
  return null;
}

/* rebato: la hoguera del barrio o del pozo se aviva cuando lo aprietan y se apaga si cae */
function rebate31(dt) {
  const b = B, ns = b?.ns, f = b?.ns31fue;
  if (!ns || !f) return;
  const zonas = [{ fps: f.pozo, z: ns.pozo }, ...f.bar.map((p, i) => ({ fps: [p], z: ns.bar[i] }))];
  if (!b.v3) {
    for (const l of b.lz || []) {
      for (const { fps, z } of zonas) for (const p of fps) {
        if (Math.abs(l[0] - p[0]) < 3 && Math.abs(l[1] - (p[1] - 8)) < 3) {
          l[2] = z.perdido ? 0 : z.at ? 330 + Math.sin((ns.t || 0) * 13) * 45 : 210;
        }
      }
    }
    /* la casa del barrio perdido pasa a arder también en el mapa 2D */
    ns.bar.forEach((z, i) => {
      if (!z.perdido || !b.ns31cas || !b.ns31cas[i]) return;
      const c = b.ns31cas[i];
      for (const l of b.dec || []) if (l[2] == 'casa31' && l[0] == c[0] && l[1] == c[1]) l[2] = 'casa31b';
    });
    /* el brocal del pozo pasa a barro seco y, si sigue limpio, mueve su agua */
    for (const l of b.dec || []) if (String(l[2]).startsWith('pozo31')) {
      if (ns.pozo.perdido) l[2] = 'pozo31b';
      else {
        const ph = ((ns.t || 0) * 5 | 0) % 4;
        l[2] = ph ? 'pozo31w' + ph : 'pozo31';
      }
    }
  }
  if (b.ns31lu) {
    f.pozo.forEach((p, i) => { if (b.ns31lu[i]) b.ns31lu[i][3] = ns.pozo.perdido ? 0 : 3; });
    f.bar.forEach((p, i) => { if (b.ns31lu[2 + i]) b.ns31lu[2 + i][3] = ns.bar[i].perdido ? 0 : 3; });
    if (!b.sim) {
      for (let i = 0; i < f.bar.length; i++) {
        const z = ns.bar[i], p = f.bar[i];
        if (!z.perdido) continue;
        const hx = p[0] - 26, hy = p[1];
        if (rnd() < dt * 15) {
          parti({
            x: pX(hx) + R(-.6, .6), y: pY(hx, hy) + R(.35, 1.05), z: pZ(hy) + R(-.6, .6),
            vx: R(-.15, .15), vy: R(.9, 1.9), vz: R(-.15, .15),
            t: 0, T: R(.4, .8), r: R(.34, .62), g: -.12, fu: 1, c: [1, .5, .18], al: -.7, ro: 0
          });
        }
        if (rnd() < dt * 5) {
          parti({
            x: pX(hx) + R(-.4, .4), y: pY(hx, hy) + R(1, 1.7), z: pZ(hy) + R(-.4, .4),
            vx: R(-.1, .1), vy: R(.5, .95), vz: R(-.1, .1),
            t: 0, T: R(1, 1.9), r: R(.7, 1.15), g: .06, fu: 1, c: [.17, .15, .15], al: -.45, ro: 0
          });
        }
      }
      for (const { fps, z } of zonas) {
        if (z.perdido || !z.at) continue;
        for (const p of fps) if (rnd() < dt * 36) {
          parti({
            x: pX(p[0]) + R(-.55, .55), y: pY(p[0], p[1]) + .55, z: pZ(p[1]) + R(-.55, .55),
            vx: R(-.25, .25), vy: R(1.1, 2.3), vz: R(-.25, .25),
            t: 0, T: R(.35, .7), r: R(.28, .5), g: -.2, fu: 1, c: [1, 1, 1], al: -.8, ro: 0
          });
        }
      }
      if (ns.pozo.perdido) {
        const px = ns.pozo.x, py = ns.pozo.y;
        if (rnd() < dt * 5.5) {
          parti({
            x: pX(px) + R(-.14, .14), y: pY(px, py) + R(1.18, 1.5), z: pZ(py) + R(-.14, .14),
            vx: R(-.07, .07), vy: R(.28, .58), vz: R(-.07, .07),
            t: 0, T: R(1.2, 2.1), r: R(.22, .36), g: .03, fu: 1, c: [.28, .26, .24], al: -.58, ro: 0
          });
        }
      } else {
        const px = ns.pozo.x, py = ns.pozo.y;
        if (rnd() < dt * 2.2) {
          parti({
            x: pX(px) + R(-.18, .18), y: pY(px, py) + R(1.1, 1.35), z: pZ(py) + R(-.18, .18),
            vx: R(-.05, .05), vy: R(.22, .42), vz: R(-.05, .05),
            t: 0, T: R(1.1, 1.8), r: R(.16, .28), g: .02, fu: 1, c: [.72, .82, .9], al: -.5, ro: 0
          });
        }
      }
    }
  }
}

/* humo de las brechas: al cruzar un enemigo sale una columna oscura en 2D y humo en 3D */
function humo31(dt) {
  const b = B, ns = b?.ns, w = b?.wall;
  if (!ns || !w || b.over) return;
  const gaps = (w.gaps || []).slice(0, 3);
  if (!ns.humo) {
    ns.humo = gaps.map(() => 0);
    ns.humo31d = gaps.map(g => {
      const it = [w.x + 4, (g[0] + g[1]) / 2, 'humo31off', 0, 1.15];
      b.dec.push(it);
      return it;
    });
  }
  for (const u of b.u || []) {
    if (!u.side || u.dead || u.rout || u.m || u.cr31) continue;
    if (u.x > w.x + 40 || u.x < w.x - 260) continue;
    for (let i = 0; i < gaps.length; i++) {
      const g = gaps[i];
      if (u.y < g[0] - 30 || u.y > g[1] + 30) continue;
      u.cr31 = 1;
      if (i < ns.humo.length) {
        ns.humo[i] = 6.5;
        if (b.v3 && !b.sim) {
          for (let j = 0; j < 4; j++) {
            parti({
              x: pX(w.x) + R(-.8, .8), y: pY(w.x, (g[0] + g[1]) / 2) + R(.2, .9), z: pZ((g[0] + g[1]) / 2) + R(-.8, .8),
              vx: R(-.35, .35), vy: R(.9, 1.8), vz: R(-.35, .35),
              t: 0, T: R(.7, 1.3), r: R(.5, .9), g: .07, fu: 1, c: [.15, .13, .13], al: -.42, ro: 0
            });
          }
        }
      }
      break;
    }
  }
  for (let i = 0; i < ns.humo.length; i++) {
    const t = ns.humo[i], it = ns.humo31d && ns.humo31d[i];
    if (t > 0) {
      ns.humo[i] = Math.max(0, t - dt);
      const st = t > 4.8 ? 0 : t > 3.2 ? 1 : t > 1.6 ? 2 : 3;
      if (it) it[2] = 'humo31' + st;
      if (b.v3 && !b.sim && rnd() < dt * 22) {
        const g = gaps[i];
        parti({
          x: pX(w.x) + R(-1.2, 1.2), y: pY(w.x, (g[0] + g[1]) / 2) + R(.3, 1.1), z: pZ((g[0] + g[1]) / 2) + R(-1.2, 1.2),
          vx: R(-.4, .4), vy: R(1.1, 2.2), vz: R(-.4, .4),
          t: 0, T: R(.8, 1.6), r: R(.55, 1.05), g: .08, fu: 1, c: [.15, .13, .13], al: -.42, ro: 0
        });
      }
    } else if (it && it[2] != 'humo31off') {
      it[2] = 'humo31off';
    }
  }
}

/* la hoguera se enciende más en el mapa 2D cuando la atacan y desaparece si el barrio cae */
{
  const v = fuego;
  fuego = function (x, y) {
    const z = estadoFuego31(x, y);
    if (!z) return v(x, y);
    if (z.perdido) return;
    if (!z.at) return v(x, y);
    if (typeof cx == 'undefined' || !cx) return v(x, y);
    cx.save();
    cx.translate(x, y - 4);
    cx.scale(1.6, 1.6);
    cx.translate(-x, -(y - 4));
    v(x, y);
    cx.restore();
  };
}

function ola31(id) {
  if (!B || !B.wall) return;
  const act = OLEAS31[id];
  if (!act) return;
  const gaps = B.wall.gaps, x0 = B.wall.x + (B.v3 ? 330 : 200);
  let i = 0;
  for (const [k, n] of act) for (let j = 0; j < n; j++) {
    const g = gaps[i % gaps.length];
    i++;
    alta([k, 'balanza', 0], 1, x0 + R(0, 60), cl((g[0] + g[1]) / 2 + R(-30, 30), 40, B.h - 40), 1);
  }
  if (id == 'capitan') {
    const g = gaps[1] || gaps[0];
    const u = alta(['cabecilla', 'balanza', 0], 1, B.wall.x + (B.v3 ? 380 : 240), (g[0] + g[1]) / 2, 1);
    if (u) {
      u.hp = u.max = Math.max(u.max, 1100);
      u.dmg *= 1.9;
      u.arm += 4;
      B.ns.cap = u;
      letra(u, '¡El Cabeza!', '#ffb37a');
      aviso('¡El Cabeza de la Balanza clama: «' + (GRITO.balanza && GRITO.balanza[0] ? GRITO.balanza[0] : '¡Todo se cobra!') + '»');
    }
  }
}

function sitio31(b) {
  const w = b.wall;
  const gaps = w ? w.gaps : [[b.h * .3, b.h * .42], [b.h * .46, b.h * .58], [b.h * .62, b.h * .74]];
  /* los barrios y el pozo, dentro de la muralla: del lado que se defiende */
  const bx = w ? w.x - (b.v3 ? 300 : 200) : b.w * .3;
  const px = w ? w.x - (b.v3 ? 740 : 620) : b.w * .12;
  return {
    gaps, bx, px, py: b.h / 2,
    bar: gaps.slice(0, 3).map(q => ({ x: bx, y: (q[0] + q[1]) / 2 }))
  };
}

function deco31(b) {
  if (!b || b.nsdeco31) return null;
  b.nsdeco31 = 1;
  const s = sitio31(b);
  const fue = [[s.px - 86, s.py + 46], [s.px + 86, s.py + 46]];
  for (const z of s.bar) fue.push([z.x - 60, z.y + 150]);
  for (const [x, y] of fue) b.dec.push([x, y, 'hoguera', 0, 1.15]);
  b.dec.push([s.px, s.py, 'pozo31', 0, 1.25]);
  b.ns31fue = { pozo: fue.slice(0, 2), bar: s.bar.map((z, i) => fue[2 + i]), todos: fue };
  /* una casa por barrio, al lado de su hoguera */
  const cas = s.bar.map((z, i) => [z.x - 26, z.y + (i == 0 ? -150 : i == 1 ? -165 : 150)]);
  for (const [x, y] of cas) b.dec.push([x, y, 'casa31', 0, 1.15]);
  b.ns31cas = cas;
  return { s, fue };
}

function pozo3D31(G0, T0, b) {
  const s = sitio31(b), X = (s.px - b.w / 2) / ME, Z = (s.py - b.h / 2) / ME;
  const O = new Geo(0), T = lugarT(X, T0.ay(X, Z), Z);
  O.loft([[0, 1.7], [.2, 1.72], [.86, 1.66], [.96, 1.6], [1.02, 1.48], [.98, 1.28], [.9, 1.18], [.1, 1.14], [.02, .2]].map(k => ({ p: [0, k[0], 0], a: k[1], w: pw0 })), { nr: 16, ns: 24, la: MU.sillar, c: [1, .97, .92], tr: T, ru: 4 });
  O.loft([[.9, .1], [.98, .95], [1.04, 1.06]].map(k => ({ p: [0, k[0], 0], a: k[1], w: pw0 })), { nr: 4, ns: 20, la: MU.roca, c: [.22, .34, .4], tr: T, ru: 2 });
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    OBR.caja(O, lugarT(X + Math.cos(a) * 1.72, T0.ay(X, Z), Z + Math.sin(a) * 1.72, -a), 0, 0, 0, .72, .3, .42, MU.sillar, [1.02, .98, .92], .35);
  }
  for (const s2 of [-1, 1]) O.loft([{ p: [s2 * 1.58, .1, 0], a: .14, w: pw0 }, { p: [s2 * 1.58, 3.2, 0], a: .11, w: pw0 }], { nr: 2, lin: 1, ns: 8, la: MU.corteza, c: [.85, .72, .58], tr: T, tapa: [1, 1] });
  O.loft([{ p: [-1.8, 3.1, 0], a: .12, w: pw0 }, { p: [1.8, 3.1, 0], a: .11, w: pw0 }], { nr: 1, lin: 1, ns: 8, la: MU.corteza, c: [.85, .72, .58], tr: T, tapa: [1, 1] });
  O.loft([{ p: [0, 3.12, 0], a: .025, w: pw0 }, { p: [0, 1.9, 0], a: .025, w: pw0 }], { nr: 1, lin: 1, ns: 5, la: MU.corteza, c: [.75, .66, .5], tr: T });
  O.loft([[1.86, .16], [1.9, .26], [2.14, .26], [2.18, .16]].map(k => ({ p: [0, k[0], 0], a: k[1], w: pw0 })), { nr: 6, ns: 10, la: MU.tabla, c: [.85, .65, .4], tr: T, tapa: [1, 1] });
  const pz = b.ns && b.ns.pozo, dry = pz && pz.perdido, ph = (pz ? pz.t || 0 : 0) * 3.4;
  if (dry) {
    O.loft([{ p: [0, .72, 0], a: 1.05, w: pw0 }, { p: [0, .76, 0], a: 1.05, w: pw0 }], { nr: 1, lin: 1, ns: 20, la: MU.tierra, c: [.08, .065, .055], tr: T, tapa: [1, 1] });
  } else {
    const wl = .75 + Math.sin(ph) * .017;
    O.loft([{ p: [0, wl, 0], a: 1.07, w: pw0 }, { p: [0, wl + .03, 0], a: 1.07, w: pw0 }], { nr: 1, lin: 1, ns: 22, la: MU.roca, c: [.16, .46, .68], tr: T, tapa: [1, 1] });
    const gx = Math.sin(ph * .8) * .36, gz = Math.cos(ph * .7) * .36;
    O.loft([{ p: [gx, wl + .046, gz], a: .21, w: pw0 }, { p: [gx, wl + .052, gz], a: .16, w: pw0 }], { nr: 1, lin: 1, ns: 12, la: MU.roca, c: [.78, .94, 1], tr: T, tapa: [1, 1] });
  }
  cinta(G0, [mallaObra(O)]);
}

function casas3D31(G0, T0, b) {
  for (const [x, y] of b.ns31cas || []) {
    const X = (x - b.w / 2) / ME, Z = (y - b.h / 2) / ME;
    try {
      OBR.casa(G0, X, T0.ay(X, Z), Z, 0, () => .5, { sx: 3.6, sz: 3.2, h: 2.65, pisos: 0, C: null, c: [.95, .9, .84] });
    } catch (e) {}
  }
}

function creaNs31() {
  const b = B, s0 = sitio31(b);
  const px = s0.px;
  const nom = ['Horno', 'Arrieros', 'Huertas'];
  const bar = s0.gaps.slice(0, 3).map((q, i) => ({
    n: nom[i] || ('Barrio ' + (i + 1)),
    x: s0.bx,
    y: (q[0] + q[1]) / 2,
    v: 100,
    perdido: false
  }));
  const ns = {
    acto: 0,
    id: 'antorchas',
    t: 0,
    bar,
    pozo: { x: px, y: b.h / 2, v: 100, perdido: false },
    cap: null,
    dt: 0,
    ui: 0,
    agua: 2.4
  };
  b.ns = ns;
  const m0 = document.getElementById('ns31');
  if (m0) m0.classList.remove('am31', 'ca31');
  cielo31(ns, 1);
  for (const id of ['muro', 'barrios', 'capitan']) {
    for (const [k, n] of OLEAS31[id]) for (let i = 0; i < n; i++) b.rs[1].push([k, 'balanza', 0]);
  }
  cartel(CART31.antorchas[0], CART31.antorchas[1]);
  aviso('La noche de los pozos: aguanta hasta el amanecer');
  for (const f of FNS31) { try { f(ns.id, ns); } catch (e) {} }
  pinta31();
}

function dano31() {
  const ns = B?.ns;
  if (!ns || B.over) return;
  const R2 = 230 * 230;
  const cuenta = (x, y) => {
    let e = 0, d = 0;
    for (const u of B.u) {
      if (u.dead || u.rout || u.m) continue;
      const dx = u.x - x, dy = u.y - y;
      if (dx * dx + dy * dy > R2) continue;
      if (u.side) e++; else if (!u.pl) d++;
    }
    return e - d;
  };
  for (const z of ns.bar) {
    if (z.perdido) continue;
    const ex = cuenta(z.x, z.y);
    z.at = ex > 0 ? 1 : 0;
    if (ex > 0) {
      z.v = Math.max(0, z.v - ex * 2.4);
      if (z.v <= 0) {
        z.perdido = true;
        B.mor[0] = Math.max(0, B.mor[0] - 14);
        cartel('Barrio perdido: ' + z.n, 'Ya no queda nada que defender allí.');
      }
    }
  }
  const pz = ns.pozo;
  if (!pz.perdido && ns.acto >= 2) {
    const ex = cuenta(pz.x, pz.y);
    pz.at = ex > 0 ? 1 : 0;
    if (ex > 0) {
      pz.v = Math.max(0, pz.v - ex * 2.4);
      if (pz.v <= 0) {
        pz.perdido = true;
        B.mor[0] = Math.max(0, B.mor[0] - 18);
        cartel('El pozo está perdido', 'Sin agua no hay El Cruce que aguante.');
        const quedan = olas31(ns);
        aviso('Suena el último cuerno: ' + (quedan ? 'quedan ' + quedan + (quedan == 1 ? ' oleada' : ' oleadas') + ' antes del alba' : 'no quedan oleadas antes del alba'));
        if (!B.sim) { try { snd('cuerno', .7); } catch (e) {} }
        ceniza31();
      }
    }
  }
}

/* gotas del pozo: salen del brocal en 3D y caen como rocío en pantalla */
function gotas31(ns) {
  const b = B, p = ns.pozo;
  if (!b) return;
  if (b.v3) {
    for (let i = 0; i < 7; i++) {
      parti({
        x: pX(p.x) + R(-.65, .65), y: pY(p.x, p.y) + R(.9, 1.8), z: pZ(p.y) + R(-.65, .65),
        vx: R(-.35, .35), vy: R(.15, .65), vz: R(-.35, .35),
        t: 0, T: R(.5, .9), r: R(.12, .23), g: 1.5, fu: 1, c: [.55, .84, 1], al: -.55, ro: 0
      });
    }
  }
  let box = document.getElementById('gotas31');
  if (!box) {
    box = document.createElement('div');
    box.id = 'gotas31';
    document.body.append(box);
  }
  let sx = innerWidth * .5, sy = innerHeight * .48;
  try {
    if (b.v3 && typeof proy == 'function') {
      const q = proy(pX(p.x), pY(p.x, p.y) + 1.4, pZ(p.y));
      if (q && isFinite(q[0]) && isFinite(q[1])) { sx = q[0]; sy = q[1]; }
    }
  } catch (e) {}
  for (let i = 0; i < 6; i++) {
    const d = document.createElement('i');
    d.style.left = (sx + R(-26, 26)).toFixed(1) + 'px';
    d.style.top = (sy + R(-18, 8)).toFixed(1) + 'px';
    d.style.setProperty('--dx', R(-12, 12).toFixed(1) + 'px');
    d.style.setProperty('--dy', R(24, 52).toFixed(1) + 'px');
    d.style.animationDelay = R(0, .28).toFixed(2) + 's';
    box.append(d);
    setTimeout(() => d.remove(), 1300);
  }
}

function ceniza31() {
  let box = document.getElementById('ceniza31');
  if (!box) return;
  box.textContent = '';
  box.style.display = 'block';
  for (let i = 0; i < 28; i++) {
    const d = document.createElement('i');
    const hot = i % 3;
    d.style.left = R(0, 100).toFixed(1) + '%';
    d.style.top = R(-14, 16).toFixed(1) + '%';
    d.style.setProperty('--cx', R(-40, 40).toFixed(1) + 'px');
    d.style.setProperty('--cy', R(55, 110).toFixed(1) + 'vh');
    d.style.animationDelay = R(0, .45).toFixed(2) + 's';
    d.style.animationDuration = R(1.1, 1.9).toFixed(2) + 's';
    const s = R(hot ? 3 : 5, hot ? 6 : 12).toFixed(1) + 'px';
    d.style.width = s; d.style.height = s;
    d.style.background = hot ? 'radial-gradient(circle at 30% 30%,#ffd27a,#ff6a2a)' : 'rgba(45,28,24,.75)';
    box.append(d);
  }
  clearTimeout(box._t31);
  box._t31 = setTimeout(() => { box.style.display = 'none'; box.textContent = ''; }, 2400);
}

/* el agua del pozo da vida cada pocos segundos mientras siga limpio */
function agua31(dt) {
  const b = B, ns = b?.ns;
  if (!ns || b.over) return;
  const pz = ns.pozo;
  if (pz.perdido) { ns.agua = 0; return; }
  ns.agua = (ns.agua == null ? 2.4 : ns.agua) - dt;
  if (ns.agua > 0) return;
  ns.agua = 4;
  const R2 = 260 * 260;
  let n = 0;
  for (const u of b.u) {
    if (u.dead || u.rout || u.m || u.side) continue;
    if (u.hp == null || u.max == null || u.hp >= u.max) continue;
    if (!u.pl) {
      const dx = u.x - pz.x, dy = u.y - pz.y;
      if (dx * dx + dy * dy > R2) continue;
    }
    u.hp = Math.min(u.max, u.hp + Math.max(u.pl ? 18 : 8, u.max * (u.pl ? .12 : .08)));
    n++;
  }
  const P0 = typeof P != 'undefined' && P && !P.dead && P.side === 0 && !b.u.includes(P)
    ? P
    : null;
  if (P0) {
    P0.hp = Math.min(P0.max, P0.hp + Math.max(18, P0.max * .12));
    n++;
  }
  if (!n) return;
  if (typeof P != 'undefined' && P && !P.dead && P.hp < P.max) letra(P, '+agua', '#a9e2ff');
  gotas31(ns);
  aviso('El agua del pozo os devuelve el aliento');
}

function pasaActo() {
  if (!B || !B.ns || B.ns.acto >= 4) return;
  const ns = B.ns;
  ns.acto++;
  ns.id = ACTS31[ns.acto];
  ns.t = 0;
  cielo31(ns, 1);
  cq31 = cq31.slice(-1);/* que no salgan carteles de actos ya pasados */
  ola31(ns.id);
  const c = CART31[ns.id];
  if (c && ns.id != 'amanece') cartel(c[0], c[1]);
  for (const f of FNS31) { try { f(ns.id, ns); } catch (e) {} }
  pinta31();
  if (ns.id == 'amanece') {
    cartel(CART31.amanece[0], CART31.amanece[1]);
    acabaB(true);
  }
}

{
  const v = refuerzo;
  refuerzo = function (s) {
    if (B?.ns && s === 1) return;
    return v(s);
  };
}

{
  const v = battleTick;
  battleTick = function (dt) {
    v(dt);
    if (!B) return;
    if (!B.o.noche) return;
    if (!B.ns) creaNs31();
    if (B.over) return;
    const ns = B.ns;
    ns.t += dt;
    ns.ui -= dt;
    if (ns.ui <= 0) { ns.ui = .25; pinta31(); }
    jefe31(dt);
    ns.sky31 = (ns.sky31 || 0) - dt;
    if (ns.sky31 <= 0) { ns.sky31 = 1.35; cielo31(ns); }
    ns.dt += dt;
    if (ns.dt >= .6) { ns.dt = 0; dano31(); }
    rebate31(dt);
    humo31(dt);
    agua31(dt);
    if (ns.id == 'capitan' && ns.cap && !ns.capDown && (ns.cap.dead || ns.cap.hp <= 0 || ns.cap.rout || !B.u.includes(ns.cap))) {
      ns.capDown = 1;
      aviso(ns.cap.dead || ns.cap.hp <= 0 ? 'El Cabeza de la Balanza ha caído' : 'El Cabeza de la Balanza huye');
      rompe31();
      pasaActo();
      return;
    }
    /* sin ti y con cuatro de los tuyos en pie, la noche está perdida */
    if (P.dead && B.u.filter(u => !u.side && !u.pl && !u.dead && !u.rout).length <= 4) {
      aviso('No queda quien defienda El Cruce');
      acabaB(false);
      return;
    }
    if (ns.id != 'amanece') {
      const en = B.u.filter(u => u.side && !u.dead && !u.rout && !u.m).length;
      if (ns.id != 'capitan' && (ns.t > 68 || (en === 0 && ns.t > 40))) pasaActo();
    }
  };
}

{
  const v = decorado;
  decorado = function (b, T0, G0) {
    let s = null;
    if (B && B.o && B.o.noche && b && b.wall && !b.ar) s = deco31(b);
    const r = v(b, T0, G0);
    if (s) {
      try { pozo3D31(G0, T0, b); } catch (e) {}
      try { casas3D31(G0, T0, b); } catch (e) {}
      if (r) {
        const fs = r.filter(l => l[3] === 3);
        if (fs.length >= 5) b.ns31lu = fs.slice(-5);
      }
    }
    return r;
  };
}

{
  const v = prop;
  const PH31 = { pozo31: 0, pozo31w1: 1, pozo31w2: 2, pozo31w3: 3 };
  prop = function (k, n, own) {
    const dry = k == 'pozo31b', ph = PH31[k];
    if (!dry && ph === undefined) return v(k, n, own);
    const id = 'p31' + k;
    if (PR[id]) return PR[id];
    const hw = 46, up = 66, h = up + 26, q = 2.2;
    const c0 = mkc(hw * 2 * q, h * q), c = c0.getContext('2d');
    c.scale(q, q); c.translate(hw, up);
    c.fillStyle = 'rgba(20,10,14,.25)'; c.beginPath(); c.ellipse(0, 20, 42, 12, 0, 0, TAU); c.fill();
    c.fillStyle = lg(c, -40, 0, 40, 0, '#d7c3a8', '#9c846c', '#5a4840');
    c.beginPath(); c.moveTo(-36, -14); c.lineTo(-36, 15); c.ellipse(0, 15, 36, 12, 0, PI, 0, true); c.lineTo(36, -14); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,24,24,.35)'; c.lineWidth = 1;
    for (let i = -2; i < 3; i++) { c.beginPath(); c.ellipse(i * 11, 6 + (i & 1) * 5, 6, 4, 0, 0, TAU); c.stroke(); }
    c.fillStyle = lg(c, 0, -24, 0, -2, '#ecdbc0', '#c3ac8c', '#8a745f');
    c.beginPath(); c.ellipse(0, -14, 38, 13, 0, 0, TAU); c.fill();
    if (dry) {
      c.fillStyle = '#17110d'; c.beginPath(); c.ellipse(0, -14, 27, 8, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(48,32,22,.75)'; c.beginPath(); c.ellipse(1, -13, 18, 4.2, 0, 0, TAU); c.fill();
      c.strokeStyle = 'rgba(95,64,38,.55)'; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(-18, -12); c.quadraticCurveTo(-9, -16, -1, -15); c.moveTo(7, -10); c.quadraticCurveTo(14, -13, 20, -12); c.stroke();
    } else {
      const dx = [0, 5, 0, -5][ph] || 0, dy = [0, -1.1, 0, 1.1][ph] || 0;
      c.fillStyle = '#0f3348'; c.beginPath(); c.ellipse(0, -14, 27, 8, 0, 0, TAU); c.fill();
      c.fillStyle = '#1d5876'; c.beginPath(); c.ellipse(1, -13.6, 22, 5.6, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(150,220,245,.62)'; c.beginPath(); c.ellipse(-4 + dx, -13 + dy, 16, 3.3, 0, 0, TAU); c.fill();
      c.fillStyle = 'rgba(225,246,255,.8)'; c.beginPath(); c.ellipse(-9 + dx * .8, -13.4 + dy, 5, 1.3, 0, 0, TAU); c.fill();
    }
    c.strokeStyle = '#5b3a25'; c.lineWidth = 4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(-31, -16); c.lineTo(-29, -58); c.moveTo(31, -16); c.lineTo(29, -58); c.stroke();
    c.lineWidth = 3.4; c.beginPath(); c.moveTo(-36, -60); c.lineTo(36, -60); c.stroke();
    c.fillStyle = '#7a4630'; c.beginPath(); c.moveTo(-40, -66); c.lineTo(0, -78); c.lineTo(40, -66); c.lineTo(0, -58); c.closePath(); c.fill();
    c.strokeStyle = '#b9a37a'; c.lineWidth = 1.3; c.beginPath(); c.moveTo(0, -60); c.lineTo(0, -38); c.stroke();
    c.fillStyle = '#6d4a2e'; c.fillRect(-4, -38, 8, 7);
    const s = mkc(hw * 2, h), x = s.getContext('2d');
    x.drawImage(c0, 0, 0, s.width, s.height);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1c0f16'; x.fillRect(0, 0, s.width, s.height);
    return PR[id] = { c: c0, s, hw, up, h, lz: [] };
  };
}

{
  const v = prop;
  prop = function (k, n, own) {
    if (k != 'casa31' && k != 'casa31b') return v(k, n, own);
    const id = k + (n || '') + (own || '');
    if (PR[id]) return PR[id];
    const hw = 52, up = 74, h = up + 24, q = 2.2, arde = k == 'casa31b';
    const c0 = mkc(hw * 2 * q, h * q), c = c0.getContext('2d');
    c.scale(q, q); c.translate(hw, up);
    c.fillStyle = 'rgba(16,8,12,.3)'; c.beginPath(); c.ellipse(0, 20, 48, 11, 0, 0, TAU); c.fill();
    c.fillStyle = lg(c, -40, 0, 40, 0, arde ? '#4a3a36' : '#c9b596', arde ? '#2a2020' : '#9a8468', arde ? '#150e10' : '#5e4c40');
    c.fillRect(-40, -26, 80, 46);
    c.strokeStyle = 'rgba(30,18,18,.28)'; c.lineWidth = 1;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-40, -16 + i * 9); c.lineTo(40, -16 + i * 9); c.stroke(); }
    c.fillStyle = arde ? '#1a0e10' : '#ffc46a'; c.fillRect(14, -10, 12, 13);
    c.fillStyle = '#3a2418'; c.beginPath(); c.moveTo(-26, 20); c.lineTo(-26, -2); c.quadraticCurveTo(-18, -10, -10, -2); c.lineTo(-10, 20); c.closePath(); c.fill();
    c.fillStyle = lg(c, 0, -46, 0, -24, arde ? '#5a2c1c' : '#b4522f', arde ? '#341810' : '#8a3520', arde ? '#1c0c0a' : '#5a2016');
    c.beginPath(); c.moveTo(-50, -24); c.lineTo(-30, -48); c.lineTo(30, -48); c.lineTo(50, -24); c.closePath(); c.fill();
    c.strokeStyle = 'rgba(40,16,10,.35)';
    for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(i * 12, -47); c.lineTo(i * 13 + 4, -25); c.stroke(); }
    c.fillStyle = arde ? '#2a1a18' : '#8d7862'; c.fillRect(22, -58, 10, 18);
    if (arde) {
      for (let i = 0; i < 5; i++) {
        const fx = -30 + i * 15, fh = 22 + (i % 3) * 9;
        c.fillStyle = i % 2 ? 'rgba(255,150,50,.8)' : 'rgba(255,205,100,.9)';
        c.beginPath(); c.moveTo(fx - 8, -24); c.quadraticCurveTo(fx - 5, -24 - fh * .6, fx + 2, -26 - fh); c.quadraticCurveTo(fx + 6, -24 - fh * .5, fx + 8, -24); c.closePath(); c.fill();
      }
    }
    const s = mkc(hw * 2, h), x = s.getContext('2d');
    x.drawImage(c0, 0, 0, s.width, s.height);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1c0f16'; x.fillRect(0, 0, s.width, s.height);
    return PR[id] = { c: c0, s, hw, up, h, lz: [] };
  };
}

/* columna de humo oscuro de las brechas en el mapa 2D, en cuatro fotogramas */
{
  const v = prop;
  const HM31 = { humo310: 0, humo311: 1, humo312: 2, humo313: 3, humo31off: 4 };
  prop = function (k, n, own) {
    const fr = HM31[k];
    if (fr === undefined) return v(k, n, own);
    const id = 'p' + k;
    if (PR[id]) return PR[id];
    const hw = 32, up = 132, h = up + 12, q = 2;
    const c0 = mkc(hw * 2 * q, h * q), c = c0.getContext('2d');
    c.scale(q, q); c.translate(hw, up);
    if (fr < 4) {
      const a = [.52, .44, .34, .22][fr];
      for (let i = 0; i < 8; i++) {
        const yy = -6 - i * 16;
        const xx = Math.sin(i * 1.7 + fr * 1.3) * (3 + i * 1.7);
        const rr = 9 + i * 2.2;
        c.fillStyle = 'rgba(24,19,22,' + (a * (1 - i * .085)).toFixed(3) + ')';
        c.beginPath(); c.arc(xx, yy, rr, 0, TAU); c.fill();
      }
    }
    const s = mkc(hw * 2, h), x = s.getContext('2d');
    x.drawImage(c0, 0, 0, s.width, s.height);
    x.globalCompositeOperation = 'source-in'; x.fillStyle = '#1c0f16'; x.fillRect(0, 0, s.width, s.height);
    return PR[id] = { c: c0, s, hw, up, h, lz: [] };
  };
}

{
  const v = startBattle;
  startBattle = function (o) {
    let night = !!(o && o.noche);
    if (!night && o && !o.quick && o.tipo == 'defensa' && o.hora == 22.5 && o.brecha == 'trabuquete') night = 1;
    if (!night) return v(o);
    if (!o.noche) o = Object.assign({}, o, { noche: 1 });
    if (!o.quick) {
      const e = o.end;
      o.end = function (w, b, fl) {
        if (b?.ns && S) S.hist.noche = { b: b.ns.bar.filter(z => !z.perdido).length, p: b.ns.pozo.perdido ? 0 : 1 };
        const r = e ? e(w, b, fl) : 0;
        setTimeout(() => {
          const box = document.querySelector('#pn .res');
          if (box && b?.ns) {
            const d1 = document.createElement('div');
            d1.innerHTML = `<b>${b.ns.bar.filter(z => !z.perdido).length}</b>barrios en pie`;
            const d2 = document.createElement('div');
            d2.innerHTML = `<b>${b.ns.pozo.perdido ? 0 : 1}</b>pozo`;
            box.append(d1, d2);
          }
        }, 300);
        return r;
      };
    }
    cq31 = [];
    const r = v(o);
    if (B && B.o && B.o.noche && !B.v3) {
      const d = deco31(B);
      if (d) for (const [x, y] of d.fue) B.lz.push([x, y - 8, 210]);
    }
    return r;
  };
}

/* al terminar no queda ningún cartel encima del resultado */
{
  const v = endBattle;
  endBattle = function (w, fl) {
    cq31 = []; clearTimeout(ct31); cvis31 = 0;
    const p = document.getElementById('cartel31');
    if (p) { p.style.opacity = '0'; p.style.display = 'none'; }
    const j = document.getElementById('jefe31');
    if (j) { j.style.display = 'none'; j.classList.remove('fur31', 'roto31'); }
    const m = document.getElementById('ns31');
     if (m && B?.ns) {
       const dur = Math.max(0, B.t || 0);
       const mm = Math.floor(dur / 60);
       const ss = Math.floor(dur % 60);
       const durTxt = mm + ':' + (ss < 10 ? '0' + ss : ss);
       if (w) {
         const nb = B.ns.bar.filter(z => !z.perdido).length;
         m.classList.remove('ca31'); m.classList.add('am31');
         m.innerHTML = `<span class="sol31">☀</span> <span class="am31t">Amaneció</span> · ${nb} ${nb == 1 ? 'barrio en pie' : 'barrios en pie'}<br><small style="opacity:.75;font-size:10px">Alba 6:00 · duró ${durTxt}</small>`;
       } else {
         m.classList.remove('am31'); m.classList.add('ca31');
         m.innerHTML = 'Cayó El Cruce<br><small style="opacity:.75;font-size:10px">Alba 6:00 · duró ' + durTxt + '</small>';
       }
     }
    const a = document.getElementById('alba31');
    if (a) { const f = a.querySelector('i'); if (f) f.style.width = '100%'; }
    return v(w, fl);
  };
}

/* esta noche no hay palmeras del lado de los defensores: tapaban la cámara al empezar */
{
  const v = palmas;
  palmas = function (G0, L) {
    if (B?.o?.noche && B.wall) L = L.filter(l => l[0] > pX(B.wall.x + 150));
    if (L.length) v(G0, L);
  };
}

X.noche = function () {
  ranura = 0;
  newState({ name: form.name || 'Capitán', org: 'jinete', piel: form.piel, pelo: form.pelo, mujer: form.mujer, barba: form.barba ? form.pelo : 0 });
  S.eq = { arma: 'espadon', arco: 'arcocurvo', escudo: 'paves', casco: 'celada', cuerpo: 'malla', montura: 'palafren' };
  S.lvl = 6; S.sk.fuerza = 2; S.sk.vigor = 2; S.sk.tiro = 2; S.hp = maxHp();
  S.co = { tomasa: { d: 1, ko: 0 }, jacinto: { d: 1, ko: 0 } };
  const m = { infante: 8, arquero: 4, tirador: 2, guardia: 4, piquero: 3, jinete: 3, coraza: 1 };
  const foe = { sayon: 3, virote: 2, bandido: 2, batidor: 1 };
  startBattle({
    quick: 1, sinD: 1, noche: 1, tipo: 'defensa', brecha: 'trabuquete', hora: 22.5, clima: 'claro', kind: 'oasis',
    mine: [{ a: A_(m), f: 'jugador', me: 1 }],
    foe: [{ a: A_(foe), f: 'balanza' }],
    heroes: ['tomasa', 'jacinto'],
    end(w, b, fl) {
      const bar = b?.ns ? b.ns.bar.filter(z => !z.perdido).length : 0;
      const pz = b?.ns && !b.ns.pozo.perdido ? 1 : 0;
      const down = Object.values(b.down || {}).reduce((a, x) => a + x, 0);
      const cas = Object.values(b.cas || {}).reduce((a, x) => a + x, 0);
      S = null; inicio();
      show(w ? 'Victoria: El Cruce resiste' : fl ? 'Retirada en la noche' : 'Derrota: cae El Cruce', 'La noche de los pozos',
        `<div class="res"><div><b>${bar} de 3</b>barrios en pie</div><div><b>${pz ? 'Limpio' : 'Perdido'}</b>el pozo</div><div><b>${b.kills || 0}</b>derribados por ti</div><div><b>${down}</b>enemigos caídos</div><div><b>${cas}</b>bajas propias</div></div><div class="acts">${bt('noche', 'Repetir', '', 0, 'go')}${bt('rapida', 'Cambiar')}${bt('cerrar', 'Volver al inicio')}</div>`);
    }
  });
};

{
  const s = document.createElement('style');
  s.id = 'ns31css';
  s.textContent = `#cartel31{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%);max-width:min(720px,92vw);padding:14px 26px 16px;text-align:center;background:rgba(28,12,22,.8);color:#fdf5ec;border:1px solid rgba(247,199,102,.55);border-radius:10px;box-shadow:0 8px 24px rgba(10,3,8,.45);pointer-events:none;z-index:45;opacity:0;transition:opacity .25s;display:none}#cartel31 b{display:block;font:700 clamp(26px,5vw,46px)/1.05 "Grenze Gotisch",serif;color:#f7c766;text-shadow:0 2px 8px rgba(0,0,0,.55)}#cartel31 i{display:block;margin-top:6px;font-style:normal;font-size:clamp(13px,2vw,17px);color:#f3e2d2}#ns31{font-size:12px;font-weight:600;line-height:1.35;color:#e6cfc4;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#ns31 .ac31{color:#f7c766}#ns31 .rb31{padding:0 4px;border-radius:3px;color:#fff;background:linear-gradient(180deg,rgba(255,120,60,.2),rgba(255,110,60,.7));animation:rb31 .7s steps(2,end) infinite}#ns31 .pz31{opacity:.5;text-decoration:line-through}#ns31 .ol31{margin-left:6px;font-size:10px;font-weight:500;color:#ffb58a;opacity:.9}@keyframes rb31{50%{background:rgba(255,200,110,.9);box-shadow:0 0 6px rgba(255,150,70,.9)}}#gotas31{position:fixed;inset:0;pointer-events:none;z-index:44;overflow:hidden}#gotas31 i{position:absolute;width:4px;height:9px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:linear-gradient(180deg,rgba(200,238,255,.95),rgba(90,170,220,.7));box-shadow:0 0 4px rgba(140,210,255,.8);animation:gota31 .9s ease-in forwards}@keyframes gota31{0%{transform:translate(0,0) scaleY(.6);opacity:.9}70%{opacity:.85}100%{transform:translate(var(--dx),var(--dy)) scaleY(1.25);opacity:0}}#jefe31{width:min(300px,72vw);margin:4px auto 0;padding:4px 8px 5px;box-sizing:border-box;display:none;pointer-events:none;text-align:center;color:#ffd7ae;font:700 11px/1.2 "Grenze Gotisch",serif;letter-spacing:.04em;text-shadow:0 1px 3px #000}#jefe31 b{display:block;margin-bottom:3px;font-weight:700;color:#ffcf8a}#jefe31 b span{color:#fff0d8;font-weight:600}#jefe31 .b31{height:8px;border:1px solid rgba(247,199,102,.75);border-radius:4px;background:rgba(28,12,22,.82);overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.45)}#jefe31 .b31 i{display:block;height:100%;width:100%;background:linear-gradient(90deg,#8e1f1a,#e05a2b 55%,#ffc46a);transition:width .12s linear}#jefe31.fur31 .b31 i{background:linear-gradient(90deg,#ff3b23,#ffb347);animation:fur31 .35s ease-in-out infinite alternate}@keyframes fur31{to{filter:brightness(1.35)}}#jefe31.roto31 .b31 i{width:0!important;transition:width .35s ease-out}#jefe31.roto31 b{color:#b08a7c}@media(max-width:600px){#ns31{font-size:11px}#jefe31{width:min(260px,68vw);font-size:10px}}`;
  s.textContent += '#ceniza31{position:fixed;inset:0;pointer-events:none;z-index:46;display:none;overflow:hidden}#ceniza31 i{position:absolute;border-radius:50%;opacity:0;animation:ceniza31 linear forwards;box-shadow:0 0 6px rgba(255,120,40,.35)}@keyframes ceniza31{0%{transform:translate(0,0) scale(.7);opacity:0}12%{opacity:.95}100%{transform:translate(var(--cx),var(--cy)) scale(.2);opacity:0}}#ns31.am31{color:#ffe1a8}#ns31.am31 .am31t{color:#f7c766;font-weight:700}#ns31.ca31{color:#e2a294;background:rgba(120,30,24,.55);border-radius:4px;padding:1px 8px;box-shadow:0 0 0 1px rgba(170,60,48,.45)}';
  s.textContent += '#alba31{width:min(300px,72vw);height:5px;margin:3px auto 2px;background:rgba(20,8,16,.6);border:1px solid rgba(247,199,102,.35);border-radius:3px;overflow:hidden;pointer-events:none}#alba31 i{display:block;height:100%;width:0%;background:linear-gradient(90deg,#5a2a18,#f7c766,#ffe1a8);transition:width .35s linear;border-radius:3px}#ns31.am31+#alba31 i{background:linear-gradient(90deg,#f7c766,#fff2c8)}';
  s.textContent += '#ns31 .sol31{color:#f7c766;text-shadow:0 0 5px rgba(247,199,102,.7)}#ns31 .ac31{display:inline-flex;align-items:center;gap:4px}';
  document.head.append(s);
  const cen = document.createElement('div');
  cen.id = 'ceniza31';
  document.body.append(cen);
  const p = document.createElement('div');
  p.id = 'cartel31';
  p.innerHTML = '<b></b><i></i>';
  document.body.append(p);
  const f = document.getElementById('fM');
  if (f) {
    const l = document.createElement('div');
    l.id = 'ns31';
    f.after(l);
    const a = document.createElement('div');
    a.id = 'alba31';
    a.innerHTML = '<i></i>';
    l.after(a);
    const j = document.createElement('div');
    j.id = 'jefe31';
    j.innerHTML = '<b>El Cabeza de la Balanza <span></span></b><div class="b31"><i></i></div>';
    a.after(j);
  }
  const b = document.createElement('button');
  b.dataset.a = 'noche';
  b.textContent = 'La noche de los pozos';
  document.querySelector('#menu [data-a=rapida]').before(b);
}

/* el marcador se refresca diez veces por segundo, no en cada imagen: lo han ido envolviendo muchas piezas y pesaba.
   Va al final, cuando ya están puestas todas */
addEventListener('load',()=>setTimeout(()=>{const v=hudBatalla;let u=0,q=null;hudBatalla=function(){const n=performance.now();if(q===B&&n-u<95)return;u=n;q=B;hbT=0;v()}},400));

/* el marcador de la noche no se queda puesto en las demás batallas */
{const v=startBattle;startBattle=function(o){const r=v(o);for(const k of['ns31','alba31','jefe31']){const e=document.getElementById(k);if(e&&!B?.o?.noche){e.style.display='none';e.dataset.fuera='1'}else if(e?.dataset.fuera){e.style.display='';delete e.dataset.fuera}}return r}}

/* el trabuquete golpea: al entrar en el muro tiembla la pantalla, sube polvo en las brechas y los defensores gritan */
function sacude31(ns) {
  const w = B?.wall;
  if (!w) return;
  if (ns.shk31 > 0) return;
  ns.shk31 = 1.6;
  if (B.sim) return;
  B.shake = Math.max(B.shake || 0, 11);
  try { snd('derrumbe', .42); } catch (e) {}
  const gaps = (w.gaps || []).slice(0, 3);
  for (const g of gaps) {
    const y = (g[0] + g[1]) / 2;
    if (B.v3) {
      try { polvo3(w.x, y, 16, 2.2, 2.4); } catch (e) {}
      for (let i = 0; i < 8; i++) {
        try {
          parti({
            x: pX(w.x) + R(-1.3, 1.3), y: pY(w.x, y) + R(0, 1.1), z: pZ(y) + R(-1.3, 1.3),
            vx: R(-2.4, 2.4), vy: R(1.5, 4.4), vz: R(-2.4, 2.4),
            gr: 9.8, t: 0, T: R(.7, 1.5), r: R(.55, 1.05), g: .06, c: [.56, .51, .45], al: .5, ro: rnd()
          });
        } catch (e) {}
      }
    } else {
      try { polvo(w.x, y, 8, '#b9a68d', 1.4); } catch (e) {}
    }
  }
  for (const u of B.u || []) {
    if (u.side || u.dead || u.rout || u.pl) continue;
    if (Math.abs(u.x - w.x) > 460) continue;
    try { letra(u, pick(['¡Tiembla el muro!', '¡Aguantad!', '¡Es el trabuquete!']), '#ffe2a0'); } catch (e) {}
  }
}

addEventListener('load', () => alActo((id, ns) => {
  if (id != 'muro') return;
  ns.shk31 = 0;
  try { sacude31(ns); } catch (e) {}
}));
