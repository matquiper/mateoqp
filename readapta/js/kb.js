/* ===== Mateo QP · Readaptación — BASE DE CONOCIMIENTO =====
   Aquí va todo lo que Mateo me pasa (apuntes, prácticas, lecturas). Crece por estructuras.
   Lo que Mateo escribe desde la web (sus apuntes, ejercicios nuevos) se guarda aparte, en el navegador (store.js),
   y se suma a esto. Para añadir una estructura nueva: copiar el bloque de «isquiosurales» y rellenarlo. */
var KB = {
  version: '2026-12-01',

  /* ---------- FUENTES ---------- */
  sources: {
    tema2: 'Carballeira, E. Tema 2 · Lesiones musculares: pautas para la readaptación al ejercicio. Prevención de Lesiones y Readaptación (ULL, Módulo II).',
    practica2: 'Carballeira, E. Práctica 2 · Lesiones musculares: isquiosurales. ULL, CAFYD.',
    heiderscheit: 'Heiderscheit et al. (2010). Hamstring strain injuries: recommendations for diagnosis, rehabilitation and injury prevention. JOSPT.',
    mendiguchia: 'Mendiguchia et al. (2017). A multifactorial, criteria-based progressive algorithm for hamstring injury treatment. MSSE 49(7).',
    maeo: 'Maeo et al. (2024). Hamstrings hypertrophy is specific to the training exercise: Nordic hamstring versus lengthened state eccentric training.',
    askling: 'Askling et al. — protocolo L (lengthening) y H-test (referenciado en Mendiguchia 2017).',
    joyce: 'Joyce & Lewindon. Sports Injury Prevention and Rehabilitation, cap. 14 (Muscle injuries).',
    lahti: 'Lahti et al. Protocolo multifactorial de cribado y programa individualizado de reducción de riesgo de lesión de isquiosurales en fútbol profesional.',
    pollock: 'Pollock et al. (2014). British Athletics Muscle Injury Classification (BAMIC). Ampliación: no está en los apuntes del tema.'
  },

  /* ---------- CONCEPTOS GENERALES DE LESIÓN MUSCULAR (tema 2) ---------- */
  general: {
    definicion: 'Daño estructural o funcional del tejido muscular producido generalmente por una carga mecánica excesiva, que altera la integridad de las fibras y la función contráctil.',
    epidemiologia: [
      ['35-55 %', 'de las lesiones deportivas son musculares (fútbol, atletismo)'],
      ['16-31 %', 'de reincidencia en el primer año'],
      ['12-18 días', 'de baja media en lesiones de grado II (fútbol profesional)']
    ],
    tipos: [
      ['Intrínseca · indirecta / sin contacto', 'Sprint, salto, cambio de dirección. Ej.: rotura de isquiosurales, gemelos, cuádriceps.'],
      ['Intrínseca · fatiga / sobrecarga', 'Microlesiones acumuladas por exceso de entrenamiento. Ej.: sobrecarga del aductor.'],
      ['Extrínseca · directa / contusión', 'Impacto con objeto o adversario. Ej.: contusión cuadricipital.'],
      ['Extrínseca · laceración', 'Herida penetrante que rompe la continuidad muscular. Poco frecuente en deporte.']
    ],
    musculo: [
      ['Fibra muscular', 'Unidad contráctil funcional, contiene miofibrillas.'],
      ['Unión miotendinosa (UMT)', 'Zona de mayor concentración de estrés: punto de lesión frecuente.'],
      ['Endomisio, perimisio y epimisio', 'Capas de tejido conjuntivo que condicionan la extensión de la lesión.'],
      ['Fibras tipo I y tipo II', 'Las tipo II (rápidas) dan más potencia y son más susceptibles a la lesión en sprint.']
    ],
    cicatrizacion: [
      { id: 'inflamatoria', nombre: 'Inflamatoria', dias: [0, 5], texto: 'Día 0-1: rotura de fibras y capilares, hematoma, necrosis segmentaria. Día 1-3: neutrófilos y macrófagos M1 (limpieza). Día 2-5: macrófagos M2, activación de células satélite, inicio de síntesis de colágeno.', clave: 'No eliminar la inflamación con AINEs masivos. PEACE & LOVE mejor que RICE. Compresión y elevación sí. Ejercicio suave desde el día 1-3: mejora la orientación del colágeno y reduce la cicatriz fibrosa.' },
      { id: 'regeneracion', nombre: 'Regeneración', dias: [5, 21], texto: 'Proliferación y fusión de células satélite, miotubos (fibras inmaduras), síntesis acelerada de colágeno tipo III, angiogénesis y reinervación.', clave: 'La cicatriz fibrosa compite con la fibra nueva: la carga mecánica progresiva guía la regeneración hacia tejido funcional.' },
      { id: 'remodelacion', nombre: 'Remodelación', dias: [21, 90], texto: 'Maduración de la fibra, paso de colágeno III a tipo I, reorganización longitudinal y recuperación de la capacidad de transmitir fuerza. En roturas completas puede pasar de 6 meses.', clave: 'Tras la lesión se pierde longitud fascicular (más riesgo de relesión): el excéntrico la restaura. Sin carga el colágeno se orienta al azar; con carga, en sentido longitudinal.' }
    ],
    activaciones: [
      { id: 'iso', nombre: 'Isométrica', texto: 'Tensión sin cambio de longitud. Específica del ángulo (±15°). Poco strain: segura al inicio. Efecto analgésico a partir de 30 s.', cuando: 'Días 1-7, con dolor, fases tempranas. Ej.: bridge, wall squat, prensa.', limite: 'No transfiere a todo el rango.' },
      { id: 'exc', nombre: 'Excéntrica', texto: 'El músculo se alarga mientras genera tensión. Más tensión que la concéntrica. Aumenta la longitud fascicular (≈35 % tras 6 semanas).', cuando: 'La lesión en sprint ocurre con el músculo alargándose: el excéntrico recrea ese ambiente de forma controlada. Nordic, SL-RDL, sliding leg curl.', limite: 'Progresión: bilateral → unilateral → con carga → con velocidad.' },
      { id: 'con', nombre: 'Concéntrica', texto: 'Acortamiento con producción de fuerza. Menos tensión que la excéntrica. Base del trabajo de fuerza.', cuando: 'Tras tolerar el excéntrico. Progresión por RPE 6-8.', limite: '' },
      { id: 'cea', nombre: 'Ciclo estiramiento-acortamiento (CEA)', texto: 'Frenado excéntrico + isometría + impulso concéntrico. CEA corto (<250 ms): saltos y sprint. CEA largo (>250 ms): ejercicios básicos.', cuando: 'Solo cuando tolera el excéntrico máximo sin dolor y con LSI de fuerza >85 %.', limite: '' }
    ],
    seleccion: [
      ['Rango de movimiento', 'Parcial → completo → final de rango con carga. La UMT se adapta a la posición en que se entrena.'],
      ['Velocidad', 'El tejido se adapta a la velocidad: lento → controlado → explosivo.'],
      ['Longitud muscular', 'Entrenar en posición elongada (cadera flexionada y rodilla extendida). Ej.: Nordic, SL-RDL.'],
      ['Especificidad del gesto', 'El ejercicio final replica el gesto lesional: si fue en sprint, se acaba con sprint real.'],
      ['Unilateral o bilateral', 'Primero bilateral (menos carga relativa). El unilateral pide más estabilidad y control.'],
      ['Ratio excéntrico/concéntrico', 'En el músculo lesionado, priorizar excéntrico sobre concéntrico las primeras semanas.']
    ],
    puntosClave: [
      'La clasificación de Múnich es más útil que los grados clásicos para planificar.',
      'La inflamación inicial es necesaria: no eliminarla con fármacos de forma agresiva.',
      'La carga mecánica progresiva es el principal estímulo de cicatrización; el reposo prolongado perjudica.',
      'El excéntrico es la herramienta más potente: restaura la longitud fascicular y reduce la relesión.',
      'Se progresa por criterios funcionales (LSI, NRS, tests), no por el calendario.',
      'BFR y NMES ayudan cuando la carga convencional está limitada.',
      'La carga no es el enemigo: el problema es la carga equivocada en el momento equivocado.'
    ]
  },

  /* ---------- CLASIFICACIONES ---------- */
  clasificaciones: {
    clinica: [
      { id: 'I', nombre: 'Grado I · distensión', fibras: '<5 % de fibras', signos: 'Hematoma mínimo o ausente, dolor puntual sin pérdida de función, marcha normal, sin defecto palpable.', recuperacion: '7-14 días', rts: '1-2 semanas', dias: [10, 21] },
      { id: 'II', nombre: 'Grado II · rotura parcial', fibras: '5-50 % de fibras', signos: 'Hematoma visible o palpable, dolor agudo y limitación funcional, posible cojera, a veces defecto palpable.', recuperacion: '3-6 semanas', rts: '4-8 semanas (isquiosurales II-a: 4-6)', dias: [28, 49] },
      { id: 'III', nombre: 'Grado III · rotura completa', fibras: '>50 % o total', signos: 'Hematoma extenso, deformidad visible, pérdida total de función, defecto palpable evidente. Posible cirugía.', recuperacion: '3-6+ meses', rts: '4-8+ meses', dias: [120, 210] }
    ],
    munich: [
      { id: '1a', nombre: '1a · Fatiga muscular', tipo: 'Funcional', rm: 'Normal', tiempo: '1-3 días', dias: [1, 3] },
      { id: '1b', nombre: '1b · DOMS', tipo: 'Estructural-funcional', rm: 'Normal', tiempo: '2-5 días', dias: [2, 5] },
      { id: '2a', nombre: '2a · Lesión neural', tipo: 'Funcional', rm: 'Posible', tiempo: '1-4 semanas', dias: [7, 28] },
      { id: '2b', nombre: '2b · Lesión de fascia', tipo: 'Funcional', rm: 'Posible', tiempo: '2-6 semanas', dias: [14, 42] },
      { id: '3a', nombre: '3a · Rotura parcial <1/3', tipo: 'Estructural', rm: 'Clara', tiempo: '3-6 semanas', dias: [21, 42] },
      { id: '3b', nombre: '3b · Rotura parcial >1/3', tipo: 'Estructural', rm: 'Extensa', tiempo: '6-12 semanas', dias: [42, 84] },
      { id: '4', nombre: '4 · Rotura completa', tipo: 'Estructural', rm: 'Retracción', tiempo: '3-6 meses', dias: [90, 180] }
    ],
    localizacion: [
      { id: 'miofascial', nombre: 'Miofascial (a)', texto: 'Periferia del músculo. Suele ser la de mejor pronóstico.', factor: 1 },
      { id: 'umt', nombre: 'Unión miotendinosa (b)', texto: 'Zona de mayor estrés. En los apuntes, la localización UMT alarga la baja en isquiosurales.', factor: 1.1 },
      { id: 'intratendinosa', nombre: 'Intratendinosa (c)', texto: 'Afecta al tendón. Más baja y más relesión: progresar con más prudencia, sobre todo en velocidad.', factor: 1.3 }
    ],
    recuperacionPorGrado: [
      ['Grado I', 'Gemelo (distensión)', '7-10 días', '1-2 semanas', 'Progresión prematura', 'Bajo si se maneja bien'],
      ['Grado II-a', 'Isquiosurales (parcial)', '3-4 semanas', '4-6 semanas', 'Localización UMT', 'Moderado (16 %)'],
      ['Grado II-b', 'Aductor largo (parcial)', '4-8 semanas', '6-10 semanas', 'Hematoma intramuscular', 'Alto (30 %)'],
      ['Grado III', 'Recto femoral (completa)', '8-16 semanas', '3-6+ meses', 'Cirugía, hematoma masivo', 'Muy alto sin protocolo']
    ]
  },

  /* ---------- FASES DE READAPTACIÓN (tema 2) ---------- */
  fases: [
    { n: 1, id: 'proteccion', nombre: 'Protección y control del dolor', corto: 'Protección', peso: 0.15, minDias: 3,
      objetivos: ['Controlar dolor e inflamación', 'Evitar que la lesión se extienda', 'Iniciar activación muscular suave', 'Mantener movilidad articular', 'Proteger la cicatriz y minimizar la atrofia'],
      contenidos: ['Isométricos submáximos', 'Movilidad activa sin dolor', 'Cardiovascular de bajo impacto (bici)', 'Trabajo de zonas no afectadas', 'Evitar estiramiento activo o pasivo excesivo de isquiosurales'],
      tiempo: '3-7 días (grado I) · 5-14 días (grado II)', nrs: '≤3/10 en reposo', clave: 'Bridge, isométrico' },
    { n: 2, id: 'carga', nombre: 'Carga funcional progresiva', corto: 'Carga funcional', peso: 0.30, minDias: 4,
      objetivos: ['Aumentar la capacidad de carga del tejido', 'Restaurar el rango completo', 'Recuperar fuerza funcional, de rango medio a posición más larga', 'Reintroducir patrones de movimiento', 'Control neuromuscular de tronco y pelvis'],
      contenidos: ['Excéntrico submáximo', 'Concéntrico bilateral', 'Cadena cinética cerrada', 'Propiocepción y equilibrio', 'Evitar el final de rango elongado mientras haya debilidad'],
      tiempo: '1-3 semanas (grado I) · 2-5 semanas (grado II-a)', nrs: '≤3/10 en ejercicio', clave: 'Excéntrico suave' },
    { n: 3, id: 'fuerza', nombre: 'Fuerza, resistencia y coordinación', corto: 'Fuerza', peso: 0.35, minDias: 5,
      objetivos: ['Recuperar la fuerza máxima bilateral', 'Desarrollar resistencia muscular', 'Restaurar la longitud fascicular', 'Integrar en el movimiento global'],
      contenidos: ['Excéntrico progresivo (Nordic, LSET)', 'HSR: carga alta y velocidad lenta', 'Alta intensidad unilateral del lado sano', 'Pliometría de baja intensidad para preparar la fase 4'],
      tiempo: '2-4 semanas (grado I) · 3-6 semanas (grado II)', nrs: '0/10 en ejercicio', clave: 'Nordic, HSR' },
    { n: 4, id: 'velocidad', nombre: 'Alta velocidad y especificidad', corto: 'Alta velocidad', peso: 0.20, minDias: 4,
      objetivos: ['Demandas reales del fútbol', 'Tolerar sprint y cambios de dirección', 'Confianza psicológica', 'Comprobar criterios de vuelta'],
      contenidos: ['A-skips, B-skips, bounding', 'Sprint progresivo (50 % → 100 %)', 'Gestos técnicos del fútbol', 'Situaciones simuladas de competición', 'Bloque de 3 días (Mendiguchia): sprint · fuerza · terapia manual, movilidad y control lumbopélvico'],
      tiempo: '1-2 semanas (grado I) · 2-4 semanas (grado II)', nrs: '0/10 en sprint', clave: 'Sprint progresivo' }
  ],

  /* ---------- CRITERIOS PARA AVANZAR (tema 2 + Heiderscheit + Mendiguchia) ---------- */
  criterios: {
    1: [
      { id: 'nrs-reposo', t: 'Dolor ≤3/10 en reposo', test: 'nrsReposo', ok: function (e) { return e.nrsReposo != null ? e.nrsReposo <= 3 : null; } },
      { id: 'edema', t: 'Sin edema activo', test: null },
      { id: 'marcha', t: 'Marcha normal sin dolor', test: 'marcha', ok: function (e) { return e.marcha ? e.marcha === 'sin dolor' : null; }, fuente: 'heiderscheit' },
      { id: 'trote-suave', t: 'Trote muy suave sin dolor', test: null, fuente: 'heiderscheit' },
      { id: 'iso-submax', t: 'Isométrico submáximo (50-70 %) en prono a 90° sin dolor', test: null, fuente: 'heiderscheit' },
      { id: 'bridge-iso', t: 'Bridge unipodal isométrico sin dolor a varios ángulos de rodilla; escaleras y sentadilla sin dolor', test: null, fuente: 'joyce' }
    ],
    2: [
      { id: 'nrs-ej', t: 'Dolor ≤3/10 durante el ejercicio', test: 'nrsEjercicio', ok: function (e) { return e.nrsEjercicio != null ? e.nrsEjercicio <= 3 : null; } },
      { id: 'lsi60', t: 'Fuerza >60 % del lado sano', test: 'lsi90', ok: function (e) { return e.lsi90 != null ? e.lsi90 > 60 : null; } },
      { id: 'rom', t: 'Rango completo sin dolor (elevación de pierna recta parecida al lado sano)', test: 'epr', ok: function (e) { return e.eprAfecto != null && e.eprSano ? (e.eprAfecto / e.eprSano) >= 0.9 : null; } },
      { id: 'mmt-5', t: 'Fuerza 5/5 sin dolor en flexión de rodilla en prono a 90°', test: null, fuente: 'heiderscheit' },
      { id: 'trote-mod', t: 'Trote adelante y atrás a intensidad moderada sin dolor', test: null, fuente: 'heiderscheit' }
    ],
    3: [
      { id: 'lsi85', t: 'LSI de fuerza >85 %', test: 'lsi90', ok: function (e) { return e.lsi90 != null ? e.lsi90 > 85 : null; } },
      { id: 'nrs0', t: 'Dolor 0/10 en los ejercicios', test: 'nrsEjercicio', ok: function (e) { return e.nrsEjercicio != null ? e.nrsEjercicio === 0 : null; } },
      { id: 'asim', t: 'Sin asimetría funcional', test: null },
      { id: 'exc-max', t: 'Tolera el excéntrico máximo sin dolor (requisito para el CEA)', test: null }
    ],
    4: [
      { id: 'cmj90', t: 'LSI del CMJ >90 %', test: 'lsiCmj', ok: function (e) { return e.lsiCmj != null ? e.lsiCmj > 90 : null; } },
      { id: 'sprint100', t: 'Sprint al 100 % sin dolor', test: 'sprint', ok: function (e) { return e.sprint != null ? e.sprint >= 95 && (e.nrsEjercicio == null || e.nrsEjercicio === 0) : null; } },
      { id: 'htest', t: 'H-test de Askling negativo (sin dolor ni inseguridad)', test: 'hTest', ok: function (e) { return e.hTest ? e.hTest === 'negativo' : null; }, fuente: 'askling' },
      { id: 'fmax', t: 'Fuerza máxima sin dolor a 90° y 15° (4 repeticiones seguidas)', test: 'lsi15', ok: function (e) { return e.lsi15 != null ? e.lsi15 >= 90 : null; }, fuente: 'heiderscheit' },
      { id: 'bloques', t: 'Mínimo 3 bloques completos de sprint · fuerza · control', test: null, fuente: 'mendiguchia' },
      { id: 'simetria90', t: 'Simetría >90 % en fuerza, potencia y capacidad, e intensidad de partido con su rendimiento previo', test: null, fuente: 'joyce' },
      { id: 'tests-avz', t: 'Tests funcionales avanzados y confianza del jugador', test: null }
    ]
  },

  /* ---------- TESTS QUE SE REGISTRAN EN CADA EVALUACIÓN ---------- */
  tests: [
    { id: 'nrsReposo', n: 'Dolor en reposo', u: '/10', tipo: 'num', min: 0, max: 10 },
    { id: 'nrsEjercicio', n: 'Dolor en ejercicio', u: '/10', tipo: 'num', min: 0, max: 10 },
    { id: 'marcha', n: 'Marcha', tipo: 'sel', op: ['sin dolor', 'con dolor', 'cojera'] },
    { id: 'lsi90', e: ['isquiosurales'], n: 'Fuerza isométrica 90/90 (lesionado/sano)', u: '%', tipo: 'num', min: 0, max: 150, ayuda: 'Dinamómetro manual, galga o electromecánica. LSI = lesionado / sano × 100.' },
    { id: 'lsi15', e: ['isquiosurales'], n: 'Fuerza isométrica rodilla a 15° (lesionado/sano)', u: '%', tipo: 'num', min: 0, max: 150 },
    { id: 'eprAfecto', e: ['isquiosurales'], n: 'Elevación pierna recta · lesionado', u: '°', tipo: 'num', min: 0, max: 150 },
    { id: 'eprSano', e: ['isquiosurales'], n: 'Elevación pierna recta · sano', u: '°', tipo: 'num', min: 0, max: 150 },
    { id: 'lsiCmj', n: 'CMJ unipodal (lesionado/sano)', u: '%', tipo: 'num', min: 0, max: 150 },
    { id: 'sprint', n: 'Sprint (velocidad respecto a su máxima)', u: '%', tipo: 'num', min: 0, max: 110 },
    { id: 'hTest', e: ['isquiosurales'], n: 'H-test de Askling', tipo: 'sel', op: ['negativo', 'positivo'] }
  ],

  /* ---------- COADYUVANTES (nunca sustituyen al ejercicio) ---------- */
  coadyuvantes: [
    { id: 'peace', n: 'PEACE & LOVE', fases: [1], texto: 'Protección, elevación, evitar antiinflamatorios, compresión, educación; después carga, optimismo, vascularización y ejercicio. Mejor que RICE.' },
    { id: 'crio', n: 'Crioterapia', fases: [1, 2, 3], texto: 'Vasoconstricción y analgesia. Fase 1: 15-20 min, 2-3 veces al día. Después, 10-15 min tras el ejercicio si hace falta. Evidencia controvertida: controla el dolor, no cura.' },
    { id: 'bfr', n: 'Restricción del flujo sanguíneo (BFR)', fases: [1, 2], texto: '20-50 % 1RM con 40-80 % de la presión de oclusión, muchas repeticiones sin llegar al fallo, 3-4 veces por semana. Adaptaciones parecidas a cargas del 70-85 %. Ideal cuando el tejido no tolera carga alta.' },
    { id: 'nmes', n: 'NMES / EMS', fases: [1, 2, 3], texto: '50-75 Hz, 400 µs, 3-5 s on/off, 10-20 min por sesión. NMES 3 veces al día reduce la pérdida muscular por inmovilización hasta un 30-40 % (Dirks 2015). EMS junto al ejercicio voluntario recupera más fuerza que el ejercicio solo.' },
    { id: 'tens', n: 'TENS', fases: [1], texto: 'Analgesia por puerta de entrada. No genera adaptación muscular. Solo para controlar el dolor en fase 1.' },
    { id: 'laser', n: 'Láser / fotobiomodulación', fases: [1, 2], texto: '630-1000 nm, 2-3 veces por semana en fase aguda-subaguda. Evidencia moderada en grados I-II.' },
    { id: 'manual', n: 'Terapia manual y tejido blando', fases: [3, 4], texto: 'Masaje transverso profundo (Cyriax), punción seca. Contraindicada en fase inflamatoria. Indicada en remodelación.' },
    { id: 'prp', n: 'Plasma rico en plaquetas (PRP)', fases: [], texto: 'Factores de crecimiento inyectados en la lesión. Evidencia prometedora en grados II-III. Cuando falla el tratamiento conservador (decisión médica).' }
  ],

  /* ---------- EJERCICIOS ----------
     b: bloque · a: activación · f: fases · v: vídeo (carpeta videos/) · rx: prescripción por fase
     rx[fase] = { s: series, r: reps/tiempo, rpe: [inicio, final], t: tempo, d: descanso, x: nota de esa fase } */
  bloques: {
    general: 'General y zonas no afectadas', control: 'Control lumbopélvico', iso: 'Isométrico', exc: 'Excéntrico',
    con: 'Concéntrico y fuerza', vel: 'Alta velocidad y coordinación', carrera: 'Carrera', futbol: 'Específico de fútbol'
  },
  ejercicios: [
    // --- general
    { id: 'bici', n: 'Bicicleta estática', b: 'general', a: 'con', f: [1, 2, 3], e: ['isquiosurales'],
      rx: { 1: { s: 1, r: "10'", rpe: [3, 4], x: 'Suave, sin dolor' }, 2: { s: 1, r: "10-15'", rpe: [4, 5] }, 3: { s: 1, r: "10'", rpe: [5, 5], x: 'Calentamiento' } }, fuente: 'heiderscheit' },
    { id: 'movilidad', n: 'Movilidad activa de cadera y rodilla sin dolor', b: 'general', a: 'con', f: [1, 2], e: ['isquiosurales'],
      rx: { 1: { s: 2, r: '10', x: 'Solo el rango que no duele' }, 2: { s: 2, r: '10' } }, fuente: 'tema2' },
    { id: 'no-afectadas', n: 'Fuerza de tren superior y core (zonas no afectadas)', b: 'general', a: 'con', f: [1, 2], e: ['*'],
      rx: { 1: { s: 3, r: '10', rpe: [7, 7] }, 2: { s: 3, r: '8-10', rpe: [7, 8] } }, fuente: 'tema2' },
    { id: 'lado-sano', n: 'Fuerza alta intensidad del lado no lesionado', b: 'general', a: 'con', f: [2, 3], e: ['*'],
      rx: { 2: { s: 3, r: '6', rpe: [7, 8], x: 'Educación cruzada' }, 3: { s: 3, r: '5-6', rpe: [8, 9] } }, cues: 'Unilateral con la pierna sana: curl, RDL, hip thrust.', fuente: 'tema2' },
    { id: 'agilidad', n: 'Agilidad de Heiderscheit (side step, grapevine, fast feet)', b: 'general', a: 'cea', f: [1, 2, 3], e: ['isquiosurales'],
      rx: { 1: { s: 3, r: "1' · 10 m", x: 'Intensidad baja-moderada, velocidad y zancada sin dolor. Fast feet 2×1\'' },
            2: { s: 3, r: "1' · 10 m", x: 'Side shuffle, grapevine jog y boxer shuffle a intensidad moderada-alta' },
            3: { s: 3, r: "1' · 30 m", x: 'Moderada-alta, sin dolor' } }, fuente: 'heiderscheit' },
    // --- control lumbopélvico
    { id: 'bridge-bil', n: 'Bridge bilateral', b: 'control', a: 'iso', f: [1, 2], e: ['isquiosurales'],
      rx: { 1: { s: 10, r: '5 s', rpe: [4, 5], x: 'Rodilla flexionada (supine bent knee bridge)' }, 2: { s: 3, r: '10', rpe: [7, 8], t: '2-1-1-2' } },
      cues: 'Elevar la cadera hasta alinear tronco y muslo. Pelvis neutra. Valorar balón entre las piernas.', caut: 'No hiperextender la zona lumbar. Activar glúteo.', fuente: 'practica2' },
    { id: 'bridge-uni', n: 'Bridge unilateral', b: 'control', a: 'con', f: [2, 3], e: ['isquiosurales'],
      rx: { 2: { s: 3, r: '8 c/l', rpe: [7, 8], t: '2-1-1-2' }, 3: { s: 3, r: '10 c/l', rpe: [7, 8], t: '2-1-1-2' } },
      cues: 'Una pierna extendida. Pelvis horizontal.', caut: 'No dejar caer la cadera contraria.', fuente: 'practica2' },
    { id: 'bridge-fitball', n: 'Bridge en fitball', b: 'control', a: 'con', f: [2], e: ['isquiosurales'],
      rx: { 2: { s: 3, r: '8-10', rpe: [7, 8], t: '2-1-1-2' } },
      cues: 'Talones sobre el fitball. Activar core antes de elevar.', caut: 'Evitar compensaciones de tronco.', fuente: 'practica2' },
    { id: 'lumbopelvic-alt', n: 'Estabilidad lumbopélvica con flexión de rodilla y extensión de cadera alternas', en: 'Lumbopelvic stability with alternate hamstring and hip extension', b: 'control', a: 'iso', f: [2, 3, 4], e: ['isquiosurales'], v: 'lumbopelvic-alt-hamstring-hip-ext.mov',
      rx: { 2: { s: 3, r: '6 c/l', rpe: [5, 6] }, 3: { s: 3, r: '8 c/l', rpe: [6, 7] }, 4: { s: 2, r: '8 c/l', rpe: [6, 7] } }, caut: 'Pelvis quieta durante la alternancia.', fuente: 'practica2' },
    { id: 'planchas', n: 'Planchas frontal y lateral (body bridges)', b: 'control', a: 'iso', f: [1, 2, 3], e: ['*'],
      rx: { 1: { s: 5, r: '10 s', x: 'Frontal y lateral' }, 2: { s: 2, r: '10 (5 s c/l)', x: 'Rotating body bridge' }, 3: { s: 2, r: '10 (5 s c/l)', x: 'Rotating body bridge con mancuernas' } }, fuente: 'heiderscheit' },
    { id: 'equilibrio', n: 'Equilibrio monopodal', b: 'control', a: 'iso', f: [1, 2, 3], e: ['isquiosurales'],
      rx: { 1: { s: 4, r: '20 s', x: 'De ojos abiertos a cerrados' }, 2: { s: 4, r: '8 c/brazo', x: 'Windmill touches sin peso' }, 3: { s: 4, r: '8 c/brazo', x: 'Windmill touches con mancuernas' } }, fuente: 'heiderscheit' },
    { id: 'lunge-rot', n: 'Zancada caminando con rotación de tronco', b: 'control', a: 'exc', f: [2, 3, 4], e: ['isquiosurales'],
      rx: { 2: { s: 2, r: '10 pasos c/l', x: 'Tocar pie contrario y T-lift' }, 3: { s: 2, r: '10 pasos c/l', x: 'Con mancuerna' }, 4: { s: 2, r: '10 pasos c/l' } }, fuente: 'heiderscheit' },
    // --- isométrico
    { id: 'iso-bridge', n: 'Isometric hamstring bridge (rodilla a 90°)', b: 'iso', a: 'iso', f: [1, 2], e: ['isquiosurales'],
      rx: { 1: { s: 4, r: '30 s', rpe: [3, 5], x: 'Submáximo, sin dolor' }, 2: { s: 4, r: '30 s', rpe: [4, 7] } },
      cues: 'Presión activa del talón contra el suelo.', caut: 'Rodilla en 90°. No bloquear la respiración. Pelvis estable.', fuente: 'practica2' },
    { id: 'iso-prono', n: 'Isométrico de flexión de rodilla en prono a 90° (50-70 %)', b: 'iso', a: 'iso', f: [1, 2], e: ['isquiosurales'],
      rx: { 1: { s: 5, r: '5 s', rpe: [4, 5], x: 'Contra resistencia submáxima, sin dolor' }, 2: { s: 5, r: '5 s', rpe: [6, 7], x: 'Progresar a 15-30° de rodilla' } }, fuente: 'heiderscheit' },
    { id: 'iso-uni-carga', n: 'Isométrico unilateral con disco o kettlebell', b: 'iso', a: 'iso', f: [2, 3], e: ['isquiosurales'],
      rx: { 2: { s: 4, r: '20 s c/l', rpe: [5, 8] }, 3: { s: 4, r: '20 s c/l', rpe: [6, 8] } },
      cues: 'Bridge unilateral con el peso sobre el cuádriceps de la pierna libre.', caut: 'Pelvis horizontal. Progresar subiendo el peso.', fuente: 'practica2' },
    { id: 'fitball-hold', n: 'Fitball hamstring hold', b: 'iso', a: 'iso', f: [2], e: ['isquiosurales'],
      rx: { 2: { s: 4, r: '25 s', rpe: [5, 7] } },
      cues: 'Piernas extendidas sobre el fitball, elevar la cadera y mantener.', caut: 'Extensión de cadera activa, sin flexionar el tronco.', fuente: 'practica2' },
    { id: 'supine-catch', n: 'Mantenimiento unipodal en supino con recepción por encima de la cabeza', en: 'Supine single leg hamstrings-hip hold with overhead catch', b: 'iso', a: 'iso', f: [2, 3], e: ['isquiosurales'], v: 'supine-sl-hold-overhead-catch.mov',
      rx: { 2: { s: 3, r: '6-8 recepciones c/l', rpe: [5, 6] }, 3: { s: 3, r: '8 recepciones c/l', rpe: [6, 8] } }, fuente: 'practica2' },
    { id: 'hovering-curl', n: 'Hovering hamstring curl', b: 'iso', a: 'iso', f: [2, 3], e: ['isquiosurales'], v: 'hovering-hamstring-curl.mov',
      rx: { 2: { s: 3, r: '20 s c/l', rpe: [6, 7] }, 3: { s: 3, r: '30 s c/l', rpe: [7, 8] } }, fuente: 'practica2' },
    { id: 'iso-hip-rot', n: 'Extensión de cadera isométrica unipodal con rotación explosiva', en: 'Single leg isometric hip extension and explosive rotation', b: 'iso', a: 'cea', f: [3, 4], e: ['isquiosurales'], v: 'sl-iso-hip-ext-rotation.mp4',
      rx: { 3: { s: 3, r: '6 c/l', rpe: [6, 7] }, 4: { s: 3, r: '6 c/l', rpe: [7, 8] } }, fuente: 'practica2' },
    // --- excéntrico
    { id: 'sliding-curl', n: 'Sliding leg curl', b: 'exc', a: 'exc', f: [2, 3], e: ['isquiosurales'],
      rx: { 2: { s: 3, r: '8', rpe: [5, 6], x: 'Bilateral y rango parcial' }, 3: { s: 3, r: '10', rpe: [6, 8], x: 'Progresar a unilateral' } },
      cues: 'Talones sobre superficie deslizante. Elevar cadera y flexionar rodillas; la extensión lenta es la fase excéntrica.', caut: 'Excéntrica ≥3 s. Core activo.', fuente: 'practica2' },
    { id: 'asym-hinge', n: 'Bisagra asimétrica unipodal', en: 'Asymmetrical single leg hinge', b: 'exc', a: 'exc', f: [2, 3], e: ['isquiosurales'], v: 'asym-sl-hinge.mov',
      rx: { 2: { s: 3, r: '8 c/l', rpe: [5, 6], x: 'Rango parcial' }, 3: { s: 3, r: '8 c/l', rpe: [6, 7] } },
      cues: 'Bajar con apoyo asimétrico y subir con doble apoyo.', fuente: 'practica2' },
    { id: 'sl-rdl', n: 'Peso muerto rumano unipodal con kettlebell', b: 'exc', a: 'exc', f: [2, 3], e: ['isquiosurales'],
      rx: { 2: { s: 3, r: '8 c/l', rpe: [5, 6], x: 'Ligero y rango medio' }, 3: { s: 3, r: '8 c/l', rpe: [6, 8], x: '≈60-70 % 1RM unilateral' } },
      cues: 'Kettlebell en la mano contraria. La cadera empuja hacia atrás.', caut: 'Columna neutra. Sin rotar la pelvis.', fuente: 'practica2' },
    { id: 'nordic', n: 'Nordic hamstring curl', b: 'exc', a: 'exc', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 4, r: '5', rpe: [6, 9], x: '≈70-80 % de la capacidad excéntrica' }, 4: { s: 2, r: '5', rpe: [8, 8], x: 'Mantenimiento' } },
      cues: 'Rodillas en el suelo y pies sujetos. Descenso lento con las manos al final del rango.', caut: 'Descenso ≥3 s. Sin hiperextensión lumbar. Reduce la incidencia de lesión hasta un 51 % (van der Horst 2015).', fuente: 'practica2' },
    { id: 'lset', n: 'Curl excéntrico en posición elongada (LSET)', en: 'Lengthened state eccentric hamstring curl', b: 'exc', a: 'exc', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '8', rpe: [6, 8], x: '≈65-70 % 1RM equivalente' }, 4: { s: 2, r: '6-8', rpe: [8, 8] } },
      cues: 'Curl sentado con la cadera flexionada, énfasis en la bajada.', caut: 'Más estímulo que el Nordic sobre la cabeza larga del bíceps femoral y el semimembranoso (Maeo 2024).', fuente: 'maeo' },
    { id: 'ecc-shock', n: 'Sobrecarga excéntrica unipodal de choque', en: 'Single leg eccentric shock hamstring overload', b: 'exc', a: 'exc', f: [3, 4], e: ['isquiosurales'], v: 'sl-eccentric-shock.mov',
      rx: { 3: { s: 3, r: '5 c/l', rpe: [5, 6] }, 4: { s: 3, r: '5 c/l', rpe: [7, 8] } }, fuente: 'practica2' },
    { id: 'drop-catch', n: 'Bridge unipodal de caída y frenado', en: 'Single leg hamstring drop-catch bridge', b: 'exc', a: 'cea', f: [3, 4], e: ['isquiosurales'], v: 'sl-drop-catch-bridge.mov',
      rx: { 3: { s: 3, r: '6 c/l', rpe: [5, 7] }, 4: { s: 3, r: '6-8 c/l', rpe: [7, 7], x: 'Con carga' } }, fuente: 'practica2' },
    // --- concéntrico y fuerza
    { id: 'hip-thrust', n: 'Hip thrust con barra', b: 'con', a: 'con', f: [3], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '8', rpe: [6, 8] } }, cues: 'Espalda en el banco, barra sobre la cadera, pelvis neutra.', caut: 'Sin hiperextensión lumbar arriba. Glúteo activo.', fuente: 'practica2' },
    { id: 'deadlift', n: 'Peso muerto', b: 'con', a: 'con', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '6', rpe: [6, 8], x: 'HSR: carga alta, velocidad lenta' }, 4: { s: 2, r: '5', rpe: [8, 8] } },
      cues: 'Columna neutra, cadera atrás, tirar con toda la cadena posterior.', caut: 'Barra pegada al cuerpo. Cabeza neutra.', fuente: 'practica2' },
    { id: 'rnt-deadlift', n: 'Peso muerto con barra y goma (RNT)', en: 'RNT barbell deadlift', b: 'con', a: 'con', f: [3, 4], e: ['isquiosurales'], v: 'rnt-barbell-deadlift.mp4',
      rx: { 3: { s: 3, r: '6', rpe: [6, 8] }, 4: { s: 3, r: '5', rpe: [7, 8] } }, fuente: 'practica2' },
    { id: 'good-morning', n: 'Good morning con carga delante', en: 'Front loaded good mornings', b: 'con', a: 'exc', f: [3], e: ['isquiosurales'], v: 'front-loaded-good-morning.mov',
      rx: { 3: { s: 3, r: '8', rpe: [6, 8] } }, fuente: 'videos' },
    { id: 'asym-hinge-goma', n: 'Bisagra asimétrica unipodal con goma en la cadera', b: 'con', a: 'con', f: [3], e: ['isquiosurales'], v: 'asym-sl-hinge.mov',
      rx: { 3: { s: 3, r: '8 c/l', rpe: [5, 7] } }, fuente: 'practica2' },
    { id: 'kb-swing', n: 'Kettlebell swing', b: 'con', a: 'cea', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '12', rpe: [5, 7] }, 4: { s: 3, r: '12', rpe: [6, 7] } },
      cues: 'Extensión de cadera explosiva en el plano sagital: precursor del sprint.', caut: 'La extensión es de cadera, no de tronco. Controlar la bajada.', fuente: 'practica2' },
    // --- alta velocidad
    { id: 'a-skips', n: 'A-skips', b: 'vel', a: 'cea', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '20 m', rpe: [5, 6], x: 'Rodilla baja al principio' }, 4: { s: 3, r: '20 m', rpe: [5, 6] } },
      cues: 'Elevación de rodilla exagerada, contacto activo con el suelo.', caut: 'Torso erguido, sin echarse atrás.', fuente: 'practica2' },
    { id: 'b-skips', n: 'B-skips', b: 'vel', a: 'cea', f: [4], e: ['isquiosurales'],
      rx: { 4: { s: 3, r: '20 m', rpe: [5, 6] } }, cues: 'La rodilla se extiende antes que la cadera y la pierna vuelve hacia atrás «arañando» el suelo: recrea el final del balanceo.', fuente: 'heiderscheit' },
    { id: 'butt-kicks', n: 'Talones al glúteo (butt kicks)', b: 'vel', a: 'con', f: [3, 4], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '20 m', rpe: [5, 6] }, 4: { s: 3, r: '20 m', rpe: [5, 6] } }, caut: 'Cadencia alta. Pelvis estable. Brazos activos.', fuente: 'practica2' },
    { id: 'bounding', n: 'Bounding', b: 'vel', a: 'cea', f: [4], e: ['isquiosurales'],
      rx: { 4: { s: 3, r: '15 m', rpe: [6, 7] } }, cues: 'Zancadas largas y explosivas con vuelo largo.', caut: 'Extensión completa de cadera al despegar. Aterrizaje suave.', fuente: 'practica2' },
    { id: 'tantrum', n: 'Contracciones de isquiosurales con sobrevelocidad (tantrum)', en: 'Tantrum overspeed hamstrings contractions', b: 'vel', a: 'cea', f: [4], e: ['isquiosurales'], v: 'tantrum-overspeed.mov',
      rx: { 4: { s: 3, r: '10-20 s', rpe: [6, 7] } }, fuente: 'practica2' },
    { id: 'high-vel', n: 'Contracción de isquiosurales a alta velocidad', en: 'High velocity hamstrings contraction exercise', b: 'vel', a: 'cea', f: [4], e: ['isquiosurales'], v: 'high-velocity-hamstring.mov',
      rx: { 4: { s: 3, r: '10-20 s', rpe: [6, 7] } }, fuente: 'practica2' },
    { id: 'aceleraciones', n: 'Aceleraciones adelante y atrás', b: 'vel', a: 'cea', f: [3], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: "1'", x: 'Empezar en 5 m, luego 10 y 20 m' } }, fuente: 'heiderscheit' },
    { id: 'pliometria', n: 'Pliometría de baja intensidad (pogos, comba)', b: 'vel', a: 'cea', f: [3], e: ['isquiosurales'],
      rx: { 3: { s: 3, r: '10', rpe: [5, 6] } }, fuente: 'tema2' },
    { id: 'sprint', n: 'Sprint progresivo', b: 'vel', a: 'cea', f: [4], e: ['isquiosurales'],
      rx: { 4: { s: 6, r: '30 m', x: 'De 60-70 % a 100 % de la velocidad máxima a lo largo de la fase' } }, caut: 'Si la lesión fue en sprint, acabar con sprint real.', fuente: 'tema2', progresa: 'sprint' },
    // --- carrera
    { id: 'trote', n: 'Trote adelante y atrás', b: 'carrera', a: 'cea', f: [1, 2], e: ['isquiosurales'],
      rx: { 1: { s: 3, r: '20 m', x: 'Muy suave, solo al final de la fase y sin dolor' }, 2: { s: 4, r: '30 m', x: 'Intensidad moderada' } }, fuente: 'heiderscheit' },
    { id: 'carrera', n: 'Carrera continua', b: 'carrera', a: 'cea', f: [2, 3], e: ['isquiosurales'],
      rx: { 2: { s: 4, r: "5'", x: 'Baja-moderada. Empezar tras 3 sesiones de técnica de carrera sin dolor. Una cada 3 días' }, 3: { s: 2, r: "10'", x: 'Moderada-alta' } }, fuente: 'mendiguchia' },
    // --- fútbol
    { id: 'cod', n: 'Cambios de dirección y agilidad específica', b: 'futbol', a: 'cea', f: [4], e: ['*'],
      rx: { 4: { s: 4, r: '4-6 repeticiones', rpe: [6, 8] } }, fuente: 'tema2' },
    { id: 'tecnica', n: 'Gestos técnicos con balón (pase, conducción, golpeo)', b: 'futbol', a: 'cea', f: [4], e: ['*'],
      rx: { 4: { s: 1, r: "15'", x: 'Golpeo largo al final de la fase' } }, fuente: 'tema2' },
    { id: 'situaciones', n: 'Situaciones simuladas de competición', b: 'futbol', a: 'cea', f: [4], e: ['*'],
      rx: { 4: { s: 1, r: "15-20'", rpe: [7, 8], x: 'Antes de volver al grupo' } }, fuente: 'tema2' }
  ],

  /* ---------- PLANTILLAS DE SESIÓN POR FASE ---------- */
  plantillas: {
    isquiosurales: {
      1: [{ k: 'A', n: 'Protección', ej: ['bici', 'movilidad', 'agilidad', 'bridge-bil', 'iso-bridge', 'iso-prono', 'planchas', 'equilibrio', 'no-afectadas', 'trote'] }],
      2: [{ k: 'A', n: 'Isométrico y excéntrico submáximo', ej: ['bici', 'agilidad', 'bridge-uni', 'iso-uni-carga', 'fitball-hold', 'supine-catch', 'sliding-curl', 'asym-hinge', 'lunge-rot'] },
          { k: 'B', n: 'Control y cadena cerrada', ej: ['bici', 'bridge-fitball', 'lumbopelvic-alt', 'hovering-curl', 'sl-rdl', 'equilibrio', 'lado-sano', 'trote', 'carrera'] }],
      3: [{ k: 'A', n: 'Excéntrico', ej: ['bici', 'agilidad', 'nordic', 'lset', 'sliding-curl', 'ecc-shock', 'drop-catch', 'lado-sano'] },
          { k: 'B', n: 'Fuerza HSR', ej: ['bici', 'hip-thrust', 'deadlift', 'good-morning', 'asym-hinge-goma', 'kb-swing', 'carrera'] },
          { k: 'C', n: 'Preparación a la velocidad', ej: ['a-skips', 'butt-kicks', 'aceleraciones', 'pliometria', 'iso-hip-rot', 'hovering-curl', 'lumbopelvic-alt'] }],
      4: [{ k: 'D1', n: 'Sprint', ej: ['a-skips', 'b-skips', 'bounding', 'tantrum', 'high-vel', 'sprint'] },
          { k: 'D2', n: 'Fuerza', ej: ['nordic', 'lset', 'drop-catch', 'ecc-shock', 'rnt-deadlift', 'kb-swing'] },
          { k: 'D3', n: 'Control, movilidad y fútbol', ej: ['lumbopelvic-alt', 'iso-hip-rot', 'lunge-rot', 'cod', 'tecnica', 'situaciones'] }]
    }
  },

  /* ---------- ESTRUCTURAS ---------- */
  estructuras: [
    {
      id: 'isquiosurales', nombre: 'Isquiosurales', zona: 'muslo-post', vista: 'post', estado: 'completo',
      alias: ['isquios', 'isquiotibiales', 'hamstrings', 'biceps femoral', 'bíceps femoral', 'semitendinoso', 'semimembranoso', 'muslo posterior', 'femoral'],
      resumen: 'Tres músculos de la parte posterior del muslo: bíceps femoral (cabezas larga y corta), semitendinoso y semimembranoso. Es el grupo muscular que más se lesiona en el fútbol, casi siempre en sprint.',
      musculos: [
        { id: 'bflh', n: 'Bíceps femoral · cabeza larga', t: 'Biarticular: de la tuberosidad isquiática a la cabeza del peroné. Extiende la cadera y flexiona la rodilla. Es la porción que más se lesiona, sobre todo en sprint (final del balanceo).', prioriza: ['lset', 'nordic', 'sprint'] },
        { id: 'bfsh', n: 'Bíceps femoral · cabeza corta', t: 'Monoarticular: de la línea áspera del fémur al peroné. Solo flexiona la rodilla.', prioriza: ['nordic', 'sliding-curl'] },
        { id: 'st', n: 'Semitendinoso', t: 'Biarticular, del isquion a la pata de ganso. El Nordic lo estimula especialmente (Maeo 2024).', prioriza: ['nordic'] },
        { id: 'sm', n: 'Semimembranoso', t: 'Biarticular, con un tendón proximal libre largo. Típico de las lesiones por estiramiento (patadas altas, splits): bajas más largas.', prioriza: ['lset', 'sl-rdl'] }
      ],
      mecanismos: [
        { id: 'sprint', n: 'Sprint (alta velocidad)', t: 'Final de la fase de balanceo: el músculo frena la extensión de rodilla mientras se alarga (excéntrico rápido). Afecta sobre todo a la cabeza larga del bíceps femoral.', factor: 1 },
        { id: 'estiramiento', n: 'Estiramiento extremo', t: 'Flexión de cadera máxima con la rodilla extendida (patada alta, tijera, entrada). Suele afectar al tendón proximal del semimembranoso y tarda más en volver.', factor: 1.25 },
        { id: 'otro', n: 'Otro o desconocido', t: 'Cambio de dirección, salto, golpeo o mecanismo no claro.', factor: 1.1 }
      ],
      riesgo: [
        ['Lesión previa', 'Es el principal predictor de lesión, sobre todo en el mismo músculo.'],
        ['Déficit de fuerza (sobre todo excéntrica)', 'Desequilibrios y asimetrías entre piernas.'],
        ['Fatiga y relación carga-capacidad', 'Picos de carrera a alta velocidad sin preparación (Duhig 2016).'],
        ['Control lumbopélvico deficiente', 'Precursor frecuente de la lesión (Comerford y Mottram 2012).'],
        ['Longitud fascicular corta', 'Menos tolerancia al alargamiento en el pico del ciclo de carrera.'],
        ['Flexibilidad reducida', 'Factor considerado en los programas multifactoriales (Mendiguchia, Lahti).'],
        ['Fatiga neuromuscular', 'Más lesiones en el tercer y cuarto cuarto del partido; tras sprints repetidos baja la actividad excéntrica de la cabeza larga del bíceps femoral (Lewindon y Lee, 2016).'],
        ['Falta o exceso de sprint a alta velocidad', 'Factor modificable incluido en el programa de Lahti et al. (2020): sprint a alta velocidad 2 veces por semana para todos.']
      ],
      epidemiologia: 'En la gráfica del tema, el bíceps femoral es el músculo más lesionado (42), por delante del gemelo medial (18), aductor largo (15), recto femoral (12), semitendinoso (8) y sóleo (5). La mayor incidencia ocurre en sprint y cambios de dirección. En isquiosurales, un grado II-a cicatriza en 3-4 semanas y la baja es de 4-6 semanas, con un 16 % de recidiva.',
      evidencia: [
        'Con un algoritmo multifactorial por criterios (Mendiguchia 2017), los futbolistas tardaron algo más en volver (25,5 frente a 23,2 días) pero se relesionaron mucho menos (1 de 24 frente a 6 de 24) y volvieron con mejor sprint.',
        'En aquel algoritmo los criterios se medían al principio y al final de cada semana; si uno fallaba, el jugador seguía en la fase y añadía una sesión por la tarde.',
        'Fase funcional en bloques de 3 días: día 1 sprint, día 2 fuerza, día 3 terapia manual, movilidad y control lumbopélvico. Mínimo 3 bloques antes de volver.',
        'Carrera aeróbica: tras 3 sesiones de técnica de carrera sin dolor, 4 × 5 min suave-moderado cada 3 días; en la fase funcional 2 × 10 min moderado-alto.',
        'El Nordic reduce la incidencia de lesión hasta un 51 % en programas preventivos; el LSET estimula más la cabeza larga del bíceps femoral y el semimembranoso (Maeo 2024).',
        'Heiderscheit: programa de 3 fases de 2-6 semanas con criterios objetivos; evitar el alargamiento al final del rango mientras haya debilidad.',
        'Tiempos medios de vuelta en fútbol según la RM (Ekstrand et al., 2012, en Lewindon y Lee, 2016): grado 0, 8 días; grado I, 17; grado II, 22; grado III, 73. Son orientativos y no deben trasladarse a otros músculos.',
        'La lesión por estiramiento afecta sobre todo al tendón proximal del semimembranoso y tarda más en volver aunque parezca menos grave al principio (Lewindon y Lee, 2016).',
        'Un programa concéntrico en sedestación desplaza el pico de fuerza hacia rango interno; la carga debe progresar del isométrico al excéntrico, primero como amortiguador y luego como amplificador (Lewindon y Lee, 2016).',
        'Vuelta a correr gradual: al principio un día sí y otro no; después dos sí y uno no (Lewindon y Lee, 2016).',
        'Prevención tras el alta (Lahti et al., 2020): cribado 3 veces por temporada; fuerza 1-2 veces por semana según percentil; una serie extra para la pierna débil si la asimetría llega al 15 %.',
        'Cribado FHS (Lahti et al., 2021): fuerza isométrica con dinamómetro manual (flexores de rodilla a 30°, extensores de cadera con rodilla a 90°), F0 del sprint, control lumbopélvico y rango (ASLR y prueba de Jurdan); fiabilidad de moderada a excelente.'
      ],
      preguntas: [
        '¿Por qué no se empieza con excéntrico? Porque el isométrico genera tensión sin strain y es seguro en la fase inflamatoria; además alivia el dolor.',
        '¿Cómo cambia el protocolo si hay dolor 3/10 en el Nordic? Bajar rango o carga (asistencia, menos inclinación), volver al LSET o sliding curl bilateral y repetir el criterio.',
        'Grado II de bíceps femoral proximal: más prudencia con la posición elongada y el peso muerto profundo al principio; progresar el rango por dolor.'
      ]
    },
    // Estructuras pendientes de apuntes: se ven en el mapa y aceptan tus notas
    { id: 'gemelo', nombre: 'Gemelo y sóleo', zona: 'pierna-post', vista: 'post', estado: 'pendiente', alias: ['gemelos', 'triceps sural', 'tríceps sural', 'soleo', 'sóleo', 'pantorrilla'] },
    { id: 'aquiles', nombre: 'Tendón de Aquiles', zona: 'aquiles', vista: 'post', estado: 'pendiente', alias: ['aquiles', 'tendon de aquiles'] },
    { id: 'aductores', nombre: 'Aductores', zona: 'aductores', vista: 'ant', estado: 'pendiente', alias: ['aductor', 'aductor largo', 'ingle', 'pubalgia'] },
    { id: 'cuadriceps', nombre: 'Cuádriceps (recto femoral)', zona: 'muslo-ant', vista: 'ant', estado: 'pendiente', alias: ['recto femoral', 'cuadriceps', 'cuádriceps', 'muslo anterior'] },
    { id: 'rodilla', nombre: 'Rodilla (LCA, meniscos, rotuliano)', zona: 'rodilla', vista: 'ant', estado: 'pendiente', alias: ['lca', 'ligamento cruzado', 'menisco', 'tendon rotuliano', 'ligamento lateral'] },
    { id: 'tobillo', nombre: 'Tobillo (esguince)', zona: 'tobillo', vista: 'ant', estado: 'pendiente', alias: ['esguince', 'ligamento peroneoastragalino', 'tobillo'] },
    { id: 'lumbar', nombre: 'Zona lumbar', zona: 'lumbar', vista: 'post', estado: 'pendiente', alias: ['lumbar', 'espalda baja', 'lumbalgia'] },
    { id: 'gluteo', nombre: 'Glúteos', zona: 'gluteo', vista: 'post', estado: 'pendiente', alias: ['gluteo', 'glúteo mayor', 'glúteo medio'] },
    { id: 'hombro', nombre: 'Hombro', zona: 'hombro', vista: 'ant', estado: 'pendiente', alias: ['hombro', 'manguito rotador', 'luxación'] },
    { id: 'pie', nombre: 'Pie (fascia plantar, metatarsianos)', zona: 'pie', vista: 'ant', estado: 'pendiente', alias: ['fascitis', 'metatarsiano', 'pie'] }
  ]
};
/* ---------- ENLACES DE LOS VÍDEOS (Drive del Gmail de Mateo, carpeta «Mateo QP · Vídeos de readaptación»,
   compartida con enlace solo para ver): son los que salen al jugador en la app ---------- */
