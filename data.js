/* ==========================================================================
   DATOS - Derecho Procesal Civil y Comercial (Parte General)
   Bancos GRANDES para repaso dinámico aleatorio
   Basado en el material de Verónica Cattaneo (UNCuyo, 2026)
   ========================================================================== */

const SECCIONES = [
  { titulo: "SECCIÓN I · Nociones Generales", unidades: [1, 2] },
  { titulo: "SECCIÓN II · Instituciones Básicas", unidades: [3, 4, 5] },
  { titulo: "SECCIÓN III · Sujetos del Proceso", unidades: [6, 7] },
  { titulo: "SECCIÓN IV · Actividad Procesal", unidades: [8, 9, 10, 11] },
  { titulo: "SECCIÓN V · Debate Procesal", unidades: [12, 13, 14] }
];

const UNIDADES = {
  /* ============================== UNIDAD 1 ============================== */
  1: {
    titulo: "Unidad 1 · Derecho Procesal",
    descripcion: "Concepto, naturaleza, fuentes, norma procesal, control de constitucionalidad y convencionalidad.",
    flashcards: [
      { front: "Derecho Procesal", back: "Rama AUTÓNOMA del derecho que estudia el fenómeno jurídico del PROCESO y sus problemas conexos." },
      { front: "Trilogía estructural", back: "Acción + Jurisdicción + Proceso (Fornetti agrega Pretensión)." },
      { front: "Acción procesal (Alvarado)", back: "Instancia necesariamente bilateral. Único instituto que vincula a 3 sujetos." },
      { front: "Jurisdicción (Chiovenda)", back: "Capacidad de los jueces de sustituir, volitiva e intelectivamente, a las partes para resolver conflictos." },
      { front: "Proceso (concepto lógico)", back: "Serie lógica y consecuencial de instancias bilaterales conectadas entre sí por la autoridad." },
      { front: "Proceso (concepto jurídico)", back: "Método de debate dialéctico y pacífico entre dos partes iguales ante una autoridad imparcial." },
      { front: "Debido proceso", back: "Garantía constitucional de Tutela Judicial Efectiva. Implica: ser oído + ofrecer prueba + alegar + sentencia lícita y efectivizable." },
      { front: "Derecho a la jurisdicción (3 subderechos)", back: "Peticionar (acción) + proceso inviolable (debido proceso) + sentencia efectivizable (tutela judicial efectiva)." },
      { front: "Norma determinativa", back: "Derecho de fondo, sin sanción (ej. art. 1 inc. III CPCCyT: orden público)." },
      { front: "Norma estática (kelsiana)", back: "Dado A debe ser B, dado no B debe ser C. Tiene sanción (ej. art. 29 CPCCyT)." },
      { front: "Norma dinámica", back: "Norma procedimental que encadena conductas. No tiene sanción sino carga. Rige por preclusión." },
      { front: "Lex fori", back: "Principio de territorialidad: la norma procesal rige donde se ejerce la jurisdicción." },
      { front: "Locus regit actum", back: "En DIP: los actos del proceso se rigen por la ley del lugar donde se practican." },
      { front: "Control concentrado", back: "Lo ejerce un solo tribunal constitucional (ej. Brasil). En Mendoza: acción directa ante SCJM." },
      { front: "Control difuso", back: "Cualquier juez puede declarar la inconstitucionalidad en sus causas. Argentina lo aplica a nivel federal." },
      { front: "Control de convencionalidad", back: "Mismo control pero la norma superior es un tratado internacional (no la Constitución)." },
      { front: "Vías de control constitucional", back: "Por acción (proceso autónomo), por incidente (dentro de otro proceso) o por recurso." },
      { front: "Fuente primaria del derecho procesal", back: "Ley + Costumbre + Jurisprudencia obligatoria (art. 151 CPCCyT: doctrina legal SCJ en pleno)." },
      { front: "Fuente secundaria", back: "Principios + jurisprudencia + doctrina (informales)." },
      { front: "Costumbre secundum legem", back: "Costumbre según la ley (ej. art. 327 CPCCyT - audiencia de comparendo)." },
      { front: "Costumbre praeter legem", back: "Costumbre en ausencia de reglamentación (ej. embargo de criptomonedas)." },
      { front: "Costumbre contra legem", back: "Por desuso (ej. resolución de excepciones de previo pronunciamiento antes de la audiencia inicial)." },
      { front: "Carácter del derecho procesal", back: "Público + No instrumental + Autónomo + Único (cátedra Cattaneo)." },
      { front: "Art. 7 CCyC (eficacia temporal)", back: "Las leyes se aplican a las consecuencias de las relaciones existentes. No tienen efecto retroactivo salvo disposición en contrario." },
      { front: "Art. 374 CPCCyT (vigencia)", back: "Rige desde 1/2/2018 para asuntos nuevos y los pendientes sin principio de ejecución." },
      { front: "Límite a la retroactividad procesal", back: "Los derechos adquiridos. Si ofrecí prueba bajo el código anterior, mantengo la facultad." },
      { front: "Control formal", back: "¿El órgano es competente para hacer el acto? (atribución constitucional)." },
      { front: "Control material", back: "Cuestiones de razonabilidad y de intimidad (acciones privadas)." },
      { front: "Derecho procesal supranacional", back: "Normas, principios y órganos por encima del Estado nacional. Ej: Corte IDH." },
      { front: "Control de constitucionalidad (objeto)", back: "Mantener la separación entre el Poder Constituyente y los poderes constituidos." },
      { front: "Caso Fayt (CSJN)", back: "El poder constituido determina si lo que se hace es conforme al poder constituyente originario o derivado." },
      { front: "Per saltum constitucional", back: "Excepcionalmente, un juez superior puede ir a buscar un caso dada su importancia o novedad." },
      { front: "Estructura CPCCyT (Libros)", back: "Libro I: Disposiciones Generales. II: Procesos Típicos Comunes. III: Monitorios y Ejecuciones. IV: Procesos Atípicos." }
    ],
    quiz: [
      {
        pregunta: "¿Cuál es el concepto unitario y elemental de acción procesal según Alvarado Velloso?",
        opciones: ["Derecho subjetivo material puesto en movimiento", "Instancia necesariamente bilateral", "Derecho a obtener una sentencia favorable", "Pretensión deducida en juicio"],
        correcta: 1,
        explicacion: "Alvarado define la acción procesal como la instancia necesariamente bilateral. Es la única definición que vincula a 3 sujetos."
      },
      {
        pregunta: "Los 3 subderechos del derecho a la jurisdicción son:",
        opciones: ["Peticionar, defender, recurrir", "Acción, prueba, sentencia", "Peticionar (acción), proceso inviolable (debido proceso), sentencia efectivizable (tutela judicial efectiva)", "Demanda, contestación, recurso"],
        correcta: 2,
        explicacion: "Peticionar (acción procesal), desarrollar un proceso inviolable (debido proceso) y tener una sentencia efectivizable (tutela judicial efectiva)."
      },
      {
        pregunta: "Las normas procesales son fundamentalmente de carácter:",
        opciones: ["Privado y supletorio", "Público y no retroactivo (en principio)", "Instrumental del derecho material", "Disponible para las partes"],
        correcta: 1,
        explicacion: "La norma procesal es de orden público (sin perjuicio de flexibilización), instrumental, y generalmente NO retroactiva."
      },
      {
        pregunta: "El control de constitucionalidad en Mendoza es:",
        opciones: ["Únicamente concentrado", "Únicamente difuso", "Mixto: difuso + concentrado ante la SCJM", "No existe en la provincia"],
        correcta: 2,
        explicacion: "En Mendoza coexisten ambos sistemas: difuso (excepción o por amparo) y concentrado (acción directa ante la SCJM)."
      },
      {
        pregunta: "Identificá la norma DINÁMICA:",
        opciones: ["Art. 1 inc. III CPCCyT: las normas son de orden público", "Art. 29 CPCCyT: el representante debe acreditar personería en su primera presentación", "Norma que encadena imperativamente la conducta (demanda→traslado→contestación)", "Las normas constitucionales que reconocen derechos"],
        correcta: 2,
        explicacion: "Las normas dinámicas son las procedimentales: encadenan secuencialmente conductas. No tienen sanción sino carga, y rigen por preclusión."
      },
      {
        pregunta: "El principio de territorialidad procesal se denomina:",
        opciones: ["Lex fori", "Locus regit actum", "Iura novit curia", "Actori incumbit probatio"],
        correcta: 0,
        explicacion: "Lex fori: la norma procesal rige donde se ejerce la jurisdicción. Locus regit actum aplica en DIP a los actos específicos."
      },
      {
        pregunta: "¿Cuál NO es una fuente primaria del derecho procesal?",
        opciones: ["La ley", "La costumbre", "La jurisprudencia obligatoria (art. 151 CPCCyT)", "La doctrina"],
        correcta: 3,
        explicacion: "La doctrina es fuente secundaria. Las primarias son la ley, la costumbre y la jurisprudencia obligatoria."
      },
      {
        pregunta: "La costumbre 'praeter legem' es:",
        opciones: ["La que va contra la ley", "La que coincide exactamente con la ley", "La que rige en ausencia de reglamentación", "Una costumbre romana antigua"],
        correcta: 2,
        explicacion: "Praeter legem (al margen/ausencia de la ley): regula situaciones no previstas por la ley. Ej: embargos de criptomonedas."
      },
      {
        pregunta: "El art. 374 CPCCyT establece que el nuevo código rige:",
        opciones: ["Solo para nuevos juicios desde 1/2/2018", "Para nuevos juicios y los pendientes sin principio de ejecución, desde 1/2/2018", "Retroactivamente desde 2015", "Solo para juicios de familia"],
        correcta: 1,
        explicacion: "Art. 374: rige desde el 1/2/2018 para asuntos nuevos Y para los pendientes que no hayan tenido principio de ejecución."
      },
      {
        pregunta: "El límite a la retroactividad de la norma procesal son:",
        opciones: ["Los derechos adquiridos", "El orden público", "La voluntad de las partes", "El plazo de prescripción"],
        correcta: 0,
        explicacion: "Los derechos adquiridos limitan la retroactividad. Si ofrecí prueba como estrategia, no me pueden cambiar el régimen probatorio."
      },
      {
        pregunta: "El control de convencionalidad se diferencia del de constitucionalidad porque:",
        opciones: ["No tiene control material", "La norma superior es un tratado internacional, no la Constitución", "Solo lo puede hacer la Corte Interamericana", "No existe en Argentina"],
        correcta: 1,
        explicacion: "Es la misma lógica de control, pero la norma superior proviene de un tratado internacional en lugar de la Constitución Nacional."
      },
      {
        pregunta: "¿Qué problemas conexos estudia el derecho procesal?",
        opciones: ["Solo la jurisdicción", "Acción, reacción, confirmación, jurisdicción, serie procedimental, cautelas y sentencia", "Únicamente la prueba y la sentencia", "Solo el procedimiento penal"],
        correcta: 1,
        explicacion: "Todos los problemas conexos al proceso: acción/pretensión/demanda, reacción del demandado, confirmación, jurisdicción/competencia, sistemas y reglas, cautelas y sentencia."
      },
      {
        pregunta: "La proximidad entre derecho procesal civil y penal radica en:",
        opciones: ["Compartir las mismas normas", "La trilogía acción-jurisdicción-proceso es común a todo enjuiciamiento", "Tener la misma autoridad", "No tienen proximidad"],
        correcta: 1,
        explicacion: "Para la cátedra, el derecho procesal es UNO solo porque la trilogía acción-jurisdicción-proceso no se reproduce en otra ciencia jurídica, sin importar el derecho sustancial."
      },
      {
        pregunta: "¿Qué órgano puede ejercer función jurisdiccional sin ser Poder Judicial?",
        opciones: ["Ninguno", "El Congreso en el juicio político", "El Procurador General", "El Consejo de la Magistratura"],
        correcta: 1,
        explicacion: "El Poder Legislativo ejerce función jurisdiccional en el juicio político. El Consejo de la Magistratura NO ejerce función jurisdiccional."
      },
      {
        pregunta: "La Tutela Judicial Efectiva se ubica en:",
        opciones: ["Una ley común", "Una garantía implícita del texto constitucional con jerarquía constitucional tras 1994", "Un decreto del PEN", "El Código Civil"],
        correcta: 1,
        explicacion: "Con la reforma de 1994 la CN recogió derechos humanos fundamentales de los TIDH. La tutela judicial efectiva surge implícitamente del texto y de allí su conexión con el derecho procesal."
      },
      {
        pregunta: "El 'iura novit curia' implica que:",
        opciones: ["Las partes deben probar el derecho aplicable", "El juez aplica el derecho aunque las partes no lo invoquen correctamente", "Solo se aplica en derecho penal", "Es contrario al principio dispositivo"],
        correcta: 1,
        explicacion: "Iura novit curia: el juez conoce el derecho. Calificar jurídicamente los hechos es facultad del juez, con prescindencia de la norma invocada."
      }
    ],
    vf: [
      { afirmacion: "El proceso es un concepto jurídico, sujeto a lo que diga el legislador.", respuesta: false, explicacion: "FALSO. El proceso es un concepto LÓGICO. El procedimiento sí responde al legislador." },
      { afirmacion: "Las normas procesales son siempre retroactivas.", respuesta: false, explicacion: "FALSO. Generalmente NO retroactivas. El límite es la afectación de derechos adquiridos." },
      { afirmacion: "La acción procesal vincula a 3 sujetos: actor-autoridad-demandado.", respuesta: true, explicacion: "VERDADERO. Es la única figura jurídica que vincula a 3 sujetos." },
      { afirmacion: "En Mendoza solo existe el control de constitucionalidad difuso.", respuesta: false, explicacion: "FALSO. Coexisten difuso y concentrado (acción directa ante la SCJM)." },
      { afirmacion: "La jurisprudencia obligatoria de la SCJ en pleno es fuente primaria del derecho procesal mendocino.", respuesta: true, explicacion: "VERDADERO. Art. 151 CPCCyT: la doctrina legal en pleno es de obligatoria aplicación." },
      { afirmacion: "Las normas determinativas tienen sanción ante su incumplimiento.", respuesta: false, explicacion: "FALSO. Las normas determinativas NO tienen sanción ni prescriben conducta. La mayoría de las normas constitucionales son de este tipo." },
      { afirmacion: "El control de constitucionalidad concentrado se ejerce por todos los jueces.", respuesta: false, explicacion: "FALSO. El concentrado lo ejerce UN SOLO tribunal. El difuso es el que ejercen todos los jueces." },
      { afirmacion: "El derecho procesal es una rama instrumental del derecho material.", respuesta: false, explicacion: "FALSO. Según la cátedra (Palacio y Cattaneo) NO es instrumental. Es autónomo y tiene su fin propio." },
      { afirmacion: "La regla 'locus regit actum' significa que los actos procesales se rigen por la ley del lugar donde se practican.", respuesta: true, explicacion: "VERDADERO. Es una regla de DIP aplicable a los actos del proceso." },
      { afirmacion: "El control material verifica si el órgano que dictó la norma era competente.", respuesta: false, explicacion: "FALSO. Eso es control FORMAL. El material verifica razonabilidad e intimidad." },
      { afirmacion: "La Corte Interamericana de Derechos Humanos integra el Poder Judicial nacional.", respuesta: false, explicacion: "FALSO. Es un órgano supranacional que NO sustituye a los jueces nacionales, solo controla la responsabilidad internacional del Estado." },
      { afirmacion: "Toda actividad estatal se desarrolla mediante procedimiento, pero no toda implica un proceso.", respuesta: true, explicacion: "VERDADERO. Sancionar una ley o dictar un acto administrativo son procedimientos, pero no procesos. Solo la acción procesal genera proceso." },
      { afirmacion: "El control formal pregunta si la atribución corresponde al órgano que actuó.", respuesta: true, explicacion: "VERDADERO. Es el control formal: verificar competencia constitucional del órgano." },
      { afirmacion: "El art. 1 inc. III CPCCyT establece que sus disposiciones son de orden público sin flexibilización posible.", respuesta: false, explicacion: "FALSO. Son de orden público SIN PERJUICIO de las facultades de jueces y partes de flexibilizar los actos procesales." },
      { afirmacion: "El Caso Fayt resolvió cuestiones de control de constitucionalidad.", respuesta: true, explicacion: "VERDADERO. Estableció que el poder constituido puede determinar si lo que se hace es conforme al poder constituyente originario o derivado." }
    ],
    completar: [
      {
        texto: "El Derecho Procesal es una rama __1__ del derecho que estudia el fenómeno jurídico denominado __2__. Su contenido se asienta en la trilogía conceptual de acción, __3__ y proceso. La __4__ es la capacidad de los jueces de sustituir, tanto volitiva como intelectivamente, a las partes. El __5__ es la garantía constitucional que se materializa en derechos como ser oído, ofrecer prueba, alegar y obtener una sentencia efectivizable.",
        respuestas: ["autónoma", "PROCESO", "jurisdicción", "jurisdicción", "debido proceso"],
        bancoExtra: ["pretensión", "competencia", "norma", "sentencia"]
      },
      {
        texto: "Las __1__ del derecho procesal se dividen en primarias (ley, costumbre, jurisprudencia __2__) y secundarias (principios, jurisprudencia y __3__). La costumbre puede ser __4__ legem (según la ley), praeter legem (en ausencia) o __5__ legem (en desuso).",
        respuestas: ["fuentes", "obligatoria", "doctrina", "secundum", "contra"],
        bancoExtra: ["normas", "voluntaria", "ley", "iura"]
      },
      {
        texto: "El control de constitucionalidad puede ser __1__ (un solo tribunal) o __2__ (todos los jueces). Argentina aplica __3__ a nivel federal. En Mendoza coexisten ambos: difuso por amparo y concentrado por acción directa ante la __4__. Las vías son por acción, por incidente o por __5__.",
        respuestas: ["concentrado", "difuso", "difuso", "SCJM", "recurso"],
        bancoExtra: ["mixto", "directo", "Cámara", "demanda"]
      },
      {
        texto: "El __1__ de constitucionalidad verifica si el órgano que dictó la norma era competente. El __2__ de constitucionalidad verifica cuestiones de razonabilidad e intimidad. El control de __3__ tiene la misma lógica pero la norma superior proviene de un tratado __4__.",
        respuestas: ["control formal", "control material", "convencionalidad", "internacional"],
        bancoExtra: ["principio", "control sustantivo", "constitucionalidad", "regional"]
      }
    ],
    unir: [
      [
        { concepto: "Lex fori", definicion: "Las normas procesales se rigen por territorialidad" },
        { concepto: "Locus regit actum", definicion: "Los actos procesales se rigen por la ley del lugar" },
        { concepto: "Norma dinámica", definicion: "Norma procedimental que encadena conductas" },
        { concepto: "Norma estática", definicion: "Dado A debe ser B, con sanción" },
        { concepto: "Control difuso", definicion: "Cualquier juez declara inconstitucionalidad" }
      ],
      [
        { concepto: "Costumbre secundum legem", definicion: "Según la ley (art. 327 CPCCyT)" },
        { concepto: "Costumbre praeter legem", definicion: "En ausencia de norma (embargo de cripto)" },
        { concepto: "Costumbre contra legem", definicion: "Por desuso de una norma vigente" },
        { concepto: "Jurisprudencia obligatoria", definicion: "Doctrina legal de SCJ en pleno (art. 151)" },
        { concepto: "Doctrina", definicion: "Fuente secundaria informal" }
      ],
      [
        { concepto: "Tutela judicial efectiva", definicion: "Sentencia lícita y efectivizable" },
        { concepto: "Debido proceso", definicion: "Ser oído + prueba + alegar" },
        { concepto: "Acción procesal", definicion: "Derecho de peticionar a la autoridad" },
        { concepto: "Iura novit curia", definicion: "El juez conoce el derecho" },
        { concepto: "Per saltum", definicion: "Tribunal superior va a buscar caso por importancia" }
      ]
    ]
  },

  /* ============================== UNIDAD 2 ============================== */
  2: {
    titulo: "Unidad 2 · Evolución histórica y clasificación",
    descripcion: "Antecedentes desde Roma, presupuestos procesales y clasificación de procedimientos.",
    flashcards: [
      { front: "Actions Legis", back: "Fórmulas orales solemnes en el primer proceso romano. Etapas: in iure (ante magistrado) e in iudicium (ante juez privado)." },
      { front: "Procedimiento formulario", back: "Introducido por la Ley Julia (s. III). El magistrado designa juez mediante una fórmula escrita." },
      { front: "Extraordinaria cognitio", back: "Etapa romana donde desaparecen las dos fases: todo se litiga ante el mismo magistrado. Se debilitan oralidad, inmediación y publicidad." },
      { front: "Litiscontestatio", back: "Momento en que se traba la litis, fijando los términos de la controversia entre demandante y demandado ante el magistrado." },
      { front: "Demonstratio", back: "Parte de la fórmula romana: enunciación de los hechos que motivan el litigio." },
      { front: "Intentio", back: "Parte de la fórmula romana: condensa la pretensión del demandante (sujeto + objeto + causa)." },
      { front: "Condemnatio", back: "Parte de la fórmula romana: autoriza al juez a condenar o absolver según el resultado de la prueba." },
      { front: "Exceptio", back: "Salvedad incluida en la fórmula a favor del demandado. Condiciona la condena introduciendo un hecho nuevo." },
      { front: "Praescriptio", back: "Parte accesoria de la fórmula que limita el contenido (antecedente del principio de congruencia)." },
      { front: "Ordalía", back: "Juicio de Dios en el mundo germánico (fuego, agua, duelos). Antecedente del proceso monitorio." },
      { front: "Clementina Saepe Continget", back: "Bula del Papa Clemente V (s. XIV) que introduce el proceso sumario indeterminado." },
      { front: "Ordo iudiciarium privatorum", back: "Procedimiento romano de raíz adoptado por la Iglesia Católica que dio origen al proceso común." },
      { front: "Las Siete Partidas (1258)", back: "Cuerpo normativo de Alfonso X el Sabio que reglamenta el procedimiento civil." },
      { front: "Ley 50 (Argentina)", back: "Primera ley procesal argentina: primer Código de Procedimiento Federal." },
      { front: "Código Ángel D. Rojas (1898)", back: "Ley 434 - Primer código procesal de Mendoza." },
      { front: "Código de Podetti", back: "Ley 2269 - Vigente en Mendoza desde 1/2/1954. Tradición procesal mendocina." },
      { front: "CPCCN (1968)", back: "Código Procesal Civil y Comercial de la Nación. Influencia inquisitiva (Onganía)." },
      { front: "CPCCyT (Ley 9001)", back: "Código procesal actual de Mendoza, vigente desde 1/2/2018. Proceso por audiencias." },
      { front: "Procedimiento (concepto)", back: "Sucesión de actos ordenados y consecutivos vinculados causalmente. Concreto ordenamiento de los actos." },
      { front: "Diferencia proceso-procedimiento", back: "Proceso: concepto LÓGICO (A-N-C-A). Procedimiento: concepto JURÍDICO. Procedimiento es género; proceso es especie." },
      { front: "Objeto del proceso", back: "La SENTENCIA. (El objeto del procedimiento es una resolución que no siempre es sentencia)." },
      { front: "Presupuestos de la acción", back: "1) Adecuada investidura de la autoridad · 2) Capacidad jurídica y procesal · 3) Posibilidad de accionar · 4) Ausencia de caducidad." },
      { front: "Presupuestos del procedimiento", back: "Instancia inicial válida + competencia de la autoridad + actividad (lugar, tiempo y forma)." },
      { front: "Couture: 4 grupos de presupuestos", back: "(a) ejercicio de la acción · (b) validar la pretensión · (c) validez del procedimiento · (d) sentencia favorable." },
      { front: "Continuidad de los presupuestos", back: "No basta que existan al inicio: deben verificarse también al momento de sentenciar." },
      { front: "Procesos universales", back: "Versan sobre la totalidad de un patrimonio para su liquidación y distribución (sucesiones, concursos)." },
      { front: "Procesos singulares", back: "Su objeto consiste en una o más pretensiones sobre hechos, cosas o relaciones específicas." },
      { front: "Clasificación por función", back: "Declarativo · de Condena · Constitutivo · Determinativo · Cautelar · Ejecutivo." },
      { front: "Proceso contencioso", back: "Hay litigio. Tiende a dirimir conflicto u oposición de conductas entre dos partes." },
      { front: "Proceso voluntario", back: "No hay conflicto. Hay petición. Una o varias personas concurren ante el órgano (sucesión, insania)." },
      { front: "Procesos típicos (Mendoza)", back: "Comunes: conocimiento, garantías constitucionales, monitorio, ejecución." },
      { front: "Procesos atípicos (Mendoza)", back: "Especiales: deslinde, juicio de árbitros, conflictos de pueblos originarios. Universales: sucesiones, concursos." },
      { front: "Art. 155 CPCCyT", back: "El proceso de conocimiento es residual, típico y general. Todas las contiendas sin trámite especial se sustancian por este." },
      { front: "Etapas del proceso de conocimiento", back: "Introductiva + Probatoria + Decisoria (Discusión y Sentencia)." },
      { front: "Procesalismo científico", back: "Tercera etapa de la evolución de la ciencia procesal. Escuela alemana → italiana (Chiovenda, Carnelutti, Calamandrei)." },
      { front: "Hans Klein", back: "Concebía al proceso como un mal social que debía resolverse rápido mediante intervención estatal (influencia inquisitiva)." }
    ],
    quiz: [
      {
        pregunta: "El proceso común u ordinario tiene origen en:",
        opciones: ["El derecho germánico exclusivamente", "Una mezcla romano-germánica conservada por la Escuela de Bolonia y la Iglesia Católica", "La Revolución Francesa", "Las Siete Partidas en forma exclusiva"],
        correcta: 1,
        explicacion: "Tras la caída de Roma (476), la Escuela de Bolonia y la Iglesia conservaron el ordo iudiciarium privatorum combinándolo con elementos germánicos."
      },
      {
        pregunta: "Los 4 presupuestos de la ACCIÓN procesal son:",
        opciones: ["Solo la capacidad jurídica del actor", "Adecuada investidura, capacidad jurídica/procesal, posibilidad de accionar y ausencia de caducidad", "Únicamente la competencia del juez", "Pago de tasa de justicia y patrocinio letrado"],
        correcta: 1,
        explicacion: "Los 4 presupuestos: adecuada investidura, capacidad, posibilidad de accionar (caso justiciable) y ausencia de caducidad."
      },
      {
        pregunta: "Según el CPCCyT (art. 155), el proceso de conocimiento es:",
        opciones: ["Un trámite excepcional", "Residual, típico y general para toda contienda sin trámite especial", "Reservado para casos de derecho federal", "Igual al sumarísimo del CPCN"],
        correcta: 1,
        explicacion: "Art. 155: todas las contiendas sin trámite especial se sustancian por proceso de conocimiento. Es residual, típico y general."
      },
      {
        pregunta: "Una característica esencial de los presupuestos procesales es:",
        opciones: ["Solo se verifican al inicio del proceso", "Solo al final", "Continuidad: se verifican al inicio Y al sentenciar", "Solo el juez puede invocarlos"],
        correcta: 2,
        explicacion: "La continuidad: el juez debe verificarlos al sentenciar, no basta que existan al inicio."
      },
      {
        pregunta: "El procedimiento formulario fue introducido por:",
        opciones: ["Las XII Tablas", "La Ley Julia en el siglo III", "Las Siete Partidas", "La Constitución de Adriano"],
        correcta: 1,
        explicacion: "La Ley Julia introduce el procedimiento formulario, base de muchas instituciones procesales modernas."
      },
      {
        pregunta: "La Clementina Saepe Continget introdujo:",
        opciones: ["La litiscontestatio", "El proceso sumario indeterminado", "Las ordalías", "La extraordinaria cognitio"],
        correcta: 1,
        explicacion: "Bula del Papa Clemente V (s. XIV): proceso sumario indeterminado, con reducción de plazos y formalidades."
      },
      {
        pregunta: "La primera ley procesal argentina fue:",
        opciones: ["Las Siete Partidas", "El Código de Podetti", "La Ley 50 (primer Código de Procedimiento Federal)", "La Ley 9001"],
        correcta: 2,
        explicacion: "La Ley 50 fue el primer Código de Procedimiento Federal, base de la codificación nacional."
      },
      {
        pregunta: "El Código de Podetti rigió en Mendoza:",
        opciones: ["Desde 1898 hasta 1953", "Desde 1/2/1954 hasta 1/2/2018", "Solo entre 1968 y 1980", "Nunca rigió en Mendoza"],
        correcta: 1,
        explicacion: "Ley 2269: el proyecto de Podetti rigió en Mendoza desde el 1/2/1954 hasta la entrada en vigor del CPCCyT (1/2/2018)."
      },
      {
        pregunta: "Los procesos pueden clasificarse, los procedimientos no.",
        opciones: ["Verdadero: el proceso es jurídico, se clasifica", "Falso: los PROCESOS no se clasifican, son siempre A-N-C-A; los PROCEDIMIENTOS sí", "Solo se clasifica el proceso penal", "Ambos se clasifican igual"],
        correcta: 1,
        explicacion: "Los procesos NO se clasifican (siempre A-N-C-A); los procedimientos sí, por órgano, materia, contenido, función y estructura."
      },
      {
        pregunta: "Si un proceso afecta la totalidad de un patrimonio para su liquidación, es:",
        opciones: ["Singular", "Universal", "Contencioso", "Voluntario"],
        correcta: 1,
        explicacion: "Los procesos universales versan sobre TODO un patrimonio (sucesiones, concursos). Los singulares sobre pretensiones específicas."
      },
      {
        pregunta: "Los procesos de conocimiento, ejecución y cautelares responden a la clasificación por:",
        opciones: ["Materia", "Contenido", "Función o finalidad", "Estructura"],
        correcta: 2,
        explicacion: "Por función o finalidad: ¿qué quiero hacer? Conocer, ejecutar, cautelar (más declarativo, de condena, constitutivo, determinativo)."
      },
      {
        pregunta: "El procesalismo científico se gesta en:",
        opciones: ["Italia", "Francia", "Alemania, difundido luego en Italia", "Inglaterra"],
        correcta: 2,
        explicacion: "Tercera etapa: germina en la escuela alemana, es difundida por la italiana (Chiovenda, Calamandrei, Carnelutti) y luego adoptada por argentinos."
      },
      {
        pregunta: "El CPCCyT eliminó la clasificación tripartita:",
        opciones: ["Concursal/civil/comercial", "Federal/provincial/municipal", "Ordinario/sumario/sumarísimo", "Penal/civil/laboral"],
        correcta: 2,
        explicacion: "Eliminó la clasificación tripartita ordinario/sumario/sumarísimo. Hoy hay un único Proceso de Conocimiento + Procesos de Conocimiento Especiales."
      },
      {
        pregunta: "Los procesos en Mendoza se clasifican (CPCCyT) en:",
        opciones: ["Ordinarios y sumarios", "Comunes y especiales", "Típicos (comunes) y atípicos (especiales/universales)", "Civiles y comerciales"],
        correcta: 2,
        explicacion: "El CPCCyT mantiene la metodología de Podetti: típicos (Libros II y III) y atípicos (Libro IV: especiales y universales)."
      },
      {
        pregunta: "Los presupuestos procesales determinan:",
        opciones: ["El derecho sustancial", "Si la pretensión es justa", "Si el proceso puede y debe entrar al análisis del fondo", "El monto de la condena"],
        correcta: 2,
        explicacion: "Son requisitos de procedibilidad/admisibilidad: no determinan el derecho sustancial, sino si el proceso puede entrar al análisis."
      },
      {
        pregunta: "Las excepciones de previo y especial pronunciamiento se vinculan con:",
        opciones: ["La sentencia favorable", "La defensa frente a la falta de presupuestos procesales", "El monto del litigio", "La calidad del juez"],
        correcta: 1,
        explicacion: "Cuando faltan presupuestos procesales, se defienden mediante excepciones (incompetencia, falta de personería, litispendencia, cosa juzgada, etc.)."
      }
    ],
    vf: [
      { afirmacion: "Los procesos se pueden clasificar, pero los procedimientos no.", respuesta: false, explicacion: "FALSO. Al revés: los PROCESOS no se clasifican (siempre son A-N-C-A); los PROCEDIMIENTOS sí." },
      { afirmacion: "Todo procedimiento es un proceso, pero no todo proceso es un procedimiento.", respuesta: false, explicacion: "FALSO. Al revés: todo proceso conlleva procedimiento, pero no todo procedimiento genera proceso." },
      { afirmacion: "El CPCCyT de Mendoza eliminó la clasificación tripartita ordinario/sumario/sumarísimo.", respuesta: true, explicacion: "VERDADERO. Hoy existe un único Proceso de Conocimiento + Procesos de Conocimiento Especiales." },
      { afirmacion: "Los presupuestos procesales determinan si la pretensión es justa.", respuesta: false, explicacion: "FALSO. Solo determinan si el proceso puede entrar al análisis (procedibilidad/admisibilidad)." },
      { afirmacion: "La ordalía es un antecedente del proceso monitorio.", respuesta: true, explicacion: "VERDADERO. La ejecución privada y directa germánica es considerada antecedente del monitorio." },
      { afirmacion: "La extraordinaria cognitio reforzó los principios de oralidad e inmediación.", respuesta: false, explicacion: "FALSO. Los DEBILITÓ. Al concentrar todo ante un magistrado, se desplazó hacia un sistema más inquisitivo." },
      { afirmacion: "El proceso de conocimiento es residual y general (art. 155 CPCCyT).", respuesta: true, explicacion: "VERDADERO. Todas las contiendas sin trámite especial se sustancian por este proceso." },
      { afirmacion: "Los procesos voluntarios no tienen procedimiento.", respuesta: false, explicacion: "FALSO. SÍ tienen procedimiento. Lo que no tienen es proceso en sentido estricto, porque no hay conflicto entre partes." },
      { afirmacion: "El Código de Podetti fue sancionado por la Ley 9001.", respuesta: false, explicacion: "FALSO. Podetti fue Ley 2269 (1954). La Ley 9001 (2018) es el actual CPCCyT, que reemplazó a Podetti." },
      { afirmacion: "Las XII Tablas son anteriores al procedimiento formulario.", respuesta: true, explicacion: "VERDADERO. Las XII Tablas datan del s. V a.C. y el formulario fue introducido por la Ley Julia en el s. III." },
      { afirmacion: "Los procesos cautelares hacen cosa juzgada material.", respuesta: false, explicacion: "FALSO. Los procesos/medidas cautelares son provisionales y modificables. Nunca hacen cosa juzgada material." },
      { afirmacion: "El criterio de clasificación de Podetti se basa en la estructura del procedimiento.", respuesta: true, explicacion: "VERDADERO. Podetti clasificaba por la estructura: ordinarios, sumarios, sumarios especiales, compulsorios." },
      { afirmacion: "La extraordinaria cognitio mantuvo las dos fases (in iure e in iudicium).", respuesta: false, explicacion: "FALSO. En la extraordinaria cognitio DESAPARECEN las dos fases: todo se litiga ante el mismo magistrado." },
      { afirmacion: "El Código de Ángel Rojas fue el primero en Mendoza.", respuesta: true, explicacion: "VERDADERO. Ley 434 (1898): primer código procesal mendocino, inspirado en modelos federales." },
      { afirmacion: "La doctrina italiana de Chiovenda, Calamandrei y Carnelutti pertenece al procesalismo científico.", respuesta: true, explicacion: "VERDADERO. Son los principales exponentes italianos del procesalismo científico, tras la escuela alemana." }
    ],
    completar: [
      {
        texto: "El procedimiento es una sucesión de actos __1__ y consecutivos, vinculados __2__ entre sí. El proceso, en cambio, es un concepto __3__ que responde a la estructura A-N-C-A. El objeto del proceso es la __4__, mientras que el objeto del procedimiento es una __5__. Conceptualmente, el procedimiento es el __6__ y el proceso una especie de él.",
        respuestas: ["ordenados", "causalmente", "lógico", "sentencia", "resolución", "género"],
        bancoExtra: ["jurídico", "fáctico", "decreto", "especie"]
      },
      {
        texto: "Los presupuestos de la __1__ son: adecuada investidura de la autoridad, capacidad jurídica y procesal, posibilidad de accionar y ausencia de __2__. Los presupuestos del __3__ incluyen instancia inicial válida, competencia y __4__ (lugar, tiempo y forma). Couture distingue 4 grupos, incluyendo los presupuestos para una sentencia __5__.",
        respuestas: ["acción", "caducidad", "procedimiento", "actividad", "favorable"],
        bancoExtra: ["pretensión", "prescripción", "proceso", "actor", "justa"]
      },
      {
        texto: "Los procesos por contenido se dividen en __1__ (una o más pretensiones específicas) y __2__ (la totalidad del patrimonio). Por cuestión se dividen en __3__ (con litigio) y __4__ (con petición sin conflicto). Por función pueden ser declarativos, de condena, constitutivos, determinativos, __5__ o cautelares.",
        respuestas: ["singulares", "universales", "contenciosos", "voluntarios", "ejecutivos"],
        bancoExtra: ["sumarios", "ordinarios", "obligatorios", "facultativos", "principales"]
      },
      {
        texto: "El CPCCyT mantiene la __1__ de Podetti. Los procesos __2__ son comunes (Libros II y III). Los procesos __3__ incluyen especiales y universales (Libro IV). El art. 155 establece que el proceso de __4__ es residual: todas las contiendas judiciales sin trámite especial se sustancian por él.",
        respuestas: ["metodología", "típicos", "atípicos", "conocimiento"],
        bancoExtra: ["clasificación", "civiles", "penales", "ejecución"]
      }
    ],
    unir: [
      [
        { concepto: "Actions Legis", definicion: "Fórmulas orales y solemnes en el primer proceso romano" },
        { concepto: "Litiscontestatio", definicion: "Momento en que se traba la litis" },
        { concepto: "Clementina Saepe Continget", definicion: "Bula que introdujo el proceso sumario (s. XIV)" },
        { concepto: "Ordo iudiciarium", definicion: "Procedimiento romano adoptado por la Iglesia" },
        { concepto: "Ley Julia", definicion: "Introduce el procedimiento formulario (s. III)" }
      ],
      [
        { concepto: "Ley 50", definicion: "Primer Código de Procedimiento Federal argentino" },
        { concepto: "Código Rojas (1898)", definicion: "Primer código procesal de Mendoza" },
        { concepto: "Código de Podetti", definicion: "Ley 2269 - Mendoza desde 1954" },
        { concepto: "CPCCyT (Ley 9001)", definicion: "Código mendocino actual desde 2018" },
        { concepto: "CPCCN (1968)", definicion: "Código nacional con influencia inquisitiva" }
      ],
      [
        { concepto: "Demonstratio", definicion: "Enunciación de los hechos en la fórmula romana" },
        { concepto: "Intentio", definicion: "Pretensión del demandante" },
        { concepto: "Condemnatio", definicion: "Autoriza al juez a condenar o absolver" },
        { concepto: "Exceptio", definicion: "Salvedad a favor del demandado" },
        { concepto: "Praescriptio", definicion: "Limita el contenido (antecedente de congruencia)" }
      ],
      [
        { concepto: "Procesos singulares", definicion: "Una o más pretensiones específicas" },
        { concepto: "Procesos universales", definicion: "Totalidad del patrimonio (sucesiones)" },
        { concepto: "Procesos contenciosos", definicion: "Con litigio entre partes" },
        { concepto: "Procesos voluntarios", definicion: "Petición sin conflicto (insania)" },
        { concepto: "Procesos atípicos", definicion: "Especiales: deslinde, arbitraje" }
      ]
    ]
  }
};

