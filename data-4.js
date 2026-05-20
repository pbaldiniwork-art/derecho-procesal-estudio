/* ============================== UNIDAD 11 ============================== */
UNIDADES[11] = {
  titulo: "Unidad 11 · Medidas Cautelares",
  descripcion: "Concepto, caracteres, presupuestos y clases de medidas cautelares.",
  flashcards: [
    { front: "Cautelas procesales (Fornetti)", back: "Peticiones cautelares (inaudita parte) o Acciones cautelares (con bilateralidad: contra el Estado)." },
    { front: "Finalidad de las cautelares", back: "Mantener o alterar la situación jurídica. Asegurar eficacia de la serie e igualdad de las partes." },
    { front: "Caracteres cautelares", back: "Accesorios/instrumentales · Provisionales · Modificables/mutables · Caducables." },
    { front: "Accesoriedad", back: "Sirven al proceso principal. Si éste cae, ellas caen." },
    { front: "Provisionalidad", back: "Subsisten solo mientras duren las circunstancias (art. 112 inc. VI)." },
    { front: "Modificabilidad", back: "Pueden variar según circunstancias. Nunca cosa juzgada. Pueden ampliarse, sustituirse o levantarse." },
    { front: "Caducidad cautelar", back: "15 días hábiles desde la traba para interponer demanda si fue pre-procesal (art. 112 inc. VIII)." },
    { front: "Periculum in mora", back: "Peligro en la demora. Requisito INTRÍNSECO esencial. Sin él, no hay cautelar." },
    { front: "Fumus boni iuris", back: "Verosimilitud del derecho. No requiere certeza, solo apariencia de buen derecho." },
    { front: "Contracautela", back: "Garantía que presta el beneficiario para responder por eventuales daños. Real, personal o juratoria." },
    { front: "Requisitos extrínsecos", back: "Competencia + Oportunidad + Contracautela. Responden a quién, cuándo y cómo se ordena." },
    { front: "Requisitos intrínsecos", back: "Verosimilitud del derecho + peligro en la demora. Responden a qué debe meritar el juez." },
    { front: "Embargo preventivo", back: "Medida cautelar más desarrollada. Afecta bienes determinados antes del proceso o durante." },
    { front: "Embargo ejecutivo", back: "Se ordena en juicios ejecutivos como consecuencia de la demanda." },
    { front: "Embargo ejecutorio", back: "Para ejecutar sentencia firme. Última fase: subasta." },
    { front: "Secuestro", back: "Desapoderamiento de la cosa: se entrega a un tercero depositario." },
    { front: "Inhibición general de bienes", back: "Prohíbe al deudor disponer o gravar BIENES REGISTRABLES sin identificarlos." },
    { front: "Anotación de litis", back: "Publicidad registral del juicio. NO impide disponer pero anoticia al adquirente." },
    { front: "Prohibición de innovar", back: "Mantener el statu quo (situación de hecho o derecho). Vigencia 3 meses (art. 117)." },
    { front: "Medida innovativa", back: "Excepcionalmente alterar el statu quo durante el proceso. Requiere fuerte verosimilitud." },
    { front: "Medida autosatisfactiva", back: "Tutela urgente que se AGOTA en sí misma, sin necesidad de proceso principal posterior." },
    { front: "Tutela anticipatoria", back: "Adelanta el cumplimiento total o parcial de la pretensión, sujeta a verificación posterior." },
    { front: "Caso Intercort (2009)", back: "CSJN limitó al recaudador fiscal: la traba de embargos requiere orden judicial." },
    { front: "Cautelar como acción (vs Estado)", back: "Cuando se litiga contra el Estado, la cautelar se convierte en acción con bilateralidad previa." },
    { front: "Art. 112 inc. II", back: "Acreditará el peligro de pérdida o frustración del derecho o la urgencia de la medida." },
    { front: "Naturaleza administrativa (Alvarado)", back: "La actividad cautelar es puramente administrativa: no es jurisdiccional. No resuelve litigios." },
    { front: "Eficacia vs Eficiencia (cautelar)", back: "Eficacia: requisitos al ordenar. Eficiencia: resultado a obtener con cada cautela." },
    { front: "Cautelas que NO caducan", back: "Anticipos confirmatorios (prueba anticipada). No están sujetas a caducidad." }
  ],
  quiz: [
    { pregunta: "Requisito INTRÍNSECO esencial de toda cautelar:", opciones: ["Competencia del juez", "Peligro en la demora (periculum in mora)", "Inscripción registral", "Conformidad del deudor"], correcta: 1, explicacion: "Periculum in mora: el 'ABC' de las cautelares. Junto con la verosimilitud del derecho." },
    { pregunta: "Plazo para demandar si la cautelar fue pre-procesal:", opciones: ["30 días corridos", "15 días hábiles (art. 112 inc. VIII)", "60 días", "No hay plazo"], correcta: 1, explicacion: "Art. 112 inc. VIII: si no se demanda en 15 días hábiles, la cautelar caduca." },
    { pregunta: "Diferencia embargo / inhibición general:", opciones: ["Embargo afecta bienes determinados; inhibición prohíbe disponer de registrables en general", "Embargo solo en sentencias firmes", "Inhibición solo inmuebles", "Son sinónimos"], correcta: 0, explicacion: "Embargo: bienes determinados. Inhibición: genérica sobre registrables sin identificarlos." },
    { pregunta: "Medida AUTOSATISFACTIVA:", opciones: ["Requiere proceso principal después", "Se agota en sí misma, sin proceso principal", "Es lo mismo que embargo", "No existe en Mendoza"], correcta: 1, explicacion: "Tutela urgente que se AGOTA en sí misma. No requiere proceso principal posterior." },
    { pregunta: "La contracautela puede ser:", opciones: ["Solo real (caución)", "Real, personal (fianza) o juratoria", "Solo en dinero", "Solo personal"], correcta: 1, explicacion: "Tres tipos: real (caución/dinero), personal (fianza) o juratoria (juramento)." },
    { pregunta: "Las medidas cautelares se ordenan:", opciones: ["Con bilateralidad previa", "Inaudita parte (regla general)", "Con audiencia del demandado", "Con publicación de edictos"], correcta: 1, explicacion: "Inaudita parte: por su carácter urgente. Excepción: contra el Estado, donde se convierten en acción cautelar con bilateralidad." },
    { pregunta: "Verosimilitud del derecho (fumus boni iuris) significa:", opciones: ["Certeza del derecho", "Apariencia de buen derecho, no certeza", "Prueba acabada", "Sentencia favorable"], correcta: 1, explicacion: "No requiere certeza; basta la apariencia de buen derecho del peticionante." },
    { pregunta: "La prohibición de innovar:", opciones: ["Es eterna", "Tiene vigencia 3 meses (art. 117)", "No tiene plazo", "Es solo para inmuebles"], correcta: 1, explicacion: "Art. 117 CPCCyT: la prohibición de innovar tiene vigencia de 3 meses." },
    { pregunta: "La anotación de litis:", opciones: ["Impide disponer del bien", "Da publicidad registral del litigio sin impedir disposición", "Es lo mismo que embargo", "Requiere fianza"], correcta: 1, explicacion: "La anotación de litis NO impide disponer; solo da publicidad registral y anoticia al eventual adquirente." },
    { pregunta: "El caso Intercort (CSJN 2009) limitó:", opciones: ["Los amparos", "La facultad del recaudador fiscal de trabar embargos sin orden judicial", "Los embargos en general", "Las cautelas administrativas"], correcta: 1, explicacion: "Intercort: la CSJN dijo que el embargo afecta el valor del bien y requiere orden judicial." },
    { pregunta: "Las cautelares NUNCA hacen:", opciones: ["Efectos registrales", "Cosa juzgada", "Perjuicio", "Garantía"], correcta: 1, explicacion: "Por su carácter provisional y modificable, no hacen cosa juzgada. Pueden ampliarse, sustituirse o levantarse." },
    { pregunta: "Las cautelas que NO caducan son:", opciones: ["Embargos preventivos", "Anticipos confirmatorios (prueba anticipada)", "Inhibiciones", "Anotaciones de litis"], correcta: 1, explicacion: "Los anticipos confirmatorios no están sujetos a caducidad del art. 112 inc. VIII." },
    { pregunta: "La finalidad principal de las cautelares NO es:", opciones: ["Asegurar la sentencia", "Resolver el litigio (sentenciar)", "Mantener/alterar situación jurídica", "Asegurar eficacia de la serie"], correcta: 1, explicacion: "Las cautelares NO resuelven el litigio. Su finalidad es mantener/alterar la situación, asegurar eficacia e igualdad de las partes." }
  ],
  vf: [
    { afirmacion: "Las medidas cautelares se ordenan siempre con bilateralidad previa.", respuesta: false, explicacion: "FALSO. Se ordenan INAUDITA PARTE como regla por su carácter urgente." },
    { afirmacion: "El embargo preventivo asegura la ejecución de la sentencia.", respuesta: true, explicacion: "VERDADERO. Nace para asegurar que el deudor no se insolvente." },
    { afirmacion: "Las medidas cautelares hacen cosa juzgada.", respuesta: false, explicacion: "FALSO. NUNCA hacen cosa juzgada. Son provisionales y modificables." },
    { afirmacion: "La verosimilitud del derecho requiere certeza.", respuesta: false, explicacion: "FALSO. No requiere certeza, solo apariencia de buen derecho." },
    { afirmacion: "La contracautela es siempre real (dinero).", respuesta: false, explicacion: "FALSO. Puede ser real, personal o JURATORIA (juramento)." },
    { afirmacion: "La prohibición de innovar tiene vigencia indefinida.", respuesta: false, explicacion: "FALSO. Art. 117: 3 meses." },
    { afirmacion: "Las cautelares contra el Estado se convierten en acciones cautelares.", respuesta: true, explicacion: "VERDADERO. Adquieren bilateralidad previa: el Estado debe ser oído." },
    { afirmacion: "La medida innovativa altera el statu quo.", respuesta: true, explicacion: "VERDADERO. Excepcional. Requiere fuerte verosimilitud del derecho." },
    { afirmacion: "Si la cautelar se ordenó antes del proceso, hay 30 días para demandar.", respuesta: false, explicacion: "FALSO. 15 días hábiles (art. 112 inc. VIII)." },
    { afirmacion: "Las cautelas son accesorias del proceso principal.", respuesta: true, explicacion: "VERDADERO. Si el principal cae, ellas caen." },
    { afirmacion: "El caso Intercort permitió a la AFIP trabar embargos sin orden judicial.", respuesta: false, explicacion: "FALSO. Intercort LIMITÓ esa facultad: se requiere orden judicial." },
    { afirmacion: "La actividad cautelar para Alvarado es jurisdiccional.", respuesta: false, explicacion: "FALSO. Es administrativa: no resuelve litigios. Por eso podría hacerla cualquier funcionario." }
  ],
  completar: [
    { texto: "Las medidas cautelares tienen como requisitos intrínsecos la __1__ del derecho y el __2__ en la demora. Son __3__ del proceso principal; si éste cae, ellas caen. La __4__ es una garantía que presta el peticionante. Si la cautelar se obtuvo antes del proceso, hay __5__ días para presentar la demanda.", respuestas: ["verosimilitud", "peligro", "accesorias", "contracautela", "15"], bancoExtra: ["certeza", "urgencia", "principales", "30"] },
    { texto: "Los caracteres de las cautelares son: __1__/instrumentales, __2__, __3__/mutables y __4__. La prohibición de innovar tiene vigencia de __5__ meses según el art. 117 CPCCyT.", respuestas: ["accesorias", "provisionales", "modificables", "caducables", "3"], bancoExtra: ["principales", "permanentes", "fijas", "definitivas", "6"] },
    { texto: "El __1__ preventivo afecta bienes determinados. La __2__ general prohíbe disponer de bienes registrables. La __3__ de litis da publicidad sin impedir disposición. La prohibición de __4__ mantiene el statu quo. La medida __5__ se agota en sí misma sin proceso principal.", respuestas: ["embargo", "inhibición", "anotación", "innovar", "autosatisfactiva"], bancoExtra: ["secuestro", "intervención", "registración", "alterar", "innovativa"] }
  ],
  unir: [
    [{ concepto: "Embargo preventivo", definicion: "Afecta bienes determinados antes del proceso" }, { concepto: "Inhibición general", definicion: "Prohibición genérica de disponer registrables" }, { concepto: "Anotación de litis", definicion: "Publicidad registral del juicio" }, { concepto: "Prohibición de innovar", definicion: "Mantener el statu quo" }, { concepto: "Medida autosatisfactiva", definicion: "Tutela urgente sin proceso principal" }],
    [{ concepto: "Fumus boni iuris", definicion: "Verosimilitud del derecho" }, { concepto: "Periculum in mora", definicion: "Peligro en la demora" }, { concepto: "Contracautela real", definicion: "Caución en dinero" }, { concepto: "Contracautela personal", definicion: "Fianza" }, { concepto: "Contracautela juratoria", definicion: "Juramento" }],
    [{ concepto: "Embargo ejecutivo", definicion: "En juicios ejecutivos" }, { concepto: "Embargo ejecutorio", definicion: "Para ejecutar sentencia firme" }, { concepto: "Secuestro", definicion: "Cosa en manos de tercero depositario" }, { concepto: "Medida innovativa", definicion: "Alterar excepcionalmente el statu quo" }, { concepto: "Tutela anticipatoria", definicion: "Adelanta cumplimiento de la sentencia" }]
  ]
};

