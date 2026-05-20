/* ============================== UNIDAD 9 ============================== */
UNIDADES[9] = {
  titulo: "Unidad 9 · Actos Procesales (continuación)",
  descripcion: "Actos de documentación, expediente, notificaciones, sentencia, recursos.",
  flashcards: [
    { front: "Expediente judicial", back: "Legajo de actuaciones que registra los actos procesales del juicio, foliados cronológicamente." },
    { front: "Jefe de Mesa de Entradas", back: "Forma, folía y custodia los expedientes (art. 55 CPCCyT)." },
    { front: "Expediente digital", back: "Reemplaza progresivamente al papel. Distinto del proceso virtual integral." },
    { front: "Art. 55 CPCCyT", back: "Formación del expediente: se inicia con el primer escrito y se agregan por orden cronológico." },
    { front: "Art. 56 CPCCyT", back: "Publicidad y préstamo. Los expedientes son públicos salvo disposición. Se permiten préstamos a profesionales con plazo." },
    { front: "Art. 57 CPCCyT", back: "Testimonios y certificados solo por disposición del Tribunal." },
    { front: "Art. 58 CPCCyT", back: "Reconstrucción de expedientes perdidos: a costa del responsable, con sumario administrativo." },
    { front: "Cuadernos", back: "Se forman por disposición judicial cuando hay mucha prueba documental o incidentes que no suspenden." },
    { front: "Caja de seguridad", back: "Solo guarda documentos en papel que el juez solicite para pericial caligráfica o impugnación." },
    { front: "Desglose", back: "Separación de piezas del expediente por disposición judicial. Mantiene foliatura con constancia." },
    { front: "Notificación automática (ministerio legis)", back: "Regla general: martes y viernes (o día hábil siguiente). Por el solo transcurso del tiempo." },
    { front: "Art. 68 CPCCyT", back: "Notificación por cédula a domicilio real/legal: traslado demanda, citaciones, audiencias, cautelares cumplidas." },
    { front: "Notificación por domicilio electrónico", back: "Conciliación, audiencias inicial y final, sentencia, otras providencias importantes." },
    { front: "Notificación personal", back: "Diligencia en persona del notificado. Excepcionalmente por desconocimiento del domicilio real." },
    { front: "Notificación por edictos", back: "Para personas inciertas o de domicilio desconocido. Publicación en BO y diario de mayor circulación." },
    { front: "Providencias simples / decretos", back: "Resoluciones de mero trámite. Recurribles por REPOSICIÓN." },
    { front: "Sentencias interlocutorias / autos", back: "Resuelven cuestiones con sustanciación previa. Recurribles por APELACIÓN." },
    { front: "Sentencias homologatorias", back: "Aprueban acuerdos de partes (conciliación, transacción). Tienen calidad de cosa juzgada." },
    { front: "Sentencias definitivas", back: "Resuelven el fondo del litigio. Hacen cosa juzgada material si son de mérito." },
    { front: "Estructura de la sentencia (art. 90)", back: "Vistos · Considerandos (fáctica y jurídica) · Parte resolutiva." },
    { front: "Plazo de sentencia", back: "30 días desde ejecutoria del llamamiento de autos (proceso de conocimiento)." },
    { front: "Cosa juzgada formal", back: "Inimpugnable en ESE proceso. El asunto puede replantearse en otro." },
    { front: "Cosa juzgada material", back: "Inimpugnable e inmodificable en cualquier proceso. Típica de sentencias de mérito en cognición plena." },
    { front: "Reposición / Aclaratoria", back: "Recursos ordinarios ante el MISMO juez. Reposición contra providencias simples." },
    { front: "Recurso de apelación", back: "Recurso ordinario ante TRIBUNAL SUPERIOR. Procede contra autos y sentencias definitivas." },
    { front: "Efecto suspensivo", back: "El recurso suspende la ejecución de la resolución recurrida." },
    { front: "Efecto devolutivo", back: "El recurso no suspende: la resolución se ejecuta mientras se resuelve." },
    { front: "Recurso directo / queja", back: "Procede ante el superior por denegación de apelación o recurso extraordinario." },
    { front: "Recurso Extraordinario Provincial (REP)", back: "Ante la SCJM. Por violación de ley, doctrina legal o inconstitucionalidad." },
    { front: "Recurso Extraordinario Federal", back: "Ante la CSJN. Cuestión federal compleja, gravedad institucional o sentencia arbitraria." }
  ],
  quiz: [
    { pregunta: "Regla general de notificación en CPCCyT:", opciones: ["Personal por cédula siempre", "Automática los martes y viernes", "Por correo certificado", "Por edictos"], correcta: 1, explicacion: "Ministerio legis: los martes y viernes (o día hábil siguiente)." },
    { pregunta: "Las providencias simples se recurren por:", opciones: ["Apelación", "Reposición ante el mismo juez", "Recurso extraordinario", "No son recurribles"], correcta: 1, explicacion: "Reposición. Las interlocutorias (autos) por apelación." },
    { pregunta: "Cosa juzgada formal vs material:", opciones: ["Son lo mismo", "Formal: cierra ese proceso. Material: cierra el asunto definitivamente en cualquier proceso", "Solo formal hace cosa juzgada", "Material solo penal"], correcta: 1, explicacion: "Formal: inimpugnable en ese proceso. Material: inimpugnable definitivamente." },
    { pregunta: "El recurso de apelación procede contra:", opciones: ["Solo providencias simples", "Autos y sentencias definitivas", "Solo sentencias definitivas", "Diligencias"], correcta: 1, explicacion: "Apelación contra autos (interlocutorias) y sentencias definitivas." },
    { pregunta: "Estructura de la sentencia (art. 90):", opciones: ["Vistos y considerandos solo", "Vistos · Considerandos · Parte resolutiva", "Solo parte resolutiva", "Encabezado, fallo"], correcta: 1, explicacion: "Tres partes: vistos (identificación), considerandos (motivación), parte resolutiva (decisión)." },
    { pregunta: "El plazo de sentencia en proceso de conocimiento es:", opciones: ["15 días", "30 días desde ejecutoria del llamamiento", "60 días", "90 días"], correcta: 1, explicacion: "30 días desde la ejecutoria del llamamiento de autos para sentencia." },
    { pregunta: "El expediente es público según:", opciones: ["Las partes deciden", "Art. 56 CPCCyT, salvo disposición legal o judicial en contrario", "Solo abogados acceden", "Es siempre secreto"], correcta: 1, explicacion: "Art. 56: los expedientes son públicos salvo excepción. Cualquier persona puede consultarlos." },
    { pregunta: "Las sentencias homologatorias:", opciones: ["Carecen de fuerza", "Tienen calidad de cosa juzgada y se ejecutan como sentencia", "Solo son referenciales", "Requieren ratificación"], correcta: 1, explicacion: "Art. 84: los acuerdos conciliatorios homologados tienen calidad de cosa juzgada." },
    { pregunta: "Recurso extraordinario provincial procede ante:", opciones: ["CSJN", "Cámara de Apelaciones", "SCJM por violación de ley, doctrina legal o inconstitucionalidad", "Juez de 1ª instancia"], correcta: 2, explicacion: "Ante la SCJM. Por violación de ley, doctrina legal o inconstitucionalidad." },
    { pregunta: "Efecto DEVOLUTIVO del recurso significa:", opciones: ["Suspende la resolución", "NO suspende: se ejecuta mientras se resuelve", "Devuelve el expediente", "Otorga nuevo plazo"], correcta: 1, explicacion: "Efecto devolutivo: la resolución se ejecuta mientras se resuelve el recurso." },
    { pregunta: "La reconstrucción de expedientes perdidos se hace:", opciones: ["A costa del Estado", "A costa del responsable, con sumario administrativo", "No procede", "Solo por la CSJN"], correcta: 1, explicacion: "Art. 58 CPCCyT: a costa del responsable, sin perjuicio del sumario y sanciones." },
    { pregunta: "El recurso de queja procede:", opciones: ["Contra cualquier resolución", "Por denegación de apelación o recurso extraordinario", "Solo por daño moral", "Solo contra sentencias firmes"], correcta: 1, explicacion: "Recurso directo o queja: ante el superior por denegación de un recurso anterior." }
  ],
  vf: [
    { afirmacion: "Toda notificación debe hacerse por cédula al domicilio real.", respuesta: false, explicacion: "FALSO. Regla: notificación automática. Cédula solo para ciertos actos esenciales." },
    { afirmacion: "Las sentencias homologatorias hacen cosa juzgada material.", respuesta: true, explicacion: "VERDADERO. Art. 84." },
    { afirmacion: "El expediente puede ser consultado por cualquier persona aunque no sea parte.", respuesta: true, explicacion: "VERDADERO. Art. 56: son públicos salvo excepción." },
    { afirmacion: "La estructura de la sentencia es opcional.", respuesta: false, explicacion: "FALSO. Vistos, considerandos y parte resolutiva son obligatorios." },
    { afirmacion: "El recurso con efecto suspensivo paraliza la ejecución.", respuesta: true, explicacion: "VERDADERO. El efecto suspensivo suspende la ejecución hasta resolver el recurso." },
    { afirmacion: "La cosa juzgada formal cierra definitivamente el asunto.", respuesta: false, explicacion: "FALSO. Solo cierra ese proceso; el asunto puede replantearse." },
    { afirmacion: "Las providencias simples son inapelables.", respuesta: true, explicacion: "VERDADERO. Se recurren por reposición ante el mismo juez, no por apelación." },
    { afirmacion: "El jefe de Mesa de Entradas es responsable de la formación del expediente.", respuesta: true, explicacion: "VERDADERO. Art. 55 CPCCyT." },
    { afirmacion: "Los documentos en papel deben siempre guardarse en caja de seguridad.", respuesta: false, explicacion: "FALSO. Solo los que el juez solicite para pericial caligráfica o impugnación. Se incorporan al digital y se devuelven." },
    { afirmacion: "El recurso de aclaratoria procede ante el mismo juez.", respuesta: true, explicacion: "VERDADERO. Reposición y aclaratoria son recursos ordinarios ante el mismo juez." },
    { afirmacion: "La notificación por edictos solo es para personas con domicilio conocido.", respuesta: false, explicacion: "FALSO. Es para personas inciertas o de domicilio DESCONOCIDO." },
    { afirmacion: "El art. 68 enumera taxativamente las notificaciones por cédula.", respuesta: true, explicacion: "VERDADERO. Enumera los actos que requieren cédula al domicilio real, electrónico o procesal." }
  ],
  completar: [
    { texto: "El __1__ es el legajo de actuaciones del juicio. La regla de notificación es la __2__ los martes y viernes. Las providencias simples se recurren por __3__ ante el mismo juez. La sentencia definitiva tiene tres partes: vistos, considerandos y __4__. La cosa juzgada __5__ impide replantear el asunto en cualquier otro proceso.", respuestas: ["expediente", "automática", "reposición", "resolutiva", "material"], bancoExtra: ["legajo", "personal", "apelación", "formal"] },
    { texto: "Los recursos __1__ son: reposición/aclaratoria (mismo juez), __2__ (tribunal superior) y recurso directo o __3__ (denegación). Los recursos __4__ incluyen el REP (SCJM) y el recurso extraordinario __5__ (CSJN).", respuestas: ["ordinarios", "apelación", "queja", "extraordinarios", "federal"], bancoExtra: ["principales", "casación", "reposición", "complementarios", "provincial"] },
    { texto: "Las resoluciones judiciales se dividen en __1__ simples (decretos de trámite, reposición), sentencias __2__ (autos, apelación) y sentencias __3__. El plazo para dictar sentencia es de __4__ días en proceso de conocimiento. La estructura: vistos, __5__ y parte resolutiva.", respuestas: ["providencias", "interlocutorias", "definitivas", "30", "considerandos"], bancoExtra: ["decretos", "homologatorias", "ejecutorias", "60", "fallo"] }
  ],
  unir: [
    [{ concepto: "Providencia simple", definicion: "Recurso de reposición" }, { concepto: "Sentencia interlocutoria", definicion: "Recurso de apelación" }, { concepto: "Sentencia definitiva", definicion: "Recurso extraordinario provincial" }, { concepto: "Notificación automática", definicion: "Martes y viernes" }, { concepto: "Cosa juzgada material", definicion: "Inimpugnable definitivamente" }],
    [{ concepto: "Vistos", definicion: "Identificación del litigio y partes" }, { concepto: "Considerandos", definicion: "Motivación fáctica y jurídica" }, { concepto: "Parte resolutiva", definicion: "Decisión sobre la pretensión" }, { concepto: "Efecto suspensivo", definicion: "Paraliza ejecución" }, { concepto: "Efecto devolutivo", definicion: "Se ejecuta mientras se resuelve" }],
    [{ concepto: "Sentencia homologatoria", definicion: "Aprueba acuerdo de partes" }, { concepto: "Recurso de aclaratoria", definicion: "Errores materiales o conceptos oscuros" }, { concepto: "Recurso directo / queja", definicion: "Denegación de apelación" }, { concepto: "REP", definicion: "Recurso ante SCJM" }, { concepto: "REF", definicion: "Recurso ante CSJN" }]
  ]
};

