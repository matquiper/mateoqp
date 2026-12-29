/* ===== Conexión con la app Mateo QP (PFF) =====
   Reglas (29/12/2026):
   1. Leer es automático (al abrir y cada 10 min). Escribir, NUNCA: solo cuando Mateo pulsa un botón.
   2. Solo se envía a jugadores con gestión «Lo llevo yo».
   3. En «Programa activo» esta web solo pone o quita lo suyo (sesiones «READAPT <jugador> ·») y los planes que Mateo marca. Lo demás no se toca.
   4. Que un jugador conste «Disponible» en la app no le da el alta aquí: se avisa y decide Mateo. */
var READAPTA_URL = 'https://script.google.com/macros/s/AKfycbwc3olKYGCV3EhmonuU-YqbjGDY4EtcDLfZx2FOlMlprLYZkZWp4wtcIykR1aax5PoV/exec', RA_KEY = 'mqp-readapta-pff';
var RA = { estado: 'sin clave', error: '', last: '', disp: {}, planes: {}, equipo: [], sesiones: [], ejercicios: {}, hecho: {}, wellness: {}, plantilla: [], datos: false };

/* ---- clave: la de Ajustes o, si Mateo entró como admin en la app en este navegador, esa misma ---- */
function raCfg() {
  var c = {}; try { c = JSON.parse(localStorage.getItem(RA_KEY) || '{}') || {}; } catch (e) {}
  if (!c.key) { try { var q = JSON.parse(localStorage.getItem('mqp-conn') || 'null'); if (q && q.key) c = { key: q.key, deMateoQP: true }; } catch (e) {} }
  return c;
}
function raPost(body) {
  var c = raCfg(); if (!c.key) return Promise.reject(Error('Falta la clave: ponla en Ajustes.'));
  return fetch(READAPTA_URL, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ k: c.key }, body)) })
    .then(function (r) { return r.json(); })
    .then(function (r) { if (!r || r.error || r.ok === false) throw Error(r && r.error === 'clave' ? 'La clave no es correcta.' : r && r.error === 'ocupado' ? 'La hoja está ocupada. Prueba en unos segundos.' : (r && r.error) || 'La app no ha respondido bien.'); return r; });
}

/* ---- lectura ---- */
/* fecha de la hoja (dd/mm/aaaa o número de serie) → 'AAAA-MM-DD' */
function raDate(v) {
  var t = String(v || '').trim(), m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/); if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
  var n = Number(t.replace(',', '.')); if (!t || !isFinite(n)) return '';
  var d = new Date(Date.UTC(1899, 11, 30) + Math.floor(n) * 864e5); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0');
}
function raNum(v) { var t = String(v == null ? '' : v).trim().replace(',', '.'); return t === '' || !isFinite(+t) ? null : +t; }
/* filas de una pestaña como objetos: tabla(rows, {campo: 'principio de la cabecera'}) */
function raTabla(rows, campos) {
  if (!rows || rows.length < 2) return [];
  var h = rows[0].map(clave), ix = {};
  Object.keys(campos).forEach(function (k) { ix[k] = h.findIndex(function (x) { return x.indexOf(campos[k]) === 0; }); });
  return rows.slice(1).map(function (r) { var o = { _r: r }; Object.keys(ix).forEach(function (k) { o[k] = ix[k] < 0 ? '' : String(r[ix[k]] == null ? '' : r[ix[k]]).trim(); }); return o; });
}
function raLista(s) { return String(s || '').split(/\s*,\s*/).filter(Boolean); }
function raEquipo(t) { return /juv/i.test(t) ? 'Juvenil' : 'Regional'; }
/* «JOSÉ PÉREZ» → «José Pérez» (sin romper las tildes) */
function raTitulo(n) { return String(n || '').toLocaleLowerCase('es').split(/(\s+)/).map(function (w) { return w ? w.charAt(0).toLocaleUpperCase('es') + w.slice(1) : w; }).join(''); }
var RA_GRUPOS = { 'toda la plantilla': '', 'todo el juvenil': 'Juvenil', 'todo el regional': 'Regional' };

