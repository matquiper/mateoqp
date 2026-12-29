/* ===== Diario de tareas · pantallas ===== */
(function () {
  var main = document.getElementById('main');
  var TIPOS = ['Calentamiento', 'Activación', 'Rondo', 'Posesión', 'Juego de posición', 'Juego reducido', 'Tarea analítica', 'Finalización', 'Partido condicionado', 'Balón parado', 'Fuerza y prevención', 'Otro'];
  var CAMPOS_TXT = ['nombre', 'tipo', 'objetivo', 'duracion', 'series', 'largo', 'ancho', 'jugadores', 'material', 'explicacion', 'normas', 'consignas', 'variantes', 'videos', 'notas'];
  var S = { tareas: [], listo: false, err: null, imgs: {}, q: '', tipo: '' }, ED = null;

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function aviso(msg, tipo, ms) {
    var a = document.getElementById('aviso'); clearTimeout(aviso.t);
    a.innerHTML = msg ? '<div class="msg ' + (tipo || 'ok') + '">' + esc(msg) + '</div>' : '';
    if (msg && ms !== 0) aviso.t = setTimeout(function () { aviso(''); }, ms || 5000);
  }
  function cacheK() { return API.demo() ? 'mqp-tareas-cache-demo' : 'mqp-tareas-cache'; }
  function leerCache() { try { return JSON.parse(localStorage.getItem(cacheK()) || '[]') || []; } catch (e) { return []; } }
  function guardarCache() { try { localStorage.setItem(cacheK(), JSON.stringify(S.tareas)); } catch (e) {} }
  function buscar(id) { return S.tareas.filter(function (t) { return t.id === id; })[0]; }
  function num(id) { var m = /(\d+)/.exec(id || ''); return m ? +m[1] : 0; }
  function urlDe(t) { return location.href.split('#')[0] + '#' + t.id; }
  function espacio(t) { return t.largo && t.ancho ? t.largo + ' × ' + t.ancho + ' m' : ''; }
  function lineas(s) { return String(s || '').split(/\n+/).map(function (x) { return x.replace(/^\s*[-•·*]\s*/, '').trim(); }).filter(Boolean); }
  function fechaCorta(iso) { var d = new Date(iso); return isNaN(d) ? '' : d.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' }); }
  function cargar() {
    return API.llamar('list').then(function (r) { S.tareas = r.tareas || []; S.rol = r.rol; S.err = null; S.listo = true; guardarCache(); })
      .catch(function (e) { S.err = e; S.listo = true; });
  }

  /* ---------- router ---------- */
  function ruta() {
    var h = decodeURIComponent(location.hash.replace(/^#\/?/, '')), sec = '';
    if (ED && (!h || h !== ED.ruta)) ED = null;
    var m = /^(T\d+)(?:\/(editar|plan))?$/i.exec(h);
    if (h === 'nueva') { sec = 'nueva'; editar(null); }
    else if (h === 'ajustes') { sec = 'ajustes'; ajustes(); }
    else if (m) { var id = m[1].toUpperCase(); if (m[2] === 'editar') editar(id); else if (m[2] === 'plan') ponerPlan(id); else ficha(id); }
    else biblioteca();
    document.querySelectorAll('.nav a[data-nav]').forEach(function (a) { if (a.getAttribute('data-nav') === sec && (sec || !m)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }
  window.addEventListener('hashchange', function () { ruta(); window.scrollTo(0, 0); main.focus({ preventScroll: true }); });

  function sinConexionHtml() {
    if (API.demo()) return '<div class="msg info" style="margin-bottom:16px">Modo de prueba (solo en este ordenador): lo que guardes aquí no va a tu hoja.</div>';
    if (S.err && S.err.sinConexion) return '<div class="panel"><h2>Entra para ver tus tareas</h2><p>' + esc(S.err.message) + '</p><a class="btn primary" href="#ajustes">Ir a Ajustes</a></div>';
    if (S.err) return '<div class="msg err" style="margin-bottom:16px">No se pudo cargar el diario: ' + esc(S.err.message) + '. Se muestra lo último guardado en este dispositivo.</div>';
    return '';
  }

  /* ---------- biblioteca ---------- */
  function miniatura(t) {
    var d = (t.dibujos || []).filter(function (x) { return x.els && x.els.length; })[0];
    if (d) return CAMPO.svg(d).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ');
    if (t.mini) return '<img src="' + esc(t.mini) + '" alt="">';
    return '<span class="ph">' + esc((t.tipo || t.nombre || '?').charAt(0)) + '</span>';
  }
  function biblioteca() {
    var tipos = TIPOS.filter(function (x) { return S.tareas.some(function (t) { return t.tipo === x; }); });
    main.innerHTML = '<div class="title"><div><h1>Diario de tareas</h1><p class="lead">Calentamientos y tareas con su explicación, dibujo, fotos y vídeo. Cada una tiene su propio enlace para la hoja de microciclos.</p></div>' +
      '<div class="actions"><a class="btn primary" href="#nueva">+ Nueva tarea</a></div></div>' + sinConexionHtml() +
      '<div class="filtros"><label class="skip" for="q">Buscar tarea</label><input id="q" type="search" placeholder="Buscar por nombre, objetivo, material…" value="' + esc(S.q) + '">' +
      '<label class="skip" for="ft">Tipo</label><select id="ft"><option value="">Todos los tipos</option>' + tipos.map(function (x) { return '<option' + (x === S.tipo ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select></div>' +
      '<div id="cards"></div>';
    var q = document.getElementById('q'), ft = document.getElementById('ft');
    q.addEventListener('input', function () { S.q = q.value; tarjetas(); });
    ft.addEventListener('change', function () { S.tipo = ft.value; tarjetas(); });
    tarjetas();
  }
  function tarjetas() {
    var box = document.getElementById('cards'); if (!box) return;
    var q = S.q.toLowerCase().trim();
    var L = S.tareas.filter(function (t) {
      if (S.tipo && t.tipo !== S.tipo) return false;
      return !q || [t.id, t.nombre, t.tipo, t.objetivo, t.material, t.explicacion].concat((t.vars || []).map(function (v) { return v.titulo + ' ' + v.texto; })).join(' ').toLowerCase().indexOf(q) >= 0;
    }).sort(function (a, b) { return String(b.actualizada || '').localeCompare(String(a.actualizada || '')) || num(b.id) - num(a.id); });
    if (!S.tareas.length) { box.innerHTML = S.listo ? '<div class="panel vacio"><h2>Aún no hay tareas</h2><p class="mut">Crea la primera: nombre, explicación y el dibujo del campo.</p><a class="btn primary" href="#nueva">+ Nueva tarea</a></div>' : '<p class="mut">Cargando…</p>'; return; }
    if (!L.length) { box.innerHTML = '<p class="mut">Ninguna tarea coincide con la búsqueda.</p>'; return; }
    box.innerHTML = '<div class="cards">' + L.map(function (t) {
      var meta = [t.tipo, t.duracion ? t.duracion + ' min' : '', espacio(t), t.jugadores].filter(Boolean).join(' · ');
      return '<a class="card" href="#' + esc(t.id) + '"><div class="th">' + miniatura(t) + '</div><div class="bd"><h3>' + esc(t.nombre) + '</h3><div class="meta">' + esc(meta) + '</div>' + (t.objetivo ? '<div class="meta">' + esc(t.objetivo) + '</div>' : '') + '</div></a>';
    }).join('') + '</div>';
  }

  /* ---------- ficha ---------- */
  function video(u) {
    var m = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/.exec(u);
    if (m) return '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" title="Vídeo de la tarea" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
    m = /drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,})/.exec(u);
    if (m) return '<div class="video"><iframe src="https://drive.google.com/file/d/' + m[1] + '/preview" title="Vídeo de la tarea" allow="autoplay; fullscreen" allowfullscreen loading="lazy"></iframe></div>';
    if (/^https?:\/\//i.test(u)) return '<p><a class="btn sm" href="' + esc(u) + '" target="_blank" rel="noopener">▶ Ver vídeo</a></p>';
    return '';
  }
  function bloque(titulo, html) { return html ? '<section class="panel"><h2>' + titulo + '</h2>' + html + '</section>' : ''; }
  function ficha(id) {
    var t = buscar(id);
    if (!t) {
      main.innerHTML = S.listo ? sinConexionHtml() + '<div class="panel"><h2>No encuentro la tarea ' + esc(id) + '</h2><p>Puede que se haya borrado.</p><a class="btn" href="#">Ir a la biblioteca</a></div>' : '<p class="mut">Cargando la tarea ' + esc(id) + '…</p>';
      return;
    }
    var chips = ['<span class="chip tipo">' + esc(t.tipo || 'Tarea') + '</span>'];
    if (t.duracion) chips.push('<span class="chip">⏱ ' + esc(t.duracion) + ' min</span>');
    if (t.series) chips.push('<span class="chip">' + esc(t.series) + '</span>');
    if (espacio(t)) chips.push('<span class="chip">' + esc(espacio(t)) + '</span>');
    if (t.jugadores) chips.push('<span class="chip">' + esc(t.jugadores) + ' jugadores</span>');
    var dibs = (t.dibujos || []).filter(function (d) { return d.els && d.els.length; });
    var vids = lineas(t.videos).map(video).join('');
    var fotos = (t.imgs || []).map(function (i) { return '<img data-img="' + esc(i) + '" alt="Foto de la tarea" class="cargando">'; }).join('');
    var lista = function (s) { var L = lineas(s); return L.length ? '<ul class="lista">' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : ''; };
    main.innerHTML = sinConexionHtml().replace(/<div class="panel">[\s\S]*$/, '') +
      '<div class="crumbs"><a href="#">Biblioteca</a> / ' + esc(t.id) + '</div>' +
      '<div class="title"><div><h1>' + esc(t.nombre) + '</h1>' + (t.objetivo ? '<p class="lead"><b>Objetivo:</b> ' + esc(t.objetivo) + '</p>' : '') + '<div class="chips">' + chips.join('') + '</div></div>' +
      '<div class="actions"><a class="btn dark" href="#' + esc(t.id) + '/editar">Editar</a><a class="btn primary" href="#' + esc(t.id) + '/plan">Poner en PLAN</a><button class="btn" type="button" id="compartir">Compartir enlace</button><button class="btn" type="button" onclick="print()">Imprimir</button></div></div>' +
      '<div class="cols"><div>' +
      dibs.map(function (d, i) { return '<figure class="dib panel">' + (d.titulo || dibs.length > 1 ? '<figcaption>' + esc(d.titulo || 'Dibujo ' + (i + 1)) + '</figcaption>' : '') + '<div data-dib="' + i + '">' + CAMPO.svg(d) + '</div></figure>'; }).join('') +
      bloque('Explicación', t.explicacion ? '<p class="txt">' + esc(t.explicacion) + '</p>' : '') +
      bloque('Normas', t.normas ? '<p class="txt">' + esc(t.normas) + '</p>' : '') +
      bloque('Consignas', lista(t.consignas)) +
      fichaVars(t) +
      bloque((t.vars || []).length ? 'Más variantes y progresiones' : 'Variantes y progresiones', lista(t.variantes)) +
      '</div><div>' +
      bloque('Material', t.material ? '<p class="txt">' + esc(t.material) + '</p>' : '') +
      bloque('Vídeo', vids) +
      bloque('Fotos', fotos ? '<div class="fotos">' + fotos + '</div>' : '') +
      bloque('Notas', t.notas ? '<p class="txt">' + esc(t.notas) + '</p>' : '') +
      '<p class="pie">' + esc(t.id) + (t.autor ? ' · ' + esc(t.autor) : '') + (t.actualizada ? ' · actualizada el ' + esc(fechaCorta(t.actualizada)) : '') + '</p>' +
      '</div></div>';
    document.getElementById('compartir').onclick = function () {
      var u = urlDe(t);
      if (navigator.share) navigator.share({ title: t.nombre, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(u).then(function () { aviso('Enlace copiado: ' + u); });
      else prompt('Enlace de la tarea', u);
    };
    main.querySelectorAll('[data-dib]').forEach(function (el) { el.onclick = function () { grande(CAMPO.svg(dibs[+el.getAttribute('data-dib')])); }; });
    main.querySelectorAll('[data-vdib]').forEach(function (el) { el.onclick = function () { grande(CAMPO.svg(t.vars[+el.getAttribute('data-vdib')].dib)); }; });
    cargarImgs(t.imgs || []);
  }
  function fichaVars(t) {
    var V = t.vars || []; if (!V.length) return '';
    return '<section class="panel"><h2>Variantes</h2><div class="vars">' + V.map(function (v, i) {
      var d = v.dib && v.dib.els && v.dib.els.length;
      return '<article class="var"><h3><span class="vn">Variante ' + (i + 1) + '</span>' + (v.titulo ? ' ' + esc(v.titulo) : '') + '</h3>' +
        (d ? '<div class="dib" data-vdib="' + i + '">' + CAMPO.svg(v.dib) + '</div>' : '') +
        (v.texto ? '<p class="txt">' + esc(v.texto) + '</p>' : '') + '</article>';
    }).join('') + '</div></section>';
  }
  function cargarImgs(ids) {
    var poner = function () { main.querySelectorAll('img[data-img]').forEach(function (im) { var d = S.imgs[im.getAttribute('data-img')]; if (d) { im.src = d; im.classList.remove('cargando'); im.onclick = function () { grande('<img src="' + d + '" alt="Foto de la tarea">'); }; } }); };
    var falta = ids.filter(function (i) { return !S.imgs[i]; });
    poner(); if (!falta.length) return Promise.resolve();
    return API.llamar('img', { ids: falta }).then(function (r) { Object.assign(S.imgs, r.imgs || {}); poner(); }).catch(function () {});
  }
  function grande(html) {
    var d = document.createElement('div'); d.className = 'grande'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Vista grande');
    d.innerHTML = html + '<button class="btn" type="button">Cerrar ✕</button>';
    var cerrar = function () { d.remove(); document.removeEventListener('keydown', tecla); };
    var tecla = function (e) { if (e.key === 'Escape') cerrar(); };
    d.onclick = cerrar; document.addEventListener('keydown', tecla); document.body.appendChild(d); d.querySelector('button').focus();
  }

  /* ---------- crear / editar ---------- */
  function borrK(id) { return 'mqp-tareas-borrador-' + (id || 'nueva'); }
  function leerBorr(id) { try { return JSON.parse(localStorage.getItem(borrK(id)) || 'null'); } catch (e) { return null; } }
  function guardarBorr() { if (!ED) return; try { localStorage.setItem(borrK(ED.id), JSON.stringify({ t: ED.t, at: new Date().toISOString() })); } catch (e) {} }
  function editar(id) {
    var base = id ? buscar(id) : null;
    if (id && !base) { ficha(id); return; }
    var ruta0 = id ? id + '/editar' : 'nueva';
    if (ED && ED.ruta === ruta0) return pintaEditor();   // ya está abierto (p. ej. llegó la lista del servidor)
    var b = leerBorr(id), t = JSON.parse(JSON.stringify(base || { tipo: 'Tarea analítica', dibujos: [{ titulo: '', fondo: 'medio', els: [] }] }));
    var recuperado = false;
    if (b && b.t && (!base || !base.actualizada || b.at > base.actualizada)) { t = b.t; recuperado = true; }
    if (!t.dibujos || !t.dibujos.length) t.dibujos = [{ titulo: '', fondo: 'medio', els: [] }];
    ED = { id: id, ruta: ruta0, t: t, nuevas: [], recuperado: recuperado };
    pintaEditor();
  }
  function pintaEditor() {
    var t = ED.t, id = ED.id;
    var f = function (k, lab, tipo, extra) {
      var v = t[k] == null ? '' : t[k], at = ' id="f_' + k + '" name="' + k + '"';
      var inp = tipo === 'area' ? '<textarea' + at + (extra || '') + '>' + esc(v) + '</textarea>' :
        tipo === 'tipo' ? '<select' + at + '>' + TIPOS.map(function (x) { return '<option' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>'; }).join('') + '</select>' :
        '<input' + at + ' type="' + (tipo || 'text') + '" value="' + esc(v) + '"' + (extra || '') + '>';
      return inp;
    };
    var fld = function (k, lab, tipo, wide, nota, extra) { return '<div class="fld' + (wide ? ' wide' : '') + '"><label for="f_' + k + '">' + lab + '</label>' + f(k, lab, tipo, extra) + (nota ? '<small>' + nota + '</small>' : '') + '</div>'; };
    main.innerHTML =
      '<div class="crumbs"><a href="#">Biblioteca</a> / ' + (id ? '<a href="#' + esc(id) + '">' + esc(id) + '</a> / Editar' : 'Nueva tarea') + '</div>' +
      '<div class="title"><h1>' + (id ? 'Editar tarea' : 'Nueva tarea') + '</h1></div>' +
      (ED.recuperado ? '<div class="msg info" style="margin-bottom:12px">He recuperado lo que estabas escribiendo y no llegaste a guardar. <button class="btn sm" type="button" id="descartar">Descartar y empezar de cero</button></div>' : '') +
      '<form id="ft" novalidate>' +
      '<section class="panel"><h2>Datos</h2><div class="form">' +
      fld('nombre', 'Nombre de la tarea *', 'text', true, '', ' required autocomplete="off" placeholder="Ej.: Rondo 4 contra 2 con transición"') +
      fld('tipo', 'Tipo', 'tipo') + fld('objetivo', 'Objetivo', 'text', false, '', ' placeholder="Ej.: salida de balón"') +
      fld('duracion', 'Duración (min)', 'number', false, '', ' inputmode="numeric" min="0"') + fld('series', 'Series y tiempos', 'text', false, 'Ej.: 4 × 4′, pausa 1′') +
      fld('largo', 'Largo (m)', 'number', false, '', ' inputmode="decimal" min="0"') + fld('ancho', 'Ancho (m)', 'number', false, '', ' inputmode="decimal" min="0"') +
      fld('jugadores', 'Jugadores', 'text', false, 'Ej.: 8 + 2 comodines') + fld('material', 'Material', 'text', false, 'Ej.: 12 conos, 2 miniporterías, petos') +
      '</div></section>' +
      '<section class="panel"><h2>Dibujo del campo</h2><div class="dibs-ed" id="dibs"></div><button class="btn" type="button" id="masDib">+ Añadir otro dibujo</button></section>' +
      '<section class="panel"><h2>Explicación</h2><div class="form">' +
      fld('explicacion', 'Cómo se hace', 'area', true, '', ' placeholder="Organización, desarrollo y cómo se puntúa"') +
      fld('normas', 'Normas', 'area', true, '', ' style="min-height:80px"') +
      fld('consignas', 'Consignas para el jugador', 'area', true, 'Una por línea', ' style="min-height:80px"') +
      '</div></section>' +
      '<section class="panel"><h2>Variantes</h2><p class="small mut">La misma tarea con algún cambio: otra norma, menos toques, más espacio, otro número de jugadores… Cada variante empieza con el dibujo de la tarea para que solo cambies lo que haga falta.</p>' +
      '<div class="dibs-ed" id="varsEd"></div><button class="btn primary" type="button" id="masVar">+ Añadir variante</button>' +
      '<div class="form" style="margin-top:16px">' + fld('variantes', 'Otras variantes o progresiones rápidas (sin dibujo)', 'area', true, 'Una por línea', ' style="min-height:70px"') + '</div></section>' +
      '<section class="panel"><h2>Fotos y vídeo</h2><div class="fotos-ed" id="fotosEd"></div>' +
      '<p style="margin-top:10px"><label class="btn" for="fotoIn">+ Añadir fotos</label><input id="fotoIn" type="file" accept="image/*" multiple hidden></p>' +
      '<p class="small mut">Las fotos se guardan reducidas en tu hoja (privada). Si salen jugadores, no compartas el enlace fuera del cuerpo técnico.</p>' +
      '<div class="form">' + fld('videos', 'Enlaces de vídeo', 'area', true, 'YouTube o Drive, uno por línea. Se ven dentro de la ficha.', ' style="min-height:70px" placeholder="https://youtu.be/…"') +
      fld('notas', 'Notas', 'area', true, '', ' style="min-height:70px"') + '</div></section>' +
      '<div class="barra-guardar actions"><button class="btn primary" type="submit" id="guardar">Guardar tarea</button><a class="btn" href="' + (id ? '#' + esc(id) : '#') + '">Cancelar</a>' +
      '</div></form>' + (id ? '<p style="margin-top:24px"><button class="btn danger" type="button" id="borrar">Borrar esta tarea</button></p>' : '');
    var form = document.getElementById('ft');
    form.addEventListener('input', function (e) { var k = e.target.name; if (CAMPOS_TXT.indexOf(k) >= 0) { ED.t[k] = e.target.value; guardarBorr(); } });
    form.addEventListener('change', function (e) { var k = e.target.name; if (CAMPOS_TXT.indexOf(k) >= 0) { ED.t[k] = e.target.value; guardarBorr(); } });
    form.addEventListener('submit', function (e) { e.preventDefault(); guardar(); });
    form.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.tagName === 'INPUT') e.preventDefault(); });
    var desc = document.getElementById('descartar');
    if (desc) desc.onclick = function () { try { localStorage.removeItem(borrK(ED.id)); } catch (x) {} var i = ED.id; ED = null; editar(i); };
    document.getElementById('masDib').onclick = function () { ED.t.dibujos.push({ titulo: 'Variante ' + ED.t.dibujos.length, fondo: 'medio', els: [] }); pintaDibs(); guardarBorr(); };
    document.getElementById('masVar').onclick = function () {
      ED.t.vars = ED.t.vars || [];
      ED.t.vars.push({ titulo: '', texto: '', dib: copiaDib() });
      pintaVars(); guardarBorr();
      var L = document.querySelectorAll('#varsEd .dib-item'), u = L[L.length - 1]; if (u) { u.scrollIntoView({ block: 'start', behavior: 'smooth' }); u.querySelector('input').focus({ preventScroll: true }); }
    };
    document.getElementById('fotoIn').onchange = function (e) { anadirFotos(e.target.files); e.target.value = ''; };
    var bo = document.getElementById('borrar'); if (bo) bo.onclick = borrar;
    pintaDibs(); pintaVars(); pintaFotos();
  }
  /* cada variante arranca con una copia del primer dibujo de la tarea */
  function copiaDib() { var b = ED.t.dibujos[0] || {}; return { fondo: b.fondo || 'medio', els: JSON.parse(JSON.stringify(b.els || [])) }; }
  function pintaVars() {
    var box = document.getElementById('varsEd'); if (!box) return; box.innerHTML = '';
    (ED.t.vars || []).forEach(function (v, i) {
      var it = document.createElement('div'), conDib = !!v.dib;
      it.className = 'dib-item';
      it.innerHTML = '<div class="cab"><span class="vn">Variante ' + (i + 1) + '</span><label class="skip" for="vt' + i + '">Nombre de la variante ' + (i + 1) + '</label><input id="vt' + i + '" placeholder="Nombre: p. ej. A dos toques" value="' + esc(v.titulo || '') + '">' +
        '<button type="button" class="btn sm danger" data-a="quitar">Quitar</button></div>' +
        '<div class="fld" style="margin-bottom:8px"><label for="vx' + i + '">Qué cambia</label><textarea id="vx' + i + '" style="min-height:70px" placeholder="Ej.: máximo 2 toques; si recupera el defensor, sale con conducción">' + esc(v.texto || '') + '</textarea></div>' +
        (conDib ? '<div class="ed"></div><p style="margin-top:6px"><button type="button" class="btn sm" data-a="sindib">Quitar el dibujo de esta variante</button></p>' : '<p><button type="button" class="btn sm" data-a="condib">+ Dibujo para esta variante</button></p>');
      box.appendChild(it);
      it.querySelector('input').oninput = function (e) { ED.t.vars[i].titulo = e.target.value; guardarBorr(); };
      it.querySelector('textarea').oninput = function (e) { ED.t.vars[i].texto = e.target.value; guardarBorr(); };
      it.querySelectorAll('[data-a]').forEach(function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-a');
          if (a === 'quitar') { if ((v.titulo || v.texto) && !confirm('¿Quitar la variante ' + (i + 1) + (v.titulo ? ' «' + v.titulo + '»' : '') + '?')) return; ED.t.vars.splice(i, 1); }
          else if (a === 'sindib') { if (!confirm('¿Quitar el dibujo de esta variante?')) return; delete ED.t.vars[i].dib; }
          else ED.t.vars[i].dib = copiaDib();
          pintaVars(); guardarBorr();
        };
      });
      if (conDib) CAMPO.editor(it.querySelector('.ed'), v.dib, function (nd) { ED.t.vars[i].dib = { fondo: nd.fondo, els: nd.els }; guardarBorr(); });
    });
  }
  function pintaDibs() {
    var box = document.getElementById('dibs'); box.innerHTML = '';
    ED.t.dibujos.forEach(function (d, i) {
      var it = document.createElement('div'); it.className = 'dib-item';
      it.innerHTML = '<div class="cab"><label class="skip" for="dt' + i + '">Título del dibujo</label><input id="dt' + i + '" placeholder="Título (opcional): p. ej. Variante con comodín" value="' + esc(d.titulo || '') + '">' +
        (ED.t.dibujos.length > 1 ? '<button type="button" class="btn sm danger">Quitar</button>' : '') + '</div><div class="ed"></div>';
      box.appendChild(it);
      it.querySelector('input').oninput = function (e) { ED.t.dibujos[i].titulo = e.target.value; guardarBorr(); };
      var q = it.querySelector('.cab button'); if (q) q.onclick = function () { if (d.els && d.els.length && !confirm('¿Quitar este dibujo?')) return; ED.t.dibujos.splice(i, 1); pintaDibs(); guardarBorr(); };
      CAMPO.editor(it.querySelector('.ed'), d, function (nd) { nd.titulo = ED.t.dibujos[i].titulo; ED.t.dibujos[i] = nd; guardarBorr(); });
    });
  }
  function pintaFotos() {
    var box = document.getElementById('fotosEd'); if (!box) return;
    var ex = (ED.t.imgs || []).map(function (i) { return '<figure><img data-img="' + esc(i) + '" alt="Foto guardada"><button type="button" class="btn sm" data-q="' + esc(i) + '">Quitar</button></figure>'; });
    var nu = ED.nuevas.map(function (f, j) { return '<figure><img src="' + f.data + '" alt="Foto nueva (sin guardar)"><button type="button" class="btn sm" data-n="' + j + '">Quitar</button></figure>'; });
    box.innerHTML = ex.concat(nu).join('');
    box.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-q')) { ED.t.imgs = ED.t.imgs.filter(function (x) { return x !== b.getAttribute('data-q'); }); if (!ED.t.imgs.length && !ED.nuevas.length) delete ED.t.mini; guardarBorr(); }
      else ED.nuevas.splice(+b.getAttribute('data-n'), 1);
      pintaFotos();
    };
    box.querySelectorAll('img[data-img]').forEach(function (im) { var d = S.imgs[im.getAttribute('data-img')]; if (d) im.src = d; });
    var falta = (ED.t.imgs || []).filter(function (i) { return !S.imgs[i]; });
    if (falta.length) API.llamar('img', { ids: falta }).then(function (r) { Object.assign(S.imgs, r.imgs || {}); box.querySelectorAll('img[data-img]').forEach(function (im) { var d = S.imgs[im.getAttribute('data-img')]; if (d) im.src = d; }); }).catch(function () {});
  }
  function reducir(file, max, q) {
    return new Promise(function (res, rej) {
      var u = window.URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var s = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * s); c.height = Math.round(im.naturalHeight * s);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); window.URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', q));
      };
      im.onerror = function () { window.URL.revokeObjectURL(u); rej(Error('No se pudo leer la foto «' + file.name + '».')); };
      im.src = u;
    });
  }
  function anadirFotos(files) {
    var L = Array.prototype.slice.call(files || []).filter(function (f) { return /^image\//.test(f.type) || /\.(jpe?g|png|webp|heic|gif)$/i.test(f.name); });
    if (!L.length) return;
    aviso('Preparando ' + L.length + (L.length > 1 ? ' fotos…' : ' foto…'), 'info', 0);
    L.reduce(function (p, f) {
      return p.then(function () { return Promise.all([reducir(f, 1280, 0.72), reducir(f, 400, 0.6)]).then(function (r) { ED.nuevas.push({ data: r[0], mini: r[1] }); }); });
    }, Promise.resolve()).then(function () { aviso(''); pintaFotos(); }).catch(function (e) { aviso(e.message, 'err'); pintaFotos(); });
  }
  function guardar() {
    var t = ED.t, btn = document.getElementById('guardar');
    if (!String(t.nombre || '').trim()) { aviso('Ponle un nombre a la tarea.', 'err'); document.getElementById('f_nombre').focus(); return; }
    btn.disabled = true; aviso('Guardando…', 'info', 0);
    t.imgs = t.imgs || [];
    var subir = function () {
      if (!ED.nuevas.length) return Promise.resolve();
      var f = ED.nuevas[0];
      return API.llamar('imgput', { data: f.data }).then(function (r) { t.imgs.push(r.id); S.imgs[r.id] = f.data; if (!t.mini) t.mini = f.mini; ED.nuevas.shift(); return subir(); });
    };
    subir().then(function () {
      var x = JSON.parse(JSON.stringify(t));
      x.nombre = x.nombre.trim();
      x.dibujos = (x.dibujos || []).filter(function (d) { return d.els && d.els.length; });
      x.vars = (x.vars || []).map(function (v) {
        var y = { titulo: String(v.titulo || '').trim(), texto: String(v.texto || '').trim() };
        if (v.dib && v.dib.els && v.dib.els.length) y.dib = { fondo: v.dib.fondo, els: v.dib.els };
        return y;
      }).filter(function (v) { return v.titulo || v.texto || v.dib; });
      if (!x.vars.length) delete x.vars;
      ['duracion', 'largo', 'ancho'].forEach(function (k) { if (x[k] === '' || x[k] == null) delete x[k]; });
      if (!x.imgs.length) delete x.mini;
      if (ED.id) x.id = ED.id;
      return API.llamar('save', { tarea: x });
    }).then(function (r) {
      var nt = r.tarea, i = S.tareas.findIndex(function (y) { return y.id === nt.id; });
      if (i < 0) S.tareas.push(nt); else S.tareas[i] = nt;
      guardarCache(); try { localStorage.removeItem(borrK(ED.id)); } catch (e) {}
      ED = null; location.hash = nt.id; aviso('Tarea guardada (' + nt.id + ').');
    }).catch(function (e) {
      btn.disabled = false; aviso('No se guardó: ' + e.message + ' Lo escrito sigue aquí; prueba otra vez.', 'err', 0);
    });
  }
  function borrar() {
    var t = buscar(ED.id); if (!t || !confirm('¿Borrar la tarea «' + t.nombre + '»? Los enlaces que tenga en PLAN dejarán de abrirla.')) return;
    API.llamar('del', { id: t.id }).then(function () {
      S.tareas = S.tareas.filter(function (x) { return x.id !== t.id; }); guardarCache();
      try { localStorage.removeItem(borrK(t.id)); } catch (e) {}
      ED = null; location.hash = ''; aviso('Tarea borrada.');
    }).catch(function (e) { aviso('No se pudo borrar: ' + e.message, 'err'); });
  }

  /* ---------- poner en PLAN ---------- */
  function ponerPlan(id) {
    var t = buscar(id); if (!t) { ficha(id); return; }
    main.innerHTML = '<div class="crumbs"><a href="#">Biblioteca</a> / <a href="#' + esc(t.id) + '">' + esc(t.id) + '</a> / Poner en PLAN</div>' +
      '<div class="title"><div><h1>Poner «' + esc(t.nombre) + '» en PLAN</h1><p class="lead">Elige la fila de la sesión donde va esta tarea. La celda «Ejercicio o tarea» quedará enlazada a esta ficha y se rellenan los datos que estén vacíos (duración, material, espacio…).</p></div></div>' +
      '<div id="filas"><p class="mut">Cargando las sesiones de las próximas 3 semanas…</p></div>';
    API.llamar('plan').then(function (r) { pintaFilas(t, r.filas || []); }).catch(function (e) { document.getElementById('filas').innerHTML = '<div class="msg err">' + esc(e.message) + '</div>'; });
  }
  function pintaFilas(t, filas) {
    var box = document.getElementById('filas'); if (!box) return;
    if (!filas.length) { box.innerHTML = '<div class="panel"><p>No hay sesiones en PLAN en las próximas 3 semanas.</p></div>'; return; }
    var g = {}, orden = [];
    filas.forEach(function (f) { var k = f.f + '|' + f.eq; if (!g[k]) { g[k] = []; orden.push(k); } g[k].push(f); });
    box.innerHTML = orden.map(function (k) {
      var f0 = g[k][0];
      return '<section class="ses panel"><h3>' + esc(f0.dia) + ' ' + esc(f0.f.slice(0, 5)) + ' · ' + esc(f0.eq) + '</h3>' + g[k].map(function (f) {
        var esta = f.link && f.link.indexOf('#' + t.id) >= 0;
        return '<button type="button" class="fila" data-row="' + f.row + '"><span class="o">' + esc(f.orden) + '</span><span class="x">' + esc(f.tarea || f.bloque || '(vacía)') + '<small>' + esc(f.parte) + '</small></span>' +
          (esta ? '<span class="enl">Esta tarea</span>' : f.link ? '<span class="enl">Enlazada</span>' : '') + '</button>';
      }).join('') + '</section>';
    }).join('');
    box.onclick = function (e) {
      var b = e.target.closest('[data-row]'); if (!b) return;
      var f = filas.filter(function (x) { return String(x.row) === b.getAttribute('data-row'); })[0];
      if (!confirm('¿Poner «' + t.nombre + '» en lugar de «' + (f.tarea || '(vacía)') + '»?\n' + f.dia + ' ' + f.f + ' · ' + f.eq + ' · orden ' + f.orden)) return;
      b.disabled = true; aviso('Escribiendo en PLAN…', 'info', 0);
      API.llamar('link', { id: t.id, row: f.row, chk: { f: f.f, eq: f.eq, orden: f.orden } }).then(function () {
        aviso('Hecho: «' + t.nombre + '» está en PLAN (' + f.dia + ' ' + f.f.slice(0, 5) + ' · ' + f.eq + ').', 'ok', 8000);
        return API.llamar('plan').then(function (r) { pintaFilas(t, r.filas || []); });
      }).catch(function (er) { b.disabled = false; aviso(er.message, 'err', 0); });
    };
  }

  /* ---------- ajustes ---------- */
  function ajustes() {
    var c = API.conn(), estado;
    if (API.demo()) estado = '<div class="msg info">Modo de prueba: este ordenador (localhost) sin clave. Lo que guardes se queda solo aquí.</div>';
    else if (!c) estado = '<div class="msg err">Sin conectar. Entra con tu clave o con el código del cuerpo técnico.</div>';
    else estado = '<div class="msg ok">Conectado como ' + (c.rol === 'staff' ? 'cuerpo técnico' + (c.nombre ? ' (' + esc(c.nombre) + ')' : '') : 'administrador') + (c.deApp ? ', con la sesión de la app Mateo QP de este navegador.' : '.') + '</div>';
    main.innerHTML = '<div class="title"><h1>Ajustes</h1></div>' +
      '<section class="panel"><h2>Conexión</h2>' + estado +
      (c && !c.deApp ? '<p style="margin-top:10px"><button class="btn" type="button" id="salir">Salir de este dispositivo</button></p>' : '') + '</section>' +
      '<section class="panel"><h2>Entrar como administrador</h2><p class="small mut">Si ya entraste como admin en la app Mateo QP en este navegador, no hace falta: se usa esa misma sesión.</p>' +
      '<form id="fk" class="actions"><label class="skip" for="kk">Clave</label><input id="kk" type="password" autocomplete="current-password" placeholder="Clave de la app" style="flex:1 1 240px"><button class="btn primary">Entrar</button></form></section>' +
      '<section class="panel"><h2>Entrar como cuerpo técnico</h2>' +
      '<form id="fs" class="form"><div class="fld"><label for="sn">Tu nombre</label><input id="sn" autocomplete="name"></div><div class="fld"><label for="sp">Código del cuerpo técnico</label><input id="sp" autocomplete="off"></div><div class="fld" style="justify-content:flex-end"><button class="btn primary">Entrar</button></div></form></section>' +
      '<section class="panel"><h2>Dónde se guarda</h2><p>Las tareas, dibujos y fotos se guardan en tu hoja <a href="' + API.HOJA + '" target="_blank" rel="noopener">«Microciclos Mateo QP»</a>, pestaña <b>TAREAS</b>. En GitHub solo está el programa de esta web: ninguna tarea, foto ni vídeo.</p>' +
      '<p>Desde la hoja: menú <b>Mateo QP → Enlazar tarea del diario</b> con la fila de PLAN seleccionada.</p></section>';
    var fin = function (p) { p.then(function () { aviso('Conectado.'); S.listo = false; return cargar(); }).then(function () { location.hash = ''; }).catch(function (e) { aviso(e.message, 'err', 0); }); };
    document.getElementById('fk').onsubmit = function (e) { e.preventDefault(); var k = document.getElementById('kk').value.trim(); if (k) fin(API.probarClave(k)); };
    document.getElementById('fs').onsubmit = function (e) { e.preventDefault(); var n = document.getElementById('sn').value.trim(), p = document.getElementById('sp').value.trim(); if (n && p) fin(API.entrarStaff(n, p)); };
    var s = document.getElementById('salir');
    if (s) s.onclick = function () { API.guardar(null); try { localStorage.removeItem('mqp-tareas-cache'); } catch (e) {} S.tareas = []; aviso('Has salido.'); ajustes(); };
  }

  /* ---------- arranque ---------- */
  S.tareas = leerCache();
  ruta();
  cargar().then(function () { if (!ED) ruta(); });
})();
