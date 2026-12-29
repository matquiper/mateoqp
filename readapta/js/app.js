/* ===== Mateo QP · Readaptación — PANTALLAS =====
   Cuatro apartados: Lesionados (inicio), Ejercicios, Biblioteca (biblio.js) y Ajustes. */
var UI = { exB: '', exF: '', exQ: '', exZ: '', play: {}, les: null, env: null, sf: null, ed: null, pl: null, q: '', fz: '', open: {} };
var $main = document.getElementById('main');
var TINTS = ['#FBE3E6', '#E3ECFB', '#E5F5EA', '#FFF1D6', '#EFE6FB', '#E0F4F6', '#F6E6DA'];
function tint(s) { var h = 0; String(s).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return TINTS[h % TINTS.length]; }
function ini(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
function av(p) { return '<span class="av" style="background:' + tint(p.nombre) + '" aria-hidden="true">' + esc(ini(p.nombre)) + '</span>'; }
function opt(v, t, sel) { return '<option value="' + esc(v) + '"' + (String(v) === String(sel == null ? '' : sel) ? ' selected' : '') + '>' + esc(t) + '</option>'; }
function nn(n, uno, varios) { return n + ' ' + (n === 1 ? uno : varios); }
function lis(L) { return '<ul class="clean">' + L.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }
function kv(L) { return '<dl class="kv">' + L.map(function (a) { return '<dt>' + esc(a[0]) + '</dt><dd>' + esc(a[1]) + '</dd>'; }).join('') + '</dl>'; }
/* bloque plegable: recuerda si está abierto aunque se repinte la pantalla */
function pleg(k, titulo, cuerpo, abierto) { var o = k in UI.open ? UI.open[k] : abierto; return '<details class="pleg" data-k="' + esc(k) + '"' + (o ? ' open' : '') + '><summary>' + titulo + '</summary><div class="pb">' + cuerpo + '</div></details>'; }
function tabsNav(T, tab, base) { return '<nav class="tabs" aria-label="Partes">' + T.map(function (t) { return '<a href="' + base + t[0] + '"' + (t[0] === tab ? ' aria-current="true"' : '') + '>' + t[1] + '</a>'; }).join('') + '</nav>'; }
/* «Ligamento cruzado anterior (LCA)» → «ligamento cruzado anterior (LCA)»: solo la primera letra, sin tocar las siglas */
function minus1(t) { t = String(t || ''); return /^[A-ZÁÉÍÓÚÑ]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1); }

/* aviso flotante: los correctos se van solos; los errores se quedan hasta pulsarlos */
function aviso(msg, mal) {
  var el = document.getElementById('aviso'); if (!el) return; clearTimeout(aviso.t);
  el.textContent = msg; el.className = 'aviso' + (mal ? ' err' : ''); el.hidden = false; if (!mal) aviso.t = setTimeout(function () { el.hidden = true; }, 6000);
}
/* botón que escribe en la app: se bloquea mientras tanto y cuenta cómo ha ido */
function espera(btn, txt, prom, ok) {
  var t = btn.innerHTML; btn.disabled = true; btn.textContent = txt;
  return prom.then(function () { if (ok) aviso(ok); rerender(); }, function (e) { btn.disabled = false; btn.innerHTML = t; aviso(e.message || String(e), true); });
}

/* ---- nombres de la lesión ---- */
var LADOS = { derecho: 'lado derecho', izquierdo: 'lado izquierdo', ambos: 'los dos lados' };
function zonaN(inj) { var s = struct(inj.estructura) || {}, m = inj.plan && (s.musculos || []).filter(function (x) { return x.id === inj.musculo; })[0]; return m ? m.n : s.id === 'otra' ? '' : String(s.nombre || '').split(' (')[0]; }
function gradoN(inj) { if (!inj.plan) return ''; var tp = (SX(inj.estructura).tipos || []).filter(function (t) { return t.id === inj.tipo; })[0]; if (tp) return tp.nombre; return inj.sistema === 'munich' ? 'Múnich ' + inj.munich : 'Grado ' + inj.grado; }
function sitioN(inj) { return [zonaN(inj), LADOS[inj.lado] || ''].filter(Boolean).join(', '); }
function lesionN(inj) { return inj.plan ? [sitioN(inj), gradoN(inj)].filter(Boolean).join(' · ') : [inj.diagnostico, sitioN(inj)].filter(Boolean).join(' · ') || 'Lesión sin detalle'; }
function diaLesion(inj) { return diffDays(inj.fecha, todayISO()); }
function faseN(inj, n) { return fasesDe(inj.estructura)[(n || faseActual(inj)) - 1]; }
/* lo que hay de un jugador, venga de aquí o de la app */
function lesTxt(p) { var i = lesionActiva(p.id), d = dispoDe(p); return i ? lesionN(i) : esLesionadoApp(p) ? (d.det || 'Lesión sin detalle en la app') : 'Sin lesión activa'; }
function lesDesde(p) { var i = lesionActiva(p.id), d = dispoDe(p); return i ? i.fecha : esLesionadoApp(p) ? raDate(d.desde) || raDate(d.reg) : ''; }

/* ================= RUTAS ================= */
var VIEJAS = { jugadores: '', enviar: '', datos: 'ajustes', carga: 'biblioteca/tema/carga', bandeja: 'biblioteca/tema/apuntes' };
function route() {
  var h = location.hash.replace(/^#\/?/, ''), parts = h.split('?')[0].split('/'), q = {}, v = parts[0] || '', html;
  (h.split('?')[1] || '').split('&').forEach(function (x) { if (x) { var p = x.split('='); q[p[0]] = decodeURIComponent(p[1] || ''); } });
  if (v === 'estructura') return location.replace('#/biblioteca/' + parts.slice(1).join('/'));
  if (v in VIEJAS) return location.replace('#/' + VIEJAS[v]);
  if (v !== 'lesion') UI.les = null;
  var sec = /^(ejercicios|biblioteca|ajustes)$/.test(v) ? v : '';
  document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === sec) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (v === 'jugador') html = vJugador(parts[1]);
  else if (v === 'lesion') html = vLesion(q);
  else if (v === 'programa') html = vPrograma(parts[1], parts[2]);
  else if (v === 'ver') html = vHoja(parts[1]);
  else if (v === 'ejercicios') html = vEjercicios(q);
  else if (v === 'biblioteca') html = vBiblio(parts, q);
  else if (v === 'ajustes') html = vAjustes();
  else html = vLesionados();
  $main.innerHTML = html;
  document.title = ($main.querySelector('h1') ? $main.querySelector('h1').textContent + ' · ' : '') + 'Readaptación · Mateo QP';
  if (document.getElementById('bandeja')) raBandeja();
}
function rerender() { var y = window.scrollY; route(); window.scrollTo(0, y); }
window.addEventListener('hashchange', function () { UI.play = {}; UI.env = null; UI.ed = null; UI.sf = null; UI.pl = null; route(); window.scrollTo(0, 0); });

/* ================= LESIONADOS (inicio) ================= */
function enLista(p) { return !!lesionActiva(p.id) || (RA.datos ? esLesionadoApp(p) : !!p.gestion); }
function conexion() {
  if (RA.estado === 'conectada') return '<span class="con ok">App conectada · ' + esc(RA.last) + '</span>';
  if (RA.estado === 'conectando') return '<span class="con">Leyendo la app…</span>';
  return '<a class="con err" href="#/ajustes">' + (RA.estado === 'error' ? esc(RA.error) : 'Sin conexión con la app: falta la clave') + '</a>';
}
function selGrupo(p) { return '<div class="selg" role="group" aria-label="Quién lleva a ' + esc(p.nombre) + '">' + GRUPOS.map(function (g) { return '<button type="button" data-act="grupo" data-id="' + p.id + '" data-g="' + g[0] + '" aria-pressed="' + (p.gestion === g[0]) + '">' + g[1] + '</button>'; }).join('') + '</div>'; }
function diasTxt(p) { var f = lesDesde(p); return f ? '<div class="day">' + Math.max(0, diffDays(f, todayISO())) + '<small>días</small></div>' : ''; }
/* en la app consta disponible y aquí sigue de baja: se avisa, decide Mateo */
function avisoAlta(p) {
  var d = dispoDe(p), i = lesionActiva(p.id); if (!i || !d || d.estado !== 'Disponible') return '';
  return '<div class="ojo">En la app consta <b>disponible</b>' + (raDate(d.reg) ? ' desde el ' + fmt(raDate(d.reg)) : '') + '. <button class="btn sm" data-act="alta" data-id="' + p.id + '">Darle el alta aquí</button> <button class="btn sm ghost" data-act="relesion" data-id="' + p.id + '">Sigue lesionado</button></div>';
}
function hechoTxt(p) { var h = hechoDe(p)[0]; if (!RA.datos) return ''; if (!h) return 'Aún no ha registrado ninguna sesión.'; return 'Último entreno: ' + fmt(h.fecha) + ' · ' + h.ses + (h.rpe != null ? ' · RPE ' + String(h.rpe).replace('.', ',') : ''); }
function planesTxt(p) { if (!RA.datos) return ''; var P = planDe(p), L = (P.mias.length ? [nn(P.mias.length, 'sesión de readaptación', 'sesiones de readaptación')] : []).concat(P.app); return L.length ? 'En su app: ' + L.join(', ') : 'No tiene ningún plan en su app.'; }
function wellTxt(p) { var w = wellnessDe(p); return w && !/verde/i.test(w.sem) && w.sem && diffDays(w.f, todayISO()) <= 7 ? '<p class="small"><span class="pill ' + (/rojo/i.test(w.sem) ? 'red' : 'warn') + '">Cuestionario ' + fmt(w.f) + '</span> ' + esc(w.mot || w.sem) + '</p>' : ''; }
function tarjeta(p) {
  var i = lesionActiva(p.id), est;
  if (!i) est = '<span class="pill warn">Lesión sin registrar aquí</span>';
  else if (!i.plan) est = '<span class="pill">Con tus planes</span>';
  else { var c = criteriosEstado(i, faseActual(i)), f = c.filter(function (x) { return !x.ok; }).length; est = '<span class="pill red">Fase ' + faseActual(i) + ' · ' + esc(faseN(i).corto) + '</span> <span class="small mut">' + (f ? 'faltan ' + f + ' de ' + c.length + ' criterios' : 'cumple todos los criterios') + '</span>'; }
  return '<article class="panel ficha">' +
    '<div class="fh">' + av(p) + '<div class="who"><h3><a href="#/jugador/' + p.id + '">' + esc(p.nombre) + '</a></h3><span class="small mut">' + esc(p.equipo || '') + '</span></div>' + diasTxt(p) + '</div>' +
    '<p class="les">' + esc(lesTxt(p)) + '</p><p>' + est + '</p>' + avisoAlta(p) + wellTxt(p) +
    '<p class="small">' + esc(planesTxt(p)) + '</p><p class="small mut">' + esc(hechoTxt(p)) + '</p>' +
    '<div class="actions">' + (i ? (i.plan ? '<a class="btn primary" href="#/programa/' + i.id + '">Abrir programa</a>' : '') : '<a class="btn primary" href="#/lesion?p=' + p.id + '">Registrar la lesión</a>') + '<a class="btn' + (i && !i.plan ? ' primary' : '') + '" href="#/jugador/' + p.id + '">Ficha y planes</a></div></article>';
}
function fila(p, extra) {
  var linea = [lesTxt(p), p.prevista ? 'vuelta prevista ' + fmt(p.prevista) : ''].filter(Boolean).join(' · ');
  return '<div class="prow">' + av(p) + '<div class="who"><b><a href="#/jugador/' + p.id + '">' + esc(p.nombre) + '</a></b><span>' + esc(linea) + '</span>' + (p.seguimiento ? '<span class="nota1">' + esc(p.seguimiento) + '</span>' : '') + (extra || '') + '</div>' + diasTxt(p) + '</div>';
}
function vLesionados() {
  var P = DB.players.filter(enLista).sort(function (a, b) { var x = lesDesde(a), y = lesDesde(b); return x < y ? 1 : x > y ? -1 : 0; });
  var G = function (g) { return P.filter(function (p) { return (p.gestion || '') === g; }); }, yo = G('yo'), fi = G('fisio'), pa = G('pausa'), sin = G('');
  var fuera = DB.players.filter(function (p) { return RA.datos && !enLista(p); }).sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
  var lead = P.length ? [yo.length ? '<b>' + (yo.length === 1 ? '1 lo llevas tú' : yo.length + ' los llevas tú') + '</b>' : '', fi.length ? fi.length + ' con el fisio' : '', pa.length ? pa.length + ' en pausa' : '', sin.length ? '<b>' + sin.length + ' sin asignar</b>' : ''].filter(Boolean).join(' · ') : 'Ahora mismo no hay nadie lesionado.';
  return '<div class="title"><div><h1>Lesionados</h1><p class="lead">' + lead + '</p>' + conexion() + '</div><div class="actions"><a class="btn primary" href="#/lesion">Nueva lesión</a></div></div>' +
    (sin.length ? '<section class="panel marco"><h2>¿Quién los lleva?</h2>' + sin.map(function (p) { return fila(p, selGrupo(p)); }).join('') + '</section>' : '') +
    '<section class="bloque"><h2>Los llevo yo</h2>' + (yo.length ? '<div class="fichas">' + yo.map(tarjeta).join('') + '</div>' : '<div class="empty">' + (P.length ? 'Ninguno. Entra en un jugador y pulsa «Lo llevo yo» para pasarlo aquí.' : 'Cuando alguien se lesione en la app aparecerá en esta pantalla.') + '</div>') + '</section>' +
    (fi.length ? pleg('g-fisio', 'Con el fisio <span class="n">' + fi.length + '</span>', '<p class="small mut">Aparte. No se les envía nada desde aquí.</p>' + fi.map(function (p) { return fila(p, avisoAlta(p)); }).join(''), false) : '') +
    (pa.length ? pleg('g-pausa', 'En pausa <span class="n">' + pa.length + '</span>', pa.map(function (p) { return fila(p, avisoAlta(p)); }).join(''), false) : '') +
    (fuera.length ? pleg('g-fuera', 'Ya recuperados <span class="n">' + fuera.length + '</span>', fuera.map(function (p) { var L = DB.injuries.filter(function (i) { return i.playerId === p.id; }).slice(-1)[0]; return '<div class="prow">' + av(p) + '<div class="who"><b><a href="#/jugador/' + p.id + '">' + esc(p.nombre) + '</a></b><span>' + esc(L ? lesionN(L) + (L.alta ? ' · alta el ' + fmt(L.alta) : '') : 'Sin lesiones registradas aquí') + '</span></div></div>'; }).join(''), false) : '');
}

