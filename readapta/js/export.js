/* ===== Lo que se envía a la app Mateo QP =====
   Mismo formato que la hoja «Programas individuales · Mateo QP», pestaña PROGRAMAS:
   Sesión | Orden | Bloque | Ejercicio | Series | Reps | Carga / intensidad | RPE objetivo | RIR objetivo | Descanso | Registrar | Vídeo (enlace) | Indicaciones
   Solo salen las sesiones de la fase en la que está el jugador, una vez cada una, con el RPE de su semana.
   Las de fases futuras no salen de aquí hasta que Mateo lo pasa de fase y vuelve a enviar. */
var SIN_REGISTRO = { general: 1, carrera: 1, futbol: 1, vel: 1 };
function prefijoApp(p) { return 'READAPT ' + (p.alias || p.nombre || 'Jugador') + ' ·'; }
function sesNombre(inj, key) { var s = inj.plan.sesiones[key]; return prefijoApp(player(inj.playerId) || {}) + ' F' + s.fase + ' ' + s.k; }
function filasSesion(inj, key, semana, semanas) {
  var name = sesNombre(inj, key);
  return inj.plan.sesiones[key].items.map(function (it, i) {
    var e = ex(it.ex) || { n: it.ex, b: 'general' };
    var carga = [it.t ? 'Tempo ' + it.t : '', e.id === 'sprint' ? sprintSemana(semana, semanas) + ' % vel. máx.' : ''].filter(Boolean).join(' · ');
    return [name, i + 1, KB.bloques[e.b] || e.b, e.n, it.s, it.r, carga, rpeSemana(it, semana, semanas), '', it.d || '', SIN_REGISTRO[e.b] ? 'No' : 'Sí', e.url || '', [it.x, e.cues, e.caut].filter(Boolean).join(' ')];
  });
}
/* { nombres: [...], filas: [...] } de la fase actual; las sesiones vacías no se envían */
function programaApp(inj) {
  if (!inj || !inj.plan || inj.estado === 'alta') return { nombres: [], filas: [] };
  var w = semanaActual(inj), keys = sesionesFase(inj).filter(function (k) { return inj.plan.sesiones[k].items.length; });
  return { nombres: keys.map(function (k) { return sesNombre(inj, k); }), filas: keys.reduce(function (a, k) { return a.concat(filasSesion(inj, k, w.semana, w.semanas)); }, []) };
}
/* huella de lo enviado, para saber si hay cambios sin enviar */
function firma(inj) { var t = JSON.stringify(programaApp(inj).filas), h = 0; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return h.toString(36) + '-' + t.length; }

function descargar(nombre, texto, tipo) {
  var b = new Blob([texto], { type: tipo || 'text/plain;charset=utf-8' }), a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