function raLee(tabs) {
  tabs = tabs || {};
  RA.disp = {}; raTabla(tabs.DISPONIBILIDAD, { reg: 'registrado', equipo: 'equipo', j: 'jugador', estado: 'estado', det: 'detalle', desde: 'desde', hasta: 'hasta', entrena: 'entrena', notas: 'notas' }).forEach(function (r) { if (r.j) RA.disp[clave(r.j)] = r; });
  RA.planes = {}; RA.equipo = [];
  raTabla(tabs.IND_JUG, { j: 'jugador', equipo: 'equipo', prog: 'programa', activo: 'activo', notas: 'notas' }).forEach(function (r) { if (!r.j) return; r.lista = raLista(r.prog); if (clave(r.j) in RA_GRUPOS) { if (clave(r.activo) !== 'no') RA.equipo.push({ equipo: RA_GRUPOS[clave(r.j)], lista: r.lista }); } else RA.planes[clave(r.j)] = r; });
  RA.sesiones = []; RA.ejercicios = {};
  raTabla(tabs.IND_PROG, { s: 'sesion', bloque: 'bloque', n: 'ejercicio', series: 'series', reps: 'reps', carga: 'carga', rpe: 'rpe', d: 'descanso', ind: 'indicaciones' }).forEach(function (r) { if (!r.s) return; if (!RA.ejercicios[r.s]) { RA.ejercicios[r.s] = []; if (r.s.indexOf('READAPT ') !== 0) RA.sesiones.push(r.s); } RA.ejercicios[r.s].push(r); });
  RA.hecho = {};
  var pon = function (j, f, s) { var k = clave(j), L = RA.hecho[k] = RA.hecho[k] || {}, id = f + '|' + clave(s); return L[id] = L[id] || { fecha: f, ses: s, series: 0, rpes: [], notas: [], rpe: null, min: null }; };
  raTabla(tabs.IND_REG, { f: 'fecha', j: 'jugador', s: 'sesion', x: 'ejercicio', serie: 'serie', rpe: 'rpe', notas: 'notas' }).forEach(function (r) {
    var f = raDate(r.f); if (!f || !r.j || !r.s) return; var o = pon(r.j, f, r.s);
    if (/^comentario/i.test(r.x)) { if (r.notas) o.notas.push(r.notas); return; }
    o.series++; var v = raNum(r.rpe); if (v != null) o.rpes.push(v); if (r.notas && o.notas.indexOf(r.x + ': ' + r.notas) < 0) o.notas.push(r.x + ': ' + r.notas);
  });
  raTabla(tabs.CARGA, { f: 'fecha', j: 'jugador', b: 'bloque', min: 'duracion', rpe: 'rpe' }).forEach(function (r) {
    if (!/^individual/i.test(r.b)) return; var f = raDate(r.f); if (!f || !r.j) return;
    var o = pon(r.j, f, r.b.replace(/^individual\s*·\s*/i, '')); o.rpe = raNum(r.rpe); o.min = raNum(r.min);
  });
  RA.wellness = {}; raTabla(tabs.DATOS, { f: 'fecha', j: 'jugador', fat: 'fatiga', sue: 'sueno', est: 'estres', dol: 'dolor', sem: 'semaforo', mot: 'motivo' }).forEach(function (r) { var f = raDate(r.f), k = clave(r.j); if (f && r.j && (!RA.wellness[k] || RA.wellness[k].f <= f)) { r.f = f; RA.wellness[k] = r; } });
  RA.plantilla = []; (tabs.JUGADORES || []).slice(1).forEach(function (r) { var n = String(r[1] || '').trim(); if (!n || clave(r[3]) === 'si' || RA.plantilla.some(function (x) { return clave(x.n) === clave(n); })) return; RA.plantilla.push({ n: n, equipo: raEquipo(r[2]) }); });
  RA.datos = true;
}
/* los lesionados de la app que aún no están aquí se dan de alta como jugador, «sin asignar».
   Quien ya consta disponible y no tiene lesión abierta aquí sale de su grupo: si recae, se vuelve a decidir quién lo lleva */
