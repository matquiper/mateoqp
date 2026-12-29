/* ===== Mateo QP · Readaptación — PERIODIZACIÓN =====
   1) Duración total según la clasificación (tema 2) × factores del jugador (localización, mecanismo, lesión previa).
   2) Se reparte en las 4 fases de readaptación.
   3) Cada fase tiene sus sesiones (plantillas) con la prescripción de la práctica; el RPE sube semana a semana.
   4) No hay días fijos: el jugador ve las sesiones de su fase y elige cuándo hacerlas.
   Las fechas son una estimación: se avanza de fase por criterios (Mateo pulsa «pasar a la fase siguiente»). */

function baseDias(inj) {
  var tp = (SX(inj.estructura).tipos || []).filter(function (t) { return t.id === inj.tipo; })[0]; if (tp) return tp.dias;
  var C = KB.clasificaciones;
  var src = inj.sistema === 'munich' ? C.munich.filter(function (m) { return m.id === inj.munich; })[0] : C.clinica.filter(function (g) { return g.id === inj.grado; })[0];
  return src ? src.dias : [21, 42];
}
function factores(inj, p) {
  var st = struct(inj.estructura) || {}, out = [];
  var loc = localizDe(inj.estructura).filter(function (l) { return l.id === inj.localizacion; })[0];
  if (loc && loc.factor !== 1) out.push({ t: 'Localización ' + loc.nombre.toLowerCase(), f: loc.factor });
  var mec = (st.mecanismos || []).filter(function (m) { return m.id === inj.mecanismo; })[0];
  if (mec && mec.factor !== 1) out.push({ t: 'Mecanismo: ' + mec.n.toLowerCase(), f: mec.factor });
  if (inj.previa) out.push({ t: 'Lesión previa de la misma estructura', f: 1.15 });
  return out;
}
function minDiasF1(inj) { if (SX(inj.estructura).fases) return SX(inj.estructura).fases[0].minDias; var g = inj.sistema === 'munich' ? ({ '3b': 'II', '4': 'III' }[inj.munich] || 'I') : inj.grado; return g === 'III' ? 7 : g === 'II' ? 5 : 3; }

function generar(inj) {
  var b = baseDias(inj), F = factores(inj), mult = F.reduce(function (m, x) { return m * x.f; }, 1);
  var total = Math.round((b[0] + b[1]) / 2 * mult);
  var FS = fasesDe(inj.estructura);
  var fases = FS.map(function (f) { return { n: f.n, dias: Math.max(f.n === 1 ? minDiasF1(inj) : f.minDias, Math.round(total * f.peso)) }; });
  var suma = fases.reduce(function (s, f) { return s + f.dias; }, 0); fases[2].dias = Math.max(FS[2].minDias, fases[2].dias + (total - suma));
  var sesiones = {};
  var tpl = (KB.plantillas[inj.estructura] || KB.plantillas.isquiosurales);
  FS.forEach(function (f) {
    (tpl[f.n] || []).forEach(function (t) {
      var key = 'F' + f.n + '-' + t.k;
      sesiones[key] = { fase: f.n, k: t.k, n: t.n, items: t.ej.map(function (id) { var e = ex(id); return (e && e.cambia && e.cambia[inj.musculo]) || id; }).filter(function (id, i, a) { return a.indexOf(id) === i; }).map(function (id) { return itemDe(id, f.n, inj); }).filter(Boolean) };
    });
  });
  return { generado: todayISO(), inicio: addDays(inj.fecha, 1), base: b, factores: F, total: total, fases: fases, sesiones: sesiones };
}

/* un ejercicio en una fase, ajustado al jugador */
function itemDe(id, fase, inj) {
  var e = ex(id); if (!e) return null;
  var rx = (e.rx && (e.rx[fase] || e.rx[e.f[0]])) || { s: 3, r: '8' };
  var it = { ex: id, s: rx.s, r: rx.r, rpe: rx.rpe ? rx.rpe.slice() : null, t: rx.t || '', d: rx.d || '', x: rx.x || '' };
  var st = struct(inj.estructura) || {}, mus = (st.musculos || []).filter(function (m) { return m.id === inj.musculo; })[0];
  var nota = [];
  if (mus && mus.prioriza && mus.prioriza.indexOf(id) >= 0 && fase >= 3) { it.s = (+it.s || 3) + 1; nota.push('Prioritario para ' + mus.n.toLowerCase() + ': +1 serie'); }
  if (inj.mecanismo === 'estiramiento' && fase <= 2 && /^(sl-rdl|asym-hinge|sliding-curl|lunge-rot)$/.test(id)) nota.push('Lesión por estiramiento: sin llegar al final del rango elongado hasta recuperar fuerza');
  if (inj.mecanismo === 'sprint' && id === 'sprint') nota.push('Se lesionó en sprint: acabar con sprint real al 100 %');
  if (inj.localizacion === 'intratendinosa' && e.b === 'vel') nota.push('Intratendinosa: subir la velocidad con más margen');
  if (e.si && e.si[inj.musculo]) nota.push(e.si[inj.musculo]);
  if (e.si && e.si[inj.localizacion]) nota.push(e.si[inj.localizacion]);
  if (inj.previa && id === 'nordic' && fase === 4) nota.push('Lesión previa: mantener el Nordic 1-2 veces por semana tras el alta');
  if (nota.length) it.x = (it.x ? it.x + '. ' : '') + nota.join('. ');
  return it;
}