KB.carpetaVideos = 'https://drive.google.com/drive/folders/1rFftLdfwrhlbukWe5NhpfaMqst5sJ3sS';
KB.videoUrls = {
  'asym-sl-hinge.mov': '1zIO0nIlHoe1pgGJA1ZK5hPTuw2NJnZEY',
  'front-loaded-good-morning.mov': '1lf42Bqd8gvOCcXszvHeTXr_m8qHNn68v',
  'high-velocity-hamstring.mov': '1xXkpZ00le96i4ar7q4bE8MnnACH-_XkV',
  'hovering-hamstring-curl.mov': '1UW90hmNU5yjyAu6MXAmfhSjAuIqroV-q',
  'lumbopelvic-alt-hamstring-hip-ext.mov': '1Y-Qttp0YCmUGfTZRvcJuuldSU2JtEPNQ',
  'rnt-barbell-deadlift.mp4': '1Vbv7vKXwlfR1-dbjJSnZBCTW9riOvSMQ',
  'sl-drop-catch-bridge.mov': '11qTdMJjLttFxZL_iTtEc85W4pI4JNRZV',
  'sl-eccentric-shock.mov': '1pjeZiH1EUsccNI1jQh13xe7o4KQxiVIG',
  'sl-iso-hip-ext-rotation.mp4': '1Z9by5DHfvyFIhC2pNo_czgY6kQsE7OUf',
  'supine-sl-hold-overhead-catch.mov': '14t-rc3-0ywSnqJ4StWRiGjl4_l64bhwA',
  'tantrum-overspeed.mov': '1v7zxmVWHXg3O-fnbjMDMwEfEveQTYEPH'
};
KB.ejercicios.forEach(function (e) { if (e.v && KB.videoUrls[e.v] && !e.url) e.url = 'https://drive.google.com/file/d/' + KB.videoUrls[e.v] + '/view'; });
/* ---------- BIBLIOTECA FORMAL ----------
   Una ficha por fuente: cita APA 7, resumen, hallazgos y dónde se aplica en la web.
   estado: 'procesada' (integrada en la base de conocimiento) o 'pendiente' (está en la bandeja). */
