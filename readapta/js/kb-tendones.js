/* ===== Mateo QP · Readaptación — TENDONES (tendinopatía rotuliana y aquílea) =====
   Fuentes: Tema 3 y Práctica 3 de la asignatura (Carballeira); Ranson, Joyce y McGuigan (2016, cap. 15 de Joyce y Lewindon);
   Mascaró et al. (2018); Kongsgaard et al. (2009); Scattone Silva et al. (2024) y Song et al. (2023), índices de carga de 35 ejercicios;
   Cook y Purdam (2009); Cook (2018); Rio et al. (2015, 2016); Silbernagel et al. (2007, 2019); Magnusson y Kjaer (2019).
   Modelo común: el dolor se monitoriza (regla de las 24 h) y la carga progresa de isométrico → fuerza pesada y lenta (ICA-VL/HSR)
   → excéntrico y fuerza funcional → carga elástica (CEA) y vuelta. Cada tendón tiene sus ejercicios, criterios y tipos.
   Las duraciones mínimas de cada fase (minDias) son orientativas: las fija la web para que el calendario tenga sentido;
   lo que manda son los criterios. */
(function () {
  var T = ['tendon-rotuliano', 'aquiles'], TR = ['tendon-rotuliano'], AQ = ['aquiles'];

  /* ---------- TESTS PROPIOS DEL TENDÓN ---------- */
  KB.tests = KB.tests.concat([
    { id: 'tnCarga', n: 'Dolor en el test de carga diario', u: '/10', tipo: 'num', min: 0, max: 10, e: T, ayuda: 'Mismo test cada día y a la misma hora: sentadilla declinada unipodal (rotuliano) o elevación de talón unipodal (Aquiles). Es el test que manda (Mascaró et al., 2018).' },
    { id: 'tnSubida', n: 'Subida del dolor al día siguiente respecto al basal', u: 'puntos', tipo: 'num', min: -10, max: 10, e: T, ayuda: 'Verde ≤2: sigue o progresa · amarillo 2-4: mantén la carga · rojo >4: reduce o vuelve a la fase anterior (modelo de monitorización del dolor de Silbernagel).' },
    { id: 'nrsAvd', n: 'Dolor en las actividades diarias', u: '/10', tipo: 'num', min: 0, max: 10, e: T },
    { id: 'visaP', n: 'VISA-P (cuestionario del tendón rotuliano)', u: '/100', tipo: 'num', min: 0, max: 100, e: TR, ayuda: '0-30 severo, no puede practicar · 30-60 moderado, entrenamiento limitado · 60-80 leve-moderado, entrena con dolor · >80 casi asintomático. Cambia despacio: úsalo mes a mes, no a diario.' },
    { id: 'rigidez', n: 'Rigidez matutina', u: 'min', tipo: 'num', min: 0, max: 120, e: AQ, ayuda: 'En el Aquiles, el dolor y la rigidez al levantarse sirven para guiar la progresión.' },
    { id: 'heelRaise', n: 'Elevaciones de talón unipodales sin dolor significativo', u: 'reps', tipo: 'num', min: 0, max: 60, e: AQ }
  ]);
  /* el hop test (LSI) de la rodilla también es criterio de alta en los tendones */
  KB.tests.forEach(function (t) { if (t.id === 'lsiHop') t.e = t.e.concat(T); });

  /* ---------- EJERCICIOS ---------- */
  var ej = [
    /* --- comunes: acondicionamiento y carga elástica --- */
    { id: 'tn-bici', n: 'Bicicleta estática (acondicionamiento sin carga elástica)', b: 'general', a: 'con', f: [1, 2, 3], e: T, fuente: 'joyce-tendon',
      rx: { 1: { s: 1, r: "15-20'", rpe: [4, 5] }, 2: { s: 1, r: "20'", rpe: [5, 6] }, 3: { s: 4, r: "3'", rpe: [7, 8], x: 'Intervalos' } },
      cues: 'Mantiene la condición física sin las cargas de muelle (saltar, cambiar de dirección, esprintar) que más castigan al tendón.', caut: 'En temporada, un futbolista con tendinopatía puede hacer gran parte del calentamiento del equipo en bici, con skipping de baja amplitud y zancadas caminando (Joyce).' },
    { id: 'tn-pogo', n: 'Pogo jumps (saltos reactivos de tobillo)', b: 'vel', a: 'cea', f: [4], e: T, fuente: 'practica3',
      rx: { 4: { s: 3, r: '15-20', t: 'X0X0', x: 'Bilateral; parar si baja la reactividad' } },
      cues: 'Saltos continuos de poca amplitud y cadencia alta, contacto corto (<250 ms). Tobillo rígido: el tendón trabaja como un muelle.', caut: 'Solo con dolor ≤3/10 y si tolera bien la fuerza pesada y el excéntrico. Sin amortiguar con la cadera.' },
    { id: 'tn-salto-cajon', n: 'Salto a cajón (subir saltando)', b: 'vel', a: 'cea', f: [4], e: T, fuente: 'joyce-tendon',
      rx: { 4: { s: 3, r: '5', x: 'Primer salto que se reintroduce: la caída desde el pico es más corta y la fuerza menor' } },
      caut: 'Progresión de Joyce: subir al cajón → saltos en el suelo → caer desde una altura; de dos pies a uno.' },
    { id: 'tn-drop', n: 'Drop jump desde escalón', b: 'vel', a: 'cea', f: [4], e: T, fuente: 'practica3',
      rx: { 4: { s: 3, r: '6', t: 'X0X0', x: 'Altura de 15 cm al principio; después 20 y 30 cm' } },
      cues: 'Caer y rebotar al instante con el mínimo tiempo de contacto y las rodillas alineadas.', caut: 'No flexionar en exceso las rodillas. Es de las cargas más altas para el tendón (CEA corto).' },
    { id: 'tn-cea-uni', n: 'Progresión de CEA rápido unilateral', b: 'vel', a: 'cea', f: [4], e: T, fuente: 'practica3',
      rx: { 4: { s: 3, r: '10-15 c/l', x: 'Pogo unilateral con apoyo (pared o TRX) → libre en un eje → en varios ejes (2-3 × 10-15). Después salto unilateral tipo búlgara (3 × 5-6 por dirección) y drop jump unilateral (2-3 × 4-5)' } },
      caut: 'Avanzar solo si el dolor es ≤3/10, no hay rebote a las 24 h y el contacto sigue siendo reactivo.' },
    { id: 'tn-skip', n: 'Skipping suave y trote', b: 'carrera', a: 'cea', f: [3, 4], e: T, fuente: 'practica3',
      rx: { 3: { s: 2, r: '30 m', x: 'Skipping a ritmo moderado con el tobillo reactivo; después 2 × 30 m de trote suave en llano' }, 4: { s: 3, r: '30 m' } },
      caut: 'Solo con dolor ≤3/10. Parar en cuanto pase de 4/10.' },
    { id: 'tn-carrera', n: 'Vuelta a correr progresiva', b: 'carrera', a: 'cea', f: [3, 4], e: T, fuente: 'joyce-tendon',
      rx: { 3: { s: 4, r: '60-80 m', x: 'Zancadas a ritmo vivo cada 3 días; luego subir la velocidad y después la distancia' }, 4: { s: 1, r: "20'", x: 'Añadir aceleraciones, deceleraciones y cambios de dirección' } },
      caut: 'Las frenadas al bajar de un sprint y los aterrizajes son tan exigentes como la aceleración o más: introducirlos poco a poco.' },

    /* --- tendón rotuliano --- */
    { id: 'tr-wallsit', n: 'Wall sit (sentadilla isométrica en pared)', b: 'iso', a: 'iso', f: [1, 2, 3, 4], e: TR, fuente: 'practica3',
      rx: { 1: { s: 4, r: '30-45 s', rpe: [6, 8], x: '60-80 % de la contracción voluntaria máxima, rodillas a ~90°; descanso 1-2\'. En fase reactiva, hasta 3 veces al día (Mascaró)' },
            2: { s: 3, r: '45 s', rpe: [7, 8], x: 'Como analgesia antes de la fuerza' }, 3: { s: 3, r: '45 s', rpe: [7, 8] },
            4: { s: 4, r: '45 s', rpe: [7, 8], x: 'En temporada: después de las sesiones de alta carga del tendón, máximo 4 días por semana (Joyce)' } },
      cues: 'Espalda en la pared, muslos paralelos al suelo. Progresión: peso corporal → disco en el regazo; bilateral → unilateral.', caut: 'Dolor ≤4/10. Si la pierna empieza a vibrar, la carga ya es excesiva: parar y usar ese tiempo como referencia (Mascaró).' },
    { id: 'tr-isoext', n: 'Extensión de rodilla isométrica en máquina', b: 'iso', a: 'iso', f: [1, 2, 3, 4], e: TR, fuente: 'rio2015',
      rx: { 1: { s: 5, r: '45 s', rpe: [6, 8], x: '≈70 % de la contracción voluntaria máxima en rango medio; 2\' de descanso' },
            2: { s: 5, r: '45 s', rpe: [7, 8] }, 3: { s: 4, r: '45 s', rpe: [7, 8] }, 4: { s: 4, r: '45 s', rpe: [7, 8], x: 'Tras el entrenamiento con saltos' } },
      cues: 'Mantener la contracción fuerte sin dolor que suba.', caut: 'En Rio et al. (2015) quitó el dolor durante 45 min y redujo la inhibición del cuádriceps, pero en 6 jugadores; un estudio de réplica no lo reprodujo (Silbernagel et al., 2019). Útil para calmar, no imprescindible.' },
    { id: 'tr-squat-hsr', n: 'Sentadilla con barra pesada y lenta (HSR)', b: 'con', a: 'con', f: [2, 3, 4], e: TR, fuente: 'kongsgaard',
      rx: { 2: { s: 4, r: '15RM → 8RM', t: '3-0-3', x: 'Kongsgaard: 15RM la semana 1, 12RM semanas 2-3, 10RM semanas 4-5, 8RM semanas 6-8. 3 días por semana, 2-3\' entre series' },
            3: { s: 4, r: '8RM → 6RM', t: '3-1-3', x: '6RM en las semanas 9-12. Práctica: 3 × 6 con RIR 1-2' },
            4: { s: 3, r: '6', rpe: [8, 8], x: 'Mantenimiento 1-2 días por semana' } },
      cues: 'Sentadilla completa o media, rodillas sobre los pies y columna neutra. Usar metrónomo para el tempo.', caut: 'Dolor ≤4/10 y que no suba al día siguiente. 48 h entre sesiones: la síntesis de colágeno es máxima a las 36-72 h.' },
    { id: 'tr-prensa-hsr', n: 'Prensa de piernas pesada y lenta (HSR)', b: 'con', a: 'con', f: [2, 3], e: TR, fuente: 'kongsgaard',
      rx: { 2: { s: 4, r: '15RM → 8RM', t: '3-0-3', x: 'Misma progresión de repeticiones máximas que la sentadilla' }, 3: { s: 4, r: '8RM → 6RM', t: '3-0-3' } },
      cues: 'Desde la extensión completa hasta ~90° de rodilla.', caut: 'Si la flexión profunda duele, limitar el rango y ampliarlo cuando lo tolere.' },
    { id: 'tr-hack-hsr', n: 'Hack squat pesado y lento (HSR)', b: 'con', a: 'con', f: [2, 3], e: TR, fuente: 'kongsgaard',
      rx: { 2: { s: 4, r: '15RM → 8RM', t: '3-0-3' }, 3: { s: 4, r: '8RM → 6RM', t: '3-0-3' } }, caut: 'Tercer ejercicio del protocolo HSR de Kongsgaard (sentadilla, prensa y hack squat).' },
    { id: 'tr-legext', n: 'Extensión de rodilla con goma, polea o máquina', b: 'con', a: 'con', f: [2, 3], e: TR, fuente: 'practica3',
      rx: { 2: { s: 3, r: '10', rpe: [7, 8], t: '2-0-2 → 3-1-3', x: '70-80 % de carga' }, 3: { s: 3, r: '10', rpe: [7, 8], t: '3-1-3' } },
      cues: 'Sentado, extensión completa contra resistencia real.', caut: 'Progresar con una goma más dura o más peso.' },
    { id: 'tr-spanish', n: 'Spanish squat de 3 s', b: 'iso', a: 'iso', f: [2, 3], e: TR, fuente: 'silva',
      rx: { 2: { s: 4, r: '3 s × 5', rpe: [6, 7], x: 'Orientativo: dosis no definida en las fuentes' }, 3: { s: 4, r: '3 s × 6', rpe: [7, 8] } },
      cues: 'Goma por detrás de las rodillas y el peso hacia atrás, por detrás de los talones.', caut: 'Pico de carga moderado (≈2,8 veces el peso corporal) pero el impulso más alto de los 35 ejercicios: mucha carga acumulada (Silva et al., 2024).' },
    { id: 'tr-step', n: 'Step-up y step-down (20-30 cm)', b: 'con', a: 'con', f: [2, 3], e: TR, fuente: 'silva',
      rx: { 2: { s: 3, r: '10 c/l', rpe: [6, 7], x: 'Step-up bajo y step-down bajo: nivel 1 de carga del tendón (como caminar)' }, 3: { s: 3, r: '10 c/l', rpe: [7, 8], x: 'Step-down alto: nivel 2' } },
      caut: 'El step-down carga más que el step-up a la misma altura.' },
    { id: 'tr-bulgara', n: 'Sentadilla búlgara', b: 'con', a: 'con', f: [3, 4], e: TR, fuente: 'silva',
      rx: { 3: { s: 3, r: '8 c/l', rpe: [7, 8], t: '3-1-3' }, 4: { s: 3, r: '6 c/l', rpe: [8, 8] } },
      caut: 'Nivel 2 de carga del tendón rotuliano (índice 0,41), como la sentadilla unipodal a 60°.' },
    { id: 'tr-decline', n: 'Sentadilla declinada excéntrica (cuña de 25°)', b: 'exc', a: 'exc', f: [3, 4], e: TR, fuente: 'practica3',
      rx: { 3: { s: 3, r: '10-15', rpe: [6, 8], t: '3-0-2-0 → 3-0-1-0', x: 'Solo la bajada con la pierna afectada; subir con la sana o con las dos. Hasta ~60° de rodilla' },
            4: { s: 3, r: '10', rpe: [7, 8], x: 'Con lastre (mochila o discos) cuando resulte fácil' } },
      cues: 'Protocolo de Purdam: 3 × 15 dos veces al día durante 12 semanas.', caut: 'Es el ejercicio que más carga el tendón rotuliano (índice 0,747; nivel 3). Dolor tolerable ≤5/10 si no empeora a las 24 h; no pasar de 60° si el dolor supera 5/10. En temporada, el excéntrico aislado no mejoró a jugadores de voleibol (Visnes et al., en Joyce).' },
    { id: 'tr-escaleras', n: 'Carrera subiendo escaleras', b: 'carrera', a: 'cea', f: [4], e: TR, fuente: 'joyce-tendon',
      rx: { 4: { s: 4, r: '2-3 tramos', x: 'Primeras sesiones de carrera rápida: modula la carga del tendón rotuliano' } } },
    { id: 'tr-aterrizaje', n: 'Aterrizaje repartiendo la carga con la cadera', b: 'control', a: 'cea', f: [3, 4], e: TR, fuente: 'joyce-tendon',
      rx: { 3: { s: 3, r: '5', x: 'Caídas bilaterales desde altura baja' }, 4: { s: 3, r: '5 c/l', x: 'Unilaterales y con dirección' } },
      cues: 'Aterrizar con más flexión de cadera y tronco y menos «de puntillas».', caut: 'Saltar y caer sobre el antepié aumenta la carga del tendón rotuliano (Joyce).' },

    /* --- tendón de Aquiles --- */
    { id: 'aq-iso-gastro', n: 'Isométrico de gemelo (rodilla extendida)', b: 'iso', a: 'iso', f: [1, 2, 3, 4], e: AQ, fuente: 'practica3',
      rx: { 1: { s: 4, r: '30-45 s', rpe: [6, 8], x: '60-80 % de la contracción voluntaria máxima; descanso 1-2\'. Bilateral → unilateral' },
            2: { s: 3, r: '45 s', rpe: [7, 8], x: 'Unilateral con lastre' }, 3: { s: 3, r: '45 s', rpe: [7, 8] }, 4: { s: 4, r: '45 s', rpe: [7, 8], x: 'Tras las sesiones de alta carga, máximo 4 días por semana (Joyce)' } },
      cues: 'De pie, talón elevado al máximo y mantener. Insiste en el gastrocnemio.', caut: 'Si para de doler y luego se carga mucho en el campo, vigilar la respuesta a las 24 h.',
      si: { insercional: 'Insercional: en posición neutra, sin dejar caer el talón en flexión dorsal' } },
    { id: 'aq-iso-soleo', n: 'Isométrico de sóleo (rodilla flexionada)', b: 'iso', a: 'iso', f: [1, 2, 3], e: AQ, fuente: 'practica3',
      rx: { 1: { s: 4, r: '30-45 s', rpe: [6, 8], x: 'Sentado, rodilla a ~60°, disco en el muslo o un compañero presionando' }, 2: { s: 3, r: '45 s', rpe: [7, 8] }, 3: { s: 3, r: '45 s', rpe: [7, 8] } },
      cues: 'La rodilla flexionada aísla el sóleo: distinguir la sensación respecto al gemelo.' },
    { id: 'aq-calf-hsr', n: 'Elevación de talón con carga pesada y lenta (HSR)', b: 'con', a: 'con', f: [2, 3, 4], e: AQ, fuente: 'practica3',
      rx: { 2: { s: 4, r: '8', rpe: [7, 8], t: '2-0-2 → 3-1-2', x: '70-80 % de carga; bilateral → unilateral con mancuerna o disco. 3 días por semana' },
            3: { s: 4, r: '8 c/l', rpe: [7, 8], t: '3-1-2', x: 'Unilateral con carga' }, 4: { s: 3, r: '8 c/l', rpe: [8, 8], x: 'Mantenimiento' } },
      cues: 'Talones en el borde del escalón: de la flexión dorsal a la flexión plantar máxima. Metrónomo para el tempo.', caut: 'Criterio para pasar al excéntrico: 4 × 8 unilateral sin que empeore.',
      si: { insercional: 'Insercional: desde el suelo plano, de 0° a flexión plantar; nunca por debajo del plano del suelo' } },
    { id: 'aq-calf-sentado', n: 'Elevación de talón sentado con carga (sóleo)', b: 'con', a: 'con', f: [2, 3], e: AQ, fuente: 'practica3',
      rx: { 2: { s: 4, r: '8', rpe: [7, 8], t: '3-1-2', x: 'Dosis orientativa: la misma que de pie' }, 3: { s: 4, r: '8', rpe: [7, 8] } },
      cues: 'Rodilla flexionada y disco sobre el muslo.' },
    { id: 'aq-alfredson-gastro', cambia: { insercional: 'aq-calf-sentado' }, n: 'Alfredson: bajada excéntrica de talón con rodilla extendida', b: 'exc', a: 'exc', f: [3, 4], e: AQ, fuente: 'practica3',
      rx: { 3: { s: 3, r: '15 c/l', rpe: [6, 8], t: '3-0-2-0 → 3-0-1-0', x: 'Subir con las dos piernas y bajar lento (≥3 s) solo con la afectada. Protocolo original: 2 veces al día, 12 semanas' },
            4: { s: 3, r: '15 c/l', rpe: [7, 8], x: 'Añadir 10-15 kg cuando resulte fácil' } },
      cues: 'En el borde del escalón, hasta la flexión dorsal completa.', caut: 'Dolor hasta 5/10 aceptable si no empeora a las 24 h. 60-90 % de éxito en la porción media (Alfredson, 1998).',
      si: { insercional: 'CONTRAINDICADO en la insercional: sustituir por elevación de talón desde el suelo plano sin bajar del plano' } },
    { id: 'aq-alfredson-soleo', cambia: { insercional: 'aq-calf-sentado' }, n: 'Alfredson: bajada excéntrica de talón con rodilla flexionada', b: 'exc', a: 'exc', f: [3, 4], e: AQ, fuente: 'practica3',
      rx: { 3: { s: 3, r: '15 c/l', rpe: [6, 8], t: '3-0-2-0 → 3-0-1-0', x: 'Rodilla a ~20° para cargar el sóleo' }, 4: { s: 3, r: '15 c/l', rpe: [7, 8] } },
      caut: 'No compensar con el tobillo contrario.',
      si: { insercional: 'CONTRAINDICADO en la insercional: sustituir por elevación de talón sentado desde el suelo plano' } }
  ];
  KB.ejercicios = KB.ejercicios.concat(ej);
  /* generales que también sirven para los tendones */
  KB.ejercicios.forEach(function (e) {
    if (/^(sprint|hip-thrust)$/.test(e.id) && e.e.indexOf('tendon-rotuliano') < 0) e.e = e.e.concat(e.id === 'sprint' ? T : TR);
  });

  /* ---------- PIEZAS COMUNES ---------- */
  var tipos = [
    { id: 'reactiva', nombre: 'Reactiva', dias: [42, 84], texto: 'Respuesta aguda a una sobrecarga, reversible. Recuperación media de 6-12 semanas (Tema 3).' },
    { id: 'desestructurada', nombre: 'Desestructurada (disrepair)', dias: [90, 180], texto: 'Fallo en la reparación, parcialmente reversible. 3-6 meses (6-12 si es crónica).' },
    { id: 'degenerativa', nombre: 'Degenerativa', dias: [180, 365], texto: 'Cambios estructurales poco reversibles, pero la función se recupera. 6-12 meses (más de 12 si es crónica).' }
  ];
  var irritabilidad = [
    { id: 'baja', nombre: 'Baja: duele >24 h después y lo tolera', factor: 1, texto: 'Puede empezar con la fuerza pesada y lenta si el isométrico no duele.' },
    { id: 'media', nombre: 'Media: dolor ≈4/10 durante el ejercicio', factor: 1, texto: 'Isométricos y fuerza pesada y lenta con la regla de las 24 h.' },
    { id: 'alta', nombre: 'Alta: dolor >6/10 que persiste después', factor: 1, texto: 'Reducir la carga (no eliminarla) y empezar solo con isométricos, bilaterales y más cortos.' }
  ];
  var cicatrizacion = [
    { id: 'reactiva', nombre: 'Reactiva', etiqueta: 'reversible', dias: [0, 84], texto: 'Más proteoglicanos y agua: el tendón engorda. Sin cambios estructurales permanentes.', clave: 'Reducir la carga (no eliminarla) e isométricos. Nada de estiramientos agresivos ni excéntrico en la fase aguda.' },
    { id: 'desestructurada', nombre: 'Desestructurada', etiqueta: 'parcialmente reversible', dias: [84, 180], texto: 'Daño acumulado sin reparar, colágeno desordenado, más células y vasos con nervios.', clave: 'Isométrico + fuerza pesada y lenta (12RM → 6RM). Fase crítica: los errores son hacer demasiado o demasiado poco.' },
    { id: 'degenerativa', nombre: 'Degenerativa', etiqueta: 'poco reversible', dias: [180, 365], texto: 'Muerte celular focal, colágeno roto, neovascularización. Riesgo de rotura.', clave: 'Isométrico al 60-70 % (4-5 × 30-45 s) + excéntrico suave (30-50 % 1RM). La carga elástica, tarde y sin prisas.' }
  ];
  var conceptos = [
    { titulo: 'Regla del dolor (Silbernagel)', kv: [
      ['Verde · continuar', 'Dolor 0-3/10 durante el ejercicio y ≤2 puntos sobre el basal al día siguiente: misma carga o progresar.'],
      ['Amarillo · vigilar', 'Dolor 4-5/10 durante y 2-4 puntos al día siguiente: mantener la carga y no progresar esa semana.'],
      ['Rojo · parar', 'Dolor >5/10 durante o >4 puntos al día siguiente: reducir la carga o volver a la fase anterior.'],
      ['Cómo medirlo', 'El mismo test de carga cada día a la misma hora. El dolor no equivale a daño: se gestiona por su comportamiento, no por la ecografía o la RM.']
    ] },
    { titulo: 'Frecuencia según la respuesta (Mascaró)', kv: [
      ['Sube el dolor al día siguiente', '72 h entre sesiones de alta carga.'],
      ['No sube', '48 h entre sesiones de alta carga.'],
      ['Baja', 'Se puede subir la frecuencia o la intensidad.'],
      ['Qué tocar primero', 'La intensidad (quitar picos: sprints, cambios de dirección rápidos, saltos explosivos). La frecuencia es flexible. El volumen es lo menos agresivo si hay descanso suficiente.']
    ] },
    { titulo: 'Carga alta, media y baja del tendón (Joyce)', li: [
      'La regeneración tras una sesión de alta carga del tendón tarda 2-3 días: no encadenar días de carga alta.',
      'Organizar la semana con días de carga alta, media y baja; lo que hoy es carga alta (p. ej. isométricos con lastre) pasará a media y después a baja conforme el tendón se adapte.',
      'En temporada, un futbolista con antecedentes de tendinopatía: máximo 4 partidos o sesiones de fútbol en 7 días y solo 2 seguidos. En una recaída, 2-3 sesiones de alta carga por semana sin días seguidos.',
      'Los isométricos en temporada, justo después de la sesión de alta carga y como máximo 4 días por semana.'
    ] },
    { titulo: 'Lo que no hay que hacer (Cook, 2018)', li: [
      'Reposo completo: en 2 semanas baja la rigidez del tendón y se pierde fuerza.',
      'Estirar el tendón o trabajar en rango largo al principio: comprime la inserción.',
      'Fiarse de tratamientos pasivos (hielo, electroterapia): calman y el dolor vuelve al cargar.',
      'Masaje de fricción e inyecciones como primera opción.',
      'Usar la imagen para diagnosticar, pronosticar o medir la evolución: la patología sin dolor es muy frecuente y no cambia aunque mejore el dolor.',
      'Ignorar una subida de 2 o más puntos en el test de carga del día siguiente.',
      'Tener prisa: la rehabilitación necesita 3 meses o más.'
    ] }
  ];
  var coadyuvantes = [
    { id: 'tn-tnt', n: 'Metrónomo (ritmo externo)', fases: [1, 2, 3], texto: 'Hacer la fuerza al ritmo de un metrónomo o de una canción con un tempo fijo (tendon neuroplastic training) mejora el control del músculo y puede dar más analgesia que la fuerza sin ritmo (Rio et al., 2016).' },
    { id: 'tn-descarga', n: 'Descarga temporal', fases: [1], texto: 'En un tendón muy reactivo, quitar la carga del todo unos días ayuda a que se calme: cuñas de talón en ambos zapatos o, en un Aquiles muy doloroso e hinchado, bota y muletas. Solo unos días: después hay que volver a cargar (Joyce).' },
    { id: 'tn-pasivos', n: 'Frío y electroterapia', fases: [1], texto: 'Alivian el dolor un rato, pero no aumentan la tolerancia del tendón a la carga (Cook, 2018).' },
    { id: 'tn-inyecciones', n: 'Inyecciones (corticoides, PRP)', fases: [], texto: 'Los corticoides tienen buen efecto a corto plazo y malo a largo plazo en el tendón rotuliano (Kongsgaard et al., 2009). Las de sangre o PRP son controvertidas; solo si falla un buen programa de ejercicio (decisión médica). En la degenerativa se pueden valorar PRP o cirugía (Tema 3).' },
    { id: 'tn-no', n: 'Lo que no se recomienda', fases: [], texto: 'Reposo completo, estiramientos del tendón, masaje de fricción y decidir por la imagen (Cook, 2018). En la insercional del Aquiles, nada de bajar el talón por debajo del plano.' }
  ];
  var alertas = 'Derivar al médico si hay dolor nocturno o en reposo, inflamación difusa del tendón, dolor que empeora aunque se reduzca la carga, dolor a la palpación por encima del calcáneo (posible rotura parcial) o crepitación (Práctica 3).';

  function fases(t) {
    return [
      { n: 1, id: 'analgesia', nombre: 'Gestión de la carga e isométricos', corto: 'Isométricos', peso: 0.15, minDias: 7,
        objetivos: ['Identificar la fase del continuo y la irritabilidad', 'Quitar los picos de carga que lo provocaron (sin reposo total)', 'Calmar el dolor con isométricos', 'Mantener la condición física sin cargas de muelle'],
        contenidos: [t.iso, 'Bicicleta y trabajo de zonas no afectadas', 'Test de carga diario y regla de las 24 h', 'Isométricos: 4-5 × 30-45 s al 60-80 %, hasta 3 veces al día si es muy reactivo'],
        tiempo: '1-2 semanas', nrs: '≤4/10 en los isométricos', clave: t.isoCorto },
      { n: 2, id: 'hsr', nombre: 'Fuerza pesada y lenta (ICA-VL / HSR)', corto: 'Fuerza HSR', peso: 0.30, minDias: 21,
        objetivos: ['Remodelar el colágeno con carga alta a velocidad lenta', 'Recuperar la fuerza y la masa muscular', 'Progresar la carga semana a semana según la respuesta a las 24 h'],
        contenidos: [t.hsr, 'Tempo 3-1-3 con metrónomo, 70-85 % 1RM, 3 días por semana con 48 h de descanso', 'Progresión de Kongsgaard: 15RM → 12RM → 10RM → 8RM → 6RM en 12 semanas', 'Isométricos los días sin fuerza'],
        tiempo: '3-6+ semanas', nrs: '≤4/10 y sin subir al día siguiente', clave: t.hsrCorto },
      { n: 3, id: 'excentrico', nombre: 'Excéntrico y fuerza funcional', corto: 'Excéntrico', peso: 0.25, minDias: 14,
        objetivos: ['Mejorar las propiedades mecánicas del tendón', 'Pasar de la fuerza lenta a la funcional y después a la velocidad', 'Empezar a correr de forma progresiva'],
        contenidos: [t.exc, 'Fuerza pesada y lenta de mantenimiento', 'Skipping suave y zancadas cada 3 días'],
        tiempo: '3-6 semanas', nrs: '≤3/10 durante y al día siguiente', clave: t.excCorto },
      { n: 4, id: 'elastico', nombre: 'Carga elástica (CEA) y vuelta al fútbol', corto: 'CEA y vuelta', peso: 0.30, minDias: 14,
        objetivos: ['Recuperar la capacidad del tendón de almacenar y devolver energía', 'Progresar de bilateral a unilateral y de un eje a varios', 'Reintroducir sprint, frenadas, saltos y cambios de dirección', 'Volver al grupo con la carga semanal controlada'],
        contenidos: ['Pogo jumps → salto a cajón → drop jumps → CEA unilateral', 'Ejercicios rápidos cada 3 días; subir su número cada 5-6 días si el dolor no sube (Mascaró)', 'Carrera progresiva, aceleraciones, frenadas y cambios de dirección', 'Isométricos y fuerza de mantenimiento'],
        tiempo: '2-6 semanas', nrs: '≤3/10 y sin rebote a las 24 h', clave: 'Pogo jumps, drop jumps' }
    ];
  }
  function criteriosComunes(t) {
    return {
      1: [
        { id: 'tn-iso4', t: 'Dolor ≤4/10 durante los isométricos', test: 'nrsEjercicio', ok: function (e) { return e.nrsEjercicio != null ? e.nrsEjercicio <= 4 : null; }, fuente: 'practica3' },
        { id: 'tn-24h-1', t: 'Al día siguiente el test de carga no sube más de 2 puntos sobre el basal', test: 'tnSubida', ok: function (e) { return e.tnSubida != null ? e.tnSubida <= 2 : null; }, fuente: 'practica3' },
        { id: 'tn-reposo', t: 'Dolor en reposo <5/10', test: 'nrsReposo', ok: function (e) { return e.nrsReposo != null ? e.nrsReposo < 5 : null; }, fuente: 'tema3-tendon' }
      ],
      2: [
        { id: 'tn-hsr4', t: 'Dolor ≤4/10 durante la fuerza pesada y lenta', test: 'nrsEjercicio', ok: function (e) { return e.nrsEjercicio != null ? e.nrsEjercicio <= 4 : null; }, fuente: 'practica3' },
        { id: 'tn-24h-2', t: 'No empeora al día siguiente (variación ≤2 puntos)', test: 'tnSubida', ok: function (e) { return e.tnSubida != null ? e.tnSubida <= 2 : null; }, fuente: 'practica3' },
        t.critHsr
      ],
      3: [
        { id: 'tn-exc3', t: 'Dolor ≤3/10 durante el excéntrico y al día siguiente', test: 'nrsEjercicio', ok: function (e) { return e.nrsEjercicio != null ? e.nrsEjercicio <= 3 && (e.tnSubida == null || e.tnSubida <= 2) : null; }, fuente: 'practica3' },
        { id: 'tn-hsr34', t: 'Al menos 3-4 semanas de fuerza pesada y lenta bien toleradas', test: null, fuente: 'practica3' }
      ].concat(t.critExc || []),
      4: [
        { id: 'tn-avd', t: 'Dolor 0-2/10 en las actividades diarias', test: 'nrsAvd', ok: function (e) { return e.nrsAvd != null ? e.nrsAvd <= 2 : null; }, fuente: 'silbernagel2007' },
        { id: 'tn-diasig', t: 'Dolor 0-2/10 al día siguiente de entrenar', test: 'tnCarga', ok: function (e) { return e.tnCarga != null ? e.tnCarga <= 2 : null; }, fuente: 'silbernagel2007' },
        { id: 'tn-hop90', t: 'Hop tests con LSI ≥90 % respecto a la otra pierna', test: 'lsiHop', ok: function (e) { return e.lsiHop != null ? e.lsiHop >= 90 : null; }, fuente: 'silbernagel2007' },
        { id: 'tn-3meses', t: 'Al menos 3 meses de programa de carga progresiva bien tolerado (en una reactiva de primer episodio puede bastar menos)', test: null, fuente: 'silbernagel2007' },
        { id: 'tn-cea', t: 'Tolera saltos, sprint, frenadas y cambios de dirección sin rebote a las 24 h', test: null, fuente: 'joyce-tendon' }
      ].concat(t.critAlta || [])
    };
  }

  /* ---------- TENDÓN ROTULIANO ---------- */
  var rotuliano = {
    id: 'tendon-rotuliano', nombre: 'Tendón rotuliano', zona: 'rodilla', vista: 'ant', estado: 'completo',
    alias: ['rotuliano', 'tendon rotuliano', 'tendinopatia rotuliana', 'tendinitis rotuliana', 'rodilla del saltador', 'jumpers knee', 'patelar', 'tendon patelar', 'cuadricipital', 'tendon cuadricipital'],
    resumen: 'La tendinopatía rotuliana («rodilla del saltador») da dolor en el polo inferior de la rótula con los saltos, las escaleras y la sentadilla. Es 2-3 veces más frecuente en deportes de salto y cambio de dirección. No es una inflamación: se trata con carga progresiva y controlada, guiada por el dolor del día siguiente.',
    etiquetaParte: 'Tendón afectado', etiquetaLoc: 'Irritabilidad', etiquetaTipo: 'Fase del continuo (Cook y Purdam)',
    musculos: [
      { id: 'rotuliano', n: 'Tendón rotuliano (polo inferior de la rótula)', t: 'La presentación típica: dolor localizado que se reproduce a la palpación, empeora con saltos, escaleras y sentadilla y mejora con el calentamiento. Las tareas rápidas (saltos, carrera, cambios de dirección) son las que más lo cargan.', prioriza: ['tr-decline', 'tr-squat-hsr'] },
      { id: 'cuadricipital', n: 'Tendón cuadricipital (por encima de la rótula)', t: 'Se carga más con la flexión profunda de rodilla (sentadillas profundas): en él la flexión profunda también comprime el tendón contra el fémur. Limitar la carga en flexión profunda al principio.', prioriza: ['tr-squat-hsr'] },
      { id: 'donante-hth', n: 'Zona donante tras una plastia HTH del LCA', t: 'El dolor del tendón rotuliano es una complicación frecuente de la plastia hueso-tendón-hueso, probablemente por una carga demasiado prudente o demasiado agresiva. La tabla de cargas de los 35 ejercicios sirve para progresarla.' }
    ],
    mecanismos: [
      { id: 'pico', n: 'Pico de carga sobre una carga crónica baja', t: 'El tendón se lesiona cuando un pico de carga supera la carga crónica: p. ej. pliometría el primer día de pretemporada o volver a saltar tras una baja.', factor: 1 },
      { id: 'saltos', n: 'Volumen alto de saltos y cambios de dirección', t: 'Muchos ciclos cerca del límite de deformación (4-6 %) sin recuperación suficiente: el tendón no falla por una carga alta aislada, sino por acumulación.', factor: 1 },
      { id: 'tecnica', n: 'Técnica de salto y aterrizaje', t: 'Saltar y caer sobre el antepié aumenta la carga del tendón rotuliano; difícil de cambiar, así que se compensa con los demás factores.', factor: 1 },
      { id: 'otro', n: 'Otro o desconocido', t: 'Cambio de calzado, superficie o material, ganancia de peso, crecimiento rápido en jóvenes.', factor: 1 }
    ],
    tipos: tipos,
    localizaciones: irritabilidad,
    riesgo: [
      ['Cambios bruscos de carga', 'Subidas de volumen, frecuencia o intensidad, concentraciones o vuelta tras una baja larga. Progresar ≤10 % por semana (mejor 5 %) y cociente agudo:crónico <1,5 (Tema 3).'],
      ['Debilidad del cuádriceps', 'La atrofia por la patología larga se tiene que recuperar: más músculo protege el tendón.'],
      ['Rigidez de tobillo y biomecánica', 'Rigidez de tobillo, técnica de carrera, cambios de dirección y pivotes (Tema 3); rótula alta o inestable (Joyce).'],
      ['Calzado, superficie y material', 'Cambios de botas o de terreno: introducirlos poco a poco (Joyce).'],
      ['Edad y crecimiento', 'En jóvenes en crecimiento rápido, reducir las actividades de alta carga del tendón (Joyce).'],
      ['Composición corporal', 'El exceso de masa grasa sobrecarga los tendones del tren inferior (Joyce).']
    ],
    kpis: [['33 %', 'de prevalencia en deportistas jóvenes (hasta 45 % en voleibol de élite)'], ['2-3 ×', 'más incidencia en deportes de salto y cambio de dirección'], ['3+ meses', 'de rehabilitación para resultados buenos a largo plazo']],
    epidemiologia: 'La prevalencia de la tendinopatía rotuliana es del 33 % en deportistas jóvenes y llega al 45 % en el voleibol de élite (Silva et al., 2024). Es causa frecuente de abandono deportivo en jóvenes si no se maneja bien. También es una complicación habitual tras la plastia hueso-tendón-hueso del LCA.',
    evidencia: [
      'HSR (Kongsgaard et al., 2009): sentadilla, prensa y hack squat, 4 series, 3 días por semana durante 12 semanas (15RM → 6RM). Igual de eficaz que el excéntrico declinado a las 12 semanas y a los 6 meses, con más satisfacción, mejor estructura del tendón y más recambio de colágeno. Los corticoides mejoraron a corto plazo y empeoraron a los 6 meses.',
      'Carga de los 35 ejercicios (Silva et al., 2024): nivel 1 (bajo) caminar, step-up bajo (0,19), sentadilla bilateral a 60° (0,22), step-down bajo (0,29) y step-up alto (0,32); nivel 2 la mayoría de sentadillas, zancada, carrera, saltos y aterrizajes; nivel 3 (alto) salto máximo unipodal hacia delante (0,67), saltos repetidos unipodales (0,67), CMJ unipodal (0,71), correr y cambiar de dirección (0,73) y sentadilla declinada unipodal (0,75).',
      'La sentadilla a 60° da la mitad del pico de carga que la completa, y la unipodal no dobla la carga de la bilateral; la declinada unipodal es la única sentadilla con más pico de carga que correr (Silva et al., 2024).',
      'Song et al. (2023): las sentadillas y los ejercicios con mucha flexión de rodilla cargan más el tendón cuadricipital y la articulación femoropatelar; las tareas rápidas (carrera, saltos) bajan en esos dos rankings. Elegir el ejercicio según la estructura que se quiere proteger.',
      'Isométricos (Rio et al., 2015): 5 × 45 s al 70 % quitaron el dolor de la sentadilla declinada (de 7,0 a 0,2/10) durante 45 min y aumentaron la fuerza un 19 %, en 6 jugadores de voleibol. Silbernagel et al. (2019): no se replicó y no superan a los isotónicos; la fuerza progresiva sigue siendo la base.',
      'Mascaró et al. (2018): isométricos 4-5 × 40 s (30-60 s) con 1-2\' de descanso, 3 veces al día al principio; después isotónico lento 4 × 6-8 (4 s + 4 s) en días alternos, subiendo la carga cada 2-3 días si el dolor es ≤4/10; después velocidad y ejercicios rápidos (3 × 6-8, 2\' de descanso) cada 3 días.',
      'Joyce: para volver a saltar, primero subir a un cajón, luego saltos en el suelo y al final caer desde una altura; de dos piernas a una. Las primeras carreras rápidas, subiendo escaleras.'
    ],
    preguntas: [
      'Jugador con 4/10 al empezar el calentamiento que se le quita y vuelve al final: reactiva con posible paso a desestructurada. Isométricos 4-5 × 45 s al 70 % (semanas 1-2), isotónico lento sin bajar de 90° (3-6) y HSR con rango completo y saltos de bilateral a unilateral (7-12). Ni reposo total ni ignorar el calendario.',
      'NPS 3/10 al bajar escaleras que sube a 6/10 tras los pogo jumps: el tendón no tolera aún la carga reactiva. Quitar los saltos, comprobar que vuelve al basal en 24 h (si no, bajar también la fuerza) y no saltarse etapas: isométrico → isotónico lento → isotónico rápido → pliometría.',
      '¿Por qué tarda más que el músculo? El tendón tiene pocas células y casi no tiene vasos: el recambio de colágeno se mide en semanas o meses. El jugador se siente listo antes que su tendón: ahí está el origen de la mayoría de recaídas.'
    ],
    fases: fases({ iso: 'Wall sit y extensión de rodilla isométrica', isoCorto: 'Wall sit, isométrico', hsr: 'Sentadilla, prensa y hack squat pesados y lentos; extensión de rodilla con goma o polea; step-up y step-down', hsrCorto: 'Sentadilla HSR', exc: 'Sentadilla declinada excéntrica (cuña de 25°), sentadilla búlgara, aterrizajes con la cadera', excCorto: 'Sentadilla declinada' }),
    criterios: criteriosComunes({
      critHsr: { id: 'tr-sq38', t: '3 × 8 de sentadilla con barra sin exacerbación', test: null, fuente: 'practica3' },
      critAlta: [{ id: 'tr-visa80', t: 'VISA-P >80', test: 'visaP', ok: function (e) { return e.visaP != null ? e.visaP > 80 : null; }, fuente: 'tema3-tendon' }]
    }),
    cicatrizacion: cicatrizacion, cicatrizBarra: false, cicatrizTitulo: 'Continuo de la tendinopatía (Cook y Purdam, 2009)',
    cicatrizNota: 'No es una línea de tiempo: el tendón puede ir y volver entre fases, y distintas zonas pueden estar en fases distintas. El tratamiento se adapta a la fase de hoy.',
    coadyuvantes: coadyuvantes, conceptos: conceptos,
    altaMsg: 'Alta registrada. Mantén la fuerza pesada (sentadilla) 1-2 veces por semana y controla la carga semanal de saltos: sin subidas >10 % por semana.',
    clasificacion: [
      { titulo: 'El continuo y qué carga usar', cab: ['Fase', 'Qué pasa', 'Carga', 'Recuperación'], filas: [
        ['Reactiva', 'Respuesta aguda a la sobrecarga; tendón más grueso; reversible', 'Reducir (no eliminar) e isométricos; sin estiramientos agresivos ni excéntrico agudo', '6-12 semanas'],
        ['Desestructurada', 'Fallo de reparación, colágeno desordenado, vasos y nervios', 'Isométrico + fuerza pesada y lenta 12RM → 6RM', '3-6 meses (crónica 6-12)'],
        ['Degenerativa', 'Muerte celular focal, cambios poco reversibles, riesgo de rotura', 'Isométrico al 60-70 % + excéntrico suave; carga elástica tardía; valorar PRP o cirugía', '6-12 meses (crónica >12)']
      ] },
      { titulo: 'VISA-P', kv: [['0-30', 'Severo: no puede practicar.'], ['30-60', 'Moderado: entrenamiento limitado.'], ['60-80', 'Leve-moderado: entrena con dolor.'], ['>80', 'Casi asintomático: criterio para la fase específica.'], ['Uso', 'Responde poco a los cambios cortos: mejor mes a mes (Mascaró).']] },
      { titulo: 'Carga del tendón rotuliano por ejercicio (Silva et al., 2024)', cab: ['Nivel', 'Ejercicios (índice de carga)'], filas: [
        ['1 · bajo', 'Caminar (0,11), step-up bajo (0,19), sentadilla bilateral 60° (0,22), step-down bajo (0,29), step-up alto (0,32)'],
        ['2 · medio', 'Saltos laterales bilaterales (0,40-0,45), búlgara (0,41), sentadilla sumo (0,41), unipodal 60° (0,41), sentadilla completa (0,43), step-down alto (0,44), zancada (0,47), caídas uni y bilaterales (0,51-0,52), split jumps (0,55), drop jump bilateral (0,56), Spanish squat 3 s (0,56), correr y frenar (0,57), sentadilla unipodal completa (0,58), CMJ bilateral (0,61), carrera (0,61)'],
        ['3 · alto', 'Salto máximo unipodal adelante (0,67), saltos unipodales repetidos (0,67), CMJ unipodal (0,71), correr y cambiar de dirección (0,73), sentadilla declinada unipodal (0,75)']
      ] },
      { titulo: 'Señales de alarma: derivar al médico', kv: [['Cuándo', alertas]] }
    ]
  };

  /* ---------- TENDÓN DE AQUILES ---------- */
  var aquiles = {
    id: 'aquiles', nombre: 'Tendón de Aquiles', zona: 'aquiles', vista: 'post', estado: 'completo',
    alias: ['aquiles', 'tendon de aquiles', 'tendinopatia aquilea', 'tendinitis aquilea', 'aquileo', 'talon'],
    resumen: 'La tendinopatía aquílea puede ser de la porción media (a 2-6 cm del calcáneo, por tracción) o insercional (a menos de 2 cm, por tracción y compresión). La diferencia cambia el tratamiento: en la insercional no se baja el talón por debajo del plano del suelo.',
    etiquetaParte: 'Porción afectada', etiquetaLoc: 'Irritabilidad', etiquetaTipo: 'Fase del continuo (Cook y Purdam)',
    musculos: [
      { id: 'media', n: 'Porción media (2-6 cm del calcáneo)', t: 'Tracción pura. La flexión dorsal es terapéutica y el protocolo de Alfredson está indicado. Mejor pronóstico.', prioriza: ['aq-alfredson-gastro', 'aq-calf-hsr'] },
      { id: 'insercional', n: 'Insercional (<2 cm o en el hueso)', t: 'Tracción más compresión del tendón contra el calcáneo en flexión dorsal, que agrava los síntomas. Alfredson contraindicado; ejercicios desde el suelo plano y en rango de 0° a flexión plantar. Pronóstico más lento. Vigilar el roce del calzado (Haglund).', prioriza: ['aq-calf-hsr'] }
    ],
    mecanismos: [
      { id: 'pico', n: 'Pico de carga sobre una carga crónica baja', t: 'Subida brusca de volumen o intensidad de carrera, sprints o saltos tras un periodo de poca carga.', factor: 1 },
      { id: 'carrera', n: 'Volumen alto de carrera', t: 'Carga de tracción repetida: el principal mecanismo en corredores.', factor: 1 },
      { id: 'compresion', n: 'Compresión en la inserción', t: 'Flexión dorsal mantenida o repetida, estiramientos, cuestas, calzado que roza el talón.', factor: 1 },
      { id: 'otro', n: 'Otro o desconocido', t: 'Cambio de botas, terreno o superficie; ganancia de peso.', factor: 1 }
    ],
    tipos: tipos,
    localizaciones: irritabilidad,
    riesgo: [
      ['Cambios bruscos de carga', 'Progresar ≤10 % por semana (mejor 5 %), descargas periódicas y cociente agudo:crónico <1,5 (Tema 3).'],
      ['Debilidad del tríceps sural', 'Trabajo de gemelo y sóleo como rutina, también en prevención.'],
      ['Rigidez de tobillo', 'La flexión dorsal limitada aumenta el riesgo (Tema 3).'],
      ['Pronación excesiva o rápida', 'Comba el Aquiles hacia dentro; calzado adecuado (Joyce).'],
      ['Calzado y terreno', 'Cambios de botas, tacos, cuestas, arena o asfalto: introducirlos poco a poco y rotar 2-3 pares (Joyce).'],
      ['Edad y composición corporal', 'El tendón se degrada con la edad y sufre con el exceso de masa grasa (Joyce). Tras los 17 años el recambio de colágeno es limitado (Mascaró).']
    ],
    kpis: [['2,35/1000', 'adultos de 21-60 años al año (35 % ligado al deporte)'], ['97 %', 'de las roturas espontáneas tenían cambios degenerativos'], ['3+ meses', 'de programa de carga antes de volver']],
    epidemiologia: 'La incidencia de la tendinopatía aquílea es de 1,85 por 1000 en la población general y de 2,35 por 1000 en adultos de 21-60 años; el 35 % se relaciona con el deporte (Mascaró et al., 2018). En 891 roturas espontáneas, el 97 % tenía cambios degenerativos previos, y la mayoría de quienes se rompen el tendón nunca tuvo dolor (Cook, 2018).',
    evidencia: [
      'Alfredson (1998): 3 × 15 con rodilla extendida y 3 × 15 con rodilla flexionada, 2 veces al día, 12 semanas; dolor hasta 5/10 aceptable; 60-90 % de éxito en la porción media. No sirve para la insercional.',
      'La fuerza pesada y lenta (HSR) consigue lo mismo que el Alfredson con más adherencia y satisfacción (Beyer et al., 2015, citado en la Práctica 3 y en Mascaró).',
      'Silbernagel et al. (2007): con el modelo de monitorización del dolor el jugador puede seguir haciendo deporte durante la rehabilitación sin empeorar la recuperación.',
      'Isométricos: en el Aquiles, 45 s de isométrico pesado no redujeron el dolor de forma relevante y a algunos les aumentó (O\'Neill et al., en Silbernagel et al., 2019). Si no alivian, empezar por la fuerza isotónica.',
      'Mascaró et al. (2018): en el Aquiles el dolor y la rigidez matutinos son una buena guía de progresión; la síntesis neta de colágeno llega a las 36-72 h tras el ejercicio intenso (en las primeras 24-36 h predomina la degradación).',
      'Joyce: el futbolista con dolor aquíleo crónico puede hacer el calentamiento del equipo en bici con skipping de baja amplitud y zancadas caminando; en una crisis muy reactiva, unos días de bota y muletas o cuñas de talón.',
      'Para que se adapte el tendón (no solo el dolor) hace falta tiempo: tras 11 semanas de entrenamiento la síntesis de colágeno sigue elevada y la degradación ya no (Mascaró et al., 2018).'
    ],
    preguntas: [
      'Corredora con tendinopatía insercional: ¿Alfredson? No en su forma original. Rango de 0° a flexión plantar, desde el suelo plano, nunca flexión dorsal pasiva; primero concéntrico, después excéntrico en rango neutro; al final, flexión dorsal activa controlada.',
      '¿Por qué separar gemelo y sóleo? La rodilla extendida carga el gemelo; la flexionada lo deja corto y aísla el sóleo, que también tira del Aquiles.',
      'Clasificar por tipo de carga: tracción pura (isométrico en neutro, prensa en rango parcial) → tracción con poca compresión (HSR en rango medio, excéntrico desde el suelo) → tracción con mucha compresión (Alfredson desde escalón, drop jumps) → carga reactiva (pogos, saltos). En la insercional, las dos primeras.'
    ],
    fases: fases({ iso: 'Isométrico de gemelo (rodilla extendida) y de sóleo (rodilla flexionada)', isoCorto: 'Isométrico de gemelo y sóleo', hsr: 'Elevación de talón con carga de pie y sentado, de bilateral a unilateral', hsrCorto: 'Elevación de talón HSR', exc: 'Alfredson con rodilla extendida y flexionada (solo porción media)', excCorto: 'Alfredson' }),
    criterios: criteriosComunes({
      critHsr: { id: 'aq-calf48', t: '4 × 8 de elevación de talón unilateral sin exacerbación', test: null, fuente: 'practica3' },
      critExc: [{ id: 'aq-hr10', t: '10 elevaciones de talón unipodales sin dolor significativo', test: 'heelRaise', ok: function (e) { return e.heelRaise != null ? e.heelRaise >= 10 : null; }, fuente: 'practica3' }],
      critAlta: [
        { id: 'aq-rigidez', t: 'Rigidez matutina <5 minutos', test: 'rigidez', ok: function (e) { return e.rigidez != null ? e.rigidez < 5 : null; }, fuente: 'silbernagel2007' },
        { id: 'aq-hr10-alta', t: '10 elevaciones de talón unipodales sin dolor significativo', test: 'heelRaise', ok: function (e) { return e.heelRaise != null ? e.heelRaise >= 10 : null; }, fuente: 'silbernagel2007' }
      ]
    }),
    cicatrizacion: cicatrizacion, cicatrizBarra: false, cicatrizTitulo: 'Continuo de la tendinopatía (Cook y Purdam, 2009)',
    cicatrizNota: 'No es una línea de tiempo: el tendón puede ir y volver entre fases, y distintas zonas pueden estar en fases distintas. El tratamiento se adapta a la fase de hoy.',
    coadyuvantes: coadyuvantes, conceptos: conceptos,
    altaMsg: 'Alta registrada. Mantén la elevación de talón con carga (gemelo y sóleo) 2 veces por semana y controla las subidas de carrera y sprint.',
    clasificacion: [
      { titulo: 'Porción media frente a insercional', cab: ['', 'Porción media', 'Insercional'], filas: [
        ['Localización', '2-6 cm del calcáneo', '<2 cm o en el hueso'],
        ['Mecanismo', 'Tracción pura', 'Tracción + compresión'],
        ['Flexión dorsal', 'Terapéutica', 'Agrava los síntomas'],
        ['Alfredson', 'Indicado', 'Contraindicado'],
        ['Pronóstico', 'Mejor', 'Más lento']
      ] },
      { titulo: 'El continuo y qué carga usar', cab: ['Fase', 'Carga', 'Recuperación'], filas: [
        ['Reactiva', 'Reducir (no eliminar) e isométricos', '6-12 semanas'],
        ['Desestructurada', 'Isométrico + fuerza pesada y lenta 12RM → 6RM', '3-6 meses (crónica 6-12)'],
        ['Degenerativa', 'Isométrico al 60-70 % + excéntrico suave; elástico tardío; valorar PRP o cirugía', '6-12 meses (crónica >12)']
      ] },
      { titulo: 'Insercional: cómo adaptar los ejercicios', kv: [
        ['Rango', 'De 0° (neutro) a flexión plantar. Nunca flexión dorsal pasiva.'],
        ['Dónde', 'Desde el suelo plano, no desde el borde del escalón.'],
        ['Progresión', 'Isométrico en neutro → isotónico en rango medio → al final, flexión dorsal activa controlada.'],
        ['Otros', 'Nada de estiramientos de gemelo. Revisar el roce del calzado con el talón.']
      ] },
      { titulo: 'Señales de alarma: derivar al médico', kv: [['Cuándo', alertas]] }
    ]
  };

  KB.estructuras = KB.estructuras.map(function (s) { return s.id === 'aquiles' ? aquiles : s; });
  var iR = KB.estructuras.map(function (s) { return s.id; }).indexOf('rodilla');
  KB.estructuras.splice(iR + 1, 0, rotuliano);

  /* ---------- SESIONES POR FASE ---------- */
  KB.plantillas['tendon-rotuliano'] = {
    1: [{ k: 'A', n: 'Isométricos y condición física', ej: ['tr-wallsit', 'tr-isoext', 'tn-bici', 'no-afectadas', 'planchas'] }],
    2: [{ k: 'A', n: 'Fuerza pesada y lenta', ej: ['tr-wallsit', 'tr-squat-hsr', 'tr-prensa-hsr', 'tr-hack-hsr', 'tr-legext'] },
        { k: 'B', n: 'Isométricos y control', ej: ['tn-bici', 'tr-isoext', 'tr-spanish', 'tr-step', 'planchas', 'no-afectadas'] }],
    3: [{ k: 'A', n: 'Excéntrico y fuerza', ej: ['tr-isoext', 'tr-decline', 'tr-squat-hsr', 'tr-bulgara', 'tr-legext'] },
        { k: 'B', n: 'Funcional y carrera', ej: ['tn-bici', 'tr-step', 'hip-thrust', 'tr-aterrizaje', 'tn-skip', 'tn-carrera', 'tr-wallsit'] }],
    4: [{ k: 'D1', n: 'Carga elástica', ej: ['tn-pogo', 'tn-salto-cajon', 'tn-drop', 'tn-cea-uni', 'tr-aterrizaje', 'tr-isoext'] },
        { k: 'D2', n: 'Fuerza de mantenimiento', ej: ['tr-squat-hsr', 'tr-decline', 'tr-bulgara', 'tr-wallsit'] },
        { k: 'D3', n: 'Carrera y fútbol', ej: ['tn-skip', 'tn-carrera', 'tr-escaleras', 'sprint', 'cod', 'tecnica', 'situaciones'] }]
  };
  KB.plantillas.aquiles = {
    1: [{ k: 'A', n: 'Isométricos y condición física', ej: ['aq-iso-gastro', 'aq-iso-soleo', 'tn-bici', 'no-afectadas', 'planchas'] }],
    2: [{ k: 'A', n: 'Fuerza pesada y lenta', ej: ['aq-iso-gastro', 'aq-calf-hsr', 'aq-calf-sentado', 'lado-sano'] },
        { k: 'B', n: 'Isométricos y condición física', ej: ['tn-bici', 'aq-iso-gastro', 'aq-iso-soleo', 'planchas', 'no-afectadas'] }],
    3: [{ k: 'A', n: 'Excéntrico', ej: ['aq-iso-soleo', 'aq-alfredson-gastro', 'aq-alfredson-soleo', 'aq-calf-hsr'] },
        { k: 'B', n: 'Fuerza y carrera', ej: ['tn-bici', 'aq-calf-hsr', 'aq-calf-sentado', 'tn-skip', 'tn-carrera'] }],
    4: [{ k: 'D1', n: 'Carga elástica', ej: ['tn-pogo', 'tn-salto-cajon', 'tn-drop', 'tn-cea-uni', 'aq-iso-gastro'] },
        { k: 'D2', n: 'Fuerza de mantenimiento', ej: ['aq-calf-hsr', 'aq-alfredson-gastro', 'aq-alfredson-soleo'] },
        { k: 'D3', n: 'Carrera y fútbol', ej: ['tn-skip', 'tn-carrera', 'sprint', 'cod', 'tecnica', 'situaciones'] }]
  };

  /* ---------- FUENTES ---------- */
  KB.fuentes = KB.fuentes.concat([
    { id: 'tema3-tendon', tipo: 'apuntes de clase', anio: 2026, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Carballeira, E. (2026). Lesiones tendinosas: tendinopatía rotuliana y aquílea [Apuntes de clase, Tema 3, Módulo II]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Epidemiología, estructura y propiedades mecánicas del tendón, continuo de la tendinopatía, irritabilidad, patomecánica (tracción y compresión), presentación rotuliana y aquílea, principios de carga (analgesia, fuerza, elasticidad), protocolos de Alfredson y del excéntrico declinado, tiempos de recuperación y prevención.',
      hallazgos: ['El dolor tiene una relación débil con la estructura: no decidir solo por ecografía o RM.', 'El tendón trabaja cerca del 4-6 % de deformación en muchas acciones; falla por acumular carga submáxima sin recuperación.', 'Progresión: isométrico → HSR (dolor en reposo <5) → excéntrico (<4 en ejercicio) → CEA (<3 a las 24 h) → específico (VISA >80).', 'Recuperación: reactiva 6-12 semanas, desestructurada 3-6 meses, degenerativa 6-12 meses.', 'Prevención: subir la carga ≤10 % por semana (mejor 5 %), cociente agudo:crónico <1,5, HSR en pretemporada y gemelo-sóleo como rutina.'],
      aplicacion: 'Fases, tipos y tiempos, irritabilidad, criterios de paso y prevención de los dos tendones.' },
    { id: 'practica3', tipo: 'práctica', anio: 2026, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Carballeira, E. (2026). Práctica 3. Lesiones tendinosas: Aquiles y rotuliano [Guion de prácticas]. Grado en Ciencias de la Actividad Física y del Deporte, Universidad de La Laguna.',
      resumen: 'Sesión práctica en cuatro bloques (isométricos, ICA-VL/HSR, excéntrico y CEA) con dosis, tempos, criterios para pasar de bloque, el modelo de monitorización del dolor de Silbernagel, criterios de vuelta al deporte, señales de alarma y casos resueltos.',
      hallazgos: ['Isométricos 3 × 30-45 s al 60-80 % de la CVM; pasar con dolor ≤4/10 y ≤2 puntos al día siguiente.', 'HSR: sentadilla 3 × 6 RIR 1-2, extensión de rodilla 3 × 10 y elevación de talón 4 × 8 a tempo 3-1-3; pasar con 3 × 8 de sentadilla o 4 × 8 de talón unilateral sin exacerbación.', 'Excéntrico: Alfredson 3 × 15 y declinada 3 × 10; pasar a CEA con ≤3/10, 10 elevaciones de talón y 3-4 semanas de HSR.', 'Vuelta: dolor 0-2/10 en AVD y al día siguiente, rigidez matutina <5 min, LSI de hop ≥90 % y al menos 3 meses de programa.'],
      aplicacion: 'Ejercicios y dosis de los tendones, regla del dolor y criterios de todas las fases.' },
    { id: 'joyce-tendon', tipo: 'libro', anio: 2016, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Ranson, C., Joyce, D., y McGuigan, P. (2016). Tendon injuries. En D. Joyce y D. Lewindon (Eds.), Sports injury prevention and rehabilitation: Integrating medicine and science for performance solutions (cap. 15). Routledge.',
      resumen: 'Capítulo sobre la tendinopatía centrado en su manejo durante la temporada: función del tendón, mecanotransducción, factores de riesgo extrínsecos e intrínsecos, estadios, organización de la carga en días de carga alta, media y baja, isométricos en temporada y vuelta progresiva a correr y saltar.',
      hallazgos: ['La regeneración tras una sesión de carga alta del tendón tarda 2-3 días: no repetir carga alta en días seguidos.', 'Isométricos en temporada: como máximo 4 días por semana (solo una vez en días seguidos), justo después de la carga alta.', 'Futbolista con antecedentes: máximo 4 partidos o sesiones en 7 días, solo 2 seguidos.', 'Volver a saltar: subir al cajón → saltos en el suelo → caer desde altura; de dos piernas a una. Las primeras carreras, subiendo escaleras.', 'Nota: el texto del PDF sale cifrado y sin cifras; algunas tablas no se pudieron leer.'],
      aplicacion: 'Gestión de la carga en temporada, factores de riesgo, coadyuvantes y progresión de la fase 4.' },
    { id: 'mascaro', tipo: 'artículo', anio: 2018, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Mascaró, A., Cos, M. À., Morral, A., Roig, A., Purdam, C., y Cook, J. (2018). Load management in tendinopathy: Clinical progression for Achilles and patellar tendinopathy. Apunts. Medicina de l\'Esport, 53(197), 19-27. https://doi.org/10.1016/j.apunts.2017.11.005',
      resumen: 'Protocolo clínico de progresión de la carga en las tendinopatías rotuliana y aquílea: isométrico, fuerza, fuerza funcional, velocidad y pliometría, con reglas de dosificación según el dolor del día siguiente.',
      hallazgos: ['Isométricos 4-5 × 40 s (30-60 s), 1-2\' de descanso, 3 veces al día; parar cuando el músculo vibra.', 'Isotónico lento 4 × 6-8 (4 s + 4 s) en días alternos; subir la carga cada 2-3 días con dolor ≤4/10.', 'Rápidos 3 × 6-8, 2\' de descanso, cada 3 días; subir su número cada 5-6 días si el dolor no sube.', 'Si el dolor sube al día siguiente, 72 h entre sesiones de carga alta; si no, 48 h; si baja, subir frecuencia o intensidad.', 'Se modifica primero la intensidad, después la frecuencia; el volumen es lo menos agresivo.'],
      aplicacion: 'Regla de frecuencia, dosis de isométricos y progresión de la fase 4.' },
    { id: 'kongsgaard', tipo: 'artículo', anio: 2009, estructura: 'tendon-rotuliano', estado: 'procesada',
      cita: 'Kongsgaard, M., Kovanen, V., Aagaard, P., Doessing, S., Hansen, P., Laursen, A. H., Kaldau, N. C., Kjaer, M., y Magnusson, S. P. (2009). Corticosteroid injections, eccentric decline squat training and heavy slow resistance training in patellar tendinopathy. Scandinavian Journal of Medicine & Science in Sports, 19(6), 790-802. https://doi.org/10.1111/j.1600-0838.2009.00949.x',
      resumen: 'Ensayo aleatorizado de 12 semanas (39 pacientes) que compara corticoides, excéntrico en plano declinado y fuerza pesada y lenta (HSR) en la tendinopatía rotuliana, con seguimiento a 6 meses.',
      hallazgos: ['HSR: sentadilla, prensa y hack squat, 4 series, 3 días por semana; 15RM (semana 1), 12RM (2-3), 10RM (4-5), 8RM (6-8) y 6RM (9-12).', 'Excéntrico declinado: 3 × 15 dos veces al día, 12 semanas, a 25°.', 'Los tres mejoraron a las 12 semanas; a los 6 meses los corticoides empeoraron y HSR y excéntrico se mantuvieron.', 'HSR dio más satisfacción, mejor estructura del tendón y más recambio de colágeno.'],
      aplicacion: 'Progresión de las repeticiones máximas en la fase 2 y coadyuvantes.' },
    { id: 'silva', tipo: 'artículo', anio: 2024, estructura: 'tendon-rotuliano', estado: 'procesada',
      cita: 'Scattone Silva, R., Song, K., Hullfish, T. J., Sprague, A., Silbernagel, K. G., y Baxter, J. R. (2024). Patellar tendon load progression during rehabilitation exercises: Implications for the treatment of patellar tendon injuries. Medicine & Science in Sports & Exercise, 56(3), 545-552. https://doi.org/10.1249/MSS.0000000000003323',
      resumen: 'Análisis biomecánico de 20 adultos sanos en 35 ejercicios de rehabilitación para ordenar la carga del tendón rotuliano con un índice que combina pico, impulso y velocidad de carga, en tres niveles.',
      hallazgos: ['Índice de 0,106 (caminar) a 0,747 (sentadilla declinada unipodal).', 'Nivel 1: picos de 0,8-2,7 veces el peso corporal; nivel 2: 2,8-5,0; nivel 3: 4,6-5,5.', 'La sentadilla a 60° da la mitad del pico que la completa; la unipodal no dobla la bilateral.', 'Útil también para progresar la carga tras la plastia HTH del LCA.'],
      aplicacion: 'Tabla de carga por ejercicio y elección de ejercicios del tendón rotuliano.' },
    { id: 'song', tipo: 'artículo', anio: 2023, estructura: 'tendon-rotuliano', estado: 'procesada',
      cita: 'Song, K., Scattone Silva, R., Hullfish, T. J., Silbernagel, K. G., y Baxter, J. R. (2023). Loading levels in patellar tendon, quadriceps tendon, and patellofemoral joint across 35 rehabilitation exercises. University of Pennsylvania Orthopaedic Journal, 33, 133-135.',
      resumen: 'Índices de carga del tendón rotuliano, el cuadricipital y la articulación femoropatelar en 35 ejercicios.',
      hallazgos: ['Casi todos los ejercicios son de carga moderada; hay pocos de carga baja: prudencia al elegir los primeros.', 'La sentadilla declinada unipodal es el único ejercicio de nivel alto en las tres estructuras.', 'La flexión profunda sube la carga del cuadricipital y la femoropatelar; carrera y saltos bajan en esos rankings.'],
      aplicacion: 'Tendón cuadricipital y elección de ejercicios según la estructura dolorosa.' },
    { id: 'cook-continuo', tipo: 'artículo', anio: 2009, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Cook, J. L., y Purdam, C. R. (2009). Is tendon pathology a continuum? A pathology model to explain the clinical presentation of load-induced tendinopathy. British Journal of Sports Medicine, 43(6), 409-416. https://doi.org/10.1136/bjsm.2008.051193',
      resumen: 'Propone el continuo de la tendinopatía (reactiva, desestructurada y degenerativa) para colocar cada tratamiento según la presentación clínica.',
      hallazgos: ['Las fases no son estancas: un tendón degenerativo puede volverse reactivo ante una subida brusca de carga.', 'Distintas zonas del mismo tendón pueden estar en fases distintas.'],
      aplicacion: 'Tipos de lesión, continuo y elección de la carga.' },
    { id: 'cook2018', tipo: 'artículo', anio: 2018, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Cook, J. L. (2018). Ten treatments to avoid in patients with lower limb tendon pain. British Journal of Sports Medicine, 52(14), 882. https://doi.org/10.1136/bjsports-2018-099045',
      resumen: 'Editorial con diez tratamientos que no ayudan en la tendinopatía del tren inferior.',
      hallazgos: ['El reposo completo baja la rigidez del tendón en 2 semanas.', 'Una subida de 2 o más puntos en el test de carga diario obliga a reducir la carga.', 'No estirar el tendón, no usar fricción, no decidir por la imagen, no tener prisa (3 meses o más).'],
      aplicacion: 'Lo que no hay que hacer y coadyuvantes no recomendados.' },
    { id: 'rio2015', tipo: 'artículo', anio: 2015, estructura: 'tendon-rotuliano', estado: 'procesada',
      cita: 'Rio, E., Kidgell, D., Purdam, C., Gaida, J., Moseley, G. L., Pearce, A. J., y Cook, J. (2015). Isometric exercise induces analgesia and reduces inhibition in patellar tendinopathy. British Journal of Sports Medicine, 49(19), 1277-1283. https://doi.org/10.1136/bjsports-2014-094386',
      resumen: 'Estudio cruzado en 6 jugadores de voleibol que compara una sesión de isométricos con una de isotónicos.',
      hallazgos: ['El dolor en la sentadilla declinada bajó de 7,0 a 0,2/10 con isométricos y de 6,3 a 3,8 con isotónicos; el efecto duró 45 min.', 'Los isométricos liberaron la inhibición cortical y aumentaron la fuerza máxima un 19 %.'],
      aplicacion: 'Isométricos de la fase 1 y uso en temporada.' },
    { id: 'rio2016', tipo: 'artículo', anio: 2016, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Rio, E., Kidgell, D., Moseley, G. L., Gaida, J., Docking, S., Purdam, C., y Cook, J. (2016). Tendon neuroplastic training: Changing the way we think about tendon rehabilitation: A narrative review. British Journal of Sports Medicine, 50(4), 209-215. https://doi.org/10.1136/bjsports-2015-095215',
      resumen: 'Propone combinar la fuerza pesada con un ritmo externo (metrónomo o señal visual) para trabajar a la vez la capacidad del tendón y el control cortical del músculo.',
      hallazgos: ['La fuerza con ritmo externo, a diferencia de la autorregulada, aumenta la excitabilidad y reduce la inhibición en el miembro entrenado y en el contrario.'],
      aplicacion: 'Uso del metrónomo en la fuerza (coadyuvantes).' },
    { id: 'silbernagel2019', tipo: 'artículo', anio: 2019, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Silbernagel, K. G., Vicenzino, B. T., Rathleff, M. S., y Thorborg, K. (2019). Isometric exercise for acute pain relief: Is it relevant in tendinopathy management? British Journal of Sports Medicine, 53(21), 1330-1331. https://doi.org/10.1136/bjsports-2019-100591',
      resumen: 'Editorial crítica con el uso de los isométricos como primer paso obligatorio en la tendinopatía.',
      hallazgos: ['El estudio original de Rio no se replicó y los isométricos no superaron a los isotónicos ni en el Aquiles, la fascia plantar o el codo.', 'La fuerza progresiva sin sesgo de tipo de contracción y el modelo de monitorización del dolor permiten seguir con el deporte.'],
      aplicacion: 'Matiz sobre los isométricos: útiles para calmar, no imprescindibles.' },
    { id: 'silbernagel2007', tipo: 'artículo', anio: 2007, estructura: 'aquiles', estado: 'procesada',
      cita: 'Silbernagel, K. G., Thomeé, R., Eriksson, B. I., y Karlsson, J. (2007). Continued sports activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy: A randomized controlled study. The American Journal of Sports Medicine, 35(6), 897-906. https://doi.org/10.1177/0363546506298279',
      resumen: 'Ensayo aleatorizado que muestra que, con un modelo de monitorización del dolor, se puede seguir haciendo deporte durante la rehabilitación de la tendinopatía aquílea sin empeorar el resultado. El PDF de la carpeta es una imagen: se ha procesado a través de la Práctica 3, que recoge el modelo y los criterios de vuelta.',
      hallazgos: ['Semáforo: verde 0-3/10 durante y ≤2 al día siguiente; amarillo 4-5 y 2-4; rojo >5 y >4.', 'Criterios de vuelta: dolor 0-2/10 en AVD y al día siguiente, rigidez matutina <5 min, 10 elevaciones de talón, LSI de hop ≥90 %, ≥3 meses de programa.'],
      aplicacion: 'Regla del dolor y criterios de alta de los tendones.' },
    { id: 'magnusson', tipo: 'artículo', anio: 2019, estructura: 'tendon-rotuliano, aquiles', estado: 'procesada',
      cita: 'Magnusson, S. P., y Kjaer, M. (2019). The impact of loading, unloading, ageing and injury on the human tendon. The Journal of Physiology, 597(5), 1283-1298. https://doi.org/10.1113/JP275450',
      resumen: 'Revisión de cómo responde el tendón a la carga, la descarga, la edad y la lesión desde el punto de vista celular, molecular y mecánico.',
      hallazgos: ['El tendón es un tejido con pocas células y mucha matriz de colágeno tipo I: se adapta, pero despacio.', 'Usado como base fisiológica de la regla de 48-72 h entre cargas altas (junto con Mascaró et al., 2018).'],
      aplicacion: 'Justificación de los tiempos de recuperación entre sesiones.' }
  ]);
})();