function raAltaJugadores() {
  var c = 0; Object.keys(RA.disp).forEach(function (k) {
    var r = RA.disp[k], p = porAlias(r.j);
    if (r.estado === 'Lesionado' && !p) { DB.players.push({ id: uid('p'), alias: r.j, nombre: raTitulo(r.j), equipo: raEquipo(r.equipo) }); c++; }
    if (r.estado === 'Disponible' && p && p.gestion && !lesionActiva(p.id)) { delete p.gestion; delete p.prevista; c++; }
  });
  if (c) save();
}
function raPull() {
  if (!raCfg().key) { RA.estado = 'sin clave'; return Promise.reject(Error('Falta la clave: ponla en Ajustes.')); }
  RA.estado = 'conectando';
  return raPost({ pull: true }).then(function (r) { raLee(r.tabs); RA.estado = 'conectada'; RA.error = ''; RA.last = new Date().toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); raAltaJugadores(); },
    function (e) { RA.estado = 'error'; RA.error = /fetch|network/i.test(e.message) ? 'Sin conexión con la app.' : e.message; throw Error(RA.error); });
}
/* lee y repinta, salvo que Mateo esté escribiendo en un formulario */
function raRefresca() { return raPull().catch(function () {}).then(function () { var f = document.activeElement; if (f && /^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName)) return; if (/^#\/lesion/.test(location.hash)) { if (UI.les) UI.les = leeLesion() || UI.les; } rerender(); }); }

/* ---- lo que la app sabe de un jugador ---- */
function aliasDe(p) { return p.alias || p.nombre || ''; }
function dispoDe(p) { return RA.disp[clave(aliasDe(p))] || null; }
function esLesionadoApp(p) { var d = dispoDe(p); return !!d && d.estado === 'Lesionado'; }
function planDe(p) {
  var r = RA.planes[clave(aliasDe(p))], pre = prefijoApp(p), L = r ? r.lista : [], esMia = function (s) { return clave(s).indexOf(clave(pre)) === 0; };
  var eq = []; RA.equipo.forEach(function (g) { if (!g.equipo || g.equipo === p.equipo) eq = eq.concat(g.lista); });
  return { fila: r || null, app: L.filter(function (s) { return !esMia(s); }), mias: L.filter(esMia), equipo: eq };
}
function hechoDe(p) { var L = RA.hecho[clave(aliasDe(p))] || {}; return Object.keys(L).map(function (k) { return L[k]; }).sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; }); }
function wellnessDe(p) { return RA.wellness[clave(aliasDe(p))] || null; }

/* qué zona es, según el texto de la app: gana el nombre más largo que aparezca como palabra entera */
var ALIAS_MAS = { rodilla: ['rotula', 'lli', 'lle', 'ligamento lateral interno', 'ligamento lateral externo'], gemelo: ['gemelo', 'triceps sural'], isquiosurales: ['isquiosural', 'isquiotibial', 'isquio', 'semitendinoso'], cuadriceps: ['cuadriceps', 'recto anterior'], aductores: ['aductores'], gluteo: ['gluteos', 'piramidal'], lumbar: ['espalda', 'lumbares'], pie: ['metatarso', 'fascia plantar', 'dedo del pie'], hombro: ['clavicula', 'supraespinoso'], tobillo: ['peroneo'] };
var ALIAS_VAGO = { esguince: 1, 'ligamento colateral': 1, 'luxacion': 1, femoral: 1 };   /* valen para varias zonas: no deciden */
function raZona(texto) {
  var t = ' ' + norm(texto).replace(/[^a-z0-9]+/g, ' ') + ' ', best = null, len = 0;
  allStructs().forEach(function (s) { [s.nombre.split(' (')[0]].concat(s.alias || [], ALIAS_MAS[s.id] || []).map(norm).forEach(function (a) { if (!ALIAS_VAGO[a] && a.length > len && t.indexOf(' ' + a.replace(/[^a-z0-9]+/g, ' ') + ' ') >= 0) { best = s.id; len = a.length; } }); });
  return best;
}
function raDescribe(det) {
  var t = norm(det), g = (t.match(/\bgrado\s*(iii|ii|i|1|2|3)\b/) || t.match(/\b(iii|ii)\b/) || [])[1] || '';
  return { zona: raZona(det), lado: /\bizq(uierd[oa])?\b/.test(t) ? 'izquierdo' : /\b(derech[oa]|dcho|dcha)\b/.test(t) ? 'derecho' : '', grado: { 1: 'I', 2: 'II', 3: 'III' }[g] || g.toUpperCase() };
}

/* ---- escritura (siempre por un botón) ---- */
function soloMios(p) { if (p.gestion !== 'yo') throw Error(p.nombre + ' está en «' + grupoN(p.gestion) + '»: no se le envía nada. Pásalo a «Lo llevo yo» si quieres mandarle sesiones.'); }
/* deja «Programa activo» con esta lista; el resto de columnas del jugador no se tocan */
function parteJugador(p, lista) {
  var r = planDe(p).fila, n = r ? r.j : aliasDe(p);
  return { tab: 'IND_JUG', upsert: true, keyCol: 0, cols: lista.length ? [2, 4, 7] : [2], values: [[n, p.equipo || '', lista.join(', '), '', 'Sí', '', 'No', 'Sí']] };
}
function partesMias(p, filas) { return [{ tab: 'IND_PROG', col: 0, prefix: prefijoApp(p), values: filas }, { tab: 'IND_ORG', col: 6, prefix: prefijoApp(p), keyCol: 0, key: aliasDe(p), values: [] }]; }
/* antes de escribir se vuelve a leer, para no pisar algo cambiado desde la app hace un momento */
function raEscribe(hazOps) { return raPull().then(function () { var ops = hazOps(); return ops.length ? raPost({ ops: ops }) : null; }).then(function () { return raPull(); }); }
/* sesiones de la fase actual, sumadas a los planes que ya tiene */
function raEnviar(inj) {
  var p = player(inj.playerId), x, f;
  return Promise.resolve().then(function () { soloMios(p); x = programaApp(inj); f = firma(inj); if (!x.nombres.length) throw Error('Esta fase no tiene sesiones con ejercicios.'); })
    .then(function () { return raEscribe(function () { return [{ t: 'indset', parts: partesMias(p, x.filas).concat([parteJugador(p, x.nombres.concat(planDe(p).app))]) }]; }); })
    .then(function () { inj.envio = { at: todayISO(), firma: f, fase: faseActual(inj) }; save(); });
}
/* quita de la app las sesiones de esta web; sus otros planes se quedan */
function raRetirar(p) {
  return raEscribe(function () { return [{ t: 'indset', parts: partesMias(p, []).concat(planDe(p).fila ? [parteJugador(p, planDe(p).app)] : []) }]; })
    .then(function () { DB.injuries.forEach(function (i) { if (i.playerId === p.id) delete i.envio; }); save(); });
}
/* pone y quita planes hechos en la app: solo cambia los marcados o desmarcados */
function raPlanes(p, poner, quitar) {
  return Promise.resolve().then(function () { if (poner.length) soloMios(p); })
    .then(function () { return raEscribe(function () { var P = planDe(p), L = P.app.filter(function (s) { return quitar.indexOf(s) < 0; }); poner.forEach(function (s) { if (L.indexOf(s) < 0) L.push(s); }); return [{ t: 'indset', parts: [parteJugador(p, P.mias.concat(L))] }]; }); });
}
/* fila nueva en DISPONIBILIDAD. Fechas como número de serie de Sheets, igual que las escribe el panel */
function raDispo(p, estado, inj) {
  var ser = function (d) { return Math.round((Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)) - Date.UTC(1899, 11, 30)) / 864e5); }, now = new Date(), ahora = ser(iso(now)) + Math.round((now.getHours() * 60 + now.getMinutes()) / 1440 * 1e5) / 1e5;
  return raEscribe(function () {
    var u = dispoDe(p), team = u && u.equipo ? u.equipo : (p.equipo === 'Juvenil' ? 'JUVENIL ESFÉRICO' : 'REGIONAL BAHÍA SANTIAGO'), n = u ? u.j : aliasDe(p);
    if (estado === 'Disponible') return u && u.estado !== 'Disponible' ? [{ t: 'append', tab: 'DISPONIBILIDAD', values: [[ahora, team, n, 'Disponible', '', '', '', '', '', 'Alta desde Readaptación']] }] : [];
    var det = lesionN(inj); if (u && u.estado === 'Lesionado' && u.det === det) return [];
    var hasta = inj.plan ? rtsFecha(inj) : p.prevista || '';
    return [{ t: 'append', tab: 'DISPONIBILIDAD', values: [[ahora, team, n, 'Lesionado', det, ser(inj.fecha), hasta ? ser(hasta) : '', u && u.estado === 'Lesionado' && u.entrena ? u.entrena : 'No entrena', '', 'Desde Readaptación']] }];
  });
}
/* alta: avisa a la app y retira las sesiones de readaptación; sus otros planes siguen */
function raAlta(p) { return raDispo(p, 'Disponible').then(function () { return planDe(p).mias.length ? raRetirar(p) : null; }); }

