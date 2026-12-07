/* ===== Dibujo del campo: pintarlo (ficha y miniaturas) y editarlo con el dedo o el ratón =====
   Un dibujo es { titulo, fondo: 'completo'|'medio'|'libre', els: [...] } en metros×10 (1 m = 10 unidades). */
var CAMPO = (function () {
  var FONDOS = {
    completo: { w: 1100, h: 730, n: 'Campo entero', k: 1 },
    medio: { w: 730, h: 575, n: 'Medio campo', k: 0.85 },
    libre: { w: 1000, h: 650, n: 'Espacio libre', k: 0.95 }
  };
  var COL = { a: '#C8102E', b: '#1E5BD7', c: '#F2C230', p: '#13A35A', n: '#0B0B0C', w: '#FFFFFF', o: '#FF7A00' };
  var EQ = { a: 'rojo', b: 'azul', c: 'comodín', p: 'portero' };
  var FLECHAS = { pase: { n: 'Pase', c: '#FFFFFF' }, cond: { n: 'Conducción', c: '#FFFFFF' }, mov: { n: 'Desplazamiento', c: '#FFE14D' }, tiro: { n: 'Tiro', c: '#FF6B6B' } };
  var ZONAS = ['#FFE14D', '#FF6B6B', '#6FA8FF', '#FFFFFF'];
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function r1(n) { return Math.round(n * 10) / 10; }

  /* ---- césped y líneas ---- */
  function cesped(f, F) {
    var s = '<rect width="' + F.w + '" height="' + F.h + '" fill="#2F8A4A"/>', vert = f === 'medio', step = 52;
    if (vert) for (var y = 25, i = 0; y < F.h - 25; y += step, i++) { if (i % 2) s += '<rect x="25" y="' + y + '" width="' + (F.w - 50) + '" height="' + Math.min(step, F.h - 25 - y) + '" fill="#2A7E43"/>'; }
    else for (var x = 25, j = 0; x < F.w - 25; x += step, j++) { if (j % 2) s += '<rect x="' + x + '" y="25" width="' + Math.min(step, F.w - 25 - x) + '" height="' + (F.h - 50) + '" fill="#2A7E43"/>'; }
    return s;
  }
  function lineas(f) {
    var A = ' fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".88"', D = ' fill="#fff" fill-opacity=".9"';
    if (f === 'completo') return '<g' + A + '>' +
      '<rect x="25" y="25" width="1050" height="680"/><line x1="550" y1="25" x2="550" y2="705"/><circle cx="550" cy="365" r="91.5"/>' +
      '<rect x="25" y="163.4" width="165" height="403.2"/><rect x="25" y="273.4" width="55" height="183.2"/><path d="M190 291.9A91.5 91.5 0 0 1 190 438.1"/>' +
      '<rect x="910" y="163.4" width="165" height="403.2"/><rect x="1020" y="273.4" width="55" height="183.2"/><path d="M910 291.9A91.5 91.5 0 0 0 910 438.1"/>' +
      '<rect x="11" y="328.4" width="14" height="73.2"/><rect x="1075" y="328.4" width="14" height="73.2"/></g>' +
      '<circle cx="550" cy="365" r="4"' + D + '/><circle cx="135" cy="365" r="4"' + D + '/><circle cx="965" cy="365" r="4"' + D + '/>';
    if (f === 'medio') return '<g' + A + '>' +
      '<rect x="25" y="25" width="680" height="525"/><path d="M273.5 550A91.5 91.5 0 0 1 456.5 550"/>' +
      '<rect x="163.4" y="25" width="403.2" height="165"/><rect x="273.4" y="25" width="183.2" height="55"/><path d="M291.9 190A91.5 91.5 0 0 0 438.1 190"/>' +
      '<rect x="328.4" y="11" width="73.2" height="14"/></g>' +
      '<circle cx="365" cy="135" r="4"' + D + '/><circle cx="365" cy="550" r="4"' + D + '/>';
    return '<rect x="25" y="25" width="950" height="600" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="10 8"/>';
  }

  /* ---- piezas ---- */
  function punta(x1, y1, x2, y2, c, k) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 22 * k, W = 10 * k;
    var p = [[x2, y2], [x2 - L * Math.cos(a) + W * Math.sin(a), y2 - L * Math.sin(a) - W * Math.cos(a)], [x2 - L * Math.cos(a) - W * Math.sin(a), y2 - L * Math.sin(a) + W * Math.cos(a)]];
    return '<polygon points="' + p.map(function (q) { return r1(q[0]) + ',' + r1(q[1]); }).join(' ') + '" fill="' + c + '"/>';
  }
  function ondas(e, k) {   // conducción: línea ondulada y el último tramo recto
    var dx = e.x2 - e.x1, dy = e.y2 - e.y1, L = Math.sqrt(dx * dx + dy * dy); if (L < 1) return '';
    var ux = dx / L, uy = dy / L, nx = -uy, ny = ux, A = 7 * k, per = 28 * k, fin = Math.max(0, L - 26 * k), d = 'M' + r1(e.x1) + ' ' + r1(e.y1);
    for (var s = 4; s <= fin; s += 4) { var o = A * Math.sin(2 * Math.PI * s / per); d += 'L' + r1(e.x1 + ux * s + nx * o) + ' ' + r1(e.y1 + uy * s + ny * o); }
    return d + 'L' + r1(e.x2) + ' ' + r1(e.y2);
  }
  function pieza(e, k, sel) {
    var s = '', c, hl = '';
    if (e.t === 'j') {
      c = COL[e.c] || COL.a; var R = 22 * k, txt = e.c === 'c' ? '#0B0B0C' : '#fff';
      s = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + R + '" fill="' + c + '" stroke="#fff" stroke-width="' + 3 * k + '"/>' +
        (e.n ? '<text x="' + e.x + '" y="' + e.y + '" dy=".36em" text-anchor="middle" font-family="Saira,Arial,sans-serif" font-weight="800" font-size="' + 22 * k + '" fill="' + txt + '">' + esc(e.n) + '</text>' : '');
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + (R + 8 * k) + '" class="sel"/>';
    } else if (e.t === 'cono') {
      c = COL[e.c] || COL.o; var h = 20 * k;
      s = '<polygon points="' + r1(e.x) + ',' + r1(e.y - h) + ' ' + r1(e.x - h * .8) + ',' + r1(e.y + h * .6) + ' ' + r1(e.x + h * .8) + ',' + r1(e.y + h * .6) + '" fill="' + c + '" stroke="#5A2A00" stroke-width="' + 2 * k + '" stroke-linejoin="round"/>';
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 26 * k + '" class="sel"/>';
    } else if (e.t === 'balon') {
      s = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 11 * k + '" fill="#fff" stroke="#111" stroke-width="' + 2.5 * k + '"/><circle cx="' + e.x + '" cy="' + e.y + '" r="' + 4 * k + '" fill="#111"/>';
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 20 * k + '" class="sel"/>';
    } else if (e.t === 'pica') {
      s = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 8 * k + '" fill="#FFE14D" stroke="#111" stroke-width="' + 2.5 * k + '"/>';
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 18 * k + '" class="sel"/>';
    } else if (e.t === 'aro') {
      s = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 16 * k + '" fill="none" stroke="' + (COL[e.c] || '#FFE14D') + '" stroke-width="' + 5 * k + '"/>';
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + 26 * k + '" class="sel"/>';
    } else if (e.t === 'port') {
      var big = e.g === 'grande', w = (big ? 73 : 40) * k, d = (big ? 16 : 12) * k;
      s = '<g transform="translate(' + e.x + ' ' + e.y + ') rotate(' + (e.r || 0) + ')"><rect x="' + r1(-w / 2) + '" y="' + r1(-d / 2) + '" width="' + r1(w) + '" height="' + r1(d) + '" fill="rgba(255,255,255,.35)" stroke="#fff" stroke-width="' + 3 * k + '"/>' +
        '<line x1="' + r1(-w / 2) + '" y1="' + r1(d / 2) + '" x2="' + r1(w / 2) + '" y2="' + r1(d / 2) + '" stroke="#111" stroke-width="' + 4 * k + '"/></g>';
      if (sel) hl = '<circle cx="' + e.x + '" cy="' + e.y + '" r="' + (w / 2 + 10 * k) + '" class="sel"/>';
    } else if (e.t === 'flecha') {
      var F = FLECHAS[e.k] || FLECHAS.pase; c = F.c; var sw = (e.k === 'tiro' ? 6 : 4) * k;
      var dx = e.x2 - e.x1, dy = e.y2 - e.y1, L = Math.sqrt(dx * dx + dy * dy) || 1, ex = e.x2 - dx / L * 14 * k, ey = e.y2 - dy / L * 14 * k;
      var path = e.k === 'cond' ? ondas({ x1: e.x1, y1: e.y1, x2: ex, y2: ey }, k) : 'M' + r1(e.x1) + ' ' + r1(e.y1) + 'L' + r1(ex) + ' ' + r1(ey);
      s = '<path d="' + path + '" fill="none" stroke="' + c + '" stroke-width="' + sw + '" stroke-linecap="round"' + (e.k === 'mov' ? ' stroke-dasharray="' + 14 * k + ' ' + 10 * k + '"' : '') + '/>' + punta(e.x1, e.y1, e.x2, e.y2, c, k) +
        '<path d="M' + r1(e.x1) + ' ' + r1(e.y1) + 'L' + r1(e.x2) + ' ' + r1(e.y2) + '" stroke="transparent" stroke-width="' + 30 * k + '" fill="none"/>';
      if (sel) hl = '<path d="M' + r1(e.x1) + ' ' + r1(e.y1) + 'L' + r1(e.x2) + ' ' + r1(e.y2) + '" class="sel" stroke-width="3"/>';
    } else if (e.t === 'zona') {
      c = ZONAS[e.c || 0] || ZONAS[0];
      s = '<rect x="' + r1(e.x) + '" y="' + r1(e.y) + '" width="' + r1(e.w) + '" height="' + r1(e.h) + '" fill="' + c + '" fill-opacity=".2" stroke="' + c + '" stroke-width="' + 3 * k + '" stroke-dasharray="' + 12 * k + ' ' + 8 * k + '"/>';
      if (sel) hl = '<rect x="' + r1(e.x - 6) + '" y="' + r1(e.y - 6) + '" width="' + r1(e.w + 12) + '" height="' + r1(e.h + 12) + '" class="sel"/>';
    } else if (e.t === 'texto') {
      var fs = 26 * k;
      s = '<text x="' + e.x + '" y="' + e.y + '" dy=".35em" text-anchor="middle" font-family="Saira,Arial,sans-serif" font-weight="800" font-size="' + fs + '" fill="#fff" stroke="#0B0B0C" stroke-width="' + 5 * k + '" paint-order="stroke">' + esc(e.s) + '</text>';
      if (sel) hl = '<rect x="' + r1(e.x - String(e.s || '').length * fs * .32 - 8) + '" y="' + r1(e.y - fs * .75) + '" width="' + r1(String(e.s || '').length * fs * .64 + 16) + '" height="' + r1(fs * 1.5) + '" class="sel"/>';
    }
    return s + hl;
  }
  function resumen(d) {
    var n = { j: 0, cono: 0, balon: 0, port: 0, flecha: 0 };
    (d.els || []).forEach(function (e) { if (n[e.t] != null) n[e.t]++; });
    var p = []; if (n.j) p.push(n.j + ' jugadores'); if (n.cono) p.push(n.cono + ' conos'); if (n.port) p.push(n.port + ' porterías'); if (n.balon) p.push(n.balon + ' balones'); if (n.flecha) p.push(n.flecha + ' movimientos');
    return (FONDOS[d.fondo] || FONDOS.completo).n + (p.length ? ': ' + p.join(', ') : '');
  }
  /* SVG completo. o.sel = índice seleccionado; o.edit = añade data-i para tocar las piezas */
  function svg(d, o) {
    d = d || {}; o = o || {}; var f = FONDOS[d.fondo] ? d.fondo : 'completo', F = FONDOS[f], k = F.k;
    var orden = function (e) { return e.t === 'zona' ? 0 : e.t === 'flecha' ? 1 : 2; };
    var idx = (d.els || []).map(function (e, i) { return i; }).sort(function (a, b) { return orden(d.els[a]) - orden(d.els[b]) || a - b; });
    var els = idx.map(function (i) { var p = pieza(d.els[i], k, o.sel === i); return o.edit ? '<g data-i="' + i + '">' + p + '</g>' : p; }).join('');
    return '<svg class="campo" viewBox="0 0 ' + F.w + ' ' + F.h + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(resumen(d)) + '"' + (o.edit ? ' data-edit="1"' : '') + '>' +
      cesped(f, F) + lineas(f) + '<g class="els">' + els + '</g>' + (o.extra || '') + '</svg>';
  }

  /* ---- editor ---- */
  var HERR = [
    { id: 'mover', n: 'Mover', ic: '<path d="M12 2l3 3h-2v6h6V9l3 3-3 3v-2h-6v6h2l-3 3-3-3h2v-6H5v2l-3-3 3-3v2h6V5H9z" fill="currentColor"/>' },
    { id: 'j:a', n: 'Rojo', ic: '<circle cx="12" cy="12" r="8" fill="' + COL.a + '" stroke="#fff" stroke-width="2"/>' },
    { id: 'j:b', n: 'Azul', ic: '<circle cx="12" cy="12" r="8" fill="' + COL.b + '" stroke="#fff" stroke-width="2"/>' },
    { id: 'j:c', n: 'Comodín', ic: '<circle cx="12" cy="12" r="8" fill="' + COL.c + '" stroke="#333" stroke-width="1.5"/>' },
    { id: 'j:p', n: 'Portero', ic: '<circle cx="12" cy="12" r="8" fill="' + COL.p + '" stroke="#fff" stroke-width="2"/>' },
    { id: 'cono', n: 'Cono', ic: '<polygon points="12,4 5,19 19,19" fill="' + COL.o + '" stroke="#5A2A00" stroke-width="1.5"/>' },
    { id: 'balon', n: 'Balón', ic: '<circle cx="12" cy="12" r="7" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="12" cy="12" r="2.5" fill="#111"/>' },
    { id: 'port', n: 'Miniportería', ic: '<rect x="4" y="9" width="16" height="6" fill="#ddd" stroke="#111" stroke-width="1.5"/>' },
    { id: 'portg', n: 'Portería', ic: '<rect x="2" y="8" width="20" height="8" fill="#ddd" stroke="#111" stroke-width="1.5"/>' },
    { id: 'pica', n: 'Pica', ic: '<circle cx="12" cy="12" r="5" fill="#FFE14D" stroke="#111" stroke-width="2"/>' },
    { id: 'aro', n: 'Aro', ic: '<circle cx="12" cy="12" r="7" fill="none" stroke="#E0B400" stroke-width="3"/>' },
    { id: 'f:pase', n: 'Pase', ic: '<path d="M3 18L18 6" stroke="currentColor" stroke-width="2.5"/><path d="M20 4l-7 2 5 5z" fill="currentColor"/>' },
    { id: 'f:cond', n: 'Conducción', ic: '<path d="M3 18q2-4 4-2t4-2 4-2 3-4" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M20 4l-7 2 5 5z" fill="currentColor"/>' },
    { id: 'f:mov', n: 'Desplazamiento', ic: '<path d="M3 18L18 6" stroke="#C9A800" stroke-width="2.5" stroke-dasharray="4 3"/><path d="M20 4l-7 2 5 5z" fill="#C9A800"/>' },
    { id: 'f:tiro', n: 'Tiro', ic: '<path d="M3 18L18 6" stroke="#E03A3A" stroke-width="3.5"/><path d="M20 4l-7 2 5 5z" fill="#E03A3A"/>' },
    { id: 'zona', n: 'Zona', ic: '<rect x="3" y="6" width="18" height="12" fill="#FFE14D" fill-opacity=".35" stroke="#C9A800" stroke-width="2" stroke-dasharray="4 3"/>' },
    { id: 'texto', n: 'Texto', ic: '<text x="12" y="17" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor">Aa</text>' }
  ];
  function icono(h) { return '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">' + h.ic + '</svg>'; }

  /* editor(caja, dibujo, alCambiar): pinta las herramientas y el campo dentro de «caja» */
  function editor(box, dib, onChange) {
    var d = JSON.parse(JSON.stringify(dib || {})); if (!d.els) d.els = []; if (!FONDOS[d.fondo]) d.fondo = 'completo';
    var tool = 'mover', sel = -1, undo = [], drag = null;
    box.innerHTML =
      '<div class="ed-top"><label class="lbl" for="edFondo">Fondo</label><select id="edFondo">' + Object.keys(FONDOS).map(function (k) { return '<option value="' + k + '"' + (k === d.fondo ? ' selected' : '') + '>' + FONDOS[k].n + '</option>'; }).join('') + '</select>' +
      '<button type="button" class="btn sm" data-a="undo">↶ Deshacer</button><button type="button" class="btn sm" data-a="vaciar">Vaciar</button><button type="button" class="btn sm dark" data-a="full" aria-pressed="false">⤢ Pantalla completa</button></div>' +
      '<div class="ed-tools" role="toolbar" aria-label="Herramientas del dibujo">' + HERR.map(function (h) { return '<button type="button" class="tool" data-t="' + h.id + '" aria-label="' + h.n + '" aria-pressed="' + (h.id === tool) + '">' + icono(h) + '<span>' + h.n + '</span></button>'; }).join('') + '</div>' +
      '<p class="ed-help small mut"></p><div class="ed-canvas"></div>' +
      '<div class="ed-sel" hidden><span class="lbl"></span><button type="button" class="btn sm" data-a="num">Número</button><button type="button" class="btn sm" data-a="girar">Girar</button><button type="button" class="btn sm" data-a="color">Color</button><button type="button" class="btn sm" data-a="dup">Duplicar</button><button type="button" class="btn sm danger" data-a="borrar">Borrar</button></div>';
    var cv = box.querySelector('.ed-canvas'), help = box.querySelector('.ed-help'), bar = box.querySelector('.ed-sel');
    function ayuda() {
      help.textContent = tool === 'mover' ? 'Toca una pieza para elegirla y arrástrala para moverla.' :
        /^f:|zona/.test(tool) ? 'Arrastra con el dedo de dónde a dónde.' : tool === 'texto' ? 'Toca el campo donde quieres el texto.' : 'Toca el campo para poner la pieza (puedes poner varias seguidas).';
    }
    function snap() { undo.push(JSON.stringify(d)); if (undo.length > 60) undo.shift(); }
    function cambio() { onChange && onChange(JSON.parse(JSON.stringify(d))); }
    function pinta(extra) {
      cv.innerHTML = svg(d, { edit: 1, sel: sel, extra: extra || '' });
      var e = d.els[sel]; bar.hidden = !e;
      if (e) {
        bar.querySelector('.lbl').textContent = e.t === 'j' ? 'Jugador ' + (EQ[e.c] || '') + (e.n ? ' ' + e.n : '') : e.t === 'flecha' ? (FLECHAS[e.k] || {}).n : e.t === 'port' ? (e.g === 'grande' ? 'Portería' : 'Miniportería') : e.t === 'zona' ? 'Zona' : e.t === 'texto' ? 'Texto' : e.t.charAt(0).toUpperCase() + e.t.slice(1);
        bar.querySelector('[data-a=num]').hidden = !(e.t === 'j' || e.t === 'texto');
        bar.querySelector('[data-a=num]').textContent = e.t === 'texto' ? 'Cambiar texto' : 'Número';
        bar.querySelector('[data-a=girar]').hidden = e.t !== 'port';
        bar.querySelector('[data-a=color]').hidden = !(e.t === 'zona' || e.t === 'j' || e.t === 'cono');
      }
    }
    function pt(ev) { var s = cv.querySelector('svg'), p = s.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; p = p.matrixTransform(s.getScreenCTM().inverse()); return { x: Math.round(p.x), y: Math.round(p.y) }; }
    function cerca(p) {   // la pieza más cercana a menos de ~4 m (el dedo tapa las piezas pequeñas)
      var best = -1, bd = 45;
      d.els.forEach(function (e, i) {
        var dist;
        if (e.t === 'flecha') { var vx = e.x2 - e.x1, vy = e.y2 - e.y1, L2 = vx * vx + vy * vy || 1, u = Math.max(0, Math.min(1, ((p.x - e.x1) * vx + (p.y - e.y1) * vy) / L2)); dist = Math.hypot(p.x - e.x1 - u * vx, p.y - e.y1 - u * vy) + 18; }   // las piezas ganan a las flechas que salen de ellas
        else if (e.t === 'zona') dist = (p.x >= e.x && p.x <= e.x + e.w && p.y >= e.y && p.y <= e.y + e.h) ? 40 : 999;
        else dist = Math.hypot(p.x - e.x, p.y - e.y);
        if (dist < bd) { bd = dist; best = i; }
      });
      return best;
    }
    function siguienteNum(c) { var m = 0; d.els.forEach(function (e) { if (e.t === 'j' && e.c === c && /^\d+$/.test(e.n || '')) m = Math.max(m, +e.n); }); return c === 'p' ? '' : String(m + 1); }
    function poner(p) {
      var e = null;
      if (/^j:/.test(tool)) { var c = tool.slice(2); e = { t: 'j', c: c, n: siguienteNum(c), x: p.x, y: p.y }; }
      else if (tool === 'port' || tool === 'portg') e = { t: 'port', x: p.x, y: p.y, r: 0, g: tool === 'portg' ? 'grande' : '' };
      else if (tool === 'texto') { var s = prompt('Texto'); if (!s) return; e = { t: 'texto', x: p.x, y: p.y, s: s.slice(0, 40) }; }
      else e = { t: tool, x: p.x, y: p.y };
      snap(); d.els.push(e); sel = -1; pinta(); cambio();
    }
    cv.addEventListener('pointerdown', function (ev) {
      if (ev.button > 0) return;
      var s = cv.querySelector('svg'); if (!s) return; ev.preventDefault();
      try { s.setPointerCapture(ev.pointerId); } catch (x) {}
      var p = pt(ev), g = ev.target.closest && ev.target.closest('[data-i]');
      if (tool === 'mover') {
        var gi = cerca(p); if (gi < 0 && g) gi = +g.getAttribute('data-i');
        if (gi < 0) { sel = -1; pinta(); return; }
        sel = gi; drag = { m: 'mov', p0: p, e0: JSON.stringify(d.els[sel]), moved: false }; pinta();
      } else if (/^f:/.test(tool) || tool === 'zona') drag = { m: 'nuevo', p0: p, p1: p };
      else drag = { m: 'tap', p0: p };
    });
    cv.addEventListener('pointermove', function (ev) {
      if (!drag) return; var p = pt(ev);
      if (drag.m === 'mov') {
        var dx = p.x - drag.p0.x, dy = p.y - drag.p0.y; if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 4) return;
        if (!drag.moved) { undo.push(JSON.stringify(Object.assign({}, d, { els: d.els.map(function (x, i) { return i === sel ? JSON.parse(drag.e0) : x; }) }))); drag.moved = true; }
        var e0 = JSON.parse(drag.e0), e = d.els[sel];
        if (e.t === 'flecha') { e.x1 = e0.x1 + dx; e.y1 = e0.y1 + dy; e.x2 = e0.x2 + dx; e.y2 = e0.y2 + dy; } else { e.x = e0.x + dx; e.y = e0.y + dy; }
        pinta();
      } else if (drag.m === 'nuevo') {
        drag.p1 = p; var t = nuevoDeArrastre(drag); if (t) pinta('<g class="prev">' + pieza(t, (FONDOS[d.fondo]).k, false) + '</g>');
      }
    });
    function nuevoDeArrastre(dr) {
      var a = dr.p0, b = dr.p1; if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < 12) return null;
      if (tool === 'zona') return { t: 'zona', x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y), c: 0 };
      return { t: 'flecha', k: tool.slice(2), x1: a.x, y1: a.y, x2: b.x, y2: b.y };
    }
    function fin(ev) {
      if (!drag) return; var dr = drag; drag = null;
      if (dr.m === 'mov') { if (dr.moved) cambio(); pinta(); }
      else if (dr.m === 'nuevo') { var t = nuevoDeArrastre(dr); if (t) { snap(); d.els.push(t); cambio(); } pinta(); }
      else if (dr.m === 'tap' && ev.type === 'pointerup') poner(dr.p0);
    }
    cv.addEventListener('pointerup', function (ev) { if (drag && drag.m === 'nuevo') drag.p1 = pt(ev); fin(ev); });
    cv.addEventListener('pointercancel', function (ev) { drag = null; pinta(); });
    box.querySelector('.ed-tools').addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-t]'); if (!b) return; tool = b.getAttribute('data-t'); sel = -1;
      box.querySelectorAll('.tool').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); ayuda(); pinta();
    });
    box.querySelector('#edFondo').addEventListener('change', function (ev) { snap(); d.fondo = ev.target.value; sel = -1; pinta(); cambio(); });
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-a]'); if (!b) return; var a = b.getAttribute('data-a'), e = d.els[sel];
      if (a === 'undo') { if (!undo.length) return; d = JSON.parse(undo.pop()); sel = -1; box.querySelector('#edFondo').value = d.fondo; pinta(); cambio(); return; }
      if (a === 'full') { var on = !box.classList.contains('ed-full'); box.classList.toggle('ed-full', on); document.body.classList.toggle('sin-scroll', on); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? '✕ Salir de pantalla completa' : '⤢ Pantalla completa'; pinta(); return; }
      if (a === 'vaciar') { if (!d.els.length || !confirm('¿Quitar todas las piezas del dibujo?')) return; snap(); d.els = []; sel = -1; pinta(); cambio(); return; }
      if (!e) return;
      if (a === 'borrar') { snap(); d.els.splice(sel, 1); sel = -1; }
      else if (a === 'dup') { snap(); var c = JSON.parse(JSON.stringify(e)); if (c.t === 'flecha') { c.x1 += 30; c.x2 += 30; c.y1 += 30; c.y2 += 30; } else { c.x += 30; c.y += 30; } if (c.t === 'j') c.n = siguienteNum(c.c); d.els.push(c); sel = d.els.length - 1; }
      else if (a === 'girar') { snap(); e.r = ((e.r || 0) + 90) % 360; }
      else if (a === 'num') { var v = prompt(e.t === 'texto' ? 'Texto' : 'Número o letra del jugador (vacío = sin número)', e.t === 'texto' ? e.s : e.n || ''); if (v == null) return; snap(); if (e.t === 'texto') e.s = v.slice(0, 40); else e.n = v.slice(0, 3); }
      else if (a === 'color') { snap(); if (e.t === 'zona') e.c = ((e.c || 0) + 1) % ZONAS.length; else if (e.t === 'j') { var o = ['a', 'b', 'c', 'p']; e.c = o[(o.indexOf(e.c) + 1) % o.length]; } else { var oc = ['o', 'a', 'b', 'c', 'w']; e.c = oc[(oc.indexOf(e.c || 'o') + 1) % oc.length]; } }
      pinta(); cambio();
    });
    ayuda(); pinta();
    return { get: function () { return JSON.parse(JSON.stringify(d)); } };
  }
  return { svg: svg, editor: editor, FONDOS: FONDOS, resumen: resumen };
})();