/* ============================== UNIDAD 3 ============================== */
UNIDADES[3] = {
  titulo: "Unidad 3 · La Jurisdicción",
  descripcion: "Concepto, caracteres, organización judicial nacional y provincial, competencia.",
  flashcards: [
    { front: "Jurisdicción (Chiovenda)", back: "Capacidad de los jueces de sustituir, volitiva e intelectivamente, a las partes para resolver conflictos." },
    { front: "Iurisdictio (etimología)", back: "Decir el derecho. Implica además hacerlo cumplir obligatoriamente." },
    { front: "Sustitución volitiva", back: "El juez impone coactivamente el cumplimiento cuando una parte no quiere acatar." },
    { front: "Sustitución intelectiva", back: "El juez decide el conflicto cuando las partes no se ponen de acuerdo." },
    { front: "Notio", back: "Facultad para conocer la cuestión litigiosa." },
    { front: "Vocatio", back: "Facultad de obligar a las partes a comparecer al proceso." },
    { front: "Coertio", back: "Empleo de la fuerza para el cumplimiento de medidas dentro del proceso." },
    { front: "Judicium", back: "Facultad de resolver el litigio con efecto de cosa juzgada." },
    { front: "Executio", back: "Facultad de ejecutar mediante fuerza pública la sentencia no acatada." },
    { front: "Caracteres de la jurisdicción", back: "Poder-deber · Órganos independientes · Indelegable · Servicio público · Territorial." },
    { front: "Competencia", back: "Aptitud que la ley confiere a un juez para conocer una categoría de asuntos. NO limita la jurisdicción, la organiza." },
    { front: "Competencia territorial", back: "Lugar de demandabilidad. Regla art. 6 CPCCyT: domicilio del demandado." },
    { front: "Competencia material", back: "Civil, comercial, laboral, familia, concursal, penal, tributario, contencioso administrativa." },
    { front: "Competencia funcional", back: "Grado de conocimiento (1ª instancia, Cámara, SCJ)." },
    { front: "Competencia personal", back: "Por la persona del litigante (federales, magistrados, extranjeros)." },
    { front: "Competencia cuantitativa", back: "Por valor del litigio en JUS. Divide juzgados de paz letrados / 1ª instancia." },
    { front: "JUS", back: "Unidad de medida = 1/10 de la asignación básica de juez de 1ª instancia. Enero 2026: $628.730,43." },
    { front: "Competencia prevencional", back: "Quien intervino primero (juez que previno)." },
    { front: "Competencia por conexidad", back: "Vinculación entre litigios contemporáneos." },
    { front: "Improrrogabilidad", back: "Regla general: la competencia no se prorroga. Excepción: territorial (expresa o tácita)." },
    { front: "Indelegabilidad", back: "Art. 4 inc. VI CPCCyT: la competencia atribuida a un tribunal no puede delegarse." },
    { front: "Per saltum", back: "Excepción a la improrrogabilidad por grado: tribunal superior va a buscar un caso por importancia." },
    { front: "Jurisdicción voluntaria (Alvarado)", back: "Función administrativa ejercida por el Poder Judicial. NO es jurisdicción estricta porque no hay conflicto." },
    { front: "Jurisdicción voluntaria (Podetti)", back: "SÍ es jurisdicción: siempre existe contienda actual o potencial latente." },
    { front: "CSJN", back: "5 miembros. Designación: PE propone, Senado aprueba con 2/3 en sesión pública." },
    { front: "Competencia originaria CSJN", back: "Art. 117 CN: embajadores, ministros extranjeros, y casos con provincia parte." },
    { front: "SCJM", back: "7 miembros (CP arts. 142-143). Funciona en pleno (jurisprudencia contradictoria) o en salas sorteadas." },
    { front: "Consejo de la Magistratura", back: "Art. 114 CN, Ley 26.080. 20 miembros. Selecciona magistrados. NO ejerce función jurisdiccional." },
    { front: "Ministerio Público Fiscal", back: "Cabeza: Procurador General de la Nación. Ejerce acción penal pública y defiende legalidad." },
    { front: "Ministerio Público de la Defensa", back: "Cabeza: Defensor General de la Nación. Defensa de pobres y ausentes; garantiza acceso a justicia." },
    { front: "Art. 120 CN", back: "Reconoce al Ministerio Público como órgano INDEPENDIENTE, con autonomía funcional y autarquía financiera." },
    { front: "APA", back: "Acción Procesal Administrativa. En Mendoza puede tramitar en instancia única ante la SCJM." },
    { front: "Caso INTERCORT (CSJN 2009)", back: "Limitó la facultad del recaudador fiscal de trabar embargos sin pasar por el juez. Reafirmó la necesidad de orden judicial." },
    { front: "Justicia federal", back: "Materias que afectan intereses de la Nación: delitos federales, cuestiones constitucionales, derecho federal." },
    { front: "Justicia ordinaria", back: "Provincias conservan justicia local (todo lo no delegado a la Nación)." },
    { front: "Justicia de Paz Letrada", back: "Competencia específica: responsabilidad civil hasta 20 JUS, locaciones, monitorios, pequeñas causas." }
  ],
  quiz: [
    { pregunta: "¿Cuál es la regla general de competencia territorial (art. 6 CPCCyT)?", opciones: ["Juez del actor", "Juez del lugar del hecho", "Juez del domicilio del demandado", "Juez de la capital"], correcta: 2, explicacion: "Art. 6: 'Será competente el Juez del domicilio del demandado'. Las demás opciones son excepciones a elección del actor." },
    { pregunta: "La SCJM se compone de:", opciones: ["5 miembros fijos", "7 miembros, en pleno o salas sorteadas", "9 miembros con salas fijas", "11 miembros por concurso"], correcta: 1, explicacion: "Art. 143 CP: 7 miembros. Funciona en pleno o en salas sorteadas con 3 jueces por causa." },
    { pregunta: "La competencia es prorrogable en razón de:", opciones: ["Materia y cuantía", "Grado", "Territorio (salvo excepciones)", "Función"], correcta: 2, explicacion: "Solo la TERRITORIAL es prorrogable (expresa o tácita). Las demás son improrrogables salvo conexidad, accesoriedad o fuero de atracción." },
    { pregunta: "El órgano supranacional cuya competencia aceptó Argentina es:", opciones: ["CSJN", "SCJM", "Corte Interamericana de DDHH", "Consejo de la Magistratura"], correcta: 2, explicacion: "La Corte IDH es el órgano supranacional cuya competencia el Estado argentino aceptó. No sustituye a los jueces nacionales." },
    { pregunta: "El JUS equivale a:", opciones: ["Un sueldo mínimo", "1/10 del sueldo de juez de 1ª instancia", "El salario del Procurador", "Un salario del peón rural"], correcta: 1, explicacion: "El JUS = 1/10 de la asignación básica de juez de primera instancia. La SCJ comunica el valor anualmente." },
    { pregunta: "La sustitución volitiva del juez consiste en:", opciones: ["Decidir cuando las partes no acuerdan", "Imponer coactivamente cumplimiento ante negativa", "Acordar con las partes", "Designar peritos"], correcta: 1, explicacion: "Sustitución volitiva: el juez impone coactivamente el cumplimiento de la decisión cuando una parte no acata." },
    { pregunta: "El elemento de la jurisdicción que permite obligar a comparecer es:", opciones: ["Notio", "Vocatio", "Coertio", "Executio"], correcta: 1, explicacion: "Vocatio: facultad de obligar a las partes a comparecer al proceso." },
    { pregunta: "El Consejo de la Magistratura tiene función:", opciones: ["Jurisdiccional plena", "Solo administrativa, disciplinaria y de selección. NO ejerce jurisdicción", "Solo política", "Constituyente"], correcta: 1, explicacion: "El Consejo selecciona magistrados, administra el PJ, ejerce facultades disciplinarias y dicta reglamentos. NO ejerce función jurisdiccional." },
    { pregunta: "Para Alvarado, la jurisdicción voluntaria es:", opciones: ["Jurisdicción en sentido estricto", "Función administrativa ejercida por el PJ", "Función legislativa", "Inexistente"], correcta: 1, explicacion: "Para Alvarado NO es jurisdicción estricta. Lo es por la ausencia de conflicto entre partes." },
    { pregunta: "Para Podetti, la jurisdicción voluntaria:", opciones: ["No existe", "Sí es jurisdicción porque hay contienda actual o potencial", "Es solo administrativa", "Es competencia"], correcta: 1, explicacion: "Podetti sostiene que es jurisdicción porque siempre hay contienda actual o potencial latente." },
    { pregunta: "El recaudador fiscal de AFIP fue limitado por la CSJN en el caso:", opciones: ["Fayt", "Halabi", "Intercort (2009)", "Camaronera Patagónica"], correcta: 2, explicacion: "Caso Intercort (2009): la CSJN limitó la facultad de la AFIP de trabar embargos sin orden judicial." },
    { pregunta: "La competencia material en Mendoza se distribuye entre Jueces:", opciones: ["Solo civiles", "Civiles y Comerciales, de Paz Letrado, de Concursos, Tributarios", "Solo federales", "Únicos por departamento"], correcta: 1, explicacion: "Art. 5 CPCCyT: civiles y comerciales, de paz letrado, de paz letrado departamentales, de concursos y quiebras, tributarios." },
    { pregunta: "Los Jueces de Paz Letrados tienen competencia exclusiva en:", opciones: ["Sucesiones", "Amparos", "Locaciones urbanas, monitorios, pequeñas causas, hasta 20 JUS", "Acciones reales"], correcta: 2, explicacion: "Competencias exclusivas: locaciones urbanas y derivadas, monitorios, hasta 20 JUS, pequeñas causas." },
    { pregunta: "Es improrrogable la jurisdicción/competencia respecto a:", opciones: ["Materia, cuantía, grado", "Solo el territorio", "Solo la función", "Nada es improrrogable"], correcta: 0, explicacion: "Art. 4 CPCCyT: improrrogable por grado, materia y cuantía (salvo conexidad). Solo el territorio es prorrogable." },
    { pregunta: "Si el contrato es de consumo y el consumidor tiene domicilio en Mendoza, la competencia territorial es:", opciones: ["Prorrogable libremente", "Improrrogable (regla mendocina)", "Solo determina el actor", "Decide el juez"], correcta: 1, explicacion: "Art. 4 inc. VIII CPCCyT: improrrogable en contratos de consumo, hipotecarios o prendarios cuando se celebren en Mendoza, el consumidor tenga domicilio aquí o el bien esté registrado aquí." },
    { pregunta: "La acción procesal administrativa (APA) en Mendoza:", opciones: ["Tramita en primera instancia ante juez civil", "Tramita en instancia única ante la SCJM tras agotar vía administrativa", "No existe", "Va directamente a CSJN"], correcta: 1, explicacion: "La APA tramita ante la SCJM en instancia única tras agotar la vía administrativa (Ley 9003)." }
  ],
  vf: [
    { afirmacion: "La jurisdicción y la competencia son sinónimos.", respuesta: false, explicacion: "FALSO. La jurisdicción es única e indivisible. La competencia organiza su ejercicio." },
    { afirmacion: "El Consejo de la Magistratura ejerce función jurisdiccional.", respuesta: false, explicacion: "FALSO. Sus funciones son administrativas, disciplinarias y de selección." },
    { afirmacion: "La competencia territorial es prorrogable expresa o tácitamente.", respuesta: true, explicacion: "VERDADERO. Es la única competencia prorrogable, salvo excepciones." },
    { afirmacion: "La jurisdicción es delegable a otros jueces.", respuesta: false, explicacion: "FALSO. Es INDELEGABLE, sin perjuicio de comisionar diligencias específicas fuera de la sede." },
    { afirmacion: "Los jueces administrativos integran el Poder Judicial.", respuesta: false, explicacion: "FALSO. Por eso, en sentido estricto, carecen de jurisdicción según la cátedra." },
    { afirmacion: "La SCJM tiene 5 miembros como la CSJN.", respuesta: false, explicacion: "FALSO. La SCJM tiene 7 miembros (art. 143 CP)." },
    { afirmacion: "La competencia por valor se mide en JUS, equivalente a 1/10 del sueldo de juez de 1ª instancia.", respuesta: true, explicacion: "VERDADERO. Art. 7 CPCCyT: el JUS es la unidad de medida para competencia por cuantía y honorarios." },
    { afirmacion: "El per saltum permite a un tribunal inferior tomar casos del superior.", respuesta: false, explicacion: "FALSO. Al revés: un tribunal SUPERIOR va a buscar un caso del inferior por su importancia o novedad." },
    { afirmacion: "La Notio es la facultad de ejecutar la sentencia.", respuesta: false, explicacion: "FALSO. La Notio es la facultad de CONOCER la cuestión litigiosa. La ejecución es Executio." },
    { afirmacion: "El Ministerio Público es un órgano del Poder Judicial.", respuesta: false, explicacion: "FALSO. Es un órgano EXTRAPODER (art. 120 CN), independiente, con autonomía funcional y autarquía." },
    { afirmacion: "Los Estados extranjeros gozan de inmunidad de jurisdicción en todos los casos.", respuesta: false, explicacion: "FALSO. Pueden ser sometidos con su consentimiento, por falta de reciprocidad, o cuando el acto no es de gobierno." },
    { afirmacion: "La competencia territorial puede ser prorrogada tácitamente si el demandado no opone excepción de incompetencia.", respuesta: true, explicacion: "VERDADERO. Si no se opone la excepción al ser corrido el traslado, opera la prórroga tácita." },
    { afirmacion: "La SCJM puede actuar como órgano de primera instancia.", respuesta: true, explicacion: "VERDADERO. En la APA y otras competencias originarias (acción de inconstitucionalidad) la SCJM actúa en instancia única." },
    { afirmacion: "Existe inmunidad absoluta de los jueces ante el Consejo de la Magistratura.", respuesta: false, explicacion: "FALSO. El Consejo abre el procedimiento de remoción y ejerce facultades disciplinarias." },
    { afirmacion: "La jurisdicción es ejercida sobre personas y cosas dentro del límite territorial.", respuesta: true, explicacion: "VERDADERO. La jurisdicción se ejerce sobre las personas y cosas que existen dentro del límite territorial del órgano." }
  ],
  completar: [
    { texto: "La jurisdicción es la facultad del Estado de administrar __1__ en el caso concreto, sustituyendo a las __2__ en la resolución del conflicto. Sus elementos son: notio, __3__, coertio, judicium y __4__. La __5__, en cambio, organiza el ejercicio de la jurisdicción, distribuyéndola por territorio, materia, función, persona y __6__.", respuestas: ["justicia", "partes", "vocatio", "executio", "competencia", "cuantía"], bancoExtra: ["proceso", "litigio", "sentencia", "demanda"] },
    { texto: "Los caracteres de la jurisdicción son: poder-__1__, órganos __2__, __3__, servicio público y __4__. La sustitución __5__ implica decidir; la sustitución __6__ implica imponer coactivamente.", respuestas: ["deber", "independientes", "indelegable", "territorial", "intelectiva", "volitiva"], bancoExtra: ["facultativa", "públicos", "delegable", "personal"] },
    { texto: "La CSJN se integra con __1__ miembros designados por el __2__ con acuerdo del Senado por __3__. La SCJM tiene __4__ miembros y funciona en __5__ o en __6__.", respuestas: ["5", "PE", "2/3", "7", "pleno", "salas"], bancoExtra: ["9", "Congreso", "mayoría", "salas fijas"] },
    { texto: "La competencia __1__ es prorrogable por acuerdo expreso o tácito. La competencia por __2__, por la __3__ y por __4__ son improrrogables (salvo conexidad). El __5__ es una excepción a la improrrogabilidad por grado en casos urgentes.", respuestas: ["territorial", "materia", "cuantía", "grado", "per saltum"], bancoExtra: ["función", "persona", "carácter", "fuero", "amparo"] }
  ],
  unir: [
    [{ concepto: "Notio", definicion: "Facultad de conocer la cuestión" }, { concepto: "Vocatio", definicion: "Obligar a comparecer" }, { concepto: "Coertio", definicion: "Empleo de la fuerza" }, { concepto: "Judicium", definicion: "Resolver con cosa juzgada" }, { concepto: "Executio", definicion: "Ejecutar la sentencia" }],
    [{ concepto: "Competencia territorial", definicion: "Domicilio del demandado (regla)" }, { concepto: "Competencia material", definicion: "Civil, penal, laboral" }, { concepto: "Competencia funcional", definicion: "Grado de conocimiento" }, { concepto: "Competencia cuantitativa", definicion: "Medida en JUS" }, { concepto: "Competencia personal", definicion: "Por la persona del litigante" }],
    [{ concepto: "CSJN", definicion: "5 miembros, 2/3 del Senado" }, { concepto: "SCJM", definicion: "7 miembros, pleno o salas" }, { concepto: "Consejo de la Magistratura", definicion: "Selecciona magistrados (art. 114)" }, { concepto: "Ministerio Público", definicion: "Órgano extrapoder (art. 120)" }, { concepto: "Justicia de Paz Letrada", definicion: "Pequeñas causas, locaciones, monitorios" }]
  ]
};