/* ============================== UNIDAD 10 ============================== */
UNIDADES[10] = {
  titulo: "Unidad 10 · Contingencias Generales",
  descripcion: "Incidentes, nulidades, caducidad de instancia, acumulación de procesos.",
  flashcards: [
    { front: "Incidente", back: "Cuestión accesoria que se suscita durante la sustanciación del proceso (art. 92 CPCCyT)." },
    { front: "Accidente procesal (Alvarado)", back: "Actividad extraña a la serie procedimental principal que no interfiere en su normal desarrollo (cautelares, embargos)." },
    { front: "Incidente vs accidente", back: "Incidente: interfiere en la convergencia hacia sentencia. Accidente: divergencia, no afecta bilateralidad." },
    { front: "Incidente autónomo (nominado)", back: "Tiene reglamentación específica: competencia, recusación con causa, nulidad de actos, acumulación de procesos." },
    { front: "Incidente genérico", back: "Sin reglamentación específica. Sigue el procedimiento general." },
    { front: "Regla general incidentes", back: "NO suspenden el proceso principal, salvo disposición legal o decisión judicial." },
    { front: "Art. 92 CPCCyT", back: "Reglas generales: cuestiones accesorias se tramitan conforme a las reglas del capítulo en pieza separada." },
    { front: "Art. 93 CPCCyT", back: "Trámite: interposición fundada + traslado 5 días + audiencia única + resolución en 10 días." },
    { front: "Características incidentes", back: "Accesoriedad/conexidad · Competencia del mismo juez · Interés jurídico · Formalidades." },
    { front: "Rechazo in limine", back: "Si el incidente es manifiestamente improcedente, el juez lo rechaza sin más trámite (art. 93 inc. VII)." },
    { front: "Nulidad procesal", back: "Sanción ante la violación de formas esenciales del procedimiento." },
    { front: "Principio de especificidad", back: "No hay nulidad sin texto legal expreso que la establezca." },
    { front: "Principio de trascendencia", back: "No hay nulidad sin perjuicio efectivo. 'No hay nulidad por nulidad'." },
    { front: "Principio de convalidación", back: "La falta de impugnación oportuna SANEA el vicio (salvo nulidades absolutas)." },
    { front: "Principio de protección", back: "No puede invocar nulidad quien dio causa al vicio." },
    { front: "Nulidad absoluta", back: "Insanable, declarable de oficio. Vicios graves en garantías esenciales." },
    { front: "Nulidad relativa", back: "Saneable por convalidación. Debe impugnarse en término." },
    { front: "Caducidad de instancia", back: "Modo anormal de extinción por inactividad de las partes durante el plazo legal." },
    { front: "Plazo caducidad CPCCyT", back: "6 meses primera instancia. 3 meses en otras etapas. Criterio SUBJETIVO." },
    { front: "Criterio subjetivo", back: "Solo se computa la inactividad imputable a la parte impulsora del proceso." },
    { front: "Efectos caducidad", back: "Extingue la INSTANCIA, NO el derecho. Permite reabrir nuevo proceso salvo prescripción." },
    { front: "Beneficio de litigar sin gastos", back: "Permite litigar sin pagar tasa de justicia ni costas inmediatas. Requisitos por incidente." },
    { front: "Acumulación de procesos", back: "Reunión de procesos por conexidad para evitar sentencias contradictorias." },
    { front: "Acumulación competente", back: "Juez de mayor jerarquía o el más antiguo." },
    { front: "Acordada 28608", back: "Suprime la audiencia inicial para excepciones previas, modificando el orden del CPCCyT." }
  ],
  quiz: [
    { pregunta: "Los incidentes, como regla general:", opciones: ["Suspenden el proceso principal", "NO suspenden, salvo disposición legal o decisión judicial", "Se tramitan en el principal", "No requieren sustanciación"], correcta: 1, explicacion: "Regla: no suspenden. Excepción: cuando la ley lo dispone o el juez lo decide." },
    { pregunta: "Plazo general de caducidad de instancia en 1ª instancia (CPCCyT):", opciones: ["3 meses", "6 meses", "1 año", "30 días"], correcta: 1, explicacion: "CPCCyT estableció 6 meses (antes 1 año en Podetti). Criterio subjetivo." },
    { pregunta: "Principio de TRASCENDENCIA significa:", opciones: ["Juez declara nulidad", "No hay nulidad sin perjuicio efectivo", "Nulidades retroactivas", "Se declaran de oficio"], correcta: 1, explicacion: "No hay nulidad por nulidad. Debe haber perjuicio efectivo." },
    { pregunta: "Trámite de un incidente (art. 93):", opciones: ["Solo escrito", "Traslado 5 días + audiencia única + resolución 10 días", "Audiencia inmediata", "Sin traslado"], correcta: 1, explicacion: "Interposición fundada + traslado 5 días + audiencia única si hay prueba + resolución en 10 días." },
    { pregunta: "Un incidente típicamente NOMINADO es:", opciones: ["Petición de cautelar", "Recusación con causa", "Solicitud de prueba", "Reclamo de honorarios"], correcta: 1, explicacion: "Incidentes autónomos: competencia, recusación con causa, nulidad, acumulación." },
    { pregunta: "La caducidad de instancia extingue:", opciones: ["El derecho material", "La instancia (pero no el derecho)", "La acción para siempre", "Las costas"], correcta: 1, explicacion: "Solo extingue la instancia. El derecho permanece, salvo prescripción." },
    { pregunta: "Principio de CONVALIDACIÓN:", opciones: ["Las nulidades son siempre absolutas", "La falta de impugnación oportuna sanea el vicio", "Solo el juez puede sanear", "No hay convalidación posible"], correcta: 1, explicacion: "Si no se impugna en término, el vicio se convalida (salvo absolutas)." },
    { pregunta: "Nulidad ABSOLUTA es:", opciones: ["Sanable", "Insanable, declarable de oficio, en garantías esenciales", "Solo penal", "Solo en sentencias"], correcta: 1, explicacion: "Insanable, declarable de oficio. Afecta garantías constitucionales esenciales." },
    { pregunta: "El beneficio de litigar sin gastos:", opciones: ["Es automático", "Tramita por incidente con prueba sumaria. Otorga total o parcial", "Solo en penal", "No existe"], correcta: 1, explicacion: "Incidente con prueba sumaria de carencia de recursos." },
    { pregunta: "La acumulación de procesos se tramita ante:", opciones: ["Cualquier juez", "Juez de mayor jerarquía o el más antiguo", "Solo la SCJM", "Junta de jueces"], correcta: 1, explicacion: "Por economía y prevención: el de mayor jerarquía o más antiguo." },
    { pregunta: "El criterio SUBJETIVO de caducidad:", opciones: ["Suma todos los días sin actividad", "Solo computa inactividad imputable a la parte impulsora", "Lo decide el juez discrecionalmente", "Es retroactivo"], correcta: 1, explicacion: "El CPCCyT cambió al criterio subjetivo: imputabilidad de la inactividad." },
    { pregunta: "Quién no puede invocar la nulidad?", opciones: ["Quien dio causa al vicio (principio de protección)", "El juez de oficio", "Cualquiera de las partes", "El MPF"], correcta: 0, explicacion: "Principio de protección: no puede invocarla quien dio causa al vicio." }
  ],
  vf: [
    { afirmacion: "La caducidad de instancia extingue el derecho material.", respuesta: false, explicacion: "FALSO. Solo extingue la INSTANCIA. El derecho permanece." },
    { afirmacion: "El juez puede declarar la nulidad procesal en cualquier momento.", respuesta: false, explicacion: "FALSO. La nulidad debe ser oportunamente impugnada (salvo nulidades absolutas)." },
    { afirmacion: "Los incidentes suspenden automáticamente el proceso principal.", respuesta: false, explicacion: "FALSO. Regla: NO suspenden, salvo disposición o decisión." },
    { afirmacion: "El plazo de caducidad en 1ª instancia es de 1 año.", respuesta: false, explicacion: "FALSO. Es de 6 meses en el CPCCyT." },
    { afirmacion: "Las nulidades absolutas son saneables.", respuesta: false, explicacion: "FALSO. Las absolutas son INSANABLES y declarables de oficio." },
    { afirmacion: "Quien dio causa al vicio puede invocar nulidad por protección.", respuesta: false, explicacion: "FALSO. Por principio de protección, NO puede invocarla." },
    { afirmacion: "El criterio de caducidad es objetivo (suma días sin acto).", respuesta: false, explicacion: "FALSO. Es SUBJETIVO: solo inactividad imputable a la parte impulsora." },
    { afirmacion: "El beneficio de litigar sin gastos exime de todas las costas.", respuesta: false, explicacion: "FALSO. Solo exime de pago inmediato. Si gana, podrá responder por las costas." },
    { afirmacion: "Los incidentes nominados tienen reglamentación específica.", respuesta: true, explicacion: "VERDADERO. Recusación con causa, nulidad, etc., tienen procedimiento específico." },
    { afirmacion: "El principio de especificidad permite declarar nulidades sin texto legal.", respuesta: false, explicacion: "FALSO. Especificidad: SOLO con texto legal expreso." },
    { afirmacion: "La acumulación de procesos siempre la ordena el juez de menor jerarquía.", respuesta: false, explicacion: "FALSO. El de mayor jerarquía o más antiguo." },
    { afirmacion: "El rechazo in limine de un incidente es apelable.", respuesta: true, explicacion: "VERDADERO. La resolución de rechazo sin más trámite es apelable." }
  ],
  completar: [
    { texto: "El __1__ es una cuestión accesoria que se suscita durante el proceso. Como regla, los incidentes __2__ suspenden el proceso principal. La caducidad de __3__ es un modo anormal de extinción por inactividad de las partes; extingue la instancia, no el __4__. El principio de __5__ exige que la nulidad cause un perjuicio efectivo.", respuestas: ["incidente", "no", "instancia", "derecho", "trascendencia"], bancoExtra: ["recurso", "siempre", "acción", "especificidad"] },
    { texto: "Los principios de nulidad procesal son: __1__ (solo con texto legal expreso), __2__ (sin perjuicio no hay nulidad), __3__ (la falta de impugnación sanea el vicio) y __4__ (no puede invocarla quien causó el vicio). Las nulidades __5__ son insanables y declarables de oficio.", respuestas: ["especificidad", "trascendencia", "convalidación", "protección", "absolutas"], bancoExtra: ["legalidad", "perjuicio", "saneamiento", "imparcialidad", "relativas"] },
    { texto: "El trámite de incidentes (art. 93): interposición __1__, traslado por __2__ días, audiencia única si hay prueba, y resolución en __3__ días. Si el incidente es manifiestamente improcedente, el juez lo rechaza __4__. El plazo de caducidad de instancia en 1ª instancia del CPCCyT es de __5__ meses con criterio __6__.", respuestas: ["fundada", "5", "10", "in limine", "6", "subjetivo"], bancoExtra: ["genérica", "3", "15", "definitivamente", "12", "objetivo"] }
  ],
  unir: [
    [{ concepto: "Especificidad", definicion: "No hay nulidad sin texto expreso" }, { concepto: "Trascendencia", definicion: "No hay nulidad sin perjuicio" }, { concepto: "Convalidación", definicion: "La falta de impugnación sanea" }, { concepto: "Protección", definicion: "No la invoca quien causó el vicio" }, { concepto: "Nulidad absoluta", definicion: "Insanable, de oficio" }],
    [{ concepto: "Incidente autónomo", definicion: "Recusación con causa" }, { concepto: "Incidente genérico", definicion: "Sigue procedimiento general (art. 93)" }, { concepto: "Caducidad de instancia", definicion: "Extingue instancia, no derecho" }, { concepto: "Acumulación de procesos", definicion: "Juez mayor jerarquía o más antiguo" }, { concepto: "Beneficio de litigar sin gastos", definicion: "Incidente con prueba sumaria" }]
  ]
};
