/* Módulo III: psicología de la lesión deportiva. Criterio psicológico común de la fase 4 y panel KB.psico
   (se pinta en «Fases y criterios», detrás de «Vuelta al deporte»). */
(function () {
  if (KB.criteriosVuelta) KB.criteriosVuelta.push(
    { id: 'v-psico', t: 'Se siente preparado para volver y sin miedo a recaer (pregúntaselo; en rodilla, ACL-RSI ≥60)', test: null, fuente: 'gomez-espejo' }
  );

  KB.psico = [
    { titulo: 'Qué trabajar en cada momento (Palmi, 2002)', ancho: true,
      cab: ['Momento', 'Cómo lo vive', 'Técnicas'],
      filas: [
        ['Inmovilización (1-5 días; a veces semanas o meses)', 'Mucha tensión, visión negativa de la recuperación y dolor.', 'Comunicación (que sepa qué tiene y cuánto es de grave), relajación (sesiones de ≤10 min), visualización de la zona lesionada y objetivos.'],
        ['Recuperación (fisioterapia, trabajo pasivo)', 'Situaciones estresantes o dolorosas; necesita confiar en el equipo médico y no perder la motivación.', 'Comunicación, relajación, objetivos, mejora de aprendizajes deportivos y apoyo social.'],
        ['Readaptación (trabajo activo, largo)', 'Habrá dificultades y retrocesos: necesita motivación, concentración y paciencia.', 'Visualización, biofeedback, objetivos y diálogo interno positivo.'],
        ['Reentrenamiento (vuelta a lo técnico)', 'Tiene que controlar la activación, centrarse en la tarea e ignorar los comentarios negativos.', 'Comunicación, objetivos, imaginería de afrontamiento y de maestría deportiva.'],
        ['Reincorporación al equipo', 'Altibajos emocionales frecuentes.', 'Apoyo social; que sea objetivo con su progreso y con sus metas.']
      ], nota: 'Tu papel en la inmovilización: objetivos semanales concretos para mantener el tono y la condición de las zonas no lesionadas. En la reincorporación, seguimiento coordinado con el médico, el fisioterapeuta y el entrenador. Técnicas con más apoyo en lesionados: objetivos, pensamientos constructivos, diálogo interno positivo, ensayo mental, relajación y apoyo social.' },
    { titulo: 'Qué pesa en la vuelta al juego', li: [
      'Influyen en el tiempo y la calidad de la vuelta: el miedo a recaer (y el dolor asociado), el nivel deportivo previo, la disposición psicológica para volver y la personalidad, sobre todo la motivación intrínseca (Gómez-Espejo et al., 2018).',
      'Los que recuperan su nivel previo tienen menos miedo a una nueva lesión.',
      'Parar pronto tras la lesión (estudiado en conmociones) se asocia a una recuperación más corta y mejor.',
      'Estar satisfecho con el apoyo de los entrenadores se asocia a menos síntomas de depresión y ansiedad, y una buena relación con el entrenador mejora la adherencia.',
      'Muchos se sienten listos en cuanto les dan el alta médica, pero algunos, preparados físicamente, no lo están mentalmente para la presión.',
      'No hay una herramienta general que mida la disposición psicológica antes de volver. Tras el LCA se usan el ACL-RSI y la escala Tampa de kinesiofobia (TSK).'
    ] },
    { titulo: 'Adherencia al programa', li: [
      'Cumplen mejor los que tienen más motivación intrínseca, perciben más apoyo social, creen en la eficacia del tratamiento y se centran en la tarea más que en el resultado.',
      'A más ansiedad, menos adherencia.',
      'Objetivos escalonados, específicos, relevantes y realistas, revisados con el jugador.'
    ] },
    { titulo: 'Prevención: estrés y lesión (Williams y Andersen, 1998)', kv: [
      ['Peso', 'Según los apuntes, los factores psicológicos explican alrededor del 28 % de la frecuencia de las lesiones.'],
      ['Qué hace el estrés', 'Estrecha el campo visual, aumenta la distracción y la tensión muscular.'],
      ['Más riesgo', 'Estrés reciente + poco apoyo social + pocas habilidades de afrontamiento (Smith y Smoll, 1991).'],
      ['Lo que controlas tú', 'Preparación física suficiente para la carga, planificación adecuada, descanso, revisiones médicas, medidas preventivas, alimentación, material e instalaciones, y no promover conductas de riesgo.'],
      ['Clima del equipo', 'Estilo de liderazgo, de comunicación y cohesión del grupo (social y de tarea). Un sociograma ayuda a ver las relaciones.']
    ] },
    { titulo: 'Relajación breve (para enseñar al jugador)', kv: [
      ['Respiración completa', 'Llevar el aire a la parte baja, media y alta de los pulmones; luego respiración completa en tres partes y espiración lenta y regular.'],
      ['Breve, sentado o de pie', 'Coger mucho aire por la nariz, tensar manos, brazos, cara, abdomen, piernas y pies 15 s, soltar el aire despacio contando hacia atrás y aflojar todo. Repasar mentalmente el cuerpo de las manos a los pies (unos 5 min).'],
      ['Progresiva (completa)', 'Tensión de 5-7 s y relajación de 20-30 s por grupo muscular. Salir despacio: mover cada parte, coger aire, soltarlo y desperezarse.'],
      ['Por recuerdo', 'Recordar durante 3 min la sensación de relajación de una zona.'],
      ['Ojo', 'Es un medio, no un fin: a veces se usa para activar y no para bajar la activación.']
    ] },
    { titulo: 'Pensamientos negativos: ejercicio de defusión', li: [
      'Resume el pensamiento en una frase corta: «Soy X» (por ejemplo, «no voy a volver a ser el mismo»).',
      'Créetelo durante 10 segundos.',
      'Repítelo empezando por «Estoy teniendo el pensamiento de que…».',
      'Repítelo otra vez empezando por «Me doy cuenta de que estoy teniendo el pensamiento de que…».',
      'Idea clave: intentar controlar las emociones (miedo, tristeza, ansiedad o ira) es lo que las convierte en problema; son señales que informan.'
    ] },
    { titulo: 'Cuándo derivar al psicólogo', li: [
      'El recuerdo de la lesión le hace sufrir, revive la jugada (flashbacks) o tiene pensamientos intrusivos.',
      'Evita los lugares o las situaciones que se la recuerdan.',
      'Hipervigilancia, sobreexcitación, problemas para dormir o irritabilidad general.'
    ], nota: 'Son señales de posible trauma psicológico (apuntes del módulo III): no se tratan desde la preparación física.' }
  ];

  KB.fuentes = KB.fuentes.concat([
    { id: 'modulo3', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'Avero, P. (2026). Psicología y lesiones deportivas: prevención, recuperación y readaptación; esquemas y práctica de relajación [Diapositivas de clase, Módulo III]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Estrés y emociones (modelo A-R-C), modelo de estrés y lesión, clima de entrenamiento, psicoeducación, defusión, relajación y señales de trauma.',
      hallazgos: ['Los factores psicológicos explican alrededor del 28 % de la frecuencia de las lesiones.', 'Relajación breve: 15 s de tensión y soltar el aire despacio.'] },
    { id: 'palmi-tema8', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'Tema VIII. Psicología de las lesiones deportivas [Lectura del Módulo III, con la propuesta de Palmi (2002)]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Modelos de lesión y respuesta psicológica, adherencia y técnicas por fase: inmovilización, recuperación, readaptación y reentrenamiento.',
      hallazgos: ['Relajación ≤10 min en la inmovilización.', 'Readaptación: visualización, biofeedback, objetivos y diálogo interno positivo.'] },
    { id: 'gomez-espejo', tipo: 'artículo', anio: 2018, estructura: '*', estado: 'procesada',
      cita: 'Gómez Espejo, V., Ortega, E., González Reyes, A., y Olmedilla, A. (2018). Return to play (RTP) y aspectos psicológicos asociados: una revisión sistemática. Revista de Psicología del Deporte, 27(2), 143-154.',
      resumen: 'Revisión de 29 estudios: los factores psicológicos influyen en el tiempo y la calidad de la rehabilitación y de la vuelta al juego.',
      hallazgos: ['Miedo a recaer, nivel previo, disposición psicológica y personalidad pesan en la vuelta.', 'El apoyo del entrenador amortigua la depresión y la ansiedad.'] }
  ]);
})();