/* ============================== UNIDAD 5 ============================== */
UNIDADES[5] = {
  titulo: "Unidad 5 · El Proceso",
  descripcion: "Concepto, objeto, naturaleza jurídica, principios y reglas procesales.",
  flashcards: [
    { front: "Proceso (concepto lógico)", back: "Serie lógica y consecuencial de instancias bilaterales conectadas entre sí por la autoridad." },
    { front: "Proceso (concepto jurídico)", back: "Método de debate dialéctico y pacífico entre dos partes iguales ante autoridad imparcial." },
    { front: "A-N-C-A", back: "Estructura lógica invariable: Afirmación - Negación - Confirmación - Alegación." },
    { front: "Conflicto", back: "Realidad social: pretensión + resistencia. NO está en el proceso." },
    { front: "Litigio", back: "Afirmación en el plano jurídico procesal del conflicto. El juez resuelve litigios, no conflictos." },
    { front: "Controversia", back: "Litigio contestado: efectiva discusión por resistencia expresa del demandado." },
    { front: "Razón de ser del proceso", back: "Erradicación de toda fuerza ILEGÍTIMA. Mantenimiento de la paz social." },
    { front: "Imparcialidad", back: "No tener interés subjetivo en la resolución del litigio." },
    { front: "Impartialidad", back: "No estar colocado en posición de parte. Concepto del garantismo procesal." },
    { front: "Independencia (juez)", back: "No tener influencia de las partes ni del 'mandamás'. Prohibición de jueces ad hoc." },
    { front: "Sistema dispositivo", back: "Las partes deciden inicio, prueba e impulso. Juez tercero neutral. Propio de lo civil." },
    { front: "Sistema inquisitivo", back: "Juez activo, investiga, produce prueba de oficio. Tradicionalmente penal." },
    { front: "Teoría del contrato (privatista)", back: "El proceso es un contrato inspirado en la litiscontestatio romana. Criticado por la rebeldía." },
    { front: "Teoría de la relación jurídica", back: "Mayoritaria. El proceso es una relación jurídica autónoma, compleja y pública." },
    { front: "Teoría de la situación jurídica", back: "Goldschmidt: el proceso es el ESTADO en que se encuentra una persona frente a la sentencia esperada." },
    { front: "Proceso como sistema", back: "Conjunto organizado de elementos: insumos → procesador → producto → control → retroalimentación." },
    { front: "5 principios procesales", back: "Imparcialidad · Igualdad · Transitoriedad · Eficacia de la serie · Moralidad procesal." },
    { front: "Imparcialidad (3 facetas)", back: "Imparcialidad + Impartialidad + Independencia." },
    { front: "Bilateralidad o contradicción", back: "Consecuencia del principio de igualdad: cada parte tiene derecho a ser oída sobre lo afirmado por la otra." },
    { front: "Plazo razonable", back: "Manifestación del principio de transitoriedad. Garantía constitucional-convencional." },
    { front: "Eficacia vs Eficiencia", back: "Eficacia: desarrollo procedimental (acción). Eficiencia: idoneidad (pretensión)." },
    { front: "Eficacia de la serie", back: "Requiere los 4 pasos A-N-C-A. Si falta uno, se vuelve ineficaz." },
    { front: "Moralidad procesal", back: "Prohibición de portarse mal (no llevar testigo falso), no deber de portarse bien (puedo callarme)." },
    { front: "Oralidad", back: "Realización del acto procesal de forma hablada (audiencias)." },
    { front: "Escritura", back: "Acto procesal mediante signos/símbolos en idioma español." },
    { front: "Inmediación", back: "Los actos deben realizarse en presencia del juzgador que va a resolver (audiencias)." },
    { front: "Concentración", back: "Serie procedimental en un mismo acto o el menor número posible, temporalmente próximos." },
    { front: "Eventualidad", back: "Todas las defensas deben proponerse SIMULTÁNEAMENTE para que, si una se rechaza, se considere la siguiente." },
    { front: "Adquisición", back: "El resultado confirmatorio se adquiere para el proceso. Quien produce prueba adversa no puede desistirla." },
    { front: "Saneamiento", back: "Facultades del juez para decidir liminalmente sobre cuestiones improponibles o que dilatan el proceso." },
    { front: "Preclusión", back: "Realizar actos en el tiempo dado. No realizar facultad agotada. Si no se realiza el acto, se pierde la facultad." },
    { front: "Unidad de vista", back: "Opuesta a preclusión: en materia penal el demandado puede declarar en cualquier momento." },
    { front: "Congruencia", back: "Estricta correspondencia entre sentencia y pretensión-resistencia. Pilar del debido proceso." },
    { front: "Extra petita", back: "Vicio de incongruencia: el juez da algo distinto a lo pedido." },
    { front: "Ultra petita", back: "Vicio: el juez da MÁS de lo pedido (si el rubro no es actualizable)." },
    { front: "Citra/infra petita", back: "Vicio: el juez omite resolver puntos solicitados." },
    { front: "Incongruencia interna", back: "Incoherencia entre la motivación y la decisión de la sentencia." },
    { front: "Causa formal del proceso", back: "El sistema procesal: estructura con principios y reglas." },
    { front: "Causa material del proceso", back: "Normas dinámicas y actividades de las partes." },
    { front: "Causa final del proceso", back: "Paz social. Al derecho no le importa la verdad." }
  ],
  quiz: [
    { pregunta: "El objeto del proceso es:", opciones: ["Averiguar la verdad", "Resolver el conflicto", "La sentencia", "Aplicar la ley"], correcta: 2, explicacion: "La sentencia es el objeto. Por eso no integra el concepto del proceso ni la serie A-N-C-A." },
    { pregunta: "La razón de ser del proceso es:", opciones: ["Averiguar verdad material", "Erradicación de la fuerza ilegítima para mantener la paz", "Castigar culpables", "Hacer justicia"], correcta: 1, explicacion: "La razón de ser es la erradicación de la fuerza ilegítima dentro de la sociedad para asegurar la paz." },
    { pregunta: "La teoría del proceso como SITUACIÓN JURÍDICA fue formulada por:", opciones: ["Chiovenda", "Goldschmidt", "Carnelutti", "Calamandrei"], correcta: 1, explicacion: "Goldschmidt negó la relación jurídica procesal: sostuvo que el proceso es una situación jurídica - el estado frente a la sentencia esperada." },
    { pregunta: "El concepto de IMPARTIALIDAD significa:", opciones: ["No tener interés en el resultado", "No estar colocado en posición de parte", "No tener influencias políticas", "Aplicar la ley en abstracto"], correcta: 1, explicacion: "Impartialidad (garantismo): no estar colocado en posición de parte ni realizar actos que corresponden a las partes." },
    { pregunta: "El sistema dispositivo se caracteriza por:", opciones: ["Juez investigador", "Privilegiar libertad y voluntad de las partes que impulsan el proceso", "Búsqueda de verdad material", "Iniciativa estatal"], correcta: 1, explicacion: "Dispositivo: las partes son centro y destinatarias, deciden inicio, impulso, prueba. Juez como tercero." },
    { pregunta: "El sistema inquisitivo prioriza:", opciones: ["Libertad", "Verdad real, aplicación íntegra de la consecuencia jurídica", "Voluntad de las partes", "Disposición"], correcta: 1, explicacion: "Inquisitivo: el Estado/juez inicia y dirige. Prioriza la verdad y aplicación total de la consecuencia jurídica." },
    { pregunta: "Los 5 principios procesales según la cátedra son:", opciones: ["Oralidad, escritura, mediación, inmediación, preclusión", "Imparcialidad, Igualdad, Transitoriedad, Eficacia, Moralidad", "Solo el dispositivo", "Solo congruencia"], correcta: 1, explicacion: "Los 5 principios procesales: Imparcialidad del juzgador, Igualdad de las partes, Transitoriedad, Eficacia de la serie y Moralidad procesal." },
    { pregunta: "Los principios son a las reglas como:", opciones: ["Idénticos", "Argumento normativo vs aserción normativa", "Más estrictos", "Menos importantes"], correcta: 1, explicacion: "Principios = argumentos normativos (deliberación). Reglas = aserciones normativas (aplicar o no, sin deliberación)." },
    { pregunta: "El vicio en que el juez da algo distinto a lo pedido se llama:", opciones: ["Ultra petita", "Extra petita", "Citra petita", "Incongruencia interna"], correcta: 1, explicacion: "Extra petita: el juez da algo distinto a lo pedido. Vicio de incongruencia." },
    { pregunta: "Si el juez omite tratar un rubro pedido (ej. daño moral), se trata de:", opciones: ["Ultra petita", "Extra petita", "Citra o infra petita", "Incongruencia interna"], correcta: 2, explicacion: "Citra/infra petita: el juez da MENOS de lo reclamado, omitiendo resolver puntos solicitados." },
    { pregunta: "La regla de PRECLUSIÓN significa:", opciones: ["El acto puede repetirse", "Realizar actos en su tiempo; si no, se pierde la facultad", "El juez decide los plazos", "Es una regla del sistema inquisitivo"], correcta: 1, explicacion: "Preclusión: cada acto procesal tiene su tiempo; vencido, la facultad se pierde. Opuesta a la unidad de vista del proceso penal." },
    { pregunta: "La regla de EVENTUALIDAD obliga a:", opciones: ["Esperar el resultado de cada defensa", "Proponer todas las defensas simultáneamente", "Cambiar de estrategia procesal", "Diferir las defensas"], correcta: 1, explicacion: "Eventualidad: todas las defensas deben proponerse simultáneamente para que, si una se rechaza, se considere la siguiente." },
    { pregunta: "El método de discusión termina cuando:", opciones: ["El juez dicta sentencia", "Cualquiera de los antagonistas deja de discutir", "Se cumple el plazo legal", "Las partes pagan tasas"], correcta: 1, explicacion: "Si el proceso es un método de discusión y la sentencia su objeto, ésta no lo integra. El método termina cuando las partes dejan o deben dejar de discutir (llamamiento de autos)." },
    { pregunta: "Los principios procesales NO admiten contraposición coherente porque:", opciones: ["Son arbitrarios", "Solo hay un principio aplicable; no hay 'principio de imparcialidad y de parcialidad' simultáneo", "Son legales", "Cambian con el tiempo"], correcta: 1, explicacion: "Los principios son unidimensionales: no admiten directivas antagónicas. Las reglas, en cambio, operan dicotómicamente." },
    { pregunta: "La estructura A-N-C-A se relaciona con qué etapas procedimentales del CPCCyT:", opciones: ["Demanda y sentencia solamente", "Demanda-contestación-audiencia inicial-audiencia final-sentencia", "Solo audiencias", "Solo recursos"], correcta: 1, explicacion: "Afirmación = demanda; Negación = contestación; Confirmación = audiencia inicial/probatoria; Alegación = audiencia final." },
    { pregunta: "La ECONOMÍA procesal hace referencia a:", opciones: ["Solo plazos", "Costos y reducción de esfuerzos sin correlación con la necesidad", "Solo gastos", "Honorarios"], correcta: 1, explicacion: "Economía procesal: costos + reducción de esfuerzos que no guarden correlación con la necesidad. Distinta de celeridad (tiempo)." }
  ],
  vf: [
    { afirmacion: "La sentencia es parte del proceso porque cierra la serie procedimental.", respuesta: false, explicacion: "FALSO. Es el OBJETO del proceso, no parte de él. Está fuera de la serie A-N-C-A." },
    { afirmacion: "Para Goldschmidt, el proceso es una relación jurídica.", respuesta: false, explicacion: "FALSO. Goldschmidt NEGÓ la relación jurídica. Sostuvo que es una situación jurídica." },
    { afirmacion: "En el sistema inquisitivo el juez puede producir prueba de oficio.", respuesta: true, explicacion: "VERDADERO. El sistema inquisitivo asigna al juez rol activo de investigación." },
    { afirmacion: "Para Fornetti existe un sistema procesal 'mixto'.", respuesta: false, explicacion: "FALSO. Para Fornetti no existe sistema mixto desde la lógica: o libertad o poder del Estado." },
    { afirmacion: "La impartialidad es un concepto del activismo procesal.", respuesta: false, explicacion: "FALSO. Es un concepto del GARANTISMO procesal. El activismo permite que el juez realice actos de parte." },
    { afirmacion: "La regla de preclusión rige en materia penal.", respuesta: false, explicacion: "FALSO. En materia penal rige la unidad de vista, no la preclusión. El demandado puede declarar en cualquier momento." },
    { afirmacion: "La adquisición procesal impide desistir de la prueba propia adversa.", respuesta: true, explicacion: "VERDADERO. El resultado confirmatorio se adquiere para el proceso. Quien produce prueba adversa no puede desistirla." },
    { afirmacion: "El proceso es transitorio: debe terminar en algún momento.", respuesta: true, explicacion: "VERDADERO. Es el principio de transitoriedad: garantía constitucional-convencional del plazo razonable." },
    { afirmacion: "El proceso requiere los 4 pasos A-N-C-A: si falta uno, se vuelve ineficaz.", respuesta: true, explicacion: "VERDADERO. Es el principio de eficacia de la serie procedimental." },
    { afirmacion: "La moralidad procesal obliga a llevar pruebas que perjudiquen al propio cliente.", respuesta: false, explicacion: "FALSO. Solo prohíbe portarse mal (no llevar testigo falso), pero no obliga a perjudicarse." },
    { afirmacion: "El juez en sistema dispositivo se preocupa por la verdad real.", respuesta: false, explicacion: "FALSO. El juez dispositivo NO se preocupa por la verdad investigativa: su preocupación es la paz social y la resolución según lo propuesto." },
    { afirmacion: "Los principios admiten directivas antagónicas (ej. parcialidad e imparcialidad coexisten).", respuesta: false, explicacion: "FALSO. Los principios NO admiten directivas antagónicas. Las reglas operan dicotómicamente, pero los principios no se contraponen entre sí." },
    { afirmacion: "La causa final del proceso es averiguar la verdad.", respuesta: false, explicacion: "FALSO. La causa final es la paz social. Al derecho no le importa la verdad sino la pacificación del conflicto." },
    { afirmacion: "Para Alvarado, el proceso es una categoría jurídica propia inconfundible.", respuesta: true, explicacion: "VERDADERO. El proceso es proceso y punto: una categoría irrepetible no subsumible en otra." },
    { afirmacion: "La incongruencia interna es la falta de coherencia entre motivación y decisión.", respuesta: true, explicacion: "VERDADERO. Incongruencia interna: incoherencia entre la motivación (considerandos) y la decisión (parte resolutiva)." }
  ],
  completar: [
    { texto: "El proceso, desde el punto de vista lógico, es la serie __1__ y __2__ de instancias __3__ conectadas entre sí por la autoridad. Su estructura invariable es __4__: afirmación, negación, confirmación y alegación. Los jueces no resuelven __5__, sino __6__. La razón de ser del proceso es la erradicación de la __7__ para mantener la paz social.", respuestas: ["lógica", "consecuencial", "bilaterales", "A-N-C-A", "conflictos", "litigios", "fuerza"], bancoExtra: ["controversia", "violencia", "pretensión", "obligatoria"] },
    { texto: "Los 5 principios procesales son: __1__, igualdad de las partes, __2__, eficacia de la serie y __3__. La imparcialidad engloba 3 facetas: imparcialidad, __4__ e independencia. La consecuencia natural del principio de igualdad es la regla de __5__ o contradicción.", respuestas: ["imparcialidad", "transitoriedad", "moralidad", "impartialidad", "bilateralidad"], bancoExtra: ["preclusión", "publicidad", "neutralidad", "ecuanimidad", "oralidad"] },
    { texto: "El sistema __1__ privilegia la libertad de las partes que impulsan el proceso. El sistema __2__ prioriza la verdad y la aplicación íntegra de la consecuencia jurídica. La __3__ es la regla del 'realizar el acto en su tiempo o perder la facultad'. La __4__ es la regla del proceso penal: el imputado puede declarar en cualquier momento. La regla de __5__ obliga a proponer todas las defensas simultáneamente.", respuestas: ["dispositivo", "inquisitivo", "preclusión", "unidad de vista", "eventualidad"], bancoExtra: ["mixto", "acusatorio", "concentración", "adquisición", "saneamiento"] },
    { texto: "Los vicios de incongruencia son: __1__ petita (dar algo distinto), __2__ petita (dar más de lo pedido), __3__ petita (dar menos) e incongruencia __4__ (entre motivación y decisión). La congruencia exige correspondencia entre sentencia y pretensión-resistencia en sujeto, objeto y __5__.", respuestas: ["extra", "ultra", "citra", "interna", "causa"], bancoExtra: ["meta", "infra", "supra", "formal", "imputación"] }
  ],
  unir: [
    [{ concepto: "Conflicto", definicion: "Realidad social: pretensión + resistencia" }, { concepto: "Litigio", definicion: "Afirmación del conflicto en el plano jurídico" }, { concepto: "Controversia", definicion: "Litigio contestado: discusión efectiva" }, { concepto: "Imparcialidad", definicion: "No tener interés en el resultado" }, { concepto: "Impartialidad", definicion: "No estar colocado en posición de parte" }],
    [{ concepto: "Oralidad", definicion: "Realización hablada del acto procesal" }, { concepto: "Escritura", definicion: "Acto mediante signos/símbolos" }, { concepto: "Inmediación", definicion: "Realización ante el juez que resolverá" }, { concepto: "Mediación", definicion: "Conocimiento indirecto del juez" }, { concepto: "Concentración", definicion: "Serie en un mismo acto o pocos próximos" }],
    [{ concepto: "Preclusión", definicion: "Realizar acto en su tiempo o perderlo" }, { concepto: "Eventualidad", definicion: "Todas las defensas simultáneas" }, { concepto: "Adquisición", definicion: "Resultado confirmatorio se adquiere para el proceso" }, { concepto: "Saneamiento", definicion: "Juez decide liminalmente sobre improponibles" }, { concepto: "Unidad de vista", definicion: "Opuesta a preclusión (proceso penal)" }],
    [{ concepto: "Teoría del contrato", definicion: "Privatista: inspirada en litiscontestatio" }, { concepto: "Relación jurídica", definicion: "Publicista mayoritaria" }, { concepto: "Situación jurídica", definicion: "Goldschmidt: estado frente a sentencia" }, { concepto: "Proceso como sistema", definicion: "Insumos-procesador-producto" }, { concepto: "Proceso para Alvarado", definicion: "Categoría propia inconfundible" }]
  ]
};

