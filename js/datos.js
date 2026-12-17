// ============================================================
// datos.js · Contenido de la Edición 01 de Paneo.
// Cada artículo tiene:
//   paginas: imágenes de sus páginas en img/paginas/ (la primera es su portada)
//   cuerpo : texto en párrafos ("## " al inicio = subtítulo; se permite <strong>).
//            Si falta, la página del artículo muestra las páginas originales como imagen.
// ============================================================

const SITIO = {
  nombre: "Paneo",
  lema: "Escribir, cuestionar y proponer"
};

const CATEGORIAS = ["Internacional", "Nacional", "Economía", "Sociedad", "Opinión", "Tecnología y democracia"];

// Ediciones de la revista. "carpeta" = donde están las páginas como imagen (p-01.jpg ...).
// "fijas" = páginas que aparecen en el índice del lector además de los artículos.
const EDICIONES = [
  { id: 1, nombre: "Edición 01 · Noviembre", corto: "Edición 01", carpeta: "img/paginas", total: 24,
    fijas: [{ t: "Portada", p: 1 }, { t: "Índice y créditos", p: 2 }, { t: "Pausa publicitaria", p: 19 }] },
  { id: 2, nombre: "Edición 02", corto: "Edición 02", carpeta: "img/ed2", total: 24,
    fijas: [{ t: "Portada", p: 1 }, { t: "Índice", p: 2 }, { t: "Autores", p: 3 },
            { t: "Convocatoria abierta", p: 10 }, { t: "Bosque Urbano Productivo (BUP)", p: 15 }] }
];

// Nombres tomados de la página de créditos de la revista.
const COLABORADORES = [
  { id: "diego-brand",   nombre: "Diego J. Márquez Brand",   rol: "Editor en jefe y diseño" },
  { id: "vidal-campos",  nombre: "Vidal Campos",             rol: "Colaborador" },
  { id: "romina-martinez", nombre: "Romina Martínez Guerra", rol: "Colaboradora" },
  { id: "frida-rivas",   nombre: "Frida Maday Rivas Cisneros", rol: "Colaboradora" },
  { id: "viviana-patino", nombre: "Viviana Patiño",          rol: "Colaboradora" },
  { id: "larissa-m",     nombre: "Larissa M.",               rol: "Diseño y colaboradora" },
  { id: "rita-reyes",    nombre: "Rita Lucrecia Reyes Escalante", rol: "Colaboradora" },
  { id: "jose-cadena",   nombre: "José de Jesús Cadena Juárez", rol: "Colaborador" },
  { id: "jorge-bernal",  nombre: "Jorge Bernal Herrera",     rol: "Página web" },
  { id: "luis-pazos",       nombre: "Luis Pazos",           rol: "Colaboración" },
  { id: "isaias-barajas",  nombre: "Isaías Barajas",       rol: "Colaboración" },
  { id: "ethel-danae",     nombre: "Ethel Danae",          rol: "Colaboración" },
  { id: "edson-gallegos",  nombre: "Edson Gallegos",       rol: "Colaboración" },
  { id: "ines-brand",      nombre: "Ines Brand",           rol: "Colaboración" },
  { id: "gerardo-vazquez", nombre: "Gerardo Vázquez",      rol: "Colaboración" },
  { id: "frederich-cervantes", nombre: "Frederich Cervantes", rol: "Colaboración" },
  { id: "arturo-avila",    nombre: "Arturo Avila",         rol: "Colaboración" },
  { id: "redaccion",       nombre: "Paneo",                rol: "Redacción", oculto: true }
];

const pag = (...n) => n.map(x => "img/paginas/p-" + String(x).padStart(2, "0") + ".jpg");   // Edición 01
const pag2 = (...n) => n.map(x => "img/ed2/p-" + String(x).padStart(2, "0") + ".jpg");     // Edición 02