KB.fuentes = [
  { id: 'tema2', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
    cita: 'Carballeira, E. (2026). Lesiones musculares: pautas para la readaptación al ejercicio [Apuntes de clase, Tema 2, Módulo II]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
    resumen: 'Marco general para la readaptación de la lesión muscular. Recorre la epidemiología, los tipos de lesión, las clasificaciones clínica y del Consenso de Múnich, la biología de la cicatrización, las cuatro fases de la readaptación con sus criterios de progresión, los tipos de activación muscular, las pautas de selección de ejercicios y las herramientas coadyuvantes.',
    hallazgos: [
      'Entre el 35 % y el 55 % de las lesiones deportivas son musculares y la reincidencia en el primer año es del 16-31 %.',
      'La clasificación de Múnich resulta más útil que los grados clásicos para planificar, porque diferencia la estructura afectada.',
      'La cicatrización sigue tres fases (inflamatoria, días 0-5; regeneración, 5-21; remodelación, de la 3.ª semana a 3 meses o más) y la carga mecánica progresiva orienta el colágeno.',
      'La progresión entre fases se decide por criterios funcionales (dolor, LSI de fuerza, rango, CMJ, sprint), no por el calendario.',
      'El trabajo excéntrico aumenta la longitud fascicular (≈35 % tras 6 semanas) y es la herramienta más potente contra la relesión.',
      'BFR (20-50 % 1RM, 40-80 % de la presión de oclusión) y NMES (50-75 Hz, 400 µs) son coadyuvantes útiles cuando la carga convencional está limitada.'
    ],
    aplicacion: 'Duración base por grado o tipo de Múnich, las cuatro fases y sus criterios, la línea de cicatrización, los coadyuvantes y los conceptos generales de cada estructura.' },
  { id: 'practica2', tipo: 'práctica', anio: 2026, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Carballeira, E. (2026). Práctica 2. Lesiones musculares: isquiosurales [Guion de prácticas]. Grado en Ciencias de la Actividad Física y del Deporte, Universidad de La Laguna.',
    resumen: 'Protocolo práctico de readaptación de isquiosurales en cinco bloques progresivos (control lumbopélvico, isométrico, excéntrico, concéntrico y fuerza, alta velocidad y coordinación), con la prescripción de cada ejercicio (series, repeticiones, RPE inicial y final, tempo) y sus claves técnicas. Se acompaña de once vídeos de ejercicios.',
    hallazgos: [
      'El isométrico genera tensión sin deformación de la fibra y tiene efecto analgésico, por lo que es seguro en la fase inflamatoria (Rio et al., 2015).',
      'El Nordic reduce la incidencia de lesión de isquiosurales hasta un 51 % en programas preventivos (van der Horst et al., 2015).',
      'El curl excéntrico en posición elongada (LSET) estimula más la cabeza larga del bíceps femoral y el semimembranoso que el Nordic (Maeo et al., 2024).',
      'Los estímulos de alta velocidad solo se introducen cuando se tolera el excéntrico sin dolor y con simetría (Duhig et al., 2016).',
      'La disfunción del control lumbopélvico es un precursor frecuente de la lesión de isquiosurales (Comerford y Mottram, 2012).'
    ],
    aplicacion: 'Biblioteca de ejercicios y su prescripción por fase, plantillas de sesión y vídeos de los ejercicios.' },
  { id: 'heiderscheit', tipo: 'artículo', anio: 2010, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Heiderscheit, B. C., Sherry, M. A., Silder, A., Chumanov, E. S., y Thelen, D. G. (2010). Hamstring strain injuries: Recommendations for diagnosis, rehabilitation, and injury prevention. Journal of Orthopaedic & Sports Physical Therapy, 40(2), 67-81. https://doi.org/10.2519/jospt.2010.3047',
    resumen: 'Revisión clínica sobre el diagnóstico, la rehabilitación y la prevención de la lesión de isquiosurales. Propone un programa de tres fases (2-6 semanas) basado en agilidad progresiva y estabilización del tronco, con criterios objetivos para avanzar y para volver al deporte.',
    hallazgos: [
      'El riesgo de recidiva es máximo en las dos primeras semanas tras la vuelta al deporte, lo que sugiere programas insuficientes o vueltas prematuras.',
      'Al volver al deporte pueden persistir déficits de fuerza excéntrica, de longitud y de tejido cicatricial aunque el jugador no tenga síntomas.',
      'Fase I: proteger la cicatriz evitando el alargamiento excesivo; avanzar con marcha y trote suave sin dolor e isométrico submáximo (50-70 %) a 90° sin dolor.',
      'Fase II: avanzar con fuerza 5/5 sin dolor en prono a 90° y trote adelante-atrás moderado sin dolor; evitar el final de rango elongado mientras haya debilidad.',
      'Vuelta al deporte: fuerza máxima sin dolor a 90° y 15°, déficit bilateral <5 % en el cociente excéntrico/concéntrico y gesto específico a velocidad casi máxima sin dolor.'
    ],
    aplicacion: 'Criterios de las fases 1, 2 y 4, ejercicios de agilidad, control lumbopélvico y equilibrio, y protección del rango en lesiones por estiramiento.' },
  { id: 'mendiguchia', tipo: 'artículo', anio: 2017, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Mendiguchia, J., Martinez-Ruiz, E., Edouard, P., Morin, J.-B., Martinez-Martinez, F., Idoate, F., y Mendez-Villanueva, A. (2017). A multifactorial, criteria-based progressive algorithm for hamstring injury treatment. Medicine & Science in Sports & Exercise, 49(7), 1482-1492. https://doi.org/10.1249/MSS.0000000000001241',
    resumen: 'Ensayo controlado aleatorizado en 48 futbolistas con lesión de isquiosurales de grado I que compara un algoritmo individualizado, multifactorial y basado en criterios con un protocolo de referencia centrado en ejercicios de alargamiento (Askling).',
    hallazgos: [
      'Relesiones a los 6 meses: 1 de 24 con el algoritmo (4 %) frente a 6 de 24 con el protocolo (25 %); riesgo relativo de 6.',
      'La vuelta fue algo más lenta con el algoritmo (25,5 ± 7,8 frente a 23,2 ± 11,7 días), pero con mejor tiempo en 10 m, mayor velocidad máxima y mejor producción de fuerza horizontal.',
      'Los criterios se evaluaban al principio y al final de cada semana; si fallaba uno, el jugador seguía en la fase y añadía una sesión.',
      'Fase funcional en bloques de 3 días (sprint · fuerza · terapia manual, movilidad y control lumbopélvico), con un mínimo de 3 bloques antes de volver.',
      'Carrera aeróbica tras 3 sesiones de técnica sin dolor: 4 × 5 min suave-moderado cada 3 días y, en la fase funcional, 2 × 10 min moderado-alto.'
    ],
    aplicacion: 'Progresión por criterios con evaluación semanal, bloque D1-D2-D3 de la fase 4 y carrera continua de las fases 2 y 3.' },
  { id: 'maeo', tipo: 'artículo', anio: 2024, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Maeo, S., Balshaw, T. G., Nin, D. Z., Mc Dermott, E. J., Osborne, T., Cooper, N. B., Massey, G. J., Kong, P. W., Pain, M. T. G., y Folland, J. P. (2024). Hamstrings hypertrophy is specific to the training exercise: Nordic hamstring versus lengthened state eccentric training. Medicine & Science in Sports & Exercise, 56(10), 1893-1905. https://doi.org/10.1249/MSS.0000000000003490',
    resumen: 'Ensayo de 12 semanas (34 sesiones) en 42 varones jóvenes sanos que compara el Nordic con el entrenamiento excéntrico en posición elongada (LSET, curl con la cadera flexionada) y un grupo control, midiendo con resonancia magnética el volumen de cada flexor de rodilla y la fuerza.',
    hallazgos: [
      'El LSET aumentó más el volumen de los isquiosurales (+18 % frente a +11 %) y de la cabeza larga del bíceps femoral (+19 % frente a +5 %) que el Nordic.',
      'El LSET también aumentó más el área de la aponeurosis de la cabeza larga del bíceps femoral (+9 % frente a +3 %).',
      'El LSET favoreció a los músculos biarticulares que también extienden la cadera; el Nordic, a los que no la extienden (semitendinoso, cabeza corta del bíceps femoral).',
      'El par excéntrico máximo solo mejoró de forma significativa con el LSET frente al control (+17 % frente a +4 %); el Nordic quedó en medio (+11 %).'
    ],
    aplicacion: 'Priorización del LSET en lesiones de la cabeza larga del bíceps femoral y del semimembranoso, y del Nordic en el semitendinoso y la cabeza corta.' },
  { id: 'askling', tipo: 'artículo', anio: 2013, estructura: 'isquiosurales', estado: 'pendiente',
    cita: 'Askling, C. M., Tengvar, M., y Thorstensson, A. (2013). Acute hamstring injuries in Swedish elite football: A prospective randomised controlled clinical trial comparing two rehabilitation protocols. British Journal of Sports Medicine, 47(15), 953-959. https://doi.org/10.1136/bjsports-2013-092165',
    resumen: 'Referenciado en Mendiguchia et al. (2017) como protocolo de comparación (protocolo L, de alargamiento) y como origen del H-test. Pendiente de leer el artículo original.',
    hallazgos: ['H-test: elevación de la pierna recta lo más rápido posible; cualquier molestia o inseguridad impide volver al entrenamiento completo.'],
    aplicacion: 'Criterio del H-test en la fase 4.' },
  { id: 'joyce', tipo: 'libro', anio: 2016, estructura: '*', estado: 'procesada',
    cita: 'Lewindon, D., y Lee, J. (2016). Muscle injuries. En D. Joyce y D. Lewindon (Eds.), Sports injury prevention and rehabilitation: Integrating medicine and science for performance solutions (cap. 14). Routledge.',
    resumen: 'Capítulo de referencia sobre la lesión muscular: función y arquitectura del músculo, mecanismos y fisiopatología, papel de la imagen en el pronóstico, rehabilitación en tres fases (aguda, carga progresiva y vuelta al rendimiento) con criterios de salida y prevención de la recidiva.',
    hallazgos: [
      'La lesión por estiramiento (más allá del rango) afecta sobre todo al tendón del semimembranoso y suele tardar bastante más en volver pese a una presentación inicial menos aparatosa.',
      'Tiempos medios de vuelta en fútbol según la RM (Ekstrand et al., 2012): grado 0, 8 días; grado I, 17; grado II, 22; grado III, 73.',
      'Tras 2-3 días de protección se inicia la carga isométrica sin dolor en rango medio; los antiinflamatorios conviene evitarlos en la fase aguda.',
      'Salida de la fase aguda: marcha, escaleras y sentadilla sin dolor; menos rigidez matutina; bridge unipodal isométrico sin dolor a distintos ángulos de rodilla; rango sin dolor >75 % del lado sano.',
      'Salida de la carga progresiva: sin reacción a la rehabilitación, rango completo sin dolor, fuerza sin dolor >85-90 % del lado sano y tareas deportivas a baja velocidad.',
      'Vuelta a competir: intensidad de partido con el rendimiento previo y simetría de fuerza, potencia y capacidad >90 %; la readaptación continúa después del alta.',
      'Un programa concéntrico en sedestación desplaza el pico de fuerza hacia rango interno; el sesgo excéntrico es esencial y el Nordic debe incluirse siempre en isquiosurales.',
      'Vuelta a correr gradual: 1 día sí y 1 no al principio, luego 2 sí y 1 no.'
    ],
    aplicacion: 'Mecanismo por estiramiento (factor de duración), criterios de salida de las fases, prioridad del excéntrico y progresión de la carrera.' },
  { id: 'lahti-cribado', tipo: 'artículo', anio: 2021, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Lahti, J., Mendiguchia, J., Edouard, P., y Morin, J.-B. (2021). Inter-day test-retest intrarater reliability of a multifactorial musculoskeletal hamstring screening protocol for football players: A pilot study. Sport Performance & Science Reports, 143.',
    resumen: 'Estudio piloto de fiabilidad (12 futbolistas regionales) del Football Hamstring Screening (FHS): once pruebas en cuatro categorías (fuerza de cadena posterior, salida mecánica del sprint, control lumbopélvico y rango de movimiento). Nota: el archivo se llamaba como el estudio de cohortes, pero su contenido es este piloto.',
    hallazgos: [
      'Las once pruebas mostraron fiabilidad entre días de moderada a excelente; las clínicas duran unos 20 minutos por jugador.',
      'Fuerza isométrica con dinamómetro manual: flexores de rodilla a 0° de cadera y 30° de rodilla; extensores de cadera con rodilla a 90-100°.',
      'La asimetría de fuerza medida a mano debe interpretarse con cautela por debajo del 15 %, sobre todo en flexores de rodilla.',
      'Fuerza horizontal máxima del sprint (F0): ICC 0,82, error típico 4,3 %, cambio mínimo detectable 11,9 %.',
      'Control lumbopélvico con giroscopio en marcha (MDC 21,5 %) y prueba «kick-back» en sprint (MDC 6,6 %); rango con ASLR y la prueba de Jurdan.'
    ],
    aplicacion: 'Tests de cribado y umbral del 15 % de asimetría; base para futuras evaluaciones preventivas.' },
  { id: 'lahti-programa', tipo: 'artículo', anio: 2020, estructura: 'isquiosurales', estado: 'procesada',
    cita: 'Lahti, J., Mendiguchia, J., Ahtiainen, J., Anula, L., Kononen, T., Kujala, M., Matinlauri, A., Peltonen, V., Thibault, M., Toivonen, R.-M., Edouard, P., y Morin, J.-B. (2020). Multifactorial individualised programme for hamstring muscle injury risk reduction in professional football: Protocol for a prospective cohort study. BMJ Open Sport & Exercise Medicine, 6, e000758. https://doi.org/10.1136/bmjsem-2020-000758',
    resumen: 'Protocolo de un estudio de cohortes en la liga finlandesa que individualiza la prevención de la lesión de isquiosurales a partir del cribado FHS, repetido tres veces por temporada.',
    hallazgos: [
      'Las lesiones de isquiosurales son el 20-26 % de las lesiones del fútbol profesional y casi un tercio recidiva.',
      'Corte por percentiles del equipo: fuerza de cadena posterior y sprint positivo si ≤66 %; control lumbopélvico y rango positivo si ≤33 %.',
      'Dosis: control lumbopélvico y rango, 4 sesiones por semana si es positivo y 2 si es negativo; fuerza, 2 o 1 por semana.',
      'Asimetría ≥15 %: una serie extra para la pierna débil (fuerza) o para la más rígida (rango).',
      'Fuerza en tres bloques: dominante de cadera (RDL), dominante de rodilla (Nordic, sliders) y rigidez (tantrums), con RIR 2-3.',
      'Para todos: sprint a alta velocidad 2 veces por semana, rango tras el entrenamiento, trabajo de tríceps sural y terapia manual semanal.'
    ],
    aplicacion: 'Prevención tras el alta y dosificación semanal por déficit; referencia para conectar readaptación y preparación física.' }
];
if (typeof module !== 'undefined') module.exports = KB;