/* ============================== UNIDAD 12 ============================== */
UNIDADES[12] = {
  titulo: "Unidad 12 · Proceso de Conocimiento - Período Introductivo",
  descripcion: "Diligencias preliminares, demanda, contestación, excepciones, reconvención.",
  flashcards: [
    { front: "Estructura proceso de conocimiento", back: "Introductivo · Probatorio · Discusión y Sentencia · Impugnativo · Ejecución." },
    { front: "Período introductivo", back: "Diligencias preliminares (eventual) + demanda + traslado + contestación + traslado del responde + excepciones (eventual) + reconvención (eventual)." },
    { front: "Diligencias preliminares (3 meses)", back: "Medidas antes del proceso. Subsisten 3 meses; si no se demanda, se archivan (art. 152 inc. IV)." },
    { front: "Diligencias preparatorias (art. 154)", back: "Determinar personería, exhibición de cosa/documento, reconocimiento de obligaciones, diligencia genérica." },
    { front: "Prueba anticipada (art. 153)", back: "Declaración anticipada de testigos, inspección, dictamen técnico, cuando hay temor justificado." },
    { front: "Información sumaria", back: "Procedimiento para obtener datos preliminares (ej. averiguación de domicilio del demandado)." },
    { front: "Demanda", back: "Acto procesal por excelencia. Materializa la acción y contiene la pretensión." },
    { front: "Requisitos de la demanda (art. 156)", back: "Nombre/domicilio del actor, personería, nombre/domicilio demandado, cosa demandada, hechos, derecho, petición concreta, ofrecimiento de prueba." },
    { front: "Cosa demandada", back: "Debe expresarse con precisión: el objeto de la pretensión (mediato e inmediato)." },
    { front: "Hechos en la demanda", back: "Exposición clara y circunstanciada. Es la afirmación que será objeto de prueba si se niega." },
    { front: "Petición concreta", back: "Lo que se pide al juez: condena, declaración, constitución de derecho, etc." },
    { front: "Improponibilidad (art. 159)", back: "Si la demanda es manifiestamente improponible, el tribunal la rechaza in limine previa vista al MPF." },
    { front: "Plazo para contestar", back: "20 días en proceso de conocimiento (CPCCyT)." },
    { front: "Contestación: carga", back: "Es una CARGA del demandado, no un deber. Consecuencia: rebeldía + ficta confessio." },
    { front: "Rebeldía", back: "Situación del demandado que no comparece tras ser correctamente notificado del traslado." },
    { front: "Ficta confessio", back: "Efecto de la rebeldía: presunción RELATIVA de aceptación tácita de los hechos del actor." },
    { front: "Actitudes del demandado", back: "No comparecer (rebeldía) · Comparecer sin contestar · Negar hechos · Allanarse · Reconvenir · Excepcionar." },
    { front: "Allanamiento (art. 81)", back: "Reconoce los fundamentos de la demanda. El tribunal dicta sentencia conforme a derecho sin más trámite." },
    { front: "Negativa genérica", back: "Negación general en defensa. Permite contradictorio mínimo en respuestas en expectativa." },
    { front: "Negativa pormenorizada", back: "Cada hecho debe ser negado específicamente. Lo no negado se entiende admitido." },
    { front: "Excepciones previas (art. 168)", back: "Defensas procesales que se oponen al contestar y se resuelven antes de continuar." },
    { front: "Excepciones típicas", back: "Incompetencia · Falta de capacidad procesal · Falta de personería · Defecto legal · Litispendencia · Cosa juzgada · Transacción · Prescripción · Caducidad." },
    { front: "Reconvención", back: "Demanda del demandado contra el actor en la misma contestación. Requiere conexidad." },
    { front: "Requisitos reconvención", back: "Conexidad con la pretensión principal · Competencia del mismo juez · Mismo tipo de proceso." },
    { front: "Efectos reconvención", back: "Inversión de roles: el demandado es actor reconviniente; el actor es demandado reconvenido." },
    { front: "Ofrecimiento de prueba", back: "En el CPCCyT, TODA la prueba debe ofrecerse en demanda y contestación (principio de eventualidad)." },
    { front: "Documentos en la demanda", back: "Se acompañan los disponibles. Si no, deben indicarse contenido, lugar y persona que los tiene." },
    { front: "Traslado de la demanda", back: "Acto del juez que notifica al demandado y lo emplaza a comparecer y contestar en 20 días." },
    { front: "Emplazamiento", back: "Citación al demandado a comparecer a estar a derecho dentro del plazo legal." }
  ],
  quiz: [
    { pregunta: "Las diligencias preliminares subsisten:", opciones: ["1 mes", "3 meses", "6 meses", "1 año"], correcta: 1, explicacion: "Art. 152 inc. IV: 3 meses; si no se demanda, archivo." },
    { pregunta: "Si la demanda es manifiestamente improponible:", opciones: ["Da traslado igualmente", "La rechaza in limine previa vista al MPF (art. 159)", "Pide aclaración al actor", "Deriva a otro juez"], correcta: 1, explicacion: "Art. 159: rechazo in limine con vista al MPF. Auto apelable." },
    { pregunta: "Reconvención requiere:", opciones: ["Proceso separado", "Conexidad, competencia del mismo juez, mismo tipo de proceso", "Aceptación del actor", "Notificación por edictos"], correcta: 1, explicacion: "Conexidad con la pretensión principal, competencia del mismo juez, mismo tipo de proceso." },
    { pregunta: "Plazo para contestar demanda (CPCCyT):", opciones: ["10 días", "20 días", "30 días", "60 días"], correcta: 1, explicacion: "20 días en el proceso de conocimiento." },
    { pregunta: "Excepciones previas se resuelven:", opciones: ["Al final del proceso", "Antes de continuar el proceso (de previo y especial pronunciamiento)", "En la sentencia", "Por el demandado"], correcta: 1, explicacion: "De previo y especial pronunciamiento: se resuelven antes de continuar." },
    { pregunta: "Cuándo se debe ofrecer la prueba en CPCCyT?", opciones: ["En audiencia inicial", "En demanda y contestación (toda)", "En audiencia final", "Cuando lo decida la parte"], correcta: 1, explicacion: "Principio de eventualidad: TODA la prueba en los primeros escritos." },
    { pregunta: "Contestar la demanda es:", opciones: ["Un deber", "Una carga: su no cumplimiento genera consecuencias desfavorables (rebeldía)", "Una facultad sin consecuencias", "Optativa siempre"], correcta: 1, explicacion: "CARGA, no deber. Consecuencia: rebeldía + ficta confessio." },
    { pregunta: "Ficta confessio es:", opciones: ["Confesión expresa", "Presunción RELATIVA de aceptación tácita de los hechos por rebeldía", "Falsedad", "Renuncia"], correcta: 1, explicacion: "Presunción relativa, desvirtuable. Efecto procesal de la rebeldía." },
    { pregunta: "Allanamiento (art. 81 CPCCyT):", opciones: ["Termina el proceso sin sentencia", "Reconoce fundamentos; tribunal dicta sentencia sin más trámite", "Requiere conciliación", "Anula la demanda"], correcta: 1, explicacion: "El allanado reconoce; el tribunal dicta sentencia conforme a derecho." },
    { pregunta: "Negativa pormenorizada implica:", opciones: ["Negar genéricamente", "Cada hecho debe negarse específicamente; lo no negado se entiende admitido", "Aceptar todo", "Reconvenir"], correcta: 1, explicacion: "Cada hecho debe negarse específicamente. Lo no negado se admite." },
    { pregunta: "Reconvención produce:", opciones: ["Demanda nueva separada", "Inversión de roles: demandado es actor reconviniente; actor es demandado reconvenido", "Suspensión del proceso", "Acumulación con otro proceso"], correcta: 1, explicacion: "Roles invertidos en una misma estructura procesal." },
    { pregunta: "Diligencias preparatorias buscan:", opciones: ["Cautelar el bien", "Determinar personería, exhibir cosa/documento, reconocer obligaciones (preparar la demanda)", "Producir prueba definitiva", "Cobrar honorarios"], correcta: 1, explicacion: "Preparar la interposición válida de la demanda con seguridad y eficacia." },
    { pregunta: "Prueba anticipada (art. 153) procede cuando:", opciones: ["El juez quiere", "Existe temor justificado de no poder producirla luego", "Hay urgencia económica", "Lo pide solo el demandado"], correcta: 1, explicacion: "Temor justificado de imposibilidad o dificultad posterior de producción." }
  ],
  vf: [
    { afirmacion: "Contestar la demanda es un deber.", respuesta: false, explicacion: "FALSO. Es CARGA. Su incumplimiento genera consecuencias desfavorables (rebeldía)." },
    { afirmacion: "Toda la prueba debe ofrecerse en demanda y contestación.", respuesta: true, explicacion: "VERDADERO. Principio de eventualidad." },
    { afirmacion: "Las diligencias preliminares abren la instancia.", respuesta: false, explicacion: "FALSO. No abren instancia. Si no se demanda en 3 meses, se archivan." },
    { afirmacion: "El allanamiento termina el proceso sin necesidad de sentencia.", respuesta: false, explicacion: "FALSO. El juez debe dictar sentencia conforme a derecho." },
    { afirmacion: "Lo no negado expresamente se entiende admitido.", respuesta: true, explicacion: "VERDADERO. Por la negativa pormenorizada exigida en la contestación." },
    { afirmacion: "La reconvención requiere proceso separado.", respuesta: false, explicacion: "FALSO. Se introduce en la misma contestación, generando inversión de roles." },
    { afirmacion: "El plazo para contestar es de 30 días en proceso de conocimiento.", respuesta: false, explicacion: "FALSO. Son 20 días en el CPCCyT." },
    { afirmacion: "La improponibilidad manifiesta de la demanda permite rechazo in limine.", respuesta: true, explicacion: "VERDADERO. Art. 159, previa vista al MPF. Apelable." },
    { afirmacion: "Las excepciones previas se resuelven con la sentencia definitiva.", respuesta: false, explicacion: "FALSO. Se resuelven antes (de previo y especial pronunciamiento)." },
    { afirmacion: "La ficta confessio es una presunción absoluta irrevocable.", respuesta: false, explicacion: "FALSO. Es RELATIVA, puede ser desvirtuada." },
    { afirmacion: "Prueba anticipada requiere temor justificado de imposibilidad posterior.", respuesta: true, explicacion: "VERDADERO. Art. 153 CPCCyT." },
    { afirmacion: "El emplazamiento es la citación a comparecer.", respuesta: true, explicacion: "VERDADERO. Citación a estar a derecho dentro del plazo." }
  ],
  completar: [
    { texto: "El proceso de conocimiento tiene tres períodos: __1__, probatorio y de discusión y __2__. Las diligencias preliminares subsisten __3__ meses. El plazo para contestar demanda es de __4__ días. Si el demandado no comparece, queda en __5__. La __6__ es la demanda que el demandado interpone contra el actor en la misma contestación.", respuestas: ["introductivo", "sentencia", "3", "20", "rebeldía", "reconvención"], bancoExtra: ["preparatorio", "decisión", "6", "30", "rebeldía", "ampliación"] },
    { texto: "Las __1__ del demandado son: no comparecer (rebeldía), comparecer sin contestar, negar hechos, __2__ (reconocer fundamentos), reconvenir o oponer __3__. La rebeldía produce __4__ confessio: presunción RELATIVA de admisión. La __5__ exige negar cada hecho específicamente.", respuestas: ["actitudes", "allanarse", "excepciones", "ficta", "negativa pormenorizada"], bancoExtra: ["opciones", "renunciar", "incidentes", "ipso", "negativa genérica"] },
    { texto: "Las diligencias preliminares se dividen en __1__ del juicio (determinar personería, exhibir cosa, reconocer obligaciones - art. 154) y prueba __2__ (declaración de testigos, inspección, dictamen - art. 153). Las primeras buscan asegurar la __3__ válida de la demanda. La segunda procede ante __4__ justificado de imposibilidad posterior de producción. Subsisten __5__ meses.", respuestas: ["preparatorias", "anticipada", "interposición", "temor", "3"], bancoExtra: ["principales", "sumaria", "presentación", "miedo", "6"] }
  ],
  unir: [
    [{ concepto: "Diligencia preparatoria", definicion: "Citación a reconocimiento de firma" }, { concepto: "Prueba anticipada", definicion: "Testigo grave enfermo" }, { concepto: "Rebeldía", definicion: "Demandado no comparece tras notificación" }, { concepto: "Reconvención", definicion: "Demandado contraataca con nueva pretensión" }, { concepto: "Excepción previa", definicion: "Defensa procesal al contestar" }],
    [{ concepto: "Allanamiento", definicion: "Reconoce fundamentos de la demanda" }, { concepto: "Negativa pormenorizada", definicion: "Cada hecho debe negarse específicamente" }, { concepto: "Ficta confessio", definicion: "Presunción relativa de aceptación" }, { concepto: "Improponibilidad", definicion: "Rechazo in limine (art. 159)" }, { concepto: "Emplazamiento", definicion: "Citación a comparecer" }]
  ]
};

