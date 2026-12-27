/* Base de datos de la biblioteca.
   Todo lo que va después del "=" es JSON estricto. Se carga como .js y no como .json
   para que la app funcione también al abrir index.html con doble clic (sin servidor).

   Solo entran obras gratuitas, legales y en español. Campo obligatorio:
   - "libre": { "url", "formatos", "nota" }, con el enlace a la fuente que la ofrece.

   Campos opcionales por libro:
   - "portadaUrl": ruta a una imagen de portada; si falta, se dibuja una portada propia.
   - "anio": puede ser null si la publicación no indica fecha. */
window.BIBLIOTECA = {
  "categorias": [
    {
      "id": "tecnico",
      "nombre": "Análisis Técnico"
    },
    {
      "id": "fundamental",
      "nombre": "Análisis Fundamental"
    },
    {
      "id": "psicologia",
      "nombre": "Psicología del Trading"
    },
    {
      "id": "riesgo",
      "nombre": "Gestión de Riesgo"
    },
    {
      "id": "cripto",
      "nombre": "Criptomonedas"
    },
    {
      "id": "macro",
      "nombre": "Macroeconomía"
    },
    {
      "id": "valor",
      "nombre": "Inversión en Valor"
    }
  ],
  "libros": [
    {
      "id": "valoracion-de-empresas-y-sensatez",
      "titulo": "Valoración de Empresas y Sensatez",
      "original": "Valoración de Empresas y Sensatez",
      "autor": "Pablo Fernández",
      "anio": 2018,
      "categorias": [
        "valor",
        "fundamental"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "esmeralda",
        "motivo": "balanza"
      },
      "claves": [
        "valor y precio",
        "descuento de flujos",
        "PER",
        "WACC",
        "beta",
        "prima de riesgo",
        "IESE"
      ],
      "libre": {
        "url": "https://web.iese.edu/PabloFernandez/LibroVyS/valuation%20VyS.html",
        "formatos": "PDF por capítulos",
        "nota": "El propio autor, profesor del IESE, lo ofrece gratis. Desde el índice, cada capítulo se descarga en SSRN; puede pedirte un registro gratuito."
      },
      "sinopsis": "Un libro de 64 capítulos sobre cómo valorar empresas y, sobre todo, sobre cómo se valoran mal. Pablo Fernández recorre múltiplos, dividendos y descuento de flujos, y dedica muchas páginas a casos reales y a errores frecuentes de analistas, tribunales y libros de texto.",
      "ideas": [
        "Valor y precio son cosas distintas: una valoración es una opinión razonada, el precio es lo que se paga.",
        "La mayoría de los errores nace de la falta de oficio: sensatez, experiencia y algo de técnica.",
        "Muchas fórmulas añaden complicación sin mejorar el resultado.",
        "Las betas y las primas de riesgo calculadas con datos históricos merecen desconfianza.",
        "Los múltiplos son útiles para contrastar, no para decidir por sí solos."
      ],
      "perfil": "Inversores en valor y estudiantes de finanzas con base contable. Si empiezas, lee primero el capítulo 1 y los ejemplos sencillos.",
      "resumen": [
        {
          "t": "Para qué sirve valorar",
          "p": "El primer capítulo ordena los métodos: los que parten del balance, los que usan la cuenta de resultados, los mixtos y los que descuentan flujos de caja. También aclara la diferencia entre el valor para un comprador concreto y el precio que finalmente se acuerda."
        },
        {
          "t": "Lo fundamental y lo innecesario",
          "p": "El segundo capítulo parte de algo sencillo, valorar un bono del Estado, y traslada la idea a deuda y acciones. Después enumera las complicaciones que se suelen añadir, como la beta, el WACC o las distintas teorías sobre el ahorro de impuestos, y pregunta cuáles hacen falta."
        },
        {
          "t": "Errores y casos",
          "p": "Buena parte del libro son casos: ofertas públicas, expropiaciones, sentencias judiciales, empresas de internet y burbujas. Hay además una colección de errores habituales y de preguntas resueltas, muy útil para revisar tus propias valoraciones."
        }
      ]
    },
    {
      "id": "el-mercado-de-valores-cnmv",
      "titulo": "El Mercado de Valores y los Productos de Inversión",
      "original": "El Mercado de Valores y los Productos de Inversión",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "fundamental",
        "riesgo"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "marfil",
        "motivo": "columnas"
      },
      "claves": [
        "manual para universitarios",
        "renta fija",
        "acciones",
        "derivados",
        "fondos",
        "fraude",
        "MiFID"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/ManualUniversitarios.pdf",
        "formatos": "PDF",
        "nota": "Manual para universitarios publicado por el supervisor de los mercados españoles. La normativa que cita es la de España."
      },
      "sinopsis": "Un manual de base muy completo. Explica cómo funcionan los mercados de valores, qué es cada producto (renta fija, acciones, derivados y fondos), cómo decidir según tu perfil y cómo reconocer un fraude.",
      "ideas": [
        "Más rentabilidad esperada implica asumir más riesgo.",
        "Diversificar reduce el riesgo, pero nunca lo elimina.",
        "El perfil del inversor depende tanto de su capacidad de asumir pérdidas como de su disposición a hacerlo.",
        "Una entidad no autorizada que promete ganancias es una forma segura de perder dinero."
      ],
      "perfil": "Quien parte de cero y quiere entender los productos antes de mirar un gráfico. Se lee por temas.",
      "resumen": [
        {
          "t": "Fundamentos",
          "p": "Empieza por el papel de los mercados: poner en contacto a quien tiene ahorro con quien necesita financiación. Distingue el mercado primario del secundario y presenta la relación entre rentabilidad y riesgo, con una lista de los riesgos que puede correr un inversor."
        },
        {
          "t": "Los productos",
          "p": "El bloque más largo describe renta fija, acciones, derivados y fondos de inversión: qué derechos dan, de dónde sale su rendimiento y qué puede salir mal en cada uno."
        },
        {
          "t": "Decidir y protegerse",
          "p": "La última parte trata el perfil del inversor, los intermediarios, el seguimiento de la cartera y los llamados chiringuitos financieros. Incluye también temas de psicología de la inversión, finanzas sostenibles y empresas fintech."
        }
      ]
    },
    {
      "id": "como-invertir-en-bolsa-cnmv",
      "titulo": "Cómo Invertir en Bolsa",
      "original": "Cómo Invertir en Bolsa",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "fundamental"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "azul",
        "motivo": "hitos"
      },
      "claves": [
        "bolsa",
        "acciones",
        "bróker",
        "comisiones",
        "perfil",
        "estafas",
        "primeros pasos"
      ],
      "libre": {
        "url": "https://www.cnmv.es/docportal/publicaciones/guias/guia_como_invertir_en_bolsa.pdf",
        "formatos": "PDF",
        "nota": "Guía oficial de la CNMV. Los registros y las normas que menciona son los de España; en otro país consulta a su supervisor."
      },
      "sinopsis": "Una guía corta y práctica que divide el proceso en tres pasos: qué revisar antes de invertir, qué mirar en el momento de hacerlo y cómo seguir la inversión después. Termina con señales de alerta sobre estafas.",
      "ideas": [
        "Antes de invertir, controla tus gastos, tus deudas caras y tu fondo de emergencia.",
        "Las acciones no tienen una rentabilidad conocida ni predecible.",
        "Comprueba siempre que el intermediario esté autorizado antes de enviar dinero.",
        "Las comisiones reducen el resultado: compáralas según cuánto vayas a operar."
      ],
      "perfil": "Personas que nunca han comprado una acción y quieren saber por dónde empezar en una tarde.",
      "resumen": [
        {
          "t": "Antes de invertir",
          "p": "La guía recuerda que invertir es solo una parte de la planificación. Con deudas de interés alto, suele convenir pagarlas primero. Después propone definir objetivos con importe y plazo, y medir la tolerancia al riesgo tanto en dinero como en nervios."
        },
        {
          "t": "Al invertir",
          "p": "Explica cómo elegir un intermediario, abrir una cuenta de valores y dar órdenes, qué tarifas se pagan y qué información te deben. Avisa de que las llamadas acciones fraccionadas no son acciones a tu nombre, sino un contrato con el intermediario."
        },
        {
          "t": "Después",
          "p": "Comprar no termina el trabajo: hay que revisar la inversión y mantener el rumbo cuando el mercado cae. El apartado de fraudes ayuda a reconocer ofertas que conviene rechazar."
        }
      ]
    },
    {
      "id": "psicologia-economica-para-inversores",
      "titulo": "Psicología Económica para Inversores",
      "original": "Psicología Económica para Inversores",
      "autor": "CNMV",
      "anio": 2019,
      "categorias": [
        "psicologia"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "oro",
        "motivo": "laberinto"
      },
      "claves": [
        "sesgos",
        "kahneman",
        "economía conductual",
        "aversión a las pérdidas",
        "confirmación",
        "anclaje",
        "psicotrading"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/Psicologia_economica_para_inversores.pdf",
        "formatos": "PDF",
        "nota": "Guía oficial de la CNMV, de 33 páginas."
      },
      "sinopsis": "Una introducción breve a la economía conductual aplicada a invertir. Contrasta al inversor racional de los manuales con el real, describe los sesgos más comunes al decidir y propone estrategias para reducir su efecto.",
      "ideas": [
        "La mayoría de las decisiones se toma de forma rápida e intuitiva.",
        "Buscamos la información que nos da la razón y olvidamos la contraria.",
        "El miedo a perder puede llevar a mantener una mala inversión hasta perderlo todo.",
        "Creer que se controla el mercado empuja a asumir demasiado riesgo.",
        "Los sesgos no desaparecen, pero se pueden mitigar con método."
      ],
      "perfil": "Cualquier trader o inversor. Es el mejor sustituto gratuito para empezar con el psicotrading.",
      "resumen": [
        {
          "t": "Dos formas de pensar",
          "p": "La guía usa la distinción de Daniel Kahneman entre un sistema rápido, emocional y automático, y otro lento y analítico. El primero resuelve bien casi todo el día a día, pero comete errores previsibles, y al invertir esos errores cuestan dinero."
        },
        {
          "t": "Los sesgos",
          "p": "Repasa, con ejemplos de inversión, la ilusión de control, la confirmación, el anclaje en un precio pasado, la autoridad, el efecto halo, la imitación, la aversión a las pérdidas, la inercia y el optimismo, entre otros."
        },
        {
          "t": "Qué hacer",
          "p": "Analiza las fases de una decisión de inversión y propone estrategias de mitigación. Puedes aplicarla así: después de cada operación, anota qué sesgo pudo influir y revisa si se repite."
        }
      ]
    },
    {
      "id": "opciones-y-futuros-cnmv",
      "titulo": "Opciones y Futuros",
      "original": "Opciones y Futuros",
      "autor": "CNMV",
      "anio": 2020,
      "categorias": [
        "riesgo"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "oxido",
        "motivo": "bifurcacion"
      },
      "claves": [
        "derivados",
        "cobertura",
        "apalancamiento",
        "garantías",
        "call",
        "put",
        "forward"
      ],
      "libre": {
        "url": "https://internet.cnmv.es/DocPortal/Publicaciones/Guias/G02_OOFF.pdf",
        "formatos": "PDF",
        "nota": "Guía oficial de la CNMV, de 55 páginas."
      },
      "sinopsis": "Explica los derivados desde cero, con el ejemplo de la compraventa de un piso a nueve meses. A partir de ahí presenta futuros y opciones, las garantías, el apalancamiento y la diferencia entre cubrirse y especular.",
      "ideas": [
        "Un derivado puede reducir un riesgo que ya tienes o crear uno nuevo.",
        "El precio de un futuro sale del precio actual, los intereses y los dividendos, no de una predicción.",
        "Las garantías respaldan el compromiso; no son el máximo que puedes perder.",
        "El apalancamiento multiplica tanto las ganancias como las pérdidas."
      ],
      "perfil": "Quien quiere operar futuros u opciones y necesita entender el riesgo antes que la estrategia.",
      "resumen": [
        {
          "t": "Del piso al futuro",
          "p": "Una compradora no necesita la casa hasta dentro de nueve meses y negocia hoy el precio. Sumando intereses y gastos y restando el alquiler se llega a un precio justo. Un futuro financiero funciona igual, pero en un mercado organizado."
        },
        {
          "t": "Mercado y garantías",
          "p": "Que el contrato se negocie en un mercado organizado permite cerrar la posición antes del vencimiento y reduce el riesgo de que la otra parte incumpla. A cambio, ambas partes deben aportar garantías mientras mantienen la posición."
        },
        {
          "t": "Cubrir o apostar",
          "p": "Con el activo en cartera, un derivado puede proteger frente a una caída. Sin él, es una apuesta sobre la dirección del precio, y la guía advierte de que entonces existe riesgo de perder toda la inversión."
        }
      ]
    },
    {
      "id": "manual-opciones-meff",
      "titulo": "Manual Básico para Operar con Opciones",
      "original": "Manual Básico para Operar con Opciones",
      "autor": "MEFF (BME)",
      "anio": 2022,
      "categorias": [
        "riesgo"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "tinta",
        "motivo": "pago"
      },
      "claves": [
        "opciones",
        "call",
        "put",
        "prima",
        "volatilidad",
        "delta",
        "spread",
        "straddle",
        "cobertura",
        "estrategias"
      ],
      "libre": {
        "url": "https://www.bolsasymercados.es/dam/descargas/estudios/manual-basico-para-operar-opciones-meff-es.pdf",
        "formatos": "PDF",
        "nota": "Publicado por el mercado español de derivados. Los contratos descritos son los de MEFF; la teoría sirve para cualquier mercado."
      },
      "sinopsis": "El manual del mercado español de derivados. La primera parte explica qué es una opción y qué mueve su prima; la segunda reúne 21 estrategias, cada una con su gráfico y con la forma de transformarla en otra si cambian tus expectativas.",
      "ideas": [
        "Antes de elegir estrategia: cuánto quieres ganar, cuánto arriesgar y qué esperas del mercado.",
        "El comprador de una opción puede perder como máximo la prima.",
        "El vendedor asume un riesgo que puede ser ilimitado.",
        "La prima depende del precio, el plazo, la volatilidad, los tipos y los dividendos.",
        "Una put comprada sobre acciones en cartera actúa como un seguro."
      ],
      "perfil": "Traders que ya conocen los conceptos básicos de derivados. Antes conviene la guía «Opciones y Futuros».",
      "resumen": [
        {
          "t": "Las piezas",
          "p": "Call, put, precio de ejercicio, prima, valor intrínseco y extrínseco, delta. El manual los presenta uno a uno y muestra cómo el paso del tiempo cambia la curva de beneficio de una opción."
        },
        {
          "t": "Cobertura",
          "p": "Explica las puts y calls protectoras y las cubiertas, además de cómo reproducir la compra o venta de acciones combinando opciones. Es la parte más útil para quien quiere controlar el riesgo de una cartera."
        },
        {
          "t": "El catálogo de estrategias",
          "p": "Túneles, spreads, mariposas, conos, cunas y ratios aparecen ordenados según lo que esperas de la tendencia y de la volatilidad. Fíjate siempre en la zona de pérdida máxima antes que en la de beneficio."
        }
      ]
    },
    {
      "id": "curso-analisis-fundamental-y-tecnico",
      "titulo": "Introducción al Mercado de Valores, Análisis Fundamental y Técnico",
      "original": "Introducción al Mercado de Valores, Análisis Fundamental y Técnico",
      "autor": "Enrique Castellanos (Instituto BME)",
      "anio": 2019,
      "categorias": [
        "tecnico",
        "fundamental"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "grafito",
        "motivo": "soportes"
      },
      "claves": [
        "soportes",
        "resistencias",
        "dow",
        "chartismo",
        "medias móviles",
        "MACD",
        "PER",
        "ratios",
        "órdenes"
      ],
      "libre": {
        "url": "https://www.caixabank.com/deployedfiles/caixabank/Estaticos/PDFs/aula/CABK_Curso_Introd_Mercado_A_Fundamental_A_Tecnico.pdf",
        "formatos": "PDF",
        "nota": "Diapositivas de un curso de Aula CaixaBank impartido por el Instituto BME. Son 74 páginas, más esquemáticas que un libro."
      },
      "sinopsis": "El material de un curso que cubre en 74 páginas lo esencial de los dos enfoques: cómo se ejecutan las órdenes, qué dicen los ratios de una empresa y cómo se lee un gráfico con tendencias, soportes, figuras y medias móviles.",
      "ideas": [
        "Una orden de mercado asegura la ejecución, no el precio; una limitada, al revés.",
        "Un PER solo es alto o bajo comparado con su historia, su sector o el mercado.",
        "Un soporte roto suele pasar a ser resistencia, y al revés.",
        "La media móvil suaviza el precio y, por eso, siempre llega con retraso."
      ],
      "perfil": "Principiantes que quieren una visión rápida del análisis técnico y del fundamental antes de comprar un manual.",
      "resumen": [
        {
          "t": "El mercado por dentro",
          "p": "Describe horarios, subastas y tipos de órdenes con ejemplos sobre el libro de órdenes. Es la parte que muchos cursos se saltan y la que explica por qué a veces compras más caro de lo que veías en pantalla."
        },
        {
          "t": "Fundamental",
          "p": "Presenta ratios de solvencia y rentabilidad, PER, precio sobre valor contable y rentabilidad por dividendo, con el tipo de empresa en el que cada uno resulta engañoso."
        },
        {
          "t": "Técnico",
          "p": "Parte de la teoría de Dow, define tendencias, soportes y resistencias, muestra las principales figuras y termina con medias móviles e indicadores como el MACD. Tómalo como vocabulario: el curso no demuestra que esas señales sean rentables."
        }
      ]
    },
    {
      "id": "la-economia-core-macro",
      "titulo": "La Economía 2.0: Macroeconomía",
      "original": "La Economía 2.0: Macroeconomía",
      "autor": "Equipo de CORE Econ",
      "anio": null,
      "categorias": [
        "macro"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "azul",
        "motivo": "globo"
      },
      "claves": [
        "inflación",
        "desempleo",
        "bancos centrales",
        "tipos de cambio",
        "demanda agregada",
        "crisis financieras",
        "política monetaria"
      ],
      "libre": {
        "url": "https://books.core-econ.org/the-economy/es/index.html",
        "formatos": "lectura en línea, EPUB y aplicación Android",
        "nota": "Libro de acceso abierto con licencia Creative Commons (BY-NC-ND). La página incluye también el tomo de microeconomía."
      },
      "sinopsis": "Un libro universitario completo y moderno, gratuito y con gráficos interactivos. En diez unidades explica empleo, inflación, política monetaria y fiscal, dinero y deuda, tipos de cambio y crisis financieras, siempre a partir de casos reales.",
      "ideas": [
        "El mercado laboral de toda la economía determina salarios, empleo y paro.",
        "Los choques de demanda y de oferta mueven a la vez la inflación y el desempleo.",
        "Deuda, dinero y sector financiero son esenciales para que funcione la economía.",
        "Los mercados financieros mundiales limitan lo que puede hacer cada país.",
        "Los desequilibrios acumulados pueden acabar en cambios bruscos y catastróficos."
      ],
      "perfil": "Traders de divisas, índices o materias primas que siguen los datos económicos y quieren entender por qué mueven los precios.",
      "resumen": [
        {
          "t": "Empleo e inflación",
          "p": "Las primeras cinco unidades construyen el modelo básico: mercado laboral, demanda agregada, inflación y las herramientas de los gobiernos para suavizar los ciclos. Es la base para interpretar un dato de empleo o de precios."
        },
        {
          "t": "Finanzas y mundo",
          "p": "Las unidades 6 a 8 son las más cercanas al trader: deuda y mercados financieros, tipos de cambio y política económica global, y la dinámica de las crisis."
        },
        {
          "t": "Cómo leerlo",
          "p": "No hace falta seguir el orden. Un buen recorrido para mercados es la unidad 4, la 6, la 7 y la 8. Las definiciones emergentes y las preguntas con respuesta inmediata ayudan a estudiar por cuenta propia."
        }
      ]
    },
    {
      "id": "bitcoin-libro-blanco",
      "titulo": "Bitcoin: Un Sistema de Efectivo Electrónico Usuario-a-Usuario",
      "original": "Bitcoin: A Peer-to-Peer Electronic Cash System",
      "autor": "Satoshi Nakamoto",
      "anio": 2008,
      "categorias": [
        "cripto"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "oro",
        "motivo": "hoja"
      },
      "claves": [
        "btc",
        "whitepaper",
        "libro blanco",
        "doble gasto",
        "prueba de trabajo",
        "minería",
        "crypto"
      ],
      "libre": {
        "url": "https://bitcoin.org/files/bitcoin-paper/bitcoin_es_latam.pdf",
        "formatos": "PDF",
        "nota": "Traducción al español de Ángel León, alojada en bitcoin.org."
      },
      "sinopsis": "El documento de pocas páginas con el que empezó todo. Propone un sistema de pagos entre personas sin institución financiera en medio y resuelve el problema del doble gasto con una cadena de pruebas de trabajo.",
      "ideas": [
        "El problema de fondo es confiar en un tercero para cada pago.",
        "La red ordena las transacciones en una cadena pública que no se puede rehacer sin repetir el trabajo.",
        "El sistema es seguro mientras la mayoría del poder de cálculo sea honesta.",
        "La recompensa por minar paga la seguridad de la red."
      ],
      "perfil": "Cualquiera que opere criptomonedas y quiera leer la fuente. La introducción y las conclusiones se entienden sin conocimientos técnicos.",
      "resumen": [
        {
          "t": "El problema",
          "p": "El comercio en internet depende de intermediarios que median en disputas, y eso encarece los pagos e impide que sean definitivos. Nakamoto propone sustituir esa confianza por pruebas criptográficas."
        },
        {
          "t": "La solución",
          "p": "Cada transacción se anuncia a la red y se agrupa en bloques enlazados. Añadir un bloque cuesta trabajo de cálculo, así que cambiar el pasado obligaría a rehacer todo lo posterior. La cadena más larga es la que la red da por buena."
        },
        {
          "t": "Leerlo hoy",
          "p": "No habla de inversión ni de precio. Sirve para distinguir lo que Bitcoin prometió de lo que se le atribuye después. La parte de probabilidades puede saltarse en una primera lectura."
        }
      ]
    },
    {
      "id": "confusion-de-confusiones",
      "titulo": "Confusión de Confusiones",
      "original": "Confusión de Confusiones",
      "autor": "José de la Vega",
      "anio": 1688,
      "categorias": [
        "psicologia"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "oxido",
        "motivo": "enredo"
      },
      "claves": [
        "historia",
        "ámsterdam",
        "bolsa",
        "especulación",
        "clásico",
        "siglo xvii",
        "diálogos"
      ],
      "libre": {
        "url": "https://www.dbnl.org/tekst/vega002conf01_01/",
        "formatos": "lectura en línea",
        "nota": "Texto original en la biblioteca digital DBNL de los Países Bajos. Los menús están en neerlandés y el libro en castellano del siglo XVII."
      },
      "sinopsis": "Uno de los primeros libros escritos sobre la bolsa, publicado en español en Ámsterdam en 1688. En cuatro diálogos describe el negocio de las acciones, sus trucos y el carácter de quienes lo practican.",
      "ideas": [
        "La especulación, la euforia y el pánico existen desde que existen las acciones.",
        "El autor escribe para entretener, para explicar el negocio y para advertir de sus trampas.",
        "Quien no entiende el juego sirve de ganancia a quien lo entiende.",
        "Las emociones de los especuladores han cambiado muy poco en más de tres siglos."
      ],
      "perfil": "Amantes de la historia y lectores pacientes: el castellano barroco exige esfuerzo. Es una curiosidad valiosa, no un manual.",
      "resumen": [
        {
          "t": "El propósito",
          "p": "En el prólogo, De la Vega da tres motivos: distraer el ocio, describir a los profanos un negocio que considera el más real y útil de Europa, y retratar las artimañas de los tahúres que lo ensucian, para que a muchos les sirva de escarmiento."
        },
        {
          "t": "La forma",
          "p": "Son cuatro diálogos llenos de referencias clásicas, juegos de palabras y exageraciones. El estilo retrata bien el ambiente, aunque obliga a leer despacio."
        },
        {
          "t": "Por qué leerlo",
          "p": "Permite comprobar que muchas conductas que hoy se atribuyen a las redes sociales o a las criptomonedas ya se contaban en 1688. Basta con el prólogo y el primer diálogo para hacerse una idea."
        }
      ]
    },
    {
      "id": "doce-claves-analisis-tecnico",
      "titulo": "12 claves para entender el Análisis Técnico",
      "original": "12 claves para entender el Análisis Técnico",
      "autor": "Self Bank (Singular Bank)",
      "anio": null,
      "categorias": [
        "tecnico"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "esmeralda",
        "motivo": "velas"
      },
      "claves": [
        "chartismo",
        "velas japonesas",
        "teoría de Dow",
        "soporte",
        "resistencia",
        "RSI",
        "MACD",
        "estocástico",
        "Elliott",
        "stop loss",
        "gestión monetaria"
      ],
      "libre": {
        "url": "https://docs.selfbank.es/productos/docs/12_claves_analisis_tecnico.pdf",
        "formatos": "PDF, 25 páginas",
        "nota": "Guía que el banco ofrece en su web. Es material de una entidad que vende servicios de inversión."
      },
      "sinopsis": "Un repaso visual a las herramientas del análisis técnico: teoría de Dow, tipos de gráfico, volumen, soportes, figuras, ondas de Elliott e indicadores. Cierra con gestión del dinero y sistemas de reglas fijas.",
      "ideas": [
        "El volumen indica si una tendencia tiene fuerza o se está agotando.",
        "Una línea de tendencia vale más cuanto más tiempo lleva vigente y más veces se ha puesto a prueba.",
        "Las medias móviles confirman un movimiento ya iniciado; nunca lo anticipan.",
        "La guía aconseja no arriesgar más de un 2 % de la cuenta."
      ],
      "perfil": "Quien empieza con los gráficos y quiere una referencia rápida con dibujos de cada figura.",
      "resumen": [
        {
          "t": "Leer el gráfico",
          "p": "Parte de la teoría de Dow, que separa tendencias primarias, secundarias y menores. Después compara gráficos de líneas, barras y velas, y explica cómo leer el volumen junto al precio."
        },
        {
          "t": "Figuras e indicadores",
          "p": "Muestra las figuras de cambio, como el hombro-cabeza-hombro o el doble techo, y las de continuación, como triángulos y banderas. Luego presenta RSI, Momentum, MACD, estocástico y medias móviles, con sus señales habituales. No aporta pruebas de que esas señales sean rentables."
        },
        {
          "t": "Dinero y sistemas",
          "p": "Dedica un apartado a limitar la pérdida por operación y al uso del stop loss. También defiende los sistemas de reglas fijas, porque permiten probar una idea con datos pasados antes de arriesgar dinero."
        }
      ]
    },
    {
      "id": "analisis-tecnico-de-futuros",
      "titulo": "Análisis Técnico de Futuros",
      "original": "Análisis Técnico de Futuros",
      "autor": "Diego Fernández (Bolsa de Comercio de Rosario)",
      "anio": 1998,
      "categorias": [
        "tecnico"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "oxido",
        "motivo": "tendencia"
      },
      "claves": [
        "acción del precio",
        "tendencia",
        "soporte",
        "resistencia",
        "interés abierto",
        "volumen",
        "ruptura",
        "retroceso",
        "soja"
      ],
      "libre": {
        "url": "https://www.bcr.com.ar/sites/default/files/2018-10/analisis_tecnico_de_futuros.pdf",
        "formatos": "PDF, 15 páginas",
        "nota": "Publicado por la propia Bolsa de Comercio de Rosario. Se puede leer gratis, pero no reproducir sin permiso del autor."
      },
      "sinopsis": "Un texto breve sobre cómo leer el precio sin indicadores: gráfico de barras, volumen, interés abierto, tendencias, soportes y rupturas. Usa ejemplos del mercado argentino de granos.",
      "ideas": [
        "Una tendencia alcista es una sucesión de máximos y mínimos cada vez más altos.",
        "Primero se mira el precio, después el volumen y al final el interés abierto.",
        "Un soporte roto suele convertirse en resistencia, aunque no siempre.",
        "Los filtros de precio y de tiempo ayudan a descartar rupturas falsas."
      ],
      "perfil": "Quien quiere entender la acción del precio desde la base, sin fórmulas ni programas.",
      "resumen": [
        {
          "t": "Precio, volumen e interés abierto",
          "p": "Explica la barra diaria y combina los tres datos en un cuadro: si precio, volumen e interés abierto suben juntos, el mercado es fuerte; si el precio sube y los otros dos bajan, es débil."
        },
        {
          "t": "Tendencias y niveles",
          "p": "Define la tendencia por sus picos y fondos y compara dos formas de trazar las líneas. Los soportes y resistencias se explican por la conducta de quienes compraron o vendieron en esos precios."
        },
        {
          "t": "Cuándo se rompe una tendencia",
          "p": "Propone exigir una distancia o una duración mínimas antes de dar por buena una ruptura. Añade el porcentaje de retroceso, que sitúa en torno al 50 %, y el principio del abanico."
        }
      ]
    },
    {
      "id": "revision-empirica-analisis-tecnico",
      "titulo": "Revisión de Investigaciones Empíricas sobre el Análisis Técnico",
      "original": "Revisión de Investigaciones Empíricas sobre el Análisis Técnico",
      "autor": "Luis E. Franco Ceballos y otros",
      "anio": 2017,
      "categorias": [
        "tecnico"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "marfil",
        "motivo": "puntos"
      },
      "claves": [
        "evidencia",
        "eficiencia del mercado",
        "data snooping",
        "costes de transacción",
        "backtesting",
        "Colombia"
      ],
      "libre": {
        "url": "https://www.redalyc.org/journal/5518/551857515005/551857515005.pdf",
        "formatos": "PDF, 9 páginas",
        "nota": "Artículo académico de la revista En-Contexto, con licencia CC BY-NC-SA."
      },
      "sinopsis": "No enseña a usar gráficos: revisa qué han encontrado los estudios que pusieron a prueba el análisis técnico. La respuesta es incómoda para ambos bandos, porque los resultados son mixtos.",
      "ideas": [
        "Hay estudios a favor y en contra de la rentabilidad del análisis técnico.",
        "Es fácil encontrar patrones que parecen rentables y no lo son.",
        "Una prueba seria incluye costes, significación estadística y comparación con una estrategia pasiva.",
        "Cuanto más corto es el plazo, más se apoyan los operadores en el gráfico."
      ],
      "perfil": "Quien ya conoce las herramientas y quiere saber cuánto confiar en ellas. El tono es académico.",
      "resumen": [
        {
          "t": "La discusión de fondo",
          "p": "Si los precios ya reflejan toda la información pasada, estudiar el gráfico no debería servir. El artículo presenta esa idea, la eficiencia del mercado, y los trabajos que la cuestionan."
        },
        {
          "t": "Qué dicen los estudios",
          "p": "Repasa investigaciones internacionales y del mercado colombiano. Unas encuentran beneficios y otras ninguno. También muestra que muchos profesionales usan el análisis técnico junto al fundamental."
        },
        {
          "t": "Cómo probar bien una estrategia",
          "p": "Las conclusiones piden contar los costes de operar, comparar con comprar y mantener, y comprobar que el resultado no se debe al azar."
        }
      ]
    },
    {
      "id": "introduccion-a-las-inversiones",
      "titulo": "Introducción a las Inversiones",
      "original": "Introduction to Investments",
      "autor": "Frank Paiano",
      "anio": 2022,
      "categorias": [
        "fundamental",
        "valor",
        "tecnico"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "azul",
        "motivo": "libro"
      },
      "claves": [
        "acciones",
        "bonos",
        "fondos",
        "dividendos",
        "flujo de caja",
        "ratios",
        "diversificación",
        "burbujas",
        "opciones",
        "Graham"
      ],
      "libre": {
        "url": "https://espanol.libretexts.org/Bookshelves/Negocio/Finanzas/Introduccion_a_las_Inversiones_(Paiano)",
        "formatos": "web",
        "nota": "Manual universitario abierto, con licencia CC BY-NC-SA. La traducción al español es automática y tiene frases torpes. El propio autor avisa de que la exportación a PDF de LibreTexts falla; léelo en la web."
      },
      "sinopsis": "Un curso universitario completo y con humor: fondos, acciones, bonos, diversificación y especulación. El autor defiende invertir a largo plazo y titula la parte sobre trading «mejor descrito como juego».",
      "ideas": [
        "Las acciones son buena inversión a largo plazo, pero muy arriesgada.",
        "Los modelos de dividendos y de flujo de caja ayudan a estimar cuánto vale una acción.",
        "Una cartera diversificada reduce el riesgo sin renunciar a una rentabilidad atractiva.",
        "Conviene conocer opciones, futuros y margen, aunque sea para protegerse de ellos."
      ],
      "perfil": "Quien quiere un curso de principio a fin con enfoque de inversor a largo plazo. Los ejemplos son de Estados Unidos.",
      "resumen": [
        {
          "t": "Fondos, acciones y bonos",
          "p": "Las tres primeras partes explican la relación entre riesgo y rentabilidad, los fondos y los dos grandes tipos de activo. En acciones trata valoración, estados financieros, ratios y eficiencia del mercado, con un apartado de psicología del inversor."
        },
        {
          "t": "La cartera",
          "p": "La cuarta parte une las piezas: asignación de activos, reequilibrio y compras periódicas. Recuerda la idea de Benjamin Graham de que el peor enemigo del inversor suele ser él mismo."
        },
        {
          "t": "Especular",
          "p": "La quinta parte cubre opciones, futuros, compra con margen, venta en corto, metales y criptomonedas. El tono es crítico, igual que en el capítulo de análisis técnico, del que el autor se burla abiertamente."
        }
      ]
    },
    {
      "id": "finanzas-banca-y-dinero",
      "titulo": "Finanzas, Banca y Dinero",
      "original": "Finance, Banking, and Money",
      "autor": "LibreTexts",
      "anio": 2022,
      "categorias": [
        "macro",
        "fundamental"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "esmeralda",
        "motivo": "ciclos"
      },
      "claves": [
        "tipos de interés",
        "curva de rendimientos",
        "banco central",
        "política monetaria",
        "divisas",
        "inflación",
        "crisis financieras"
      ],
      "libre": {
        "url": "https://espanol.libretexts.org/Bookshelves/Negocio/Finanzas/Libro%3A_Finanzas_Banca_y_Dinero",
        "formatos": "web",
        "nota": "Manual universitario abierto, con licencia CC BY-NC-SA. La traducción al español es automática y tiene frases torpes."
      },
      "sinopsis": "Un manual sobre dinero, bancos y mercados en 26 capítulos. Une lo que un operador suele ver por separado: tipos de interés, curva de rendimientos, bancos centrales, divisas y crisis.",
      "ideas": [
        "Los tipos de interés conectan el dinero, los bonos y las acciones.",
        "La diferencia entre tipos según plazo y riesgo contiene información sobre lo que espera el mercado.",
        "Que un mercado sea eficiente no significa que nunca se equivoque.",
        "Las decisiones de un banco central llegan a la economía por varios canales."
      ],
      "perfil": "Quien ve moverse el mercado con cada dato macro y quiere entender por qué. Hay algo de matemáticas y gráficas.",
      "resumen": [
        {
          "t": "Dinero y tipos de interés",
          "p": "Los primeros capítulos explican el sistema financiero, qué es el dinero y qué mueve los tipos de interés, incluidos los diferenciales y las curvas de rendimiento."
        },
        {
          "t": "Mercados y bancos",
          "p": "El centro del libro trata expectativas, eficiencia y valoración de acciones. Sigue con la gestión bancaria, la regulación, los derivados y las crisis financieras."
        },
        {
          "t": "Bancos centrales y divisas",
          "p": "La última parte describe las herramientas y metas de la política monetaria, el mercado de divisas y los modelos que relacionan dinero, producción e inflación."
        }
      ]
    },
    {
      "id": "metodos-de-valoracion-de-empresas",
      "titulo": "Métodos de Valoración de Empresas",
      "original": "Métodos de Valoración de Empresas",
      "autor": "Pablo Fernández (IESE)",
      "anio": 2008,
      "categorias": [
        "valor",
        "fundamental"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "oro",
        "motivo": "formula"
      },
      "claves": [
        "PER",
        "valor contable",
        "múltiplos",
        "EBITDA",
        "fondo de comercio",
        "descuento de flujos",
        "burbujas"
      ],
      "libre": {
        "url": "https://media.iese.edu/research/pdfs/DI-0771.pdf",
        "formatos": "PDF, 52 páginas",
        "nota": "Documento de investigación DI-771, publicado gratis por la escuela de negocios IESE."
      },
      "sinopsis": "La mejor puerta de entrada a la valoración: qué métodos existen, qué mide cada uno y por qué dan cifras distintas para la misma empresa. Separa con claridad valor y precio.",
      "ideas": [
        "El precio es lo que se paga; el valor depende de quién compra y para qué.",
        "El valor contable mira al pasado; el valor de una acción depende de sus flujos futuros.",
        "Los múltiplos son cómodos, pero pueden justificar precios disparatados.",
        "El descuento de flujos es el método conceptualmente correcto para una empresa que va a continuar."
      ],
      "perfil": "Quien sabe leer un balance y una cuenta de resultados básicos y quiere empezar a valorar.",
      "resumen": [
        {
          "t": "Balance y beneficios",
          "p": "Presenta los métodos basados en el balance, como el valor contable o el de liquidación, y los basados en resultados, como el PER o el múltiplo de ventas. Aplica los primeros a una misma empresa de ejemplo."
        },
        {
          "t": "Descontar el futuro",
          "p": "Explica los distintos flujos de caja, la tasa a la que se descuentan y los factores que mueven el valor. El ejemplo de Terra, valorada por un banco según sus ventas, enseña el peligro de los múltiplos."
        },
        {
          "t": "Burbujas y errores",
          "p": "Trata las burbujas especulativas y rebate la idea de que la cotización siempre sea la mejor valoración. Que un mercado sea eficiente no implica que sus precios sean correctos."
        }
      ]
    },
    {
      "id": "valoracion-por-descuento-de-flujos",
      "titulo": "Valoración de Empresas por Descuento de Flujos",
      "original": "Valoración de Empresas por Descuento de Flujos: Diez Métodos y Siete Teorías",
      "autor": "Pablo Fernández (IESE)",
      "anio": 2008,
      "categorias": [
        "valor"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "tinta",
        "motivo": "escalera"
      },
      "claves": [
        "WACC",
        "free cash flow",
        "APV",
        "EVA",
        "beneficio económico",
        "ahorro de impuestos",
        "DCF"
      ],
      "libre": {
        "url": "https://media.iese.edu/research/pdfs/DI-0766.pdf",
        "formatos": "PDF, 27 páginas",
        "nota": "Documento de investigación DI-766, publicado gratis por la escuela de negocios IESE."
      },
      "sinopsis": "Compara diez formas de valorar una empresa descontando flujos y demuestra que todas dan el mismo resultado si se usan las mismas hipótesis. Lo discutible es otra cosa: cuánto vale el ahorro fiscal de la deuda.",
      "ideas": [
        "Diez métodos bien aplicados dan un único valor.",
        "Si dos métodos no coinciden, hay un error o hipótesis distintas.",
        "Cada tipo de flujo exige su propia tasa de descuento.",
        "Existen al menos siete teorías sobre el valor del ahorro de impuestos por intereses."
      ],
      "perfil": "Quien ya ha hecho algún descuento de flujos. Es un texto con muchas fórmulas.",
      "resumen": [
        {
          "t": "Un valor, diez caminos",
          "p": "Recorre los métodos más usados: flujo para las acciones, flujo libre con WACC, valor presente ajustado, beneficio económico y EVA, entre otros. Todos parten de la misma realidad."
        },
        {
          "t": "Por qué coinciden",
          "p": "Los métodos solo difieren en el flujo que toman como punto de partida. Por eso sirven para comprobarse unos a otros: una discrepancia delata un fallo."
        },
        {
          "t": "La parte discutida",
          "p": "Los intereses de la deuda reducen impuestos, y los autores no se ponen de acuerdo en cuánto vale eso. El documento expone siete teorías y su efecto en la valoración."
        }
      ]
    },
    {
      "id": "estadistica-empresarial",
      "titulo": "Introducción a la Estadística Empresarial",
      "original": "Introductory Business Statistics",
      "autor": "A. Holmes, B. Illowsky y S. Dean",
      "anio": 2022,
      "categorias": [
        "riesgo"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "grafito",
        "motivo": "campana"
      },
      "claves": [
        "probabilidad",
        "distribución normal",
        "esperanza matemática",
        "desviación estándar",
        "contraste de hipótesis",
        "regresión",
        "OpenStax"
      ],
      "libre": {
        "url": "https://openstax.org/details/books/introducci%C3%B3n-estad%C3%ADstica-empresarial",
        "formatos": "web y PDF",
        "nota": "Manual universitario de OpenStax, con licencia CC BY."
      },
      "sinopsis": "No habla de trading, pero contiene lo que hace falta para saber si una estrategia funciona o tuvo suerte: probabilidad, distribuciones, intervalos de confianza, contrastes y regresión.",
      "ideas": [
        "Una media sin su dispersión dice muy poco.",
        "Una muestra pequeña puede parecer un gran resultado y ser azar.",
        "El teorema del límite central conecta la muestra con lo que ocurre en general.",
        "Un contraste de hipótesis mide si un resultado se explica por casualidad."
      ],
      "perfil": "Quien prueba estrategias y quiere interpretar bien los resultados. Exige paciencia con las fórmulas.",
      "resumen": [
        {
          "t": "Describir y calcular probabilidades",
          "p": "Empieza por cómo resumir datos y por las reglas de la probabilidad. Después presenta las distribuciones discretas y continuas, y la normal."
        },
        {
          "t": "De la muestra a la conclusión",
          "p": "El teorema del límite central es el hilo del libro. Sobre él se apoyan los intervalos de confianza y los contrastes de hipótesis."
        },
        {
          "t": "Relacionar variables",
          "p": "Los capítulos finales amplían la regresión, que sirve para medir cuánto se mueve una variable con otra. Para un operador, es la base de conceptos como la beta."
        }
      ]
    },
    {
      "id": "seleccion-de-portafolios",
      "titulo": "Aproximación Práctica a la Selección de Portafolios",
      "original": "Aproximación práctica a los métodos de selección de portafolios de inversión",
      "autor": "Carlos Minutti Martínez (UNAM)",
      "anio": 2024,
      "categorias": [
        "riesgo"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "marfil",
        "motivo": "barras"
      },
      "claves": [
        "Markowitz",
        "frontera eficiente",
        "semivarianza",
        "diversificación",
        "algoritmos genéticos",
        "costes de transacción",
        "R"
      ],
      "libre": {
        "url": "https://arxiv.org/pdf/2410.11070",
        "formatos": "PDF, 85 páginas",
        "nota": "Publicado por el autor en arXiv, de acceso libre. Incluye código en R."
      },
      "sinopsis": "Lleva la teoría de carteras de Markowitz a la práctica con datos de 95 empresas. Añade lo que los manuales suelen omitir: medir solo el riesgo de caída, pagar comisiones y comprar un número entero de acciones.",
      "ideas": [
        "Diversificar permite reducir riesgo para una misma rentabilidad esperada.",
        "El resultado depende mucho de los datos usados para estimar las medias.",
        "La semivarianza mide solo el mal comportamiento, que es lo que el inversor entiende por riesgo.",
        "Los costes y los lotes pueden cambiar bastante la cartera óptima."
      ],
      "perfil": "Quien se maneja con estadística y algo de programación.",
      "resumen": [
        {
          "t": "La frontera eficiente",
          "p": "Muestra cómo se combinan rentabilidad, varianza y correlación, y construye las carteras que ofrecen el mejor equilibrio según el modelo de Markowitz."
        },
        {
          "t": "Otra medida del riesgo",
          "p": "Sustituye la varianza por la semivarianza. En su muestra, este modelo dio mejores carteras, aunque las elecciones son menos fiables cuanto más riesgo se acepta."
        },
        {
          "t": "El mundo real",
          "p": "Incorpora comisiones y lotes enteros. El problema se complica tanto que lo resuelve con algoritmos genéticos, cuyo código aparece en los anexos."
        }
      ]
    },
    {
      "id": "gestion-de-riesgos",
      "titulo": "Gestión de Riesgos para Empresas y Particulares",
      "original": "Risk Management for Enterprises and Individuals",
      "autor": "LibreTexts",
      "anio": 2022,
      "categorias": [
        "riesgo",
        "psicologia"
      ],
      "dificultad": "Intermedio",
      "portada": {
        "tono": "oxido",
        "motivo": "margen"
      },
      "claves": [
        "utilidad esperada",
        "aversión al riesgo",
        "sesgos",
        "cobertura",
        "seguros",
        "medición del riesgo"
      ],
      "libre": {
        "url": "https://espanol.libretexts.org/Bookshelves/Negocio/Finanzas/Libro%3A_Gestion_de_Riesgos_para_Empresas_y_Particulares",
        "formatos": "web",
        "nota": "Manual universitario abierto, con licencia CC BY-NC-SA. La traducción al español es automática y tiene frases torpes."
      },
      "sinopsis": "Un manual sobre qué es el riesgo, cómo se mide y cómo se decide ante él. Los cinco primeros capítulos sirven a cualquier inversor; el resto se centra sobre todo en seguros.",
      "ideas": [
        "El riesgo incluye pérdidas y también oportunidades.",
        "Dos personas racionales pueden aceptar riesgos distintos.",
        "Los sesgos alteran la forma en que decidimos ante la incertidumbre.",
        "Cubrirse tiene un precio, y a veces compensa pagarlo."
      ],
      "perfil": "Quien quiere entender el riesgo más allá del stop loss. Basta con los capítulos 1 a 5.",
      "resumen": [
        {
          "t": "Qué es y cómo se mide",
          "p": "Define el riesgo, distingue sus tipos y repasa las actitudes ante él. El segundo capítulo presenta las métricas para cuantificarlo."
        },
        {
          "t": "Decidir con incertidumbre",
          "p": "El tercer capítulo explica el valor esperado, la utilidad y la aversión al riesgo, e incluye un apartado sobre los sesgos que afectan a la elección."
        },
        {
          "t": "Herramientas",
          "p": "Los capítulos cuatro y cinco muestran cómo una organización trata sus riesgos en conjunto. A partir del sexto, el libro se dedica principalmente a seguros y protección personal."
        }
      ]
    },
    {
      "id": "renta-fija-cnmv",
      "titulo": "Los Productos de Renta Fija",
      "original": "Los Productos de Renta Fija",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "fundamental",
        "macro"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "grafito",
        "motivo": "cinta"
      },
      "claves": [
        "bonos",
        "letras del Tesoro",
        "cupón",
        "deuda pública",
        "rating",
        "tipos de interés",
        "liquidez"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/LosProductosDeRentaFija.pdf",
        "formatos": "PDF, 46 páginas",
        "nota": "Guía gratuita del supervisor de los mercados españoles. Los productos y trámites que cita son los de España."
      },
      "sinopsis": "Desmonta la idea de que la renta fija es siempre segura. Explica qué es un bono, por qué su precio baja cuando suben los tipos y qué riesgos tiene la deuda pública y la privada.",
      "ideas": [
        "Renta fija no significa rentabilidad garantizada.",
        "Cuando suben los tipos de interés, baja el precio de los bonos ya emitidos.",
        "Vender antes del vencimiento puede dar pérdidas.",
        "La calidad del emisor importa tanto como el cupón."
      ],
      "perfil": "Quien solo conoce las acciones, o quien busca algo tranquilo y quiere saber qué compra.",
      "resumen": [
        {
          "t": "Vocabulario básico",
          "p": "Aclara nominal, cupón, precio de emisión, vencimiento y prima de reembolso, y la diferencia entre comprar en la emisión o en el mercado secundario."
        },
        {
          "t": "Los riesgos",
          "p": "Describe los riesgos de crédito, tipos de interés, reinversión, liquidez, amortización anticipada y divisa. Es la parte más útil de la guía."
        },
        {
          "t": "Deuda pública y privada",
          "p": "Repasa los productos según quién los emite y termina con lo que conviene revisar antes de invertir."
        }
      ]
    },
    {
      "id": "fondos-cotizados-etf",
      "titulo": "Los Fondos Cotizados (ETF)",
      "original": "Los Fondos Cotizados (ETF)",
      "autor": "CNMV",
      "anio": 2015,
      "categorias": [
        "fundamental"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "oro",
        "motivo": "triple"
      },
      "claves": [
        "ETF",
        "fondos indexados",
        "índice",
        "réplica física",
        "réplica sintética",
        "apalancado",
        "inverso",
        "UCITS"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/Los_fondos_cotizados_ETF.pdf",
        "formatos": "PDF, 28 páginas",
        "nota": "Guía gratuita del supervisor de los mercados españoles. Es de 2015: comprueba por tu cuenta la fiscalidad y la normativa."
      },
      "sinopsis": "Qué es un ETF, cómo copia a su índice y en qué se diferencia de un fondo tradicional. Lo mejor es la explicación, con números, de por qué los ETF inversos y apalancados sorprenden a quien los mantiene varios días.",
      "ideas": [
        "Un ETF busca replicar un índice y se compra como una acción.",
        "La réplica puede ser física, comprando los valores, o sintética, con derivados.",
        "Los ETF inversos y apalancados replican el movimiento diario, no el acumulado.",
        "El nombre de un ETF ya dice mucho: gestora, índice y si está apalancado."
      ],
      "perfil": "Quien quiere diversificar con poco dinero, o quien opera con ETF apalancados sin conocer el detalle.",
      "resumen": [
        {
          "t": "Cómo funciona",
          "p": "Explica que un ETF es un fondo que cotiza en bolsa y sigue un índice. Compara la réplica física con la sintética."
        },
        {
          "t": "Inversos y apalancados",
          "p": "Con ejemplos de varios días muestra que el resultado final puede alejarse mucho del esperado, porque cada día se calcula sobre una base distinta."
        },
        {
          "t": "Antes de comprar",
          "p": "Repasa los riesgos de mercado, liquidez y divisa, y enseña a interpretar el nombre del producto."
        }
      ]
    },
    {
      "id": "cincuenta-preguntas-inversion",
      "titulo": "50 Preguntas y Respuestas Básicas sobre Inversión",
      "original": "50 Preguntas y Respuestas Básicas sobre Inversión",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "fundamental"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "esmeralda",
        "motivo": "zona"
      },
      "claves": [
        "conceptos básicos",
        "riesgo",
        "comisiones",
        "fondos",
        "acciones",
        "derivados",
        "fraude"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/50PreguntasYRespuestasSobreInversion.pdf",
        "formatos": "PDF, 31 páginas",
        "nota": "Guía gratuita del supervisor de los mercados españoles."
      },
      "sinopsis": "Cincuenta dudas de principiante con respuestas cortas: qué es el mercado de valores, qué riesgo se asume, qué comisiones se pagan, qué es una acción o un fondo y cómo detectar un fraude.",
      "ideas": [
        "Todo producto de inversión tiene algún riesgo.",
        "Antes de elegir un producto hay que definir objetivos y escoger intermediario.",
        "Las comisiones de un fondo pueden pesar mucho en su rentabilidad.",
        "La euforia y lo que hacen los demás son malas razones para invertir."
      ],
      "perfil": "Quien no ha invertido nunca. Se puede leer en una tarde o consultar por preguntas.",
      "resumen": [
        {
          "t": "El sistema",
          "p": "Sitúa el mercado de valores dentro del sistema financiero y diferencia el mercado primario, donde se emiten los títulos, del secundario, donde cambian de manos."
        },
        {
          "t": "Decidir",
          "p": "Explica qué es invertir, qué es el riesgo y qué cuatro pasos seguir: objetivos, intermediario, producto y seguimiento."
        },
        {
          "t": "Productos y fraudes",
          "p": "Resume renta fija, acciones, fondos, híbridos, derivados y estructurados. El final está dedicado a las estafas."
        }
      ]
    },
    {
      "id": "persuasion-digital-para-inversores",
      "titulo": "Persuasión Digital para Inversores",
      "original": "Persuasión Digital para Inversores",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "psicologia"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "tinta",
        "motivo": "voces"
      },
      "claves": [
        "sesgos",
        "gamificación",
        "patrones oscuros",
        "notificaciones",
        "aplicaciones de trading",
        "redes sociales",
        "disciplina"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/PersuasionDigitalParaInversores.pdf",
        "formatos": "PDF, 64 páginas",
        "nota": "Guía gratuita del supervisor de los mercados españoles."
      },
      "sinopsis": "Cómo las aplicaciones de inversión influyen en tus decisiones con notificaciones, listas de «populares», recompensas y opciones ya marcadas. Termina con medidas concretas para recuperar el control.",
      "ideas": [
        "El diseño de una aplicación nunca es neutral.",
        "Que algo sea cómodo no lo hace seguro.",
        "Un periodo de espera antes de operar frena las decisiones por impulso.",
        "Decidir fuera de la plataforma y con una lista de comprobación reduce su influencia."
      ],
      "perfil": "Quien opera desde el móvil y nota que lo abre demasiado.",
      "resumen": [
        {
          "t": "Por qué funciona",
          "p": "Compara la persuasión clásica con la digital, que mide tu reacción al instante y se adapta a ti. Explica también los patrones oscuros, diseños que llevan al usuario a actuar contra su interés."
        },
        {
          "t": "Las técnicas",
          "p": "Clasifica las prácticas según actúen sobre cómo se presentan las opciones, qué información se muestra o cuánta presión se ejerce. Pone ejemplos como los precios fraccionados o los fondos «recomendados»."
        },
        {
          "t": "Cómo defenderse",
          "p": "Propone desactivar avisos, consultar menos la plataforma, estandarizar el proceso de inversión, revisar los costes reales y dar solo los datos imprescindibles."
        }
      ]
    },
    {
      "id": "estafas-y-fraudes",
      "titulo": "Estafas y Fraudes",
      "original": "Estafas y Fraudes",
      "autor": "CNMV",
      "anio": null,
      "categorias": [
        "riesgo",
        "cripto"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "oxido",
        "motivo": "cisne"
      },
      "claves": [
        "chiringuitos financieros",
        "Ponzi",
        "phishing",
        "suplantación",
        "cuentas de fondeo",
        "recovery room",
        "pump and dump",
        "criptoactivos"
      ],
      "libre": {
        "url": "https://www.cnmv.es/DocPortal/Publicaciones/Guias/EstafasYFraudes.pdf",
        "formatos": "PDF, 23 páginas",
        "nota": "Guía gratuita del supervisor de los mercados españoles. Los registros que cita son los de España."
      },
      "sinopsis": "Un catálogo de los engaños que más se dirigen a quien quiere invertir: empresas clonadas, esquemas Ponzi, cuentas de trading financiadas, falsos recuperadores de dinero y manipulación en redes.",
      "ideas": [
        "Antes de enviar dinero, comprueba que la entidad está autorizada.",
        "Cuanto más tentadora es la oferta, más probable es el fraude.",
        "Quien promete recuperar lo estafado puede ser otra estafa.",
        "Nunca inviertas solo por una recomendación en redes sociales."
      ],
      "perfil": "Cualquiera que vaya a abrir una cuenta, y sobre todo quien recibe ofertas por teléfono o redes.",
      "resumen": [
        {
          "t": "Quién está detrás",
          "p": "Define los chiringuitos financieros: entidades que ofrecen servicios de inversión sin autorización y dejan al cliente sin las garantías legales."
        },
        {
          "t": "Los engaños",
          "p": "Describe cada tipo de estafa con su señal de alerta, desde la suplantación de una empresa real hasta los rumores para inflar una acción y venderla."
        },
        {
          "t": "Prevenir y reaccionar",
          "p": "Reúne las recomendaciones en una lista y explica qué hacer si ya has sido víctima. Recuerda que los criptoactivos pueden quedar fuera de la protección habitual."
        }
      ]
    },
    {
      "id": "diplomado-en-bitcoin",
      "titulo": "Diplomado en Bitcoin",
      "original": "Diplomado en Bitcoin",
      "autor": "Mi Primer Bitcoin",
      "anio": 2022,
      "categorias": [
        "cripto"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "esmeralda",
        "motivo": "moneda"
      },
      "claves": [
        "dinero",
        "inflación",
        "monedero",
        "Lightning",
        "minería",
        "halving",
        "custodia",
        "El Salvador"
      ],
      "libre": {
        "url": "https://github.com/MiPrimerBitcoin/Diplomado_v3.0",
        "formatos": "PDF, 112 páginas",
        "nota": "Tercera edición, en el repositorio de la propia organización. El libro indica licencia CC BY-SA 4.0. Hay ediciones posteriores."
      },
      "sinopsis": "El libro de trabajo de un curso impartido en escuelas de El Salvador. En diez clases va de la historia del dinero a usar un monedero, con actividades. Lo escribe una organización favorable a Bitcoin, y se nota.",
      "ideas": [
        "Para entender Bitcoin conviene entender antes el dinero.",
        "Quien controla las claves controla los fondos.",
        "La red Lightning permite pagos fuera de la cadena principal.",
        "La recompensa de los mineros se reduce a la mitad cada cierto tiempo."
      ],
      "perfil": "Quien parte de cero y aprende mejor con ejercicios.",
      "resumen": [
        {
          "t": "El dinero",
          "p": "Las tres primeras clases tratan las funciones del dinero, su historia, los bancos centrales y la inflación, con juegos de trueque y subastas."
        },
        {
          "t": "Usar Bitcoin",
          "p": "Explica por qué se creó, quién participa en la red, cómo se compra, cómo se guarda y qué recorrido sigue una transacción."
        },
        {
          "t": "Por dentro",
          "p": "Las últimas clases cubren nodos, hashes, minería, halving y consumo de energía, además de los riesgos de los que hay que cuidarse. Léelo junto a fuentes más críticas."
        }
      ]
    },
    {
      "id": "esa-cosa-llamada-cripto",
      "titulo": "¿Qué es esa cosa llamada cripto?",
      "original": "¿Qué es esa cosa llamada cripto? Aprende fácil sobre criptomonedas",
      "autor": "D. Rivera García y J. G. Rivera Berrío",
      "anio": null,
      "categorias": [
        "cripto"
      ],
      "dificultad": "Principiante",
      "portada": {
        "tono": "azul",
        "motivo": "red"
      },
      "claves": [
        "blockchain",
        "Ethereum",
        "stablecoins",
        "wallet",
        "NFT",
        "DeFi",
        "metaverso",
        "web3"
      ],
      "libre": {
        "url": "https://prometeo.matem.unam.mx/recursos/VariosNiveles/iCartesiLibri/pdfs/Que_son_las_criptomonedas.pdf",
        "formatos": "PDF",
        "nota": "Libro del proyecto iCartesiLibri alojado por la UNAM, con licencia CC BY-NC-SA."
      },
      "sinopsis": "Una panorámica ilustrada del mundo cripto más allá de Bitcoin: principales monedas, monederos, tokens, NFT, finanzas descentralizadas y aplicaciones web3. Incluye glosario.",
      "ideas": [
        "Bitcoin y Ethereum nacieron con fines distintos.",
        "Hay monedas que intentan mantener un valor estable y otras que no.",
        "Los monederos en línea son cómodos; los físicos y de papel están desconectados.",
        "La clave privada no se comparte nunca."
      ],
      "perfil": "Quien oye términos como NFT o DeFi y quiere situarlos. Los datos de mercado envejecen rápido.",
      "resumen": [
        {
          "t": "Del dinero a la cadena de bloques",
          "p": "Repasa el origen del dinero y explica qué es una cadena de bloques y qué aportó Bitcoin."
        },
        {
          "t": "Monedas y monederos",
          "p": "Presenta las criptomonedas más conocidas, de Ether a las monedas estables, y los tipos de monedero, con sus claves públicas y privadas."
        },
        {
          "t": "Tokens y web3",
          "p": "Cubre tokens, NFT, finanzas descentralizadas y metaverso, compara los libros blancos de Bitcoin y Ethereum y termina con ejemplos de aplicaciones descentralizadas."
        }
      ]
    },
    {
      "id": "fundamentos-bitcoin-blockchain",
      "titulo": "Fundamentos de Bitcoin y Blockchain",
      "original": "Fundamentos de Bitcoin y Blockchain",
      "autor": "C. R. Guzmán Durán y V. Muñoz",
      "anio": 2022,
      "categorias": [
        "cripto"
      ],
      "dificultad": "Avanzado",
      "portada": {
        "tono": "tinta",
        "motivo": "bloques"
      },
      "claves": [
        "criptografía",
        "hash",
        "curvas elípticas",
        "prueba de trabajo",
        "árbol de Merkle",
        "fork",
        "minería"
      ],
      "libre": {
        "url": "https://www.ucm.es/vicente_munoz/file/bitcoin-1",
        "formatos": "PDF, 24 páginas",
        "nota": "Apuntes de un curso, publicados en la web de uno de sus autores en la Universidad Complutense de Madrid."
      },
      "sinopsis": "Los apuntes de un curso de matemáticos sobre cómo funciona Bitcoin por dentro. En pocas páginas conectan el dinero electrónico con la criptografía que lo sostiene.",
      "ideas": [
        "No hay un punto único que atacar en una red descentralizada.",
        "Cada bloque contiene la huella del anterior, así que alterar uno obliga a rehacer los siguientes.",
        "La dificultad se ajusta para que salga un bloque cada diez minutos, más o menos.",
        "Esperar varias confirmaciones hace muy improbable un ataque."
      ],
      "perfil": "Quien tiene base matemática y quiere ir más allá de las explicaciones generales.",
      "resumen": [
        {
          "t": "La idea",
          "p": "Resume qué es el dinero, qué problema resuelve un sistema sin autoridad central y qué propiedades tiene la red de Bitcoin."
        },
        {
          "t": "La cadena",
          "p": "Explica cómo se agrupan las transacciones, qué es un árbol de Merkle y en qué consiste la prueba de trabajo."
        },
        {
          "t": "Bifurcaciones y ataques",
          "p": "Describe qué pasa cuando dos mineros encuentran un bloque a la vez y calcula la probabilidad de éxito de un ataque según el número de confirmaciones."
        }
      ]
    }
  ],
  "rutas": [
    {
      "id": "de-cero-a-trader",
      "titulo": "De cero a trader rentable",
      "descripcion": "Los cimientos en orden: productos, gráficos, probabilidad y cabeza. Ninguna lectura garantiza ganancias, pero estas evitan los errores más caros.",
      "nivel": "Principiante",
      "pasos": [
        {
          "libro": "cincuenta-preguntas-inversion",
          "motivo": "Resuelve las dudas básicas en una tarde."
        },
        {
          "libro": "estafas-y-fraudes",
          "motivo": "Aprende a reconocer un engaño antes de abrir una cuenta."
        },
        {
          "libro": "curso-analisis-fundamental-y-tecnico",
          "motivo": "Órdenes, ratios y primeros gráficos."
        },
        {
          "libro": "doce-claves-analisis-tecnico",
          "motivo": "Figuras, indicadores y límite de pérdida."
        },
        {
          "libro": "psicologia-economica-para-inversores",
          "motivo": "Reconoce tus sesgos antes de que te cuesten dinero."
        },
        {
          "libro": "estadistica-empresarial",
          "motivo": "Distingue una buena estrategia de una buena racha."
        }
      ]
    },
    {
      "id": "accion-del-precio",
      "titulo": "Domina la acción del precio",
      "descripcion": "De la barra diaria a las figuras, con un cierre que obliga a comprobar si lo que ves en el gráfico funciona.",
      "nivel": "Intermedio",
      "pasos": [
        {
          "libro": "analisis-tecnico-de-futuros",
          "motivo": "Tendencia, soporte y ruptura, sin indicadores."
        },
        {
          "libro": "doce-claves-analisis-tecnico",
          "motivo": "Amplía el repertorio de figuras e indicadores."
        },
        {
          "libro": "curso-analisis-fundamental-y-tecnico",
          "motivo": "Repasa los gráficos junto a los datos de la empresa."
        },
        {
          "libro": "revision-empirica-analisis-tecnico",
          "motivo": "Mira qué dicen los estudios antes de confiarte."
        },
        {
          "libro": "estadistica-empresarial",
          "motivo": "Aprende a poner a prueba tus propias reglas."
        }
      ]
    },
    {
      "id": "inversor-en-valor",
      "titulo": "Piensa como inversor en valor",
      "descripcion": "Para quien compra negocios y no cotizaciones. Empieza con los productos y termina discutiendo valoraciones reales.",
      "nivel": "Intermedio",
      "pasos": [
        {
          "libro": "como-invertir-en-bolsa-cnmv",
          "motivo": "Los pasos antes de comprar una acción."
        },
        {
          "libro": "introduccion-a-las-inversiones",
          "motivo": "Estados financieros, ratios y visión a largo plazo."
        },
        {
          "libro": "metodos-de-valoracion-de-empresas",
          "motivo": "Conoce todos los métodos y sus límites."
        },
        {
          "libro": "valoracion-por-descuento-de-flujos",
          "motivo": "Profundiza en el método principal."
        },
        {
          "libro": "valoracion-de-empresas-y-sensatez",
          "motivo": "Casos reales y errores de profesionales."
        }
      ]
    },
    {
      "id": "sobrevivir-primero",
      "titulo": "Sobrevivir primero: riesgo y tamaño",
      "descripcion": "Cuánto puedes perder, cómo medirlo y qué herramientas hay para limitarlo.",
      "nivel": "Avanzado",
      "pasos": [
        {
          "libro": "opciones-y-futuros-cnmv",
          "motivo": "Entiende el apalancamiento antes de usarlo."
        },
        {
          "libro": "gestion-de-riesgos",
          "motivo": "Qué es el riesgo y cómo decidimos ante él. Bastan los capítulos 1 a 5."
        },
        {
          "libro": "estadistica-empresarial",
          "motivo": "Las herramientas para medirlo."
        },
        {
          "libro": "manual-opciones-meff",
          "motivo": "Estrategias para acotar pérdidas."
        },
        {
          "libro": "seleccion-de-portafolios",
          "motivo": "Reparte el riesgo entre varios activos."
        }
      ]
    },
    {
      "id": "mente-del-inversor",
      "titulo": "La mente del inversor",
      "descripcion": "Lo que te hace fallar: tus sesgos, las aplicaciones que los aprovechan y quienes viven de engañarte.",
      "nivel": "Principiante",
      "pasos": [
        {
          "libro": "psicologia-economica-para-inversores",
          "motivo": "Los sesgos más comunes."
        },
        {
          "libro": "persuasion-digital-para-inversores",
          "motivo": "Cómo los aprovecha una aplicación."
        },
        {
          "libro": "estafas-y-fraudes",
          "motivo": "Cómo los aprovecha un estafador."
        },
        {
          "libro": "confusion-de-confusiones",
          "motivo": "La misma historia, contada en 1688."
        }
      ]
    },
    {
      "id": "dinero-ciclos-cripto",
      "titulo": "Dinero, ciclos y cripto",
      "descripcion": "El contexto económico que falta en casi toda conversación sobre criptomonedas, y la tecnología que hay debajo.",
      "nivel": "Intermedio",
      "pasos": [
        {
          "libro": "la-economia-core-macro",
          "motivo": "Inflación, tipos y crisis con casos reales."
        },
        {
          "libro": "finanzas-banca-y-dinero",
          "motivo": "Bancos centrales, bonos y divisas."
        },
        {
          "libro": "diplomado-en-bitcoin",
          "motivo": "Del dinero al primer monedero."
        },
        {
          "libro": "esa-cosa-llamada-cripto",
          "motivo": "El resto del mundo cripto."
        },
        {
          "libro": "fundamentos-bitcoin-blockchain",
          "motivo": "La criptografía, paso a paso."
        },
        {
          "libro": "bitcoin-libro-blanco",
          "motivo": "Ya puedes leer el original."
        }
      ]
    }
  ]
};
