/* FIFA 11+ (artículos de Mateo, carpeta «prevención fútbol fifa 11»): programa preventivo en la fase 4 y tras el alta.
   Añade el ejercicio fifa11 (calentamiento de la primera sesión de la fase 4 en todas las plantillas) y el panel KB.alta. */
(function () {
  KB.ejercicios = KB.ejercicios.concat([
    { id: 'fifa11', n: 'Calentamiento FIFA 11+', b: 'futbol', a: 'cea', f: [4], e: ['*'], fuente: ['fifa11-poster', 'thorborg-11'],
      rx: { 4: { s: 1, r: "~20'", x: 'Parte 1, carrera (8 min): 6 ejercicios × 2 series. Parte 2, fuerza, pliometría y equilibrio (10 min): plancha, plancha lateral, nórdico, apoyo monopodal, sentadillas y saltos, en el nivel 1, 2 o 3. Parte 3, carrera (2 min): 3 ejercicios × 2 series. Al menos 2 veces por semana.' } },
      cues: ['Rodillas siempre alineadas: que no se vayan hacia dentro', 'Aterrizajes suaves sobre la bola del pie, con cadera y rodilla algo flexionadas', 'Tronco firme y en línea recta en las planchas'],
      caut: 'En el lesionado que vuelve, empezar por el nivel 1 de la parte 2 y no sustituir el trabajo específico de la estructura lesionada.' }
  ]);
  Object.keys(KB.plantillas).forEach(function (sid) {
    var ses = (KB.plantillas[sid][4] || [])[0];
    if (ses && ses.ej.indexOf('fifa11') < 0) ses.ej.unshift('fifa11');
  });

  KB.alta = [
    { titulo: 'FIFA 11+: estructura y dosis (póster oficial)', ancho: true,
      cab: ['Parte', 'Ejercicio', 'Nivel 1', 'Nivel 2', 'Nivel 3'],
      filas: [
        ['1 · Carrera (8 min)', '1-6: en línea recta, cadera hacia fuera, cadera hacia dentro, círculos por parejas, contacto con el hombro, adelante y atrás. Circuito de 6-10 pares de conos separados 5-6 m.', '2 series de cada', '2 series de cada', '2 series de cada'],
        ['2 · Plancha', '7', '3 × 20-30 s estática', '3 × 40-60 s elevando piernas alternas (2 s cada una)', '3 × 20-30 s con una pierna elevada 10-15 cm, cada lado'],
        ['2 · Plancha lateral', '8', '3 × 20-30 s por lado, rodilla apoyada', '3 × 20-30 s subiendo y bajando la cadera, por lado', '3 × 20-30 s elevando la pierna, por lado'],
        ['2 · Isquiotibiales (nórdico)', '9', '1 × 3-5 repeticiones', '1 × 7-10 repeticiones', '1 × 12-15 repeticiones'],
        ['2 · Apoyo monopodal', '10', '2 × 30 s por pierna sosteniendo el balón', '2 × 30 s pasándose el balón con la pareja', '2 × 30 s empujándose con la pareja'],
        ['2 · Sentadillas', '11', '2 × 30 s con elevación de talones', '2 series de unas 10 zancadas por pierna', '2 × 10 sentadillas monopodales por pierna'],
        ['2 · Saltos', '12', '2 × 30 s verticales', '2 × 30 s laterales a una pierna (~1 m)', '2 × 30 s en cruz'],
        ['3 · Carrera (2 min)', '13-15: a lo ancho del campo al 75-80 %; a saltos; apoyar, cambiar de dirección y esprintar 5-7 pasos al 80-90 %.', '2 series de cada', '2 series de cada', '2 series de cada']
      ], nota: 'La consigna común es que las rodillas no se vayan hacia dentro.' },
    { titulo: 'Qué consigue y con qué frecuencia', kv: [
      ['Lesiones', 'Reduce un 39 % la tasa de lesiones (metaanálisis; el FIFA 11 original no mostró efecto) (Thorborg et al., 2017).'],
      ['Juveniles', 'En futbolistas varones de 14-19 años: −41 % de lesiones en total y −48 % en el miembro inferior (Owoeye et al., 2014).'],
      ['Frecuencia', 'Al menos 2 veces por semana. Con 3 veces por semana durante 9 semanas mejoró el control neuromuscular, sobre todo el tiempo de estabilización (Impellizzeri et al., 2013).'],
      ['Adherencia', 'Los jugadores con alta adherencia tuvieron un 57 % menos de riesgo que los de baja adherencia (revisión de Barengo et al., 2014).'],
      ['Como calentamiento', 'Produce respuestas fisiológicas agudas comparables a otros calentamientos: no resta para la sesión (Bizzini et al., 2013).']
    ] },
    { titulo: 'Después del alta', li: [
      'Prevención primaria del equipo: el 11+ como calentamiento al menos 2 veces por semana.',
      'Prevención secundaria del que vuelve: mantener el trabajo específico de su lesión. Por ejemplo, para los isquios, el excéntrico con cinturón de 3 × 4 a 3 × 8 cada 7-10 días según los partidos y a más de 48 h del partido (guía FCB-Aspetar; ver «Carga y tests»).',
      'Vigilar la carga semanal (subidas <10 %) y los cinco primeros partidos con minutos progresivos.'
    ] }
  ];

  KB.fuentes = KB.fuentes.concat([
    { id: 'fifa11-poster', tipo: 'guía clínica', estructura: '*', estado: 'procesada',
      cita: 'FIFA. (s. f.). Los 11+: un programa completo de calentamiento [Póster].',
      resumen: 'Los 15 ejercicios del FIFA 11+ en tres partes y tres niveles de dificultad.', hallazgos: ['Carrera 8 min + fuerza, pliometría y equilibrio 10 min + carrera 2 min.'] },
    { id: 'thorborg-11', tipo: 'artículo', anio: 2017, estructura: '*', estado: 'procesada',
      cita: 'Thorborg, K., Krommes, K. K., Esteve, E., Clausen, M. B., Bartels, E. M., y Rathleff, M. S. (2017). Effect of specific exercise-based football injury prevention programmes on the overall injury rate in football: A systematic review and meta-analysis of the FIFA 11 and 11+ programmes. British Journal of Sports Medicine, 51, 562-571.',
      resumen: 'Metaanálisis: los programas FIFA reducen las lesiones un 25 %; el efecto se debe al 11+ (−39 %).', hallazgos: ['FIFA 11+: IRR 0,61.', 'FIFA 11 original: sin efecto.'] },
    { id: 'owoeye', tipo: 'artículo', anio: 2014, estructura: '*', estado: 'procesada',
      cita: 'Owoeye, O. B. A., Akinbo, S. R. A., Tella, B. A., y Olawale, O. A. (2014). Efficacy of the FIFA 11+ warm-up programme in male youth football: A cluster randomised controlled trial. Journal of Sports Science and Medicine, 13, 321-328.',
      resumen: 'Ensayo con 20 equipos (414 jugadores de 14-19 años).', hallazgos: ['−41 % de lesiones en total y −48 % en el miembro inferior.'] },
    { id: 'barengo', tipo: 'artículo', anio: 2014, estructura: '*', estado: 'procesada',
      cita: 'Barengo, N. C., Meneses-Echávez, J. F., Ramírez-Vélez, R., Cohen, D. D., Tovar, G., y Correa Bautista, J. E. (2014). The impact of the FIFA 11+ training program on injury prevention in football players: A systematic review. International Journal of Environmental Research and Public Health, 11, 11986-12000.',
      resumen: 'El 11+ reduce lesiones en futbolistas aficionados de ambos sexos y mejora el rendimiento neuromuscular.', hallazgos: ['Alta adherencia: 57 % menos de riesgo que con baja adherencia.'] },
    { id: 'impellizzeri-11', tipo: 'artículo', anio: 2013, estructura: '*', estado: 'procesada',
      cita: 'Impellizzeri, F. M., Bizzini, M., Dvorak, J., Pellegrini, B., Schena, F., y Junge, A. (2013). Physiological and performance responses to the FIFA 11+ (part 2): A randomised controlled trial on the training effects. Journal of Sports Sciences.',
      resumen: '3 veces por semana durante 9 semanas mejoró el control neuromuscular.', hallazgos: ['Mejora el tiempo de estabilización.'] },
    { id: 'bizzini-11', tipo: 'artículo', anio: 2013, estructura: '*', estado: 'procesada',
      cita: 'Bizzini, M., Impellizzeri, F. M., Dvorak, J., Bortolan, L., Schena, F., Modena, R., y Junge, A. (2013). Physiological and performance responses to the FIFA 11+ (part 1): Is it an appropriate warm-up? Journal of Sports Sciences.',
      resumen: 'El 11+ es un calentamiento adecuado, con respuestas agudas comparables a otros calentamientos.', hallazgos: ['No perjudica el rendimiento posterior.'] }
  ]);
})();