/* ============================== UNIDAD 13 ============================== */
UNIDADES[13] = {
  titulo: "Unidad 13 · Período Probatorio",
  descripcion: "Confirmación procesal, objeto, carga de la prueba, medios probatorios.",
  flashcards: [
    { front: "Prueba (multívoca)", back: "Acreditación · Verificación · Comprobación · Convicción." },
    { front: "Confirmación procesal", back: "Doctrina moderna prefiere este término: reafirmar una probabilidad ante una afirmación negada." },
    { front: "Garantismo", back: "El juez debe respetar la Constitución y orden legal. NO realiza actos de parte (ej. no produce prueba de oficio)." },
    { front: "Activismo (solidarismo/decisionismo)", back: "El juez busca activamente la verdad y justicia. Produce prueba de oficio." },
    { front: "Objeto de prueba", back: "Los hechos susceptibles de ser confirmados." },
    { front: "Tema de prueba", back: "Lo que debe confirmarse aquí y ahora: los hechos CONTROVERTIDOS." },
    { front: "Hechos controvertidos", back: "Hechos afirmados por una parte y negados por la otra. Son los que requieren prueba." },
    { front: "Hechos evidentes", back: "Conocidos por TODOS. Forman parte del conocimiento del juez. Exentos de prueba." },
    { front: "Hechos notorios", back: "Conocidos pacíficamente por muchos en una cultura/medio. Exentos de prueba." },
    { front: "Hechos normales de convivencia", back: "Comportamientos generalizados que el juez puede aceptar como conducta normal." },
    { front: "Hechos presumidos por ley", back: "Aceptados como ciertos por la ley (admiten o no prueba en contrario)." },
    { front: "Hechos negativos", back: "Omisiones, cualidades o calidades negativas. Exentos de prueba directa; pueden probarse indirectamente." },
    { front: "Demostración necesaria", back: "Hechos que deben probarse aunque no haya negación: cuestiones de orden público (estado de familia)." },
    { front: "Carga de la prueba (clásica)", back: "Actori incumbit probatio: el actor prueba los hechos constitutivos; el demandado los extintivos." },
    { front: "Cargas dinámicas", back: "Excepción: la carga recae sobre la parte que está en mejor situación de probar." },
    { front: "Casos de cargas dinámicas", back: "Responsabilidad médica, daños ambientales, defensa del consumidor." },
    { front: "Prueba documental", back: "Instrumentos públicos (fe pública) y privados (entre partes)." },
    { front: "Prueba confesional", back: "Declaración de las partes (absolución de posiciones)." },
    { front: "Absolución de posiciones", back: "Forma de confesional: una parte interroga a la otra bajo apercibimiento de tener por confesados." },
    { front: "Prueba testimonial", back: "Terceros que declaran sobre hechos de su conocimiento. No deben ser parientes ni interesados." },
    { front: "Tachas", back: "Cuestionamientos a la idoneidad del testigo (parentesco, interés, dependencia)." },
    { front: "Prueba pericial", back: "Dictamen de experto sobre cuestiones técnicas, científicas o artísticas." },
    { front: "Apartamiento de pericia", back: "El juez puede apartarse fundadamente del dictamen pericial." },
    { front: "Inspección judicial", back: "Examen directo del juez sobre cosas, lugares o personas." },
    { front: "Prueba informativa", back: "Pedido a oficinas públicas o privadas que tienen información documentada." },
    { front: "Presunciones legales", back: "La ley directamente las establece (iuris tantum o iuris et de iure)." },
    { front: "Presunciones judiciales (hominis)", back: "Inferencias lógicas del juez basadas en indicios graves, precisos y concordantes." },
    { front: "Sistema de tarifa legal", back: "La ley asigna valor a cada medio probatorio." },
    { front: "Sistema de íntima convicción", back: "El juez decide libremente sin necesidad de fundar." },
    { front: "Sana crítica racional (adoptado)", back: "El juez aprecia libremente pero DEBE fundar según lógica, experiencia y psicología." },
    { front: "Iuria novit curia (prueba)", back: "El juez conoce el derecho: se prueban los hechos, no el derecho (salvo extranjero o consuetudinario)." },
    { front: "Audiencia inicial", back: "Acto procesal donde se intenta conciliación y se admite la prueba ofrecida." },
    { front: "Audiencia final", back: "Producción de pruebas restantes, alegatos finales y cierre del debate." }
  ],
  quiz: [
    { pregunta: "Los hechos EVIDENTES están exentos de prueba porque:", opciones: ["Los presume la ley", "Conocidos por TODOS, parte del conocimiento del juez", "Son negativos", "Son confidenciales"], correcta: 1, explicacion: "Hechos evidentes: comunes a toda la comunidad. Integran el conocimiento del juez por su vivir." },
    { pregunta: "Sistema de apreciación adoptado por CPCCyT:", opciones: ["Tarifa legal", "Íntima convicción", "Sana crítica racional", "Confesión obligatoria"], correcta: 2, explicacion: "Sana crítica: libertad valorativa con DEBER de fundar según lógica, experiencia y psicología." },
    { pregunta: "Cargas dinámicas de la prueba:", opciones: ["Ambas partes prueban todo", "Carga a quien está en mejor situación de probar", "El juez prueba de oficio", "No hay reparto"], correcta: 1, explicacion: "La carga se desplaza a la parte mejor posicionada (responsabilidad médica, daños ambientales)." },
    { pregunta: "Qué hechos requieren prueba?", opciones: ["Todos los del proceso", "Los controvertidos y conducentes", "Solo los del actor", "Solo los del demandado"], correcta: 1, explicacion: "Los CONTROVERTIDOS y conducentes. Exentos: evidentes, notorios, presumidos, negativos directos." },
    { pregunta: "Doctrina moderna usa el término:", opciones: ["Prueba", "Confirmación procesal", "Verdad", "Averiguación"], correcta: 1, explicacion: "Confirmación procesal: reafirmar una probabilidad ante afirmación negada." },
    { pregunta: "Hechos presumidos por la ley son ejemplo de:", opciones: ["Hechos controvertidos", "Hechos exentos de prueba", "Hechos extranjeros", "Hechos negativos"], correcta: 1, explicacion: "La ley los acepta como ciertos. Pueden o no admitir prueba en contrario." },
    { pregunta: "Apartamiento de pericia:", opciones: ["Imposible", "El juez puede apartarse fundadamente", "Sin restricciones", "Solo en penal"], correcta: 1, explicacion: "El juez puede apartarse del dictamen pericial pero debe fundar." },
    { pregunta: "Garantismo procesal:", opciones: ["Juez activo, prueba de oficio", "Juez respeta Constitución, no realiza actos de parte", "Solo en proceso penal", "Es lo mismo que activismo"], correcta: 1, explicacion: "Garantismo: el juez se ciñe a la Constitución y orden legal, no realiza actos que corresponden a las partes." },
    { pregunta: "El sistema de TARIFA LEGAL:", opciones: ["El juez decide libremente", "La ley fija valor predeterminado de cada medio", "Sana crítica", "No se usa"], correcta: 1, explicacion: "Tarifa legal: prueba tasada. La ley fija el valor." },
    { pregunta: "Iuria novit curia respecto a la prueba:", opciones: ["Las partes prueban derecho", "El juez conoce el derecho; se prueban los hechos", "Se prueba todo", "Solo el demandado prueba"], correcta: 1, explicacion: "Se prueban los HECHOS; el derecho lo conoce el juez (salvo extranjero o consuetudinario)." },
    { pregunta: "Una presunción judicial requiere:", opciones: ["Solo voluntad del juez", "Indicios graves, precisos y concordantes", "Confesión expresa", "Pericia"], correcta: 1, explicacion: "Presunción hominis: requiere indicios graves, precisos y concordantes." },
    { pregunta: "Demostración necesaria:", opciones: ["Toda prueba es necesaria", "Hechos que requieren prueba aunque no haya negación: orden público (familia)", "Solo en pericial", "No existe"], correcta: 1, explicacion: "Cuestiones de orden público requieren prueba aunque no se nieguen (ej. nulidad matrimonial)." }
  ],
  vf: [
    { afirmacion: "Todos los hechos del proceso requieren prueba.", respuesta: false, explicacion: "FALSO. Solo los CONTROVERTIDOS y conducentes. Exentos: evidentes, notorios, presumidos, negativos." },
    { afirmacion: "Las partes deben probar el derecho aplicable.", respuesta: false, explicacion: "FALSO. IURIA NOVIT CURIA. Se prueba el hecho, no el derecho." },
    { afirmacion: "En la sana crítica el juez decide sin fundar.", respuesta: false, explicacion: "FALSO. La sana crítica EXIGE fundamentación según lógica y experiencia." },
    { afirmacion: "Los hechos negativos directamente nunca se prueban.", respuesta: false, explicacion: "FALSO. Indirectamente pueden probarse a través de hechos positivos que los excluyen." },
    { afirmacion: "El testigo pariente puede ser tachado.", respuesta: true, explicacion: "VERDADERO. Tacha por idoneidad (parentesco, interés, dependencia)." },
    { afirmacion: "El juez está vinculado por el dictamen pericial.", respuesta: false, explicacion: "FALSO. Puede apartarse fundadamente." },
    { afirmacion: "La carga clásica es 'actori incumbit probatio'.", respuesta: true, explicacion: "VERDADERO. Al actor le corresponde probar los hechos constitutivos." },
    { afirmacion: "El derecho consuetudinario debe probarse.", respuesta: true, explicacion: "VERDADERO. Iuria novit curia tiene como excepción el derecho extranjero, consuetudinario o no publicado." },
    { afirmacion: "Las presunciones judiciales requieren indicios graves, precisos y concordantes.", respuesta: true, explicacion: "VERDADERO. Requisitos clásicos de la presunción hominis." },
    { afirmacion: "El garantismo prohíbe al juez producir prueba de oficio.", respuesta: true, explicacion: "VERDADERO. El garantismo postula que el juez no realice actos de parte (impartialidad)." },
    { afirmacion: "Los hechos notorios son los conocidos por TODOS.", respuesta: false, explicacion: "FALSO. Los NOTORIOS son conocidos por muchos. Los EVIDENTES por todos." },
    { afirmacion: "El sistema de íntima convicción exige fundamentación detallada.", respuesta: false, explicacion: "FALSO. La íntima convicción permite decidir SIN fundar (como en juicios por jurados)." }
  ],
  completar: [
    { texto: "La doctrina moderna prefiere usar el término __1__ procesal en lugar de prueba. El tema de la confirmación son los hechos __2__. Los hechos evidentes, notorios y __3__ por la ley están exentos. La regla clásica de la carga es __4__: a quien afirma, le toca probar. El sistema adoptado es la sana __5__ racional.", respuestas: ["confirmación", "controvertidos", "presumidos", "actori incumbit probatio", "crítica"], bancoExtra: ["averiguación", "pacíficos", "evidentes", "carga procesal", "convicción"] },
    { texto: "Los medios de confirmación son: __1__ (instrumentos), __2__ (declaración de partes), testimonial (terceros), __3__ (expertos), inspección judicial, __4__ (oficinas) y __5__ (legales o judiciales).", respuestas: ["documental", "confesional", "pericial", "informativa", "presunciones"], bancoExtra: ["material", "judicial", "técnica", "indirecta", "indicios"] },
    { texto: "El sistema de __1__ legal asigna valor predeterminado a cada medio. El sistema de __2__ convicción no requiere fundamentación. El sistema de sana __3__ racional, adoptado por el CPCCyT, exige al juez __4__ sus conclusiones según lógica, experiencia y __5__.", respuestas: ["tarifa", "íntima", "crítica", "fundar", "psicología"], bancoExtra: ["prueba", "libre", "valoración", "explicar", "sociología"] }
  ],
  unir: [
    [{ concepto: "Documental", definicion: "Instrumentos públicos y privados" }, { concepto: "Confesional", definicion: "Absolución de posiciones" }, { concepto: "Testimonial", definicion: "Declaración de terceros" }, { concepto: "Pericial", definicion: "Dictamen de expertos" }, { concepto: "Presunción", definicion: "Inferencia lógica de indicios" }],
    [{ concepto: "Hechos evidentes", definicion: "Conocidos por TODOS" }, { concepto: "Hechos notorios", definicion: "Conocidos por muchos en un medio" }, { concepto: "Hechos presumidos", definicion: "La ley los acepta como ciertos" }, { concepto: "Hechos controvertidos", definicion: "Afirmados y negados: requieren prueba" }, { concepto: "Demostración necesaria", definicion: "Orden público: prueba aun sin negación" }],
    [{ concepto: "Tarifa legal", definicion: "Valor predeterminado por ley" }, { concepto: "Íntima convicción", definicion: "Sin fundamentación (jurados)" }, { concepto: "Sana crítica", definicion: "Libre con deber de fundar" }, { concepto: "Cargas dinámicas", definicion: "A quien está en mejor situación" }, { concepto: "Actori incumbit probatio", definicion: "Carga clásica del actor" }]
  ]
};