/* ---- fechas de cada fase: la fecha real en que empezó cada fase manda sobre la estimada ---- */
function fasesFechas(inj) {
  var P = inj.plan, real = inj.real || {}, out = [], ini = P.inicio;
  P.fases.forEach(function (f, i) {
    if (real[f.n]) ini = real[f.n];
    var fin = addDays(ini, f.dias - 1);
    var sig = P.fases[i + 1]; if (sig && real[sig.n] && real[sig.n] <= addDays(fin, 1)) fin = addDays(real[sig.n], -1);
    /* sigue en esta fase mientras no cumpla criterios: la fase se alarga hasta hoy y lo demás se corre */
    if (inj.estado !== 'alta' && f.n === (inj.fase || 1) && fin < todayISO()) fin = todayISO();
    out.push({ n: f.n, inicio: ini, fin: fin, dias: diffDays(ini, fin) + 1 });
    ini = addDays(fin, 1);
  });
  return out;
}
function faseActual(inj) { return inj.fase || 1; }
function rtsFecha(inj) { var F = fasesFechas(inj); return addDays(F[F.length - 1].fin, 1); }

/* semana de la fase en la que está hoy (0 = primera) y cuántas tiene */
function semanaActual(inj) {
  var f = fasesFechas(inj)[faseActual(inj) - 1], n = Math.max(1, Math.ceil(f.dias / 7));
  return { semana: Math.max(0, Math.min(n - 1, Math.floor(diffDays(f.inicio, todayISO()) / 7))), semanas: n };
}
/* sesiones de la fase en la que está: las únicas que puede ver el jugador */
function sesionesFase(inj, n) { n = n || faseActual(inj); return Object.keys(inj.plan.sesiones).filter(function (k) { return inj.plan.sesiones[k].fase === n; }); }
/* RPE de un ejercicio en una semana concreta de su fase */
function rpeSemana(it, semana, semanas) {
  if (!it.rpe) return '';
  var a = +it.rpe[0], b = +it.rpe[1]; if (semanas <= 1 || a === b) return a === b ? String(a) : a + '-' + b;
  var v = a + (b - a) * (semana / (semanas - 1)); return String(Math.round(v * 2) / 2).replace('.', ',');
}
function sprintSemana(semana, semanas) { var p = semanas <= 1 ? 90 : Math.round(60 + 40 * semana / (semanas - 1)); return Math.min(100, Math.round(p / 5) * 5); }

/* lo último medido de cada test en esta fase (una evaluación puede traer solo algunos) */
function ultimoMedido(inj) {
  var d = (inj.real || {})[faseActual(inj)] || '', ev = {};
  (inj.evals || []).filter(function (e) { return e.fecha >= d; }).sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }).forEach(function (e) { Object.keys(e).forEach(function (k) { if (e[k] != null && e[k] !== '') ev[k] = e[k]; }); });
  return ev;
}
/* criterios de la fase: automáticos con lo último medido, o marcados a mano */
function criteriosEstado(inj, fase) {
  var ev = ultimoMedido(inj), man = (inj.checks || {})[fase] || {};
  return criteriosDe(inj.estructura, fase).map(function (c) { var auto = c.ok ? c.ok(ev) : null; return { c: c, auto: auto, man: !!man[c.id], ok: auto === true || (auto === null && !!man[c.id]) || (auto === false && !!man[c.id]) }; });
}
function pasarFase(inj, hoy) {
  var n = faseActual(inj); if (n >= 4) { inj.estado = 'alta'; inj.alta = hoy; return; }
  inj.real = inj.real || {}; if (!inj.real[1]) inj.real[1] = inj.plan.inicio; inj.real[n + 1] = hoy; inj.fase = n + 1;
}

/* lesión registrada tarde (p. ej. llega de PFF semanas después): empieza en la fase que le toca hoy según la estimación */
function faseSegunFecha(inj, hoy) {
  var d = inj.plan.inicio, n = 1; hoy = hoy || todayISO();
  for (var i = 0; i < inj.plan.fases.length; i++) { var fin = addDays(d, inj.plan.fases[i].dias - 1); n = inj.plan.fases[i].n; if (hoy <= fin) break; d = addDays(fin, 1); }
  return n;
}
