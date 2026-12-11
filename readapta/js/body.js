/* ===== Mapa corporal anatómico: delante y detrás, músculo a músculo (contornos de anatomy.js) =====
   Cada músculo que tiene estructura en la base de conocimiento se puede pulsar.
   Rojo: estructura con apuntes · gris medio: pendiente · contorno negro: hay un jugador en readaptación. */
var ZMAP = {
  ant: { FRONT_DELTOIDS: 'hombro', ABDUCTORS: 'aductores', QUADRICEPS: 'cuadriceps', KNEES: 'rodilla' },
  post: { BACK_DELTOIDS: 'hombro', LOWER_BACK: 'lumbar', GLUTEAL: 'gluteo', ABDUCTOR: 'aductores', HAMSTRING: 'isquiosurales', CALVES: 'gemelo', LEFT_SOLEUS: 'gemelo', RIGHT_SOLEUS: 'gemelo' }
};
/* lo que el dibujo original no trae: tobillos y pies (delante) y tendón de Aquiles (detrás) */
var ZEXTRA = {
  ant: [['tobillo', '21 196.5 27.6 196.5 27.8 203 20.6 203'], ['tobillo', '72.6 196.5 79.2 196.5 79.6 203 72.4 203'],
        ['pie', '20.4 204.5 27.9 204.5 30 212.5 17.6 212.5'], ['pie', '72.3 204.5 79.8 204.5 82.6 212.5 70.2 212.5'],
        ['tendon-rotuliano', '31 157.5 34 157.5 33.6 162.5 31.4 162.5'], ['tendon-rotuliano', '66 157.8 69 157.8 68.6 162.5 66.4 162.5']],
  post: [['aquiles', '28.6 221.5 32.6 221.5 32.2 233 29.2 233'], ['aquiles', '67.4 221.5 71.4 221.5 70.8 233 67.8 233']]
};
var NOMBRES_MUSC = { CHEST: 'Pectoral', OBLIQUES: 'Oblicuos', ABS: 'Abdomen', BICEPS: 'Bíceps braquial', TRICEPS: 'Tríceps', NECK: 'Cuello', HEAD: 'Cabeza', FOREARM: 'Antebrazo', TRAPEZIUS: 'Trapecio', UPPER_BACK: 'Dorsal y romboides', CALVES: 'Pierna' };
function bodySVG(activeCounts) {
  var S = {}; allStructs().forEach(function (s) { S[s.id] = s; });
  function figura(vista, dx) {
    var map = ZMAP[vista], grupos = {}, neutros = '';
    ANATOMY[vista].forEach(function (m) {
      var sid = map[m.m];
      if (!sid || !S[sid]) { neutros += m.p.map(function (p) { return '<polygon class="mus" points="' + p + '" transform="translate(' + dx + ',0)"><title>' + esc(NOMBRES_MUSC[m.m] || '') + '</title></polygon>'; }).join(''); return; }
      (grupos[sid] = grupos[sid] || []).push.apply(grupos[sid], m.p);
    });
    (ZEXTRA[vista] || []).forEach(function (e) { if (S[e[0]]) (grupos[e[0]] = grupos[e[0]] || []).push(e[1]); });
    var zonas = Object.keys(grupos).map(function (sid) {
      var s = S[sid], n = (activeCounts || {})[sid] || 0, lleno = s.estado === 'completo';
      var lbl = s.nombre + (lleno ? ' · con apuntes' : ' · sin apuntes aún') + (n ? ' · ' + n + ' en readaptación' : '');
      return '<a href="#/estructura/' + sid + '" class="zona ' + (lleno ? 'llena' : 'vacia') + (n ? ' activa' : '') + '" data-zona="' + esc(lbl) + '" aria-label="' + esc(lbl) + '"><title>' + esc(lbl) + '</title>' +
        grupos[sid].map(function (p) { return '<polygon points="' + p + '" transform="translate(' + dx + ',0)"/>'; }).join('') + '</a>';
    }).join('');
    return '<g class="fig">' + neutros + zonas + '</g>';
  }
  return '<svg class="body" viewBox="-6 -4 232 254" role="img" aria-label="Cuerpo humano por músculos: delante y detrás. Pulsa un músculo.">' +
    figura('ant', 0) + figura('post', 120) +
    '<text x="50" y="247" text-anchor="middle">Delante</text><text x="170" y="247" text-anchor="middle">Detrás</text></svg>';
}
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