/* ============================== UNIDAD 14 ============================== */
UNIDADES[14] = {
  titulo: "Unidad 14 · Discusión y Sentencia",
  descripcion: "Alegatos, sentencia, modos anormales de terminación, arbitraje y MARC.",
  flashcards: [
    { front: "Audiencia final (art. 201)", back: "Producción de prueba oral pendiente, alegatos y cierre del debate." },
    { front: "Alegato", back: "Análisis del mérito confirmatorio. 20 min por parte, ampliable por complejidad." },
    { front: "Réplica", back: "Contraargumentación del actor a argumentos NUEVOS del demandado. 5 min." },
    { front: "Dúplica", back: "Respuesta del demandado a la réplica del actor. 5 min." },
    { front: "Preclusión y alegatos", back: "No pueden plantearse argumentos novedosos en réplica/dúplica que debieron formularse antes." },
    { front: "Memorial escrito", back: "Alegato por escrito en plazo de 5 días si lo admite el tribunal a pedido de parte." },
    { front: "Amigos del Tribunal", back: "Amicus curiae: pueden expedirse antes del cierre del debate si han sido admitidos." },
    { front: "Llamamiento de autos", back: "Acto que cierra el debate y da inicio al plazo para sentencia (30 días)." },
    { front: "Plazo de sentencia", back: "30 días desde la ejecutoria del llamamiento de autos para sentencia." },
    { front: "Sentencia (estructura)", back: "Vistos · Considerandos · Parte resolutiva." },
    { front: "Modos anormales de terminación", back: "Allanamiento · Desistimiento · Conciliación · Transacción · Caducidad · Caso abstracto." },
    { front: "Allanamiento (art. 81)", back: "Renuncia unilateral a la oposición. Reconoce los fundamentos. Sentencia conforme a derecho." },
    { front: "Requisitos allanamiento", back: "Capacidad procesal · Mandato especial si por apoderado · Litigio no sentenciado · Aceptación del juez." },
    { front: "Allanamiento con eximición de costas", back: "Oportuno · Real · Incondicionado · Total." },
    { front: "Desistimiento de la acción", back: "UNILATERAL. Extingue la acción/pretensión definitivamente. No requiere conformidad del demandado." },
    { front: "Desistimiento del proceso", back: "BILATERAL (si demanda notificada). Mantiene el derecho. Permite nuevo proceso." },
    { front: "Conciliación (art. 83)", back: "Acuerdo amigable. Deber del juez intentarla. NO procede en asuntos de orden público." },
    { front: "Efectos conciliación (art. 84)", back: "Calidad de cosa juzgada. Se ejecuta como sentencia." },
    { front: "Transacción (art. 85)", back: "Contrato con concesiones recíprocas. Solo sobre intereses pecuniarios disponibles." },
    { front: "Diferencia conciliación-transacción", back: "Conciliación: cualquier cuestión disponible. Transacción: solo pecuniaria." },
    { front: "Caducidad de instancia", back: "6 meses en 1ª instancia (CPCCyT). Criterio subjetivo. Extingue instancia, no derecho." },
    { front: "Caso abstracto", back: "El interés ya no es actual (ej. el amparista falleció antes de la sentencia). El proceso pierde objeto." },
    { front: "Proceso arbitral", back: "Heterocomposición privada por un árbitro o tribunal arbitral elegido por las partes." },
    { front: "Arbitraje de derecho", back: "El árbitro decide según el derecho aplicable. Forma decisión por laudo." },
    { front: "Arbitraje de equidad / amigable composición", back: "Decide según su leal saber y entender, sin sujeción estricta al derecho." },
    { front: "Cláusula compromisoria", back: "Acuerdo previo en contrato sometiendo futuros conflictos a arbitraje." },
    { front: "Compromiso arbitral", back: "Acuerdo concreto para someter una controversia ya nacida al arbitraje." },
    { front: "Laudo", back: "Decisión del árbitro o tribunal arbitral. Fuerza ejecutoria equivalente a sentencia." },
    { front: "MARC", back: "Métodos Alternativos de Resolución de Conflictos: negociación, mediación, conciliación, arbitraje." },
    { front: "Negociación", back: "Conversación directa entre las partes sin tercero." },
    { front: "Mediación", back: "Tercero neutral facilita la comunicación; no propone soluciones." },
    { front: "Conciliación (como MARC)", back: "Tercero neutral propone soluciones a las partes." },
    { front: "Mediación prejudicial obligatoria", back: "Algunos casos en Mendoza requieren mediación previa antes de demandar." }
  ],
  quiz: [
    { pregunta: "Plazo para que el juez dicte sentencia desde llamamiento de autos:", opciones: ["15 días", "30 días", "60 días", "90 días"], correcta: 1, explicacion: "30 días desde ejecutoria del llamamiento (art. 201 inc. h CPCCyT)." },
    { pregunta: "Diferencia desistimiento de acción / del proceso:", opciones: ["Son lo mismo", "Acción: unilateral, extingue derecho. Proceso: bilateral, no extingue derecho", "El de proceso solo penal", "El de acción bilateral siempre"], correcta: 1, explicacion: "Acción: unilateral, extingue. Proceso: bilateral (si notificada), mantiene derecho." },
    { pregunta: "La conciliación homologada:", opciones: ["Solo fuerza moral", "Tiene calidad de cosa juzgada y se ejecuta como sentencia", "Requiere ratificación", "Solo administrativa"], correcta: 1, explicacion: "Art. 84: cosa juzgada y ejecutable como sentencia." },
    { pregunta: "El laudo arbitral:", opciones: ["No tiene fuerza ejecutoria", "Tiene fuerza ejecutoria equivalente a sentencia", "Requiere homologación judicial siempre", "Solo entre comerciantes"], correcta: 1, explicacion: "El laudo se ejecuta como sentencia. Solo se acude a la justicia si la parte vencida no cumple." },
    { pregunta: "Alegato: tiempo en audiencia final:", opciones: ["10 minutos", "20 minutos, ampliable por complejidad", "1 hora", "Sin límite"], correcta: 1, explicacion: "Art. 201: 20 minutos por parte, ampliable por complejidad." },
    { pregunta: "Diferencia conciliación-transacción:", opciones: ["Son lo mismo", "Conciliación: cualquier cuestión disponible. Transacción: solo intereses pecuniarios", "Conciliación solo en penal", "Transacción no requiere homologación"], correcta: 1, explicacion: "Conciliación más amplia. Transacción: solo pecuniaria con concesiones recíprocas." },
    { pregunta: "El allanamiento:", opciones: ["Termina el proceso", "Es renuncia a la oposición; el juez dicta sentencia conforme a derecho", "No requiere capacidad procesal", "Se hace siempre por escrito"], correcta: 1, explicacion: "Renuncia unilateral. Sentencia sin más trámite." },
    { pregunta: "Caso abstracto:", opciones: ["Modo normal de terminación", "Modo anormal: el interés ya no es actual (ej. amparista fallece)", "Anula la sentencia", "Solo en penal"], correcta: 1, explicacion: "El interés debe ser actual al momento del fallo. Si pierde actualidad, el caso es abstracto." },
    { pregunta: "Cláusula compromisoria vs compromiso arbitral:", opciones: ["Sinónimos", "Cláusula: previa en contrato. Compromiso: concreta una vez nacida la controversia", "Solo cláusula es válida", "Solo compromiso es válido"], correcta: 1, explicacion: "Cláusula: previa en contrato para conflictos futuros. Compromiso: acuerdo concreto una vez surgida la disputa." },
    { pregunta: "MARC incluye:", opciones: ["Solo arbitraje", "Negociación, mediación, conciliación y arbitraje", "Solo conciliación judicial", "Solo el proceso judicial"], correcta: 1, explicacion: "MARC: negociación, mediación, conciliación, arbitraje. Alternativos al proceso judicial." },
    { pregunta: "Mediación vs conciliación (como MARC):", opciones: ["Son lo mismo", "Mediación: tercero facilita; no propone. Conciliación: tercero propone soluciones", "Mediación es judicial; conciliación no", "Solo mediación es válida"], correcta: 1, explicacion: "Mediador facilita comunicación sin proponer. Conciliador propone soluciones." },
    { pregunta: "La preclusión en alegatos significa:", opciones: ["Se pueden plantear nuevos argumentos en réplica", "No se pueden plantear argumentos novedosos en réplica/dúplica que debieron formularse antes", "Solo se puede alegar en audiencia", "No hay preclusión"], correcta: 1, explicacion: "Por preclusión, los argumentos deben plantearse en el alegato principal. En réplica/dúplica solo se contesta lo NUEVO." }
  ],
  vf: [
    { afirmacion: "El allanamiento siempre termina el proceso sin sentencia.", respuesta: false, explicacion: "FALSO. El juez igualmente debe dictar sentencia conforme a derecho." },
    { afirmacion: "Desistimiento de acción extingue el derecho material definitivamente.", respuesta: true, explicacion: "VERDADERO. Es unilateral pero definitivo." },
    { afirmacion: "La conciliación procede en cualquier asunto, incluso orden público.", respuesta: false, explicacion: "FALSO. Solo en asuntos disponibles (no orden público)." },
    { afirmacion: "El laudo arbitral requiere homologación judicial.", respuesta: false, explicacion: "FALSO. Tiene por sí fuerza de sentencia. Solo se va a justicia si no se cumple." },
    { afirmacion: "La transacción procede sobre cuestiones extrapatrimoniales.", respuesta: false, explicacion: "FALSO. Solo sobre intereses pecuniarios disponibles." },
    { afirmacion: "El alegato puede contener argumentos nuevos en la réplica.", respuesta: false, explicacion: "FALSO. Por preclusión, solo argumentos formulados ya pueden contestarse." },
    { afirmacion: "El caso abstracto es modo NORMAL de terminación.", respuesta: false, explicacion: "FALSO. Es ANORMAL: el caso pierde actualidad o interés." },
    { afirmacion: "El árbitro de equidad decide según el derecho aplicable.", respuesta: false, explicacion: "FALSO. Decide según su leal saber y entender, sin sujeción estricta al derecho." },
    { afirmacion: "La mediación obligatoria existe en Mendoza para algunos casos.", respuesta: true, explicacion: "VERDADERO. Régimen de comunicación familiar entre otros." },
    { afirmacion: "El allanamiento sin eximición de costas requiere ser oportuno, real, incondicionado y total.", respuesta: false, explicacion: "FALSO. Con eximición de costas son esos los requisitos. Para el allanamiento simple basta capacidad procesal y aceptación del juez." },
    { afirmacion: "El desistimiento del proceso es bilateral si la demanda fue notificada.", respuesta: true, explicacion: "VERDADERO. Si el demandado ya fue notificado, debe ser oído sobre el desistimiento." },
    { afirmacion: "El llamamiento de autos cierra definitivamente el debate.", respuesta: true, explicacion: "VERDADERO. A partir de ahí no pueden hacerse nuevos actos de postulación." }
  ],
  completar: [
    { texto: "La sentencia debe dictarse en __1__ días desde el llamamiento. Los modos anormales son allanamiento, desistimiento, conciliación, __2__, caducidad y caso abstracto. La __3__ requiere concesiones recíprocas. El __4__ es la decisión del árbitro, con fuerza de sentencia. La __5__ es la respuesta del demandado a la contraargumentación del actor.", respuestas: ["30", "transacción", "transacción", "laudo", "dúplica"], bancoExtra: ["60", "conciliación", "homologación", "veredicto", "réplica"] },
    { texto: "Los MARC incluyen __1__ (sin tercero), __2__ (tercero facilita sin proponer), __3__ (tercero propone) y __4__ (heterocomposición privada). El laudo tiene __5__ ejecutoria equivalente a sentencia. La cláusula __6__ es previa en el contrato.", respuestas: ["negociación", "mediación", "conciliación", "arbitraje", "fuerza", "compromisoria"], bancoExtra: ["transacción", "diálogo", "intercambio", "amigable", "validez", "arbitral"] },
    { texto: "El desistimiento de la __1__ es unilateral y extingue el derecho. El desistimiento del __2__ es bilateral (si notificada) y mantiene el derecho. La conciliación procede solo en asuntos __3__ (no de orden público). La transacción solo sobre intereses __4__. El __5__ es la decisión del árbitro.", respuestas: ["acción", "proceso", "disponibles", "pecuniarios", "laudo"], bancoExtra: ["demanda", "litigio", "patrimoniales", "morales", "fallo"] }
  ],
  unir: [
    [{ concepto: "Allanamiento", definicion: "Renuncia unilateral a la resistencia" }, { concepto: "Desistimiento de la acción", definicion: "Unilateral, extingue derecho definitivamente" }, { concepto: "Conciliación", definicion: "Acuerdo amigable homologado" }, { concepto: "Transacción", definicion: "Contrato con concesiones recíprocas (pecuniarias)" }, { concepto: "Laudo", definicion: "Decisión del árbitro" }],
    [{ concepto: "Réplica", definicion: "Contraargumentación del actor" }, { concepto: "Dúplica", definicion: "Respuesta del demandado a la réplica" }, { concepto: "Llamamiento de autos", definicion: "Cierre del debate" }, { concepto: "Memorial", definicion: "Alegato por escrito" }, { concepto: "Amicus curiae", definicion: "Amigos del Tribunal" }],
    [{ concepto: "Negociación", definicion: "Conversación directa sin tercero" }, { concepto: "Mediación", definicion: "Tercero facilita sin proponer" }, { concepto: "Conciliación (MARC)", definicion: "Tercero propone soluciones" }, { concepto: "Cláusula compromisoria", definicion: "Acuerdo previo en contrato" }, { concepto: "Compromiso arbitral", definicion: "Acuerdo concreto al surgir disputa" }]
  ]
};