/* ================= FICHA DEL JUGADOR ================= */
function vJugador(id) {
  var p = player(id); if (!p) return '<div class="empty">No encuentro al jugador. <a href="#/">Volver</a></div>';
  var L = DB.injuries.filter(function (i) { return i.playerId === id; }).sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; }), act = lesionActiva(id), prev = L.filter(function (i) { return i !== act; });
  return '<div class="crumbs"><a href="#/">Lesionados</a> › ' + esc(p.nombre) + '</div><div class="title"><div class="tit">' + av(p) + '<div><h1>' + esc(p.nombre) + '</h1><p class="lead">' + esc([p.equipo, p.posicion].filter(Boolean).join(' · ')) + '</p></div></div>' + selGrupo(p) + '</div>' +
    (p.gestion === 'fisio' || p.gestion === 'pausa' ? '<div class="tone" style="margin-bottom:16px">' + (p.gestion === 'fisio' ? '<b>Lo lleva el fisio.</b> Aquí solo se consulta: no se le puede enviar nada hasta que pulses «Lo llevo yo».' : '<b>En pausa.</b> No se le envía nada hasta que pulses «Lo llevo yo».') + '</div>' : '') +
    '<div class="grid g2"><div class="grid" style="align-content:start">' + pLesion(p, act) + pPlanes(p) + '</div><div class="grid" style="align-content:start">' + pHecho(p) +
    '<section class="panel"><h2>Seguimiento</h2><div class="form">' + (act && act.plan ? '' : '<div class="fld"><label for="pv">Vuelta prevista</label><input id="pv" type="date" data-pj="prevista" data-id="' + id + '" value="' + esc(p.prevista) + '"></div>') + '<div class="fld wide"><label for="ps">Notas</label><textarea id="ps" data-pj="seguimiento" data-id="' + id + '" placeholder="Lo que dice el fisio o el médico, qué le duele, próxima cita…">' + esc(p.seguimiento) + '</textarea><small>Se guarda solo. Solo lo ves tú.</small></div></div></section>' +
    (prev.length ? '<section class="panel"><h2>Lesiones anteriores</h2>' + prev.map(function (i) { return '<div class="prow"><div class="who"><b>' + esc(lesionN(i)) + '</b><span>' + fmt(i.fecha) + (i.alta ? ' → alta ' + fmt(i.alta) : '') + '</span></div>' + (i.plan ? '<a class="btn sm" href="#/programa/' + i.id + '">Ver</a>' : '') + '</div>'; }).join('') + '</section>' : '') +
    pleg('datos-' + id, 'Datos del jugador', formJugador(p) + '<div class="actions" style="margin-top:12px"><button class="btn sm ghost" data-act="deljug" data-id="' + id + '">Borrar jugador y sus lesiones</button></div>', false) + '</div></div>';
}
function pLesion(p, i) {
  var d = dispoDe(p), les = esLesionadoApp(p);
  if (!i) return '<section class="panel"><h2>Lesión</h2>' + (les ? '<p>En la app consta <b>lesionado</b>' + (lesDesde(p) ? ' desde el ' + fmt(lesDesde(p)) : '') + (d.det ? ': ' + esc(d.det) : ', sin decir de qué') + '.</p>' : '<p class="mut">Sin lesión activa.</p>') + '<div class="actions"><a class="btn primary" href="#/lesion?p=' + p.id + '">Registrar lesión</a>' + (les ? '<button class="btn" data-act="alta" data-id="' + p.id + '">Dar el alta</button>' : '') + '</div></section>';
  return '<section class="panel"><div class="ph"><h2>Lesión</h2><a class="small" href="#/lesion?i=' + i.id + '">Editar</a></div><p class="les">' + esc(lesionN(i)) + '</p><p class="mut">' + fmt(i.fecha, true) + ' · hace ' + nn(diaLesion(i), 'día', 'días') + (i.plan ? ' · vuelta estimada ' + fmt(rtsFecha(i)) : '') + '</p>' + avisoAlta(p) + (i.notas ? '<p class="note small">' + esc(i.notas) + '</p>' : '') + (i.plan ? timeline(i) : '') +
    '<div class="actions" style="margin-top:12px">' + (i.plan ? '<a class="btn primary" href="#/programa/' + i.id + '">Abrir programa</a>' : '') + '<a class="btn" href="#/programa/' + i.id + '/evaluacion">Evaluaciones' + ((i.evals || []).length ? ' (' + i.evals.length + ')' : '') + '</a><button class="btn" data-act="alta" data-id="' + p.id + '">Dar el alta</button></div></section>';
}
/* los planes son los de la app («Programa activo»): se ven, se ponen y se quitan desde aquí */
function verSesion(s) {
  var E = RA.ejercicios[s] || []; if (!E.length) return '<p class="small mut">Esta sesión ya no tiene ejercicios en la hoja.</p>';
  return '<div class="scroll"><table><thead><tr><th>Ejercicio</th><th>Series × reps</th><th>Carga · RPE</th></tr></thead><tbody>' + E.map(function (e) { return '<tr><td><b>' + esc(e.n) + '</b>' + (e.bloque ? '<br><span class="small mut">' + esc(e.bloque) + '</span>' : '') + '</td><td>' + esc([e.series, e.reps].filter(Boolean).join(' × ')) + '</td><td>' + esc([e.carga, e.rpe ? 'RPE ' + e.rpe : ''].filter(Boolean).join(' · ')) + '</td></tr>'; }).join('') + '</tbody></table></div>';
}
function planesCambios(p) { var P = planDe(p), S = UI.pl && UI.pl.id === p.id ? UI.pl.sel : {}, on = [], off = []; Object.keys(S).forEach(function (s) { var ya = P.app.indexOf(s) >= 0; if (S[s] && !ya) on.push(s); if (!S[s] && ya) off.push(s); }); return { poner: on, quitar: off, S: S }; }
function pPlanes(p) {
  if (!RA.datos) return '<section class="panel"><h2>Planes en su app</h2><p>' + conexion() + '</p></section>';
  var P = planDe(p), mio = p.gestion === 'yo', C = planesCambios(p), nc = C.poner.length + C.quitar.length, i = lesionActiva(p.id);
  var row = function (s) {
    var ya = P.app.indexOf(s) >= 0, on = s in C.S ? C.S[s] : ya, n = (RA.ejercicios[s] || []).length, det = pleg('ses-' + p.id + s, 'Ver ejercicios', verSesion(s), false);
    return '<div class="plan' + (on !== ya ? ' cambia' : '') + '">' + (mio ? '<label><input type="checkbox" data-plan="' + esc(s) + '" data-id="' + p.id + '"' + (on ? ' checked' : '') + '><b>' + esc(s) + '</b></label>' : '<b>' + esc(s) + '</b>') + '<span class="small mut">' + nn(n, 'ejercicio', 'ejercicios') + '</span>' + det + '</div>';
  };
  var otros = RA.sesiones.filter(function (s) { return P.app.indexOf(s) < 0; }).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  return '<section class="panel"><h2>Planes en su app</h2>' +
    (P.fila && clave(P.fila.activo) === 'no' ? '<div class="ojo">En la hoja está con «Activo» en No: ahora no ve ningún plan.</div>' : '') +
    (P.mias.length ? '<div class="plan"><b>' + nn(P.mias.length, 'sesión de readaptación', 'sesiones de readaptación') + '</b>' + (i && i.plan ? ' <a class="small" href="#/programa/' + i.id + '">ver programa</a>' : '') + '<button class="btn sm" data-act="retirar" data-id="' + p.id + '">Retirar de su app</button></div>' : '') +
    (P.app.length ? P.app.map(row).join('') : P.mias.length ? '' : '<p class="mut">No tiene ningún plan asignado.</p>') +
    (P.equipo.length ? '<p class="small mut" style="margin-top:8px">Además ve los de todo su equipo: ' + esc(P.equipo.join(', ')) + '.</p>' : '') +
    (mio && otros.length ? pleg('mas-' + p.id, 'Ponerle un plan hecho en la app <span class="n">' + otros.length + '</span>', otros.map(row).join(''), !P.app.length) : '') +
    (mio && nc ? '<div class="barra"><span>' + [C.poner.length ? 'Se añade: ' + esc(C.poner.join(', ')) : '', C.quitar.length ? 'Se quita: ' + esc(C.quitar.join(', ')) : ''].filter(Boolean).join('. ') + '</span><button class="btn primary" data-act="planes" data-id="' + p.id + '">Guardar en su app</button><button class="btn ghost" data-act="planesno">Deshacer</button></div>' : '') +
    (mio ? '<p class="small mut" style="margin-top:10px">Los planes se crean en la app Mateo QP. El jugador elige qué día hace cada sesión.</p>' : '') + '</section>';
}
function pHecho(p) {
  if (!RA.datos) return '';
  var H = hechoDe(p), w = wellnessDe(p), li = function (h) { var r = h.rpe != null ? h.rpe : h.rpes.length ? Math.round(h.rpes.reduce(function (a, b) { return a + b; }, 0) / h.rpes.length * 10) / 10 : null; return '<div class="prow"><div class="who"><b>' + esc(h.ses) + '</b><span>' + fmt(h.fecha, true) + (h.series ? ' · ' + nn(h.series, 'serie', 'series') : '') + (h.min ? ' · ' + h.min + ' min' : '') + '</span>' + (h.notas.length ? '<span class="nota1">' + esc(h.notas.join(' · ')) + '</span>' : '') + '</div>' + (r != null ? '<div class="day">' + String(r).replace('.', ',') + '<small>RPE</small></div>' : '') + '</div>'; };
  return '<section class="panel"><h2>Lo que ha hecho</h2>' + (w ? '<p class="small">Último cuestionario (' + fmt(w.f) + '): fatiga ' + esc(w.fat || '—') + ' · sueño ' + esc(w.sue || '—') + ' · estrés ' + esc(w.est || '—') + ' · dolor muscular ' + esc(w.dol || '—') + '</p>' : '') +
    (H.length ? H.slice(0, 5).map(li).join('') + (H.length > 5 ? pleg('hecho-' + p.id, 'Ver las ' + (H.length - 5) + ' anteriores', H.slice(5, 60).map(li).join(''), false) : '') : '<p class="mut">Todavía no ha registrado ninguna sesión individual en la app.</p>') + '</section>';
}
function formJugador(p) {
  return '<form data-form="jugador" data-id="' + esc(p.id || '') + '" class="form">' +
    '<div class="fld"><label for="pn">Nombre</label><input id="pn" name="nombre" required value="' + esc(p.nombre) + '"></div>' +
    '<div class="fld"><label for="pa">Nombre en la app</label><input id="pa" name="alias" list="plantilla" value="' + esc(p.alias) + '"><small>Tiene que ser el mismo que en la app.</small></div>' + listaPlantilla() +
    '<div class="fld"><label for="pe">Equipo</label><select id="pe" name="equipo">' + opt('Juvenil', 'Juvenil', p.equipo) + opt('Regional', 'Regional', p.equipo) + '</select></div>' +
    '<div class="fld"><label for="pp">Posición</label><select id="pp" name="posicion">' + ['', 'Portero', 'Central', 'Lateral', 'Mediocentro', 'Interior', 'Extremo', 'Delantero'].map(function (x) { return opt(x, x || '—', p.posicion); }).join('') + '</select></div>' +
    '<div class="fld"><label for="pd">Pierna dominante</label><select id="pd" name="dominante">' + opt('', '—', p.dominante) + opt('derecha', 'Derecha', p.dominante) + opt('izquierda', 'Izquierda', p.dominante) + opt('ambas', 'Ambas', p.dominante) + '</select></div>' +
    '<div class="fld wide"><label for="pnotas">Historial y contexto</label><textarea id="pnotas" name="notas">' + esc(p.notas) + '</textarea></div>' +
    '<div class="actions"><button class="btn primary">Guardar datos</button></div></form>';
}
function listaPlantilla() { return '<datalist id="plantilla">' + RA.plantilla.map(function (x) { return '<option value="' + esc(x.n) + '">'; }).join('') + '</datalist>'; }