/* ---- bandeja: vive en el ordenador de Mateo (readapta/serve.ps1, puerto 8766) ---- */
var RA_LOCAL = (location.hostname === 'localhost' || location.hostname === '127.0.0.1') ? '' : 'http://localhost:8766';
var RA_SINLOCAL = 'La bandeja está en tu ordenador y no responde: haz doble clic en «Abrir readaptación.cmd» (carpeta Mateo QP) y recarga esta página.';
function raUpload(blob, name) { return fetch(RA_LOCAL + '/subir', { method: 'POST', headers: { 'X-Nombre': encodeURIComponent(name) }, body: blob }).then(function (r) { if (!r.ok) throw Error('No se pudo guardar.'); return r.json(); }, function () { throw Error(RA_SINLOCAL); }); }
function raSube(files) { return Array.from(files).reduce(function (p, f) { return p.then(function () { return raUpload(f, f.name); }); }, Promise.resolve()).then(function () { raBandeja(); aviso('Archivos guardados en la bandeja.'); }, function (e) { aviso(e.message, true); }); }
function raBandeja() {
  var el = document.getElementById('bandeja'); if (!el) return;
  var ac = new AbortController(); setTimeout(function () { ac.abort(); }, 8000);
  fetch(RA_LOCAL + '/bandeja.json', { cache: 'no-store', signal: ac.signal }).then(function (r) { return r.json(); }).then(function (L) {
    var li = function (x) { return '<li>' + esc(x.nombre) + ' <span class="mut small">' + esc(fmt(String(x.fecha || '').slice(0, 10))) + '</span></li>'; }, pen = L.filter(function (x) { return !x.procesado; }), pro = L.filter(function (x) { return x.procesado; });
    el.innerHTML = (pen.length ? '<ul class="clean">' + pen.map(li).join('') + '</ul>' : '<p class="mut">Nada pendiente.</p>') + (pro.length ? '<details class="pleg"><summary>Ya procesados (' + pro.length + ')</summary><ul class="clean small">' + pro.map(li).join('') + '</ul></details>' : '');
  }).catch(function () { el.textContent = RA_SINLOCAL; });
}
