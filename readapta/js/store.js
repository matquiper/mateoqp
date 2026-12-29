/* ===== Mateo QP · Readaptación — DATOS DE MATEO (se guardan en este navegador) =====
   Jugadores, lesiones, programas, evaluaciones, apuntes propios y ejercicios añadidos.
   Nada sale del ordenador salvo lo que Mateo envía a la app o exporta. Copia de seguridad: Exportar → archivo .json */
var STORE_KEY = 'mqp-readapta-v1';
var DB = (function () {
  var empty = { players: [], injuries: [], notes: {}, customEx: [], exEdits: {}, customStructs: [], v: 1 };
  try { var d = JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); if (d && d.v) { for (var k in empty) if (!(k in d)) d[k] = empty[k]; return d; } } catch (e) {}
  return empty;
})();
/* guardar es solo guardar: nada se manda a la app desde aquí (se envía a mano, con el botón de cada jugador) */
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(DB)); } catch (e) { alert('No se pudo guardar en este navegador: ' + e.message); } }
function uid(p) { return (p || 'x') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* ---- fechas (siempre 'AAAA-MM-DD', sin horas, para no tener líos de zona horaria) ---- */
function todayISO() { var d = new Date(); return iso(d); }
function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function parseISO(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function addDays(s, n) { var d = parseISO(s); d.setDate(d.getDate() + n); return iso(d); }
function diffDays(a, b) { return Math.round((parseISO(b) - parseISO(a)) / 864e5); }
var DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
var DIAS_C = ['D', 'L', 'M', 'X', 'J', 'V', 'S'];
var MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
function wd(s) { return parseISO(s).getDay(); }
function fmt(s, largo) { if (!s) return '—'; var d = parseISO(s); return (largo ? DIAS[d.getDay()] + ' ' : '') + d.getDate() + ' ' + MESES[d.getMonth()]; }
function fmtES(s) { var d = parseISO(s); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0') + '/' + d.getFullYear(); }

/* ---- base de conocimiento + lo de Mateo ---- */
function allStructs() { return KB.estructuras.concat(DB.customStructs); }
/* «Otra zona»: para lesiones que no están en el mapa (cadera, muñeca…). No sale en la Biblioteca */
var OTRA = { id: 'otra', nombre: 'Otra zona', estado: 'pendiente', alias: [] };
function struct(id) { return id === 'otra' ? OTRA : allStructs().filter(function (s) { return s.id === id; })[0]; }
/* quién lleva al jugador (player.gestion). Solo a los de «yo» se les puede enviar algo */
var GRUPOS = [['yo', 'Lo llevo yo'], ['fisio', 'Con el fisio'], ['pausa', 'En pausa']];
function grupoN(g) { var x = GRUPOS.filter(function (y) { return y[0] === g; })[0]; return x ? x[1] : 'Sin asignar'; }
function lesionActiva(pid) { return DB.injuries.filter(function (i) { return i.playerId === pid && i.estado !== 'alta'; }).slice(-1)[0]; }
function clave(n) { return norm(n).replace(/\s+/g, ' '); }
function porAlias(n) { var k = clave(n); return DB.players.filter(function (p) { return clave(p.alias || p.nombre) === k; })[0]; }
function allEx() {
  return KB.ejercicios.map(function (e) { var ed = DB.exEdits[e.id]; return ed ? Object.assign({}, e, ed) : e; }).concat(DB.customEx);
}
function ex(id) { return allEx().filter(function (e) { return e.id === id; })[0]; }
function player(id) { return DB.players.filter(function (p) { return p.id === id; })[0]; }
function injury(id) { return DB.injuries.filter(function (i) { return i.id === id; })[0]; }
function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }
function searchStructs(q) {
  q = norm(q); if (!q) return [];
  return allStructs().map(function (s) {
    var names = [s.nombre].concat(s.alias || []).map(norm), best = 9;
    names.forEach(function (n) { if (n === q) best = Math.min(best, 0); else if (n.indexOf(q) === 0) best = Math.min(best, 1); else if (n.indexOf(q) >= 0) best = Math.min(best, 2); });
    return { s: s, score: best };
  }).filter(function (x) { return x.score < 9; }).sort(function (a, b) { return a.score - b.score; }).map(function (x) { return x.s; });
}

/* ---- lo que cambia según la estructura: la rodilla trae sus propias fases, criterios, tests, coadyuvantes, cicatrización y cirugías ---- */
function SX(sid) { return struct(sid) || {}; }
function fasesDe(sid) { return SX(sid).fases || KB.fases; }
function criteriosDe(sid, n) { var c = (SX(sid).criterios || KB.criterios)[n] || []; return n === 4 && KB.criteriosVuelta ? c.concat(KB.criteriosVuelta.filter(function (x) { return !x.e || x.e.indexOf(sid) >= 0; })) : c; }
function testsDe(sid) { return KB.tests.filter(function (t) { return !t.e || t.e.indexOf('*') >= 0 || t.e.indexOf(sid) >= 0; }); }
function coadDe(sid) { return SX(sid).coadyuvantes || KB.coadyuvantes; }
function cicatrizDe(sid) { return SX(sid).cicatrizacion || KB.general.cicatrizacion; }
function localizDe(sid) { return SX(sid).localizaciones || KB.clasificaciones.localizacion; }
