/* ===== Mateo QP · Readaptación — BIBLIOTECA =====
   Toda la teoría en un solo sitio: por zona, temas comunes (una sola vez), fuentes y apuntes de Mateo. Lo largo sale plegado. */
var TEMAS = [
  { id: 'vuelta', n: 'Vuelta al deporte', d: 'Etapas en el campo, criterios y decisión final', b: function () { return KB.vuelta; } },
  { id: 'prevencion', n: 'Prevención tras el alta', d: 'FIFA 11+ y qué mantener', b: function () { return KB.alta; } },
  { id: 'psico', n: 'Aspectos psicológicos', d: 'Adherencia, miedo a recaer, cuándo derivar', b: function () { return KB.psico; } },
  { id: 'carga', n: 'Carga y tests', d: 'Cómo evaluar, dolor, 1RM y tiempos de recuperación', b: function () { return KB.carga; } },
  { id: 'muscular', n: 'Lesión muscular: lo general', d: 'Tipos, grados, Múnich y elección de ejercicios', b: bMuscular },
  { id: 'fuentes', n: 'Fuentes', d: 'Artículos y apuntes resumidos' },
  { id: 'apuntes', n: 'Mis apuntes y archivos', d: 'Lo que escribes tú y lo que subes para procesar' }
];
function bMuscular() {
  var G = KB.general, C = KB.clasificaciones;
  return [{ titulo: 'Tipos de lesión muscular', nota: G.definicion, kv: G.tipos }]
    .concat([{ titulo: 'Grados I, II y III', kv: C.clinica.map(function (g) { return [g.nombre, g.fibras + '. ' + g.signos + ' Recuperación ' + g.recuperacion + ' · vuelta al deporte ' + g.rts]; }) },
      { titulo: 'Consenso de Múnich (2012)', nota: 'Diferencia por estructura afectada, no solo por gravedad. Más útil para planificar.', cab: ['Tipo', 'Estructura', 'RM', 'Tiempo'], filas: C.munich.map(function (m) { return [m.nombre, sinHtml(m.tipo), sinHtml(m.rm), sinHtml(m.tiempo)]; }) },
      { titulo: 'Localización', kv: C.localizacion.map(function (l) { return [l.nombre, l.texto]; }), nota: 'Las letras a, b y c son las de la clasificación británica (BAMIC), que no está en los apuntes del tema.' },
      { titulo: 'Tiempos por grado', cab: ['Grado', 'Músculo ejemplo', 'Cicatrización', 'Baja', 'Alarga la baja', 'Recidiva'], filas: C.recuperacionPorGrado, nota: 'Cicatrización biológica no es lo mismo que vuelta al deporte.' },
      { titulo: 'Tipos de activación', kv: G.activaciones.map(function (a) { return [a.nombre, [a.texto, a.cuando, a.limite].filter(Boolean).join(' ')]; }) },
      { titulo: 'Cómo elegir los ejercicios', kv: G.seleccion }, { titulo: 'Puntos clave', li: G.puntosClave }]);
}
function sinHtml(t) { return String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'); }
function tablaB(b) { return '<div class="scroll"><table><thead><tr>' + b.cab.map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.filas.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td>' + (i ? esc(c) : '<b>' + esc(c) + '</b>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>'; }
function cuerpoB(b) { return (b.cab ? tablaB(b) : '') + (b.kv ? kv(b.kv) : '') + (b.li ? lis(b.li) : '') + (b.nota ? '<p class="small mut" style="margin-top:8px">' + esc(b.nota) + '</p>' : ''); }
function plegs(pre, L, primero) { return L.map(function (b, i) { return pleg(pre + i, esc(b.titulo), cuerpoB(b), primero && !i); }).join(''); }
function migas(t) { return '<div class="crumbs"><a href="#/biblioteca">Biblioteca</a> › ' + esc(t) + '</div>'; }

function vBiblio(parts, q) {
  if (parts[1] === 'tema') return vTema(parts[2], q);
  if (parts[1]) return vZona(parts[1], parts[2]);
  var cnt = {}; DB.injuries.forEach(function (i) { if (i.estado !== 'alta') cnt[i.estructura] = (cnt[i.estructura] || 0) + 1; });
  var bot = function (s) { return '<a class="btn sm' + (s.estado === 'completo' ? ' dark' : '') + '" href="#/biblioteca/' + s.id + '">' + esc(s.nombre) + '</a>'; }, Z = allStructs(), con = Z.filter(function (s) { return s.estado === 'completo'; }), bas = Z.filter(function (s) { return s.estado !== 'completo' && s.ficha; }), nada = Z.filter(function (s) { return s.estado !== 'completo' && !s.ficha; });
  return '<div class="title"><div><h1>Biblioteca</h1></div></div><div class="search"><label class="skip" for="bq">Buscar en la Biblioteca</label><input id="bq" type="search" autocomplete="off" placeholder="Busca una zona, un test, un autor…" value="' + esc(UI.q) + '"></div><div id="bres" aria-live="polite">' + busca(UI.q) + '</div>' +
    '<div class="grid g2" style="margin-top:16px"><section class="panel"><h2>Por zona</h2><div class="bodywrap">' + bodySVG(cnt) + '</div><p class="bodycap" id="bodycap" aria-live="polite"><span>Pulsa un músculo</span></p>' +
    '<p class="lbl">Con protocolo completo</p><div class="actions">' + con.map(bot).join('') + '</div>' + (bas.length ? '<p class="lbl" style="margin-top:12px">Lo básico, sin protocolo</p><div class="actions">' + bas.map(bot).join('') + '</div>' : '') + (nada.length ? '<p class="lbl" style="margin-top:12px">Sin apuntes todavía</p><div class="actions">' + nada.map(bot).join('') + '</div>' : '') + '</section>' +
    '<div class="grid" style="align-content:start"><section class="panel"><h2>Común a todas las lesiones</h2><nav class="temas">' + TEMAS.map(function (t) { return '<a href="#/biblioteca/tema/' + t.id + '"><b>' + t.n + (t.id === 'fuentes' ? ' <span class="n">' + KB.fuentes.length + '</span>' : '') + '</b><span>' + t.d + '</span></a>'; }).join('') + '</nav></section>' +
    pleg('nuevazona', 'Añadir una zona', '<form data-form="estructura" class="form"><div class="fld"><label for="sn">Nombre</label><input id="sn" name="nombre" required></div><div class="fld"><label for="sa">Otros nombres, con comas</label><input id="sa" name="alias"></div><div class="actions"><button class="btn">Añadir</button></div></form>', false) + '</div></div>';
}

/* ---- buscador: zonas, temas, fuentes y apuntes propios ---- */
function indice() {
  if (indice.c) return indice.c.concat(notasIdx()); var X = [];
  allStructs().forEach(function (s) {
    var h = '#/biblioteca/' + s.id; X.push({ t: s.nombre, s: 'Zona', h: h, k: [s.nombre].concat(s.alias || []).join(' '), p: 3 });
    [['La lesión', 'lesion', [s.musculos, s.mecanismos, s.riesgo, s.epidemiologia, s.ficha]], ['Tiempos', 'tiempos', [s.clasificacion, s.tipos]], ['Fases y criterios', 'fases', [s.fases, s.criterios, s.coadyuvantes]], ['Evidencia', 'evidencia', [s.evidencia, s.conceptos]]].forEach(function (y) { var k = y[2].filter(Boolean); if (k.length) X.push({ t: s.nombre + ' · ' + y[0], s: 'Zona', h: h + '/' + y[1], k: textoDe(k), p: 0 }); });
  });
  TEMAS.forEach(function (t) { if (t.b) (t.b() || []).forEach(function (b, i) { X.push({ t: b.titulo, s: t.n, h: '#/biblioteca/tema/' + t.id + '?b=' + i, k: textoDe(b), p: 1 }); }); });
  KB.fuentes.forEach(function (f) { X.push({ t: citaCorta(f), s: 'Fuente', h: '#/biblioteca/tema/fuentes?f=' + f.id, k: textoDe(f), p: 0 }); });
  X.forEach(function (x) { x.k = norm(x.k); x.n = norm(x.t); }); indice.c = X; return X.concat(notasIdx());
}
function textoDe(o) { return o == null ? '' : typeof o === 'object' ? Object.keys(o).map(function (k) { return textoDe(o[k]); }).join(' ') : typeof o === 'function' ? '' : String(o); }
function notasIdx() { var X = []; Object.keys(DB.notes).forEach(function (s) { DB.notes[s].forEach(function (n) { X.push({ t: n.titulo, s: 'Mi apunte', h: '#/biblioteca/tema/apuntes', k: norm(n.titulo + ' ' + n.texto), n: norm(n.titulo), p: 2 }); }); }); return X; }
function busca(q) {
  var w = norm(q).split(/\s+/).filter(function (x) { return x.length > 1; }); if (!w.length) return '';
  var R = indice().map(function (x) { var pts = 0; for (var i = 0; i < w.length; i++) { if (x.n.indexOf(w[i]) >= 0) pts += 10; else if (x.k.indexOf(w[i]) >= 0) pts += 2; else return null; } return { x: x, p: pts + x.p }; }).filter(Boolean).sort(function (a, b) { return b.p - a.p; });
  return R.length ? '<ul class="sug">' + R.slice(0, 10).map(function (r) { return '<li><a href="' + r.x.h + '"><b>' + esc(r.x.t) + '</b><span class="pill">' + esc(r.x.s) + '</span></a></li>'; }).join('') + '</ul>' + (R.length > 10 ? '<p class="small mut">Y ' + (R.length - 10) + ' resultados más. Escribe algo más concreto.</p>' : '') : '<p class="mut" style="margin-top:8px">Nada con esas palabras.</p>';
}
function pintaBusca() { var el = document.getElementById('bres'); if (el) el.innerHTML = busca(UI.q); }

/* ---- una zona ---- */
function deZona(f, id) { return String(f.estructura || '').split(/\s*,\s*/).indexOf(id) >= 0; }
function vZona(id, tab) {
  var s = struct(id); if (!s || id === 'otra') return '<div class="empty">No encuentro esa zona. <a href="#/biblioteca">Volver a la Biblioteca</a></div>';
  var ll = s.estado === 'completo', N = (DB.notes[id] || []).length, T = ll ? [['lesion', 'La lesión'], ['tiempos', 'Tiempos'], ['fases', 'Fases'], ['evidencia', 'Evidencia'], ['apuntes', 'Apuntes' + (N ? ' (' + N + ')' : '')]] : [], h, nEx = allEx().filter(function (e) { return (e.e || []).indexOf(id) >= 0; }).length;
  tab = { clasificacion: 'tiempos', coadyuvantes: 'fases', ejercicios: 'lesion', general: 'apuntes', ficha: '' }[tab] || tab; if (!T.some(function (t) { return t[0] === tab; })) tab = 'lesion';
  h = migas(s.nombre) + '<div class="title"><div><h1>' + esc(s.nombre) + '</h1>' + (s.resumen ? '<p class="lead">' + esc(s.resumen) + '</p>' : '') + '</div><div class="actions">' + (nEx ? '<a class="btn" href="#/ejercicios?e=' + id + '">Ejercicios (' + nEx + ')</a>' : '') + '<a class="btn" href="#/lesion?e=' + id + '">Nueva lesión de esta zona</a></div></div>';
  if (!ll) return h + (s.ficha ? '<p class="small mut">Sin fases ni plan: los apuntes no traen un protocolo con dosis para esta zona.</p>' + plegs('fi-' + id, s.ficha, true) : '<div class="empty" style="margin-bottom:16px">Todavía no hay apuntes de esta zona. Súbelos en <a href="#/biblioteca/tema/apuntes">Mis apuntes y archivos</a>.</div>') + '<div style="margin-top:20px">' + notas(id) + '</div>';
  h += tabsNav(T, tab, '#/biblioteca/' + id + '/');
  if (tab === 'tiempos') return h + zTiempos(s); if (tab === 'fases') return h + zFases(s); if (tab === 'evidencia') return h + zEvidencia(s); if (tab === 'apuntes') return h + notas(id);
  return h + pleg('z1-' + id, s.etiquetaParte ? 'Estructuras' : 'Músculos', kv(s.musculos.map(function (m) { return [m.n, m.t]; })), true) + pleg('z2-' + id, 'Mecanismos de lesión', kv(s.mecanismos.map(function (m) { return [m.n, m.t]; })), true) + pleg('z3-' + id, 'Factores de riesgo', kv(s.riesgo), false) +
    pleg('z4-' + id, 'Epidemiología', '<div class="kpis" style="margin-bottom:12px">' + (s.kpis || KB.general.epidemiologia).map(function (e) { return '<div><div class="k">' + esc(e[0]) + '</div><div class="l">' + esc(e[1]) + '</div></div>'; }).join('') + '</div><p>' + esc(s.epidemiologia) + '</p>', false);
}
function zTiempos(s) {
  if (!s.clasificacion) return '<p class="mut">Usa las clasificaciones generales de lesión muscular.</p>' + plegs('zt-', bMuscular().slice(1, 5), true);
  return (s.tipos ? pleg('zt-' + s.id, 'Tiempos que usa el programa', tablaB({ cab: ['Lesión', 'Días', 'Nota'], filas: s.tipos.map(function (t) { return [t.nombre, t.dias[0] + '-' + t.dias[1], t.texto || '']; }) }), true) : '') + plegs('zc-' + s.id, s.clasificacion, !s.tipos);
}
function zFases(s) {
  return fasesDe(s.id).map(function (f) {
    return pleg('zf-' + s.id + f.n, f.n + ' · ' + esc(f.nombre) + ' <span class="pill">' + esc(f.tiempo) + '</span>', '<div class="grid g3"><div><p class="lbl">Objetivos</p>' + lis(f.objetivos) + '</div><div><p class="lbl">Contenidos</p>' + lis(f.contenidos) + '</div><div><p class="lbl">Para avanzar · dolor ' + esc(f.nrs) + '</p><ul class="clean">' + criteriosDe(s.id, f.n).map(function (c) { return '<li>' + esc(c.t) + (c.fuente ? ' <span class="mut small">(' + esc(c.fuente) + ')</span>' : '') + '</li>'; }).join('') + '</ul></div></div>', f.n === 1);
  }).join('') + pleg('zci-' + s.id, esc(s.cicatrizTitulo || (s.cicatrizacion ? 'Ligamentización del injerto' : 'Cicatrización muscular')), (s.cicatrizNota ? '<p class="small mut">' + esc(s.cicatrizNota) + '</p>' : '') + '<div class="grid g3">' + cicatrizDe(s.id).map(function (c) { return '<div class="tone"><h3>' + esc(c.nombre) + ' · ' + esc(c.etiqueta || ('días ' + c.dias[0] + '-' + (c.dias[1] === 90 ? '90+' : c.dias[1]))) + '</h3><p class="small">' + esc(c.texto) + '</p><p class="small"><b>' + esc(c.clave) + '</b></p></div>'; }).join('') + '</div>', false) +
    pleg('zco-' + s.id, 'Coadyuvantes', '<p class="small mut">Acompañan al ejercicio, no lo sustituyen.</p>' + kv(coadDe(s.id).map(function (c) { return [c.n + ' · ' + (c.fases.length ? 'fase ' + c.fases.join(', ') : 'médico'), c.texto]; })), false) + '<p class="small mut">Los criterios comunes de la fase 4 y la decisión final están en <a href="#/biblioteca/tema/vuelta">Vuelta al deporte</a>.</p>';
}
function zEvidencia(s) {
  var F = KB.fuentes.filter(function (f) { return deZona(f, s.id); });
  return pleg('ze-' + s.id, 'Lo que dicen las lecturas', lis(s.evidencia), true) + (s.conceptos ? plegs('zk-' + s.id, s.conceptos, false) : '') + (F.length ? '<h2 class="sub">Fuentes de esta zona <span class="n">' + F.length + '</span></h2>' + F.map(fuente).join('') : '');
}

/* ---- temas comunes, fuentes y apuntes ---- */
function vTema(id, q) {
  var t = TEMAS.filter(function (x) { return x.id === id; })[0]; if (!t) return '<div class="empty">No encuentro ese tema. <a href="#/biblioteca">Volver</a></div>';
  var h = migas(t.n) + '<div class="title"><div><h1>' + t.n + '</h1><p class="lead">' + t.d + '.</p></div></div>';
  if (q.b != null) UI.open['t-' + id + q.b] = true; if (q.f) UI.open['fu-' + q.f] = true;
  if (q.b != null || q.f) setTimeout(function () { var el = document.querySelector('[data-k="' + (q.f ? 'fu-' + q.f : 't-' + id + q.b) + '"]'); if (el && vTema.u !== location.hash) { vTema.u = location.hash; el.scrollIntoView({ block: 'center' }); } }, 0); else vTema.u = '';
  if (id === 'fuentes') return h + vFuentes(q);
  if (id === 'apuntes') return h + '<div class="grid g2"><div class="grid" style="align-content:start">' + notas('') + '</div><section class="panel" style="align-self:start"><h2>Archivos para procesar</h2><p class="small mut">Suelta aquí artículos o apuntes. Se guardan en tu ordenador; luego dime «procesa la bandeja» y lo útil pasa a la Biblioteca.</p><label class="dropzone" id="drop">Arrastra archivos o elígelos <input type="file" multiple data-act="subir"></label><div id="bandeja" style="margin-top:12px" class="small mut">Mirando la bandeja…</div></section></div>';
  return h + plegs('t-' + id, t.b() || [], q.b == null) + (id === 'carga' ? '<div style="margin-top:16px">' + pleg('calcu', 'Calculadoras (LSI, Y-Balance, 1RM)', calculadoras(), false) + '</div>' : '');
}
function citaCorta(f) { var a = String(f.cita || '').split(' ('), y = f.anio ? ' (' + f.anio + ')' : '', t = (String(f.cita).match(/\(\d{4}[^)]*\)\.\s*([^.?]+[.?]?)/) || [])[1] || ''; return a[0].split(',')[0] + (/,.*,/.test(a[0]) ? ' y otros' : '') + y + (t ? ' · ' + t.replace(/\s*\[.*$/, '').replace(/\.$/, '') : ''); }
function fuente(f) { return pleg('fu-' + f.id, '<b>' + esc(citaCorta(f)) + '</b><span class="fs"><span class="pill">' + esc(f.tipo) + '</span></span>', (f.resumen ? '<p>' + esc(f.resumen) + '</p>' : '') + (f.hallazgos && f.hallazgos.length ? lis(f.hallazgos) : '') + (f.aplicacion ? '<p class="small" style="margin-top:8px"><b>Dónde se usa:</b> ' + esc(f.aplicacion) + '</p>' : '') + '<p class="small mut" style="margin-top:8px">' + esc(f.cita) + '</p>', false); }
function vFuentes(q) {
  if (q.f) UI.fz = ''; var L = KB.fuentes.filter(function (f) { return !UI.fz || (UI.fz === '*' ? f.estructura === '*' : deZona(f, UI.fz)); }), Z = allStructs().filter(function (s) { return KB.fuentes.some(function (f) { return deZona(f, s.id); }); });
  return '<div class="fld" style="max-width:320px;margin-bottom:14px"><label for="ffz">Zona</label><select id="ffz">' + opt('', 'Todas (' + KB.fuentes.length + ')', UI.fz) + opt('*', 'Comunes a todas', UI.fz) + Z.map(function (s) { return opt(s.id, s.nombre, UI.fz); }).join('') + '</select></div>' + L.map(fuente).join('');
}
function notas(sid) {
  var N = []; Object.keys(DB.notes).forEach(function (s) { if (!sid || s === sid) DB.notes[s].forEach(function (n) { N.push({ s: s, n: n }); }); }); N.sort(function (a, b) { return a.n.fecha < b.n.fecha ? 1 : -1; });
  return '<section class="panel"><h2>Mis apuntes</h2>' + (N.length ? N.map(function (x) { return '<article class="apunte"><div class="ph"><h3>' + esc(x.n.titulo) + '</h3><span class="small mut">' + (sid ? '' : esc((struct(x.s) || { nombre: x.s }).nombre) + ' · ') + fmt(x.n.fecha) + ' <button class="btn sm ghost" data-act="delnota" data-s="' + esc(x.s) + '" data-id="' + x.n.id + '">Borrar</button></span></div><p class="note">' + esc(x.n.texto) + '</p></article>'; }).join('') : '<p class="mut">Aún no hay ninguno.</p>') + '</section>' +
    pleg('nota-' + sid, 'Escribir un apunte', '<form data-form="nota" data-id="' + esc(sid) + '" class="form">' + (sid ? '' : '<div class="fld"><label for="nz">Zona</label><select id="nz" name="zona">' + opt('otra', 'General') + allStructs().map(function (s) { return opt(s.id, s.nombre); }).join('') + '</select></div>') + '<div class="fld wide"><label for="nt">Título</label><input id="nt" name="titulo" required></div><div class="fld wide"><label for="nx">Texto</label><textarea id="nx" name="texto" required></textarea></div><div class="actions"><button class="btn primary">Guardar apunte</button></div></form>', false);
}
['dragover', 'dragleave', 'drop'].forEach(function (t) { document.addEventListener(t, function (e) { var d = e.target.closest && e.target.closest('#drop'); if (!d) return; e.preventDefault(); d.classList.toggle('over', t === 'dragover'); if (t === 'drop' && e.dataTransfer.files.length) raSube(e.dataTransfer.files); }); });
