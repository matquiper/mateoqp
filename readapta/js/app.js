/* ===== Mateo QP · Readaptación — PANTALLAS ===== */
var UI = { exB: '', exF: '', exQ: '', play: {}, msg: null, desde: null };
var $main = document.getElementById('main');
var TINTS = ['#FBE3E6', '#E3ECFB', '#E5F5EA', '#FFF1D6', '#EFE6FB', '#E0F4F6', '#F6E6DA'];
function tint(s) { var h = 0; String(s).split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return TINTS[h % TINTS.length]; }
function ini(n) { return String(n || '?').trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); }
function av(p) { return '<span class="av" style="background:' + tint(p.nombre) + '" aria-hidden="true">' + esc(ini(p.nombre)) + '</span>'; }
function opt(v, t, sel) { return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? ' selected' : '') + '>' + esc(t) + '</option>'; }
function activas() { return DB.injuries.filter(function (i) { return i.estado !== 'alta'; }); }
function diaLesion(inj) { return diffDays(inj.fecha, todayISO()); }
/* «Ligamento cruzado anterior (LCA)» → «ligamento cruzado anterior (LCA)»: solo la primera letra, sin tocar las siglas */
function minus1(t) { t = String(t || ''); return /^[A-ZÁÉÍÓÚÑ]{2}/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1); }
function musculoN(inj) { var s = struct(inj.estructura) || {}; var m = (s.musculos || []).filter(function (x) { return x.id === inj.musculo; })[0]; return m ? m.n : (s.nombre || inj.estructura); }
function gradoN(inj) { var tp = (SX(inj.estructura).tipos || []).filter(function (t) { return t.id === inj.tipo; })[0]; if (tp) return tp.nombre; return inj.sistema === 'munich' ? 'Múnich ' + inj.munich : 'Grado ' + inj.grado; }
function hoySes(inj) { var c = calendario(inj, todayISO(), todayISO())[0]; return c && c.ses ? inj.plan.sesiones[c.ses] : null; }
function videoTag(e, auto) {
  if (!e.v) return e.url ? '<div class="vph"><a href="' + esc(e.url) + '" target="_blank" rel="noopener">Ver vídeo</a></div>' : '';
  if (UI.play[e.id] || auto) return vidTag(e, true);
  return '<button class="playbtn" data-act="play" data-id="' + esc(e.id) + '" aria-label="Reproducir el vídeo de ' + esc(e.n) + '"><div class="vph">▶ Ver vídeo</div></button>';
}
function rxTxt(rx) { if (!rx) return ''; return [rx.s ? rx.s + ' × ' + rx.r : rx.r, rx.rpe ? 'RPE ' + (rx.rpe[0] === rx.rpe[1] ? rx.rpe[0] : rx.rpe[0] + '→' + rx.rpe[1]) : '', rx.t ? 'tempo ' + rx.t : '', rx.x || ''].filter(Boolean).join(' · '); }

