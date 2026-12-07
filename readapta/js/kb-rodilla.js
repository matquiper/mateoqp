/* ===== Mateo QP · Readaptación — RODILLA (LCA y meniscos) =====
   Fuentes: Tema 4 (Carballeira) y Tema 3 (García Hernández-Abad) de la asignatura; guía Aspetar (Kotsifaki et al., 2023);
   Melbourne ACL Rehabilitation Guide 2.0; Buckthorpe et al. (fase temprana, media, reentrenamiento del movimiento y pliometría);
   Fontanet, Donat y Carballeira (2025, BFR); Perry et al. (2022).
   La rodilla tiene sus propias fases (en meses), criterios, tests, coadyuvantes, cicatrización y tipos de cirugía: la web los usa
   en lugar de los de la lesión muscular cuando la lesión es de rodilla. */
(function () {

  /* ---------- EJERCICIOS (rx por fase: s series, r reps/tiempo, rpe [inicio, final], x indicación de esa fase) ---------- */
  var R = ['rodilla'];
  var ej = [
    // fase 1 · aguda
    { id: 'rod-heelprop', n: 'Heel prop: extensión pasiva a 0°', b: 'general', a: 'iso', f: [1], e: R, fuente: 'tema4',
      rx: { 1: { s: 5, r: "1-2'", x: 'Talón apoyado en alto y rodilla al aire hasta mantener la extensión completa' } }, caut: 'La extensión 0° precoz es la prioridad de la fase.' },
    { id: 'rod-flexion', n: 'Deslizamiento de talón (flexión activa asistida)', b: 'general', a: 'con', f: [1], e: R, fuente: 'melbourne',
      rx: { 1: { s: 3, r: '10-15', x: 'Progresar hacia 90° sin forzar' } }, caut: 'Con sutura meniscal, respetar el límite de flexión que marque el cirujano (p. ej. 0-60/75° las primeras semanas).' },
    { id: 'rod-quadset', n: 'Quad sets (isométrico de cuádriceps)', b: 'iso', a: 'iso', f: [1, 2], e: R, fuente: 'tema4',
      rx: { 1: { s: 4, r: '10 × 5-15 s' }, 2: { s: 3, r: '10 × 10 s', x: 'Como activación al inicio de la sesión' } } },
    { id: 'rod-slr', n: 'Elevación de la pierna recta (SLR)', b: 'iso', a: 'iso', f: [1, 2], e: R, fuente: 'tema4',
      rx: { 1: { s: 4, r: '8-12', x: 'Solo si no hay lag de extensión' }, 2: { s: 3, r: '12', x: 'Con lastre en el tobillo' } } },
    { id: 'rod-nmes', n: 'NMES de cuádriceps (vasto medial y lateral)', b: 'general', a: 'iso', f: [1], e: R, fuente: 'tema4',
      rx: { 1: { s: 1, r: '10 s on / 50 s off', x: '50-60 Hz las primeras 4 semanas; también durante ejercicios funcionales (Aspetar)' } } },
    { id: 'rod-prensa60', n: 'Prensa unilateral 0-60°', b: 'con', a: 'con', f: [1], e: R, fuente: 'tema4',
      rx: { 1: { s: 3, r: '6-8', rpe: [7, 8] } } },
    { id: 'rod-abd', n: 'Abducción de cadera con resistencia', b: 'con', a: 'con', f: [1, 2], e: R, fuente: 'tema4',
      rx: { 1: { s: 4, r: '12' }, 2: { s: 3, r: '12-15' } } },
    { id: 'rod-marcha', n: 'Reeducación de la marcha sin muletas', b: 'general', a: 'cea', f: [1], e: R, fuente: 'aspetar',
      rx: { 1: { s: 3, r: "2'", x: 'Apoyo progresivo según tolerancia e indicación quirúrgica; extensión completa en el apoyo' } } },
    { id: 'rod-bici', n: 'Bicicleta (sillín alto, ≤90° de flexión)', b: 'general', a: 'con', f: [1, 2, 3], e: R, fuente: 'tema4',
      rx: { 1: { s: 1, r: "10'", x: 'Cuando el rango lo permita' }, 2: { s: 1, r: "15-20'", x: 'Zona 2; con BFR si se dispone de manguito' }, 3: { s: 4, r: "3'", rpe: [7, 8], x: 'Airbike en zona 3-4' } } },
    // fase 2 · fuerza base
    { id: 'rod-spanish', n: 'Spanish squat', b: 'con', a: 'con', f: [2, 3], e: R, fuente: 'tema4',
      rx: { 2: { s: 4, r: '8-10', x: 'RIR 2; profundidad ≤75-80°' }, 3: { s: 4, r: '8', x: 'RIR 2' } } },
    { id: 'rod-prensa70', n: 'Prensa unilateral 0-70°', b: 'con', a: 'con', f: [2, 3], e: R, fuente: 'tema4',
      rx: { 2: { s: 5, r: '5', x: 'RIR 1-2' }, 3: { s: 4, r: '5', x: 'Objetivo: 1RM ≥1,5 × peso corporal (Melbourne)' } } },
    { id: 'rod-extcca', n: 'Extensión de rodilla en máquina (cadena abierta)', b: 'con', a: 'con', f: [2, 3, 4], e: R, fuente: 'aspetar',
      rx: { 2: { s: 4, r: '8+8', x: 'Rango limitado de 90° a 45° desde la 4.ª semana' }, 3: { s: 4, r: '8', x: 'Ampliar el rango según tolerancia' }, 4: { s: 3, r: '8' } },
      caut: 'Vigilar el dolor anterior de rodilla y ajustar la carga (Aspetar).' },
    { id: 'rod-split', n: 'Split squat con mancuernas', b: 'con', a: 'con', f: [2], e: R, fuente: 'tema4',
      rx: { 2: { s: 4, r: '8+8', x: 'RIR 2-3' } } },
    { id: 'rod-rfess', n: 'Sentadilla búlgara (RFESS)', b: 'con', a: 'con', f: [2, 3, 4], e: R, fuente: 'tema4',
      rx: { 2: { s: 3, r: '8+8', x: 'De peso corporal a carga' }, 3: { s: 4, r: '6+6', x: 'Con barra' }, 4: { s: 3, r: '5+5' } } },
    { id: 'rod-rdl', n: 'Peso muerto rumano bilateral → kickstand', b: 'con', a: 'exc', f: [2, 3, 4], e: R, fuente: 'tema4',
      rx: { 2: { s: 3, r: '8' }, 3: { s: 3, r: '6+6', x: 'Kickstand' }, 4: { s: 3, r: '5+5' } } },
    { id: 'rod-gemelo', n: 'Elevación de talones unilateral', b: 'con', a: 'con', f: [2, 3], e: R, fuente: 'tema4',
      rx: { 2: { s: 4, r: '8+8', x: 'En prensa' }, 3: { s: 3, r: '12+12', x: 'Melbourne: >20 repeticiones y >85 % del lado sano' } } },
    { id: 'rod-stepup', n: 'Step-up', b: 'con', a: 'con', f: [2], e: R, fuente: 'melbourne',
      rx: { 2: { s: 3, r: '10+10' } } },
    { id: 'rod-bridge', n: 'Puente unipodal', b: 'control', a: 'con', f: [2, 3], e: R, fuente: 'melbourne',
      rx: { 2: { s: 3, r: '10+10' }, 3: { s: 3, r: '15+15', x: 'Melbourne: >20 repeticiones y >85 % del lado sano' } } },
    { id: 'rod-equilibrio', n: 'Equilibrio monopodal', b: 'control', a: 'iso', f: [2, 3], e: R, fuente: 'melbourne',
      rx: { 2: { s: 4, r: '30 s', x: 'De ojos abiertos a cerrados' }, 3: { s: 3, r: '3+3', x: 'Mini Y-balance anterior y lateral corto' } } },
    { id: 'rod-plancha', n: 'Plancha lateral', b: 'control', a: 'iso', f: [2, 3], e: R, fuente: 'melbourne',
      rx: { 2: { s: 3, r: '30 s' }, 3: { s: 3, r: '45 s' } } },
    // fase 3 · funcional
    { id: 'rod-stepoff', n: 'Step-off desde cajón bajo y estabilización', b: 'vel', a: 'cea', f: [3], e: R, fuente: 'tema4',
      rx: { 3: { s: 4, r: '6', rpe: [4, 5] } }, caut: 'Aterrizar con la rodilla sobre el pie, sin valgo.' },
    { id: 'rod-latstepoff', n: 'Step-off lateral y estabilización', b: 'vel', a: 'cea', f: [3], e: R, fuente: 'tema4',
      rx: { 3: { s: 3, r: '5/lado' } } },
    { id: 'rod-pogos', n: 'Pogo jumps de tobillo', b: 'vel', a: 'cea', f: [3, 4], e: R, fuente: 'tema4',
      rx: { 3: { s: 3, r: '10', x: 'Con apoyo de manos al principio' }, 4: { s: 3, r: '15', x: 'Unilaterales' } } },
    { id: 'rod-aterrizaje', n: 'Mecánica de aterrizaje bilateral (alturas bajas)', b: 'vel', a: 'cea', f: [3], e: R, fuente: 'tema4',
      rx: { 3: { s: 3, r: '5' } }, caut: 'Pliometría de baja intensidad (etapa 1 de Buckthorpe): contactos largos y fuerzas <2 veces el peso corporal.' },
    { id: 'rod-shuffle', n: 'Desplazamiento lateral y frenada a 45°', b: 'vel', a: 'cea', f: [3], e: R, fuente: 'tema4',
      rx: { 3: { s: 4, r: '3' } } },
    { id: 'rod-pivote90', n: 'Pivote de 90° asistido con TRX', b: 'vel', a: 'cea', f: [3], e: R, fuente: 'tema4',
      rx: { 3: { s: 3, r: '5/lado', rpe: [4, 5] } } },
    { id: 'rod-braking', n: 'Braking step (3 pasos y frenada)', b: 'vel', a: 'cea', f: [3, 4], e: R, fuente: 'tema4',
      rx: { 3: { s: 4, r: '3/lado' }, 4: { s: 4, r: '4/lado', x: 'A más velocidad' } } },
    { id: 'rod-dualtask', n: 'Tareas con demanda perceptivo-decisional (dual-task)', b: 'control', a: 'cea', f: [3, 4], e: R, fuente: 'tema4',
      rx: { 3: { s: 3, r: "1'", x: 'Añadir una tarea cognitiva o de reacción a un gesto ya dominado' }, 4: { s: 3, r: "1'", x: 'En situaciones de juego' } } },
    { id: 'rod-birddog', n: 'Bird dog', b: 'control', a: 'iso', f: [3], e: R, fuente: 'tema4', rx: { 3: { s: 2, r: '8+8' } } },
    { id: 'rod-pallof', n: 'Pallof press caminando', b: 'control', a: 'iso', f: [3], e: R, fuente: 'tema4', rx: { 3: { s: 3, r: '10 pasos' } } },
    { id: 'rod-carrera', n: 'Vuelta a correr progresiva', b: 'carrera', a: 'cea', f: [3, 4], e: R, fuente: 'aspetar',
      rx: { 3: { s: 4, r: "2-4'", x: 'Solo con los criterios de Aspetar: flexión ≥95 %, extensión completa, sin derrame, LSI de cuádriceps >80 % y pogos sin dolor' }, 4: { s: 1, r: "20'", x: 'Intervalos en zona 3-4' } } },
    // fase 4 · retorno deportivo
    { id: 'rod-cod', n: 'Cambios de dirección de 45°: preplaneados → reactivos', b: 'futbol', a: 'cea', f: [4], e: R, fuente: 'tema4',
      rx: { 4: { s: 4, r: '4-6', rpe: [6, 8] } } },
    { id: 'rod-pivote180', n: 'Pivote de 180° libre', b: 'vel', a: 'cea', f: [4], e: R, fuente: 'tema4', rx: { 4: { s: 3, r: '4/lado' } } },
    { id: 'rod-plio', n: 'Pliometría unilateral y reactiva', b: 'vel', a: 'cea', f: [4], e: R, fuente: 'buckthorpe-plio',
      rx: { 4: { s: 3, r: '5/lado', x: 'De bilateral a unilateral y de preplanificado a reactivo (etapas 3-4 de Buckthorpe)' } } },
    { id: 'rod-contacto', n: 'Contacto progresivo', b: 'futbol', a: 'cea', f: [4], e: R, fuente: 'tema4', rx: { 4: { s: 1, r: "10'", x: 'Sin contacto → con contacto' } } },
    { id: 'rod-preventivo', n: 'Programa neuromuscular preventivo', b: 'control', a: 'cea', f: [4], e: R, fuente: 'tema4',
      rx: { 4: { s: 1, r: "15'", x: 'Al menos 2 veces por semana antes de entrenar: aterrizajes, sentadilla unilateral sin valgo, cadena posterior, abductores y equilibrio' } },
      caut: 'Reduce el riesgo de recidiva del LCA un 50-80 % (Tema 4). Debe seguir después del alta.' }
  ];
  KB.ejercicios = KB.ejercicios.concat(ej);
  /* ejercicios generales que también valen para rodilla */
  KB.ejercicios.forEach(function (e) { if (/^(sprint|tecnica|situaciones)$/.test(e.id) && e.e.indexOf('rodilla') < 0) e.e = e.e.concat(['rodilla']); });

  /* ---------- TESTS DE RODILLA (los de dolor y CMJ son comunes) ---------- */
  KB.tests = KB.tests.concat([
    { id: 'extDef', n: 'Déficit de extensión pasiva', u: '°', tipo: 'num', min: 0, max: 40, e: R, ayuda: 'Grados que faltan para la extensión completa (prone hang: ~1 cm de diferencia de talón ≈ 1°).' },
    { id: 'flex', n: 'Flexión pasiva', u: '°', tipo: 'num', min: 0, max: 160, e: R },
    { id: 'derrame', n: 'Derrame (stroke test)', tipo: 'sel', op: ['0', 'traza', '1+', '2+', '3+'], e: R },
    { id: 'quadLag', n: 'Lag de cuádriceps', u: '°', tipo: 'num', min: 0, max: 40, e: R },
    { id: 'lsiExt', n: 'Fuerza de extensores de rodilla (lesionado/sano)', u: '%', tipo: 'num', min: 0, max: 150, e: R, ayuda: 'Dinamometría isométrica o isocinética. Si hay varios ángulos, el más bajo.' },
    { id: 'lsiFlex', n: 'Fuerza de flexores de rodilla (lesionado/sano)', u: '%', tipo: 'num', min: 0, max: 150, e: R },
    { id: 'legPress', n: 'Prensa unilateral 1RM / peso corporal', u: '×', tipo: 'num', min: 0, max: 5, e: R },
    { id: 'slSquat', n: 'Sentadilla unipodal (calidad)', tipo: 'sel', op: ['buena', 'regular', 'mala'], e: R },
    { id: 'lsiHop', n: 'Hop tests (media de simple, triple, cruzado y lateral)', u: '%', tipo: 'num', min: 0, max: 150, e: R },
    { id: 'aclRsi', n: 'ACL-RSI', u: '/100', tipo: 'num', min: 0, max: 100, e: R },
    { id: 'tsk', n: 'Tampa de kinesiofobia (TSK-11)', u: 'puntos', tipo: 'num', min: 11, max: 44, e: R }
  ]);

  var lesion = {
    id: 'rodilla', nombre: 'Rodilla (LCA y meniscos)', zona: 'rodilla', vista: 'ant', estado: 'completo',
    alias: ['rodilla', 'lca', 'ligamento cruzado', 'ligamento cruzado anterior', 'cruzado', 'menisco', 'meniscos', 'ligamentoplastia', 'plastia', 'lcp', 'ligamento colateral', 'triada'],
    resumen: 'El ligamento cruzado anterior (LCA) y los meniscos son las estructuras de la rodilla que más se lesionan en los deportes de pivote. La rotura del LCA suele operarse y la vuelta al deporte no llega antes de 9 meses: el injerto tarda 12-24 meses en madurar.',
    etiquetaParte: 'Estructura afectada', etiquetaLoc: 'Injerto', etiquetaTipo: 'Lesión y cirugía',
    musculos: [
      { id: 'lca', n: 'Ligamento cruzado anterior (LCA)', t: 'Dos fascículos: anteromedial (tenso en flexión; frena la traslación anterior de la tibia) y posterolateral (tenso cerca de la extensión; control rotacional y del valgo). Soporta el 85 % de la carga de traslación anterior a 20-30° de flexión. Vascularización escasa (arteria genicular media): apenas cicatriza solo y suele reconstruirse.' },
      { id: 'menisco-ext', n: 'Menisco externo (lateral)', t: 'En forma de O, más móvil y mejor vascularizado. Es el que más se lesiona en el momento de la rotura aguda del LCA.' },
      { id: 'menisco-int', n: 'Menisco interno (medial)', t: 'En forma de C, más estable y peor vascularizado. Se lesiona más en rodillas con el LCA roto de forma crónica.' },
      { id: 'lcp', n: 'Ligamento cruzado posterior (LCP)', t: 'Frena la traslación posterior de la tibia. Se rompe por caída sobre la rodilla flexionada, hiperflexión o hiperextensión extrema. Tiene cierto potencial de cicatrización; la reconstrucción da resultados menos previsibles.' },
      { id: 'lcm', n: 'Ligamento colateral medial (tibial)', t: 'Ancho y plano, del epicóndilo interno a la cara interna de la tibia. Frena el valgo; forma parte de la tríada de O\'Donoghue.' }
    ],
    mecanismos: [
      { id: 'pivote', n: 'Sin contacto: pivote y valgo', t: 'El 70-80 % de las roturas del LCA: frenada o giro con el pie fijo, valgo de rodilla y rotación interna de la tibia, a menudo con activación tardía del glúteo y la cadena posterior y con fatiga al final del partido.', factor: 1 },
      { id: 'contacto', n: 'Con contacto', t: 'Golpe que fuerza el valgo o la hiperextensión. Más lesiones asociadas (colateral medial, menisco).', factor: 1 },
      { id: 'torsion', n: 'Torsión con la rodilla flexionada (menisco)', t: 'Mecanismo típico de la rotura meniscal aguda: giro con la rodilla apoyada y flexionada, con valgo o varo forzado.', factor: 1 },
      { id: 'degenerativo', n: 'Sobrecarga o degenerativo', t: 'Rotura meniscal crónica por carga acumulada en deportistas de carrera y salto; se asocia a condropatía.', factor: 1 }
    ],
    tipos: [
      { id: 'lca', nombre: 'Rotura del LCA · reconstrucción', dias: [270, 330], texto: 'Retorno deportivo no antes de 9 meses (Melbourne, Aspetar, Tema 4).' },
      { id: 'lca-menisco', nombre: 'LCA + sutura meniscal', dias: [285, 360], texto: 'La sutura meniscal restringe el rango de movimiento las primeras semanas y frena la progresión.' },
      { id: 'sutura-meniscal', nombre: 'Sutura meniscal aislada', dias: [112, 168], texto: 'Orientativo: la sutura necesita 12-16 semanas de restricción de rango y la zona rojo-blanca 12-20 semanas para cicatrizar. Confirmar plazos con el cirujano.' }
    ],
    localizaciones: [
      { id: 'hth', nombre: 'Hueso-tendón rotuliano-hueso (HTH)', factor: 1, texto: 'Vigilar el dolor anterior de rodilla y la zona donante.' },
      { id: 'stg', nombre: 'Semitendinoso y recto interno (ST-G)', factor: 1, texto: 'Zona donante en los isquiosurales: progresar con cuidado su fuerza.' },
      { id: 'cuadricipital', nombre: 'Tendón cuadricipital', factor: 1, texto: 'Vigilar el aparato extensor.' },
      { id: 'aloinjerto', nombre: 'Aloinjerto (de donante)', factor: 1, texto: 'Progresión más conservadora en pivotes y cambios de dirección (Tema 4).' },
      { id: 'sin-injerto', nombre: 'Sin injerto (lesión meniscal)', factor: 1, texto: '' }
    ],
    riesgo: [
      ['Lesión previa', 'Multiplica por 3-5 el riesgo de recidiva tras la cirugía. Un tercio de los deportistas jóvenes vuelve a romperse el LCA en los 2 años siguientes al regreso (Buckthorpe et al., 2023).'],
      ['Déficit de fuerza y asimetrías', 'LSI <90 % y desequilibrio entre extensores y flexores de rodilla.'],
      ['Fatiga neuromuscular', 'El 50-70 % de las roturas del LCA ocurre en los últimos 15 minutos: la fatiga reduce la activación del glúteo y aumenta el valgo dinámico.'],
      ['Valgo dinámico', 'En aterrizajes y cambios de dirección.'],
      ['Sexo femenino', 'Incidencia 2-3 veces mayor (factores biomecánicos y hormonales).'],
      ['Carga mal gestionada', 'Picos del cociente de carga aguda/crónica >1,5.'],
      ['Volver antes de tiempo o sin criterios', 'Ligamentización incompleta antes de los 9 meses; el 30-50 % recae antes de 2 años si no se cumplen los criterios de alta.']
    ],
    epidemiologia: 'El LCA supone el 70-80 % de las roturas ligamentosas de la rodilla. En España hay 30-50 lesiones de LCA por 100.000 habitantes y año, y se opera alrededor del 70 % (unas 10.000-15.000 reconstrucciones anuales). Hasta el 50 % de las roturas del LCA lleva una lesión meniscal asociada. Tras la reconstrucción, alrededor del 80 % vuelve a algún deporte, pero solo el 65 % a su nivel previo y el 55 % a la competición (Aspetar).',
    evidencia: [
      'Aspetar (2023): el ejercicio es la base de la rehabilitación; las modalidades físicas ayudan en la fase temprana cuando hay dolor, derrame o falta de rango.',
      'Aspetar: movilidad activa desde el día de la cirugía y apoyo progresivo la primera semana; la inmovilización no reduce el dolor y produce atrofia.',
      'Aspetar: cadena abierta de 90° a 45° desde la 4.ª semana sin comprometer la estabilidad; combinar cadena abierta y cerrada da más fuerza de cuádriceps y vuelta antes, sin más laxitud.',
      'Aspetar: excéntrico de cuádriceps (cicloergómetro o stepper excéntrico entre 20° y 60°) desde la 3.ª semana con injerto rotuliano o de isquiosurales.',
      'Aspetar: combinar excéntrico y concéntrico, y también entrenamiento isotónico e isocinético; fuerza y control motor deben ir juntos.',
      'Aspetar: NMES en la fase muy temprana; BFR de baja carga cuando hay dolor o no se tolera carga alta; crioterapia (mejor compresiva); terapia acuática desde la 3.ª-4.ª semana con la herida cerrada.',
      'Aspetar no recomienda la movilización pasiva continua, la punción seca del vasto medial en la fase temprana ni la plataforma vibratoria; tampoco una educación cruzada exagerada, aunque el lado sano debe mantenerse.',
      'Vuelta a correr (Aspetar): flexión ≥95 %, extensión completa, sin derrame, LSI de cuádriceps >80 %, LSI >80 % del impulso excéntrico en el CMJ, carrera en agua o antigravedad sin dolor y pogos sin dolor.',
      'Alta (Aspetar): sin dolor ni derrame, rango completo, rodilla estable, cuestionarios normalizados (IKDC, ACL-RSI, TSK), fuerza isocinética de cuádriceps e isquiosurales a 60°/s con 100 % de simetría en deportes de pivote, CMJ y drop jump >90 % de simetría, RSI >1,3 bilateral y >0,5 unilateral, biomecánica de salto y carrera normalizada y programa específico completado.',
      'Melbourne 2.0: seis fases (preoperatoria, recuperación de la cirugía, fuerza y control, carrera-agilidad-aterrizajes, vuelta al deporte y prevención) con objetivos medibles en cada una; vuelta con la puntuación MRSS >95, el deportista confiado y un programa preventivo en marcha.',
      'Buckthorpe (fase temprana): seis dimensiones (dolor y derrame, rango, inhibición artrogénica y fuerza, calidad de movimiento, factores psicosociales y condición física); LSI de extensores y flexores >60 % al terminarla.',
      'Buckthorpe (fase media): LSI >80 % de extensores y flexores (cociente flexores/extensores ideal >0,60) antes de las tareas de alta carga unilateral, deceleración y pliometría; entrenar también el lado sano para no sobreestimar el LSI.',
      'Buckthorpe (movimiento): reentrenar el gesto en tres etapas: factores neuromusculares y sensoriomotores, reaprendizaje progresivo de tareas y, al final, en el campo con las demandas reales del deporte.',
      'Buckthorpe (pliometría): cuatro etapas; la segunda empieza con buena sentadilla unipodal, carga unilateral >1,25 veces el peso corporal, LSI de extensores >80 % y buena carrera en cinta.',
      'Fontanet, Donat y Carballeira (2025): en 15 estudios (417 pacientes), el BFR con cargas bajas antes y después de la reconstrucción mejora tamaño y fuerza muscular, función, composición corporal y percepción subjetiva.',
      'Perry et al. (2022): la prehabilitación mejora los resultados; los programas en casa pueden funcionar bien; las rodilleras postoperatorias no aportan beneficio clínico claro.'
    ],
    preguntas: [
      '¿Por qué no basta con el tiempo? El injerto tarda 12-24 meses en madurar y el 30-50 % recae antes de 2 años si no se verifican criterios objetivos.',
      '¿Qué cambia una sutura meniscal? Restringe el rango (p. ej. 0-60/75° las 2-3 primeras semanas) y retrasa la progresión de carga en flexión.',
      '¿Por qué medir también el lado sano? Si el lado sano se desentrena, el LSI sale alto con poca fuerza absoluta y el jugador vuelve poco preparado.'
    ],
    /* ---- fases propias (meses) ---- */
    fases: [
      { n: 1, id: 'aguda', nombre: 'Aguda', corto: 'Aguda', peso: 0.14, minDias: 21,
        objetivos: ['Controlar el dolor y el derrame', 'Extensión 0° precoz y mantenida', 'Reactivar el cuádriceps y reducir la inhibición artrogénica', 'Rango progresivo de 0 a 90° sin forzar', 'Marcha sin muletas con buen patrón'],
        contenidos: ['Heel prop, quad sets y elevación de la pierna recta', 'NMES de cuádriceps (50-60 Hz, 10 s on / 50 s off)', 'Prensa unilateral 0-60° y abducción de cadera', 'Crioterapia compresiva', 'Movilidad activa desde el día 1 y apoyo progresivo (Aspetar)'],
        tiempo: '0-4/6 semanas', nrs: '≤3/10', clave: 'Heel prop, quad sets' },
      { n: 2, id: 'fuerza-base', nombre: 'Fuerza base y acondicionamiento', corto: 'Fuerza base', peso: 0.24, minDias: 42,
        objetivos: ['Progresar la carga bilateral y unilateral', 'Combinar cadena abierta y cerrada con rango y carga controlados', 'Rango completo y marcha normal', 'Mantener la condición física (bici en zona 2, BFR)'],
        contenidos: ['Spanish squat, prensa unilateral 0-70°, split squat, sentadilla búlgara', 'Extensión de rodilla en cadena abierta en rango limitado', 'Peso muerto rumano → kickstand, elevación de talones unilateral', 'Bici con BFR en zona 2', 'Equilibrio monopodal, puente y plancha lateral'],
        tiempo: '6-16 semanas', nrs: '≤3/10', clave: 'Spanish squat, prensa unilateral' },
      { n: 3, id: 'funcional', nombre: 'Funcional', corto: 'Funcional', peso: 0.22, minDias: 42,
        objetivos: ['Pliometría de baja intensidad y mecánica de aterrizaje', 'Trabajo sensoriomotor formal', 'Pivotes asistidos', 'Vuelta a correr y gestos específicos a intensidad creciente'],
        contenidos: ['Step-off y estabilización, pogos con apoyo', 'Desplazamiento lateral y frenada a 45°, braking step', 'Pivote de 90° con TRX', 'Tareas dual-task', 'Airbike en zona 3-4', 'Bird dog, mini Y-balance, Pallof press'],
        tiempo: '4-6 meses', nrs: '≤3/10', clave: 'Step-off, pivote asistido' },
      { n: 4, id: 'retorno', nombre: 'Retorno deportivo', corto: 'Retorno', peso: 0.40, minDias: 42,
        objetivos: ['Cambios de dirección libres y pivote de 180°', 'Contacto progresivo', 'Progresar de lo preplanificado a lo reactivo, de baja a alta velocidad y de sin contacto a con contacto', 'Verificar los criterios de alta', 'Dejar implantado el programa preventivo'],
        contenidos: ['Cambios de dirección de 45° → reactivos, pivote de 180°', 'Pliometría unilateral y reactiva', 'Sprint progresivo', 'Gestos y situaciones de fútbol', 'Programa neuromuscular preventivo ≥2 veces por semana'],
        tiempo: '6-9+ meses (mínimo 9 en élite)', nrs: '0/10', clave: 'Cambios de dirección, pivote libre' }
    ],
    criterios: {
      1: [
        { id: 'r-ext0', t: 'Extensión pasiva 0° mantenida, con dolor ≤3/10', test: 'extDef', ok: function (e) { return e.extDef != null ? e.extDef <= 0 : null; } },
        { id: 'r-derrame1', t: 'Derrame 0 a 1+ en el stroke test, sin rebote a las 24 h de la carga', test: 'derrame', ok: function (e) { return e.derrame ? ['0', 'traza', '1+'].indexOf(e.derrame) >= 0 : null; } },
        { id: 'r-lag', t: 'Quad sets sin lag activo (<5°)', test: 'quadLag', ok: function (e) { return e.quadLag != null ? e.quadLag < 5 : null; } },
        { id: 'r-rom90', t: 'Rango 0-90° sin rebote', test: 'flex', ok: function (e) { return e.flex != null ? e.flex >= 90 : null; } },
        { id: 'r-marcha', t: 'Marcha sin muletas con patrón correcto', test: null },
        { id: 'r-prensa', t: 'Tolera la prensa unilateral 0-60° con dolor ≤3/10', test: null }
      ],
      2: [
        { id: 'r-romfull', t: 'Rango completo sin restricción (flexión ≥125° y extensión completa)', test: 'flex', ok: function (e) { return e.flex != null ? e.flex >= 125 && (e.extDef == null || e.extDef <= 0) : null; }, fuente: 'melbourne' },
        { id: 'r-slsquat', t: 'Sentadilla unipodal de buena calidad (sin valgo, pelvis estable)', test: 'slSquat', ok: function (e) { return e.slSquat ? e.slSquat === 'buena' : null; } },
        { id: 'r-prensa15', t: 'Prensa unilateral ≥1,5 × peso corporal', test: 'legPress', ok: function (e) { return e.legPress != null ? e.legPress >= 1.5 : null; }, fuente: 'melbourne' },
        { id: 'r-lsi85', t: 'LSI de extensores de rodilla >85 % (con la fuerza absoluta conservada)', test: 'lsiExt', ok: function (e) { return e.lsiExt != null ? e.lsiExt > 85 : null; } },
        { id: 'r-sinderrame', t: 'Sin derrame en reposo ni tras la carga', test: 'derrame', ok: function (e) { return e.derrame ? e.derrame === '0' : null; } }
      ],
      3: [
        { id: 'r-lsi90', t: 'LSI de extensores >90 % en todos los ángulos', test: 'lsiExt', ok: function (e) { return e.lsiExt != null ? e.lsiExt > 90 : null; } },
        { id: 'r-pogos', t: 'Pogos y step-off sin dolor y con aterrizaje controlado', test: null },
        { id: 'r-piv90', t: 'Pivote de 90° asistido sin valgo y con dolor ≤3/10', test: null },
        { id: 'r-aerob', t: 'Tolera aeróbico en zona 3-4 sin rebote articular a las 48 h', test: null },
        { id: 'r-dual', t: 'Mantiene la calidad del gesto en tareas dual-task', test: null }
      ],
      4: [
        { id: 'r-fuerza90', t: 'LSI de fuerza de extensores y flexores >90 % (élite: 100 %), con fuerza cercana a la previa a la lesión', test: 'lsiExt', ok: function (e) { return e.lsiExt != null && e.lsiFlex != null ? e.lsiExt > 90 && e.lsiFlex > 90 : null; } },
        { id: 'r-hop95', t: 'Hop tests (simple, triple, cruzado y lateral) con LSI >95 %', test: 'lsiHop', ok: function (e) { return e.lsiHop != null ? e.lsiHop > 95 : null; }, fuente: 'melbourne' },
        { id: 'r-cod', t: 'Pivote de 90-180° y cambios de dirección libres, sin dolor ni valgo', test: null },
        { id: 'r-psico', t: 'Preparado psicológicamente: ACL-RSI alto (>90 en los apuntes) y TSK ≤18', test: 'aclRsi', ok: function (e) { return e.aclRsi != null && e.tsk != null ? e.aclRsi > 90 && e.tsk <= 18 : null; } },
        { id: 'r-9meses', t: 'Al menos 9 meses desde la cirugía y buena tolerancia a la carga', test: null },
        { id: 'r-estable', t: 'Rodilla estable (Lachman y pivot shift negativos, valoración médica)', test: null, fuente: 'aspetar' },
        { id: 'r-prev', t: 'Programa preventivo neuromuscular en marcha', test: null, fuente: 'melbourne' }
      ]
    },
    cicatrizacion: [
      { id: 'necrosis', nombre: 'Necrosis del injerto', dias: [0, 28], texto: 'El injerto pierde vascularización: zona avascular y momento de mayor vulnerabilidad mecánica.', clave: 'Proteger el injerto sin dejar de mover la rodilla ni activar el cuádriceps.' },
      { id: 'revascularizacion', nombre: 'Revascularización', dias: [28, 84], texto: 'Llegan vasos desde el tejido periarticular y se sintetiza colágeno todavía desordenado.', clave: 'La carga progresiva orienta el colágeno; evitar picos de carga.' },
      { id: 'remodelacion', nombre: 'Remodelación', dias: [84, 365], texto: 'El colágeno se organiza en fascículos paralelos y mejoran poco a poco las propiedades mecánicas.', clave: 'Encontrarse bien no significa que el injerto esté maduro.' },
      { id: 'maduracion', nombre: 'Maduración', dias: [365, 730], texto: 'Consolidación estructural a los 12-24 meses. El injerto nunca alcanza las propiedades del ligamento nativo.', clave: 'Mantener el programa preventivo de por vida deportiva.' }
    ],
    coadyuvantes: [
      { id: 'r-prehab', n: 'Prehabilitación (antes de la cirugía)', fases: [], texto: 'Llegar al quirófano sin derrame, con rango completo y ≥90 % de fuerza de cuádriceps e isquiosurales respecto al otro lado mejora los resultados hasta 2 años (Melbourne). Mantener masa muscular con trabajo del lado sano, NMES y BFR.' },
      { id: 'r-bfr', n: 'Restricción del flujo sanguíneo (BFR)', fases: [1, 2], texto: '40-80 % de la presión de oclusión con cargas del 20-40 % 1RM (si la carga sube, baja la presión). Antes y después de la cirugía, sobre todo cuando el dolor o el derrame impiden cargar. Esquema típico de 4 series de 30-15-15-15 repeticiones. Contraindicado en trombosis activa o insuficiencia arterial periférica.' },
      { id: 'r-nmes', n: 'NMES de cuádriceps', fases: [1, 2], texto: '50-60 Hz, 10 s on / 50 s off, sobre vasto medial y lateral las primeras 4 semanas. Reeduca el cuádriceps y limita la atrofia; puede aplicarse durante ejercicios funcionales.' },
      { id: 'r-crio', n: 'Crioterapia compresiva', fases: [1], texto: 'Barata y bien tolerada para el dolor y el derrame en la fase temprana; la compresiva puede ser más eficaz que el frío solo. Educar para evitar quemaduras.' },
      { id: 'r-agua', n: 'Terapia acuática', fases: [1, 2], texto: 'Desde la 3.ª-4.ª semana, con la herida completamente cerrada, como complemento para la función subjetiva.' },
      { id: 'r-no', n: 'Lo que no se recomienda', fases: [], texto: 'Movilización pasiva continua (no aporta más que el movimiento activo), punción seca del vasto medial en la fase temprana (riesgo de hemorragia), plataforma vibratoria (coste y molestias) y rodilleras postoperatorias sin indicación clara.' }
    ],
    /* ---- clasificación propia (pestaña «Clasificación y tiempos») ---- */
    clasificacion: [
      { titulo: 'Tipos de lesión y tratamiento', kv: [
        ['Rotura del LCA', 'Suele reconstruirse con injerto (HTH, ST-G, cuadricipital o aloinjerto). En sedentarios o mayores de 35 años puede no dar síntomas y operarse menos.'],
        ['Rotura del LCP', 'Caída sobre la rodilla flexionada, hiperflexión o hiperextensión. Puede tratarse con rehabilitación evitando la flexión activa temprana.'],
        ['Tríada de O\'Donoghue', 'LCA + colateral medial + menisco interno, por semiflexión con valgo forzado y rotación externa de la tibia. Siempre quirúrgica.'],
        ['Lesión meniscal', 'Meniscectomía parcial o total, reparación (sutura), sustitución, trasplante o implantes, según el tipo y la zona.']
      ] },
      { titulo: 'Tipos de rotura meniscal', kv: [
        ['Longitudinal / asa de cubo', 'La más frecuente. Puede bloquear la rodilla. Reparable si es periférica.'],
        ['Radial', 'Perpendicular a las fibras de colágeno. Altera el reparto de cargas; reparación compleja.'],
        ['Horizontal', 'Paralela a la superficie. Frecuente en la degenerativa; difícil de reparar.'],
        ['Compleja / degenerativa', 'Varios planos; se asocia a condropatía. Tratamiento conservador o meniscectomía parcial.'],
        ['De la raíz meniscal', 'Cinco tipos según la morfología: parcial estable, radial completa a <9 mm de la inserción, asa de cubo con desinserción, oblicua o longitudinal compleja con desinserción y avulsión ósea.']
      ] },
      { titulo: 'Cicatrización meniscal según la zona', cab: ['Zona', 'Vascularización', 'Cicatrización', 'Tiempo'], filas: [
        ['Roja (periférica)', 'Vascularizada', 'Alta', '6-12 semanas'],
        ['Rojo-blanca', 'Parcial', 'Moderada', '12-20 semanas'],
        ['Blanca (central)', 'Avascular', 'Baja', 'Dudosa o irreparable'],
        ['Sutura', 'Reinserción tisular', 'Buena si es periférica', '12-16 semanas con restricción de rango']
      ] },
      { titulo: 'Funciones del menisco', kv: [
        ['Carga', 'Reparte el 40 % de la carga en extensión y el 60 % en flexión.'],
        ['Amortiguación', 'Absorbe impactos.'],
        ['Estabilidad', 'Estabiliza la articulación y aporta propiocepción.'],
        ['Nutrición', 'Ayuda a nutrir el cartílago articular.']
      ] },
      { titulo: 'Movimientos de la rodilla', kv: [
        ['Flexión', '120-150°.'],
        ['Extensión', 'Hasta 0° (5-10° de hiperextensión fisiológica).'],
        ['Rotación', 'Con la rodilla flexionada: rotación externa 30-40° e interna ~10°.']
      ] }
    ]
  };
  KB.estructuras = KB.estructuras.map(function (s) { return s.id === 'rodilla' ? lesion : s; });

  /* ---------- SESIONES POR FASE ---------- */
  KB.plantillas.rodilla = {
    1: [{ k: 'A', n: 'Aguda', ej: ['rod-heelprop', 'rod-quadset', 'rod-nmes', 'rod-slr', 'rod-flexion', 'rod-prensa60', 'rod-abd', 'rod-marcha', 'rod-bici', 'no-afectadas'] }],
    2: [{ k: 'A', n: 'Fuerza en cadena cerrada', ej: ['rod-bici', 'rod-spanish', 'rod-prensa70', 'rod-split', 'rod-gemelo', 'rod-equilibrio', 'rod-plancha'] },
        { k: 'B', n: 'Cadena abierta y posterior', ej: ['rod-bici', 'rod-quadset', 'rod-extcca', 'rod-rfess', 'rod-rdl', 'rod-bridge', 'rod-abd', 'rod-stepup', 'lado-sano'] }],
    3: [{ k: 'A', n: 'Aterrizajes y fuerza', ej: ['rod-pogos', 'rod-stepoff', 'rod-latstepoff', 'rod-aterrizaje', 'rod-spanish', 'rod-prensa70', 'rod-rfess', 'rod-extcca'] },
        { k: 'B', n: 'Agilidad y sensoriomotor', ej: ['rod-shuffle', 'rod-braking', 'rod-pivote90', 'rod-dualtask', 'rod-equilibrio', 'rod-birddog', 'rod-pallof', 'rod-carrera', 'rod-bici'] }],
    4: [{ k: 'D1', n: 'Velocidad y cambios de dirección', ej: ['rod-carrera', 'sprint', 'rod-cod', 'rod-pivote180', 'rod-braking'] },
        { k: 'D2', n: 'Fuerza y pliometría', ej: ['rod-plio', 'rod-pogos', 'rod-rfess', 'rod-extcca', 'rod-rdl'] },
        { k: 'D3', n: 'Fútbol y prevención', ej: ['rod-preventivo', 'rod-dualtask', 'tecnica', 'rod-contacto', 'situaciones'] }]
  };

  /* ---------- FUENTES ---------- */
  KB.fuentes = KB.fuentes.concat([
    { id: 'tema4', tipo: 'apuntes de clase', anio: 2026, estructura: 'rodilla', estado: 'procesada',
      cita: 'Carballeira, E. (2026). Lesiones ligamentosas y meniscales: readaptación del LCA y meniscos [Apuntes de clase, Tema 4, Módulo II]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Marco para readaptar el LCA y los meniscos: anatomía y función, epidemiología y mecanismos, ligamentización del injerto y cicatrización meniscal, cuatro fases tras la cirugía con criterios de progresión, ejercicios con su dosis, herramientas (BFR, NMES, dinamometría, cuestionarios) y prevención de la recidiva. Incluye un caso real de LCA + menisco externo en un deportista de élite.',
      hallazgos: ['El LCA es el 70-80 % de las roturas ligamentosas de rodilla; el riesgo de recidiva se multiplica por 3-5 y la incidencia en mujeres por 2-3.', 'El 50-70 % de las roturas ocurre en los últimos 15 minutos del partido.', 'Ligamentización en cuatro etapas: necrosis (0-4 semanas), revascularización (4-12), remodelación (3-12 meses) y maduración (12-24 meses).', 'Criterios de alta: LSI de fuerza >90 % (élite 100 %), hop tests >95 %, pivote y cambios de dirección libres, ACL-RSI y TSK ≤18, mínimo 9 meses.', 'Un programa neuromuscular ≥2 veces por semana y ≥15 minutos reduce la recidiva del LCA un 50-80 %.'],
      aplicacion: 'Fases, criterios, ejercicios, cicatrización, coadyuvantes y prevención de la rodilla.' },
    { id: 'tema3', tipo: 'apuntes de clase', anio: 2026, estructura: 'rodilla', estado: 'procesada',
      cita: 'García Hernández-Abad, L. (2026). La articulación de la rodilla: anatomía, biomecánica y artrocinemática [Apuntes de clase, Tema 3, Módulo I]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Anatomía de la rodilla (fémur, tibia, rótula, meniscos, ligamentos cruzados y colaterales, cápsula), lesiones frecuentes (fracturas, roturas meniscales, LCA, LCP, tríada de O\'Donoghue, síndrome de la banda iliotibial), hop tests de vuelta al deporte y musculatura del muslo.',
      hallazgos: ['Meniscos de fibrocartílago, sin vasos ni nervios en su mayor parte; el interno en forma de C y el externo en forma de O.', 'El 70 % de las roturas del LCA son sin contacto: frenada, cambio de dirección, rotación interna de la tibia y valgo.', 'Hop tests: simple, triple, cruzado y cronometrado de 6 m.', 'Nota: en los apuntes aparece que el LCA evita la traslación posterior de la tibia; es al revés (el LCA frena la anterior y el LCP la posterior). En la web figura lo correcto.'],
      aplicacion: 'Anatomía, tipos de lesión, clasificación meniscal y hop tests.' },
    { id: 'aspetar', tipo: 'artículo', anio: 2023, estructura: 'rodilla', estado: 'procesada',
      cita: 'Kotsifaki, R., Korakakis, V., King, E., Barbosa, O., Maree, D., Pantouveris, M., Bjerregaard, A., Luomajoki, J., Wilhelmsen, J., y Whiteley, R. (2023). Aspetar clinical practice guideline on rehabilitation after anterior cruciate ligament reconstruction. British Journal of Sports Medicine. https://doi.org/10.1136/bjsports-2022-106158',
      resumen: 'Guía de práctica clínica (AGREE II y GRADE) sobre la rehabilitación tras la reconstrucción del LCA. La certeza de la evidencia es baja o muy baja en la mayoría de componentes, pero las recomendaciones tienen un amplio acuerdo de expertos.',
      hallazgos: ['Cadena abierta de 90° a 45° desde la 4.ª semana; combinar cadena abierta y cerrada mejora la fuerza y adelanta la vuelta sin aumentar la laxitud.', 'Excéntrico de cuádriceps entre 20° y 60° desde la 3.ª semana.', 'NMES temprana, BFR si no se tolera carga alta, crioterapia y terapia acuática desde la 3.ª-4.ª semana; no se recomiendan la movilización pasiva continua ni la plataforma vibratoria.', 'Criterios para volver a correr y para el alta, con 100 % de simetría isocinética en deportes de pivote.', 'Solo el 65 % vuelve a su nivel previo y el 55 % a la competición.'],
      aplicacion: 'Criterios de las fases 3 y 4, cadena abierta, coadyuvantes y vuelta a correr.' },
    { id: 'melbourne', tipo: 'libro', anio: null, estructura: 'rodilla', estado: 'procesada',
      cita: 'Cooper, R., y Hughes, M. (s. f.). Melbourne ACL Rehabilitation Guide 2.0.',
      resumen: 'Guía práctica en seis fases (preoperatoria, recuperación de la cirugía, fuerza y control neuromuscular, carrera-agilidad-aterrizajes, vuelta al deporte y prevención) con tres objetivos y tests medibles en cada fase, y la Melbourne Return to Sport Score (MRSS 2.0).',
      hallazgos: ['Preoperatoria: sin derrame, rango completo y 90 % de fuerza de cuádriceps e isquiosurales respecto al otro lado.', 'Fase 1: extensión completa, derrame leve y cuádriceps activo (lag 0-5°).', 'Fase 2: sentadilla unipodal «buena», puente unipodal, elevación de talones y plancha lateral >85 % del otro lado; prensa unilateral 1,5 × peso corporal.', 'Fase 3: hop tests, Star Excursion y side hop >95 %; prensa 1,8 × peso corporal.', 'Vuelta al deporte: mínimo 9 meses, MRSS >95, ACL-RSI e IKDC favorables y programa preventivo ≥15 minutos antes de cada sesión.'],
      aplicacion: 'Tests de cada fase, criterios de fuerza en prensa, hop tests y prevención.' },
    { id: 'buckthorpe-temprana', tipo: 'artículo', anio: 2023, estructura: 'rodilla', estado: 'procesada',
      cita: 'Buckthorpe, M., Gokeler, A., Herrington, L., Hughes, M., Grassi, A., et al. (2023). Optimising the early-stage rehabilitation process post-ACL reconstruction. Sports Medicine. https://doi.org/10.1007/s40279-023-01934-w',
      resumen: 'Revisión sobre cómo optimizar la fase temprana tras la reconstrucción del LCA, base del resto de la readaptación.',
      hallazgos: ['Seis dimensiones: dolor y derrame, rango, inhibición artrogénica y fuerza, calidad de movimiento en la vida diaria, factores psicosociales y mantenimiento de la condición física.', 'Déficits de extensores del 40-60 % a las 4-6 semanas; objetivo de LSI >60 % (isométrico a 60° o 90°) para pasar a la fase media.', 'Un tercio de los deportistas jóvenes se relesiona en los 2 años siguientes al regreso.'],
      aplicacion: 'Objetivos de la fase 1 y umbral de fuerza para pasar a la fase 2.' },
    { id: 'buckthorpe-media', tipo: 'artículo', anio: 2020, estructura: 'rodilla', estado: 'procesada',
      cita: 'Buckthorpe, M., y Della Villa, F. (2020). Optimising the «mid-stage» training and testing process after ACL reconstruction. Sports Medicine, 50, 657-678. https://doi.org/10.1007/s40279-019-01222-6',
      resumen: 'Fase media de la readaptación: fuerza muscular (rodilla, tríceps sural, complejo lumbopélvico y cadena cerrada), patrones básicos de movimiento y reacondicionamiento físico.',
      hallazgos: ['LSI >80 % de extensores y flexores (isocinético) y cociente flexores/extensores >0,60 antes de la deceleración, los aterrizajes y la pliometría.', 'Hay que entrenar el lado sano: si se desentrena, el LSI se alcanza antes con poca fuerza absoluta.', 'El 35-45 % de los competidores no vuelve a competir y casi un 30 % de los jóvenes se relesiona.'],
      aplicacion: 'Criterios de paso a la fase 3 y trabajo del lado sano.' },
    { id: 'buckthorpe-movimiento', tipo: 'artículo', anio: 2021, estructura: 'rodilla', estado: 'procesada',
      cita: 'Buckthorpe, M. (2021). Recommendations for movement re-training after ACL reconstruction. Sports Medicine, 51, 1601-1618. https://doi.org/10.1007/s40279-021-01454-5',
      resumen: 'Cómo reentrenar la calidad del movimiento antes de volver al deporte.',
      hallazgos: ['Las alteraciones del movimiento al volver se asocian a peores resultados.', 'Tres etapas: factores neuromusculares, biomecánicos y sensoriomotores; reaprendizaje progresivo de tareas; y entrenamiento final en el campo con demandas reales.', 'Usar análisis cualitativo del movimiento para pasar de ejercicio, de etapa y al alta.'],
      aplicacion: 'Progresión de los ejercicios de las fases 3 y 4 y tareas dual-task.' },
    { id: 'buckthorpe-plio', tipo: 'artículo', anio: 2021, estructura: 'rodilla', estado: 'procesada',
      cita: 'Buckthorpe, M., y Della Villa, F. (2021). Recommendations for plyometric training after ACL reconstruction: A clinical commentary. International Journal of Sports Physical Therapy, 16(3). https://doi.org/10.26603/001c.23549',
      resumen: 'Programa de pliometría en cuatro etapas alineado con la readaptación por criterios.',
      hallazgos: ['Etapa 1 (fase media): baja intensidad, contactos largos (>1-2 s) y fuerzas <2 veces el peso corporal por pierna.', 'Etapa 2: requiere buena sentadilla unipodal, carga unilateral >1,25 veces el peso corporal, LSI de extensores >80 % y buena carrera en cinta.', 'Etapas 3 y 4: trabajo unilateral, reactivo y en el campo hasta la vuelta al deporte.'],
      aplicacion: 'Progresión de la pliometría en las fases 3 y 4.' },
    { id: 'fontanet', tipo: 'artículo', anio: 2025, estructura: 'rodilla', estado: 'procesada',
      cita: 'Fontanet, R., Donat, R., y Carballeira, E. (2025). Blood flow restriction training prior to and after anterior cruciate ligament reconstruction: A scoping review. Journal of Functional Morphology and Kinesiology, 10, 450. https://doi.org/10.3390/jfmk10040450',
      resumen: 'Revisión de alcance de 15 ensayos (417 pacientes) que comparan el entrenamiento con restricción del flujo sanguíneo con el entrenamiento sin restricción, antes y después de la reconstrucción del LCA.',
      hallazgos: ['Antes de la cirugía, el BFR aumentó la fuerza y la resistencia y mejoró marcadores de angiogénesis frente a la carga baja sola.', 'Después de la cirugía mejoró el tamaño y la fuerza muscular, las medidas funcionales, la composición corporal, el flujo y la percepción subjetiva.', 'Protocolos habituales: 4 series de 30-15-15-15 repeticiones al 20-40 % 1RM con presiones del 40-80 % de la oclusión.'],
      aplicacion: 'BFR en la prehabilitación y en las fases 1 y 2.' },
    { id: 'perry', tipo: 'artículo', anio: 2022, estructura: 'rodilla', estado: 'procesada',
      cita: 'Perry, A., DeFroda, S., Leporace, G., Metsavaht, L., Coxe, C. R., Bierman, A. M., y Chahla, J. (2022). ACL rehabilitation: How can we lessen injury rates? Operative Techniques in Sports Medicine, 30, 150892.',
      resumen: 'Revisión de protocolos y modalidades de la rehabilitación del LCA orientada a reducir nuevas lesiones.',
      hallazgos: ['Incidencia de rotura del LCA de 36-69 por 100.000 personas y año, mayor en mujeres y con pico a los 14-18 años en ellas y a los 19-25 en ellos.', 'La prehabilitación mejora los resultados clínicos.', 'Los programas en casa pueden dar buenos resultados frente a la fisioterapia presencial.', 'Las rodilleras postoperatorias no muestran beneficio clínico claro.', 'El fortalecimiento del cuádriceps y la recuperación del rango completo son el centro de la rehabilitación.'],
      aplicacion: 'Prehabilitación, modalidades y prevención de nuevas lesiones.' }
  ]);
})();