/* ============================== UNIDAD 4 ============================== */
UNIDADES[4] = {
  titulo: "Unidad 4 · Acción y Pretensión Procesal",
  descripcion: "Teorías de la acción, pretensión, demanda, excepciones, identificación de pretensiones.",
  flashcards: [
    { front: "Denuncia", back: "Instancia: participación en conocimiento a la autoridad SIN interés propio." },
    { front: "Petición", back: "Reclamo administrativo. La autoridad da lo que ella misma tiene que dar." },
    { front: "Reconsideración", back: "Petición de revaluación de una decisión administrativa." },
    { front: "Queja", back: "Instancia para paliar el silencio administrativo (pronto despacho)." },
    { front: "Acción procesal", back: "Única figura que vincula a 3 sujetos: actor-autoridad-demandado." },
    { front: "Las 5 instancias", back: "Denuncia · Petición · Reconsideración · Queja · Acción procesal." },
    { front: "Teoría clásica de la acción", back: "La acción es el derecho material puesto en movimiento. Crítica: ¿qué pasa si carece de derecho?" },
    { front: "Teoría abstracta (Degenkolb)", back: "La acción es el derecho a peticionar a la autoridad sin importar tener razón." },
    { front: "Couture sobre la acción", back: "Derecho autónomo y abstracto que nace del derecho constitucional de peticionar (art. 14 CN)." },
    { front: "Acción según Guasp", back: "Es abstracta pero lo importante es la PRETENSIÓN, que da funcionalidad al proceso." },
    { front: "Acción según Alvarado", back: "Instancia necesariamente bilateral." },
    { front: "Acción según Briseño Sierra", back: "Es una actividad: por eso vincula a 3 sujetos. Surge bilateralidad de instancia y de audiencia." },
    { front: "Pretensión", back: "Declaración de voluntad para subordinar a la propia voluntad una voluntad ajena." },
    { front: "Pretensión material", back: "Acto de voluntad: 'dame esto' / 'no te lo doy'. Hace referencia al conflicto." },
    { front: "Pretensión procesal", back: "Reclamación de la parte ante el juez para que dicte sentencia favorable. Hace referencia al litigio." },
    { front: "Demanda", back: "Acto procesal que materializa el ejercicio de la acción y contiene la pretensión." },
    { front: "¿Quién insta?", back: "Toda persona jurídicamente capaz (capacidad procesal, no civil de obrar)." },
    { front: "¿Ante quién insta?", back: "Autoridad competente (juez, Senado, árbitro, jury)." },
    { front: "¿Por qué insta?", back: "Mantenimiento de la paz social (causa eficiente)." },
    { front: "¿Para qué insta?", back: "Dar apertura y desarrollo a un proceso (causa final)." },
    { front: "Elemento sujeto de la pretensión", back: "Calidad jurídica del compareciente: por sí o por un 3º (representación voluntaria, legal, necesaria)." },
    { front: "Objeto inmediato de la pretensión", back: "Tipo de resolución judicial: declarativa, condena, constitutiva, determinativa, cautelar, ejecutiva." },
    { front: "Objeto mediato de la pretensión", back: "El bien de la vida que se persigue (la lapicera, indemnización, etc.)." },
    { front: "Causa de la pretensión", back: "Hecho invocado + imputación jurídica. Ambos elementos son parte de la causa." },
    { front: "Congruencia", back: "Estricta correspondencia entre sentencia y pretensión: sujeto-objeto-causa." },
    { front: "Identidad de pretensiones", back: "Coinciden TODOS los elementos. Origina litispendencia o cosa juzgada." },
    { front: "Conexidad subjetiva", back: "Mismos sujetos en igual posición, distinto objeto y causa. Acumulación voluntaria." },
    { front: "Conexidad objetiva", back: "Mismo objeto, distintos sujetos y causa. Acumulación voluntaria." },
    { front: "Conexidad causal", back: "Misma causa obligacional con misma imputación. Origina acumulación NECESARIA (litisconsorcio)." },
    { front: "Conexidad mixta objetivo-causal", back: "Relación inescindible. Litisconsorcio necesario (ej. filiación matrimonial)." },
    { front: "Conexidad mixta subjetivo-causal", back: "Mismos sujetos en posiciones invertidas, misma causa, distinto objeto. Reconvención." },
    { front: "Afinidad", back: "Mismo sujeto, idéntico hecho, distinta imputación. Intervención de terceros." },
    { front: "Excepción de carencia de acción", back: "La acción no es admisible: la pretensión no puede procesarse. Resolver antes que toda otra cuestión." },
    { front: "Excepción de caducidad de la acción", back: "Ha transcurrido el plazo legal sin actividad útil. Impide procesar." },
    { front: "Excepción de incompetencia", back: "Excepción que paraliza el proceso por falta de competencia del juez." },
    { front: "Excepción de pago / novación", back: "Excepción que ataca la pretensión por causa extintiva de la obligación." },
    { front: "Excepción de inhabilidad de título", back: "El título carece de fuerza ejecutiva (no la otorga la ley o no surge del texto)." },
    { front: "Excepción de prejudicialidad", back: "Existe proceso penal sobre el mismo hecho. El juez civil debe esperar a que se resuelva." }
  ],
  quiz: [
    { pregunta: "¿Cuál es la única instancia procesal que vincula a 3 sujetos?", opciones: ["Denuncia", "Petición", "Reconsideración", "Acción procesal"], correcta: 3, explicacion: "Solo la acción procesal vincula a 3 sujetos: actor-autoridad-demandado. Por eso genera proceso." },
    { pregunta: "Para Alvarado, la acción procesal es:", opciones: ["Derecho material en movimiento", "Instancia necesariamente bilateral", "Derecho a obtener sentencia favorable", "Declaración de voluntad"], correcta: 1, explicacion: "La acción procesal como instancia necesariamente bilateral: única definición unívoca." },
    { pregunta: "Pedro reclama a Juan cumplir contrato, Juan reclama nulidad del mismo contrato. Tipo:", opciones: ["Identidad", "Conexidad subjetiva", "Conexidad mixta subjetivo-causal (reconvención)", "Afinidad"], correcta: 2, explicacion: "Mismos sujetos en posiciones invertidas, misma causa, distinto objeto: reconvención." },
    { pregunta: "El objeto INMEDIATO de la pretensión es:", opciones: ["El bien de la vida", "El tipo de resolución judicial buscada", "El hecho", "La imputación"], correcta: 1, explicacion: "Objeto inmediato: tipo de resolución (declarativa, condena, etc.). LA SENTENCIA SE CALIFICA POR LA PRETENSIÓN." },
    { pregunta: "La causa de la pretensión tiene:", opciones: ["Solo el hecho", "Solo la imputación jurídica", "Hecho invocado + imputación jurídica", "Solo el derecho aplicable"], correcta: 2, explicacion: "Causa = hecho fáctico (lo que pasó) + imputación jurídica (cómo el derecho lo califica)." },
    { pregunta: "Cuando una persona pone en conocimiento de la autoridad un hecho sin tener interés propio, se trata de:", opciones: ["Petición", "Denuncia", "Queja", "Acción"], correcta: 1, explicacion: "Denuncia: participación en conocimiento sin interés ni pretensión propia." },
    { pregunta: "La pretensión es un acto:", opciones: ["Intelectivo: puede ser verdadero o falso", "De voluntad: 'quiero' / 'no quiero'", "Material exclusivamente", "Jurisdiccional"], correcta: 1, explicacion: "La pretensión es acto de VOLUNTAD, no de conocimiento. Por eso no puede calificarse como verdadera o falsa." },
    { pregunta: "Si A demanda a B por accidente y luego B demanda a A por el mismo accidente con los mismos elementos:", opciones: ["Indiferencia", "Identidad → litispendencia o cosa juzgada", "Conexidad causal", "Afinidad"], correcta: 1, explicacion: "Coinciden todos los elementos (S-O-C): identidad. Origina litispendencia (contemporánea) o cosa juzgada (sucesiva)." },
    { pregunta: "Pedro choca a Juan con auto de Diego. Juan demanda a Pedro por daño emergente y a Diego por daño moral:", opciones: ["Identidad", "Conexidad mixta objetivo-causal", "Afinidad", "Conexidad subjetiva"], correcta: 2, explicacion: "Mismo sujeto (Juan), idéntico hecho (choque), distinta imputación y objeto: AFINIDAD. Intervención de terceros." },
    { pregunta: "Una excepción que ataca la pretensión por causa extintiva de obligaciones es:", opciones: ["Incompetencia", "Litispendencia", "Pago", "Defecto legal"], correcta: 2, explicacion: "Excepción de pago: ataca la pretensión sosteniendo que la obligación ya fue extinguida." },
    { pregunta: "El derecho de acción nace del derecho constitucional de:", opciones: ["Defensa en juicio", "Peticionar a las autoridades (art. 14 CN)", "Asociación", "Libertad de expresión"], correcta: 1, explicacion: "Couture establece que el derecho autónomo y abstracto de acción nace del derecho constitucional de peticionar (art. 14 CN)." },
    { pregunta: "Reclamar filiación matrimonial contra padre y madre presenta:", opciones: ["Identidad", "Conexidad subjetiva", "Conexidad mixta objetivo-causal (inescindible)", "Indiferencia"], correcta: 2, explicacion: "Relación jurídica inescindible: no se puede ser hijo del padre sin serlo de la madre. Litisconsorcio necesario." },
    { pregunta: "Excepción que se debe resolver antes que toda otra cuestión:", opciones: ["Pago", "Litispendencia", "Carencia de acción", "Cosa juzgada"], correcta: 2, explicacion: "La excepción de carencia de acción ataca el presupuesto fundamental de la acción y debe resolverse primero (o ser suplida de oficio)." },
    { pregunta: "El imputado en el proceso penal demanda? La acción penal en realidad es:", opciones: ["Idéntica a la civil", "Una pretensión punitiva", "Una petición", "No existe"], correcta: 1, explicacion: "En rigor, la 'acción penal' es una pretensión PUNITIVA: la acción es siempre instancia bilateral. La diferencia está en la pretensión que la acompaña." },
    { pregunta: "La sentencia se califica según:", opciones: ["La opinión del juez", "El pedido del MPF", "La PRETENSIÓN deducida (declarativa, condena, etc.)", "La cuantía"], correcta: 2, explicacion: "La sentencia se califica de acuerdo con la pretensión (objeto inmediato). Por eso es declarativa, constitutiva, etc." },
    { pregunta: "Las excepciones que atacan la acción son:", opciones: ["Pago, novación, confusión", "Carencia de acción, caducidad, incapacidad para ser parte", "Prejudicialidad, falsedad", "Defecto legal, falta de personería"], correcta: 1, explicacion: "Atacan la acción: carencia, caducidad de la acción e incapacidad jurídica del actor para ser parte procesal." }
  ],
  vf: [
    { afirmacion: "La acción puede ejercerse aunque no exista derecho material violado.", respuesta: true, explicacion: "VERDADERO. La acción es autónoma y abstracta. Puede demandar quien tenga o no razón." },
    { afirmacion: "Acción, pretensión y demanda son sinónimos.", respuesta: false, explicacion: "FALSO. Son conceptualmente distintos: acción (derecho a peticionar), pretensión (qué pido), demanda (acto formal)." },
    { afirmacion: "La imputación jurídica forma parte de la causa de la pretensión.", respuesta: true, explicacion: "VERDADERO. La causa tiene 2 elementos: hecho + imputación jurídica." },
    { afirmacion: "La pretensión es un acto intelectivo, puede ser verdadero o falso.", respuesta: false, explicacion: "FALSO. Es acto de VOLUNTAD, no de conocimiento. No puede calificarse de verdadera o falsa." },
    { afirmacion: "El abogado no puede mentir en la demanda ni en la contestación.", respuesta: true, explicacion: "VERDADERO. La pretensión es acto de voluntad y refleja la versión del cliente; pero el abogado tiene un deber técnico de no mentir." },
    { afirmacion: "El árbitro no tiene jurisdicción pero sí competencia.", respuesta: true, explicacion: "VERDADERO. El árbitro no integra el PJ pero tiene competencia para resolver la cuestión sometida a arbitraje." },
    { afirmacion: "La acción procesal es uno de los 5 tipos de instancia.", respuesta: true, explicacion: "VERDADERO. Las 5 instancias son: denuncia, petición, reconsideración, queja y acción procesal." },
    { afirmacion: "Todas las instancias generan proceso.", respuesta: false, explicacion: "FALSO. Solo la acción procesal genera proceso. Las otras 4 generan procedimiento." },
    { afirmacion: "La capacidad procesal coincide siempre con la capacidad civil de obrar.", respuesta: false, explicacion: "FALSO. La capacidad procesal es distinta y más amplia (síndico, sucesión, fideicomisos)." },
    { afirmacion: "El proceso monitorio combina petición y acción procesal.", respuesta: true, explicacion: "VERDADERO. Tiene una primera etapa de PETICIÓN hasta la sentencia monitoria; luego hay ACCIÓN PROCESAL (demanda impugnativa del requerido)." },
    { afirmacion: "La excepción de inhabilidad de título ataca la pretensión.", respuesta: true, explicacion: "VERDADERO. Está entre las excepciones que atacan la pretensión, fundadas en seguridad jurídica." },
    { afirmacion: "Si dos pretensiones tienen mismo objeto pero distintos sujetos y causa, hay conexidad subjetiva.", respuesta: false, explicacion: "FALSO. Eso es conexidad OBJETIVA. La subjetiva es cuando coinciden los sujetos pero no el resto." },
    { afirmacion: "La excepción de prejudicialidad obliga al juez civil a esperar la sentencia penal.", respuesta: true, explicacion: "VERDADERO. Cuando hay proceso penal sobre el mismo hecho, el juez civil debe esperar antes de dictar sentencia (con excepciones)." },
    { afirmacion: "Las cuestiones políticas no justiciables son revisables por el PJ según la postura mayoritaria.", respuesta: false, explicacion: "FALSO. La postura mayoritaria sostiene que las cuestiones privativas de cada poder NO son justiciables. La minoritaria (que crece) sí." },
    { afirmacion: "El objeto mediato de la pretensión es el tipo de sentencia que se busca.", respuesta: false, explicacion: "FALSO. Eso es el objeto INMEDIATO. El mediato es el bien de la vida concreto que se persigue." }
  ],
  completar: [
    { texto: "La acción procesal es la única figura jurídica que vincula a __1__ sujetos. La pretensión es una declaración de __2__ con la que se intenta subordinar una voluntad ajena. La demanda es el __3__ procesal que materializa el ejercicio de la acción. La sentencia se califica de acuerdo con la __4__: si pido reivindicatoria, no me pueden dar desalojo. Esto se vincula con el principio de __5__.", respuestas: ["3", "voluntad", "acto", "pretensión", "congruencia"], bancoExtra: ["dos", "razón", "instancia", "preclusión"] },
    { texto: "Los elementos de la pretensión son: __1__ (quién), objeto (qué) y __2__. El objeto se divide en inmediato (__3__) y mediato (__4__). La causa se compone del hecho y la __5__.", respuestas: ["sujeto", "causa", "tipo de sentencia", "bien de la vida", "imputación jurídica"], bancoExtra: ["pretensión", "petitorio", "monto", "objeto procesal", "norma aplicable"] },
    { texto: "Las __1__ instancias son: denuncia, __2__, reconsideración, queja y acción procesal. Solo la __3__ genera proceso. La __4__ es típica del reclamo administrativo. La __5__ pretende paliar el silencio administrativo (pronto despacho).", respuestas: ["5", "petición", "acción procesal", "petición", "queja"], bancoExtra: ["cuatro", "demanda", "denuncia", "reconsideración", "reclamación"] },
    { texto: "Cuando dos pretensiones coinciden en todos los elementos hay __1__: litispendencia o cosa juzgada. Si comparten misma causa obligacional hay conexidad __2__: acumulación necesaria. Si comparten sujetos en posiciones invertidas, misma causa, distinto objeto hay conexidad mixta __3__-causal: __4__. Si comparten sujeto e idéntico hecho con distinta imputación hay __5__: intervención de terceros.", respuestas: ["identidad", "causal", "subjetivo", "reconvención", "afinidad"], bancoExtra: ["indiferencia", "objetiva", "mixta", "acumulación", "litisconsorcio"] }
  ],
  unir: [
    [{ concepto: "Identidad", definicion: "Litispendencia o cosa juzgada" }, { concepto: "Conexidad subjetiva", definicion: "Mismos sujetos, distinto objeto y causa" }, { concepto: "Conexidad causal", definicion: "Acumulación necesaria (litisconsorcio)" }, { concepto: "Conexidad mixta obj-causal", definicion: "Litisconsorcio necesario por inescindibilidad" }, { concepto: "Afinidad", definicion: "Intervención de terceros" }],
    [{ concepto: "Denuncia", definicion: "Conocimiento sin interés propio" }, { concepto: "Petición", definicion: "Reclamo administrativo" }, { concepto: "Reconsideración", definicion: "Revaluación de la decisión" }, { concepto: "Queja", definicion: "Pronto despacho" }, { concepto: "Acción procesal", definicion: "Única instancia bilateral, vincula 3 sujetos" }],
    [{ concepto: "Excepción de incompetencia", definicion: "Paraliza el proceso" }, { concepto: "Excepción de carencia de acción", definicion: "Ataca la acción procesal" }, { concepto: "Excepción de pago", definicion: "Ataca la pretensión por causa extintiva" }, { concepto: "Excepción de cosa juzgada", definicion: "Paraliza por sentencia anterior firme" }, { concepto: "Excepción de inhabilidad de título", definicion: "El título carece de fuerza ejecutiva" }],
    [{ concepto: "Pretensión material", definicion: "Acto de voluntad en la realidad social" }, { concepto: "Pretensión procesal", definicion: "Reclamación ante el juez (litigio)" }, { concepto: "Objeto inmediato", definicion: "Tipo de resolución buscada" }, { concepto: "Objeto mediato", definicion: "Bien de la vida concreto" }, { concepto: "Imputación jurídica", definicion: "Calificación del hecho por el derecho" }]
  ]
};