/* vídeo: en el ordenador (localhost) sale de la carpeta videos/; publicada, del Drive de Mateo */
var VID_LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
function vidTag(e, auto) {
  if (VID_LOCAL) return '<video src="videos/' + esc(e.v) + '" controls playsinline ' + (auto ? 'preload="metadata" muted loop autoplay' : 'preload="none" style="width:100%;max-width:520px;margin-top:6px"') + '></video>';
  var id = (KB.videoUrls || {})[e.v] || (String(e.url || '').match(/\/d\/([\w-]+)/) || [])[1];
  return id ? '<iframe src="https://drive.google.com/file/d/' + esc(id) + '/preview" title="Vídeo: ' + esc(e.n) + '" allow="autoplay" loading="lazy" style="width:100%;aspect-ratio:16/9;border:0;display:block;max-width:' + (auto ? '100%' : '520px') + '"></iframe>' : '';
}
/* ================= RUTAS ================= */
function route() {
  var h = location.hash.replace(/^#\/?/, ''), parts = h.split('?')[0].split('/'), q = {};
  (h.split('?')[1] || '').split('&').forEach(function (kv) { if (kv) { var p = kv.split('='); q[p[0]] = decodeURIComponent(p[1] || ''); } });
  var v = parts[0] || '', html;
  document.querySelectorAll('[data-nav]').forEach(function (a) { var n = a.getAttribute('data-nav'); if (n === v || (n === 'jugadores' && /^(jugador|lesion|programa)$/.test(v))) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (v === 'estructura') html = vEstructura(parts[1], parts[2] || 'lesion');
  else if (v === 'jugadores') html = vJugadores();
  else if (v === 'jugador') html = vJugador(parts[1]);
  else if (v === 'lesion') html = vNuevaLesion(q);
  else if (v === 'programa') html = vPrograma(parts[1], parts[2] || 'plan');
  else if (v === 'ver') html = vVerJugador(parts[1]);
  else if (v === 'ejercicios') html = vEjercicios();
  else if (v === 'datos') html = vDatos();
  else if (v === 'carga') html = vCarga();
  else if (/^(ajustes|enviar|biblioteca|bandeja)$/.test(v)) html = raView(v);
  else html = vInicio();
  $main.innerHTML = html;
  document.title = ($main.querySelector('h1') ? $main.querySelector('h1').textContent + ' · ' : '') + 'Readaptación · Mateo QP';
  if(v==='bandeja'){raLoadFiles();raSetupDrop();}
  if(v==='ajustes'){var imp=$main.querySelector('[data-import]');if(imp)imp.setAttribute('data-act','import');}
}
function rerender() { var y = window.scrollY; route(); window.scrollTo(0, y); }
window.addEventListener('hashchange', function () { UI.msg = null; UI.play = {}; route(); window.scrollTo(0, 0); });

/* ================= INICIO: el cuerpo ================= */
function vInicio() {
  var act = activas(), counts = {};
  act.forEach(function (i) { counts[i.estructura] = (counts[i.estructura] || 0) + 1; });
  var hoyN = act.filter(hoySes).length;
  var lead = act.length ? '<b>' + act.length + (act.length === 1 ? ' jugador' : ' jugadores') + ' en readaptación</b>' + (hoyN ? ' · hoy entrenan ' + hoyN : ' · hoy nadie tiene sesión') + '.' : 'Pulsa una zona del cuerpo o escribe la estructura lesionada para ver sus apuntes y empezar una readaptación.';
  var list = act.length ? act.sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; }).map(function (inj) {
    var p = player(inj.playerId) || { nombre: '?' }, s = hoySes(inj), f = fasesDe(inj.estructura)[faseActual(inj) - 1];
    return '<a class="prow" href="#/programa/' + inj.id + '">' + av(p) + '<div class="who"><b>' + esc(p.nombre) + '</b><span>' + esc(musculoN(inj)) + ' ' + esc(inj.lado || '') + ' · ' + esc(gradoN(inj)) + ' · fase ' + f.n + ' ' + esc(f.corto.replace(/^\S/, function (c) { return c.toLowerCase(); })) + '</span><br><span>' + (s ? 'Hoy: ' + esc(s.k + ' · ' + s.n) : 'Hoy descansa') + '</span></div><div class="day">' + diaLesion(inj) + '<small>días</small></div></a>';
  }).join('') : '<div class="empty">Nadie en readaptación. Cuando haya un lesionado, pulsa «Nueva lesión».</div>';
  return '<div class="title"><div><h1>Readaptación de lesiones</h1><p class="lead">' + lead + '</p></div><div class="actions"><a class="btn primary" href="#/lesion">Nueva lesión</a></div></div>' +
    (RA_SYNC.pending.length ? '<section class="panel"><h2>Llegan de PFF</h2>' + RA_SYNC.pending.map(function(x){var g=x.guess||{};return '<p><b>'+esc(x.p.nombre)+'</b> · '+esc(x.p.equipo||x.row[1])+' · '+esc(x.row[4]||'Lesión pendiente')+' · desde '+esc(raDate(x.row[5])||'fecha no disponible')+' <span class="mut">'+esc([g.structure&&g.structure.nombre,g.lado,g.grado&&('grado '+g.grado),g.munich&&('Múnich '+g.munich)].filter(Boolean).join(' · '))+'</span></p><button class="btn sm primary" data-ra="complete-pff" data-id="'+esc(x.p.id)+'">Completar</button> <button class="btn sm" data-ra="discard-pff" data-id="'+esc(x.p.id)+'">Descartar</button>'}).join('')+'</section>' : '') +
    (RA_SYNC.available.length ? '<section class="panel"><h2>Altas recibidas de PFF</h2>'+RA_SYNC.available.map(function(x){return '<p><b>'+esc(x.p.nombre)+'</b> · alta registrada '+esc(raDate(x.row[0])||'')+'</p>'}).join('')+'</section>' : '') +
    '<div class="grid g2">' +
    '<section class="panel rise" aria-labelledby="h-cuerpo"><div class="ph"><h2 id="h-cuerpo">Cuerpo</h2><span class="small mut">Rojo: con apuntes · gris: pendiente de apuntes</span></div>' +
    '<div class="bodywrap">' + bodySVG(counts) + '</div><p class="bodycap" id="bodycap" aria-live="polite"><span>Pasa por encima o pulsa un músculo</span></p>' +
    '<div class="legend"><span><i style="background:var(--red)"></i>Con apuntes</span><span><i style="background:#ADADB8"></i>Pendiente</span><span><i style="background:#fff;box-shadow:inset 0 0 0 2px var(--ink)"></i>Hay un lesionado</span></div></section>' +
    '<div class="grid" style="align-content:start">' +
    '<section class="panel rise" aria-labelledby="h-buscar"><h2 id="h-buscar">Buscar estructura</h2><div class="search"><label class="lbl" for="q">Escribe la estructura o el músculo lesionado</label><input id="q" type="search" autocomplete="off" placeholder="Ej.: bíceps femoral, isquios, aductor…" data-act="buscar"></div><ul class="sug" id="sug" aria-live="polite"></ul></section>' +
    '<section class="panel rise" aria-labelledby="h-act"><div class="ph"><h2 id="h-act">En readaptación</h2><a class="small" href="#/jugadores">Todos los jugadores</a></div>' + list + '</section>' +
    '<section class="panel rise" aria-labelledby="h-est"><h2 id="h-est">Estructuras</h2><div class="actions">' + allStructs().map(function (s) { return '<a class="btn sm' + (s.estado === 'completo' ? ' dark' : '') + '" href="#/estructura/' + s.id + '">' + esc(s.nombre) + '</a>'; }).join('') + '</div><p class="small mut" style="margin-top:10px">Las grises esperan tus apuntes: pásamelos y las relleno como isquiosurales. Mientras, puedes escribir tus notas en cada una.</p></section>' +
    '</div></div>';
}
function pintaSug(q) {
  var el = document.getElementById('sug'); if (!el) return;
  var r = searchStructs(q).slice(0, 6);
  el.innerHTML = q && !r.length ? '<li class="mut small">No la tengo todavía. Puedes crearla en «Copia de seguridad → Nueva estructura» o pasarme los apuntes.</li>' :
    r.map(function (s) { return '<li><a href="#/estructura/' + s.id + '"><b>' + esc(s.nombre) + '</b><span class="pill' + (s.estado === 'completo' ? ' red' : '') + '">' + (s.estado === 'completo' ? 'con apuntes' : 'pendiente') + '</span></a></li>'; }).join('');
}

/* ================= ESTRUCTURA ================= */
function vEstructura(id, tab) {
  var s = struct(id); if (!s) return '<div class="empty">No encuentro esa estructura. <a href="#/">Volver</a></div>';
  var lleno = s.estado === 'completo', T = lleno ? [['lesion', 'La lesión'], ['clasificacion', 'Clasificación y tiempos'], ['fases', 'Fases y criterios'], ['ejercicios', 'Ejercicios'], ['coadyuvantes', 'Coadyuvantes'], ['evidencia', 'Evidencia'], ['apuntes', 'Mis apuntes']] : (s.ficha ? [['ficha', 'Lo básico']] : []).concat([['apuntes', 'Mis apuntes'], ['general', 'Lesión muscular (general)']]);
  if (!T.some(function (t) { return t[0] === tab; })) tab = T[0][0];
  var act = activas().filter(function (i) { return i.estructura === id; });
  var h = '<div class="crumbs"><a href="#/">Cuerpo</a> › ' + esc(s.nombre) + '</div><div class="title"><div><h1>' + esc(s.nombre) + '</h1><p class="lead">' + esc(s.resumen || 'Sin apuntes todavía. Escribe aquí lo que sepas y pásame la información para completarla.') + (act.length ? ' <b>' + act.length + ' en readaptación.</b>' : '') + '</p></div>' +
    (lleno ? '<div class="actions"><a class="btn primary" href="#/lesion?e=' + s.id + '">Nueva lesión de ' + esc(s.nombre.toLowerCase().replace('aquiles', 'Aquiles')) + '</a></div>' : '') + '</div>';
  h += '<nav class="tabs" role="tablist">' + T.map(function (t) { return '<a role="tab" href="#/estructura/' + id + '/' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</a>'; }).join('') + '</nav>';
  if (tab === 'lesion') h += tLesion(s);
  else if (tab === 'clasificacion') h += s.clasificacion ? tClasifPropia(s) : tClasif();
  else if (tab === 'fases') h += tFases(s);
  else if (tab === 'ejercicios') h += tEjEstructura(s);
  else if (tab === 'coadyuvantes') h += tCoad(s);
  else if (tab === 'evidencia') h += tEvidencia(s);
  else if (tab === 'general') h += tGeneral();
  else if (tab === 'ficha') h += '<p class="small mut">Todavía sin fases ni plan: los apuntes del curso no traen un protocolo de readaptación con dosis para esta estructura.</p><div class="grid g2">' + s.ficha.map(tBloque).join('') + '</div>';
  else h += tApuntes(s);
  return h;
}
function tLesion(s) {
  var G = KB.general;
  return '<div class="grid g2"><section class="panel rise"><h2>' + (s.etiquetaParte ? 'Estructuras' : 'Músculos') + '</h2><dl class="kv">' + s.musculos.map(function (m) { return '<dt>' + esc(m.n) + '</dt><dd>' + esc(m.t) + '</dd>'; }).join('') + '</dl></section>' +
    '<section class="panel rise"><h2>Mecanismos de lesión</h2><dl class="kv">' + s.mecanismos.map(function (m) { return '<dt>' + esc(m.n) + '</dt><dd>' + esc(m.t) + '</dd>'; }).join('') + '</dl></section>' +
    '<section class="panel rise"><h2>Epidemiología</h2><div class="kpis" style="margin-bottom:12px">' + (s.kpis || G.epidemiologia).map(function (e) { return '<div><div class="k">' + esc(e[0]) + '</div><div class="l">' + esc(e[1]) + '</div></div>'; }).join('') + '</div><p>' + esc(s.epidemiologia) + '</p></section>' +
    '<section class="panel rise"><h2>Factores de riesgo</h2><dl class="kv">' + s.riesgo.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl></section></div>';
}
/* clasificación propia de una estructura (rodilla): bloques de pares clave-texto o tablas */
function tClasifPropia(s) {
  return '<div class="grid g2">' + s.clasificacion.map(function (b) {
    var body = b.kv ? '<dl class="kv">' + b.kv.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' :
      '<div class="scroll"><table><thead><tr>' + b.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.filas.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? esc(c) : '<b>' + esc(c) + '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return '<section class="panel rise"><h2>' + esc(b.titulo) + '</h2>' + body + '</section>';
  }).join('') + '</div>' + (s.tipos ? '<section class="panel" style="margin-top:16px"><h2>Tiempos que usa la periodización</h2><div class="scroll"><table><thead><tr><th>Lesión y cirugía</th><th class="num">Días</th><th>Nota</th></tr></thead><tbody>' + s.tipos.map(function (t) { return '<tr><td><b>' + esc(t.nombre) + '</b></td><td class="num">' + t.dias[0] + '-' + t.dias[1] + '</td><td>' + esc(t.texto || '') + '</td></tr>'; }).join('') + '</tbody></table></div></section>' : '');
}
function tClasif() {
  var C = KB.clasificaciones;
  return '<div class="grid g3">' + C.clinica.map(function (g) { return '<section class="panel rise"><h2>' + esc(g.nombre) + '</h2><p><b>' + esc(g.fibras) + '.</b> ' + esc(g.signos) + '</p><p class="mut">Recuperación ' + esc(g.recuperacion) + ' · vuelta al deporte ' + esc(g.rts) + '</p></section>'; }).join('') + '</div>' +
    '<div class="grid g2" style="margin-top:16px"><section class="panel"><h2>Consenso de Múnich (2012)</h2><p class="small mut">Diferencia por estructura afectada, no solo por gravedad. Más útil para planificar.</p><div class="scroll"><table><thead><tr><th>Tipo</th><th>Estructura</th><th>RM</th><th class="num">Tiempo</th></tr></thead><tbody>' + C.munich.map(function (m) { return '<tr><td><b>' + esc(m.nombre) + '</b></td><td>' + m.tipo + '</td><td>' + m.rm + '</td><td class="num">' + m.tiempo + '</td></tr>'; }).join('') + '</tbody></table></div></section>' +
    '<section class="panel"><h2>Localización</h2><dl class="kv">' + C.localizacion.map(function (l) { return '<dt>' + esc(l.nombre) + '</dt><dd>' + esc(l.texto) + '</dd>'; }).join('') + '</dl><p class="small mut" style="margin-top:8px">Las letras a, b y c son las de la clasificación británica (BAMIC), que no está en los apuntes del tema.</p></section></div>' +
    '<section class="panel" style="margin-top:16px"><h2>Tiempos por grado</h2><p class="small mut">Cicatrización biológica ≠ vuelta al deporte funcional. El principal predictor de lesión es haberse lesionado antes el mismo músculo.</p><div class="scroll"><table><thead><tr><th>Grado</th><th>Músculo ejemplo</th><th>Cicatrización</th><th>Baja</th><th>Alarga la baja</th><th>Recidiva</th></tr></thead><tbody>' + C.recuperacionPorGrado.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? '' : '<b>') + esc(c) + (i ? '' : '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></section>';
}
function tFases(s) {
  var G = { cicatrizacion: cicatrizDe(s.id) };
  var bio = '<section class="panel rise"><h2>' + esc(s.cicatrizTitulo || (s.cicatrizacion ? 'Ligamentización del injerto' : 'Cicatrización muscular')) + '</h2><p class="small mut">' + esc(s.cicatrizNota || 'La biología marca el ritmo, no el dolor ni el calendario.') + '</p><div class="grid g3">' + G.cicatrizacion.map(function (c) { return '<div class="tone"><h3>' + esc(c.nombre) + ' · ' + esc(c.etiqueta || ('días ' + c.dias[0] + '-' + (c.dias[1] === 90 ? '90+' : c.dias[1]))) + '</h3><p class="small">' + esc(c.texto) + '</p><p class="small"><b>' + esc(c.clave) + '</b></p></div>'; }).join('') + '</div></section>';
  return bio + fasesDe(s.id).map(function (f) {
    return '<section class="panel fase rise" style="margin-top:16px"><h3><span class="big" style="font-size:28px">' + f.n + '</span>' + esc(f.nombre) + '<span class="pill">' + esc(f.tiempo) + '</span></h3><div class="cols">' +
      '<div><p class="lbl">Objetivos</p><ul class="clean">' + f.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' +
      '<div><p class="lbl">Contenidos</p><ul class="clean">' + f.contenidos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div>' +
      '<div><p class="lbl">Criterios para avanzar · dolor ' + esc(f.nrs) + '</p><ul class="clean">' + criteriosDe(s.id, f.n).map(function (c) { return '<li>' + esc(c.t) + (c.fuente ? ' <span class="mut small">(' + c.fuente + ')</span>' : '') + '</li>'; }).join('') + '</ul></div></div></section>';
  }).join('') + '<p class="small mut" style="margin-top:12px">La progresión se basa en criterios funcionales, no en días del calendario.</p>' + tVuelta();
}
/* panel transversal de vuelta al deporte (KB.vuelta, kb-rtp.js) */
function tBloque(b) {
  return '<section class="panel"' + (b.ancho ? ' style="grid-column:1/-1"' : '') + '><h2>' + esc(b.titulo) + '</h2>' +
    (b.cab ? '<div class="scroll"><table><thead><tr>' + b.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.filas.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? esc(c) : '<b>' + esc(c) + '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '') +
    (b.kv ? '<dl class="kv">' + b.kv.map(function (a) { return '<dt>' + esc(a[0]) + '</dt><dd>' + esc(a[1]) + '</dd>'; }).join('') + '</dl>' : '') +
    (b.li ? '<ul class="clean">' + b.li.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
    (b.nota ? '<p class="small mut">' + esc(b.nota) + '</p>' : '') + '</section>';
}
function tVuelta() {
  if (!KB.vuelta) return '';
  return '<h2 style="margin-top:28px">Vuelta al deporte</h2><p class="small mut">Común a todas las lesiones; los criterios comunes ya están sumados a la fase 4.</p><div class="grid g2">' + KB.vuelta.map(tBloque).join('') + '</div>';
}
/* ================= CARGA Y TESTS (tema 1) ================= */
function vCarga() {
  if (!KB.carga) return '<div class="empty">Sin contenido.</div>';
  function inp(n, l, u) { return '<div class="fld"><label for="c-' + n + '">' + l + (u ? ' (' + u + ')' : '') + '</label><input id="c-' + n + '" name="' + n + '" type="number" step="any" inputmode="decimal"></div>'; }
  function calc(id, tit, campos, nota) { return '<section class="panel" data-calc="' + id + '"><h2>' + tit + '</h2><div class="grid g2">' + campos + '</div><p class="calcout" aria-live="polite"><b>—</b></p>' + (nota ? '<p class="small mut">' + nota + '</p>' : '') + '</section>'; }
  return '<div class="title"><div><h1>Carga y tests</h1><p class="lead">Evaluación funcional, gestión de la carga y tiempos de recuperación. Común a todas las lesiones.</p></div></div>' +
    '<h2>Calculadoras</h2><div class="grid g2">' +
    calc('lsi', 'LSI', inp('af', 'Pierna lesionada') + inp('sa', 'Pierna sana'), 'Habitual ≥85 % (≥90 % tras LCA). Compara también con su valor de pretemporada.') +
    calc('ybal', 'Y-Balance', inp('ll', 'Longitud de la pierna', 'cm') + inp('a', 'Anterior', 'cm') + inp('pm', 'Posteromedial', 'cm') + inp('pl', 'Posterolateral', 'cm') + inp('a2', 'Anterior de la otra pierna', 'cm'), 'Alerta: CS <89 % o diferencia >4 cm (orientativo).') +
    calc('semana', 'Carga semanal', inp('ant', 'Semana anterior', 'UA') + inp('act', 'Esta semana', 'UA'), 'UA = RPE de la sesión × minutos. Objetivo: subir <10 % por semana.') +
    calc('acwr', 'Ratio agudo:crónico', inp('ag', 'Carga de los últimos 7 días', 'UA') + inp('cr', 'Carga de los últimos 28 días', 'UA'), '0,8-1,3 óptimo; ≥1,5 pico. Úsalo como alarma, no como objetivo.') +
    calc('rm', '1RM estimado (Brzycki)', inp('kg', 'Carga', 'kg') + inp('rep', 'Repeticiones hasta el fallo técnico'), '1RM = carga / (1,0278 − 0,0278 × repeticiones).') +
    '</div><div class="grid g2" style="margin-top:16px">' + KB.carga.map(tBloque).join('') + '</div>';
}
function calcCarga(box) {
  var v = {}; box.querySelectorAll('input').forEach(function (i) { v[i.name] = i.value === '' ? null : parseFloat(i.value); });
  var k = box.getAttribute('data-calc'), r = '—', f = function (x, d) { return (Math.round(x * Math.pow(10, d || 0)) / Math.pow(10, d || 0)).toLocaleString('es-ES'); };
  if (k === 'lsi' && v.af != null && v.sa) { var l = v.af / v.sa * 100; r = 'LSI ' + f(l, 1) + ' %' + (l < 85 ? ' · por debajo del 85 %' : ''); }
  if (k === 'ybal' && v.ll && v.a != null && v.pm != null && v.pl != null) { var cs = (v.a + v.pm + v.pl) / (3 * v.ll) * 100; r = 'CS ' + f(cs, 1) + ' %' + (cs < 89 ? ' · alerta' : '') + (v.a2 != null ? ' · diferencia anterior ' + f(Math.abs(v.a - v.a2), 1) + ' cm' + (Math.abs(v.a - v.a2) > 4 ? ' · alerta' : '') : ''); }
  if (k === 'semana' && v.ant && v.act != null) { var c = (v.act - v.ant) / v.ant * 100; r = (c >= 0 ? '+' : '') + f(c, 1) + ' %' + (c >= 10 ? ' · sube 10 % o más' : ''); }
  if (k === 'acwr' && v.ag != null && v.cr) { var w = v.ag / (v.cr / 4); r = 'ACWR ' + f(w, 2) + (w >= 1.5 ? ' · pico de carga' : w < 0.8 ? ' · carga baja' : w > 1.3 ? ' · por encima de 1,3' : ' · zona 0,8-1,3'); }
  if (k === 'rm' && v.kg && v.rep) { var d = 1.0278 - 0.0278 * v.rep; r = d > 0 ? '1RM ≈ ' + f(v.kg / d, 1) + ' kg' : '—'; }
  box.querySelector('.calcout').innerHTML = '<b>' + esc(r) + '</b>';
}
function exCard(e, extra) {
  var fs = e.f.map(function (n) { return '<span class="pill">F' + n + '</span>'; }).join('');
  var rx = e.f.map(function (n) { return e.rx && e.rx[n] ? '<div><b>F' + n + ':</b> ' + esc(rxTxt(e.rx[n])) + '</div>' : ''; }).join('');
  return '<article class="excard">' + videoTag(e) + '<div class="bd"><b>' + esc(e.n) + '</b>' + (e.en ? '<span class="small mut">' + esc(e.en) + '</span>' : '') +
    '<div class="meta"><span class="pill red">' + esc(KB.bloques[e.b] || e.b) + '</span>' + fs + '</div><div class="rx">' + rx + '</div>' +
    (e.cues ? '<p class="small">' + esc(e.cues) + '</p>' : '') + (e.caut ? '<p class="small"><b>Ojo:</b> ' + esc(e.caut) + '</p>' : '') + (extra || '') + '</div></article>';
}
function tEjEstructura(s) {
  var L = allEx().filter(function (e) { return (e.e || []).indexOf(s.id) >= 0 || (e.e || []).indexOf('*') >= 0; });
  return Object.keys(KB.bloques).map(function (b) {
    var xs = L.filter(function (e) { return e.b === b; }); if (!xs.length) return '';
    return '<section style="margin-bottom:22px"><h2 style="margin-bottom:10px">' + esc(KB.bloques[b]) + '</h2><div class="exgrid">' + xs.map(function (e) { return exCard(e); }).join('') + '</div></section>';
  }).join('');
}
function tCoad(s) {
  return '<p class="lead mut" style="margin-bottom:14px">Coadyuvantes al ejercicio, nunca sustitutos.</p><div class="grid g2">' + coadDe(s.id).map(function (c) { return '<section class="panel rise"><div class="ph"><h2>' + esc(c.n) + '</h2><span>' + (c.fases.length ? c.fases.map(function (n) { return '<span class="pill">F' + n + '</span>'; }).join(' ') : '<span class="pill">Médico</span>') + '</span></div><p>' + esc(c.texto) + '</p></section>'; }).join('') + '</div>';
}
function tEvidencia(s) {
  return '<div class="grid g2"><section class="panel"><h2>Lo que dicen las lecturas</h2><ul class="clean">' + s.evidencia.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section>' +
    '<section class="panel"><h2>Preguntas de la práctica</h2><ul class="clean">' + s.preguntas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section></div>' + (s.conceptos ? tConceptos(s) : tGeneral()) +
    '<section class="panel" style="margin-top:16px"><h2>Fuentes</h2><ul class="clean small">' + KB.fuentes.map(function (f) { return '<li>' + esc(f.cita) + '</li>'; }).join('') + '</ul></section>';
}
function tConceptos(s) {
  return '<div class="grid g2" style="margin-top:16px">' + s.conceptos.map(function (b) { return '<section class="panel"><h2>' + esc(b.titulo) + '</h2>' + (b.kv ? '<dl class="kv">' + b.kv.map(function (a) { return '<dt>' + esc(a[0]) + '</dt><dd>' + esc(a[1]) + '</dd>'; }).join('') + '</dl>' : '<ul class="clean">' + b.li.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>') + '</section>'; }).join('') + '</div>';
}
function tGeneral() {
  var G = KB.general;
  return '<div class="grid g2" style="margin-top:16px"><section class="panel"><h2>Tipos de activación</h2><dl class="kv">' + G.activaciones.map(function (a) { return '<dt>' + esc(a.nombre) + '</dt><dd>' + esc(a.texto) + ' <b>' + esc(a.cuando) + '</b> ' + esc(a.limite) + '</dd>'; }).join('') + '</dl></section>' +
    '<section class="panel"><h2>Cómo elegir los ejercicios</h2><dl class="kv">' + G.seleccion.map(function (a) { return '<dt>' + esc(a[0]) + '</dt><dd>' + esc(a[1]) + '</dd>'; }).join('') + '</dl></section>' +
    '<section class="panel"><h2>Tipos de lesión muscular</h2><p>' + esc(G.definicion) + '</p><dl class="kv">' + G.tipos.map(function (a) { return '<dt>' + esc(a[0]) + '</dt><dd>' + esc(a[1]) + '</dd>'; }).join('') + '</dl></section>' +
    '<section class="panel"><h2>Puntos clave</h2><ul class="clean">' + G.puntosClave.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></section></div>';
}
function tApuntes(s) {
  var N = (DB.notes[s.id] || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
  return '<div class="grid g2"><section class="panel"><h2>Añadir apunte</h2><form data-form="nota" data-id="' + s.id + '" class="form"><div class="fld wide"><label for="nt">Título</label><input id="nt" name="titulo" required placeholder="Ej.: Criterios del club médico para el alta"></div><div class="fld wide"><label for="nx">Texto</label><textarea id="nx" name="texto" required placeholder="Pega aquí tus apuntes, ideas o lo que te diga el médico."></textarea></div><div class="actions"><button class="btn primary">Guardar apunte</button></div></form></section>' +
    '<section class="panel"><h2>Mis apuntes (' + N.length + ')</h2>' + (N.length ? N.map(function (n) { return '<article style="padding:10px 0;border-bottom:1px solid var(--line)"><div class="ph" style="margin:0"><h3>' + esc(n.titulo) + '</h3><span class="small mut">' + fmt(n.fecha) + ' <button class="btn sm ghost" data-act="delnota" data-s="' + s.id + '" data-id="' + n.id + '">Borrar</button></span></div><p class="note">' + esc(n.texto) + '</p></article>'; }).join('') : '<div class="empty">Aún no hay apuntes tuyos de ' + esc(s.nombre.toLowerCase()) + '.</div>') + '</section></div>';
}

/* ================= JUGADORES ================= */
function vJugadores() {
  var P = DB.players.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
  return '<div class="title"><div><h1>Jugadores</h1><p class="lead">' + (P.length ? P.length + ' jugadores dados de alta aquí · ' + activas().length + ' en readaptación.' : 'Da de alta al jugador lesionado. Usa el mismo nombre que en ACCESOS de Mateo QP para que el programa le salga en su app.') + '</p></div></div>' +
    '<div class="grid g2"><section class="panel"><h2>Lista</h2>' + (P.length ? P.map(function (p) {
      var L = DB.injuries.filter(function (i) { return i.playerId === p.id; }), a = L.filter(function (i) { return i.estado !== 'alta'; })[0];
      return '<a class="prow" href="#/jugador/' + p.id + '">' + av(p) + '<div class="who"><b>' + esc(p.nombre) + '</b><span>' + esc([p.equipo, p.posicion].filter(Boolean).join(' · ')) + (L.length ? ' · ' + L.length + (L.length === 1 ? ' lesión' : ' lesiones') : '') + '</span></div>' + (a ? '<span class="pill red">Fase ' + faseActual(a) + '</span>' : '<span class="pill">Disponible</span>') + '</a>';
    }).join('') : '<div class="empty">Sin jugadores todavía.</div>') + '</section>' +
    '<section class="panel"><h2>Nuevo jugador</h2>' + formJugador({}) + '</section></div>';
}
function formJugador(p) {
  return '<form data-form="jugador" data-id="' + esc(p.id || '') + '" class="form">' +
    '<div class="fld"><label for="pn">Nombre</label><input id="pn" name="nombre" required value="' + esc(p.nombre) + '"></div>' +
    '<div class="fld"><label for="pa">Nombre en Mateo QP</label><input id="pa" name="alias" value="' + esc(p.alias) + '" placeholder="Como en ACCESOS"><small>Si no coincide, la app no le enseña el programa.</small></div>' +
    '<div class="fld"><label for="pe">Equipo</label><select id="pe" name="equipo">' + opt('Juvenil', 'Juvenil', p.equipo) + opt('Regional', 'Regional', p.equipo) + '</select></div>' +
    '<div class="fld"><label for="pp">Posición</label><select id="pp" name="posicion">' + ['', 'Portero', 'Central', 'Lateral', 'Mediocentro', 'Interior', 'Extremo', 'Delantero'].map(function (x) { return opt(x, x || '—', p.posicion); }).join('') + '</select></div>' +
    '<div class="fld"><label for="py">Año de nacimiento</label><input id="py" name="nacimiento" type="number" min="1970" max="2020" value="' + esc(p.nacimiento) + '"></div>' +
    '<div class="fld"><label for="pd">Pierna dominante</label><select id="pd" name="dominante">' + opt('derecha', 'Derecha', p.dominante) + opt('izquierda', 'Izquierda', p.dominante) + opt('ambas', 'Ambas', p.dominante) + '</select></div>' +
    '<div class="fld wide"><label for="pnotas">Notas (historial, otras lesiones, contexto)</label><textarea id="pnotas" name="notas">' + esc(p.notas) + '</textarea></div>' +
    '<div class="actions"><button class="btn primary">' + (p.id ? 'Guardar cambios' : 'Añadir jugador') + '</button></div></form>';
}
function vJugador(id) {
  var p = player(id); if (!p) return '<div class="empty">No encuentro al jugador. <a href="#/jugadores">Volver</a></div>';
  var L = DB.injuries.filter(function (i) { return i.playerId === id; }).sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
  return '<div class="crumbs"><a href="#/jugadores">Jugadores</a> › ' + esc(p.nombre) + '</div><div class="title"><div style="display:flex;gap:14px;align-items:center">' + av(p) + '<div><h1>' + esc(p.nombre) + '</h1><p class="lead">' + esc([p.equipo, p.posicion, p.dominante ? 'pierna ' + p.dominante : '', p.alias ? 'en la app: ' + p.alias : 'sin nombre de la app'].filter(Boolean).join(' · ')) + '</p></div></div><div class="actions"><a class="btn primary" href="#/lesion?p=' + id + '">Nueva lesión</a></div></div>' +
    '<div class="grid g2"><section class="panel"><h2>Lesiones</h2>' + (L.length ? '<div class="scroll"><table><thead><tr><th>Fecha</th><th>Lesión</th><th>Estado</th><th></th></tr></thead><tbody>' + L.map(function (i) { return '<tr><td>' + fmt(i.fecha) + '</td><td>' + esc(musculoN(i) + ' ' + (i.lado || '')) + '<br><span class="small mut">' + esc(gradoN(i)) + '</span></td><td>' + (i.estado === 'alta' ? '<span class="pill ok">Alta ' + fmt(i.alta) + '</span>' : '<span class="pill red">Fase ' + faseActual(i) + '</span>') + '</td><td><a class="btn sm" href="#/programa/' + i.id + '">Abrir</a></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty">Sin lesiones registradas.</div>') + '</section>' +
    '<section class="panel"><h2>Datos</h2>' + formJugador(p) + '<div class="actions" style="margin-top:12px"><button class="btn sm ghost" data-act="deljug" data-id="' + id + '">Borrar jugador y sus lesiones</button></div></section></div>';
}

/* ================= NUEVA LESIÓN ================= */
function vNuevaLesion(q) {
  var est = struct(q.e || 'isquiosurales'); if (!est || est.estado !== 'completo') est = struct('isquiosurales');
  var P = DB.players.slice().sort(function (a, b) { return a.nombre.localeCompare(b.nombre); });
  var listas = allStructs().filter(function (s) { return s.estado === 'completo'; });
  return '<div class="crumbs"><a href="#/">Cuerpo</a> › Nueva lesión</div><div class="title"><div><h1>Nueva lesión</h1><p class="lead">Con estos datos calculo la periodización: fases, sesiones y calendario. Luego lo puedes cambiar todo.</p></div></div>' +
    '<form data-form="lesion" class="grid g2"><section class="panel"><h2>Jugador</h2><div class="form">' +
    '<div class="fld wide"><label for="lj">Jugador</label><select id="lj" name="playerId">' + opt('__nuevo', '+ Jugador nuevo…', P.length ? q.p : '__nuevo') + P.map(function (p) { return opt(p.id, p.nombre, q.p); }).join('') + '</select></div>' +
    '<div class="fld"><label for="ljn">Nombre (si es nuevo)</label><input id="ljn" name="nuevoNombre"></div>' +
    '<div class="fld"><label for="lja">Nombre en Mateo QP</label><input id="lja" name="nuevoAlias" placeholder="Como en ACCESOS"></div>' +
    '<div class="fld"><label for="lje">Equipo</label><select id="lje" name="nuevoEquipo">' + opt('Juvenil', 'Juvenil') + opt('Regional', 'Regional') + '</select></div>' +
    '<div class="fld wide"><span class="lbl">Días que puede entrenar</span><div class="checks">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<label><input type="checkbox" name="dias" value="' + d + '"' + (d >= 1 && d <= 5 ? ' checked' : '') + '>' + DIAS[d].slice(0, 3) + '</label>'; }).join('') + '</div><small>En las fases 1 y 2 conviene casi a diario (Heiderscheit: 5-7 días).</small></div>' +
    '<div class="fld"><label for="lpd">Día de partido de su equipo</label><select id="lpd" name="partido">' + opt('', 'Ninguno') + [6, 0, 5].map(function (d) { return opt(d, DIAS[d], ''); }).join('') + '</select></div>' +
    '</div></section>' +
    '<section class="panel"><h2>Lesión</h2><div class="form">' +
    '<div class="fld"><label for="le">Estructura</label><select id="le" name="estructura">' + listas.map(function (s) { return opt(s.id, s.nombre, est.id); }).join('') + '</select></div>' +
    '<div class="fld"><label for="lm">' + esc(est.etiquetaParte || 'Músculo') + '</label><select id="lm" name="musculo">' + est.musculos.map(function (m) { return opt(m.id, m.n, 'bflh'); }).join('') + '</select></div>' +
    '<div class="fld"><label for="ll">Lado</label><select id="ll" name="lado">' + opt('derecho', 'Derecho', q.lado) + opt('izquierdo', 'Izquierdo', q.lado) + '</select></div>' +
    '<div class="fld"><label for="lf">Fecha de la lesión</label><input id="lf" name="fecha" type="date" required value="' + esc(q.fecha || todayISO()) + '" max="' + todayISO() + '"></div>' +
    '<div class="fld"><label for="lmec">Mecanismo</label><select id="lmec" name="mecanismo">' + est.mecanismos.map(function (m) { return opt(m.id, m.n, 'sprint'); }).join('') + '</select></div>' +
    (est.tipos ? '<div class="fld"><label for="ltp">' + esc(est.etiquetaTipo || 'Tipo de lesión') + '</label><select id="ltp" name="tipo">' + est.tipos.map(function (t) { return opt(t.id, t.nombre, q.tipo); }).join('') + '</select><small>' + esc(est.tipos[0].texto || '') + '</small></div><input type="hidden" name="sistema" value="tipo">' : '<div class="fld"><label for="lsis">Clasificación</label><select id="lsis" name="sistema" data-act="sistema">' + opt('clinica', 'Grado clínico (I, II, III)', q.munich ? 'munich' : 'clinica') + opt('munich', 'Consenso de Múnich', q.munich ? 'munich' : '') + '</select></div>' +
    '<div class="fld" id="f-grado"><label for="lg">Grado</label><select id="lg" name="grado">' + KB.clasificaciones.clinica.map(function (g) { return opt(g.id, g.nombre, q.grado || 'II'); }).join('') + '</select></div>' +
    '<div class="fld" id="f-munich"' + (q.munich ? '' : ' hidden') + '><label for="lmu">Tipo (Múnich)</label><select id="lmu" name="munich">' + KB.clasificaciones.munich.map(function (g) { return opt(g.id, g.nombre, q.munich || '3a'); }).join('') + '</select></div>') +
    '<div class="fld"><label for="lloc">' + esc(est.etiquetaLoc || 'Localización') + '</label><select id="lloc" name="localizacion">' + localizDe(est.id).map(function (g) { return opt(g.id, g.nombre, 'miofascial'); }).join('') + '</select></div>' +
    '<div class="fld"><span class="lbl">Antecedentes</span><div class="checks"><label><input type="checkbox" name="previa" value="1">Lesión previa de la misma estructura</label></div></div>' +
    '<div class="fld wide"><label for="ln">Diagnóstico e informe médico</label><textarea id="ln" name="notas" placeholder="Ecografía, RM, longitud de la lesión, dolor a la palpación, lo que diga el médico…">' + esc(q.notas || '') + '</textarea></div>' +
    '</div><div class="actions" style="margin-top:14px"><button class="btn primary">Crear periodización</button></div></section></form>';
}

/* ================= PROGRAMA ================= */
function vPrograma(id, tab) {
  var inj = injury(id); if (!inj) return '<div class="empty">No encuentro esa lesión. <a href="#/">Volver</a></div>';
  var p = player(inj.playerId) || { nombre: '?' }, n = faseActual(inj), F = fasesFechas(inj), f = F[n - 1], K = fasesDe(inj.estructura)[n - 1];
  var crit = criteriosEstado(inj, n), faltan = crit.filter(function (c) { return !c.ok; }).length, rts = rtsFecha(inj), hoy = todayISO();
  var finding = inj.estado === 'alta' ? 'Alta el ' + fmt(inj.alta, true) + '.' :
    (hoy > addDays(inj.plan.inicio, 0) && f && f.fin === hoy && faltan ? '<b>La fase ' + n + ' debía haber acabado:</b> faltan ' + faltan + ' criterios, sigue en ella hasta cumplirlos.' :
      faltan ? 'Faltan <b>' + faltan + ' de ' + crit.length + ' criterios</b> para pasar a ' + (n < 4 ? fasesDe(inj.estructura)[n].corto.replace(/^\S/, function (c) { return c.toLowerCase(); }) : 'el alta') + '.' : '<b>Cumple todos los criterios</b> de la fase ' + n + ': puede pasar a ' + (n < 4 ? fasesDe(inj.estructura)[n].corto.replace(/^\S/, function (c) { return c.toLowerCase(); }) : 'el alta') + '.');
  var T = [['plan', 'Periodización'], ['sesiones', 'Sesiones'], ['calendario', 'Calendario'], ['evaluacion', 'Evaluaciones y criterios'], ['exportar', 'Enviar a la app']];
  var h = '<div class="crumbs"><a href="#/jugador/' + p.id + '">' + esc(p.nombre) + '</a> › ' + esc(musculoN(inj)) + '</div>' +
    '<div class="title"><div style="display:flex;gap:14px;align-items:center">' + av(p) + '<div><h1>' + esc(p.nombre) + ' · ' + esc(minus1(musculoN(inj))) + ' ' + esc(inj.lado) + '</h1><p class="lead">' + esc(gradoN(inj)) + ' · ' + esc(inj.mecanismo) + ' · lesión el ' + fmt(inj.fecha, true) + '. ' + finding + '</p></div></div>' +
    '<div class="actions"><a class="btn" href="#/ver/' + id + '">Vista del jugador</a><a class="btn primary" href="#/programa/' + id + '/evaluacion">Registrar evaluación</a></div></div>';
  h += '<div class="panel" style="margin-bottom:16px"><div class="kpis"><div><div class="k">Día ' + diaLesion(inj) + '</div><div class="l">desde la lesión</div></div><div><div class="k">Fase ' + (inj.estado === 'alta' ? '—' : n + ' · ' + esc(K.corto)) + '</div><div class="l">' + (f ? fmt(f.inicio) + ' → ' + fmt(f.fin) : '') + '</div></div><div><div class="k">' + fmt(rts) + '</div><div class="l">vuelta estimada (' + diffDays(inj.fecha, rts) + ' días)</div></div><div><div class="k">' + (hoySes(inj) ? esc(hoySes(inj).k) : 'Descanso') + '</div><div class="l">' + (hoySes(inj) ? 'hoy: ' + esc(hoySes(inj).n.toLowerCase()) : 'hoy') + '</div></div></div>' + timeline(inj) + '</div>';
  h += '<nav class="tabs" role="tablist">' + T.map(function (t) { return '<a role="tab" href="#/programa/' + id + '/' + t[0] + '" aria-selected="' + (t[0] === tab) + '">' + t[1] + '</a>'; }).join('') + '</nav>';
  if (tab === 'sesiones') h += tSesiones(inj);
  else if (tab === 'calendario') h += tCalendario(inj);
  else if (tab === 'evaluacion') h += tEvaluacion(inj);
  else if (tab === 'exportar') h += tExportar(inj);
  else h += tPlan(inj);
  return h;
}
function timeline(inj) {
  var F = fasesFechas(inj), ini = inj.plan.inicio, fin = F[F.length - 1].fin, tot = diffDays(ini, fin) + 1, hoy = todayISO(), n = faseActual(inj);
  var segs = F.map(function (f) { var cls = inj.estado === 'alta' || f.n < n ? 'past' : f.n === n ? 'now' : ''; return '<div class="seg ' + cls + '" style="--w:' + f.dias + '"><b>' + f.n + ' · ' + esc(fasesDe(inj.estructura)[f.n - 1].corto) + '</b><span>' + fmt(f.inicio) + ' · ' + f.dias + ' d</span></div>'; }).join('');
  var pos = hoy >= ini && hoy <= fin ? '<div class="today" style="left:' + (diffDays(ini, hoy) + 0.5) / tot * 100 + '%" title="Hoy"></div>' : '';
  var bio = SX(inj.estructura).cicatrizBarra === false ? '' : cicatrizDe(inj.estructura).map(function (c, ci, CC) { var a = Math.max(0, c.dias[0] - 1), b = Math.min(tot, ci === CC.length - 1 ? tot : c.dias[1] - 1); return b > a ? '<div style="--w:' + (b - a) + '">' + c.nombre + '</div>' : ''; }).join('');
  return '<div class="tl" aria-label="Fases de la readaptación">' + segs + pos + '</div><div class="bio" aria-label="Fases de cicatrización">' + bio + '</div>';
}
function tPlan(inj) {
  var P = inj.plan, F = fasesFechas(inj), n = faseActual(inj);
  var exp = '<section class="panel"><h2>Cómo lo he calculado</h2><p>Base: ' + P.base[0] + '-' + P.base[1] + ' días (' + esc(gradoN(inj)) + ', apuntes de la asignatura) → media ' + Math.round((P.base[0] + P.base[1]) / 2) + ' días.</p>' +
    (P.factores.length ? '<ul class="clean">' + P.factores.map(function (x) { return '<li>' + esc(x.t) + ': ×' + String(x.f).replace('.', ',') + '</li>'; }).join('') + '</ul>' : '<p class="mut">Sin factores que alarguen la baja.</p>') +
    '<p style="margin-top:8px"><b>Total estimado: ' + P.total + ' días</b>, repartidos ' + fasesDe(inj.estructura).map(function (f) { return Math.round(f.peso * 100) + ' %'; }).join(' · ') + ' entre las cuatro fases, con mínimos por fase.</p><p class="small mut">Es una estimación: el jugador avanza cuando cumple los criterios. Si no los cumple, la fase se alarga sola y el resto se corre.</p>' +
    (inj.notas ? '<p class="lbl" style="margin-top:10px">Informe médico</p><p class="note">' + esc(inj.notas) + '</p>' : '') + '</section>';
  var fases = '<section class="panel"><h2>Duración de cada fase</h2><div class="scroll"><table class="edit"><thead><tr><th>Fase</th><th>Fechas</th><th class="num">Días</th></tr></thead><tbody>' + F.map(function (f, i) {
    var done = f.n < n || inj.estado === 'alta';
    return '<tr><td><b>' + f.n + ' · ' + esc(fasesDe(inj.estructura)[f.n - 1].nombre) + '</b>' + (f.n === n && inj.estado !== 'alta' ? ' <span class="pill red">ahora</span>' : '') + '</td><td>' + fmt(f.inicio) + ' → ' + fmt(f.fin) + '</td><td class="num" style="width:110px">' + (done ? f.dias : '<input type="number" min="1" max="200" value="' + P.fases[i].dias + '" data-fdias="' + i + '" aria-label="Días de la fase ' + f.n + '">') + '</td></tr>';
  }).join('') + '</tbody></table></div>' +
    '<div class="actions" style="margin-top:12px"><button class="btn" data-act="regen" data-id="' + inj.id + '">Recalcular desde la lesión</button><button class="btn ghost" data-act="dellesion" data-id="' + inj.id + '">Borrar esta lesión</button></div><p class="small mut" style="margin-top:6px">«Recalcular» rehace fases y sesiones con los datos de la lesión y borra tus cambios en las sesiones.</p></section>';
  var K = fasesDe(inj.estructura)[n - 1];
  var obj = inj.estado === 'alta' ? '' : '<section class="panel" style="grid-column:1/-1"><h2>Fase ' + n + ' · ' + esc(K.nombre) + '</h2><div class="grid g3"><div><p class="lbl">Objetivos</p><ul class="clean">' + K.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div><div><p class="lbl">Contenidos</p><ul class="clean">' + K.contenidos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></div><div><p class="lbl">Coadyuvantes de esta fase</p><ul class="clean">' + coadDe(inj.estructura).filter(function (c) { return c.fases.indexOf(n) >= 0; }).map(function (c) { return '<li><b>' + esc(c.n) + '.</b> ' + esc(c.texto) + '</li>'; }).join('') + '</ul></div></div></section>';
  return '<div class="grid g2">' + exp + fases + obj + '</div>';
}
function tSesiones(inj) {
  var P = inj.plan, n = faseActual(inj);
  return fasesDe(inj.estructura).map(function (f) {
    var keys = Object.keys(P.sesiones).filter(function (k) { return P.sesiones[k].fase === f.n; });
    var pool = allEx().filter(function (e) { return e.f.indexOf(f.n) >= 0 && ((e.e || []).indexOf(inj.estructura) >= 0 || (e.e || []).indexOf('*') >= 0); });
    return '<section class="panel" style="margin-bottom:16px"' + (f.n === n ? ' id="fase-actual"' : '') + '><div class="ph"><h2>Fase ' + f.n + ' · ' + esc(f.corto) + (f.n === n && inj.estado !== 'alta' ? ' <span class="pill red">ahora</span>' : '') + '</h2><button class="btn sm" data-act="addses" data-id="' + inj.id + '" data-f="' + f.n + '">Añadir sesión</button></div>' +
      keys.map(function (k) {
        var s = P.sesiones[k];
        return '<div style="margin-bottom:18px"><div class="actions" style="margin-bottom:6px"><b style="font-family:var(--f-disp);font-size:17px">' + esc(s.k) + '</b><input style="max-width:340px" value="' + esc(s.n) + '" data-sesn="' + k + '" aria-label="Nombre de la sesión ' + esc(s.k) + '"><button class="btn sm ghost" data-act="delses" data-id="' + inj.id + '" data-k="' + k + '">Quitar sesión</button></div>' +
          '<div class="scroll"><table class="edit"><thead><tr><th>Ejercicio</th><th>Series</th><th>Reps / tiempo</th><th>RPE inicio-final</th><th>Tempo</th><th>Descanso</th><th>Indicaciones</th><th></th></tr></thead><tbody>' +
          s.items.map(function (it, i) {
            var e = ex(it.ex) || { n: it.ex };
            var cell = function (fld, val, w) { return '<td><input value="' + esc(val) + '" data-it="' + k + '|' + i + '|' + fld + '" style="width:' + w + 'px" aria-label="' + fld + ' de ' + esc(e.n) + '"></td>'; };
            return '<tr><td class="exn"><b>' + esc(e.n) + '</b>' + (e.v ? ' <span class="pill">vídeo</span>' : '') + '</td>' + cell('s', it.s, 60) + cell('r', it.r, 120) + cell('rpe', it.rpe ? it.rpe.join('-') : '', 80) + cell('t', it.t, 80) + cell('d', it.d, 80) + cell('x', it.x, 260) +
              '<td style="white-space:nowrap"><button class="btn sm ghost" data-act="mv" data-k="' + k + '" data-i="' + i + '" data-d="-1" aria-label="Subir">↑</button><button class="btn sm ghost" data-act="mv" data-k="' + k + '" data-i="' + i + '" data-d="1" aria-label="Bajar">↓</button><button class="btn sm ghost" data-act="delit" data-k="' + k + '" data-i="' + i + '" aria-label="Quitar ' + esc(e.n) + '">✕</button></td></tr>';
          }).join('') + '</tbody></table></div>' +
          '<div class="actions" style="margin-top:6px"><select data-addsel="' + k + '" aria-label="Ejercicio para añadir a ' + esc(s.k) + '" style="max-width:380px">' + pool.map(function (e) { return opt(e.id, (KB.bloques[e.b] ? KB.bloques[e.b].split(' ')[0] + ' · ' : '') + e.n); }).join('') + '</select><button class="btn sm" data-act="addit" data-k="' + k + '">Añadir ejercicio</button></div></div>';
      }).join('') + (keys.length ? '' : '<div class="empty">Sin sesiones en esta fase.</div>') + '</section>';
  }).join('') + '<p class="small mut">Los cambios se guardan solos. El RPE sube semana a semana entre el valor de inicio y el final; en el sprint, la velocidad pasa del 60 % al 100 %.</p>';
}
function tCalendario(inj) {
  var P = inj.plan, F = fasesFechas(inj), ini = P.inicio, fin = F[F.length - 1].fin, hoy = todayISO();
  var cal = {}; calendario(inj).forEach(function (c) { cal[c.fecha] = c; });
  var start = addDays(ini, -((wd(ini) + 6) % 7)), rows = '';
  for (var d = start; d <= fin; d = addDays(d, 7)) {
    rows += '<tr>';
    for (var j = 0; j < 7; j++) {
      var x = addDays(d, j), c = cal[x];
      if (!c) { rows += '<td class="out"><div class="d"><span>' + parseISO(x).getDate() + '</span></div></td>'; continue; }
      var keys = Object.keys(P.sesiones).filter(function (k) { return P.sesiones[k].fase === c.fase; });
      rows += '<td class="f' + c.fase + (x === hoy ? ' hoy' : '') + '"><div class="d"><span>' + parseISO(x).getDate() + ' ' + MESES[parseISO(x).getMonth()] + '</span><span class="mut">F' + c.fase + '</span></div>' + (c.partido ? '<div class="match">Partido</div>' : '') +
        '<select data-cal="' + x + '" aria-label="Sesión del ' + fmt(x, true) + '">' + opt('', 'Descanso', c.ses) + keys.map(function (k) { return opt(k, P.sesiones[k].k + ' · ' + P.sesiones[k].n, c.ses); }).join('') + '</select></td>';
    }
    rows += '</tr>';
  }
  var dias = inj.dias || [];
  return '<section class="panel" style="margin-bottom:16px"><div class="ph"><h2>Días de entreno</h2><span class="small mut">Las sesiones de cada fase van rotando en estos días</span></div><div class="checks">' + [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<label><input type="checkbox" data-dia="' + d + '"' + (dias.indexOf(d) >= 0 ? ' checked' : '') + '>' + DIAS[d].slice(0, 3) + '</label>'; }).join('') + '</div></section>' +
    '<section class="panel"><div class="scroll"><table class="cal"><thead><tr>' + ['L', 'M', 'X', 'J', 'V', 'S', 'D'].map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table></div><p class="small mut" style="margin-top:8px">Cambia la sesión de cualquier día con su desplegable. La línea de arriba de cada día marca la fase (más oscura, más avanzada).</p></section>';
}
function tEvaluacion(inj) {
  var n = faseActual(inj), crit = criteriosEstado(inj, n), E = (inj.evals || []).slice().sort(function (a, b) { return a.fecha < b.fecha ? 1 : -1; });
  var faltan = crit.filter(function (c) { return !c.ok; }).length;
  var cl = inj.estado === 'alta' ? '<div class="empty">Ya tiene el alta.</div>' : '<ul class="crit">' + crit.map(function (c) {
    var st = c.auto === true ? '<span class="st ok" title="Cumple según la última evaluación">✓</span>' : c.auto === false && !c.man ? '<span class="st no" title="No cumple según la última evaluación">✕</span>' : c.ok ? '<span class="st ok">✓</span>' : '<span class="st">·</span>';
    return '<li>' + st + '<div style="flex:1">' + esc(c.c.t) + (c.auto != null ? '<div class="small mut">' + (c.auto ? 'Cumple con la última evaluación' : 'No cumple con la última evaluación') + '</div>' : '') + '</div><label class="small" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-chk="' + n + '|' + c.c.id + '"' + (c.man ? ' checked' : '') + '>Lo doy por bueno</label></li>';
  }).join('') + '</ul><div class="actions" style="margin-top:12px"><button class="btn ' + (faltan ? '' : 'primary') + '" data-act="pasar" data-id="' + inj.id + '"' + '>' + (n < 4 ? 'Pasar a la fase ' + (n + 1) + ' (' + fasesDe(inj.estructura)[n].corto.replace(/^\S/, function (c) { return c.toLowerCase(); }) + ') desde hoy' : 'Dar el alta hoy') + '</button>' + (faltan ? '<span class="small mut">Faltan ' + faltan + ' criterios: te pediré confirmación.</span>' : '') + '</div>';
  var form = '<form data-form="eval" data-id="' + inj.id + '" class="form"><div class="fld"><label for="ef">Fecha</label><input id="ef" type="date" name="fecha" value="' + todayISO() + '" max="' + todayISO() + '"></div>' +
    testsDe(inj.estructura).map(function (t) { return '<div class="fld"><label for="t-' + t.id + '">' + esc(t.n) + (t.u ? ' (' + t.u + ')' : '') + '</label>' + (t.tipo === 'sel' ? '<select id="t-' + t.id + '" name="' + t.id + '">' + opt('', '—') + t.op.map(function (o) { return opt(o, o); }).join('') + '</select>' : '<input id="t-' + t.id + '" name="' + t.id + '" type="number" step="any" min="' + t.min + '" max="' + t.max + '" inputmode="decimal">') + (t.ayuda ? '<small>' + esc(t.ayuda) + '</small>' : '') + '</div>'; }).join('') +
    '<div class="fld wide"><label for="en">Notas (respuesta a las 24 h, RPE de la sesión, sensaciones)</label><textarea id="en" name="notas" style="min-height:70px"></textarea></div><div class="actions"><button class="btn primary">Guardar evaluación</button></div></form>';
  var tabla = E.length ? '<div class="scroll"><table><thead><tr><th>Fecha</th>' + testsDe(inj.estructura).map(function (t) { return '<th class="num">' + esc(t.n.split(' (')[0]) + '</th>'; }).join('') + '<th>Notas</th><th></th></tr></thead><tbody>' + E.map(function (e) { return '<tr><td>' + fmt(e.fecha) + '</td>' + testsDe(inj.estructura).map(function (t) { return '<td class="num">' + (e[t.id] == null || e[t.id] === '' ? '<span class="mut">—</span>' : esc(e[t.id]) + (t.u && t.tipo === 'num' ? ' ' + t.u : '')) + '</td>'; }).join('') + '<td class="small">' + esc(e.notas || '') + '</td><td><button class="btn sm ghost" data-act="delev" data-id="' + inj.id + '" data-f="' + e.id + '" aria-label="Borrar evaluación del ' + fmt(e.fecha) + '">✕</button></td></tr>'; }).join('') + '</tbody></table></div>' : '<div class="empty">Sin evaluaciones. Mendiguchia las hacía al principio y al final de cada semana.</div>';
  return '<div class="grid g2"><section class="panel"><h2>Criterios de la fase ' + n + '</h2>' + cl + (UI.msg ? '<div class="toast">' + esc(UI.msg) + '</div>' : '') + '</section><section class="panel"><h2>Nueva evaluación</h2>' + form + '</section></div><section class="panel" style="margin-top:16px"><h2>Historial</h2>' + tabla + '</section>';
}
function tExportar(inj) {
  var p = player(inj.playerId) || {}, desde = UI.desde || todayISO(), X = exportar(inj, desde);
  var falta = !p.alias ? '<div class="toast err">Falta el nombre del jugador en Mateo QP (como en ACCESOS). <a href="#/jugador/' + p.id + '">Ponlo aquí</a>; si no, la app no le enseñará el programa.</div>' : '';
  var blk = function (tab, rows, txt) { return '<section class="panel" style="margin-bottom:14px"><div class="ph"><h2>' + tab + '</h2><span class="small mut">' + rows.length + ' filas</span></div><p class="small">' + txt + '</p><pre class="tsv">' + esc(tsv(rows)) + '</pre><div class="actions"><button class="btn sm dark" data-act="copiar" data-tab="' + tab + '">Copiar para pegar en la hoja</button><button class="btn sm" data-act="csv" data-tab="' + tab + '">Descargar .csv</button></div></section>'; };
  return '<div class="grid g2" style="margin-bottom:16px"><section class="panel"><h2>Cómo le llega al jugador</h2><ol class="clean"><li>Abre la hoja «Programas individuales · Mateo QP».</li><li>Pega cada bloque en la primera fila vacía de su pestaña (PROGRAMAS, ORGANIZACIÓN y JUGADORES).</li><li>El jugador lo verá en su app como un programa individual: cada día su sesión, serie a serie, y quedará en REGISTRO y en CARGA.</li></ol><p class="small mut">También me lo puedes pedir a mí y lo subo yo a la hoja.</p>' + falta + (UI.msg ? '<div class="toast">' + esc(UI.msg) + '</div>' : '') + '</section>' +
    '<section class="panel"><h2>Qué se envía</h2><p class="small mut">Las próximas 8 semanas (y la última pasada). Con la conexión puesta, se renueva sola cada semana.</p><div class="form"><div class="fld"><label for="xd">Desde</label><input id="xd" type="date" data-act="desde" value="' + desde + '"></div></div><p style="margin-top:10px"><b>' + X.sesiones + ' sesiones</b> (una por semana y tipo, con su RPE de esa semana) en <b>' + X.dias + ' días</b> de entreno.</p><div class="actions"><button class="btn" data-act="json" data-id="' + inj.id + '">Descargar el programa completo (.json)</button><a class="btn" href="#/ver/' + inj.id + '">Hoja para el jugador</a></div></section></div>' +
    blk('PROGRAMAS', X.PROGRAMAS, 'Los ejercicios de cada sesión. El vídeo sale si le pones enlace al ejercicio en «Ejercicios».') + blk('ORGANIZACIÓN', X['ORGANIZACIÓN'], 'Qué sesión toca cada día. «Organizar» en la hoja respeta estas sesiones y rellena el resto de columnas.') + blk('JUGADORES', X.JUGADORES, 'Si el jugador ya está en esta pestaña, cambia solo «Programa activo» y «Sesiones por semana».');
}

/* ================= VISTA DEL JUGADOR (imprimible) ================= */
function vVerJugador(id) {
  var inj = injury(id); if (!inj) return '<div class="empty">No encuentro esa lesión.</div>';
  var p = player(inj.playerId) || {}, hoy = todayISO(), sem = calendario(inj, hoy, addDays(hoy, 6)), n = faseActual(inj), K = fasesDe(inj.estructura)[n - 1];
  var cards = sem.filter(function (c) { return c.ses; }).map(function (c) {
    var s = inj.plan.sesiones[c.ses];
    return '<article class="sescard"><div class="ph"><h2>' + esc(fmt(c.fecha, true)) + ' · ' + esc(s.k + ' ' + s.n) + '</h2><span class="pill">Fase ' + c.fase + ' · semana ' + (c.semana + 1) + '</span></div><ol>' + s.items.map(function (it) {
      var e = ex(it.ex) || { n: it.ex }, r = rpeSemana(it, c.semana, c.semanas);
      return '<li><b>' + esc(e.n) + '</b> — ' + esc((it.s ? it.s + ' × ' : '') + it.r) + (r ? ' · RPE ' + esc(r) : '') + (it.t ? ' · tempo ' + esc(it.t) : '') + (e.id === 'sprint' ? ' · ' + sprintSemana(c.semana, c.semanas) + ' % de tu velocidad máxima' : '') + (it.x ? '<div class="small mut">' + esc(it.x) + '</div>' : '') + (e.caut ? '<div class="small">Ojo: ' + esc(e.caut) + '</div>' : '') + (e.v ? '<details class="noprint"><summary class="small">Ver vídeo</summary>' + vidTag(e, false) + '</details>' : '') + '</li>';
    }).join('') + '</ol></article>';
  }).join('');
  return '<div class="playerview"><div class="title"><div><h1>' + esc(p.nombre) + ' · tu readaptación</h1><p class="lead">Fase ' + n + ': ' + esc(K.nombre.toLowerCase()) + '. Si algo duele más de 3 sobre 10, para y avisa.</p></div><div class="actions noprint"><button class="btn dark" data-act="print">Imprimir</button><a class="btn" href="#/programa/' + id + '">Volver</a></div></div>' +
    '<section class="panel" style="margin-bottom:14px"><h2>Objetivos de esta fase</h2><ul class="clean">' + K.objetivos.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul></section>' +
    (cards || '<div class="empty">Esta semana no tienes sesiones.</div>') + '</div>';
}

/* ================= EJERCICIOS ================= */
function vEjercicios() {
  var L = allEx().filter(function (e) { return (!UI.exB || e.b === UI.exB) && (!UI.exF || e.f.indexOf(+UI.exF) >= 0) && (!UI.exQ || norm(e.n + ' ' + (e.en || '')).indexOf(norm(UI.exQ)) >= 0); });
  return '<div class="title"><div><h1>Ejercicios</h1><p class="lead">' + allEx().length + ' ejercicios, ' + allEx().filter(function (e) { return e.v; }).length + ' con vídeo. Añade los tuyos y ponles un enlace (YouTube, Drive) para que el jugador lo vea en la app.</p></div></div>' +
    '<section class="panel" style="margin-bottom:16px"><div class="form"><div class="fld"><label for="fq">Buscar</label><input id="fq" type="search" data-exf="exQ" value="' + esc(UI.exQ) + '"></div><div class="fld"><label for="fb">Bloque</label><select id="fb" data-exf="exB">' + opt('', 'Todos', UI.exB) + Object.keys(KB.bloques).map(function (b) { return opt(b, KB.bloques[b], UI.exB); }).join('') + '</select></div><div class="fld"><label for="ff">Fase</label><select id="ff" data-exf="exF">' + opt('', 'Todas', UI.exF) + KB.fases.map(function (f) { return opt(f.n, f.n + ' · ' + f.corto, UI.exF); }).join('') + '</select></div></div></section>' +
    '<div class="exgrid" style="margin-bottom:24px">' + (L.length ? L.map(function (e) { return exCard(e, '<div class="fld" style="margin-top:4px"><label for="u-' + e.id + '" class="small">Enlace del vídeo para la app</label><input id="u-' + e.id + '" data-exurl="' + e.id + '" value="' + esc(e.url) + '" placeholder="https://…"></div>' + (e.custom ? '<button class="btn sm ghost" data-act="delex" data-id="' + e.id + '">Borrar ejercicio</button>' : '')); }).join('') : '<div class="empty">Ningún ejercicio con esos filtros.</div>') + '</div>' +
    '<section class="panel"><h2>Nuevo ejercicio</h2><form data-form="ejercicio" class="form">' +
    '<div class="fld"><label for="xn">Nombre</label><input id="xn" name="n" required></div>' +
    '<div class="fld"><label for="xb">Bloque</label><select id="xb" name="b">' + Object.keys(KB.bloques).map(function (b) { return opt(b, KB.bloques[b]); }).join('') + '</select></div>' +
    '<div class="fld"><label for="xa">Activación</label><select id="xa" name="a">' + KB.general.activaciones.map(function (a) { return opt(a.id, a.nombre); }).join('') + '</select></div>' +
    '<div class="fld"><label for="xe">Estructura</label><select id="xe" name="e">' + opt('*', 'Cualquiera') + allStructs().map(function (s) { return opt(s.id, s.nombre, 'isquiosurales'); }).join('') + '</select></div>' +
    '<div class="fld wide"><span class="lbl">Fases</span><div class="checks">' + KB.fases.map(function (f) { return '<label><input type="checkbox" name="f" value="' + f.n + '">' + f.n + ' · ' + f.corto + '</label>'; }).join('') + '</div></div>' +
    '<div class="fld"><label for="xs">Series</label><input id="xs" name="s" value="3"></div><div class="fld"><label for="xr">Reps o tiempo</label><input id="xr" name="r" value="8"></div><div class="fld"><label for="xrpe">RPE inicio-final</label><input id="xrpe" name="rpe" placeholder="6-8"></div>' +
    '<div class="fld"><label for="xu">Enlace del vídeo</label><input id="xu" name="url" placeholder="https://…"></div>' +
    '<div class="fld wide"><label for="xc">Cómo se hace</label><textarea id="xc" name="cues" style="min-height:70px"></textarea></div><div class="fld wide"><label for="xo">Ojo con</label><input id="xo" name="caut"></div>' +
    '<div class="actions"><button class="btn primary">Añadir ejercicio</button></div></form></section>';
}

/* ================= COPIA DE SEGURIDAD ================= */
function vDatos() {
  return '<div class="title"><div><h1>Copia de seguridad</h1><p class="lead">Todo se guarda en este navegador: ' + DB.players.length + ' jugadores, ' + DB.injuries.length + ' lesiones, ' + Object.keys(DB.notes).reduce(function (s, k) { return s + DB.notes[k].length; }, 0) + ' apuntes y ' + DB.customEx.length + ' ejercicios tuyos. Descarga una copia de vez en cuando.</p></div></div>' +
    '<div class="grid g3"><section class="panel"><h2>Descargar</h2><p>Un archivo con todo para guardarlo o pasarlo a otro ordenador.</p><button class="btn primary" data-act="backup">Descargar copia (.json)</button></section>' +
    '<section class="panel"><h2>Recuperar</h2><p>Sustituye lo de este navegador por una copia.</p><label class="btn" for="imp">Elegir archivo…</label><input id="imp" type="file" accept=".json,application/json" data-act="import" hidden>' + (UI.msg ? '<div class="toast">' + esc(UI.msg) + '</div>' : '') + '</section>' +
    '<section class="panel"><h2>Nueva estructura</h2><form data-form="estructura" class="form"><div class="fld wide"><label for="sn">Nombre</label><input id="sn" name="nombre" required placeholder="Ej.: Psoas ilíaco"></div><div class="fld wide"><label for="sa">Otros nombres (separados por comas)</label><input id="sa" name="alias"></div><div class="actions"><button class="btn">Crear</button></div></form><p class="small mut" style="margin-top:8px">Quedará como pendiente y podrás escribir apuntes en ella.</p></section></div>';
}

/* ================= EVENTOS ================= */
function capZona(e) { var z = e.target.closest && e.target.closest('.zona'), c = document.getElementById('bodycap'); if (!c) return; if (z) { var t = z.getAttribute('data-zona').split(' · '); c.innerHTML = esc(t[0]) + ' <span>' + esc(t.slice(1).join(' · ')) + '</span>'; } }
document.addEventListener('mouseover', capZona); document.addEventListener('focusin', capZona);
function lesionActual() { var m = location.hash.match(/#\/programa\/([^/?]+)/); return m ? injury(m[1]) : null; }
document.addEventListener('input', function (e) {
  var t = e.target, a = t.getAttribute('data-act');
  if (a === 'buscar') return pintaSug(t.value);
  var cb = t.closest && t.closest('[data-calc]'); if (cb) return calcCarga(cb);
  var exf = t.getAttribute('data-exf'); if (exf && exf === 'exQ') { UI.exQ = t.value; var pos = t.selectionStart; rerender(); var q = document.getElementById('fq'); if (q) { q.focus(); q.setSelectionRange(pos, pos); } return; }
});
document.addEventListener('change', function (e) {
  var t = e.target, inj = lesionActual(), a = t.getAttribute('data-act');
  if (a === 'sistema') { document.getElementById('f-grado').hidden = t.value !== 'clinica'; document.getElementById('f-munich').hidden = t.value !== 'munich'; return; }
  if (t.name === 'estructura' && t.form && t.form.getAttribute('data-form') === 'lesion') { location.hash = '#/lesion?e=' + t.value; return; }
  if (a === 'desde') { UI.desde = t.value; return rerender(); }
  if (a === 'import') return importar(t.files[0]);
  var exf = t.getAttribute('data-exf'); if (exf && exf !== 'exQ') { UI[exf] = t.value; return rerender(); }
  var exu = t.getAttribute('data-exurl'); if (exu) { var c = DB.customEx.filter(function (x) { return x.id === exu; })[0]; if (c) c.url = t.value.trim(); else { DB.exEdits[exu] = Object.assign(DB.exEdits[exu] || {}, { url: t.value.trim() }); } save(); return; }
  if (!inj) return;
  var it = t.getAttribute('data-it');
  if (it) { var p = it.split('|'), item = inj.plan.sesiones[p[0]].items[+p[1]], v = t.value.trim(); if (p[2] === 'rpe') { var m = v.match(/(\d+(?:[.,]\d+)?)\s*(?:[-–→a]\s*(\d+(?:[.,]\d+)?))?/); item.rpe = m ? [+m[1].replace(',', '.'), +(m[2] || m[1]).replace(',', '.')] : null; } else item[p[2]] = p[2] === 's' && /^\d+$/.test(v) ? +v : v; save(); return; }
  var sn = t.getAttribute('data-sesn'); if (sn) { inj.plan.sesiones[sn].n = t.value.trim() || inj.plan.sesiones[sn].n; save(); return; }
  var fd = t.getAttribute('data-fdias'); if (fd != null) { var dv = Math.max(1, Math.round(+t.value || 1)); inj.plan.fases[+fd].dias = dv; inj.plan.total = inj.plan.fases.reduce(function (s, f) { return s + f.dias; }, 0); save(); return rerender(); }
  var cd = t.getAttribute('data-cal'); if (cd) { inj.plan.override[cd] = t.value; save(); return; }
  var di = t.getAttribute('data-dia'); if (di != null) { var D = inj.dias || []; di = +di; if (t.checked) { if (D.indexOf(di) < 0) D.push(di); } else D = D.filter(function (x) { return x !== di; }); inj.dias = D; save(); return rerender(); }
  var ck = t.getAttribute('data-chk'); if (ck) { var q2 = ck.split('|'); inj.checks = inj.checks || {}; inj.checks[q2[0]] = inj.checks[q2[0]] || {}; inj.checks[q2[0]][q2[1]] = t.checked; save(); return rerender(); }
});
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]'); if (!b || b.tagName === 'INPUT' || b.tagName === 'SELECT') return;
  var a = b.getAttribute('data-act'), inj = lesionActual() || injury(b.getAttribute('data-id'));
  if (a === 'play') { UI.play[b.getAttribute('data-id')] = 1; var card = b.parentNode; b.outerHTML = videoTag(ex(b.getAttribute('data-id')), true); return; }
  if (a === 'print') return window.print();
  if (a === 'backup') return descargar('readaptacion-mateoqp-' + todayISO() + '.json', JSON.stringify(DB, null, 1), 'application/json');
  if (a === 'delnota') { var sid = b.getAttribute('data-s'); if (!confirm('¿Borrar este apunte?')) return; DB.notes[sid] = (DB.notes[sid] || []).filter(function (n) { return n.id !== b.getAttribute('data-id'); }); save(); return rerender(); }
  if (a === 'delex') { if (!confirm('¿Borrar este ejercicio tuyo?')) return; DB.customEx = DB.customEx.filter(function (x) { return x.id !== b.getAttribute('data-id'); }); save(); return rerender(); }
  if (a === 'deljug') { var pid = b.getAttribute('data-id'); if (!confirm('¿Borrar al jugador y todas sus lesiones de esta web? No se puede deshacer (salvo con una copia de seguridad).')) return; DB.players = DB.players.filter(function (p) { return p.id !== pid; }); DB.injuries = DB.injuries.filter(function (i) { return i.playerId !== pid; }); save(); location.hash = '#/jugadores'; return; }
  if (!inj) return;
  if (a === 'dellesion') { if (!confirm('¿Borrar esta lesión con su programa y evaluaciones?')) return; DB.injuries = DB.injuries.filter(function (i) { return i.id !== inj.id; }); save(); location.hash = '#/jugador/' + inj.playerId; return; }
  if (a === 'regen') { if (!confirm('Se rehacen fases y sesiones y se pierden tus cambios en ellas. ¿Seguir?')) return; inj.plan = generar(inj); inj.real = {}; inj.fase = 1; if (diaLesion(inj) > 0) { /* mantiene la fase en la que está por fechas */ } save(); return rerender(); }
  if (a === 'pasar') {
    var n = faseActual(inj), falt = criteriosEstado(inj, n).filter(function (c) { return !c.ok; }).length;
    if (falt && !confirm('Faltan ' + falt + ' criterios de la fase ' + n + '. ¿Pasar igualmente?')) return;
    pasarFase(inj, todayISO()); UI.msg = inj.estado === 'alta' ? (SX(inj.estructura).altaMsg || (inj.estructura === 'rodilla' ? 'Alta registrada. Mantén el programa neuromuscular preventivo al menos 2 veces por semana.' : 'Alta registrada. Mantén el Nordic 1-2 veces por semana.')) : 'Desde hoy está en la fase ' + inj.fase + '. Vuelve a enviar el programa a la app.'; save(); if(inj.estado==='alta'){if(raCfg().key)raSendClear(inj).catch(function(x){RA_SYNC.error=x.message;RA_SYNC.dirty=true});else{RA_SYNC.unsent=RA_SYNC.unsent||{};RA_SYNC.unsent[inj.id]=true;RA_SYNC.dirty=true;raPersistState()}} return rerender();
  }
  if (a === 'delev') { inj.evals = (inj.evals || []).filter(function (x) { return x.id !== b.getAttribute('data-f'); }); save(); return rerender(); }
  if (a === 'addses') { var f = +b.getAttribute('data-f'), L = 'ABCDEFGH', ks = Object.keys(inj.plan.sesiones).filter(function (k) { return inj.plan.sesiones[k].fase === f; }), k = 'F' + f + '-' + L[ks.length] + Date.now().toString(36).slice(-3); inj.plan.sesiones[k] = { fase: f, k: L[ks.length] || 'X', n: 'Sesión nueva', items: [] }; save(); return rerender(); }
  if (a === 'delses') { if (!confirm('¿Quitar esta sesión?')) return; delete inj.plan.sesiones[b.getAttribute('data-k')]; save(); return rerender(); }
  if (a === 'addit') { var key = b.getAttribute('data-k'), sel = document.querySelector('[data-addsel="' + key + '"]'), it = itemDe(sel.value, inj.plan.sesiones[key].fase, inj); if (it) inj.plan.sesiones[key].items.push(it); save(); return rerender(); }
  if (a === 'delit') { inj.plan.sesiones[b.getAttribute('data-k')].items.splice(+b.getAttribute('data-i'), 1); save(); return rerender(); }
  if (a === 'mv') { var arr = inj.plan.sesiones[b.getAttribute('data-k')].items, i = +b.getAttribute('data-i'), j = i + +b.getAttribute('data-d'); if (j < 0 || j >= arr.length) return; var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp; save(); return rerender(); }
  if (a === 'copiar' || a === 'csv') {
    var tab = b.getAttribute('data-tab'), rows = exportar(inj, UI.desde || todayISO())[tab], p = player(inj.playerId) || {};
    if (a === 'csv') return descargar(tab.toLowerCase() + '-' + norm(p.nombre).replace(/\s+/g, '-') + '.csv', csv(rows), 'text/csv;charset=utf-8');
    var txt = tsv(rows);
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { UI.msg = tab + ': copiado. Pégalo en la primera fila vacía de esa pestaña.'; rerender(); }, function () { UI.msg = 'No he podido copiar: usa «Descargar .csv».'; rerender(); });
  }
  if (a === 'json') { var pj = player(inj.playerId) || {}; return descargar('programa-' + norm(pj.nombre).replace(/\s+/g, '-') + '.json', JSON.stringify(programaJSON(inj), null, 1), 'application/json'); }
});
document.addEventListener('submit', function (e) {
  var f = e.target, kind = f.getAttribute('data-form'); if (!kind) return; e.preventDefault();
  var fd = new FormData(f), v = function (k) { return String(fd.get(k) || '').trim(); };
  if (kind === 'nota') { var sid = f.getAttribute('data-id'), nt={ id: uid('n'), titulo: v('titulo'), texto: v('texto'), fecha: todayISO() }; (DB.notes[sid] = DB.notes[sid] || []).push(nt); save(); raUpload(new Blob(['# '+nt.titulo+'\n\nEstructura: '+sid+' · '+nt.fecha+'\n\n'+nt.texto],{type:'text/markdown'}),'nota-'+sid+'-'+nt.id+'.md').catch(function(){}); return rerender(); }
  if (kind === 'jugador') {
    var id = f.getAttribute('data-id'), p = id ? player(id) : { id: uid('p') };
    ['nombre', 'alias', 'equipo', 'posicion', 'nacimiento', 'dominante', 'notas'].forEach(function (k) { p[k] = v(k); });
    if (!id) DB.players.push(p); save(); location.hash = '#/jugador/' + p.id; return rerender();
  }
  if (kind === 'lesion') {
    var pid = v('playerId');
    if (pid === '__nuevo') { if (!v('nuevoNombre')) { alert('Escribe el nombre del jugador nuevo.'); return; } var np = { id: uid('p'), nombre: v('nuevoNombre'), alias: v('nuevoAlias'), equipo: v('nuevoEquipo') }; DB.players.push(np); pid = np.id; }
    var dias = fd.getAll('dias').map(Number); if (!dias.length) { alert('Marca al menos un día de entreno.'); return; }
    var inj = { id: uid('l'), playerId: pid, estructura: v('estructura'), musculo: v('musculo'), lado: v('lado'), fecha: v('fecha'), mecanismo: v('mecanismo'), sistema: v('sistema'), tipo: v('tipo'), grado: v('grado'), munich: v('munich'), localizacion: v('localizacion'), previa: !!fd.get('previa'), notas: v('notas'), dias: dias, partido: v('partido') === '' ? null : +v('partido'), estado: 'activa', fase: 1, real: {}, evals: [], checks: {}, creada: todayISO() };
    inj.plan = generar(inj); inj.fase = faseSegunFecha(inj); DB.injuries.push(inj); RA_SYNC.pending = (RA_SYNC.pending || []).filter(function (x) { return !x.p || x.p.id !== pid; }); save(); RA_SYNC.dirty = true; setTimeout(function(){raPull().then(function(){return raAvailability(inj,'Lesionado')}).catch(function(x){RA_SYNC.error=x.message})},2500); location.hash = '#/programa/' + inj.id; return;
  }
  if (kind === 'eval') {
    var inj2 = injury(f.getAttribute('data-id')), ev = { id: uid('e'), fecha: v('fecha') || todayISO(), notas: v('notas') };
    testsDe(inj2.estructura).forEach(function (t) { var x = v(t.id); ev[t.id] = x === '' ? null : t.tipo === 'num' ? +x.replace(',', '.') : x; });
    if (ev.eprAfecto != null && ev.eprSano) ev.epr = Math.round(ev.eprAfecto / ev.eprSano * 100);
    (inj2.evals = inj2.evals || []).push(ev); UI.msg = 'Evaluación guardada.'; save(); return rerender();
  }
  if (kind === 'ejercicio') {
    var fs = fd.getAll('f').map(Number); if (!fs.length) { alert('Marca al menos una fase.'); return; }
    var m = v('rpe').match(/(\d+)\s*(?:-\s*(\d+))?/), rx = {};
    fs.forEach(function (n) { rx[n] = { s: +v('s') || v('s'), r: v('r'), rpe: m ? [+m[1], +(m[2] || m[1])] : null }; });
    DB.customEx.push({ id: uid('x'), custom: true, n: v('n'), b: v('b'), a: v('a'), e: [v('e')], f: fs, rx: rx, url: v('url'), cues: v('cues'), caut: v('caut') }); save(); return rerender();
  }
  if (kind === 'estructura') {
    var nid = norm(v('nombre')).replace(/[^a-z0-9]+/g, '-'); if (struct(nid)) { alert('Ya existe.'); return; }
    DB.customStructs.push({ id: nid, nombre: v('nombre'), estado: 'pendiente', alias: v('alias').split(',').map(function (x) { return x.trim(); }).filter(Boolean) }); save(); location.hash = '#/estructura/' + nid; return;
  }
});
function importar(file) {
  if (!file) return; var r = new FileReader();
  r.onload = function () { try { var d = JSON.parse(r.result); if (!d || !d.players || !d.injuries) throw new Error('no es una copia de esta web'); if (!confirm('Se sustituirá todo lo de este navegador por la copia. ¿Seguir?')) return; Object.keys(DB).forEach(function (k) { delete DB[k]; }); Object.assign(DB, d); save(); UI.msg = 'Copia recuperada: ' + DB.players.length + ' jugadores y ' + DB.injuries.length + ' lesiones.'; rerender(); } catch (er) { alert('No he podido leer el archivo: ' + er.message); } };
  r.readAsText(file);
}
route();