/* ============================== JUEGO DE PRETENSIONES (15 casos) ============================== */
const PRETENSIONES_GAME = [
  { caso: "A le presta dinero a B y C en un mismo acto, comprometiéndose ambos a devolver por mitades. A demanda a B por su mitad y a C por la otra.", correcta: "Conexidad causal", explicacion: "Misma causa obligacional (préstamo) e idéntica imputación. Origina acumulación necesaria (litisconsorcio)." },
  { caso: "Pedro reclama a Juan el cumplimiento de un contrato. Juan reclama que se declare la nulidad del mismo contrato.", correcta: "Conexidad mixta subjetivo-causal", explicacion: "Mismos sujetos en posiciones invertidas, misma causa, distinto objeto. Origina reconvención." },
  { caso: "A demanda a B por un accidente y luego B demanda a A por el mismo accidente con los mismos elementos.", correcta: "Identidad", explicacion: "Coinciden sujetos, objeto y causa. Origina litispendencia o cosa juzgada." },
  { caso: "Pedro choca a Juan con un auto de Diego. Juan demanda a Pedro por daño emergente y a Diego por daño moral.", correcta: "Afinidad", explicacion: "Mismo sujeto (Juan), idéntico hecho (choque), distinta imputación jurídica y distinto objeto. Origina intervención de terceros." },
  { caso: "A reclama ser considerado hijo del matrimonio formado por B y C.", correcta: "Conexidad mixta objetivo-causal", explicacion: "Relación jurídica inescindible (filiación matrimonial). Origina litisconsorcio necesario." },
  { caso: "Un propietario demanda a su locatario y a un usurpador que ocupan parcialmente el mismo predio.", correcta: "Conexidad objetiva", explicacion: "No coinciden sujetos ni causa, pero el OBJETO (el predio) es el mismo. Acumulación voluntaria." },
  { caso: "Una conviviente y una viuda reclaman ambas la indemnización por la muerte del trabajador (a la ART).", correcta: "Conexidad objetiva", explicacion: "Distintos sujetos pretendientes, mismo objeto (la indemnización), distintas causas. Origina intervención excluyente de tercero." },
  { caso: "Diego inicia una acción reivindicatoria contra Juan. Luego Pedro, que también dice ser dueño, inicia el mismo juicio contra Juan.", correcta: "Conexidad subjetiva", explicacion: "Mismo demandado (Juan), distintas pretensiones de A vs Pedro. Origina acumulación voluntaria de procesos." },
  { caso: "Tres herederos demandan la división de la herencia recibida del causante.", correcta: "Conexidad mixta objetivo-causal", explicacion: "Relación inescindible: la división de herencia no puede tratarse separadamente. Litisconsorcio necesario." },
  { caso: "Diana demanda a Carlos por daños del accidente. Estela (otro damnificado del mismo accidente) demanda a Carlos en juicio separado.", correcta: "Conexidad causal", explicacion: "Misma causa (el accidente), distintos actores con misma imputación. Acumulación de procesos." },
  { caso: "A reclama a B la devolución de un libro. B reclama a C, en otro juicio, la devolución de una bicicleta. No hay nada en común.", correcta: "Indiferencia", explicacion: "No hay elementos comunes: sujetos, objetos y causas totalmente distintos." },
  { caso: "Acreedores diversos demandan a un mismo deudor por créditos derivados de distintos contratos.", correcta: "Conexidad subjetiva", explicacion: "Mismo deudor (sujeto pasivo), distintos actores con causas y objetos distintos. Posible acumulación voluntaria." },
  { caso: "El INADI reclama daños a un periódico por una nota discriminatoria. Una víctima individual también reclama daño moral por la misma nota.", correcta: "Afinidad", explicacion: "Idéntico hecho (la nota), distintas imputaciones (colectiva e individual) y objetos. Posible intervención de terceros." },
  { caso: "A demanda a B la nulidad del matrimonio entre B y C, pero solo cita a B.", correcta: "Conexidad mixta objetivo-causal", explicacion: "Inescindibilidad: la nulidad de matrimonio debe tramitar contra AMBOS cónyuges (litisconsorcio necesario)." },
  { caso: "Un consumidor demanda a una empresa por daños del producto. Otro consumidor de la misma empresa demanda por el mismo modelo de producto.", correcta: "Conexidad causal", explicacion: "Misma causa (defecto del producto), misma imputación, distintos sujetos. Acumulación de procesos." }
];

