/* Evaluación funcional y modelo carga-capacidad (tema 1, Módulo II) + práctica 1 + guía FCB-Aspetar.
   Transversal: añade tests generales y el panel KB.carga (página «Carga y tests»). */
(function () {

  /* ---------- TESTS (para todas las estructuras) ---------- */
  KB.tests = KB.tests.concat([
    { id: 'ybalCS', n: 'Y-Balance: puntuación compuesta de la pierna lesionada', u: '%', tipo: 'num', min: 0, max: 150,
      ayuda: 'Longitud de la pierna = EIAS → maléolo medial. Apoyo monopodal en el centro; 3 intentos de práctica y 3 válidos por dirección (anterior, posteromedial, posterolateral); vale el mejor. Nulo si se mueve el pie de apoyo o se levanta el talón. CS = (A + PM + PL) / (3 × longitud) × 100. Alerta <89 % (orientativo, apuntes del tema 1).' },
    { id: 'ybalAsim', n: 'Y-Balance: diferencia entre piernas en el alcance anterior', u: 'cm', tipo: 'num', min: 0, max: 50,
      ayuda: 'Diferencia >4 cm en cualquier dirección = factor de riesgo en el miembro inferior (apuntes del tema 1; orientativo). El alcance anterior es muy sensible a la falta de flexión dorsal de tobillo.' },
    { id: 'cambioSemanal', n: 'Cambio de la carga semanal respecto a la semana anterior', u: '%', tipo: 'num', min: -100, max: 300,
      ayuda: 'Carga = RPE de la sesión × minutos (UA), sumada por semana. Subidas <10 % por semana (Gabbett, 2016). Orientativo: el dato sale de observaciones no publicadas en rugby.' }
  ]);

  /* ---------- PANEL «CARGA Y TESTS» ---------- */
  KB.carga = [
    { titulo: 'Para qué sirve evaluar', li: [
      'Ningún test de cribado predice con fiabilidad quién se va a lesionar (Bahr, 2016). Evalúa para encontrar déficits y decidir qué entrenar, no para predecir.',
      'La lesión previa es el mayor predictor de una nueva lesión (Meeuwisse et al., 2007). Tras cada lesión el riesgo sube: ×1,9 la 2.ª, ×2,2 la 3.ª y ×2,4 la 4.ª (Iatropoulos y Edouard, 2025; 165 atletas de atletismo).',
      'El riesgo cambia con el tiempo y con la exposición: busca combinaciones de factores, no un único predictor (Bittencourt et al., 2016).',
      'Tres momentos con la misma batería: inicial (pretemporada o tras la lesión), seguimiento (durante la readaptación) y retorno (criterios de alta).'
    ] },
    { titulo: 'Anamnesis mínima', kv: [
      ['Historial', 'Tipo y zona de las lesiones previas, número de episodios por zona y tiempo desde la última.'],
      ['Proceso', 'Tratamientos recibidos, adherencia y cómo se encuentra ahora (dolor 0-10).'],
      ['Contexto', 'Puesto en el campo y demandas del calendario competitivo.']
    ], nota: 'Sin este contexto los números de los tests no se pueden interpretar.' },
    { titulo: 'Batería básica de campo (práctica 1)', ancho: true,
      cab: ['Test', 'Protocolo', 'Qué mirar', 'Umbral'],
      filas: [
        ['Sentadilla con pica (OHS)', 'Pica sobre la cabeza, pies a la anchura de los hombros, 3-5 repeticiones con descenso completo. Vídeo frontal y lateral.', 'Talones, valgo de rodilla, flexión del tronco, brazos (tabla de errores).', 'Sin umbral: orienta qué test específico hacer después.'],
        ['Drop jump (recepción)', 'Cajón de 20-30 cm. Primero bipodal, luego monopodal. Al menos 3 repeticiones por condición, vídeo frontal y lateral. Consigna: «aterriza lo más suave posible, sin ruido».', 'Valgo (ausente/leve/moderado/severo), hundimiento de cadera, estabilización (<250 ms / 250-500 ms / >500 ms), rigidez con contacto muy corto, alineación tronco-rodilla-pie y sonido.', 'Observacional. No es un predictor de lesión (Bahr, 2016).'],
        ['CMJ bipodal y unipodal', '3 saltos bipodales y 3 por pierna; vale el mejor. App tipo My Jump o Kinovea.', 'Altura (potencia) y calidad del aterrizaje.', 'LSI ≥85 % es el criterio habitual, pero mira también el valor absoluto (ver límites del LSI).'],
        ['Y-Balance', 'Ver ayuda del test en la evaluación. Primero la pierna dominante.', 'A: flexión dorsal y cuádriceps. PM: control medial y fuerza excéntrica de cadera. PL: control lateral de cadera y tobillo.', 'CS <89 % o diferencia >4 cm = alerta (orientativo).'],
        ['Ratio isquios/cuádriceps', 'Dinamómetro (par de fuerza en Nm).', 'Equilibrio entre agonista y antagonista.', '<0,60 = más riesgo de rotura de isquios (Croisier et al., 2008, citado en los apuntes).']
      ] },
    { titulo: 'OHS: qué significa cada error', ancho: true,
      cab: ['Error', 'Posible causa', 'Test complementario'],
      filas: [
        ['Los talones se levantan', 'Falta de flexión dorsal de tobillo', 'Flexión dorsal en carga (lunge test)'],
        ['Valgo dinámico de rodilla', 'Poco control del glúteo medio o caída del arco plantar', 'Abducción en apoyo monopodal o tumbado de lado; observar la pisada y la fuerza de flexión plantar'],
        ['Flexión excesiva del tronco', 'Poca movilidad de cadera o torácica', 'Movilidad pasiva de cadera (¿isquios cortos?) y de tórax'],
        ['Los brazos caen hacia delante', 'Movilidad escapular limitada', 'Movilidad de hombro 90/90']
      ], nota: 'Orienta la evaluación; no da un diagnóstico.' },
    { titulo: 'Límites del LSI', li: [
      'LSI = pierna lesionada / pierna sana × 100. En deportistas sanos ya hay asimetrías de alrededor del ±10 %.',
      'La pierna sana también empeora: en el salto horizontal unipodal, la lesionada perdió 48,9 cm y la sana 33,8 cm respecto a pretemporada, y el LSI no cambió (Simon et al., 2020). Un LSI «bueno» puede esconder un déficit en las dos piernas.',
      'Solución práctica: mide a toda la plantilla en pretemporada y compara después con su propio valor previo, no solo con la otra pierna.',
      'Tras la plastia de LCA, el punto de corte más usado es LSI ≥90 % en una batería de tests, pero por sí solo no basta. Combínalo con valores absolutos, el tiempo desde la cirugía, la calidad de movimiento y cuestionarios psicológicos (Simonsson et al., 2025).'
    ] },
    { titulo: 'Dolor durante la carga (NRS 0-10)', kv: [
      ['0-3', 'Sin dolor o tolerable.'],
      ['4', 'Umbral de alerta: se puede seguir supervisando la respuesta.'],
      ['5-6', 'Zona de precaución.'],
      ['7-10', 'Bandera roja: reducir la carga.'],
      ['Regla de las 24 h', 'Si al día siguiente el dolor vuelve a su nivel habitual, la carga fue adecuada. Si sigue o aumenta, fue excesiva. Valóralo junto con signos de inflamación.']
    ], nota: 'Versión general del curso, basada en Silbernagel et al. (2007). En los tendones se usa el modelo original, que tolera hasta 5/10 (ver Tendón rotuliano y Aquiles).' },
    { titulo: 'Gestionar la carga', ancho: true, kv: [
      ['Carga interna', 'RPE de la sesión (0-10) × minutos = unidades arbitrarias (UA). Súmala por semana.'],
      ['Subidas semanales', 'Menos del 10 % por semana. Con cambios entre −5 % y +10 %, el riesgo de lesión fue <10 %. El 40 % de las lesiones se asoció a un cambio >10 % la semana anterior (Gabbett, 2016).'],
      ['Ratio agudo:crónico (ACWR)', 'Carga de 7 días / media semanal de 28 días. Zona 0,8-1,3: el «punto óptimo». ≥1,5: «zona de peligro» (Gabbett, 2016). Por debajo de 0,8: carga baja.'],
      ['ACWR con medias exponenciales (EWMA)', 'EWMA de hoy = λ × carga de hoy + (1 − λ) × EWMA de ayer, con λ = 2 / (N + 1). Agudo: λ = 0,25 (7 días). Crónico: λ ≈ 0,069 (28 días).'],
      ['Cuidado con el ACWR', 'No hay pruebas de que manipular el ACWR reduzca las lesiones; además, por ser un cociente, se interpreta mal (Impellizzeri et al., 2020). Úsalo como alarma de picos, no como objetivo.'],
      ['Entrenar duro protege', 'Una carga crónica alta reduce el riesgo, y los que llevaban más de 18 semanas entrenando antes de su primera lesión tenían menos riesgo de una segunda. El riesgo está en los picos, no en la carga alta (Gabbett, 2016).'],
      ['Lesionado o sano', 'En el lesionado, primero se recupera la capacidad local del tejido según el dolor y la irritabilidad. Después hace falta capacidad específica del fútbol para cerrar el hueco hasta el rendimiento. También se pierde capacidad fuera de la zona lesionada, incluso en la pierna contraria (Gabbett et al., 2021).']
    ] },
    { titulo: 'Cuánto tarda cada tejido en recuperarse (Gabbett y Oetter, 2024)', ancho: true,
      cab: ['Estímulo o tejido', 'Antes de repetir un estímulo similar', 'Nota'],
      filas: [
        ['Aeróbico, sobre todo', '≤24 h', ''],
        ['Fuerza del mismo grupo muscular', '≥48 h', 'Más si es fuerza máxima, por la implicación del sistema nervioso central.'],
        ['Sprint a máxima velocidad', '48-72 h', '10 × 40 m redujeron el sprint durante 48-72 h.'],
        ['Estímulos de estrés alto', '≥72 h', ''],
        ['Partido', '>72 h', 'Daño muscular, agujetas, peor bienestar y menos fuerza de isquios.'],
        ['Tendón tras mucho ciclo estiramiento-acortamiento', '48 h', 'La estructura del tendón vuelve a la normalidad en 3-4 días.'],
        ['Hueso', 'Bloques cortos', 'Pierde casi toda la sensibilidad mecánica tras unos 20 ciclos y recupera el 90 % en 8 h: mejor varias tandas cortas (≤60 ciclos) que una larga.'],
        ['Cartílago', '~30 min', 'Tras caminar o correr.'],
        ['Isométrico frente a fuerza pesada', '<24 h', 'Tras isométricos, el sprint, el CMJ y la tracción isométrica volvieron a su nivel en 24 h; tras fuerza pesada, no.']
      ], nota: 'En una misma sesión, un tejido puede estar bien cargado y otro mal cargado.' },
    { titulo: 'Fuerza máxima: 1RM y estimación (práctica 1)', kv: [
      ['Calentamiento', '10 repeticiones con la barra; 5 al ~50 % del 1RM estimado; 3 al ~70 %; 3 al ~80 %; 1 al ~90 %. Descanso de 3 min (3-5 min antes del intento).'],
      ['Intentos', 'Máximo 5 intentos de 1 repetición, subiendo 1-10 kg, con 3-5 min de descanso. Vale si no puede hacer una segunda repetición con técnica correcta.'],
      ['Estimar sin llegar al máximo (Brzycki)', '1RM = carga / (1,0278 − 0,0278 × repeticiones).'],
      ['Recta carga-repeticiones', 'Series al fallo técnico con unas 4, 8 y 12 RM (~80-85 %, ~70-75 % y ~60-65 %), con 5 min de descanso. En Excel, 1RM = INTERSECCION.EJE + PENDIENTE × 1. Es más segura en readaptación; el 1RM medido sigue siendo la referencia.']
    ] },
    { titulo: 'Prevención primaria y secundaria', kv: [
      ['Primaria (antes de la lesión)', 'Factores modificables, trabajo neuromuscular, técnica y control de la carga. Ejemplos: FIFA 11+, nórdico de isquios y Copenhagen de aductores.'],
      ['Secundaria (tras la lesión)', 'La lesión previa es el mayor factor de riesgo. Requiere reexposición progresiva, trabajo sobre lo que causó la primera lesión y criterios de retorno de rendimiento, neuromusculares y psicológicos.'],
      ['Idea guía', 'Aumentar la capacidad antes de aumentar la carga, para que la capacidad siempre supere a la demanda.']
    ] },
    { titulo: 'Lesión muscular en fútbol: alta y primeros partidos (guía FCB-Aspetar)', ancho: true, kv: [
      ['Gravedad (UEFA)', 'Mínima: 1-3 días de baja. Leve: 4-7. Moderada: 8-28. Grave: >28. Entre el 39 y el 62 % de las lesiones musculares son moderadas.'],
      ['Recaída', 'Misma lesión y mismo sitio en los 2 meses siguientes al último día de readaptación.'],
      ['Core y propiocepción', 'Durante toda la recuperación; suele ser al menos el 70 % del tiempo de readaptación.'],
      ['GPS', 'Pasos equilibrados y métricas del fútbol sin síntomas y comparables a las previas. Ejemplos: correr a >21 km/h sin síntomas, aceleraciones de 3-4 m/s² y tolerancia total a la frenada.'],
      ['Con el equipo', 'Al menos 6 entrenamientos normales (unos 3 días de dos ciclos), con GPS comparable al previo a la lesión.'],
      ['Cinco primeros partidos', 'Minutos orientativos: 20, 35, 45, 65 y 90, del 1.º al 5.º partido. Se ajustan según el calendario.'],
      ['Isquios en prevención primaria', 'Excéntrico con cinturón: de 3 × 4 a 3 × 8, una vez cada 7 días (1 partido por semana) o cada 10 días (2 partidos), a más de 48 h del partido.']
    ] }
  ];

  /* ---------- FUENTES ---------- */
  var ULL = 'Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.';
  KB.fuentes = KB.fuentes.concat([
    { id: 'tema1-eval', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'Carballeira, E. (2026). Evaluación funcional y modelo carga-capacidad [Diapositivas de clase, Tema 1, Módulo II]. ' + ULL,
      resumen: 'Modelo carga-capacidad, ACWR, componentes de la evaluación funcional (fuerza, CMJ, recepción, LSI, Y-Balance, OHS, dolor) y prevención primaria y secundaria.',
      hallazgos: ['Evaluar para detectar déficits, no para predecir lesiones.', 'Un LSI ≥85 % puede esconder un déficit en las dos piernas.'] },
    { id: 'practica1-eval', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'Carballeira, E. (2026). Práctica 1: evaluación funcional; cineantropometría, 1RM y perfil carga-repeticiones [Fichas de prácticas]. ' + ULL,
      resumen: 'Protocolos de OHS, drop jump, CMJ con LSI y Y-Balance; test de 1RM y recta carga-repeticiones.',
      hallazgos: ['Y-Balance: CS <89 % o diferencia >4 cm como alerta.', '1RM estimado = intersección + pendiente × 1.'] },
    { id: 'meeuwisse', tipo: 'artículo', anio: 2007, estructura: '*', estado: 'procesada',
      cita: 'Meeuwisse, W. H., Tyreman, H., Hagel, B., y Emery, C. (2007). A dynamic model of etiology in sport injury: The recursive nature of risk and causation. Clinical Journal of Sport Medicine, 17, 215-219.',
      resumen: 'El riesgo de lesión es dinámico y recursivo: cada exposición, con o sin lesión, cambia los factores del deportista.', hallazgos: ['La lesión previa modifica el riesgo futuro.'] },
    { id: 'bahr', tipo: 'artículo', anio: 2016, estructura: '*', estado: 'procesada',
      cita: 'Bahr, R. (2016). Why screening tests to predict injury do not work—and probably never will…: A critical review. British Journal of Sports Medicine, 50(13), 776-780.',
      resumen: 'Los tests de cribado no separan bien a quién se va a lesionar; sirven para orientar la intervención.', hallazgos: ['Ningún test predice lesiones con fiabilidad.'] },
    { id: 'bittencourt', tipo: 'artículo', anio: 2016, estructura: '*', estado: 'procesada',
      cita: 'Bittencourt, N. F. N., Meeuwisse, W. H., Mendonça, L. D., Nettel-Aguirre, A., Ocarino, J. M., y Fonseca, S. T. (2016). Complex systems approach for sports injuries: Moving from risk factor identification to injury pattern recognition. British Journal of Sports Medicine, 50, 1309-1314.',
      resumen: 'La lesión surge de la interacción entre factores: buscar patrones de riesgo, no predictores aislados.', hallazgos: ['Del modelo lineal al de sistemas complejos.'] },
    { id: 'iatropoulos', tipo: 'artículo', anio: 2025, estructura: '*', estado: 'procesada',
      cita: 'Iatropoulos, S., y Edouard, P. (2025). The \'vicious circle\' of sports injuries: An analysis of 165 athletics (track and field) athletes over a 39-week follow-up using Markov chains. BMJ Open Sport & Exercise Medicine, 11, e002420.',
      resumen: 'Cada lesión aumenta la probabilidad de la siguiente.', hallazgos: ['Riesgo ×1,9 de 2.ª lesión, ×2,2 de 3.ª y ×2,4 de 4.ª.'] },
    { id: 'gabbett-paradoja', tipo: 'artículo', anio: 2016, estructura: '*', estado: 'procesada',
      cita: 'Gabbett, T. J. (2016). The training—injury prevention paradox: Should athletes be training smarter and harder? British Journal of Sports Medicine, 50, 273-280.',
      resumen: 'La carga alta bien progresada protege; los picos de carga lesionan.', hallazgos: ['Subidas semanales <10 %.', 'ACWR 0,8-1,3 óptimo; ≥1,5 zona de peligro.'] },
    { id: 'gabbett-tejido', tipo: 'artículo', anio: 2024, estructura: '*', estado: 'procesada',
      cita: 'Gabbett, T. J., y Oetter, E. (2024). From tissue to system: What constitutes an appropriate response to loading? Sports Medicine. https://doi.org/10.1007/s40279-024-02126-w',
      resumen: 'Tiempos de recuperación de cada tejido y sistema según la intensidad, el volumen y la frecuencia.', hallazgos: ['Aeróbico ≤24 h; estrés alto ≥72 h; tendón 48 h tras mucho ciclo estiramiento-acortamiento.', 'Hueso: tandas cortas de ≤60 ciclos.'] },
    { id: 'gabbett-progresar', tipo: 'artículo', anio: 2021, estructura: '*', estado: 'procesada',
      cita: 'Gabbett, T., Sancho, I., Dingenen, B., y Willy, R. W. (2021). When progressing training loads, what are the considerations for healthy and injured athletes? British Journal of Sports Medicine.',
      resumen: 'En el lesionado, primero la capacidad local del tejido y luego la específica del deporte; las dos son necesarias para volver.', hallazgos: ['La capacidad local sola no basta para volver a competir.'] },
    { id: 'impellizzeri-acwr', tipo: 'artículo', anio: 2020, estructura: '*', estado: 'procesada',
      cita: 'Impellizzeri, F. M., Tenan, M. S., Kempton, T., Novak, A., y Coutts, A. J. (2020). Acute:chronic workload ratio: Conceptual issues and fundamental pitfalls. International Journal of Sports Physiology and Performance, 15, 907-913.',
      resumen: 'No hay pruebas para usar el ACWR en la gestión de la carga con el fin de reducir lesiones.', hallazgos: ['El ACWR no tiene un efecto causal demostrado y, por ser un cociente, se interpreta mal.'] },
    { id: 'windt', tipo: 'artículo', anio: 2017, estructura: '*', estado: 'procesada',
      cita: 'Windt, J., y Gabbett, T. J. (2017). How do training and competition workloads relate to injury? The workload—injury aetiology model. British Journal of Sports Medicine, 51, 428.',
      resumen: 'La carga actúa sobre el riesgo a través de la forma física y la fatiga.', hallazgos: ['Los incrementos bruscos son el mayor problema.'] },
    { id: 'simon-lsi', tipo: 'artículo', anio: 2020, estructura: '*', estado: 'procesada',
      cita: 'Simon, J. E., Yom, J., y Grooms, D. R. (2020). Symmetry does not indicate recovery [salto horizontal unipodal en deportistas adolescentes]. International Journal of Sports Medicine.',
      resumen: 'Tras una lesión, la pierna sana también rinde menos, así que el LSI sobrevalora la recuperación.', hallazgos: ['Salto horizontal: −48,9 cm en la lesionada y −33,8 cm en la sana respecto a pretemporada.'] },
    { id: 'simonsson', tipo: 'artículo', anio: 2025, estructura: '*', estado: 'procesada',
      cita: 'Simonsson, R., Sundberg, A., Piussi, R., Högberg, J., Senorski, C., Thomeé, R., Samuelsson, K., Della Villa, F., y Hamrin Senorski, E. (2025). Questioning the rules of engagement: A critical analysis of the use of limb symmetry index for safe return to sport after anterior cruciate ligament reconstruction. British Journal of Sports Medicine, 59, 376-384.',
      resumen: 'El LSI ≥90 % es el corte más usado tras el LCA, pero como criterio único es insuficiente.', hallazgos: ['Combinar con valores absolutos, el tiempo y los cuestionarios.'] },
    { id: 'gribble', tipo: 'artículo', anio: 2012, estructura: '*', estado: 'procesada',
      cita: 'Gribble, P. A., Hertel, J., y Plisky, P. (2012). Using the Star Excursion Balance Test to assess dynamic postural-control deficits and outcomes in lower extremity injury: A literature and systematic review. Journal of Athletic Training, 47(3), 339-357.',
      resumen: 'Protocolo y validez del SEBT/Y-Balance: tres direcciones (A, PM, PL), con el alcance normalizado por la longitud de la pierna.', hallazgos: ['Basta con las direcciones anterior, posteromedial y posterolateral.'] },
    { id: 'wernli', tipo: 'artículo', anio: 2016, estructura: '*', estado: 'procesada',
      cita: 'Wernli, K., Ng, L., Phan, X., Davey, P., y Grisbrook, T. (2016). The relationship between landing sound, vertical ground reaction force, and kinematics of the lower limb during drop landings in healthy men. Journal of Orthopaedic & Sports Physical Therapy, 46(3), 194-199.',
      resumen: 'Cuanto menos suena el aterrizaje, menor es la fuerza vertical de impacto.', hallazgos: ['La consigna «aterriza en silencio» tiene base empírica.'] },
    { id: 'fcb-aspetar', tipo: 'guía clínica', anio: 2015, estructura: '*', estado: 'procesada',
      cita: 'FC Barcelona Medical Services y Aspetar. (2015). Muscle injuries clinical guide 3.0. FC Barcelona.',
      resumen: 'Clasificación, tratamiento, criterios de alta y prevención de las lesiones musculares en fútbol.', hallazgos: ['Al menos 6 entrenamientos con el equipo; minutos de 20 a 90 en los 5 primeros partidos.'] }
  ]);
})();
