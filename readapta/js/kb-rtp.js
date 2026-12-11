/* Vuelta al deporte (tema 5, Módulo II): rehabilitación en el campo, criterios de alta, StARRT y fuerza/potencia final.
   Transversal: añade tests, criterios comunes de la fase 4 (KB.criteriosVuelta), ejercicios de campo y el panel KB.vuelta. */
(function () {
  var R = ['rodilla'];

  /* ---------- TESTS ---------- */
  KB.tests = KB.tests.concat([
    { id: 'campo', n: 'Etapa de la rehabilitación en el campo', tipo: 'sel',
      op: ['1 · lineal', '2 · multidireccional', '3 · técnica y reacción', '4 · movimientos del fútbol', '5 · simulación del entrenamiento', 'completada'],
      ayuda: 'Pasar de etapa sin dolor ni derrame y con buena progresión. Dolor >2/10, más derrame o progresión insatisfactoria: volver a la etapa anterior (Buckthorpe et al., 2019).' },
    { id: 'intensidadEq', n: 'Intensidad y volumen respecto a un entrenamiento normal del equipo', u: '%', tipo: 'num', min: 0, max: 150,
      ayuda: 'Para volver a entrenar con el equipo: al menos el 90 % de la intensidad y del volumen de un entrenamiento normal.' },
    { id: 'cargaCronica', n: 'Carga crónica (28 días) respecto a la previa a la lesión', u: '%', tipo: 'num', min: 0, max: 150,
      ayuda: 'Al menos el 70 % en todas las métricas clave antes de entrenar con el equipo. Sin GPS: tareas estandarizadas con distancias conocidas + RPE de la sesión × minutos y frecuencia cardiaca.' },
    { id: 'acwr', n: 'Ratio agudo:crónico (carga de 7 días / media de 28 días)', u: '', tipo: 'num', min: 0, max: 3,
      ayuda: 'Mantener por debajo de 1,5 en la etapa final. No sirve en las primeras ~4 semanas en el campo (la carga crónica parte de cero). Orientativo: la relación ACWR-lesión está discutida.' },
    { id: 'semanaEq', n: 'Semanas completas entrenando con el equipo', u: 'semanas', tipo: 'num', min: 0, max: 20,
      ayuda: 'Regla práctica del deporte profesional: declararlo disponible para jugar tras una semana entera de entrenamiento con el equipo (Joyce y Lewindon, cap. 18).' },
    { id: 'tTest', n: 'T-test de agilidad', u: 's', tipo: 'num', min: 5, max: 20, e: R,
      ayuda: '10 m adelante, 5 m lateral a la derecha, 10 m lateral a la izquierda, 5 m lateral a la derecha y 10 m hacia atrás. 3 intentos a máxima velocidad; vale la media. Criterio <11 s (Kyritsis et al., 2016).' },
    { id: 'ratioIQ', n: 'Ratio isquios/cuádriceps de la pierna operada (isocinético 60°/s)', u: '%', tipo: 'num', min: 0, max: 150, e: R,
      ayuda: 'Objetivo >60 % (Buckthorpe, 2019). Un ratio más bajo se asoció a más rerroturas del injerto (Kyritsis et al., 2016).' },
    { id: 'lsiRfd', n: 'LSI de la RFD (isométrico explosivo)', u: '%', tipo: 'num', min: 0, max: 150, e: R,
      ayuda: 'Fuerza a los 100 y 200 ms del inicio, en extensores y flexores de rodilla y en prensa o sentadilla isométrica. Criterio >90 %. Sin plataforma: RSI (tiempo de vuelo / tiempo de contacto) del drop jump unipodal, con salto máximo.' },
    { id: 'aclRsi6', n: 'ACL-RSI corto (6 ítems)', u: '/100', tipo: 'num', min: 0, max: 100, e: R,
      ayuda: 'Cada ítem de 0 a 100 y se hace la media: 1) confianza en rendir a tu nivel previo; 2) probabilidad de volver a lesionarte (100 = nada probable); 3) nervios al jugar (100 = ninguno); 4) confianza en jugar sin pensar en la rodilla; 5) frustración por tener que pensar en la rodilla (100 = ninguna); 6) miedo a volver a lesionarte (100 = ninguno). A los 6 meses: ≥60 predice volver al nivel previo y ≤39, no volver (Webster y Feller, 2018).' }
  ]);

  /* ---------- CRITERIOS COMUNES DE LA FASE 4 (se suman a los de cada estructura) ---------- */
  KB.criteriosVuelta = [
    { id: 'v-campo', t: 'Rehabilitación en el campo completada por etapas, sin dolor >2/10 ni derrame', test: 'campo', ok: function (e) { return e.campo ? e.campo === 'completada' : null; }, fuente: 'buckthorpe-campo' },
    { id: 'v-carga', t: 'Aguanta ≥90 % de la intensidad de un entrenamiento normal y tiene ≥70 % de su carga crónica previa', test: 'cargaCronica', ok: function (e) { return e.intensidadEq != null && e.cargaCronica != null ? e.intensidadEq >= 90 && e.cargaCronica >= 70 : null; }, fuente: 'buckthorpe-campo' },
    { id: 'v-acwr', t: 'Ratio agudo:crónico <1,5 en la última semana', test: 'acwr', ok: function (e) { return e.acwr != null ? e.acwr < 1.5 : null; }, fuente: 'buckthorpe-tardia' },
    { id: 'v-semana', t: 'Una semana entera entrenando con el equipo antes de jugar', test: 'semanaEq', ok: function (e) { return e.semanaEq != null ? e.semanaEq >= 1 : null; }, fuente: 'joyce-rtp' },
    { id: 'v-starrt', t: 'Decisión compartida (StARRT): el riesgo del tejido con la carga prevista queda por debajo del riesgo que se acepta', test: null, fuente: 'shrier' },
    { id: 'r-ttest', e: R, t: 'T-test de agilidad <11 s', test: 'tTest', ok: function (e) { return e.tTest != null ? e.tTest < 11 : null; }, fuente: 'kyritsis' },
    { id: 'r-iq', e: R, t: 'Ratio isquios/cuádriceps >60 % en la pierna operada', test: 'ratioIQ', ok: function (e) { return e.ratioIQ != null ? e.ratioIQ > 60 : null; }, fuente: 'buckthorpe-tardia' },
    { id: 'r-rfd', e: R, t: 'LSI de la RFD >90 %', test: 'lsiRfd', ok: function (e) { return e.lsiRfd != null ? e.lsiRfd > 90 : null; }, fuente: 'buckthorpe-tardia' }
  ];

  /* ---------- EJERCICIOS ---------- */
  KB.ejercicios = KB.ejercicios.concat([
    { id: 'campo', n: 'Rehabilitación en el campo por etapas', b: 'futbol', a: 'cea', f: [4], e: ['*'], fuente: 'buckthorpe-campo',
      rx: { 4: { s: 1, r: "30-60'", rpe: [5, 8], x: '3-5 sesiones por etapa (4-6 en las etapas 4-5). 1 lineal → 2 multidireccional preplanificado → 3 técnica y reacción → 4 movimientos del fútbol (85-90 % del equipo) → 5 simulación del entrenamiento. Cargas por etapa en «Fases y criterios»' } },
      cues: ['Calidad antes que cantidad: sesiones cortas al principio', 'De preplanificado a reactivo, de lento a máxima velocidad', 'Las métricas se consiguen dentro de tareas de fútbol, no con carrera añadida al final (salvo el sprint)'],
      caut: 'Dolor >2/10, más derrame o progresión insatisfactoria: volver a la etapa anterior.' },
    { id: 'polea-iso', n: 'Polea isoinercial: del caos controlado al caos alto', b: 'con', a: 'exc', f: [3, 4], e: ['*'], fuente: 'tema5',
      rx: { 3: { s: 3, r: '6-8', x: 'Orientativo (las diapositivas no dan dosis). Caos controlado: estático en los 3 planos (sentadilla, antiflexión lateral, chop/lift), base fija, velocidad controlada, muchas repeticiones' },
            4: { s: 3, r: '6-8', x: 'Orientativo. Caos moderado (desplazamiento adelante, lateral y con rotación, base inestable) → caos alto (estímulos aleatorios, plataformas móviles, frenar/acelerar/redirigir, resistencias inesperadas)' } },
      cues: ['Inercia baja y velocidad alta: potencia', 'Inercia media: técnica (lento), fuerza o sobrecarga (rápido)', 'Inercia alta: fuerza y sobrecarga excéntrica', 'Antes de reaccionar, saber posicionarse'] },
    { id: 'iso-explosivo', n: 'Isométricos explosivos (RFD)', b: 'vel', a: 'iso', f: [4], e: R, fuente: 'maestroni',
      rx: { 4: { s: 4, r: '10 contracciones', x: 'Lo más rápido y fuerte posible, ~1 s cada una; en extensión de rodilla, curl o sentadilla isométrica' } },
      cues: ['La RFD (0-100 ms) apenas mejora con el 8-12RM al 70 %: necesita intención explosiva, balísticos, pliometría o cargas <5RM'] },
    { id: 'exc-supra', n: 'Sentadilla unipodal excéntrica en cajón supramáxima', b: 'exc', a: 'exc', f: [4], e: R, fuente: 'maestroni',
      rx: { 4: { s: 4, r: '3-6', rpe: [8, 9], x: '110-120 % del 1RM unilateral: subir con las dos piernas y bajar solo con la operada' } },
      caut: 'Solo con la fuerza máxima ya cerca de valores normales y sin derrame.' },
    { id: 'contraste', n: 'Contraste: peso muerto hexagonal + triple salto', b: 'vel', a: 'cea', f: [4], e: R, fuente: 'maestroni',
      rx: { 4: { s: 4, r: '4RM + 1 triple salto', x: 'Descanso completo entre series; aterrizaje controlado del triple salto' } } }
  ]);

  /* rehabilitación en el campo en la sesión de fútbol de la fase 4 de todas las estructuras con plantilla */
  Object.keys(KB.plantillas).forEach(function (sid) {
    var f4 = KB.plantillas[sid][4] || [], ses = f4[f4.length - 1];
    if (ses && ses.ej.indexOf('campo') < 0) ses.ej.unshift('campo');
  });
  if (KB.plantillas.rodilla && KB.plantillas.rodilla[4]) {
    KB.plantillas.rodilla[4][1].ej = KB.plantillas.rodilla[4][1].ej.concat(['iso-explosivo', 'contraste']);
  }

  /* ---------- PANEL «VUELTA AL DEPORTE» (pestaña Fases y criterios de todas las estructuras) ---------- */
  KB.vuelta = [
    { titulo: 'Rehabilitación en el campo: 5 etapas (Buckthorpe et al., 2019)', ancho: true,
      cab: ['Etapa', 'Qué se trabaja', 'Sesiones', 'Pico km/h', 'Distancia (m)', 'HSR (m)', 'Sprint (m)', 'Acel.+decel. (m)', 'FC 70-85 % (min)', 'FC >85 % (min)'],
      filas: [
        ['1 · Lineal', 'Carrera adelante y lateral a velocidad propia, aceleraciones y frenadas controladas; balón muy controlado (toques, voleas de pie)', '3-5', '17-21', '3000-4500', '0-100', '0', '0-55', '0-10', '0'],
        ['2 · Multidireccional', 'Cambios de dirección preplanificados de ángulo creciente, curvas, ochos; aceleración de 2 a 3,5 m/s²; técnica sencilla', '3-5', '22-25', '4000-5000', '100+', '50', '80+', '10-20', '0-5'],
        ['3 · Técnica y reacción', 'Programa técnico (pase corto → largo, control, centro, tiro) y cambios de dirección ante un estímulo; velocidad máxima', '3-5', '28+', '4000+', '200-400', '100', '100-200', '30', '15'],
        ['4 · Movimientos del fútbol', '1c1 y 2c1 sin contacto o contacto ligero, perturbaciones, tareas con y sin fatiga; 85-90 % de la intensidad del equipo', '4-6', '30+', '4500+', '500', '150+', '>250', '20-30', '15-20'],
        ['5 · Simulación', 'Calentamiento y técnica con el equipo, posesiones 1c1 y 2c2, contacto a la intensidad necesaria', '4-6', '30+', '4500+', '400-800', '100-300', '>300', '20-30', '20+']
      ],
      nota: 'Cifras de futbolistas de élite tras LCA: HSR = 20-25 km/h, sprint >25 km/h, aceleración/deceleración >±3 m/s². En Juvenil o Regional, úsalas como referencia relativa a su propio GPS o a sus compañeros (orientativo).' },
    { titulo: 'Entrar, retroceder y salir',
      kv: [
        ['Entrar en la etapa 1', 'Sin dolor ni derrame, sin inestabilidad, laxitud negativa, rango simétrico, LSI de flexores y extensores >80 %, correr 10 min a 8 km/h con buena mecánica y buena calidad en sentadilla, zancada y bisagra.'],
        ['Entrar en la etapa 3', 'Sin dolor ni derrame, LSI >90 % y movimiento óptimo en tareas preplanificadas.'],
        ['Retroceder', 'Dolor >2/10, más derrame o progresión insatisfactoria: vuelve a la etapa anterior.'],
        ['Volver a entrenar con el equipo', '≥90 % de la intensidad y del volumen de un entrenamiento normal y ≥70 % de su carga crónica previa en todas las métricas. ACWR <1,5 en la última semana.'],
        ['Sin GPS', 'Estandarizar las tareas (distancias y repeticiones conocidas) y medir RPE de la sesión y frecuencia cardiaca.'],
        ['Semana tipo final', 'Lun calidad (técnica, movimiento, velocidad) + potencia · Mar cantidad (volumen, acondicionamiento) + fuerza · Mié recuperación (aeróbico sin impacto, tren superior) · Jue calidad · Vie cantidad · Sáb recuperación · Dom libre.']
      ] },
    { titulo: 'Batería final antes de entrenar con el equipo (LCA, Buckthorpe, 2019)',
      li: [
        'Fuerza aislada: LSI 100 % en cuádriceps e isquios; ratio flexor:extensor >0,60.',
        'RFD isométrica de flexores y extensores LSI >90 %; prensa o sentadilla isométrica: RFD LSI >90 % y pico de fuerza LSI >95 %.',
        'Prensa: 2 × peso corporal en 8RM con LSI 100 %.',
        'CMJ, drop jump y hops: LSI >95 %.',
        'Calidad de movimiento en drop jump, hops y cambios de dirección planificados y no planificados, sin fatiga y con fatiga (p. ej., LESS).',
        'Acondicionamiento: umbrales a 2 y 4 mmol/L por encima de 11 y 13,5 km/h (profesionales) o Yo-Yo intermitente; velocidad en 30 m y cambio de dirección (505 o T-test).',
        'Carga: progresión con GPS y ACWR <1,5 en cada variable la última semana, al 90 % de una semana normal del equipo.'
      ] },
    { titulo: 'Los 6 criterios de Kyritsis (LCA)',
      li: [
        'Déficit de cuádriceps <10 % en isocinético a 60°/s.',
        'LSI >90 % en salto simple, triple y triple cruzado.',
        'T-test de agilidad <11 s.',
        'Rehabilitación específica en el campo completada.',
        'En 158 profesionales, quien volvió sin cumplir los 6 tuvo 4 veces más riesgo de rerrotura (33 % frente a 10 %); el 65 % de las rerroturas fue en los 6 primeros meses tras volver.',
        'Pero 12 de los 26 que se rompieron sí cumplían todo: pasar los tests no garantiza nada. Las baterías clásicas son cerradas y predecibles; evaluar también en el campo, con fatiga y decisiones (Welling, 2024).'
      ] },
    { titulo: 'StARRT: cómo decidir la vuelta (Shrier, 2015)',
      kv: [
        ['1 · Salud del tejido', 'Síntomas, signos y pruebas: cuánta carga aguanta hoy el tejido.'],
        ['2 · Estrés sobre el tejido', 'La actividad prevista (frecuencia, intensidad, tiempo, tipo y puesto), la capacidad de protegerse (fuerza, resistencia, propiocepción, protecciones) y el estado psicológico (el miedo cambia cómo juega).'],
        ['3 · Tolerancia al riesgo', 'El contexto la sube o la baja: partido decisivo, edad, consecuencias de no jugar.'],
        ['Regla', 'Vuelve si el riesgo estimado queda por debajo del que se acepta. Con varios riesgos (recaída, artrosis), manda la actividad más restrictiva. Tras un LCA, tolerancia lo más baja posible (Buckthorpe, 2019).']
      ] },
    { titulo: 'Fuerza y potencia antes de volver',
      li: [
        'La mayoría de protocolos tras LCA se quedan en el 60-80 % del 1RM (resistencia e hipertrofia) y no llegan a fuerza (>80 %) ni a potencia (Nichols et al., 2021).',
        'Con LSI de fuerza del 80-90 %, añadir isométricos explosivos, balísticos, pliometría y fuerza pesada (<5RM) junto a fuerza excéntrica de 5-8RM: la RFD puede seguir un 30 % por debajo a los 6 meses con la fuerza máxima ya al 97 % (Buckthorpe, 2019).',
        'Progresión de cuádriceps (Maestroni et al., 2019): isométrico en extensión 5 × 45 s a 60° (>80 %) → extensión hasta el fallo × 5 series → búlgara 2-6 × 3-6 al 85-93 % 1RM → sentadilla unipodal excéntrica en cajón 2-6 × 3-6 al 110-120 % → contraste peso muerto hexagonal 4RM + triple salto × 4.',
        'Pliometría (Maestroni et al., 2019): caídas con aterrizaje 8 × 6 → pogos 8 × 8 contactos → comba 5 × 15 → drop jump 3 × 5 desde 30 cm.',
        'Los futbolistas no recuperan del todo el VO2max a los 6 meses del LCA: programar el acondicionamiento durante toda la readaptación (Buckthorpe, 2019).'
      ] },
    { titulo: 'Rehabilitar para rendir',
      li: [
        'Criterios, no fechas. El preparador físico entra pronto y el entrenador participa en todo el proceso, no solo al final (Joyce y Lewindon, cap. 18).',
        'La referencia son los datos previos del propio jugador (GPS, tests): comparar con el lado sano no basta si la lesión vino por falta de fuerza o de resistencia a la fatiga.',
        'Test final en el campo: un tramo de partido con sus distancias, velocidades y frecuencia cardiaca, y el entrenador mirando la técnica cuando llega la fatiga.',
        'Tras volver, controlar la carga: la lesión previa es el mayor factor de riesgo. En el fútbol, de 10 a 13 km por partido, 150-250 acciones intensas y FC media del 85 % de la máxima (Buckthorpe, 2019).',
        'En la Champions, del alta al primer partido tras un LCA pasaron 23 días de media y el 4 % se rompió antes de jugar: dar tiempo a la vuelta al equipo (Buckthorpe et al., 2019).'
      ] },
    { titulo: 'Poleas isoinerciales (diapositivas del tema 5)',
      kv: [
        ['Inercia y velocidad', 'Inercia baja + velocidad alta: potencia (o calentamiento si es lenta). Inercia media: técnica (lento), fuerza (medio) y sobrecarga (rápido). Inercia alta: fuerza y sobrecarga.'],
        ['Caos controlado', 'Estático en los 3 planos (sentadilla, antiflexión lateral, chop/lift), base fija, velocidad controlada, muchas repeticiones: aprender a colocarse.'],
        ['Caos moderado', 'Desplazamientos adelante, lateral y con rotación, base inestable, variabilidad controlada.'],
        ['Caos alto', 'Impredecible: plataformas móviles, estímulos aleatorios, frenar/acelerar/redirigir, resistencias inesperadas e interacción con otra persona.']
      ] }
  ];

  /* ---------- FUENTES ---------- */
  KB.fuentes = KB.fuentes.concat([
    { id: 'tema5', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'Universidad de La Laguna. (2026). Poleas isoinerciales en el return to play [Diapositivas de clase, Tema 5, Módulo II]. Prevención de Lesiones y Readaptación al Ejercicio Físico.',
      resumen: 'Uso de la polea isoinercial en la vuelta al deporte: magnitud de la carga según la inercia y la velocidad, y progresión de la variabilidad del caos controlado al caos alto.',
      hallazgos: ['La fuerza sin contexto no basta: progresar de tareas estables a impredecibles.', 'Inercia baja para potencia, media para técnica y fuerza, alta para sobrecarga.'],
      aplicacion: 'Ejercicio de polea isoinercial de las fases 3 y 4.' },
    { id: 'buckthorpe-campo', tipo: 'artículo', anio: 2019, estructura: '*', estado: 'procesada',
      cita: 'Buckthorpe, M., Della Villa, F., Della Villa, S., y Roi, G. S. (2019). On-field rehabilitation part 2: A 5-stage program for the soccer player focused on linear movements, multidirectional movements, soccer-specific skills, soccer-specific movements, and modified practice. Journal of Orthopaedic & Sports Physical Therapy, 49(8), 570-575. https://doi.org/10.2519/jospt.2019.8952',
      resumen: 'Programa de rehabilitación en el campo en 5 etapas para el futbolista tras LCA, con criterios de entrada y cargas GPS por etapa.',
      hallazgos: ['Entrar al campo: LSI >80 %, sin dolor ni derrame y 10 min a 8 km/h con buena mecánica.', 'Dolor >2/10, más derrame o mala progresión: volver a la etapa anterior.', 'Al equipo con ≥90 % de la intensidad de un entrenamiento y ≥70 % de la carga crónica previa.', '7 métricas: distancia, pico de velocidad, HSR >19,8 km/h, sprint >25 km/h, aceleraciones, deceleraciones y minutos por zonas de FC.'],
      aplicacion: 'Ejercicio «campo», tests de etapa y carga, criterios comunes de la fase 4 y tabla de etapas.' },
    { id: 'buckthorpe-campo1', tipo: 'artículo', anio: 2019, estructura: '*', estado: 'procesada',
      cita: 'Buckthorpe, M., Della Villa, F., Della Villa, S., y Roi, G. S. (2019). On-field rehabilitation part 1: 4 pillars of high-quality on-field rehabilitation are restoring movement quality, physical conditioning, restoring sport-specific skills, and progressively developing chronic training load. Journal of Orthopaedic & Sports Physical Therapy, 49(8), 565-569. https://doi.org/10.2519/jospt.2019.8954',
      resumen: 'Cuatro pilares de la rehabilitación en el campo: calidad de movimiento, condición física, habilidades del deporte y carga crónica progresiva.',
      hallazgos: ['La carga crónica (28 días) y la aguda de la primera semana con el equipo condicionan el riesgo.', 'En un partido, hasta 13 km cerca del umbral anaeróbico (80-90 % de la FC máxima).'],
      aplicacion: 'Marco de la rehabilitación en el campo (ya resumido en la parte 2).' },
    { id: 'buckthorpe-tardia', tipo: 'artículo', anio: 2019, estructura: 'rodilla', estado: 'procesada',
      cita: 'Buckthorpe, M. (2019). Optimising the late-stage rehabilitation and return-to-sport training and testing process after ACL reconstruction. Sports Medicine, 49, 1043-1058. https://doi.org/10.1007/s40279-019-01102-z',
      resumen: 'Revisión sobre la fase tardía tras LCA: potencia y RFD, calidad de movimiento reactiva, fatiga, carga crónica y perfil físico del deporte, con un modelo de 5 periodos y una batería de alta.',
      hallazgos: ['Déficit de RFD del 30 % a los 6 meses con fuerza máxima al 97 %.', 'Batería: LSI 100 % de fuerza, ratio I/C >0,60, RFD LSI >90 %, saltos LSI >95 %, prensa 2 × peso corporal.', 'ACWR <1,5 durante la vuelta, salvo las primeras semanas.', 'Pasar los criterios reduce la rerrotura, pero no la evita.'],
      aplicacion: 'Tests de RFD y ratio I/C, batería final, semana tipo y fuerza-potencia de la fase 4.' },
    { id: 'kyritsis', tipo: 'artículo', anio: 2016, estructura: 'rodilla', estado: 'procesada',
      cita: 'Kyritsis, P., Bahr, R., Landreau, P., Miladi, R., y Witvrouw, E. (2016). Likelihood of ACL graft rupture: Not meeting six clinical discharge criteria before return to sport is associated with a four times greater risk of rupture. British Journal of Sports Medicine, 50, 946-951. https://doi.org/10.1136/bjsports-2015-095908',
      resumen: 'Cohorte de 158 deportistas profesionales tras LCA: no cumplir 6 criterios de alta multiplicó por 4 el riesgo de rerrotura.',
      hallazgos: ['Criterios: déficit de cuádriceps <10 % a 60°/s, LSI >90 % en 3 hops, T-test <11 s y rehabilitación en el campo completada.', 'Rerrotura: 10 % de los dados de alta frente a 33 % de los que no cumplían.', 'Un ratio isquios/cuádriceps menor se asoció a más riesgo.'],
      aplicacion: 'T-test, ratio I/C y criterios de alta de la rodilla.' },
    { id: 'shrier', tipo: 'artículo', anio: 2015, estructura: '*', estado: 'procesada',
      cita: 'Shrier, I. (2015). Strategic Assessment of Risk and Risk Tolerance (StARRT) framework for return-to-play decision-making. British Journal of Sports Medicine. https://doi.org/10.1136/bjsports-2014-094569',
      resumen: 'Marco para decidir la vuelta: estimar el riesgo (salud del tejido + estrés sobre el tejido) y compararlo con la tolerancia al riesgo.',
      hallazgos: ['Si el riesgo supera la tolerancia, no vuelve a esa actividad.', 'La capacidad de protegerse y el estado psicológico modifican el estrés sobre el tejido.', 'Con varios riesgos, decide la actividad más restrictiva.'],
      aplicacion: 'Criterio de decisión compartida en la fase 4 de todas las estructuras.' },
    { id: 'webster-rsi', tipo: 'artículo', anio: 2018, estructura: 'rodilla', estado: 'procesada',
      cita: 'Webster, K. E., y Feller, J. A. (2018). Development and validation of a short version of the Anterior Cruciate Ligament Return to Sport After Injury (ACL-RSI) scale. Orthopaedic Journal of Sports Medicine, 6(4). https://doi.org/10.1177/2325967118763763',
      resumen: 'Versión de 6 ítems del ACL-RSI, igual de válida que la de 12 para predecir la vuelta al deporte.',
      hallazgos: ['A los 6 meses, ≥60 puntos predice volver al nivel previo a los 12 meses (especificidad 84 %).', '≤39 puntos predice no volver.'],
      aplicacion: 'Test ACL-RSI corto.' },
    { id: 'maestroni', tipo: 'artículo', anio: 2019, estructura: '*', estado: 'procesada',
      cita: 'Maestroni, L., Read, P., Bishop, C., y Turner, A. (2019). Strength and power training in rehabilitation: Underpinning principles and practical strategies to return athletes to high performance. Sports Medicine. https://doi.org/10.1007/s40279-019-01195-6',
      resumen: 'Tras una lesión quedan déficits de fuerza máxima, RFD y fuerza reactiva; propone progresiones de fuerza, potencia y pliometría para volver a rendir.',
      hallazgos: ['Isométrico de cuádriceps 5 × 45 s al 80 % si no se toleran las isotónicas (tendinopatía rotuliana).', 'Explosivos: 10 isométricos «rápido y fuerte» × 4.', 'Pliometría: caídas → pogos → comba → drop jump desde 30 cm.'],
      aplicacion: 'Ejercicios de RFD, excéntrico supramáximo y contraste de la rodilla.' },
    { id: 'nichols', tipo: 'revisión sistemática', anio: 2021, estructura: 'rodilla', estado: 'procesada',
      cita: 'Nichols, Z. W., O\'Brien, D., y White, S. G. (2021). Is resistance training intensity adequately prescribed to meet the demands of returning to sport following anterior cruciate ligament repair? A systematic review. BMJ Open Sport & Exercise Medicine, 7, e001144. https://doi.org/10.1136/bmjsem-2021-001144',
      resumen: 'La intensidad del entrenamiento de fuerza tras LCA varía del 5 % a más del 80 % del 1RM y casi nunca progresa a fuerza o potencia.',
      hallazgos: ['La mayoría trabaja al 60-80 % del 1RM (resistencia e hipertrofia).', 'Muchos pacientes no cumplen los criterios de vuelta.'],
      aplicacion: 'Recordatorio de llegar a >80 % del 1RM y a la potencia en la fase final.' },
    { id: 'welling', tipo: 'revisión narrativa', anio: 2024, estructura: 'rodilla', estado: 'procesada',
      cita: 'Welling, W. (2024). Return to sports after an ACL reconstruction in 2024 – A glass half full? A narrative review. Physical Therapy in Sport, 67, 141-148. https://doi.org/10.1016/j.ptsp.2024.05.001',
      resumen: 'Lecciones de 15 años sobre la vuelta tras LCA: las baterías de tests predicen mal la segunda lesión porque no reflejan el campo.',
      hallazgos: ['Solo el 55 % vuelve a competir y 1 de cada 5 se vuelve a lesionar.', 'Decidir por criterios y tiempo.', '«Si pasa en el campo, evalúalo en el campo»: con fatiga, rivales y decisiones.'],
      aplicacion: 'Límites de los criterios de alta en el panel de vuelta al deporte.' },
    { id: 'joyce-rtp', tipo: 'libro', anio: 2016, estructura: '*', estado: 'procesada',
      cita: 'Morriss, C., y Pask, P. (2016). Determining return to play. En D. Joyce y D. Lewindon (Eds.), Sports injury prevention and rehabilitation: Integrating medicine and science for performance solutions (cap. 18). Routledge.',
      resumen: 'Volver a rendir, no solo estar «médicamente apto»: datos previos, demandas del puesto, test de campo con GPS y frecuencia cardiaca, papel del entrenador y control de la carga tras volver.',
      hallazgos: ['Progresión por criterios, no por calendario.', 'Disponible para jugar tras una semana completa de entrenamiento.', 'El entrenador valora la técnica bajo fatiga.'],
      aplicacion: 'Criterio de una semana con el equipo y bloque «Rehabilitar para rendir».' }
  ]);
})();