const OPCIONES_PRETENSION = [
  "Identidad", "Conexidad subjetiva", "Conexidad objetiva", "Conexidad causal",
  "Conexidad mixta objetivo-causal", "Conexidad mixta subjetivo-causal", "Afinidad", "Indiferencia"
];

/* ============================== LÍNEA DE TIEMPO ============================== */
const TIMELINE = [
  { fecha: "Roma antigua", titulo: "Actions Legis", desc: "Fórmulas orales solemnes. Etapas: in iure (ante magistrado) e in iudicium (ante juez privado)." },
  { fecha: "Siglo III a.C.", titulo: "Ley Julia - Procedimiento Formulario", desc: "Instrucción escrita (fórmula). Consolida principios: actori incumbit probatio, bilateralidad, oralidad, inmediación y publicidad." },
  { fecha: "Imperio tardío", titulo: "Extraordinaria Cognitio", desc: "Desaparecen las dos fases: todo se litiga ante el mismo magistrado. Se desplaza el sistema dispositivo al inquisitivo." },
  { fecha: "Mundo germánico", titulo: "Ordalías o juicios de Dios", desc: "Pruebas del fuego, agua, duelos. Ejecución privada y directa: antecedente del proceso monitorio." },
  { fecha: "476 d.C.", titulo: "Caída de Roma Occidente", desc: "Comienza el proceso común: mezcla romano-germánica conservada por la Escuela de Bolonia y la Iglesia Católica." },
  { fecha: "Siglo XII-XIII", titulo: "Auge del proceso canónico", desc: "Sistema inquisitivo, tribunal del santo oficio. Mayor escritura y procesos secretos." },
  { fecha: "Siglo XIV", titulo: "Clementina Saepe Continget", desc: "El Papa Clemente V introduce el proceso sumario indeterminado: reducción de plazos y formalidades." },
  { fecha: "1258", titulo: "Las Siete Partidas", desc: "Alfonso X el Sabio reglamenta el procedimiento civil. Influye hasta los códigos argentinos." },
  { fecha: "1812-1813", titulo: "Reglamentos patrios", desc: "Período patrio argentino: creación de cámaras de apelación y juzgados de primera instancia." },
  { fecha: "1830-1881", titulo: "Codificación procesal española", desc: "Leyes de Enjuiciamiento (1830, 1855, 1881). Consolidan principio dispositivo y sana crítica." },
  { fecha: "Siglo XIX", titulo: "Ley 50 - Argentina", desc: "Primer Código de Procedimiento Federal. Inicia la codificación procesal nacional." },
  { fecha: "1862", titulo: "Reglamento juicios ejecutivos", desc: "Argentina reglamenta juicios ejecutivos y tercerías siguiendo la Ley de Enjuiciamiento española de 1855." },
  { fecha: "1898", titulo: "Código Ángel Rojas (Mendoza)", desc: "Ley 434: primer código procesal mendocino, inspirado en modelos federales." },
  { fecha: "Mediados s. XX", titulo: "Procesalismo científico", desc: "Auge en Argentina con Tomás Jofré, Lazcano y Podetti. El derecho procesal se consolida como ciencia autónoma." },
  { fecha: "1953/54", titulo: "Código de Podetti", desc: "Mendoza adopta el proyecto de J. Ramiro Podetti. Vigente desde 1/2/1954 (Ley 2269). Tradición procesal mendocina." },
  { fecha: "1968", titulo: "CPCCN", desc: "Código Procesal Civil y Comercial de la Nación (Onganía). Influencia inquisitiva: prueba de oficio, poder cautelar amplio." },
  { fecha: "1994", titulo: "Reforma constitucional", desc: "Incorpora con jerarquía constitucional los tratados de DDHH. Surge la Tutela Judicial Efectiva." },
  { fecha: "2009", titulo: "Caso Intercort (CSJN)", desc: "Limita la facultad de la AFIP de trabar embargos sin orden judicial. Reafirma la naturaleza administrativa de la actividad cautelar." },
  { fecha: "1/2/2018", titulo: "Ley 9001 - CPCCyT Mendoza", desc: "Nuevo código mendocino: proceso por audiencias, oralidad, JUS, expediente digital, proceso monitorio, unificación del proceso de conocimiento." }
];