/* ================= REGISTRAR O EDITAR UNA LESIÓN =================
   Dos formas: con el protocolo de los apuntes (fases, sesiones y criterios) o sin protocolo (cualquier lesión; Mateo le pone sus planes). */
var LES_TXT = ['nuevoNombre', 'nuevoEquipo', 'estructura', 'modo', 'musculo', 'lado', 'fecha', 'mecanismo', 'sistema', 'tipo', 'grado', 'munich', 'localizacion', 'diagnostico', 'notas', 'gestion'];
function tieneProto(sid) { return (struct(sid) || {}).estado === 'completo'; }
/* rellena lo que la app ya sabe del jugador, sin pisar lo que Mateo haya tocado */
function lesDeApp(L) {
  var p = player(L.playerId), d = p && dispoDe(p); L.gestion = L.toc.gestion ? L.gestion : (p && p.gestion) || 'yo';
  if (!d || d.estado !== 'Lesionado') return L;
  var g = raDescribe(d.det), pon = function (k, v) { if (v && !L.toc[k]) L[k] = v; };
  pon('estructura', d.det ? g.zona || 'otra' : ''); pon('lado', g.lado); pon('grado', g.grado); pon('fecha', raDate(d.desde)); pon('diagnostico', d.det);
  if (!L.toc.modo) L.modo = modoDe(L); return L;
}
/* en rodilla el protocolo solo sirve tras cirugía: si el texto no lo dice, va sin protocolo */
function modoDe(L) { return !tieneProto(L.estructura) || (L.estructura === 'rodilla' && !/\blca\b|cruzado|menisc|plastia|cirug|operad/.test(norm(L.diagnostico))) ? 'libre' : 'protocolo'; }
function lesIni(q) {
  var i = q.i && injury(q.i); if (i) { var E = { id: i.id, playerId: i.playerId, toc: {}, previa: i.previa, app: false }; LES_TXT.forEach(function (k) { E[k] = i[k] || ''; }); E.modo = i.plan ? 'protocolo' : 'libre'; E.gestion = (player(i.playerId) || {}).gestion || 'yo'; return E; }
  var L = { playerId: q.p || '', estructura: q.e || '', modo: '', fecha: todayISO(), lado: '', sistema: 'clinica', grado: 'II', munich: '3a', gestion: 'yo', app: true, toc: q.e ? { estructura: 1 } : {}, k: JSON.stringify(q) };
  L.modo = modoDe(L); return lesDeApp(L);
}
function leeLesion() {
  var f = document.querySelector('form[data-form=lesion]'); if (!f || !UI.les) return null;
  var fd = new FormData(f), L = Object.assign({}, UI.les); ['playerId'].concat(LES_TXT).forEach(function (k) { if (fd.has(k)) L[k] = String(fd.get(k)); });
  if (f.elements.previa) L.previa = !!fd.get('previa'); if (f.elements.app) L.app = !!fd.get('app'); return L;
}
function vLesion(q) {
  if (q.i && !injury(q.i)) return '<div class="empty">No encuentro esa lesión. <a href="#/">Volver</a></div>';
  if (!UI.les || (UI.les.id || '') !== (q.i || '') || (!q.i && UI.les.k !== JSON.stringify(q))) UI.les = lesIni(q);
  /* si se abrió antes de terminar de leer la app, se completa ahora */
  if (!UI.les.id && UI.les.playerId && RA.datos && !UI.les.leida) { UI.les.leida = 1; lesDeApp(UI.les); }
  var L = UI.les, s = struct(L.estructura), pro = L.modo === 'protocolo' && tieneProto(L.estructura), p = player(L.playerId), enApp = p && esLesionadoApp(p);
  var P = DB.players.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }), R = RA.plantilla.filter(function (x) { return !porAlias(x.n); }).sort(function (a, b) { return a.n.localeCompare(b.n, 'es'); });
  var zonas = allStructs().slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre, 'es'); });
  var def = function (k, lista, d) { return lista.some(function (x) { return x.id === L[k]; }) ? L[k] : d && lista.some(function (x) { return x.id === d; }) ? d : (lista[0] || {}).id; };
  var fld = function (k, l, inner, wide) { return '<div class="fld' + (wide ? ' wide' : '') + '"><label for="l-' + k + '">' + l + '</label>' + inner + '</div>'; }, sel = function (k, ops) { return '<select id="l-' + k + '" name="' + k + '">' + ops + '</select>'; }, lst = function (k, arr, d, n) { var v = def(k, arr, d); return sel(k, arr.map(function (x) { return opt(x.id, x[n || 'n'], v); }).join('')); };
  return '<div class="crumbs"><a href="#/">Lesionados</a> › ' + (L.id ? 'Editar lesión' : 'Nueva lesión') + '</div><div class="title"><div><h1>' + (L.id ? 'Editar lesión' : 'Nueva lesión') + '</h1></div></div>' +
    '<form data-form="lesion" class="grid g2"><section class="panel"><h2>Qué le ha pasado</h2><div class="form">' +
    (L.id ? '<div class="fld wide"><span class="lbl">Jugador</span><b>' + esc(p ? p.nombre : '?') + '</b><input type="hidden" name="playerId" value="' + esc(L.playerId) + '"></div>' :
      fld('playerId', 'Jugador', '<select id="l-playerId" name="playerId" required>' + opt('', 'Elige…', L.playerId) + (P.length ? '<optgroup label="Ya están aquí">' + P.map(function (x) { return opt(x.id, x.nombre, L.playerId); }).join('') + '</optgroup>' : '') + (R.length ? '<optgroup label="Plantilla de la app">' + R.map(function (x) { return opt('app:' + x.n, raTitulo(x.n) + ' · ' + x.equipo, L.playerId); }).join('') + '</optgroup>' : '') + opt('__nuevo', 'Otro: escribir el nombre', L.playerId) + '</select>', true) +
      (L.playerId === '__nuevo' ? fld('nuevoNombre', 'Nombre', '<input id="l-nuevoNombre" name="nuevoNombre" required value="' + esc(L.nuevoNombre) + '">') + fld('nuevoEquipo', 'Equipo', sel('nuevoEquipo', opt('Juvenil', 'Juvenil', L.nuevoEquipo) + opt('Regional', 'Regional', L.nuevoEquipo))) : '')) +
    fld('estructura', 'Zona', '<select id="l-estructura" name="estructura" required>' + opt('', 'Elige…', L.estructura) + zonas.map(function (x) { return opt(x.id, x.nombre, L.estructura); }).join('') + opt('otra', 'Otra zona', L.estructura) + '</select>') +
    fld('lado', 'Lado', sel('lado', opt('', '—', L.lado) + opt('derecho', 'Derecho', L.lado) + opt('izquierdo', 'Izquierdo', L.lado) + opt('ambos', 'Los dos', L.lado))) +
    fld('fecha', 'Fecha de la lesión', '<input id="l-fecha" name="fecha" type="date" required value="' + esc(L.fecha) + '" max="' + todayISO() + '">') +
    fld('diagnostico', 'Diagnóstico', '<input id="l-diagnostico" name="diagnostico" value="' + esc(L.diagnostico) + '" placeholder="Ej.: esguince del ligamento lateral interno, grado II">', true) +
    fld('notas', 'Informe y notas', '<textarea id="l-notas" name="notas" placeholder="Pruebas, lo que dice el médico, qué le duele…">' + esc(L.notas) + '</textarea>', true) + '</div></section>' +
    '<div class="grid" style="align-content:start"><section class="panel"><h2>Cómo lo vas a trabajar</h2>' +
    (tieneProto(L.estructura) ? '<div class="ops"><label><input type="radio" name="modo" value="protocolo"' + (pro ? ' checked' : '') + '><span><b>Con el protocolo de los apuntes</b>' + (L.estructura === 'rodilla' ? 'Solo para rodilla operada (' + esc(s.tipos.map(function (t) { return minus1(t.nombre); }).join('; ')) + ').' : 'Genera fases, sesiones y criterios para avanzar. Luego lo cambias a tu gusto.') + '</span></label><label><input type="radio" name="modo" value="libre"' + (pro ? '' : ' checked') + '><span><b>Sin protocolo, con mis planes</b>Registras la lesión y le pones las sesiones que has hecho en la app.</span></label></div>' :
      '<input type="hidden" name="modo" value="libre"><p>' + (L.estructura ? 'Para esta zona los apuntes no traen un protocolo con fases y dosis. Registras la lesión y le pones las sesiones que has hecho en la app.' : 'Elige la zona y verás las opciones.') + '</p>') +
    (pro ? '<div class="form" style="margin-top:14px">' + fld('musculo', esc(s.etiquetaParte || 'Músculo'), lst('musculo', s.musculos, 'bflh')) + fld('mecanismo', 'Mecanismo', lst('mecanismo', s.mecanismos, 'sprint')) +
      (s.tipos ? fld('tipo', esc(s.etiquetaTipo || 'Tipo de lesión'), lst('tipo', s.tipos, '', 'nombre')) + '<input type="hidden" name="sistema" value="tipo">' :
        fld('sistema', 'Clasificación', sel('sistema', opt('clinica', 'Grado (I, II, III)', L.sistema) + opt('munich', 'Consenso de Múnich', L.sistema))) + (L.sistema === 'munich' ? fld('munich', 'Tipo (Múnich)', lst('munich', KB.clasificaciones.munich, '3a', 'nombre')) : fld('grado', 'Grado', lst('grado', KB.clasificaciones.clinica, 'II', 'nombre')))) +
      fld('localizacion', esc(s.etiquetaLoc || 'Localización'), lst('localizacion', localizDe(s.id), 'miofascial', 'nombre')) + '<div class="fld"><span class="lbl">Antecedentes</span><div class="checks"><label><input type="checkbox" name="previa" value="1"' + (L.previa ? ' checked' : '') + '>Ya se la había lesionado</label></div></div></div>' : '') + '</section>' +
    '<section class="panel"><div class="form">' + fld('gestion', 'Quién lo lleva', sel('gestion', GRUPOS.map(function (g) { return opt(g[0], g[1], L.gestion); }).join(''))) +
    (raCfg().key ? '<div class="fld wide"><div class="checks"><label><input type="checkbox" name="app" value="1"' + (L.app ? ' checked' : '') + '>' + (enApp ? 'Actualizar el detalle de la lesión en la app' : 'Ponerlo como lesionado en la app') + '</label></div></div>' : '') + '</div>' +
    (L.id && pro ? '<p class="small mut" style="margin-top:8px">El programa que ya tiene no cambia al guardar. Para rehacerlo con estos datos, usa «Recalcular» dentro del programa.</p>' : '') +
    '<div class="actions" style="margin-top:12px"><button class="btn primary">Guardar lesión</button>' + (L.id ? '<button type="button" class="btn ghost" data-act="dellesion" data-id="' + L.id + '">Borrar esta lesión</button>' : '') + '</div></section></div></form>';
}
function guardaLesion(btn) {
  var L = leeLesion(), p = player(L.playerId), nueva = !L.id;
  if (!p) {
    var n = L.playerId === '__nuevo' ? L.nuevoNombre.trim() : L.playerId.replace(/^app:/, ''), r = RA.plantilla.filter(function (x) { return x.n === n; })[0]; if (!n) return aviso('Elige un jugador.', true);
    p = porAlias(n) || { id: uid('p'), alias: r ? r.n : '', nombre: r ? raTitulo(n) : n, equipo: r ? r.equipo : L.nuevoEquipo || 'Regional' }; if (!player(p.id)) DB.players.push(p);
  }
  if (nueva && lesionActiva(p.id) && !confirm(p.nombre + ' ya tiene una lesión abierta (' + lesionN(lesionActiva(p.id)) + '). ¿Registrar otra?')) return;
  var pro = L.modo === 'protocolo' && tieneProto(L.estructura), i = nueva ? { id: uid('l'), playerId: p.id, estado: 'activa', fase: 1, real: {}, evals: [], checks: {}, creada: todayISO() } : injury(L.id);
  ['estructura', 'lado', 'fecha', 'diagnostico', 'notas'].forEach(function (k) { i[k] = String(L[k] || '').trim(); });
  if (pro) { ['musculo', 'mecanismo', 'sistema', 'tipo', 'grado', 'munich', 'localizacion'].forEach(function (k) { i[k] = L[k] || ''; }); i.previa = !!L.previa; }
  i.modo = pro ? 'protocolo' : 'libre';
  if (!pro && i.plan) { if (!confirm('Al pasar a «sin protocolo» se pierde el programa que tenía aquí. ¿Seguir?')) return; delete i.plan; i.fase = 1; i.real = {}; }
  if (pro && (!i.plan || i.planDe && i.planDe !== i.estructura)) { i.plan = generar(i); i.real = {}; i.fase = faseSegunFecha(i); }
  if (pro) i.planDe = i.estructura;
  p.gestion = L.gestion; if (nueva) DB.injuries.push(i); save(); UI.les = null;
  var fin = function () { location.hash = '#/' + (i.plan && nueva ? 'programa/' + i.id : 'jugador/' + p.id); };
  if (!L.app || !raCfg().key) { aviso('Lesión guardada.'); return fin(); }
  btn.disabled = true; btn.textContent = 'Guardando…';
  raDispo(p, 'Lesionado', i).then(function () { aviso('Lesión guardada aquí y en la app.'); fin(); }, function (e) { aviso('Guardada aquí, pero no en la app: ' + e.message, true); fin(); });
}

