/* Base de datos de la biblioteca.
   Todo lo que va después del "=" es JSON estricto. Se carga como .js y no como .json
   para que la app funcione también al abrir index.html con doble clic (sin servidor).

   Campos opcionales por libro:
   - "portadaUrl": ruta a una imagen de portada; si falta, se dibuja una portada propia.
   - "libre": { "url", "formatos", "nota" } solo si la obra se puede descargar legalmente. */
window.BIBLIOTECA = {
  "categorias": [
    { "id": "tecnico", "nombre": "Análisis Técnico" },
    { "id": "fundamental", "nombre": "Análisis Fundamental" },
    { "id": "psicologia", "nombre": "Psicología del Trading" },
    { "id": "riesgo", "nombre": "Gestión de Riesgo" },
    { "id": "cripto", "nombre": "Criptomonedas" },
    { "id": "macro", "nombre": "Macroeconomía" },
    { "id": "valor", "nombre": "Inversión en Valor" }
  ],
  "libros": [
    {
      "id": "trading-en-la-zona",
      "titulo": "Trading en la Zona",
      "original": "Trading in the Zone",
      "autor": "Mark Douglas",
      "anio": 2000,
      "categorias": ["psicologia"],
      "dificultad": "Intermedio",
      "portada": { "tono": "tinta", "motivo": "zona" },
      "claves": ["probabilidades", "disciplina", "psicotrading", "miedo", "consistencia", "mentalidad"],
      "sinopsis": "Douglas sostiene que la mayoría de los traders no falla por falta de análisis, sino por la forma en que interpreta la incertidumbre. El libro desmonta los miedos que llevan a dudar, a mover el stop o a cerrar antes de tiempo, y propone pensar en series de operaciones en lugar de en la próxima operación.",
      "ideas": [
        "Cualquier cosa puede pasar en una operación concreta, aunque el sistema tenga ventaja.",
        "No hace falta saber qué ocurrirá después para ganar dinero.",
        "Ganancias y pérdidas se reparten al azar dentro de cualquier conjunto de reglas con ventaja.",
        "Aceptar el riesgo es estar en paz con la pérdida antes de entrar, no solo colocar un stop.",
        "La consistencia es una actitud que se entrena, no un premio del mercado."
      ],
      "perfil": "Traders que ya tienen un método y no logran ejecutarlo igual dos semanas seguidas. Si todavía no operas, léelo después de un libro de fundamentos.",
      "resumen": [
        { "t": "El problema que plantea", "p": "Existe una distancia entre lo que un método podría ganar y lo que el trader gana con él. Douglas la atribuye a creencias aprendidas fuera del mercado: que equivocarse es malo, que perder es fallar, que más información elimina la duda. En un entorno sin límites externos, esas creencias se convierten en errores de ejecución." },
        { "t": "Pensar en probabilidades", "p": "La comparación central es el casino: no sabe quién ganará la próxima mano y no le importa, porque su ventaja aparece en miles de manos. El trader debería tratar cada entrada como una muestra más. Eso reduce la euforia tras una racha buena y la necesidad de revancha tras una mala." },
        { "t": "Cómo se practica", "p": "El ejercicio final pide elegir un método con reglas fijas y ejecutar una serie de veinte operaciones sin saltarse ninguna. El objetivo no es el resultado, sino comprobar que puedes seguir tus reglas. Lo que el libro no hace es darte la ventaja: esa hay que medirla aparte." }
      ]
    },
    {
      "id": "el-inversor-inteligente",
      "titulo": "El Inversor Inteligente",
      "original": "The Intelligent Investor",
      "autor": "Benjamin Graham",
      "anio": 1949,
      "categorias": ["valor", "fundamental"],
      "dificultad": "Intermedio",
      "portada": { "tono": "marfil", "motivo": "margen" },
      "claves": ["margen de seguridad", "señor mercado", "mr market", "value", "buffett", "defensivo"],
      "sinopsis": "El texto fundacional de la inversión en valor para el público general. Graham distingue entre invertir y especular, describe dos perfiles de inversor (defensivo y emprendedor) y ofrece un marco para tratar las oscilaciones del mercado como oportunidades y no como órdenes.",
      "ideas": [
        "Una acción es una parte de un negocio, no un código que se mueve en una pantalla.",
        "El Señor Mercado te ofrece precios cada día: puedes aprovecharlos o ignorarlos.",
        "El margen de seguridad protege de los errores de cálculo y de la mala suerte.",
        "El mayor enemigo del inversor suele ser su propio comportamiento.",
        "Decide primero si eres un inversor defensivo o emprendedor, y actúa en consecuencia."
      ],
      "perfil": "Personas con horizonte de años que quieren un criterio para comprar sin seguir modas. Las ediciones comentadas por Jason Zweig ayudan a actualizar los ejemplos.",
      "resumen": [
        { "t": "Invertir frente a especular", "p": "Para Graham, una inversión nace de un análisis serio, promete seguridad del capital y ofrece un rendimiento adecuado. Lo que no cumple las tres condiciones es especulación. No la prohíbe, pero pide separarla en otra cuenta y no confundirla nunca con la inversión." },
        { "t": "El Señor Mercado", "p": "Imagina un socio emocional que cada día te propone comprar tu parte o venderte la suya. Algunos días el precio es razonable y otros es absurdo. Su oferta es útil, pero su estado de ánimo no debería decirte cuánto vale el negocio." },
        { "t": "Margen de seguridad", "p": "Comprar muy por debajo de una estimación prudente del valor deja espacio para equivocarse. Es la idea que sobrevive intacta aunque los criterios numéricos del libro, pensados para la bolsa de mediados del siglo XX, necesiten adaptación." }
      ]
    },
    {
      "id": "analisis-tecnico-mercados-financieros",
      "titulo": "Análisis Técnico de los Mercados Financieros",
      "original": "Technical Analysis of the Financial Markets",
      "autor": "John J. Murphy",
      "anio": 1999,
      "categorias": ["tecnico"],
      "dificultad": "Principiante",
      "portada": { "tono": "esmeralda", "motivo": "canal" },
      "claves": ["tendencia", "soporte", "resistencia", "indicadores", "medias móviles", "chartismo", "volumen"],
      "sinopsis": "El manual de referencia del análisis técnico. Recorre la teoría de Dow, las tendencias, las figuras, el volumen, las medias móviles, los osciladores y las relaciones entre mercados, con un orden que permite usarlo como curso o como obra de consulta.",
      "ideas": [
        "El precio se mueve en tendencias, y el primer trabajo es identificar cuál domina.",
        "Soportes y resistencias intercambian su papel cuando se rompen.",
        "El volumen debería confirmar el movimiento del precio.",
        "Los osciladores ayudan más en rangos; las medias móviles, en tendencias.",
        "Divisas, bonos, materias primas y acciones se influyen entre sí."
      ],
      "perfil": "Quien empieza y necesita vocabulario y mapa general. También sirve como diccionario para traders con experiencia.",
      "resumen": [
        { "t": "Las premisas", "p": "Murphy parte de tres supuestos: el precio descuenta la información disponible, se mueve en tendencias y los comportamientos se repiten. Son hipótesis de trabajo, no leyes, y conviene leer el resto del libro con esa distinción en mente." },
        { "t": "La caja de herramientas", "p": "Los capítulos van de lo simple a lo compuesto: líneas de tendencia y canales, figuras de cambio y de continuación, volumen e interés abierto, medias móviles, osciladores y velas. Cada herramienta aparece con el contexto en el que suele funcionar peor, que es la parte más útil." },
        { "t": "Cómo aprovecharlo", "p": "No intentes aplicar todo a la vez. Elige una lectura de tendencia, un nivel y una regla de salida, y comprueba con datos históricos si aportan algo en tu mercado. El libro enseña a describir gráficos; demostrar que un patrón es rentable es trabajo tuyo." }
      ]
    },
    {
      "id": "las-velas-japonesas",
      "titulo": "Las Velas Japonesas",
      "original": "Japanese Candlestick Charting Techniques",
      "autor": "Steve Nison",
      "anio": 1991,
      "categorias": ["tecnico"],
      "dificultad": "Principiante",
      "portada": { "tono": "oxido", "motivo": "velas" },
      "claves": ["candlestick", "martillo", "envolvente", "doji", "acción del precio", "price action", "patrones"],
      "sinopsis": "La obra que popularizó en Occidente el gráfico de velas. Nison explica el origen de la técnica en el comercio de arroz japonés, detalla los patrones de una, dos y tres velas y muestra cómo combinarlos con herramientas occidentales.",
      "ideas": [
        "El cuerpo y las sombras de una vela cuentan quién controló la sesión.",
        "Un patrón solo tiene sentido según el lugar donde aparece.",
        "Las señales de giro avisan de un cambio, pero no indican hasta dónde llegará.",
        "Las velas ganan fiabilidad junto a soportes, tendencia y volumen."
      ],
      "perfil": "Principiantes que miran velas a diario sin saber leerlas, y lectores de acción del precio que quieren ir a la fuente.",
      "resumen": [
        { "t": "Leer una sola vela", "p": "La relación entre apertura, cierre, máximo y mínimo resume la pelea entre compradores y vendedores. Un cuerpo grande indica convicción; uno diminuto, equilibrio; una sombra larga, un precio que el mercado visitó y rechazó." },
        { "t": "Patrones y contexto", "p": "Martillos, envolventes, estrellas y dojis se presentan con reglas de identificación y ejemplos. Nison insiste en que un martillo tras una caída no significa lo mismo que la misma forma en medio de un rango." },
        { "t": "La combinación", "p": "La parte final une velas con líneas de tendencia, medias y osciladores. La idea es usarlas para afinar el momento de una decisión que ya tiene otros motivos, y no como señal única de entrada." }
      ]
    },
    {
      "id": "memorias-operador-de-bolsa",
      "titulo": "Memorias de un Operador de Bolsa",
      "original": "Reminiscences of a Stock Operator",
      "autor": "Edwin Lefèvre",
      "anio": 1923,
      "categorias": ["psicologia"],
      "dificultad": "Principiante",
      "portada": { "tono": "oro", "motivo": "cinta" },
      "claves": ["jesse livermore", "especulación", "historia", "tendencia", "paciencia", "novela"],
      "libre": {
        "url": "https://www.gutenberg.org/ebooks/60979",
        "formatos": "EPUB, Kindle y HTML",
        "nota": "Edición original en inglés, de dominio público en Estados Unidos. Comprueba la situación en tu país."
      },
      "sinopsis": "Novela biográfica basada en la vida de Jesse Livermore. Sigue a su protagonista desde las casas de apuestas bursátiles de su adolescencia hasta las grandes operaciones de Wall Street, con varias fortunas ganadas y perdidas por el camino.",
      "ideas": [
        "Acertar la dirección no basta: hay que saber mantener la posición.",
        "Las pérdidas se cortan pronto; promediar a la baja arruina.",
        "Los consejos ajenos salen caros, incluso cuando aciertan.",
        "La naturaleza humana cambia poco, y por eso los mercados repiten escenas."
      ],
      "perfil": "Cualquiera con curiosidad por los mercados. Se lee como una novela y es una puerta de entrada excelente antes de los manuales.",
      "resumen": [
        { "t": "El aprendizaje", "p": "El protagonista empieza anotando precios en una pizarra y descubre que ve patrones en los números. Gana en los locales donde se apuesta sobre cotizaciones y pierde al llegar a la bolsa real, porque la ejecución cambia las reglas del juego." },
        { "t": "De acertar a esperar", "p": "Con los años deja de perseguir cada movimiento y se centra en las condiciones generales del mercado. Entiende que sus mayores ganancias vinieron de quedarse quieto con una posición correcta, no de operar más." },
        { "t": "La advertencia", "p": "El relato es también una historia de ruina repetida por exceso de tamaño, consejos y orgullo. Livermore, el modelo real, terminó mal. Conviene leerlo como retrato de una mente brillante sin control de riesgo, no como un manual." }
      ]
    },
    {
      "id": "vivir-del-trading",
      "titulo": "Vivir del Trading",
      "original": "Trading for a Living",
      "autor": "Alexander Elder",
      "anio": 1993,
      "categorias": ["psicologia", "tecnico", "riesgo"],
      "dificultad": "Principiante",
      "portada": { "tono": "azul", "motivo": "triple" },
      "claves": ["triple pantalla", "diario", "2%", "disciplina", "psicotrading", "indicadores"],
      "sinopsis": "Elder, psiquiatra y trader, organiza el oficio en tres pilares: mente, método y dinero. Combina psicología individual y de masas con análisis técnico y reglas de control del riesgo, y presenta su sistema de triple pantalla.",
      "ideas": [
        "Mente, método y dinero: si falla uno, los otros dos no te sostienen.",
        "El sistema de triple pantalla filtra las entradas con un marco temporal mayor.",
        "Limitar el riesgo por operación evita que una mala racha te saque del juego.",
        "Un diario honesto enseña más que otro indicador."
      ],
      "perfil": "Quien empieza y quiere un solo libro que toque todos los frentes antes de especializarse.",
      "resumen": [
        { "t": "Mente", "p": "Elder compara la conducta del trader perdedor con una adicción: negación, promesas y vuelta a empezar. Propone tratar el trading como un oficio con normas personales y registro, y desconfiar de la excitación que produce operar." },
        { "t": "Método", "p": "La triple pantalla mira primero la tendencia en un marco mayor, después busca un retroceso con un oscilador en el marco intermedio y, por último, define la entrada en el menor. La lógica de alinear plazos es más valiosa que los indicadores concretos." },
        { "t": "Dinero", "p": "Una regla de riesgo fijo y pequeño por operación, sumada a un tope de pérdida mensual, impide el daño irreparable. Existe una versión ampliada, «El nuevo vivir del trading», que actualiza ejemplos y herramientas." }
      ]
    },
    {
      "id": "tener-exito-en-trading",
      "titulo": "Tener Éxito en Trading",
      "original": "Trade Your Way to Financial Freedom",
      "autor": "Van K. Tharp",
      "anio": 1998,
      "categorias": ["riesgo", "psicologia"],
      "dificultad": "Intermedio",
      "portada": { "tono": "grafito", "motivo": "barras" },
      "claves": ["expectativa", "múltiplos r", "tamaño de posición", "position sizing", "sistema", "esperanza matemática"],
      "sinopsis": "Una guía para diseñar un sistema de trading adaptado a uno mismo. Tharp popularizó la medición de resultados en múltiplos de R y defiende que el tamaño de la posición y las salidas influyen más que la señal de entrada.",
      "ideas": [
        "Mide cada resultado en múltiplos de R, el riesgo inicial de la operación.",
        "La expectativa por operación importa más que el porcentaje de aciertos.",
        "Las salidas determinan el perfil de ganancias; la entrada pesa menos de lo que crees.",
        "El tamaño de la posición es la palanca que te acerca a tus objetivos o a la ruina."
      ],
      "perfil": "Traders con algo de recorrido que quieren pasar de «señales» a un sistema completo y medible.",
      "resumen": [
        { "t": "Un sistema a tu medida", "p": "Antes de hablar de mercados, Tharp pide un inventario: capital, tiempo, tolerancia a la pérdida y objetivos. Un sistema rentable que no encaja contigo terminará abandonado en su primera mala racha." },
        { "t": "Expectativa y R", "p": "Si arriesgas 100 y ganas 250, el resultado es +2,5R. Expresar así todas las operaciones permite comparar estrategias distintas y calcular cuánto se espera ganar por unidad arriesgada. Un 35 % de aciertos puede ser excelente y un 80 % puede ser ruinoso." },
        { "t": "Tamaño de posición", "p": "Con la misma serie de resultados, dos tamaños distintos producen una cuenta creciente o una cuenta en cero. El libro compara varios modelos y muestra por qué esta decisión merece más tiempo que la búsqueda de entradas." }
      ]
    },
    {
      "id": "price-action-trends",
      "titulo": "Trading Price Action: Trends",
      "original": "Trading Price Action Trends",
      "autor": "Al Brooks",
      "anio": 2012,
      "categorias": ["tecnico"],
      "dificultad": "Avanzado",
      "portada": { "tono": "tinta", "motivo": "tendencia" },
      "claves": ["acción del precio", "price action", "barra a barra", "intradía", "futuros", "retrocesos"],
      "sinopsis": "Primer volumen de una trilogía sobre lectura de gráficos barra a barra. Brooks, que opera futuros intradía, analiza cómo nacen, continúan y se agotan las tendencias usando casi solo el precio.",
      "ideas": [
        "Cada barra es una barra de señal, de entrada o de contexto.",
        "En una tendencia fuerte, la mayoría de los intentos de giro fracasa.",
        "El segundo intento de entrada suele ser más limpio que el primero.",
        "Pensar en probabilidad, riesgo y recompensa a la vez evita forzar operaciones."
      ],
      "perfil": "Traders intradía con experiencia y paciencia. La prosa es densa: conviene leerlo con gráficos al lado y a ritmo lento.",
      "resumen": [
        { "t": "El enfoque", "p": "Brooks prescinde de casi todos los indicadores y clasifica el mercado en un espectro que va de la tendencia fuerte al rango estrecho. La primera pregunta siempre es en qué parte del espectro estás, porque la misma barra pide acciones opuestas en cada extremo." },
        { "t": "Lectura barra a barra", "p": "Describe barras de señal y de entrada, conteo de retrocesos, líneas de tendencia y canales. El vocabulario es propio y exige práctica, pero obliga a justificar cada decisión con lo que se ve en pantalla." },
        { "t": "Qué esperar", "p": "Es un método discrecional, así que resulta difícil de verificar con una prueba automática. Aprovéchalo para entrenar la observación y registra tus propias operaciones para saber si en tus manos aporta ventaja." }
      ]
    },
    {
      "id": "un-paso-por-delante-de-wall-street",
      "titulo": "Un Paso por Delante de Wall Street",
      "original": "One Up on Wall Street",
      "autor": "Peter Lynch",
      "anio": 1989,
      "categorias": ["fundamental"],
      "dificultad": "Principiante",
      "portada": { "tono": "esmeralda", "motivo": "escalera" },
      "claves": ["acciones", "crecimiento", "peg", "tenbagger", "empresas", "magellan"],
      "sinopsis": "El gestor del fondo Magellan explica por qué el inversor particular puede tener ventaja sobre los profesionales. Con humor y ejemplos cotidianos enseña a clasificar empresas, leer sus cuentas básicas y mantener las buenas el tiempo suficiente.",
      "ideas": [
        "Tu trabajo y tus compras te muestran empresas antes de que las siga Wall Street.",
        "Conocer un producto es el inicio de la investigación, no el final.",
        "Clasifica cada empresa: lo que esperas de una cíclica no vale para una de crecimiento.",
        "Si no puedes explicar en dos minutos por qué la tienes, no deberías tenerla."
      ],
      "perfil": "Principiantes interesados en elegir acciones y lectores que quieran una introducción amable a las cuentas de una empresa.",
      "resumen": [
        { "t": "La ventaja del aficionado", "p": "Los grandes fondos llegan tarde a las empresas pequeñas por reglas internas y miedo a destacar. El particular puede comprar sin comités, esperar sin informes trimestrales y fijarse en negocios que conoce de primera mano." },
        { "t": "Seis tipos de empresa", "p": "Lynch separa las de crecimiento lento, las estables, las de crecimiento rápido, las cíclicas, las recuperaciones y las que esconden activos. Cada tipo tiene su historia, sus cifras clave y su momento razonable de venta." },
        { "t": "Mantener el rumbo", "p": "Unas pocas acciones que se multiplican compensan muchos errores, siempre que no vendas las ganadoras demasiado pronto. Pide revisar la historia de la empresa con regularidad, no su cotización." }
      ]
    },
    {
      "id": "acciones-ordinarias-beneficios-extraordinarios",
      "titulo": "Acciones Ordinarias y Beneficios Extraordinarios",
      "original": "Common Stocks and Uncommon Profits",
      "autor": "Philip A. Fisher",
      "anio": 1958,
      "categorias": ["fundamental", "valor"],
      "dificultad": "Intermedio",
      "portada": { "tono": "marfil", "motivo": "puntos" },
      "claves": ["scuttlebutt", "crecimiento", "calidad", "quince puntos", "directivos", "largo plazo"],
      "sinopsis": "Fisher propone buscar empresas excepcionales y conservarlas durante décadas. Su lista de quince puntos evalúa producto, investigación, equipo comercial, márgenes y calidad de la dirección, con información obtenida al hablar con quienes rodean a la empresa.",
      "ideas": [
        "Habla con clientes, proveedores y competidores: saben cosas que no están en el balance.",
        "La calidad de la dirección se nota cuando vienen malas noticias.",
        "Pocas empresas muy bien conocidas valen más que muchas a medias.",
        "Si la compra se hizo bien, el momento de vender casi nunca llega."
      ],
      "perfil": "Inversores a largo plazo que ya leen cuentas anuales y quieren añadir criterio cualitativo.",
      "resumen": [
        { "t": "Investigación de campo", "p": "Fisher llama a su método «scuttlebutt»: reunir opiniones de personas que tratan con la empresa hasta formar una imagen coherente. Hoy se puede hacer con reseñas, foros profesionales y conferencias, pero el principio es el mismo." },
        { "t": "Los quince puntos", "p": "La lista pregunta por el potencial de ventas, la eficacia de la investigación, los márgenes, las relaciones laborales y la franqueza de los directivos. No es una puntuación mecánica: sirve para descubrir qué ignoras todavía." },
        { "t": "Cuándo vender", "p": "Solo ve tres motivos: que te equivocaras al comprar, que la empresa haya dejado de cumplir los criterios o que haya aparecido una oportunidad claramente mejor. Un precio alto, por sí solo, rara vez le basta." }
      ]
    },
    {
      "id": "security-analysis",
      "titulo": "Security Analysis",
      "original": "Security Analysis",
      "autor": "Benjamin Graham y David Dodd",
      "anio": 1934,
      "categorias": ["valor", "fundamental"],
      "dificultad": "Avanzado",
      "portada": { "tono": "oxido", "motivo": "libro" },
      "claves": ["valor intrínseco", "bonos", "balance", "value", "columbia", "contabilidad"],
      "sinopsis": "Escrito tras el crac de 1929, es el tratado técnico que convirtió el análisis de valores en una disciplina. Examina bonos, acciones preferentes y ordinarias con atención minuciosa a balances, cuentas de resultados y trampas contables.",
      "ideas": [
        "El valor intrínseco se justifica con hechos, no con la cotización.",
        "Las cuentas se leen con desconfianza: los beneficios se pueden maquillar.",
        "En renta fija, lo primero es la capacidad de pago en años malos.",
        "Basta saber si el valor está muy por encima o por debajo del precio; no hace falta precisión."
      ],
      "perfil": "Analistas y estudiantes con base contable. No es una lectura de iniciación: antes conviene «El Inversor Inteligente».",
      "resumen": [
        { "t": "Un método tras el desastre", "p": "Graham y Dodd escriben para un público que acababa de perderlo casi todo. Su respuesta es sustituir las promesas de crecimiento por hechos comprobables: activos, beneficios sostenidos y estructura de capital." },
        { "t": "Leer las cuentas", "p": "Buena parte del libro enseña a corregir los estados financieros: partidas extraordinarias, amortizaciones convenientes, filiales opacas. Las normas contables han cambiado, pero la actitud inquisitiva sigue vigente." },
        { "t": "Cómo abordarlo", "p": "Es largo y muchos ejemplos son de ferrocarriles y empresas desaparecidas. Funciona mejor por partes: introducción, valor intrínseco, análisis de la cuenta de resultados y balance, y después lo que tu trabajo requiera." }
      ]
    },
    {
      "id": "pequeno-libro-que-bate-al-mercado",
      "titulo": "El Pequeño Libro que Bate al Mercado",
      "original": "The Little Book That Beats the Market",
      "autor": "Joel Greenblatt",
      "anio": 2005,
      "categorias": ["valor"],
      "dificultad": "Principiante",
      "portada": { "tono": "oro", "motivo": "formula" },
      "claves": ["fórmula mágica", "roic", "earnings yield", "cuantitativo", "value", "ranking"],
      "sinopsis": "Greenblatt explica la inversión en valor con un lenguaje que podría seguir un adolescente. Su «fórmula mágica» ordena las empresas por rentabilidad del capital y por beneficio respecto al precio, y compra las que destacan en ambas listas.",
      "ideas": [
        "Comprar buenas empresas a buen precio se puede convertir en una regla sencilla.",
        "La rentabilidad del capital mide la calidad; el rendimiento del beneficio, el precio.",
        "Una estrategia puede funcionar porque a veces falla durante años y muchos la abandonan.",
        "Diversificar y mantener un calendario fijo quita emoción a la decisión."
      ],
      "perfil": "Principiantes que quieren entender el valor en una tarde y curiosos de la inversión basada en reglas.",
      "resumen": [
        { "t": "Dos preguntas", "p": "¿Es un buen negocio? ¿Está barato? Greenblatt traduce la primera en rentabilidad sobre el capital invertido y la segunda en beneficio operativo frente al valor de la empresa. El resto del libro sale de combinar ambas." },
        { "t": "La fórmula", "p": "Se ordenan las empresas según cada medida, se suman las posiciones y se compra un grupo de las mejores, renovándolo de forma periódica. La gracia está en la disciplina, no en la complejidad." },
        { "t": "Con qué cuidado leerlo", "p": "Los resultados del libro corresponden a un periodo y un mercado concretos, y una regla publicada atrae imitadores. Tómalo como una lección clara de razonamiento y contrasta los rendimientos con datos posteriores." }
      ]
    },
    {
      "id": "el-patron-bitcoin",
      "titulo": "El Patrón Bitcoin",
      "original": "The Bitcoin Standard",
      "autor": "Saifedean Ammous",
      "anio": 2018,
      "categorias": ["cripto", "macro"],
      "dificultad": "Principiante",
      "portada": { "tono": "oro", "motivo": "moneda" },
      "claves": ["btc", "dinero", "oro", "escasez", "inflación", "escuela austriaca", "crypto"],
      "sinopsis": "Una historia del dinero, desde las conchas y el oro hasta la moneda fiduciaria, que culmina en Bitcoin como alternativa de oferta limitada. Escrito desde la escuela austriaca, con una tesis firme y polémica.",
      "ideas": [
        "Un buen dinero conserva valor porque es difícil producir más.",
        "La relación entre existencias y producción ayuda a comparar bienes monetarios.",
        "Bitcoin fija su emisión por diseño, sin una autoridad que la modifique.",
        "Ammous lo ve más como reserva y capa de liquidación que como medio para pagos pequeños."
      ],
      "perfil": "Lectores que quieren entender el argumento monetario a favor de Bitcoin antes de entrar en lo técnico.",
      "resumen": [
        { "t": "Historia del dinero", "p": "Ammous recorre distintas monedas primitivas y muestra cómo dejaron de servir cuando alguien aprendió a producirlas barato. El oro sobrevivió porque su oferta anual es pequeña frente a lo ya extraído." },
        { "t": "La tesis", "p": "Según el autor, el dinero fácil de emitir empuja al consumo inmediato y al endeudamiento, mientras que el dinero sólido favorece el ahorro. Bitcoin sería la primera forma digital de escasez comprobable." },
        { "t": "Leer con contraste", "p": "Es un ensayo militante: simplifica debates económicos abiertos y dedica poco espacio a las objeciones. Gana mucho si se lee junto a una historia financiera más convencional." }
      ]
    },
    {
      "id": "mastering-bitcoin",
      "titulo": "Mastering Bitcoin",
      "original": "Mastering Bitcoin",
      "autor": "Andreas M. Antonopoulos",
      "anio": 2014,
      "categorias": ["cripto"],
      "dificultad": "Avanzado",
      "portada": { "tono": "grafito", "motivo": "bloques" },
      "claves": ["btc", "blockchain", "claves", "transacciones", "minería", "programación", "crypto"],
      "libre": {
        "url": "https://github.com/bitcoinbook/bitcoinbook",
        "formatos": "texto completo en GitHub",
        "nota": "El autor publica el contenido en abierto, en inglés. Revisa la licencia de cada edición en el repositorio."
      },
      "sinopsis": "La guía técnica de referencia sobre el funcionamiento interno de Bitcoin: claves y direcciones, transacciones, red, bloques, minería y consenso. Combina explicaciones conceptuales con ejemplos de código.",
      "ideas": [
        "Poseer bitcoin es controlar claves privadas; quien tiene las claves tiene los fondos.",
        "Una transacción gasta salidas anteriores y crea otras nuevas: no hay saldos guardados.",
        "La minería asegura el orden de las transacciones, además de emitir moneda.",
        "Verificar con un nodo propio elimina la necesidad de confiar en terceros."
      ],
      "perfil": "Desarrolladores y lectores técnicos. Los primeros capítulos también sirven a quien solo quiere entender cómo funciona una cartera.",
      "resumen": [
        { "t": "De la cartera a la red", "p": "Comienza con el pago de un café y sigue esa transacción por todo el sistema. Ese hilo permite introducir claves, firmas, propagación y confirmaciones sin perder de vista para qué sirve cada pieza." },
        { "t": "Las piezas", "p": "Los capítulos centrales explican la generación de claves, los tipos de dirección, el lenguaje de scripts, la estructura de los bloques y la regla que decide qué cadena es la válida. Hay código, pero la explicación se entiende sin ejecutarlo." },
        { "t": "Utilidad para un trader", "p": "No habla de precios. Ayuda a valorar riesgos que el gráfico no muestra: custodia, comisiones, confirmaciones y cambios de protocolo. Busca la edición más reciente, porque la tecnología ha cambiado desde 2014." }
      ]
    },
    {
      "id": "cryptoassets",
      "titulo": "Cryptoassets",
      "original": "Cryptoassets: The Innovative Investor's Guide",
      "autor": "Chris Burniske y Jack Tatar",
      "anio": 2017,
      "categorias": ["cripto", "fundamental"],
      "dificultad": "Intermedio",
      "portada": { "tono": "azul", "motivo": "red" },
      "claves": ["criptoactivos", "cartera", "valoración", "tokens", "ethereum", "correlación", "crypto"],
      "sinopsis": "Un intento temprano de analizar los criptoactivos con herramientas de inversión clásicas. Propone una clasificación, estudia su papel en una cartera diversificada y plantea métodos para valorarlos.",
      "ideas": [
        "No todos los tokens son monedas: conviene separar criptomonedas, materias primas digitales y tokens de uso.",
        "Volatilidad, correlación y rendimiento se evalúan juntos, a nivel de cartera.",
        "El uso real de la red ofrece datos fundamentales que una acción no tiene.",
        "Las burbujas y los fraudes del sector repiten patrones muy antiguos."
      ],
      "perfil": "Inversores con base financiera que quieren un marco para evaluar criptoactivos más allá del precio.",
      "resumen": [
        { "t": "Una taxonomía", "p": "El libro separa los activos por la función que cumplen: medio de pago, recurso digital o acceso a un servicio. La frontera es discutible y el sector ha creado categorías nuevas, pero preguntar para qué sirve un token sigue siendo el primer filtro." },
        { "t": "Cartera", "p": "Los autores aplican ideas de la teoría moderna de carteras y muestran el efecto de añadir una pequeña posición. Las correlaciones de aquellos años no tienen por qué mantenerse, así que conviene recalcularlas." },
        { "t": "Valoración", "p": "Exploran métricas de red, velocidad de circulación y calidad del equipo. Son aproximaciones, no precios objetivo. El capítulo sobre especulación y engaños es el que mejor ha envejecido." }
      ]
    },
    {
      "id": "nuevo-orden-mundial",
      "titulo": "Principios para Enfrentarse al Nuevo Orden Mundial",
      "original": "Principles for Dealing with the Changing World Order",
      "autor": "Ray Dalio",
      "anio": 2021,
      "categorias": ["macro"],
      "dificultad": "Intermedio",
      "portada": { "tono": "oxido", "motivo": "ciclos" },
      "claves": ["ciclos", "deuda", "imperios", "china", "divisa de reserva", "bridgewater"],
      "sinopsis": "El fundador de Bridgewater estudia el ascenso y la caída de las grandes potencias de los últimos quinientos años. Busca patrones en deuda, moneda, conflicto interno y rivalidad externa para interpretar el momento actual.",
      "ideas": [
        "Las grandes potencias siguen ciclos largos de ascenso, plenitud y declive.",
        "Los ciclos de deuda suelen acabar con la moneda perdiendo valor.",
        "El estatus de divisa de reserva se pierde despacio, después de que se debilite lo que lo sostenía.",
        "Lo que nunca has vivido puede haber ocurrido muchas veces en la historia."
      ],
      "perfil": "Inversores con horizonte largo y lectores de historia económica que quieran un marco global.",
      "resumen": [
        { "t": "El gran ciclo", "p": "Dalio combina tres fuerzas: el ciclo largo de deuda, el orden interno y el orden internacional. Cuando las tres se deterioran a la vez, aumentan las probabilidades de un cambio brusco de régimen." },
        { "t": "Los casos", "p": "Países Bajos, Reino Unido, Estados Unidos y China sirven de ejemplo con indicadores de educación, comercio, innovación y fuerza militar. Las gráficas son la mejor parte y permiten seguir el argumento de un vistazo." },
        { "t": "Límites", "p": "Hay pocos imperios que comparar y las mediciones antiguas son inciertas, así que los patrones no son predicciones. Úsalo para ampliar el rango de escenarios que consideras, no para fijar fechas." }
      ]
    },
    {
      "id": "manias-panicos-y-cracs",
      "titulo": "Manías, Pánicos y Cracs",
      "original": "Manias, Panics, and Crashes",
      "autor": "Charles P. Kindleberger",
      "anio": 1978,
      "categorias": ["macro"],
      "dificultad": "Avanzado",
      "portada": { "tono": "marfil", "motivo": "burbuja" },
      "claves": ["burbujas", "crisis", "crédito", "historia", "minsky", "prestamista de última instancia"],
      "sinopsis": "Un clásico de la historia financiera que compara crisis de varios siglos para describir su anatomía común: un cambio que entusiasma, crédito abundante, euforia, dificultades y huida.",
      "ideas": [
        "Las burbujas necesitan crédito para crecer.",
        "Una innovación real suele encender la manía; el error está en el precio, no en la historia.",
        "El fraude florece en la euforia y se descubre en el pánico.",
        "Las crisis cruzan fronteras a través del dinero, los precios y el ánimo."
      ],
      "perfil": "Lectores con interés académico por las crisis. Las ediciones posteriores, ampliadas por otros autores, incluyen episodios recientes.",
      "resumen": [
        { "t": "La anatomía", "p": "Inspirado en Hyman Minsky, Kindleberger describe una secuencia: un acontecimiento cambia las expectativas, el crédito se expande, los precios suben porque suben, algunos venden y la confianza se rompe. Las fechas cambian; las fases, mucho menos." },
        { "t": "El contagio", "p": "Una crisis local viaja por los flujos de capital, los precios de las materias primas y la psicología. El libro enseña a mirar la deuda y la financiación, y no solo el activo que protagoniza los titulares." },
        { "t": "El dilema del rescate", "p": "Un prestamista de última instancia puede frenar el pánico, pero su existencia anima a asumir más riesgo la próxima vez. El autor defiende que intervenga, con dudas honestas sobre cuándo y cuánto." }
      ]
    },
    {
      "id": "el-cisne-negro",
      "titulo": "El Cisne Negro",
      "original": "The Black Swan",
      "autor": "Nassim Nicholas Taleb",
      "anio": 2007,
      "categorias": ["riesgo", "psicologia"],
      "dificultad": "Intermedio",
      "portada": { "tono": "grafito", "motivo": "cisne" },
      "claves": ["colas gruesas", "incertidumbre", "azar", "eventos extremos", "narrativa", "opciones"],
      "sinopsis": "Taleb estudia los sucesos raros, de impacto enorme y explicables solo a posteriori. Critica los modelos que suponen un mundo suave y propone organizarse para sobrevivir a lo que no se puede prever.",
      "ideas": [
        "En los mercados, unos pocos días concentran buena parte del resultado.",
        "Que algo no haya pasado no prueba que sea imposible.",
        "Inventamos historias para explicar el pasado y creemos que lo entendimos.",
        "Es más útil limitar la exposición a lo desastroso que intentar predecirlo."
      ],
      "perfil": "Cualquiera que use estadísticas históricas para decidir cuánto arriesgar. El tono es combativo y divaga a propósito.",
      "resumen": [
        { "t": "Dos mundos", "p": "En uno, como la estatura, ningún caso cambia el promedio. En el otro, como la riqueza o los rendimientos bursátiles, un solo caso puede dominar el total. Aplicar las herramientas del primero al segundo es, para Taleb, el error central de las finanzas." },
        { "t": "Por qué no lo vemos", "p": "Buscamos confirmaciones, olvidamos a los que fracasaron y construimos relatos ordenados. El pavo alimentado durante mil días tiene cada vez más datos a favor de su seguridad hasta la víspera de la fiesta." },
        { "t": "Qué hacer", "p": "Propone combinar una gran parte muy conservadora con apuestas pequeñas de pérdida limitada y ganancia abierta. Para un trader, la lección mínima es que el stop puede no ejecutarse donde esperas y que el apalancamiento convierte lo raro en definitivo." }
      ]
    },
    {
      "id": "mathematics-of-money-management",
      "titulo": "The Mathematics of Money Management",
      "original": "The Mathematics of Money Management",
      "autor": "Ralph Vince",
      "anio": 1992,
      "categorias": ["riesgo"],
      "dificultad": "Avanzado",
      "portada": { "tono": "azul", "motivo": "campana" },
      "claves": ["f óptima", "kelly", "tamaño de posición", "crecimiento geométrico", "drawdown", "matemáticas"],
      "sinopsis": "Tratado matemático sobre cuánto arriesgar. Vince desarrolla la fracción óptima, emparentada con el criterio de Kelly, y estudia el crecimiento geométrico del capital y la gestión conjunta de varias posiciones.",
      "ideas": [
        "Para cada serie de resultados existe una fracción que maximiza el crecimiento.",
        "Arriesgar más que esa fracción reduce el crecimiento y aumenta las caídas.",
        "Reinvertir convierte el orden y el tamaño de las pérdidas en algo decisivo.",
        "Ningún tamaño de posición convierte en ganador un sistema con expectativa negativa."
      ],
      "perfil": "Traders cuantitativos cómodos con estadística y álgebra. Para una primera aproximación, mejor empezar por Van Tharp.",
      "resumen": [
        { "t": "La curva", "p": "Si representas el crecimiento final frente a la fracción arriesgada, aparece una curva con un máximo. A la izquierda se crece menos con más calma; a la derecha se crece menos con mucho más sufrimiento, hasta la ruina." },
        { "t": "Fracción óptima", "p": "Vince calcula ese máximo a partir de los resultados de las operaciones. Es un límite teórico muy agresivo: las caídas que implica resultan insoportables para casi cualquier persona, y el valor cambia con datos nuevos." },
        { "t": "Uso práctico", "p": "Muchos lectores operan con una pequeña parte de lo que indica la fórmula. El aprendizaje duradero es saber que existe un punto a partir del cual arriesgar más es peor en todos los sentidos." }
      ]
    },
    {
      "id": "los-magos-del-mercado",
      "titulo": "Los Magos del Mercado",
      "original": "Market Wizards",
      "autor": "Jack D. Schwager",
      "anio": 1989,
      "categorias": ["psicologia", "riesgo"],
      "dificultad": "Principiante",
      "portada": { "tono": "esmeralda", "motivo": "voces" },
      "claves": ["entrevistas", "paul tudor jones", "ed seykota", "bruce kovner", "traders", "disciplina"],
      "sinopsis": "Una colección de entrevistas a traders destacados, entre ellos Paul Tudor Jones, Ed Seykota y Bruce Kovner. Los métodos son muy distintos, a menudo opuestos, y ahí está su interés: lo común aparece en la disciplina y el control de pérdidas.",
      "ideas": [
        "No existe un único método correcto; sí hay uno que encaja contigo.",
        "Casi todos los entrevistados colocan el control de pérdidas por delante de la entrada.",
        "Muchos quebraron o perdieron mucho antes de tener éxito.",
        "No tener posición también es una decisión."
      ],
      "perfil": "Lectores de cualquier nivel que quieren conocer estilos reales antes de escoger el suyo.",
      "resumen": [
        { "t": "Las entrevistas", "p": "Schwager pregunta por los comienzos, los errores y las reglas. Hay operadores de futuros y divisas, inversores en acciones y sistemáticos puros. La variedad es el mejor antídoto contra quien asegura tener la única forma de operar." },
        { "t": "Lo que se repite", "p": "Riesgo pequeño por idea, pérdidas cortas, independencia de criterio y mucho trabajo. La confianza aparece como consecuencia de la preparación y no como un rasgo de nacimiento." },
        { "t": "El sesgo", "p": "Solo se entrevista a quienes ganaron. Otros aplicaron ideas parecidas y no están en el libro. Por eso sirve como fuente de preguntas y de principios de riesgo, más que como prueba de que un método funciona." }
      ]
    }
  ],
  "rutas": [
    {
      "id": "de-cero-a-trader",
      "titulo": "De cero a trader rentable",
      "descripcion": "Los cimientos en orden: primero el oficio, después el gráfico y, antes de arriesgar dinero, el tamaño de la posición y la cabeza.",
      "nivel": "Principiante",
      "pasos": [
        { "libro": "memorias-operador-de-bolsa", "motivo": "Conoce el terreno y sus peligros con una historia." },
        { "libro": "analisis-tecnico-mercados-financieros", "motivo": "Aprende el vocabulario y la lectura básica de un gráfico." },
        { "libro": "vivir-del-trading", "motivo": "Une mente, método y dinero en un primer plan." },
        { "libro": "tener-exito-en-trading", "motivo": "Mide tu sistema en múltiplos de R antes de escalarlo." },
        { "libro": "trading-en-la-zona", "motivo": "Ejecuta tus reglas sin negociar contigo." }
      ]
    },
    {
      "id": "accion-del-precio",
      "titulo": "Domina la acción del precio",
      "descripcion": "De la estructura general a la lectura barra a barra, con un cierre que obliga a pensar en probabilidades.",
      "nivel": "Intermedio",
      "pasos": [
        { "libro": "analisis-tecnico-mercados-financieros", "motivo": "Tendencia, soportes y resistencias: el mapa." },
        { "libro": "las-velas-japonesas", "motivo": "Qué cuenta cada vela y dónde importa." },
        { "libro": "price-action-trends", "motivo": "Lectura detallada de tendencias y retrocesos." },
        { "libro": "trading-en-la-zona", "motivo": "Acepta que un buen patrón también falla." }
      ]
    },
    {
      "id": "inversor-en-valor",
      "titulo": "Piensa como inversor en valor",
      "descripcion": "Para quien compra negocios y no cotizaciones. Empieza con lecturas amables y termina en el tratado original.",
      "nivel": "Intermedio",
      "pasos": [
        { "libro": "pequeno-libro-que-bate-al-mercado", "motivo": "La idea completa, explicada en una tarde." },
        { "libro": "un-paso-por-delante-de-wall-street", "motivo": "Busca empresas en lo que ya conoces." },
        { "libro": "el-inversor-inteligente", "motivo": "Margen de seguridad y temperamento." },
        { "libro": "acciones-ordinarias-beneficios-extraordinarios", "motivo": "Añade la calidad del negocio y de su dirección." },
        { "libro": "security-analysis", "motivo": "El método técnico, con cuentas delante." }
      ]
    },
    {
      "id": "sobrevivir-primero",
      "titulo": "Sobrevivir primero: riesgo y tamaño",
      "descripcion": "Cuánto arriesgar, por qué las rachas malas son peores de lo que parecen y qué hacer con lo que ningún modelo previó.",
      "nivel": "Avanzado",
      "pasos": [
        { "libro": "los-magos-del-mercado", "motivo": "Escucha cómo hablan del riesgo los que duraron." },
        { "libro": "tener-exito-en-trading", "motivo": "Expectativa y tamaño de posición." },
        { "libro": "el-cisne-negro", "motivo": "Los límites de tus estadísticas." },
        { "libro": "mathematics-of-money-management", "motivo": "La matemática del crecimiento y la ruina." }
      ]
    },
    {
      "id": "dinero-ciclos-cripto",
      "titulo": "Dinero, ciclos y cripto",
      "descripcion": "El contexto macro que falta en casi toda conversación sobre criptomonedas, y la tecnología que hay debajo.",
      "nivel": "Intermedio",
      "pasos": [
        { "libro": "manias-panicos-y-cracs", "motivo": "Reconoce la anatomía de una burbuja." },
        { "libro": "nuevo-orden-mundial", "motivo": "Deuda, divisas y ciclos largos." },
        { "libro": "el-patron-bitcoin", "motivo": "El argumento monetario, en su versión más firme." },
        { "libro": "cryptoassets", "motivo": "Un marco para analizar y ponderar tokens." },
        { "libro": "mastering-bitcoin", "motivo": "Cómo funciona por dentro." }
      ]
    }
  ]
};
