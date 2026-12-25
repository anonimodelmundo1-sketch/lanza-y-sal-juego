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
  muro: [['bandido', 4], ['sayon', 3], ['virote', 2], ['quebrantahuesos', 1]],
  barrios: [['batidor', 3], ['sayon', 3], ['bandido', 3], ['tinajero', 1], ['virote', 2]],
  capitan: [['sayon', 3], ['virote', 2], ['guardia', 2]]
};
const FNS31 = [];
let cq31 = [], cvis31 = 0, ct31 = 0;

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

function pinta31() {
  const e = document.getElementById('ns31');
  if (!e || !B?.ns) return;
  const ns = B.ns;
  const b = ns.bar.map(z => z.perdido ? '—' : Math.round(z.v)).join(' · ');
  e.textContent = `${NOM31[ns.id] || ns.id} · barrios ${b} · pozo ${ns.pozo.perdido ? 0 : Math.round(ns.pozo.v)}`;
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
    }
  }
}

function creaNs31() {
  const b = B, w = b.wall;
  const gaps = w ? w.gaps : [[b.h * .3, b.h * .42], [b.h * .46, b.h * .58], [b.h * .62, b.h * .74]];
  const bx = w ? w.x + (b.v3 ? 560 : 330) : b.w - 420;
  const px = w ? w.x - (b.v3 ? 560 : 520) : b.w * .2;
  const nom = ['El Horno', 'El Molino', 'La Fuente'];
  const bar = gaps.slice(0, 3).map((q, i) => ({
    n: nom[i] || ('Barrio ' + (i + 1)),
    x: bx + (i - 1) * 30,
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
    ui: 0
  };
  b.ns = ns;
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
    if (ex > 0) {
      z.v = Math.max(0, z.v - ex * 1.3);
      if (z.v <= 0) {
        z.perdido = true;
        B.mor[0] = Math.max(0, B.mor[0] - 14);
        cartel('Se pierde ' + z.n, 'Ya no queda nada que defender allí.');
        aviso(z.n + ' ha caído');
      }
    }
  }
  const pz = ns.pozo;
  if (!pz.perdido && ns.acto >= 2) {
    const ex = cuenta(pz.x, pz.y);
    if (ex > 0) {
      pz.v = Math.max(0, pz.v - ex * 1.5);
      if (pz.v <= 0) {
        pz.perdido = true;
        B.mor[0] = Math.max(0, B.mor[0] - 18);
        cartel('El pozo está perdido', 'Sin agua no hay El Cruce que aguante.');
        aviso('El pozo ha caído');
      }
    }
  }
}

function pasaActo() {
  if (!B || !B.ns || B.ns.acto >= 4) return;
  const ns = B.ns;
  ns.acto++;
  ns.id = ACTS31[ns.acto];
  ns.t = 0;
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
    ns.dt += dt;
    if (ns.dt >= .6) { ns.dt = 0; dano31(); }
    if (ns.id == 'capitan' && ns.cap && !ns.capDown && (ns.cap.dead || ns.cap.hp <= 0)) {
      ns.capDown = 1;
      aviso('El Cabeza de la Balanza ha caído');
      pasaActo();
      return;
    }
    if (ns.id != 'amanece') {
      const en = B.u.filter(u => u.side && !u.dead && !u.rout && !u.m).length;
      if ((ns.id == 'capitan' && ns.t > 75) || (ns.id != 'capitan' && (ns.t > 46 || (en === 0 && ns.t > 14)))) pasaActo();
    }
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
    return v(o);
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
      show(w ? 'La noche pasa' : fl ? 'Retirada en la noche' : 'La noche os traga', 'La noche de los pozos',
        `<div class="res"><div><b>${bar}</b>barrios en pie</div><div><b>${pz}</b>pozo</div><div><b>${b.kills || 0}</b>derribados</div><div><b>${down + cas}</b>bajas</div></div><div class="acts">${bt('noche', 'Repetir', '', 0, 'go')}${bt('rapida', 'Cambiar')}${bt('cerrar', 'Volver al inicio')}</div>`);
    }
  });
};

{
  const s = document.createElement('style');
  s.id = 'ns31css';
  s.textContent = `#cartel31{position:fixed;left:50%;top:34%;transform:translate(-50%,-50%);max-width:min(720px,92vw);padding:14px 26px 16px;text-align:center;background:rgba(28,12,22,.8);color:#fdf5ec;border:1px solid rgba(247,199,102,.55);border-radius:10px;box-shadow:0 8px 24px rgba(10,3,8,.45);pointer-events:none;z-index:45;opacity:0;transition:opacity .25s;display:none}#cartel31 b{display:block;font:700 clamp(26px,5vw,46px)/1.05 "Grenze Gotisch",serif;color:#f7c766;text-shadow:0 2px 8px rgba(0,0,0,.55)}#cartel31 i{display:block;margin-top:6px;font-style:normal;font-size:clamp(13px,2vw,17px);color:#f3e2d2}#ns31{font-size:12px;font-weight:600;line-height:1.35;color:#e6cfc4;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}@media(max-width:600px){#ns31{font-size:11px}}`;
  document.head.append(s);
  const p = document.createElement('div');
  p.id = 'cartel31';
  p.innerHTML = '<b></b><i></i>';
  document.body.append(p);
  const f = document.getElementById('fM');
  if (f) {
    const l = document.createElement('div');
    l.id = 'ns31';
    f.after(l);
  }
  const b = document.createElement('button');
  b.dataset.a = 'noche';
  b.textContent = 'La noche de los pozos';
  document.querySelector('#menu [data-a=rapida]').before(b);
}
