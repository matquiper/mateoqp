/* ===== Exportar a la app Mateo QP =====
   Sale en el mismo formato que la hoja «Programas individuales · Mateo QP»:
   PROGRAMAS  : Sesión | Orden | Bloque | Ejercicio | Series | Reps | Carga / intensidad | RPE objetivo | RIR objetivo | Descanso | Registrar | Vídeo (enlace) | Indicaciones
   ORGANIZACIÓN: Jugador | Fecha | Día | Equipo ese día | Días al partido | Sugerencia | Sesión individual | Hecho | Notas | Auto
   JUGADORES  : Jugador | Equipo | Programa activo | Sesiones por semana | Activo | Notas | Entrena con el equipo | Elige él la sesión
   Así el jugador hace la readaptación en la app, serie a serie, y queda en REGISTRO y en CARGA como cualquier programa individual. */
var SIN_REGISTRO = { general: 1, carrera: 1, futbol: 1, vel: 1 };
function sesNombre(inj, key, semana) {
  var p = player(inj.playerId) || {}, s = inj.plan.sesiones[key];
  return 'READAPT ' + (p.alias || p.nombre || 'Jugador') + ' · F' + s.fase + ' S' + (semana + 1) + ' ' + s.k;
}
function filasSesion(inj, key, semana, semanas) {
  var s = inj.plan.sesiones[key], name = sesNombre(inj, key, semana);
  return s.items.map(function (it, i) {
    var e = ex(it.ex) || { n: it.ex, b: 'general' };
    var carga = [it.t ? 'Tempo ' + it.t : '', e.id === 'sprint' ? sprintSemana(semana, semanas) + ' % vel. máx.' : ''].filter(Boolean).join(' · ');
    var ind = [it.x, e.cues, e.caut].filter(Boolean).join(' ');
    return [name, i + 1, KB.bloques[e.b] || e.b, e.n, it.s, it.r, carga, rpeSemana(it, semana, semanas), '', it.d || '', SIN_REGISTRO[e.b] ? 'No' : 'Sí', e.url || '', ind];
  });
}
/* sin fecha: ventana móvil desde hace una semana hasta dentro de 8 (una LCA entera serían cientos de filas); se renueva sola cada semana */
var VENTANA_DIAS = 56;
function exportar(inj, desde, hasta) {
  var p = player(inj.playerId) || {}, alias = p.alias || p.nombre || '';
  if (!desde) { desde = addDays(todayISO(), -7); if (desde < inj.plan.inicio) desde = inj.plan.inicio; }
  if (!hasta) hasta = addDays(todayISO(), VENTANA_DIAS);
  var cal = calendario(inj, desde, hasta).filter(function (c) { return c.ses && inj.plan.sesiones[c.ses]; });
  var vistos = {}, prog = [], org = [];
  cal.forEach(function (c) {
    var k = c.ses + '|' + c.semana, name = sesNombre(inj, c.ses, c.semana);
    if (!vistos[k]) { vistos[k] = 1; prog = prog.concat(filasSesion(inj, c.ses, c.semana, c.semanas)); }
    var dia = DIAS[wd(c.fecha)]; dia = dia.charAt(0).toUpperCase() + dia.slice(1);
    org.push([alias, fmtES(c.fecha), dia, '', '', '', name, '', 'Readaptación · fase ' + c.fase + ' (' + fasesDe(inj.estructura)[c.fase - 1].corto + ')', '']);
  });
  var hoy = todayISO(), semanaHoy = cal.filter(function (c) { return c.fecha >= hoy; }).slice(0, (inj.dias || []).length || 3);
  var activo = semanaHoy.map(function (c) { return sesNombre(inj, c.ses, c.semana); }).filter(function (v, i, a) { return a.indexOf(v) === i; });
  var st = struct(inj.estructura) || {};
  var jug = [[alias, p.equipo || '', activo.join(', '), (inj.dias || []).length, 'Sí', 'Readaptación ' + (st.nombre || '').toLowerCase() + ' desde ' + fmtES(inj.fecha), 'No', 'No']];
  return { PROGRAMAS: prog, 'ORGANIZACIÓN': org, JUGADORES: jug, sesiones: Object.keys(vistos).length, dias: org.length };
}
function tsv(rows) { return rows.map(function (r) { return r.map(function (v) { return String(v == null ? '' : v).replace(/[\t\r\n]+/g, ' '); }).join('\t'); }).join('\n'); }
function csv(rows) { return '﻿' + rows.map(function (r) { return r.map(function (v) { v = String(v == null ? '' : v); return /[";\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\r\n'); }
function descargar(nombre, texto, tipo) {
  var b = new Blob([texto], { type: tipo || 'text/plain;charset=utf-8' }), a = document.createElement('a');
  a.href = URL.createObjectURL(b); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
/* el programa entero, con lo que sabemos de la lesión, para otra app o para guardarlo */
function programaJSON(inj) {
  var p = player(inj.playerId) || {};
  return {
    tipo: 'mateoqp-readaptacion', version: 1, exportado: todayISO(),
    jugador: { nombre: p.nombre, alias: p.alias, equipo: p.equipo, posicion: p.posicion },
    lesion: { estructura: inj.estructura, musculo: inj.musculo, lado: inj.lado, fecha: inj.fecha, mecanismo: inj.mecanismo, sistema: inj.sistema, grado: inj.grado, munich: inj.munich, localizacion: inj.localizacion, previa: !!inj.previa, notas: inj.notas || '' },
    fases: fasesFechas(inj).map(function (f) { var K = fasesDe(inj.estructura)[f.n - 1]; return { fase: f.n, nombre: K.nombre, inicio: f.inicio, fin: f.fin, objetivos: K.objetivos, criterios: criteriosDe(inj.estructura, f.n).map(function (c) { return c.t; }) }; }),
    sesiones: Object.keys(inj.plan.sesiones).map(function (k) { var s = inj.plan.sesiones[k]; return { id: k, fase: s.fase, nombre: s.n, ejercicios: s.items.map(function (it) { var e = ex(it.ex) || {}; return { id: it.ex, nombre: e.n, series: it.s, reps: it.r, rpe: it.rpe, tempo: it.t, descanso: it.d, nota: it.x, video: e.url || e.v || '' }; }) }; }),
    calendario: calendario(inj).map(function (c) { return { fecha: c.fecha, fase: c.fase, sesion: c.ses || null }; }),
    evaluaciones: inj.evals || []
  };
}
