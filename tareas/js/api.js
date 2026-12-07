/* ===== Conexión con el script de Mateo QP (las tareas viven en su hoja de microciclos, no en GitHub) ===== */
var API = (function () {
  var URL = 'https://script.google.com/macros/s/AKfycbwc3olKYGCV3EhmonuU-YqbjGDY4EtcDLfZx2FOlMlprLYZkZWp4wtcIykR1aax5PoV/exec';
  var KEY = 'mqp-tareas-conn';
  var LOCAL = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  function leer(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  /* conexión propia del diario o, si no, la de la app Mateo QP de este navegador (admin o cuerpo técnico) */
  function conn() {
    var c = leer(KEY); if (c && (c.key || c.t)) return c;
    var q = leer('mqp-conn');
    if (q && q.key) return { key: q.key, deApp: true, rol: 'admin' };
    if (q && q.t && (q.rol === 'staff' || q.rol === 'admin')) return { t: q.t, deApp: true, rol: q.rol, nombre: q.nombre };
    return null;
  }
  function demo() { return LOCAL && !conn(); }
  function guardar(c) { try { if (c) localStorage.setItem(KEY, JSON.stringify(c)); else localStorage.removeItem(KEY); } catch (e) {} }
  function post(body) {
    return fetch(URL, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); });
  }
  function llamar(op, extra) {
    if (demo()) return DEMO(op, extra || {});
    var c = conn(); if (!c) return Promise.reject(Object.assign(Error('Entra en Ajustes con tu clave para ver el diario.'), { sinConexion: true }));
    var body = c.key ? { k: c.key } : { t: c.t }; body.tareas = Object.assign({ op: op }, extra || {});
    return post(body).then(function (r) {
      if (!r || r.ok === false) {
        var e = r && r.error || 'Respuesta no válida';
        if (e === 'clave' || e === 'sesion') throw Object.assign(Error('La clave o la sesión ya no valen. Vuelve a entrar en Ajustes.'), { sinConexion: true });
        if (e === 'ocupado') throw Error('La hoja está ocupada. Prueba otra vez en unos segundos.');
        throw Error(e);
      }
      return r;
    });
  }
  function entrarStaff(nombre, pin) {
    return post({ login: { tipo: 'staff', nombre: nombre, pin: pin } }).then(function (r) {
      if (!r || !r.ok) throw Error(r && r.error || 'No se pudo entrar');
      guardar({ t: r.t, rol: 'staff', nombre: r.perfil.nombre }); return r;
    });
  }
  function probarClave(k) {
    return post({ k: k, tareas: { op: 'list' } }).then(function (r) {
      if (!r || r.ok === false) throw Error(r && r.error === 'clave' ? 'Clave incorrecta.' : (r && r.error) || 'No se pudo conectar');
      guardar({ key: k, rol: 'admin' }); return r;
    });
  }

  /* ---- modo de prueba (solo en este ordenador, localhost, sin clave): todo en localStorage ---- */
  function DEMO(op, q) {
    var K = 'mqp-tareas-demo', db = leer(K) || { tareas: [], imgs: {}, sig: 1 };
    var save = function () { localStorage.setItem(K, JSON.stringify(db)); };
    return new Promise(function (res) {
      setTimeout(function () {
        if (op === 'list') return res({ ok: true, tareas: db.tareas, rol: 'admin' });
        if (op === 'img') { var o = {}; (q.ids || []).forEach(function (i) { if (db.imgs[i]) o[i] = db.imgs[i]; }); return res({ ok: true, imgs: o }); }
        if (op === 'imgput') { var id = 'I' + Math.random().toString(36).slice(2, 12); db.imgs[id] = q.data; save(); return res({ ok: true, id: id }); }
        if (op === 'save') {
          var t = JSON.parse(JSON.stringify(q.tarea)), i = db.tareas.findIndex(function (x) { return x.id === t.id; });
          if (i < 0) { t.id = 'T' + db.sig++; t.creada = new Date().toISOString(); t.autor = 'Mateo'; db.tareas.push(t); } else { t.creada = db.tareas[i].creada; t.autor = db.tareas[i].autor; db.tareas[i] = t; }
          t.actualizada = new Date().toISOString(); save(); return res({ ok: true, tarea: t });
        }
        if (op === 'del') { db.tareas = db.tareas.filter(function (x) { return x.id !== q.id; }); save(); return res({ ok: true }); }
        if (op === 'plan') {
          var hoy = new Date(), f = function (n) { var d = new Date(hoy.getTime() + n * 864e5); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); };
          var filas = []; [['Juvenil', 1, 'Martes'], ['Regional', 1, 'Martes'], ['Juvenil', 3, 'Jueves']].forEach(function (s, k) {
            [['1', 'Calentamiento', 'Movilidad articular dirigida'], ['2', 'Calentamiento', 'Circuito activación - CODS'], ['4', 'Parte principal', 'Tarea 1'], ['5', 'Parte principal', 'Tarea 2']].forEach(function (r, j) {
              var row = 100 + k * 10 + j, lk = (db.links || {})[row];
              filas.push({ row: row, f: f(s[1]), dia: s[2], eq: s[0], orden: r[0], parte: r[1], bloque: lk ? lk.n : r[2], tarea: lk ? lk.n : r[2], link: lk ? lk.u : '' });
            });
          });
          return res({ ok: true, filas: filas });
        }
        if (op === 'link') { var tt = db.tareas.filter(function (x) { return x.id === q.id; })[0]; db.links = db.links || {}; db.links[q.row] = { n: tt.nombre, u: location.href.split('#')[0] + '#' + tt.id }; save(); return res({ ok: true, res: { row: q.row, tarea: tt.nombre } }); }
        res({ ok: false, error: 'op' });
      }, 150);
    });
  }
  return { llamar: llamar, conn: conn, guardar: guardar, entrarStaff: entrarStaff, probarClave: probarClave, demo: demo, LOCAL: LOCAL, HOJA: 'https://docs.google.com/spreadsheets/d/1e-pCh7Sq9YhXqytNh3q3FMKEWYFaYc27cn6s-khbWBc/edit' };
})();