/* ================= PROGRAMA (lesiones con protocolo) ================= */
function vPrograma(id, tab) {
  var inj = injury(id); if (!inj) return '<div class="empty">No encuentro esa lesión. <a href="#/">Volver</a></div>';
  var p = player(inj.playerId) || { nombre: '?' }, pl = !!inj.plan, T = pl ? [['plan', 'Resumen'], ['sesiones', 'Sesiones'], ['evaluacion', 'Evaluación y criterios']] : [['evaluacion', 'Evaluaciones']];
  if (!T.some(function (t) { return t[0] === tab; })) tab = T[0][0];
  var h = '<div class="crumbs"><a href="#/">Lesionados</a> › <a href="#/jugador/' + p.id + '">' + esc(p.nombre) + '</a> › ' + (pl ? 'Programa' : 'Evaluaciones') + '</div><div class="title"><div class="tit">' + av(p) + '<div><h1>' + esc(p.nombre) + '</h1><p class="lead">' + esc(lesionN(inj)) + '</p></div></div>' + (pl ? '<div class="actions"><a class="btn" href="#/ver/' + id + '">Hoja para imprimir</a></div>' : '') + '</div>';
  if (!pl) return h + tEvaluacion(inj);
  var n = faseActual(inj), F = fasesFechas(inj), f = F[n - 1], w = semanaActual(inj), crit = criteriosEstado(inj, n), faltan = crit.filter(function (c) { return !c.ok; }).length, rts = rtsFecha(inj), alta = inj.estado === 'alta';
  h += pEnvio(inj, p) + '<section class="panel" style="margin-bottom:16px"><div class="kpis"><div><div class="k">' + (alta ? 'Alta' : 'Fase ' + n + ' · ' + esc(faseN(inj).corto)) + '</div><div class="l">' + (alta ? fmt(inj.alta, true) : 'semana ' + (w.semana + 1) + ' de ' + w.semanas) + '</div></div>' +
    (alta ? '' : '<div><div class="k">' + (faltan ? 'Faltan ' + faltan + ' de ' + crit.length : 'Todos') + '</div><div class="l">' + (faltan ? 'criterios para ' + (n < 4 ? 'la fase ' + (n + 1) : 'el alta') : 'los criterios cumplidos') + '</div></div>') +
    '<div><div class="k">Día ' + diaLesion(inj) + '</div><div class="l">desde la lesión</div></div>' + (alta ? '' : '<div><div class="k">' + fmt(rts) + '</div><div class="l">vuelta estimada</div></div>') + '</div>' + timeline(inj) + '</section>';
  return h + tabsNav(T, tab, '#/programa/' + id + '/') + (tab === 'sesiones' ? tSesiones(inj) : tab === 'evaluacion' ? tEvaluacion(inj) : tPlan(inj));
}
/* qué hay en su app y, al pulsar, qué se va a enviar exactamente */
function pEnvio(inj, p) {
  if (inj.estado === 'alta') return '';
  if (p.gestion !== 'yo') return '<div class="tone" style="margin-bottom:16px"><b>' + esc(grupoN(p.gestion)) + '.</b> Este programa es solo para ti: no se envía nada a su app. <a href="#/jugador/' + p.id + '">Cambiar quién lo lleva</a></div>';
  if (!RA.datos) return '<div class="tone" style="margin-bottom:16px">' + conexion() + '</div>';
  var P = planDe(p), E = inj.envio, X = programaApp(inj), hay = P.mias.length, igual = hay && E && E.firma === firma(inj);
  var txt = !hay ? 'Su app todavía no tiene sesiones de este programa.' : igual ? '<b>Su app está al día:</b> ' + nn(hay, 'sesión', 'sesiones') + ' de la fase ' + E.fase + ', enviadas el ' + fmt(E.at) + '.' : '<b>Hay cambios sin enviar.</b> En su app siguen las sesiones ' + (E ? 'del ' + fmt(E.at) : 'anteriores') + '.';
  if (UI.env !== inj.id) return '<div class="envio' + (igual ? ' ok' : '') + '"><span>' + txt + '</span><div class="actions">' + (igual ? '' : '<button class="btn primary" data-act="prepara" data-id="' + inj.id + '">Enviar a su app…</button>') + (hay ? '<button class="btn" data-act="retirar" data-id="' + p.id + '">Retirar de su app</button>' : '') + '</div></div>';
  return '<section class="panel marco" style="margin-bottom:16px"><h2>Esto es lo que verá ' + esc(p.nombre.split(' ')[0]) + '</h2><p>Solo las sesiones de la fase ' + faseActual(inj) + ', con el RPE de esta semana. Elige él qué día hace cada una.</p><div class="grid g2">' + sesionesFase(inj).filter(function (k) { return inj.plan.sesiones[k].items.length; }).map(function (k) { return '<div class="tone">' + listaSesion(inj, k) + '</div>'; }).join('') + '</div>' +
    '<p style="margin-top:12px">' + (P.app.length ? 'Sus otros planes se quedan como están: ' + esc(P.app.join(', ')) + '.' : 'No tiene otros planes en la app.') + '</p><div class="actions"><button class="btn primary" data-act="enviar" data-id="' + inj.id + '"' + (X.nombres.length ? '' : ' disabled') + '>Enviar ahora</button><button class="btn ghost" data-act="noprepara">Cancelar</button></div></section>';
}
function listaSesion(inj, k, w, det) {
  var s = inj.plan.sesiones[k]; w = w || (s.fase === faseActual(inj) ? semanaActual(inj) : { semana: 0, semanas: Math.ceil(fasesFechas(inj)[s.fase - 1].dias / 7) });
  return '<h3>' + esc(s.k + ' · ' + s.n) + '</h3><ol class="ejs">' + s.items.map(function (it) { var e = ex(it.ex) || { n: it.ex }, r = rpeSemana(it, w.semana, w.semanas); return '<li><b>' + esc(e.n) + '</b><span>' + esc([(it.s ? it.s + ' × ' : '') + it.r, r ? 'RPE ' + r : '', e.id === 'sprint' ? sprintSemana(w.semana, w.semanas) + ' % vel. máx.' : '', it.t ? 'tempo ' + it.t : '', it.d ? 'descanso ' + it.d : ''].filter(Boolean).join(' · ')) + '</span>' + (det && (it.x || e.caut) ? '<span class="mut">' + esc([it.x, e.caut ? 'Ojo: ' + e.caut : ''].filter(Boolean).join('. ')) + '</span>' : '') + '</li>'; }).join('') + '</ol>' + (s.items.length ? '' : '<p class="mut small">Sin ejercicios todavía.</p>');
}
function timeline(inj) {
  var F = fasesFechas(inj), ini0 = inj.plan.inicio, fin = F[F.length - 1].fin, tot = diffDays(ini0, fin) + 1, hoy = todayISO(), n = faseActual(inj);
  var segs = F.map(function (f) { var cls = inj.estado === 'alta' || f.n < n ? 'past' : f.n === n ? 'now' : ''; return '<div class="seg ' + cls + '" style="--w:' + f.dias + '" title="' + esc(faseN(inj, f.n).nombre) + ': ' + fmt(f.inicio) + ' a ' + fmt(f.fin) + '"><b>' + f.n + ' · ' + esc(faseN(inj, f.n).corto) + '</b><span>' + fmt(f.inicio) + '</span></div>'; }).join('');
  return '<div class="tl" aria-label="Fases de la readaptación">' + segs + (hoy >= ini0 && hoy <= fin && inj.estado !== 'alta' ? '<div class="today" style="left:' + (diffDays(ini0, hoy) + 0.5) / tot * 100 + '%" title="Hoy"></div>' : '') + '</div>';
}
function tPlan(inj) {
  var P = inj.plan, F = fasesFechas(inj), n = faseActual(inj), K = faseN(inj), alta = inj.estado === 'alta', crit = criteriosEstado(inj, n), pend = crit.filter(function (c) { return !c.ok; });
  var coad = coadDe(inj.estructura).filter(function (c) { return c.fases.indexOf(n) >= 0; });
  return (alta ? '' : '<div class="grid g2"><section class="panel"><h2>Qué buscar en la fase ' + n + '</h2>' + lis(K.objetivos) + '<p class="lbl" style="margin-top:12px">Contenidos</p>' + lis(K.contenidos) + (coad.length ? '<p class="small mut" style="margin-top:12px">Ayudas de esta fase: ' + esc(coad.map(function (c) { return c.n; }).join(', ')) + '. <a href="#/biblioteca/' + inj.estructura + '/fases">Ver en la Biblioteca</a></p>' : '') + '</section>' +
    '<section class="panel"><div class="ph"><h2>' + (pend.length ? 'Le falta para avanzar' : 'Puede avanzar') + '</h2><a class="small" href="#/programa/' + inj.id + '/evaluacion">Evaluar</a></div>' + (pend.length ? lis(pend.map(function (c) { return c.c.t; })) : '<p>Cumple todos los criterios de la fase ' + n + '.</p>') + '<p class="small mut" style="margin-top:12px">Se avanza por criterios, no por calendario. Si no los cumple, la fase se alarga sola.</p></section></div>') +
    '<div style="margin-top:16px">' + pleg('calc-' + inj.id, 'Duración de las fases y cómo está calculada', '<div class="scroll"><table class="edit"><thead><tr><th>Fase</th><th>Fechas</th><th class="num">Días</th></tr></thead><tbody>' + F.map(function (f, i) {
      return '<tr><td><b>' + f.n + ' · ' + esc(faseN(inj, f.n).nombre) + '</b></td><td>' + fmt(f.inicio) + ' → ' + fmt(f.fin) + '</td><td class="num" style="width:110px">' + (f.n < n || alta ? f.dias : '<input type="number" min="1" max="300" value="' + P.fases[i].dias + '" data-fdias="' + i + '" aria-label="Días de la fase ' + f.n + '">') + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="small" style="margin-top:10px">Base de los apuntes: ' + P.base[0] + '-' + P.base[1] + ' días (' + esc(gradoN(inj)) + ').' + (P.factores.length ? ' Se alarga por: ' + esc(P.factores.map(function (x) { return minus1(x.t) + ' (×' + String(x.f).replace('.', ',') + ')'; }).join('; ')) + '.' : '') + ' Total estimado: ' + P.total + ' días.</p>' +
      (alta ? '' : '<div class="actions"><button class="btn" data-act="regen" data-id="' + inj.id + '">Recalcular</button><span class="small mut">Rehace duraciones y sesiones con los datos de la lesión. Sigue en la fase ' + n + ', pero se pierden tus cambios en las sesiones.</span></div>'), false) + '</div>';
}
function tSesiones(inj) {
  var P = inj.plan, n = faseActual(inj), fs = UI.sf || n, keys = sesionesFase(inj, fs), F = fasesDe(inj.estructura);
  return '<div class="selg" role="group" aria-label="Fase" style="margin-bottom:14px">' + F.map(function (f) { return '<button type="button" data-act="verfase" data-f="' + f.n + '" aria-pressed="' + (f.n === fs) + '">' + f.n + ' · ' + esc(f.corto) + (f.n === n && inj.estado !== 'alta' ? ' (ahora)' : '') + '</button>'; }).join('') + '</div>' +
    '<div class="grid ' + (UI.ed ? '' : 'g2') + '">' + keys.map(function (k) { return '<section class="panel">' + (UI.ed === k ? editaSesion(inj, k) : listaSesion(inj, k) + '<div class="actions" style="margin-top:12px"><button class="btn sm" data-act="editses" data-k="' + k + '">Editar</button></div>') + '</section>'; }).join('') + '</div>' + (keys.length ? '' : '<div class="empty">Sin sesiones en esta fase.</div>') +
    '<div class="actions" style="margin-top:14px"><button class="btn" data-act="addses" data-id="' + inj.id + '" data-f="' + fs + '">Añadir sesión</button><span class="small mut">Los cambios se guardan solos aquí. Para que le lleguen, pulsa «Enviar a su app».</span></div>';
}
function editaSesion(inj, k) {
  var s = inj.plan.sesiones[k], pool = allEx().filter(function (e) { return e.f.indexOf(s.fase) >= 0 && ((e.e || []).indexOf(inj.estructura) >= 0 || (e.e || []).indexOf('*') >= 0); }), porB = {};
  pool.forEach(function (e) { (porB[e.b] = porB[e.b] || []).push(e); });
  return '<div class="actions" style="margin-bottom:10px"><b class="kses">' + esc(s.k) + '</b><input style="max-width:340px" value="' + esc(s.n) + '" data-sesn="' + k + '" aria-label="Nombre de la sesión"><button class="btn dark sm" data-act="editses" data-k="">Hecho</button><button class="btn sm ghost" data-act="delses" data-id="' + inj.id + '" data-k="' + k + '">Quitar sesión</button></div>' +
    '<div class="scroll"><table class="edit"><thead><tr><th>Ejercicio</th><th>Series</th><th>Reps o tiempo</th><th>RPE (inicio-final)</th><th>Tempo</th><th>Descanso</th><th>Indicaciones</th><th></th></tr></thead><tbody>' + s.items.map(function (it, i) {
      var e = ex(it.ex) || { n: it.ex }, cell = function (c, val, w, l) { return '<td><input value="' + esc(val) + '" data-it="' + k + '|' + i + '|' + c + '" style="width:' + w + 'px" aria-label="' + l + ' de ' + esc(e.n) + '"></td>'; };
      return '<tr><td class="exn"><b>' + esc(e.n) + '</b></td>' + cell('s', it.s, 60, 'Series') + cell('r', it.r, 120, 'Repeticiones') + cell('rpe', it.rpe ? it.rpe.join('-') : '', 80, 'RPE') + cell('t', it.t, 80, 'Tempo') + cell('d', it.d, 80, 'Descanso') + cell('x', it.x, 260, 'Indicaciones') + '<td style="white-space:nowrap"><button class="btn sm ghost" data-act="mv" data-k="' + k + '" data-i="' + i + '" data-d="-1" aria-label="Subir ' + esc(e.n) + '">↑</button><button class="btn sm ghost" data-act="mv" data-k="' + k + '" data-i="' + i + '" data-d="1" aria-label="Bajar ' + esc(e.n) + '">↓</button><button class="btn sm ghost" data-act="delit" data-k="' + k + '" data-i="' + i + '" aria-label="Quitar ' + esc(e.n) + '">✕</button></td></tr>';
    }).join('') + '</tbody></table></div><div class="actions" style="margin-top:8px"><select data-addsel="' + k + '" aria-label="Ejercicio para añadir" style="max-width:380px">' + Object.keys(porB).map(function (b) { return '<optgroup label="' + esc(KB.bloques[b] || b) + '">' + porB[b].map(function (e) { return opt(e.id, e.n); }).join('') + '</optgroup>'; }).join('') + '</select><button class="btn sm" data-act="addit" data-k="' + k + '">Añadir ejercicio</button></div>';
}
/* qué tests usan los criterios de una fase: se le pasa a cada criterio una evaluación «espía» y se mira qué lee */
function testsFase(sid, n) {
  var u = {}; criteriosDe(sid, n).forEach(function (c) { if (c.ok) [undefined, 0, 50, 100].forEach(function (v) { try { c.ok(new Proxy({}, { get: function (_, k) { u[k] = 1; return v; } })); } catch (e) {} }); });
  if (u.epr || u.eprAfecto) u.eprAfecto = u.eprSano = 1; return u;
}
function campoTest(t) { return '<div class="fld"><label for="t-' + t.id + '">' + esc(t.n) + (t.u ? ' (' + t.u + ')' : '') + '</label>' + (t.tipo === 'sel' ? '<select id="t-' + t.id + '" name="' + t.id + '">' + opt('', '—') + t.op.map(function (o) { return opt(o, o); }).join('') + '</select>' : '<input id="t-' + t.id + '" name="' + t.id + '" type="number" step="any" min="' + t.min + '" max="' + t.max + '" inputmode="decimal">') + (t.ayuda ? '<small>' + esc(t.ayuda) + '</small>' : '') + '</div>'; }
function tEvaluacion(inj) {
  var pl = !!inj.plan, n = faseActual(inj), alta = inj.estado === 'alta', T = testsDe(inj.estructura), U = pl ? testsFase(inj.estructura, n) : { nrsReposo: 1, nrsEjercicio: 1, marcha: 1 }, ya = T.filter(function (t) { return U[t.id]; }), otros = T.filter(function (t) { return !U[t.id]; });
  var E = (inj.evals || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; }), col = T.filter(function (t) { return E.some(function (e) { return e[t.id] != null && e[t.id] !== ''; }); }), cl = '';
  if (pl && !alta) {
    var crit = criteriosEstado(inj, n), faltan = crit.filter(function (c) { return !c.ok; }).length;
    cl = '<section class="panel"><h2>Criterios de la fase ' + n + '</h2><ul class="crit">' + crit.map(function (c) {
      return '<li><span class="st ' + (c.ok ? 'ok' : c.auto === false ? 'no' : '') + '">' + (c.ok ? '✓' : c.auto === false ? '✕' : '·') + '</span><div style="flex:1">' + esc(c.c.t) + (c.auto != null ? '<div class="small mut">' + (c.auto ? 'Cumple' : 'No cumple') + ' con lo último medido</div>' : '') + '</div>' + (c.auto === true ? '' : '<label class="small vale"><input type="checkbox" data-chk="' + n + '|' + c.c.id + '"' + (c.man ? ' checked' : '') + '>Lo doy por bueno</label>') + '</li>';
    }).join('') + '</ul><div class="actions" style="margin-top:12px"><button class="btn' + (faltan ? '' : ' primary') + '" data-act="' + (n < 4 ? 'pasar' : 'alta') + '" data-id="' + (n < 4 ? inj.id : inj.playerId) + '">' + (n < 4 ? 'Pasar a la fase ' + (n + 1) + ' desde hoy' : 'Dar el alta') + '</button>' + (faltan ? '<span class="small mut">Faltan ' + faltan + '.</span>' : '') + '</div></section>';
  }
  return '<div class="grid ' + (cl ? 'g2' : '') + '">' + cl + (alta ? '' : '<section class="panel"><h2>Nueva evaluación</h2><form data-form="eval" data-id="' + inj.id + '"><div class="form"><div class="fld"><label for="ef">Fecha</label><input id="ef" type="date" name="fecha" value="' + todayISO() + '" max="' + todayISO() + '"></div>' + ya.map(campoTest).join('') + '</div>' +
    (otros.length ? pleg('ot-' + inj.id, 'Otros tests <span class="n">' + otros.length + '</span>', '<div class="form">' + otros.map(campoTest).join('') + '</div>', false) : '') +
    '<div class="fld" style="margin-top:12px"><label for="en">Notas</label><textarea id="en" name="notas" style="min-height:70px" placeholder="Cómo responde a las 24 h, sensaciones…"></textarea></div><div class="actions" style="margin-top:12px"><button class="btn primary">Guardar evaluación</button></div></form></section>') + '</div>' +
    (alta ? '' : '<div style="margin-top:16px">' + pleg('calcu', 'Calculadoras (LSI, Y-Balance, 1RM)', calculadoras(), false) + '</div>') +
    '<section class="panel" style="margin-top:16px"><h2>Historial</h2>' + (E.length ? '<div class="scroll"><table><thead><tr><th>Fecha</th>' + col.map(function (t) { return '<th class="num">' + esc(t.n.split(' (')[0]) + '</th>'; }).join('') + '<th>Notas</th><th></th></tr></thead><tbody>' + E.map(function (e) { return '<tr><td>' + fmt(e.fecha) + '</td>' + col.map(function (t) { return '<td class="num">' + (e[t.id] == null || e[t.id] === '' ? '<span class="mut">—</span>' : esc(String(e[t.id]).replace('.', ',')) + (t.u && t.tipo === 'num' ? ' ' + t.u : '')) + '</td>'; }).join('') + '<td class="small">' + esc(e.notas || '') + '</td><td><button class="btn sm ghost" data-act="delev" data-id="' + inj.id + '" data-f="' + e.id + '" aria-label="Borrar evaluación del ' + fmt(e.fecha) + '">✕</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="mut">Sin evaluaciones todavía.</p>') + '</section>';
}
function calculadoras() {
  var inp = function (n, l) { return '<div class="fld"><label>' + l + '<input name="' + n + '" type="number" step="any" inputmode="decimal"></label></div>'; }, calc = function (id, tit, campos, nota) { return '<div class="tone" data-calc="' + id + '"><h3>' + tit + '</h3><div class="form">' + campos + '</div><p class="calcout" aria-live="polite"><b>—</b></p><p class="small mut">' + nota + '</p></div>'; };
  return '<div class="grid g3">' + calc('lsi', 'LSI', inp('af', 'Pierna lesionada') + inp('sa', 'Pierna sana'), 'Habitual ≥85 % (≥90 % tras LCA). Compara también con su valor de pretemporada.') +
    calc('ybal', 'Y-Balance (cm)', inp('ll', 'Longitud de la pierna') + inp('a', 'Anterior') + inp('pm', 'Posteromedial') + inp('pl', 'Posterolateral') + inp('a2', 'Anterior de la otra pierna'), 'Alerta: CS <89 % o diferencia >4 cm (orientativo).') +
    calc('rm', '1RM estimado (Brzycki)', inp('kg', 'Carga (kg)') + inp('rep', 'Repeticiones hasta el fallo técnico'), '1RM = carga / (1,0278 − 0,0278 × repeticiones).') + '</div>';
}
function calcCarga(box) {
  var v = {}; box.querySelectorAll('input').forEach(function (i) { v[i.name] = i.value === '' ? null : parseFloat(i.value); });
  var k = box.getAttribute('data-calc'), r = '—', f = function (x, d) { return (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toLocaleString('es-ES'); };
  if (k === 'lsi' && v.af != null && v.sa) { var l = v.af / v.sa * 100; r = 'LSI ' + f(l, 1) + ' %' + (l < 85 ? ' · por debajo del 85 %' : ''); }
  if (k === 'ybal' && v.ll && v.a != null && v.pm != null && v.pl != null) { var cs = (v.a + v.pm + v.pl) / (3 * v.ll) * 100; r = 'CS ' + f(cs, 1) + ' %' + (cs < 89 ? ' · alerta' : '') + (v.a2 != null ? ' · diferencia anterior ' + f(Math.abs(v.a - v.a2), 1) + ' cm' + (Math.abs(v.a - v.a2) > 4 ? ' · alerta' : '') : ''); }
  if (k === 'rm' && v.kg && v.rep) { var d = 1.0278 - 0.0278 * v.rep; r = d > 0 ? '1RM ≈ ' + f(v.kg / d, 1) + ' kg' : '—'; }
  box.querySelector('.calcout').innerHTML = '<b>' + esc(r) + '</b>';
}

/* ================= HOJA PARA IMPRIMIR ================= */
function vHoja(id) {
  var inj = injury(id); if (!inj || !inj.plan) return '<div class="empty">Esta lesión no tiene programa aquí. <a href="#/">Volver</a></div>';
  var p = player(inj.playerId) || {}, n = faseActual(inj), K = faseN(inj), w = semanaActual(inj);
  return '<div class="playerview"><div class="title"><div><h1>' + esc(p.nombre) + ' · tu readaptación</h1><p class="lead">Fase ' + n + ': ' + esc(minus1(K.nombre)) + ' · semana ' + (w.semana + 1) + ' de ' + w.semanas + '. Si algo duele más de 3 sobre 10, para y avisa.</p></div><div class="actions noprint"><button class="btn dark" data-act="print">Imprimir</button><a class="btn" href="#/programa/' + id + '">Volver</a></div></div>' +
    '<section class="panel" style="margin-bottom:14px"><h2>Objetivos de esta fase</h2>' + lis(K.objetivos) + '</section>' + (sesionesFase(inj).map(function (k) { return '<article class="sescard">' + listaSesion(inj, k, w, true) + '</article>'; }).join('') || '<div class="empty">Esta fase no tiene sesiones.</div>') + '</div>';
}

/* ================= EJERCICIOS ================= */
/* vídeo: en el ordenador (localhost) sale de la carpeta videos/; publicada, del Drive de Mateo */
var VID_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
function vidTag(e) {
  if (VID_LOCAL) return '<video src="videos/' + esc(e.v) + '" controls playsinline preload="metadata" muted loop autoplay></video>';
  var id = (KB.videoUrls || {})[e.v] || (String(e.url || '').match(/\/d\/([\w-]+)/) || [])[1];
  return id ? '<iframe src="https://drive.google.com/file/d/' + esc(id) + '/preview" title="Vídeo: ' + esc(e.n) + '" allow="autoplay" loading="lazy"></iframe>' : '';
}
function videoTag(e) { return e.v ? (UI.play[e.id] ? vidTag(e) : '<button class="btn sm" data-act="play" data-id="' + esc(e.id) + '">▶ Ver vídeo</button>') : e.url ? '<a class="btn sm" href="' + esc(e.url) + '" target="_blank" rel="noopener">Ver vídeo</a>' : ''; }
function rxTxt(rx) { return [rx.s ? rx.s + ' × ' + rx.r : rx.r, rx.rpe ? 'RPE ' + (rx.rpe[0] === rx.rpe[1] ? rx.rpe[0] : rx.rpe[0] + '→' + rx.rpe[1]) : '', rx.t ? 'tempo ' + rx.t : '', rx.x || ''].filter(Boolean).join(' · '); }
function exFila(e) {
  return pleg('ex-' + e.id, '<b>' + esc(e.n) + '</b><span class="fs">' + (e.v || e.url ? '<span class="pill">vídeo</span>' : '') + '<span class="pill">fase ' + e.f.join(', ') + '</span></span>',
    (e.en ? '<p class="small mut">' + esc(e.en) + '</p>' : '') + (e.cues ? '<p>' + esc(e.cues) + '</p>' : '') + (e.caut ? '<p><b>Ojo:</b> ' + esc(e.caut) + '</p>' : '') + '<ul class="clean small">' + e.f.map(function (n) { return e.rx && e.rx[n] ? '<li>Fase ' + n + ': ' + esc(rxTxt(e.rx[n])) + '</li>' : ''; }).join('') + '</ul><div class="vid">' + videoTag(e) + '</div>' +
    '<div class="fld" style="margin-top:10px;max-width:520px"><label for="u-' + e.id + '" class="small">Enlace del vídeo para la app</label><input id="u-' + e.id + '" data-exurl="' + e.id + '" value="' + esc(e.url) + '" placeholder="https://…"></div>' + (e.custom ? '<button class="btn sm ghost" data-act="delex" data-id="' + e.id + '">Borrar ejercicio</button>' : ''), false);
}
function vEjercicios(q) {
  if (q.e && q.e !== UI._e) { UI.exZ = q.e; UI._e = q.e; } if (!q.e) UI._e = '';
  var A = allEx(), L = A.filter(function (e) { return (!UI.exB || e.b === UI.exB) && (!UI.exF || e.f.indexOf(+UI.exF) >= 0) && (!UI.exZ || (e.e || []).indexOf(UI.exZ) >= 0 || (e.e || []).indexOf('*') >= 0) && (!UI.exQ || norm(e.n + ' ' + (e.en || '')).indexOf(norm(UI.exQ)) >= 0); });
  var zon = allStructs().filter(function (s) { return A.some(function (e) { return (e.e || []).indexOf(s.id) >= 0; }); }), filtro = UI.exB || UI.exF || UI.exZ || UI.exQ;
  return '<div class="title"><div><h1>Ejercicios</h1><p class="lead">' + (filtro ? L.length + ' de ' : '') + A.length + ' ejercicios. ' + A.filter(function (e) { return e.v || e.url; }).length + ' con vídeo.</p></div></div>' +
    '<section class="panel" style="margin-bottom:16px"><div class="form"><div class="fld"><label for="fq">Buscar</label><input id="fq" type="search" data-exf="exQ" value="' + esc(UI.exQ) + '"></div><div class="fld"><label for="fz">Zona</label><select id="fz" data-exf="exZ">' + opt('', 'Todas', UI.exZ) + zon.map(function (s) { return opt(s.id, s.nombre, UI.exZ); }).join('') + '</select></div><div class="fld"><label for="fb">Tipo</label><select id="fb" data-exf="exB">' + opt('', 'Todos', UI.exB) + Object.keys(KB.bloques).map(function (b) { return opt(b, KB.bloques[b], UI.exB); }).join('') + '</select></div><div class="fld"><label for="ff">Fase</label><select id="ff" data-exf="exF">' + opt('', 'Todas', UI.exF) + KB.fases.map(function (f) { return opt(f.n, f.n + ' · ' + f.corto, UI.exF); }).join('') + '</select></div></div></section>' +
    (L.length ? Object.keys(KB.bloques).map(function (b) { var X = L.filter(function (e) { return e.b === b; }); return X.length ? '<section class="bloque"><h2>' + esc(KB.bloques[b]) + ' <span class="n">' + X.length + '</span></h2>' + X.map(exFila).join('') + '</section>' : ''; }).join('') : '<div class="empty">Ningún ejercicio con esos filtros.</div>') +
    '<div style="margin-top:20px">' + pleg('nuevoex', 'Añadir un ejercicio mío', '<form data-form="ejercicio" class="form"><div class="fld"><label for="xn">Nombre</label><input id="xn" name="n" required></div><div class="fld"><label for="xb">Tipo</label><select id="xb" name="b">' + Object.keys(KB.bloques).map(function (b) { return opt(b, KB.bloques[b]); }).join('') + '</select></div><div class="fld"><label for="xe">Zona</label><select id="xe" name="e">' + opt('*', 'Cualquiera') + allStructs().map(function (s) { return opt(s.id, s.nombre); }).join('') + '</select></div>' +
      '<div class="fld wide"><span class="lbl">Fases</span><div class="checks">' + KB.fases.map(function (f) { return '<label><input type="checkbox" name="f" value="' + f.n + '">' + f.n + ' · ' + f.corto + '</label>'; }).join('') + '</div></div><div class="fld"><label for="xs">Series</label><input id="xs" name="s"></div><div class="fld"><label for="xr">Reps o tiempo</label><input id="xr" name="r"></div><div class="fld"><label for="xrpe">RPE (inicio-final)</label><input id="xrpe" name="rpe" placeholder="6-8"></div><div class="fld"><label for="xu">Enlace del vídeo</label><input id="xu" name="url" placeholder="https://…"></div>' +
      '<div class="fld wide"><label for="xc">Cómo se hace</label><textarea id="xc" name="cues" style="min-height:70px"></textarea></div><div class="fld wide"><label for="xo">Ojo con</label><input id="xo" name="caut"></div><div class="actions"><button class="btn primary">Añadir ejercicio</button></div></form>', false) + '</div>';
}

/* ================= AJUSTES ================= */
function vAjustes() {
  var c = raCfg(), nt = Object.keys(DB.notes).reduce(function (s, k) { return s + DB.notes[k].length; }, 0);
  return '<div class="title"><div><h1>Ajustes</h1></div></div><div class="grid g2"><section class="panel"><h2>Conexión con la app</h2><p>' + conexion() + '</p>' +
    (c.deMateoQP ? '<p class="small mut">Usa la clave con la que entraste en Mateo QP en este navegador.</p>' : '') + '<form data-form="clave" class="form"><div class="fld wide"><label for="rk">Clave de administrador</label><input id="rk" name="key" type="password" autocomplete="off" placeholder="' + (c.key ? 'Guardada. Escribe otra para cambiarla' : 'La misma que en la app') + '"></div><div class="actions"><button class="btn primary">Guardar y probar</button><button type="button" class="btn" data-act="leer">Leer la app ahora</button></div></form>' +
    '<p class="small mut" style="margin-top:12px">Leer es automático. Enviar, solo cuando tú pulsas un botón y solo a los que llevas tú.</p></section>' +
    '<section class="panel"><h2>Copia de seguridad</h2><p>Lesiones, evaluaciones y apuntes se guardan solo en este navegador: ' + nn(DB.players.length, 'jugador', 'jugadores') + ', ' + nn(DB.injuries.length, 'lesión', 'lesiones') + ' y ' + nn(nt, 'apunte', 'apuntes') + '.</p>' + (DB.copia ? '<p class="small mut">Última copia: ' + fmt(DB.copia) + '.</p>' : '<p class="small"><span class="pill warn">Aún no has descargado ninguna copia</span></p>') +
    '<div class="actions"><button class="btn primary" data-act="backup">Descargar copia</button><label class="btn" for="imp">Recuperar una copia…</label><input id="imp" type="file" accept=".json,application/json" data-act="import" hidden></div></section></div>';
}

/* ================= EVENTOS ================= */
function capZona(e) { var z = e.target.closest && e.target.closest('.zona'), c = document.getElementById('bodycap'); if (!c || !z) return; var t = z.getAttribute('data-zona').split(' · '); c.innerHTML = esc(t[0]) + ' <span>' + esc(t.slice(1).join(' · ')) + '</span>'; }
document.addEventListener('mouseover', capZona); document.addEventListener('focusin', capZona);
document.addEventListener('toggle', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (k && e.target.tagName === 'DETAILS') UI.open[k] = e.target.open; }, true);
function lesionActual() { var m = location.hash.match(/#\/programa\/([^/?]+)/); return m ? injury(m[1]) : null; }
document.addEventListener('input', function (e) {
  var t = e.target, cb = t.closest && t.closest('[data-calc]'); if (cb) return calcCarga(cb);
  if (t.id === 'bq') { UI.q = t.value; return pintaBusca(); }
  if (t.getAttribute('data-exf') === 'exQ') { UI.exQ = t.value; var pos = t.selectionStart; rerender(); var q = document.getElementById('fq'); if (q) { q.focus(); q.setSelectionRange(pos, pos); } }
});
document.addEventListener('change', function (e) {
  var t = e.target, inj = lesionActual(), a = t.getAttribute('data-act');
  if (t.form && t.form.getAttribute('data-form') === 'lesion') {
    var L = leeLesion(); L.toc = Object.assign({}, L.toc); L.toc[t.name] = 1; UI.les = L;
    if (t.name === 'playerId') lesDeApp(L); if (t.name === 'estructura' && !L.toc.modo) L.modo = modoDe(L); if (t.name === 'estructura' && !tieneProto(L.estructura)) L.modo = 'libre';
    if (/^(playerId|estructura|modo|sistema)$/.test(t.name)) { rerender(); var f = document.querySelector('form[data-form=lesion] [name="' + t.name + '"]' + (t.type === 'radio' ? ':checked' : '')); if (f) f.focus(); } return;
  }
  if (a === 'import') return importar(t.files[0]);
  if (a === 'subir') return raSube(t.files);
  if (t.id === 'ffz') { UI.fz = t.value; return rerender(); }
  var exf = t.getAttribute('data-exf'); if (exf && exf !== 'exQ') { UI[exf] = t.value; return rerender(); }
  var exu = t.getAttribute('data-exurl'); if (exu) { var c = DB.customEx.filter(function (x) { return x.id === exu; })[0]; if (c) c.url = t.value.trim(); else DB.exEdits[exu] = Object.assign(DB.exEdits[exu] || {}, { url: t.value.trim() }); save(); return; }
  var pj = t.getAttribute('data-pj'); if (pj) { player(t.getAttribute('data-id'))[pj] = t.value.trim(); return save(); }
  var pn = t.getAttribute('data-plan'); if (pn != null) { var id = t.getAttribute('data-id'); if (!UI.pl || UI.pl.id !== id) UI.pl = { id: id, sel: {} }; UI.pl.sel[pn] = t.checked; return rerender(); }
  if (!inj) return;
  var it = t.getAttribute('data-it');
  if (it) { var p = it.split('|'), item = inj.plan.sesiones[p[0]].items[+p[1]], v = t.value.trim(); if (p[2] === 'rpe') { var m = v.match(/(\d+(?:[.,]\d+)?)\s*(?:[-–→a]\s*(\d+(?:[.,]\d+)?))?/); item.rpe = m ? [+m[1].replace(',', '.'), +(m[2] || m[1]).replace(',', '.')] : null; } else item[p[2]] = p[2] === 's' && /^\d+$/.test(v) ? +v : v; return save(); }
  var sn = t.getAttribute('data-sesn'); if (sn) { inj.plan.sesiones[sn].n = t.value.trim() || inj.plan.sesiones[sn].n; return save(); }
  var fd = t.getAttribute('data-fdias'); if (fd != null) { inj.plan.fases[+fd].dias = Math.max(1, Math.round(+t.value || 1)); inj.plan.total = inj.plan.fases.reduce(function (s, f) { return s + f.dias; }, 0); save(); return rerender(); }
  var ck = t.getAttribute('data-chk'); if (ck) { var q2 = ck.split('|'); inj.checks = inj.checks || {}; inj.checks[q2[0]] = inj.checks[q2[0]] || {}; inj.checks[q2[0]][q2[1]] = t.checked; save(); return rerender(); }
});
document.addEventListener('click', function (e) {
  if (e.target.id === 'aviso') { e.target.hidden = true; return; }
  var b = e.target.closest('[data-act]'); if (!b || /^(INPUT|SELECT)$/.test(b.tagName)) return;
  var a = b.getAttribute('data-act'), id = b.getAttribute('data-id'), k = b.getAttribute('data-k'), inj = injury(id) || lesionActual(), p = player(id);
  if (a === 'play') { UI.play[id] = 1; b.outerHTML = videoTag(ex(id)); return; }
  if (a === 'print') return window.print();
  if (a === 'backup') { DB.copia = todayISO(); save(); descargar('readaptacion-mateoqp-' + todayISO() + '.json', JSON.stringify(DB, null, 1), 'application/json'); return rerender(); }
  if (a === 'leer') return void espera(b, 'Leyendo…', raPull(), 'Datos de la app al día.');
  if (a === 'delnota') { var sid = b.getAttribute('data-s'); if (!confirm('¿Borrar este apunte?')) return; DB.notes[sid] = (DB.notes[sid] || []).filter(function (n) { return n.id !== id; }); save(); return rerender(); }
  if (a === 'delex') { if (!confirm('¿Borrar este ejercicio tuyo?')) return; DB.customEx = DB.customEx.filter(function (x) { return x.id !== id; }); save(); return rerender(); }
  /* ---- jugador ---- */
  if (a === 'grupo') {
    var g = b.getAttribute('data-g'); p.gestion = p.gestion === g ? '' : g; save(); rerender();
    if (p.gestion !== 'yo' && RA.datos && planDe(p).mias.length) aviso('Ojo: ' + p.nombre + ' todavía tiene en su app sesiones de readaptación enviadas desde aquí. Quítalas en su ficha con «Retirar de su app».', true); return;
  }
  if (a === 'planes') { var C = planesCambios(p); return void espera(b, 'Guardando…', raPlanes(p, C.poner, C.quitar).then(function () { UI.pl = null; }), 'Planes de ' + p.nombre + ' actualizados en su app.'); }
  if (a === 'planesno') { UI.pl = null; return rerender(); }
  if (a === 'retirar') { if (!confirm('¿Retirar de la app las sesiones de readaptación de ' + p.nombre + '? Sus otros planes se quedan.')) return; return void espera(b, 'Retirando…', raRetirar(p), 'Sesiones retiradas de su app.'); }
  if (a === 'relesion') return void espera(b, 'Guardando…', raDispo(p, 'Lesionado', lesionActiva(p.id)), p.nombre + ' vuelve a constar como lesionado en la app.');
  if (a === 'alta') {
    var act = lesionActiva(p.id), falt0 = act && act.plan ? criteriosEstado(act, faseActual(act)).filter(function (c) { return !c.ok; }).length : 0, con = !!raCfg().key;
    if (!confirm('¿Dar el alta a ' + p.nombre + '?' + (act && act.plan && faseActual(act) < 4 ? ' Está en la fase ' + faseActual(act) + ' de 4.' : falt0 ? ' Le faltan ' + falt0 + ' criterios.' : '') + (con ? ' Pasará a «Disponible» en la app y se retirarán sus sesiones de readaptación.' : ''))) return;
    return void espera(b, 'Guardando…', (con ? raAlta(p) : Promise.resolve()).then(function () { if (act) { act.estado = 'alta'; act.alta = todayISO(); } delete p.gestion; delete p.prevista; save(); }), 'Alta registrada.' + (act && act.plan ? ' ' + (SX(act.estructura).altaMsg || (act.estructura === 'rodilla' ? 'Mantén el programa neuromuscular preventivo al menos 2 veces por semana.' : act.estructura === 'isquiosurales' ? 'Mantén el Nordic 1-2 veces por semana.' : '')) : ''));
  }
  if (a === 'deljug') { if (!confirm('¿Borrar a ' + p.nombre + ' y todas sus lesiones de esta web? En la app no se toca nada. No se puede deshacer (salvo con una copia de seguridad).')) return; DB.players = DB.players.filter(function (x) { return x.id !== id; }); DB.injuries = DB.injuries.filter(function (i) { return i.playerId !== id; }); save(); location.hash = '#/'; return; }
  /* ---- programa ---- */
  if (a === 'noprepara') { UI.env = null; return rerender(); }
  if (a === 'verfase') { UI.sf = +b.getAttribute('data-f'); UI.ed = null; return rerender(); }
  if (a === 'editses') { UI.ed = k || null; return rerender(); }
  if (!inj) return;
  if (a === 'prepara') { UI.env = inj.id; return rerender(); }
  if (a === 'enviar') return void espera(b, 'Enviando…', raEnviar(inj).then(function () { UI.env = null; }), 'Enviado. Ya lo ve en su app.');
  if (a === 'dellesion') { if (!confirm('¿Borrar esta lesión con su programa y evaluaciones? En la app no se toca nada.')) return; DB.injuries = DB.injuries.filter(function (i) { return i.id !== inj.id; }); save(); location.hash = '#/jugador/' + inj.playerId; return; }
  if (a === 'regen') { if (!confirm('Se rehacen duraciones y sesiones y se pierden tus cambios en ellas. Sigue en la fase ' + faseActual(inj) + '. ¿Seguir?')) return; inj.plan = generar(inj); inj.planDe = inj.estructura; save(); return rerender(); }
  if (a === 'pasar') { var n = faseActual(inj), falt = criteriosEstado(inj, n).filter(function (c) { return !c.ok; }).length; if (falt && !confirm('Faltan ' + falt + ' criterios de la fase ' + n + '. ¿Pasar igualmente?')) return; pasarFase(inj, todayISO()); UI.sf = null; save(); rerender(); return aviso('Desde hoy está en la fase ' + inj.fase + '. Envíasela cuando quieras.'); }
  if (a === 'delev') { if (!confirm('¿Borrar esta evaluación?')) return; inj.evals = (inj.evals || []).filter(function (x) { return x.id !== b.getAttribute('data-f'); }); save(); return rerender(); }
  if (a === 'addses') { var f = +b.getAttribute('data-f'), usadas = sesionesFase(inj, f).map(function (x) { return inj.plan.sesiones[x].k; }), L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').filter(function (x) { return usadas.indexOf(x) < 0; })[0], nk = 'F' + f + '-' + L + Date.now().toString(36).slice(-3); inj.plan.sesiones[nk] = { fase: f, k: L, n: 'Sesión nueva', items: [] }; UI.ed = nk; save(); return rerender(); }
  if (a === 'delses') { if (!confirm('¿Quitar esta sesión?')) return; delete inj.plan.sesiones[k]; UI.ed = null; save(); return rerender(); }
  if (a === 'addit') { var it = itemDe(document.querySelector('[data-addsel="' + k + '"]').value, inj.plan.sesiones[k].fase, inj); if (it) inj.plan.sesiones[k].items.push(it); save(); return rerender(); }
  if (a === 'delit') { inj.plan.sesiones[k].items.splice(+b.getAttribute('data-i'), 1); save(); return rerender(); }
  if (a === 'mv') { var arr = inj.plan.sesiones[k].items, i = +b.getAttribute('data-i'), j = i + +b.getAttribute('data-d'); if (j < 0 || j >= arr.length) return; var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; save(); return rerender(); }
});
document.addEventListener('submit', function (e) {
  var f = e.target, kind = f.getAttribute('data-form'); if (!kind) return; e.preventDefault();
  var fd = new FormData(f), v = function (k) { return String(fd.get(k) || '').trim(); }, btn = f.querySelector('button.primary');
  if (kind === 'lesion') return guardaLesion(btn);
  if (kind === 'clave') { if (v('key')) localStorage.setItem(RA_KEY, JSON.stringify({ key: v('key') })); return void espera(btn, 'Probando…', raPull(), 'Conectada con la app.'); }
  if (kind === 'nota') { var sid = v('zona') || f.getAttribute('data-id'), nt = { id: uid('n'), titulo: v('titulo'), texto: v('texto'), fecha: todayISO() }; (DB.notes[sid] = DB.notes[sid] || []).push(nt); save(); raUpload(new Blob(['# ' + nt.titulo + '\n\nEstructura: ' + sid + ' · ' + nt.fecha + '\n\n' + nt.texto], { type: 'text/markdown' }), 'nota-' + sid + '-' + nt.id + '.md').catch(function () {}); aviso('Apunte guardado.'); return rerender(); }
  if (kind === 'jugador') { var p = player(f.getAttribute('data-id')); ['nombre', 'alias', 'equipo', 'posicion', 'dominante', 'notas'].forEach(function (k) { p[k] = v(k); }); save(); aviso('Datos guardados.'); return rerender(); }
  if (kind === 'eval') {
    var inj = injury(f.getAttribute('data-id')), ev = { id: uid('e'), fecha: v('fecha') || todayISO(), notas: v('notas') };
    testsDe(inj.estructura).forEach(function (t) { var x = v(t.id); ev[t.id] = x === '' ? null : t.tipo === 'num' ? +x.replace(',', '.') : x; });
    if (ev.eprAfecto != null && ev.eprSano) ev.epr = Math.round(ev.eprAfecto / ev.eprSano * 100);
    if (!ev.notas && !testsDe(inj.estructura).some(function (t) { return ev[t.id] != null; })) return aviso('Rellena al menos un dato.', true);
    (inj.evals = inj.evals || []).push(ev); save(); aviso('Evaluación guardada.'); return rerender();
  }
  if (kind === 'ejercicio') {
    var fs = fd.getAll('f').map(Number); if (!fs.length) return aviso('Marca al menos una fase.', true);
    var m = v('rpe').match(/(\d+)\s*(?:-\s*(\d+))?/), rx = {}; fs.forEach(function (n) { rx[n] = { s: +v('s') || v('s'), r: v('r'), rpe: m ? [+m[1], +(m[2] || m[1])] : null }; });
    DB.customEx.push({ id: uid('x'), custom: true, n: v('n'), b: v('b'), e: [v('e')], f: fs, rx: rx, url: v('url'), cues: v('cues'), caut: v('caut') }); save(); aviso('Ejercicio añadido.'); return rerender();
  }
  if (kind === 'estructura') { var nid = norm(v('nombre')).replace(/[^a-z0-9]+/g, '-'); if (struct(nid)) return aviso('Esa zona ya existe.', true); DB.customStructs.push({ id: nid, nombre: v('nombre'), estado: 'pendiente', alias: v('alias').split(',').map(function (x) { return x.trim(); }).filter(Boolean) }); save(); location.hash = '#/biblioteca/' + nid; }
});
function importar(file) {
  if (!file) return; var r = new FileReader();
  r.onload = function () { try { var d = JSON.parse(r.result); if (!d || !d.players || !d.injuries) throw new Error('no es una copia de esta web'); if (!confirm('Se sustituirá todo lo de este navegador por la copia. ¿Seguir?')) return; Object.keys(DB).forEach(function (k) { delete DB[k]; }); Object.assign(DB, { players: [], injuries: [], notes: {}, customEx: [], exEdits: {}, customStructs: [], v: 1 }, d); save(); aviso('Copia recuperada: ' + nn(DB.players.length, 'jugador', 'jugadores') + ' y ' + nn(DB.injuries.length, 'lesión', 'lesiones') + '.'); rerender(); } catch (er) { aviso('No he podido leer el archivo: ' + er.message, true); } };
  r.readAsText(file);
}

/* restos de la versión que enviaba sola */
['mqp-ra-semana', 'mqp-readapta-sync-state', 'mqp-readapta-dismissed'].forEach(function (k) { localStorage.removeItem(k); });
/* arranque: pinta con lo que hay y lee la app (leer nunca escribe nada) */
route();
if (raCfg().key) { RA.estado = 'conectando'; raRefresca(); setInterval(raRefresca, 600000); rerender(); }
