/* Módulo I (anatomía, biomecánica y lesiones por articulación) + guía FCB-Aspetar (prevención secundaria de aductores).
   Para las estructuras pendientes solo se añade una ficha práctica («Lo básico»): mecanismos, cuándo derivar y tests.
   No hay fases ni dosis porque los apuntes no traen un protocolo de readaptación para estas zonas. */
(function () {
  function S(id) { for (var i = 0; i < KB.estructuras.length; i++) if (KB.estructuras[i].id === id) return KB.estructuras[i]; return null; }
  var M = ' (módulo I, tema ';

  var tob = S('tobillo');
  if (tob) tob.ficha = [
    { titulo: 'Tipos de esguince', kv: [
      ['Ligamento lateral externo', 'El más frecuente. Mecanismo de inversión. Duele sobre todo el peroneoastragalino anterior y el peroneocalcáneo. Tumefacción, equimosis y dolor a la palpación delante y debajo del maléolo externo. La radiografía puede mostrar una esquirla en la punta del peroné (avulsión).'],
      ['Sindesmosis («esguince alto»)', 'Menos frecuente pero más grave. Dolor sobre el ligamento tibioperoneo anteroinferior y prueba de compresión positiva.'],
      ['Ligamento deltoideo', 'Poco frecuente. Eversión forzada.']
    ], nota: 'Apuntes' + M + '2).' },
    { titulo: 'Reglas de Ottawa: cuándo pedir radiografía', li: [
      'Dolor a la palpación en el borde posteroinferior del maléolo externo (últimos 6 cm).',
      'Dolor a la palpación en el borde posteroinferior del maléolo interno (últimos 6 cm).',
      'Dolor a la palpación en la base del 5.º metatarsiano.',
      'Dolor a la palpación en el escafoides (navicular).',
      'O incapacidad para apoyar y cargar peso.'
    ], nota: 'Si se cumple cualquiera: posible fractura, derivar para radiografía (apuntes' + M + '2).' },
    { titulo: 'Flexión dorsal en carga (lunge test, WBLT)', kv: [
      ['Para qué', 'Seguimiento de la flexión dorsal. Su limitación se asocia a dolor femoropatelar y a sobrepronación (fascitis plantar). En el Y-Balance, el alcance anterior depende mucho de ella.'],
      ['Pellizco anterior', 'La restricción probablemente es articular: ayudan las movilizaciones.'],
      ['Tirantez posterior', 'Limitan los tejidos blandos: estiramientos o rodillo de espuma en el tríceps sural.'],
      ['Cómo interpretarlo', 'Compara con el otro tobillo y con su valor previo (sin umbral numérico en los apuntes).']
    ], nota: 'Powden et al. (2015), citado en los apuntes' + M + '2).' },
    { titulo: 'Fracturas que no hay que pasar por alto', kv: [
      ['Fractura de Jones', 'A unos 2 cm de la base del 5.º metatarsiano. Muy común en deportistas. Tiende a la pseudoartrosis; se suele fijar con un tornillo intramedular.'],
      ['Supinación-rotación', 'Es el 75 % de las fracturas de tobillo. Torsión en inversión: ligamento tibioperoneo anteroinferior → peroné oblicuo → maléolo posterior → maléolo interno o deltoideo.'],
      ['Cuello del astrágalo', 'Flexión dorsal extrema con inversión o eversión. Sin desplazamiento: botín de yeso al menos 6-8 semanas, sin carga las primeras 4-6.']
    ] },
    { titulo: 'Pie caído (marcha en estepaje)', li: [
      'No puede levantar la punta del pie y eleva la rodilla al andar para no arrastrarlo.',
      'Lesión del nervio peroneo común (cuello del peroné, por ejemplo tras un golpe) o compresión de la raíz L5 (hernia L4-L5): derivar.'
    ] }
  ];

  var adu = S('aductores');
  if (adu) adu.ficha = [
    { titulo: 'Prevención secundaria del aductor (guía FCB-Aspetar)', kv: [
      ['Excéntrico en camilla (a)', 'De lado, cadera y rodilla algo flexionadas. El compañero abduce tirando de la rodilla de arriba mientras el jugador resiste. Luego la otra pierna.'],
      ['Excéntrico en camilla (b)', 'Boca arriba, caderas y rodillas a unos 45° y juntas. El compañero separa las rodillas mientras el jugador resiste.'],
      ['Zancada lateral con toalla', 'De pie, con una toalla bajo un pie: deslizarla hacia el lado lo más lejos posible, volver juntando la pierna fija a la de la toalla y repetir.']
    ], nota: 'La guía no da series ni repeticiones para estos ejercicios.' },
    { titulo: 'Qué dice la guía FCB-Aspetar', li: [
      'El trabajo de aducción de cadera con gomas aumenta la fuerza excéntrica de los aductores en futbolistas: parece prometedor para prevenir.',
      'El trabajo de core es útil para prevenir lesiones de ingle y de aductores.',
      'En prevención primaria, el Copenhagen de aductores es el ejemplo que dan los apuntes del tema 1 (módulo II).'
    ] },
    { titulo: 'Dolor de cadera que no es del aductor: choque femoroacetabular', kv: [
      ['Tipo CAM', 'El cuello femoral choca con el reborde del acetábulo y daña el cartílago. Típico de jóvenes activos varones.'],
      ['Tipo pincer', 'El borde anterolateral del acetábulo choca con el cuello en flexión y rotaciones. Más en mujeres deportistas de mediana edad.'],
      ['Mixto', 'Las dos alteraciones a la vez.']
    ], nota: 'Dolor de ingle en flexión y rotaciones de cadera: derivar para valorar la articulación (apuntes' + M + '4).' }
  ];

  var lum = S('lumbar');
  if (lum) lum.ficha = [
    { titulo: 'Hernia discal', li: [
      'Si el disco comprime una raíz nerviosa aparecen dolor, entumecimiento o debilidad. La zona lumbar es la más afectada, seguida de la cervical.',
      'Factores: levantar mucho peso, sobrepeso, flexionar o torcer la espalda baja de forma repetida, estar mucho tiempo en la misma postura, sedentarismo y tabaco.',
      'Signo de alarma: pie caído (raíz L5, hernia L4-L5).'
    ], nota: 'Apuntes' + M + '7).' },
    { titulo: 'Latigazo cervical (Quebec Task Force)', kv: [
      ['0', 'Sin quejas ni hallazgos físicos.'],
      ['I', 'Dolor, rigidez e hiperalgesia, sin hallazgos físicos.'],
      ['II', 'Dolor con menos rango de movimiento.'],
      ['III', 'Hallazgos neurológicos: reflejos alterados, debilidad, peor coordinación.'],
      ['IV', 'Fractura o luxación.']
    ], nota: 'Típico de deportes de contacto: empieza con dolor de cuello y cefalea o vértigo. Con hallazgos neurológicos (III) o sospecha de fractura (IV): derivar al médico.' },
    { titulo: 'Escoliosis: qué se hace según los grados', kv: [
      ['0-20°', 'Observación periódica.'],
      ['20-50°', 'Corsé termoplástico.'],
      ['40-50° o más', 'Valorar artrodesis quirúrgica.']
    ], nota: 'Rangos tal como vienen en los apuntes' + M + '7).' }
  ];

  var hom = S('hombro');
  if (hom) hom.ficha = [
    { titulo: 'Acromioclavicular (clasificación de Rockwood)', kv: [
      ['Grados I y II', 'Tratamiento conservador (consenso).'],
      ['Grados IV, V y VI', 'Tratamiento quirúrgico.']
    ], nota: 'Frecuente en jóvenes varones durante la práctica deportiva (apuntes' + M + '5).' },
    { titulo: 'Tipos de pinzamiento', cab: ['Tipo', 'Qué choca', 'Qué se afecta'],
      filas: [
        ['Externo (subacromial)', 'Cabeza del húmero y arco coracoacromial', 'Supraespinoso y bíceps'],
        ['Interno', 'Troquíter y glenoides', 'Infraespinoso y labrum'],
        ['Subcoracoideo', 'Troquín y apófisis coracoides', 'Subescapular']
      ] },
    { titulo: 'Lesión SLAP del labrum superior', li: [
      'Causas: traumatismo con el brazo en abducción y rotación externa, caída apoyando el brazo y tracción excesiva al levantar peso.',
      'Pistas: dolor en el excéntrico del lanzamiento, dolor de posterior a superior y tensión de la cápsula posterior. Típica de adultos jóvenes con experiencia en deportes de lanzamiento.'
    ] },
    { titulo: 'Discinesia escapular (escápula alada)', li: [
      'Se pierde la sincronía escapulotorácica: la escápula se coloca y se mueve mal mientras el húmero se mueve.',
      'En el OHS, que los brazos caigan hacia delante orienta a una movilidad escapular limitada (test de hombro 90/90).'
    ] }
  ];

  KB.fuentes = KB.fuentes.concat([
    { id: 'modulo1', tipo: 'apuntes de clase', anio: 2026, estructura: '*', estado: 'procesada',
      cita: 'García Hernández-Abad, L. (2026). Temas 1-7: anatomía, biomecánica y artrocinemática del tobillo, la rodilla, la cadera, el hombro y la columna [Diapositivas de clase, Módulo I]. Prevención de Lesiones y Readaptación al Ejercicio Físico, Universidad de La Laguna.',
      resumen: 'Anatomía y lesiones típicas por articulación: esguinces y fracturas de tobillo, reglas de Ottawa, lunge test, choque femoroacetabular, lesiones del hombro y de la columna.',
      hallazgos: ['Reglas de Ottawa para decidir la radiografía.', 'El esguince de sindesmosis es menos frecuente pero más grave.'] }
  ]);
})();