const ARTICULOS = [
  { id: "internacional", categoria: "Internacional", autor: ["vidal-campos", "diego-brand"],
    titulo: "Internacional", resumen: "Dos textos sobre política exterior: el adelanto electoral en España y el debate sobre la regulación de contenidos digitales en la Unión Europea.", paginas: pag(4, 5),
    cuerpo: [
          "## Por Vidal Campos",
          "Ante la grave crisis de vivienda que atraviesa España, Pedro Sánchez, presidente del Gobierno, ha adelantado las elecciones generales al 29 de noviembre de este año. En las últimas semanas se han multiplicado las protestas en todo el país contra la mala gestión del Ejecutivo en esta materia. El detonante inmediato fue la rotunda derrota legislativa sufrida por el PSOE: los partidos de la oposición, junto a formaciones que hasta ahora le daban apoyo, unieron sus votos para tumbar dos decretos de emergencia impulsados por el Gobierno.",
          "Todo ello ha deslegitimado profundamente al Ejecutivo progresista, provocando la pérdida de su ya frágil mayoría en el Congreso y el control efectivo de la legislatura. Este acorralamiento político ha empujado a Sánchez a convocar elecciones anticipadas en un intento de salvar su posición.",
          "Previamente impulsó una reforma destinada a agilizar la nacionalización de inmigrantes, medida que pretende convertir en su principal —y prácticamente única— carta electoral en este proceso. Es evidente que la izquierda ya no es bien recibida en gran parte del mundo. El pueblo despierta, toma conciencia y empieza a notar con claridad las incompetencias de estos gobiernos.",
          "## ¿Seguridad o censura? Por Diego Brand",
          "La Unión Europea, bajo el liderazgo de Ursula von der Leyen, ha impulsado un marco normativo sin precedentes en nombre de la seguridad digital y la lucha contra la desinformación. Herramientas como la Ley de Servicios Digitales (DSA) y diversas iniciativas institucionales de control informativo han encendido las alarmas de defensores de los derechos civiles. Lo que Bruselas presenta como una defensa democrática frente a la manipulación externa, críticos y sectores de la oposición lo denuncian como un mecanismo institucionalizado de censura estatal, capaz de silenciar voces disidentes bajo el pretexto de purificar el debate público.",
          "Este escenario evoca inevitablemente las sombrías páginas de 1984, la obra maestra de George Orwell. En la novela de ficción, el Gran Hermano y el temido Ministerio de la Verdad dictaban de forma absoluta qué era aceptable pensar y decir, reescribiendo la realidad y erradicando cualquier rastro de pensamiento disidente.",
          "Hoy en día, las directrices europeas para moderar contenidos en redes sociales, vigilar identidades digitales o estigmatizar narrativas bajo la etiqueta ambigua de «desinformación» recuerdan a la vigilancia omnipresente de los dos minutos de odio orwellianos. El peligro es seguir erosionando sigilosamente la libertad de expresión bajo la justificación de protegernos de nosotros mismos."
    ] },
  { id: "termometro-juvenil", categoria: "Sociedad", autor: "diego-brand",
    titulo: "Termómetro Juvenil", resumen: "Radicalización juvenil en redes, precariedad laboral y dificultad de acceso a la vivienda entre los jóvenes.", paginas: pag(6, 7),
    cuerpo: [
          "El aislamiento digital y la polarización alimentan la radicalización juvenil. En foros ocultos y redes sociales, grupos extremistas pescan adeptos ofreciendo falsas identidades, odio y sentido de pertenencia a una generación vulnerable.",
          "Comprar una casa propia es hoy un sueño lejano. En las grandes ciudades de la región, los jóvenes destinan hasta el 47% de sus ingresos solo en rentas, posponiendo su independencia y proyectos de vida.",
          "## Precariedad crónica",
          "Seis de cada diez jóvenes en México trabajan en la economía informal. Sobreviven sin contratos estables, sin seguridad social y con salarios que apenas cubren la canasta básica."
    ] },
  { id: "quieres-agua-limpia", categoria: "Sociedad", autor: "romina-martinez",
    titulo: "¿Quieres agua limpia? Pues ahí te va", resumen: "Texto de opinión sobre la respuesta del gobierno de Jalisco a las protestas por la calidad del agua.", paginas: pag(8, 9),
    cuerpo: [
          "¿Por qué para reprimir si hay recursos y agua? Resulta indignante que, ante la legítima exigencia de agua limpia y el reclamo completamente justificado ante la crisis que afecta a los hogares, la respuesta inmediata del gobierno de Pablo Lemus haya sido el despliegue de elementos antimotines, gas lacrimógeno y chorros de agua a presión contra los manifestantes, lo cual parece una completa burla, ya que días antes el mismo había expresado que aquellos que asistieran a la marcha podrían hacerlo en paz, solo para ser violentados con el mismo recurso que se les ha estado negando, casi diciéndoles “¿Quieres agua limpia? Pues ahí te va”. ¿Por qué el suministro de agua que se niega en las colonias populares aparece mágicamente cuando se trata de reprimir a la ciudadanía?",
          "Las imágenes difundidas muestran como el Estado prioriza el control y el uso excesivo de la fuerza por encima de derechos fundamentales, evidenciando una desconexión total con los intereses que este mismo compartía. Sabemos que la protesta social no nació de un simple capricho, si no desde la desesperación que una crisis de salubridad puede causar, por lo tanto la respuesta del mismo gobernador solo agrega a la burla inicial, como Lemus comenta, el operativo tenía “grandes deficiencias”. Esto muestra una doble moral política que deja mucho que pensar sobre Movimiento Ciudadano, ya que pareciera haber una política de tolerancia condicionada; el partido y sus simpatizantes, toleran, ignoran o incluso apoyan las movilizaciones sociales siempre y cuando estas no pongan en la mira sus gestiones o imagen, pero, en el momento en el que estas críticas los señalan parece que el pacto que tanto defienden se rompe y la única opción es la criminalización.",
          "Tras la respuesta publica, el Gobierno de Jalisco anunció la liberación de aquellos protestantes que habían sido privados de su libertad durante la marcha, un hecho que para mi punto de vista intento venderse como un acto de sensibilidad política y autocrítica “Antes que Gobernador, soy persona” declaró Lemus, no obstante esta narrativa se rompe cuando aquellos que fueron liberadas continúan bajo proceso, dejar libres a los manifestantes conservando carpetas de investigación no es un acto de justicia, es una salida en falso que busca calmar el descontento mediático sin renunciar al control.",
          "La crisis en Jalisco no se resolverá con discursos mediadores mientras persista la represión y se siga criminalizando el derecho básico a exigir agua limpia."
    ] },
  { id: "futuro-prometido", categoria: "Sociedad", autor: "frida-rivas",
    titulo: "La juventud y el futuro prometido", resumen: "Cómo viven los jóvenes el empleo, la vivienda, la movilidad y el tiempo libre, con datos de INEGI, OCDE y Eurostat.", paginas: pag(10),
    cuerpo: [
          "La juventud es la flor de la vida, ¿no? ¿Quién nos prometió que cuando llegáramos a la vida adulta tendríamos casa, auto, viajes e independencia? Una promesa que, por ahora, parece cumplirse a medias.",
          "Ojo, los jóvenes no nos rajamos; está en el espíritu no hacerlo. Pero vale la pena preguntarnos: ¿qué tanto podemos disfrutar esta etapa si buena parte del tiempo estamos tratando de resolver cómo vivirla?",
          "## Una misma ciudad, distintas realidades",
          "Para un joven, vivir en Aguascalientes puede ser maravilloso. Pero ¿qué pasa con el resto del país? Incluso dentro de una misma ciudad, las posibilidades cambian según el ingreso, la colonia, los servicios y las responsabilidades familiares. ¿Estamos hablando de las mismas oportunidades cuando algunos pueden elegir dónde trabajar y otros necesitan aceptar lo primero que encuentran?",
          "## ¿Qué es la calidad de vida?",
          "La calidad de vida permite mirar esas diferencias. La OCDE considera once dimensiones del bienestar, entre ellas vivienda, ingresos, empleo, salud, seguridad y equilibrio entre trabajo y vida personal (OCDE, 2026). Entonces, para hablar de cómo vivimos los jóvenes en México, necesitamos revisar el día completo: desde que salimos de casa hasta que regresamos, cuánto gastamos y qué posibilidades tenemos de decidir sobre nuestro tiempo.",
          "## Empleo e ingresos: ¿un avance suficiente?",
          "Empecemos por el empleo y los ingresos. Encontrar trabajo representa un avance, pero ¿qué estabilidad ofrece?, ¿permite cubrir gastos y ahorrar?, ¿hay oportunidades de aprender y crecer?",
          "En el segundo trimestre de 2026, la informalidad laboral alcanzó 55.1% en México. Aguascalientes registró 42.5%, frente a 61.2% en Zacatecas y 70.3% en Puebla; Querétaro presentó 39.2%. Son cifras de toda la población ocupada, no exclusivamente juvenil, pero describen mercados laborales distintos para quienes comienzan su trayectoria (INEGI, 2026a).",
          "Gráfica «Informalidad laboral (2.º trimestre de 2026)»: México 55.1%; Aguascalientes 42.5%; Zacatecas 61.2%; Puebla 70.3%; Querétaro 39.2%.",
          "Estas diferencias importan porque una oferta debe evaluarse junto con sus condiciones. Un ingreso puede resolver el gasto inmediato y dejar pendientes la seguridad social, el descanso o la posibilidad de enfrentar una emergencia. ¿Cuánto podemos planear cuando enfermarnos significa perder ingresos? Y si para ganar más necesitamos sumar horas o conseguir otro trabajo, ¿qué está pasando con nuestra calidad de vida?",
          "## Vivienda: la independencia en negociación",
          "Esa pregunta nos lleva a la vivienda. Después de conseguir empleo aparece el pequeño detalle de vivir con lo que ganamos. Renta, depósito, servicios y despensa entran a la conversación; la independencia empieza a negociar su fecha. Compartir casa con la familia puede ser una decisión deseada o la opción que permiten las cuentas. ¿Tenemos libertad de elegir o estamos acomodando nuestras aspiraciones a lo que alcanza?",
          "## ¿Hasta qué edad se independizan?",
          "La situación también cruza el charco. En 2025, la edad promedio para salir del hogar familiar fue de 26.3 años en la Unión Europea. España e Italia registraron 30.2 años y Finlandia, 21.4 (Eurostat, 2026). Las diferencias culturales e institucionales influyen, así que no podemos explicarlo todo por el dinero. Aun así, la comparación invita a preguntar qué condiciones facilitan la autonomía y cuáles terminan aplazándola.",
          "Además, conseguir una vivienda accesible puede traer otro costo: vivir lejos. ¿De qué sirve pagar menos renta si la diferencia termina en pasajes y horas de traslado?",
          "## Movilidad y seguridad: el tiempo que también cuenta",
          "Pensemos en una hora de ida y otra de regreso, cinco días por semana: diez horas semanales en el camino. Es un ejemplo, pero ayuda a dimensionar el tiempo que podría dedicarse a estudiar, descansar o convivir. La OCDE advierte que los costos elevados de traslado dificultan el acceso al empleo y afectan las condiciones de vida en México (OCDE, 2024a).",
          "Y llegar tampoco resuelve todo si el trayecto genera preocupación. En junio de 2026, 59.8% de la población adulta de las áreas urbanas estudiadas por INEGI consideró inseguro vivir en su ciudad (INEGI, 2026b). Es una medición de percepción, no de delitos ni exclusivamente juvenil. Pero abre una pregunta cercana: ¿cuánto cambia nuestra vida cuando elegimos horarios, rutas y actividades por miedo? El “avísame cuando llegues” lleva cariño; también una preocupación que merece atención.",
          "## Tiempo para vivir",
          "Con ese panorama, el equilibrio entre vida y trabajo necesita espacio propio. ¿Cuándo hacemos ejercicio, vemos a los amigos o simplemente descansamos? Los parques, las actividades culturales y el transporte seguro permiten aprovechar el tiempo libre. ¿Qué tan accesibles son si llegar cuesta demasiado, cierran temprano o volver a casa resulta complicado?",
          "Aquí las políticas públicas deben conectarse. Las medidas de empleo atienden contratación, formación y derechos laborales; las de vivienda, acceso y ubicación; las de movilidad y seguridad, nuestros desplazamientos y tranquilidad. La guía de políticas juveniles de la OCDE propone una atención coordinada que también incluya salud física y mental (OCDE, 2024b). Evaluarlas exige preguntar qué cambia en la rutina y quién puede aprovechar sus beneficios.",
          "El desarrollo económico debería acercarnos a esas respuestas. Queremos trabajar, asumir responsabilidades y construir algo propio. También contar con ingresos, tiempo y tranquilidad para disfrutarlo.",
          "Si estamos en la flor de la vida, ¿qué condiciones necesitamos para vivir esta etapa, además de sobrevivirla?"
    ]
  },
  { id: "voto-femenino", categoria: "Sociedad", autor: "viviana-patino",
    titulo: "Del derecho al voto al poder de decidir: mujeres y política en México", resumen: "A 73 años del voto femenino en México: historia, paridad e igualdad sustantiva.", paginas: pag(11),
    cuerpo: [
          "73 años de una conquista histórica y los desafíos que aún enfrenta la participación política femenina.",
          "El 17 de octubre de 1953 marcó un antes y un después en la historia democrática de México. Ese día se publicó en el Diario Oficial de la Federación la reforma constitucional que reconoció a las mujeres el derecho a votar y ser electas en elecciones federales. No fue una concesión espontánea del poder político, sino el resultado de décadas de lucha, organización y exigencia de mujeres que reclamaron su lugar en la vida pública.",
          "A 73 años de aquel acontecimiento, conmemorar el voto femenino significa mucho más que recordar una fecha histórica. También implica reflexionar sobre el camino recorrido, reconocer los avances en materia de representación política y preguntarnos si las condiciones actuales permiten que todas las mujeres ejerzan plenamente sus derechos políticos.",
          "La conquista del sufragio abrió las puertas de la democracia a millones de mexicanas, pero el reconocimiento formal de un derecho no elimina automáticamente las desigualdades que pueden limitar su ejercicio.",
          "## De la exclusión a la representación política",
          "Durante buena parte de la historia de México, las mujeres estuvieron excluidas del reconocimiento pleno de sus derechos políticos a nivel federal. A pesar de su participación en los movimientos sociales y en la construcción del país, durante décadas se les negó la posibilidad de intervenir electoralmente en igualdad de condiciones.",
          "La reforma de 1953 representó un cambio fundamental. Posteriormente, el 3 de julio de 1955, las mujeres mexicanas participaron por primera vez en una elección federal, en la que se eligieron diputaciones. Este avance fue producto de una lucha colectiva en la que participaron numerosas mujeres, entre ellas Hermila Galindo y Elvia Carrillo Puerto, quienes contribuyeron a colocar las demandas de ciudadanía e igualdad en el debate público.",
          "Desde entonces, el marco jurídico mexicano ha evolucionado para ampliar la participación femenina. Las cuotas de género y, posteriormente, las reformas en materia de paridad modificaron las condiciones de acceso a las candidaturas y a los espacios de representación.",
          "La democracia también se construye con la voz de las mujeres.",
          "## ¿Paridad significa igualdad sustantiva?",
          "Uno de los principales retos de la democracia mexicana consiste en distinguir entre la igualdad reconocida en las leyes y la igualdad que se vive en la práctica.",
          "La paridad busca garantizar una participación equilibrada en las candidaturas y en los espacios públicos correspondientes. La igualdad sustantiva, por su parte, exige examinar si las personas pueden ejercer efectivamente sus derechos y si existen condiciones que les permitan hacerlo sin discriminación.",
          "No basta con que existan candidaturas femeninas o con que se cumplan formalmente las reglas de paridad. También es necesario observar si las mujeres cuentan con oportunidades reales para intervenir en las decisiones, acceder a responsabilidades públicas y desempeñar sus funciones sin enfrentar obstáculos discriminatorios.",
          "## Una responsabilidad compartida",
          "Fortalecer la participación política de las mujeres requiere acciones que vayan más allá de las conmemoraciones. Los partidos políticos, las instituciones, la ciudadanía y los medios de comunicación tienen un papel clave para garantizar condiciones reales de igualdad. Asimismo, es fundamental impulsar la formación política de niñas y jóvenes y abrir espacios donde las nuevas generaciones puedan presentar propuestas, debatir y desarrollar liderazgos."
    ] },
  { id: "mi-dino-favorito", categoria: "Opinión", autor: "diego-brand",
    titulo: "Mi Dino Favorito",
    resumen: "Columna que sostiene que abrir el sector energético a la competencia y a las energías limpias beneficiaría a la economía y a las nuevas generaciones.",
    paginas: pag(12, 13),
    cuerpo: [
      "La crisis climática ya no es una advertencia distante; es una realidad que se respira en nuestras ciudades y se resiente en nuestra economía. Sin embargo, frente a la urgencia de transitar hacia un modelo sustentable, la política pública se ha empeñado en mirar por el retrovisor. En lugar de abrazar la innovación tecnológica y la eficiencia del libre mercado, los recursos siguen siendo devorados por monopolios estatales ineficientes y contaminantes que pertenecen al siglo pasado.",
      "Defender a las grandes paraestatales energéticas bajo el argumento de la “soberanía” ha resultado ser un lujo carísimo que se paga con salud, impuestos y apagones. Estas infraestructuras, operando como auténticos dinosaurios fósiles, se han convertido en agujeros financieros que asfixian el presupuesto. Mientras el mundo civilizado incentiva la competencia para abaratar costos y diversificar la red eléctrica con tecnología de vanguardia, aquí se obstaculiza la inversión privada y se quema combustóleo. El resultado es un sistema eléctrico rebasado, incapaz de sostener la demanda de una sociedad moderna y de un sector industrial en crecimiento.",
      "La transición hacia las energías limpias no es solo una bandera ecológica, es un imperativo de competitividad económica. El libre mercado ha demostrado que la competencia y el desarrollo tecnológico son los verdaderos motores de la sustentabilidad. Hoy, generar energía solar o eólica es radicalmente más barato y eficiente que extraer y refinar hidrocarburos en instalaciones obsoletas. Descentralizar y abrir el sector energético obligaría a ofrecer mejores tarifas, atraería inversión internacional y aceleraría la creación de empleos en industrias modernas.",
      "Para las nuevas generaciones, que heredarán las consecuencias de este capricho fósil, el debate no tiene matices ideológicos, sino prácticos. La juventud exige soluciones tangibles, marcos legales que fomenten la evolución tecnológica y ciudades con calidad de vida, no leyes diseñadas para proteger la mediocridad operativa del Estado. Mantener artificialmente vivos a estos monopolios es cerrarle la puerta a la modernidad.",
      "La verdadera soberanía no se logra aferrándose al monopolio del petróleo, sino garantizando una red capaz de proveer energía limpia, barata y constante de la mano de la innovación. Es momento de jubilar a los dinosaurios fósiles y apostar por un mercado energético libre que ponga el futuro ambiental y económico por encima de la nostalgia política.",
      "«Existe una única responsabilidad social de las empresas: utilizar sus recursos y participar en actividades diseñadas para aumentar sus beneficios siempre que se mantengan dentro de las reglas del juego, es decir, que participen en una competencia abierta y libre sin engaño ni fraude». Milton Friedman, Capitalismo y libertad (1962)."
    ] },
  { id: "foro-america-libre", categoria: "Nacional", autor: "diego-brand",
    titulo: "Foro América Libre 2026",
    resumen: "Crónica del foro realizado en la Ciudad de México a partir del 30 de septiembre: asistentes, protesta en el exterior y reacción oficial.",
    paginas: pag(14, 15),
    cuerpo: [
      "El Foro América Libre 2026 se desarrolló en la Ciudad de México a partir del 30 de septiembre en las instalaciones del Hotel Marquis Reforma, consolidándose como un punto de encuentro estratégico para líderes, organizaciones y fundaciones políticas de centro y derecha en el hemisferio. El objetivo principal de la cumbre fue articular un contrapeso ideológico frente a coaliciones de izquierda como el Foro de São Paulo y el Grupo de Puebla, centrando sus paneles en la defensa de la democracia, el Estado de derecho y el análisis de las crisis institucionales en Venezuela, Cuba y Nicaragua.",
      "El foro congregó a líderes políticos, académicos y defensores de derechos humanos de más de 25 países. Entre las figuras más destacadas estuvieron:",
      "Felipe Calderón: Expresidente de México y uno de los principales promotores del evento, quien hizo un llamado a construir una “maquinaria electoral” opositora.",
      "Andrés Pastrana: Expresidente de Colombia y presidente de la Internacional Demócrata de Centro (IDC-CDI).",
      "Luis Almagro: Exsecretario General de la Organización de los Estados Americanos (OEA).",
      "Jeanine Áñez: Expresidenta de Bolivia.",
      "Oposición Venezolana: Representantes clave como Juan Pablo Guanipa (Primero Justicia) y Pedro Urruchurtu (Vente Venezuela).",
      "Liderazgos locales: Jorge Romero Herrera, presidente nacional del PAN, y Mariana Gómez del Campo, presidenta de la Organización Demócrata Cristiana de América (ODCA).",
      "## La manifestación y la reacción oficial",
      "El encuentro estuvo marcado por una fuerte tensión en sus exteriores. Integrantes del Sindicato Mexicano de Electricistas (SME) y ex trabajadores de Luz y Fuerza del Centro realizaron un bloqueo y una protesta frente al recinto. Los manifestantes arrojaron huevos y jitomates contra la sede, reclamando directamente a Felipe Calderón por el decreto presidencial de 2009 que extinguió la compañía estatal y dejó a cerca de 44,000 electricistas sin empleo.",
      "El clima político también tuvo eco en el Palacio Nacional. Durante su conferencia matutina, la presidenta Claudia Sheinbaum ironizó sobre la participación de Calderón en el foro. Descalificó su autoridad para hablar sobre democracia, llamándolo “espurio”, y sugirió entre risas que el exmandatario debería aprovechar el espacio para hablar sobre su exsecretario de seguridad, Genaro García Luna."
    ] },
  { id: "activismo-de-sofa", categoria: "Opinión", autor: "diego-brand",
    titulo: "Activismo de Sofá",
    resumen: "Columna que critica el activismo limitado a las redes sociales y llama a una participación presencial.",
    paginas: pag(16, 17),
    cuerpo: [
      "Nos hemos convencido de que cambiar el mundo es un deporte de pulgares. Desde la comodidad de nuestras pantallas, libramos batallas épicas a base de reacciones, compartimos infografías con un par de toques y nos sumamos a la indignación de la semana a través de un simple hashtag. Al bloquear el teléfono, nos invade una reconfortante pero engañosa sensación de deber cívico cumplido. Creemos que hicimos política, pero en realidad, solo alimentamos un algoritmo. A este espejismo lo llamamos activismo de sofá, y es la trampa perfecta para neutralizar a nuestra generación.",
      "Los memes, los videos virales y las acaloradas discusiones en redes sociales son válvulas de escape, no motores de cambio. Un like no pavimenta calles, un estado de WhatsApp no frena la corrupción y un hilo en X no redacta leyes ni presiona parlamentos. Mientras nosotros invertimos horas y energía debatiendo en cajas de comentarios, las burocracias de siempre siguen tomando las verdaderas decisiones a puerta cerrada.",
      "De hecho, a la vieja política le fascina nuestro activismo digital: nada les resulta más inofensivo y cómodo que una juventud cuya máxima rebelión se apaga en el momento en que se queda sin batería. El ruido virtual les garantiza nuestro silencio en las calles.",
      "Para recuperar el control de nuestro futuro y de nuestro país, tenemos que entender que la incidencia política real exige cuerpo, presencia y territorio. Exige mancharse los zapatos. La democracia no se defiende desde la pasividad del Wi-Fi, sino en las plazas, en las asambleas, en el debate frente a frente y en la organización comunitaria. Las grandes reformas y los verdaderos frenos al autoritarismo nunca se lograron mirando una pantalla, sino mirando a los ojos a quienes compartían la misma causa y el mismo hartazgo.",
      "Es momento de romper la burbuja de la indignación virtual y dar el paso definitivo hacia la participación tangible. No necesitamos más críticos de sillón ni analistas de teclado; necesitamos liderazgos de carne y hueso, dispuestos a ocupar los espacios donde realmente se ejerce el poder y se transforma la realidad.",
      "La historia de este país la van a escribir los que se presentan, no los que simplemente se conectan. Apaga la pantalla, levántate y sal a la calle. Súmate físicamente a Acción Juvenil. Es hora de que dejemos de ser espectadores en la red para convertirnos en los protagonistas reales del cambio que México exige."
    ] },
  { id: "no-son-cifras-son-vidas", categoria: "Sociedad", autor: "larissa-m",
    titulo: "No son cifras, son vidas", resumen: "Texto de opinión sobre el desabasto y las condiciones del IMSS, y la necesidad de despolitizar el debate sobre la salud.", paginas: pag(18),
    cuerpo: [
          "Detrás de cada cifra hay una persona, una familia y una historia que merece ser escuchada.",
          "En los últimos años, el Instituto Mexicano del Seguro Social (IMSS) ha enfrentado diversos cuestionamientos relacionados con el desabasto de medicamentos, la falta de insumos, las condiciones de algunas instalaciones hospitalarias y las dificultades que enfrenta el personal médico para desempeñar su trabajo.",
          "Sin embargo, en medio de estadísticas, declaraciones y confrontaciones políticas, pareciera que hemos olvidado lo verdaderamente importante: <strong>no estamos hablando únicamente de números, sino de personas</strong> que necesitan atención, tratamientos y respuestas. Hablamos de familias que depositan su confianza en una institución que debería garantizarles seguridad y bienestar en momentos de vulnerabilidad.",
          "Ante esta situación, considero necesario hacernos una pregunta: <strong>¿en qué momento comenzamos a preocuparnos más por defender una postura política que por escuchar a quienes están viviendo estas problemáticas?</strong>",
          "La salud pública no debería convertirse en una competencia entre partidos para determinar quién tiene la razón o quién es responsable de las deficiencias. Mientras unos defienden administraciones y otros buscan señalar culpables, existen pacientes que continúan esperando medicamentos, consultas o procedimientos médicos.",
          "La discusión debería concentrarse en <strong>encontrar soluciones, establecer responsabilidades</strong> y garantizar que las instituciones cumplan con su función. Porque <strong>cuando hablamos de salud, las consecuencias de una mala gestión van mucho más allá de cualquier debate político.</strong>",
          "Esto tampoco significa que todo dentro del IMSS funcione mal. Sería injusto desconocer el esfuerzo de miles de médicos, enfermeras y trabajadores que diariamente realizan su labor con compromiso, incluso cuando enfrentan condiciones complicadas. Sin embargo, reconocer lo que funciona no debe impedirnos señalar aquello que necesita mejorar. <strong>La salud no tiene colores políticos</strong>, no pertenece a un gobierno ni a una ideología: es un derecho de todos los mexicanos. Por ello, cuando existen denuncias de posibles negligencias, desabasto o falta de atención, resulta <strong>indispensable escucharlas, investigarlas y exigir respuestas claras.</strong>",
          "La crítica no debería utilizarse únicamente como una herramienta de confrontación, sino como una oportunidad para impulsar cambios que beneficien a la ciudadanía.",
          "Es momento de dejar de preguntarnos a qué partido beneficia o perjudica hablar de las deficiencias del sistema de salud y comenzar a cuestionarnos qué podemos hacer para solucionarlas. Porque detrás de cada denuncia hay una historia que merece ser escuchada, y mientras la política discute quién tiene la culpa, hay mexicanos que siguen esperando atención. <strong>La salud debe ser una prioridad compartida, nunca una bandera partidista.</strong>"
    ] },
  { id: "desaparicion-forzada", categoria: "Sociedad", autor: "rita-reyes",
    titulo: "Desaparición Forzada",
    resumen: "Texto de una estudiante sobre las cifras de desaparición en México, la intervención de la ONU y la experiencia de una madre buscadora.",
    paginas: pag(20, 21),
    cuerpo: [
      "Más de 135 mil desaparecidos en México este 2026, los que no se reportaron y los que sus restos todavía no son identificados, la crisis sigue creciendo y el miedo al salir ya es rutina, sin embargo el Gobierno de México lo niega descaradamente.",
      "Basándose en lo registrado el 16 de mayo de 2026 los hallazgos son un patrón: desde 2024 se registraron 12,632 casos nuevos y en 2025 fueron 12,373. Desde hace cuatro años de los 100 mil casos de desaparición y en la actualidad que se registraron 791 casos con solo 6 meses dentro del año no existe una estrategia integral que permita reducir esta problemática.",
      "Esto llegó a oídos de la ONU y decidieron activar el artículo 34 el cual es la vía para visibilizar esta crisis de México. El Comité contra la Desaparición Forzada activó por primera vez este mecanismo para México debido a indicios fundados de crímenes de lesa humanidad generalizados y sistemáticos a lo que el Gobierno de México rechazó la aplicación del artículo 34 argumentando que no existe una política de Estado deliberada para cometer desapariciones.",
      "El 42% de los casos pasan en 5 estados: Estado de México, Tamaulipas, Jalisco, Michoacán y Nuevo León. El 78% de las víctimas son hombres la mayoría de entre 30 y 59 años, el 22% de las víctimas son mujeres la mayoría de entre 18 y 29 años. 165,000 niñas, niños e hijos tienen a uno o ambos padres desaparecidos en el país.",
      "Aún con estos datos el gobierno es tan indolente que se ha llegado a tal punto que los propios familiares, amigos y conocidos han tenido que empezar la búsqueda de sus seres queridos por su cuenta ya que el Gobierno de México no ayuda a encontrar a las personas que han sido privadas de su libertad. Ceci Patricia Flores Armenta es una de estas personas, tras la desaparición de su hijo Alejandro Guadalupe en 2015 en Sinaloa y en el año 2019 desaparecieron sus otros dos hijos Marco Antonio y Jesús Adrián quien fue encontrado con vida días después en Sonora por lo que decidió fundar el colectivo de Madres Buscadoras en 2019 y gracias a esto Ceci logro encontrar los restos de su hijo Marco Antonio en marzo de 2026. Y todo esto porque el Gobierno de México no aplica la ley ni la justicia.",
      "Todas estas leyes han sido violadas a tal punto que al no cumplir la Convención internacional para la protección de todas las personas contra las desapariciones forzadas la ONU tuvo que intervenir con su artículo 34, no hacer registro de todas las personas desaparecidas y poner a las víctimas en otros registros o simplemente no registrarlos para poder disminuir la cifra y no hacer diseño e interconexión de bases de datos compartidas a nivel nacional una de las consecuencias a eso es que una familia que está buscando a su ser querido y después de tiempo les marcan para decirles que su ser querido ha estado en la fosa común por meses o incluso años ya que no hicieron las interconexiones en las bases de datos.",
      "En el 2018 las encuestas de seguridad dieron un giro drástico considerado el pico máximo histórico con el 79.4% de población que perciben inseguridad en el país, los lugares en los que más se percibe inseguridad es en los cajeros automáticos, transporte público, calles habituales, el 62.6% no permite que sus hijos menores de edad salgan de casa, el 46.4% ha dejado de caminar por las calles alrededor de su casa de noche, las preocupaciones siguen creciendo con cada día que pasa pero el Gobierno de México no aplica ninguna estrategia para evitar la inseguridad aunque diga que tiene 10 acciones prioritarias estrategia de búsqueda de México.",
      "Este tema es algo que ha marcado a muchas generaciones, yo no soy la excepción, desde que tengo memoria escucho las noticias sobre este tipo de casos y como ignoran a los familiares que solo quieren volver a ver a sus seres queridos, apenas estoy en la preparatoria y desde hace 4 años me preocupo por la inseguridad en mi país siendo solo una niña, no soy la única la opinión y percepción de los adolescentes en México respecto a la desaparición forzada y la desaparición de personas está fuertemente moldeada por una dualidad: el miedo a convertirse en una cifra estadística más y la necesidad de construir una identidad solidaria frente a una problemática que los afecta de manera directa y desproporcionada haciendo que estos adolescentes formen traumas, estrés y mucho más."
    ] },
  { id: "democracia-digital", categoria: "Tecnología y democracia", autor: "jose-cadena",
    titulo: "Democracia 4.0: voto electrónico, tecnología de registros distribuidos y la arquitectura de la confianza ciudadana",
    resumen: "Propuesta sobre voto electrónico y registros distribuidos (blockchain) como base de confianza electoral, con una hoja de ruta para México y Aguascalientes.", paginas: pag(22, 23),
    cuerpo: [
          "Hacia una descentralización institucional de la fe pública electoral para la revitalización del compromiso democrático.",
          "## I. Introducción: La crisis de la confianza y el dilema de las instituciones",
          "Si le preguntamos a un joven de veinte años por qué no le entusiasma votar, la respuesta rara vez será que no le importa su país. Lo que realmente pesa es la sensación de estar utilizando herramientas del pasado para intentar cambiar el presente. Vivimos en una era donde desde un teléfono móvil podemos verificar transacciones financieras internacionales en segundos, rastrear un paquete al otro lado del planeta o coordinar iniciativas comunitarias en tiempo real. Sin embargo, cada tres o seis años, el acto supremo de la ciudadanía —elegir a quienes nos gobernarán— se reduce a una fila bajo el sol, una marca con lápiz en una boleta de papel y una larga espera nocturna cruzando los dedos para que las actas no contengan errores.",
          "La democracia no está en crisis porque la gente haya dejado de creer en la libertad. La verdadera crisis es de arquitectura: el sistema que usamos para sostener la fe pública se quedó atrapado en el siglo pasado.",
          "La confianza no se impone por decreto ni se resuelve pidiéndole a la gente que “crea” en las autoridades. En la ciencia política actual, la confianza debe construirse desde el diseño mismo de los procesos: ser transparente por naturaleza, auditable por cualquiera e imposible de alterar en el camino. Es aquí donde la tecnología moderna —particularmente los <strong>registros distribuidos o blockchain</strong>— deja de ser una mera novedad financiera para convertirse en una poderosa herramienta cívica.",
          "## II. La fragilidad del modelo tradicional: Papel, sospecha y costos desorbitados",
          "Basta analizar tres de sus grandes grietas para entender por qué necesita transformarse.",
          "<strong>1. El costo económico del miedo.</strong> Organizar elecciones en papel es inmensamente caro. Implica imprimir toneladas de papelería de seguridad, desplegar complejos operativos de traslado con escoltas armadas, instalar miles de casillas físicas y contratar a un ejército de personas para coordinar la jornada. Gastamos fortunas no para hacer más ágil el voto, sino para blindarlo de nosotros mismos y de nuestras propias desconfianzas.",
          "<strong>2. La vulnerabilidad en la cadena de custodia.</strong> Entre el momento en que un ciudadano cruza la boleta y el instante en que el resultado oficial aparece en una pantalla, existen decenas de pasos intermedios. El simple hecho de que existan “cajas negras” o tramos del camino donde el paquete no se ve a simple vista le da alimento a la narrativa del fraude.",
          "<strong>3. El abismo con las nuevas generaciones.</strong> Pedirle a un joven nativo digital que confíe a ciegas en un sistema basado en sellos de goma, plumones y traslados de papel es ignorar por completo cómo funciona el mundo actual. El abstencionismo juvenil no es apatía biológica; es el rechazo intuitivo hacia instituciones que parecen lentas, burocráticas y ajenas.",
          "## III. Registros Distribuidos y Criptografía: La tecnología como libro contable de la ciudadanía",
          "Imaginemos que en lugar de guardar todas las actas de una elección en un solo edificio blindado o en un servidor central que solo unas pocas personas pueden revisar, cada casilla del país transmitiera sus resultados a miles de computadoras conectadas simultáneamente. Imaginemos, además, que una vez que un dato entra a esa red, queda grabado en un “libro contable digital” protegido por fórmulas matemáticas tan avanzadas que nadie —ni un presidente, ni un hacker, ni la propia autoridad electoral— pudiera borrarlo, cambiarlo o alterarle una sola cifra sin que todo el sistema lo detecte al instante. Eso es, en esencia, una <strong>Blockchain o Tecnología de Registro Distribuido (DLT)</strong>.",
          "Aplicada a la democracia, esta tecnología aporta tres atributos transformadores:",
          "<strong>Inmutabilidad absoluta.</strong> Cada sufragio emitido se convierte en un registro único con un “sello de tiempo” matemático. Una vez registrado, es matemáticamente imposible alterar el pasado.",
          "<strong>Transparencia auditable por cualquiera.</strong> Con DLT, cualquier ciudadano, universidad o partido político puede verificar el cómputo total en tiempo real desde su computadora, con la certeza de que cada voto fue sumado correctamente.",
          "<strong>El voto es secreto, pero el resultado es innegable.</strong> Gracias a herramientas criptográficas modernas, la red puede validar que quien votó es un ciudadano real y que su voto se sumó a la cuenta final, sin revelar jamás el sentido individual de su elección.",
          "## IV. Los límites de la técnica: Por qué la máquina jamás reemplazará al ser humano",
          "La fascinación ciega por la técnica puede ser tan peligrosa como la terquedad de no cambiar nada. La implementación del voto electrónico enfrenta desafíos reales que exigen seriedad:",
          "<strong>Ataques informáticos y seguridad del usuario.</strong> El dispositivo final puede ser vulnerable a virus, ciberataques o suplantaciones de identidad.",
          "<strong>Brecha digital y la inclusión.</strong> No podemos construir una democracia moderna sobre la exclusión. Deben existir vías híbridas y progresivas.",
          "<strong>Riesgo de coacción o compra del voto.</strong> Al votar fuera de una mampara privada, existe el riesgo de que una persona sea presionada para emitir su sufragio.",
          "La verdadera arquitectura de la confianza no descansa sobre el código de software, sino sobre un triángulo inseparable: tecnología robusta, leyes claras y supervisión humana independiente.",
          "## V. Propuesta de Política Pública: Roadmap de Gobernanza Tech (Caso México y Aguascalientes)",
          "Para México, y de manera emblemática para Aguascalientes, proponemos una hoja de ruta en tres fases:",
          "<strong>1. Identidad Digital Soberana (SSI).</strong> La ciudadanía debe poseer el control total sobre su propia identidad digital, vinculada a la credencial de elector.",
          "<strong>2. Laboratorios Municipales.</strong> Utilizar municipios clave —como Aguascalientes— para implementar presupuesto participativo y consultas ciudadanas mediante DLT.",
          "<strong>3. Auditoría Algorítmica y Código Abierto.</strong> Todo software debe ser de código abierto, con comités de auditoría cívico-académica integrados por universidades y sociedad civil.",
          "## VI. Conclusión: La técnica al servicio de la libertad y el sentido de trascendencia",
          "La modernización de la arquitectura electoral no es una meta puramente técnica ni un capricho de eficiencia burocrática; es un deber ético con el futuro. Escribir, cuestionar y proponer —el lema que convoca a las voces jóvenes en PANEO— adquiere aquí su sentido más pleno: trascender implica atreverse a diseñar las instituciones del mañana; construir una transparencia que sea una garantía matemática; y asegurar que la libertad de cada joven encuentre un canal seguro, inalterable y vibrante para transformar su realidad."
    ] },

  // ===== Edición 02 =====
  { id: "estados-unidos-se-pinta-de-azul", destacado: true, edicion: 2, categoria: "Internacional", autor: "vidal-campos",
    titulo: "¿Estados Unidos se pinta de azul?", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(4, 5) },
  { id: "ineptitud-presidencial", edicion: 2, categoria: "Nacional", autor: "luis-pazos",
    titulo: "Ineptitud presidencial", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(6) },
  { id: "alianza-medios-politica", edicion: 2, categoria: "Sociedad", autor: "isaias-barajas",
    titulo: "La alianza entre los medios de comunicación y la política", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(7),
    cuerpo: [
          "En la actualidad, los jóvenes somos el motor del cambio social, y los medios de comunicación se han convertido en nuestro principal canal para informarnos, expresarnos y conectar con la realidad que nos rodea. Cuando la política y los medios de comunicación trabajan de manera honesta, transparente y responsable, se crea una alianza capaz de generar un impacto profundo y positivo en la juventud, permitiéndonos participar activamente en la construcción de nuestra sociedad.",
          "Los medios tienen la misión de acercar la política a los jóvenes, rompiendo la idea de que los asuntos públicos son temas alejados o aburridos. A través de noticias veraces, reportajes, entrevistas y espacios de opinión, nos permiten conocer las propuestas, los retos y las decisiones que toman las autoridades, ayudándonos a formar un criterio propio, crítico y fundamentado. Sin esta información clara, es muy difícil que nosotros, como jóvenes, podamos tomar decisiones conscientes al momento de votar, manifestarnos o colaborar en proyectos comunitarios.",
          "Por su parte, la política tiene la obligación de escuchar a la juventud y utilizar los medios para dialogar con nosotros, no solo para promover campañas, sino para responder a nuestras necesidades: educación, empleo, seguridad y bienestar. Cuando los gobiernos y los representantes políticos usan los espacios comunicativos para dar explicaciones, aceptar críticas y cumplir con sus promesas, recuperan la confianza de los jóvenes, motivándonos a involucrarnos en la vida pública.",
          "Es fundamental que esta relación se base en la ética. Los medios deben evitar la desinformación, las noticias falsas y la manipulación, y la política debe respetar la libertad de expresión y la autonomía de los espacios comunicativos. Si se respetan estos valores, la combinación entre comunicación y política se convierte en una fuerza poderosa: inspira a los jóvenes a involucrarse, a defender sus derechos y a trabajar por un país más justo.",
          "En conclusión, la unión responsable entre los medios de comunicación y la política es indispensable para formar una juventud informada, participativa y comprometida.",
          "No se trata solo de transmitir mensajes, sino de construir puentes que permitan que la voz de los jóvenes sea escuchada, valorada y tomada en cuenta para transformar nuestra sociedad."
    ] },
  { id: "fahrenheit-451", edicion: 2, categoria: "Sociedad", autor: "ethel-danae",
    titulo: "Fahrenheit 451", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(8, 9) },
  { id: "y-la-salud-para-cuando", edicion: 2, categoria: "Sociedad", autor: "edson-gallegos",
    titulo: "¿Y la salud para cuándo?", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(11) },
  { id: "espana-despierta-en-azul", edicion: 2, categoria: "Internacional", autor: "diego-brand",
    titulo: "España despierta en azul", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(12, 13) },
  { id: "plaga-naranja", edicion: 2, categoria: "Internacional", autor: "ines-brand",
    titulo: "Plaga Naranja", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(14) },
  { id: "donde-estan", edicion: 2, categoria: "Sociedad", autor: "redaccion",
    titulo: "¿Dónde están?", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(16, 17) },
  { id: "falso-espejo-del-fascismo", edicion: 2, categoria: "Opinión", autor: "diego-brand",
    titulo: "El falso espejo del fascismo", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(18) },
  { id: "feliz-navidad", edicion: 2, categoria: "Opinión", autor: "diego-brand",
    titulo: "¡Feliz Navidad!", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(19) },
  { id: "peso-mexicano-pierde-fuerza", edicion: 2, categoria: "Economía", autor: "gerardo-vazquez",
    titulo: "El peso mexicano pierde fuerza", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(20) },
  { id: "valor-del-conservadurismo", edicion: 2, categoria: "Opinión", autor: "frederich-cervantes",
    titulo: "El valor del conservadurismo", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(21) },
  { id: "mexico-en-el-g20", edicion: 2, categoria: "Internacional", autor: "arturo-avila",
    titulo: "México en el G20", resumen: "Lee este artículo en la revista (Edición 02).", paginas: pag2(22, 23) }
];

// Los artículos sin campo "edicion" son de la Edición 01
ARTICULOS.forEach(a => { a.edicion = a.edicion || 1; });