/* ============================== CRUCIGRAMAS ============================== */
/* Crucigrama con intersecciones reales verificadas - palabras horizontales y verticales que se cruzan */
const CROSSWORDS = [
  {
    size: { rows: 12, cols: 11 },
    words: [
      /* Verticales */
      { num: 1, word: "PROCESO", row: 0, col: 0, dir: "v", clue: "Serie lógica y consecuencial de instancias bilaterales conectadas por la autoridad." },
      { num: 2, word: "DEMANDA", row: 1, col: 2, dir: "v", clue: "Acto procesal que materializa la acción y contiene la pretensión." },
      { num: 5, word: "LAUDO", row: 5, col: 4, dir: "v", clue: "Decisión del árbitro con fuerza de sentencia." },
      { num: 6, word: "DERECHO", row: 5, col: 6, dir: "v", clue: "Conjunto de normas o ciencia jurídica." },
      { num: 7, word: "ACCION", row: 5, col: 7, dir: "v", clue: "Instancia necesariamente bilateral (Alvarado)." },
      /* Horizontales */
      { num: 3, word: "COMPETENCIA", row: 3, col: 0, dir: "h", clue: "Aptitud que la ley confiere al juez para conocer una categoría de asuntos." },
      { num: 4, word: "NULIDAD", row: 5, col: 2, dir: "h", clue: "Sanción ante la violación de formas esenciales del procedimiento." }
    ]
  }
];
