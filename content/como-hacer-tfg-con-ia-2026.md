# Cómo Hacer el TFG con IA en 2026 (sin que la IA lo Escriba por Ti)

**Última actualización:** Diciembre 2026

**Sí, puedes hacer tu TFG con IA, pero como apoyo y no como autora.** La forma correcta de usar ChatGPT, Claude u otra herramienta en un Trabajo de Fin de Grado (o en un TFM) es pedirle ayuda para pensar, organizarte, entender lecturas difíciles y revisar lo que tú has escrito. Lo que no debes hacer es pedirle que redacte capítulos enteros y entregarlos como tuyos: además de ir contra la normativa de la mayoría de universidades, es la forma más rápida de suspender en la defensa, porque el tribunal te preguntará por decisiones que no has tomado tú.

En esta guía tienes un método completo, fase a fase, para usar la IA de forma ética en tu TFG o TFM: elegir tema, hacer un plan de trabajo, buscar y leer bibliografía, montar la estructura, redactar y revisar, plantear la metodología y preparar la defensa ante el tribunal. Incluye **más de 25 prompts listos para copiar**, los riesgos que debes conocer (citas inventadas, detectores, plagio) y cómo declarar el uso de IA y citarla en formato APA.

## Resumen Rápido: Qué Puedes y Qué No Puedes Hacer con IA en tu TFG

| Uso de la IA | ¿Recomendable? | Por qué |
|--------------|----------------|---------|
| Generar ideas de tema y acotarlas | Sí | Tú eliges y justificas el tema final |
| Hacer un calendario de trabajo | Sí | Es organización, no contenido |
| Explicarte conceptos o artículos difíciles | Sí | Te ayuda a entender, la lectura sigue siendo tuya |
| Proponer palabras clave para buscar bibliografía | Sí | La búsqueda la haces en bases de datos reales |
| Pedirle referencias bibliográficas | Con mucho cuidado | Puede inventar autores, títulos y DOI |
| Revisar ortografía, claridad y coherencia de tu texto | Sí, si tu universidad lo permite | Mejora tu redacción sin sustituirla |
| Simular preguntas del tribunal | Sí | Te prepara para defender tu propio trabajo |
| Redactar capítulos completos | No | Es presentar como propio un texto que no has escrito |
| Inventar o "completar" datos o resultados | Nunca | Es fraude académico |

**Regla de oro:** si no podrías explicar y defender una frase de tu TFG sin mirar la pantalla, esa frase no debería estar en tu TFG.

## Antes de Empezar: Normativa de tu Universidad y de tu Tutor

Cada universidad española (y a veces cada facultad o cada grado) tiene su propia normativa sobre el uso de inteligencia artificial en trabajos académicos. Algunas permiten usarla para tareas concretas y piden declararlo; otras son más restrictivas. Además, **tu tutor o tutora tiene la última palabra** en muchos aspectos del trabajo.

Antes de abrir ChatGPT o Claude para tu TFG:

1. **Busca la normativa del TFG/TFM** de tu facultad (suele estar en la web del grado o en el campus virtual) y comprueba si menciona la IA.
2. **Revisa la guía docente** de la asignatura del TFG: a veces incluye criterios sobre herramientas permitidas.
3. **Pregunta a tu tutor** qué usos acepta y si quiere que lo declares en el trabajo. Mejor por escrito (un correo) para tenerlo claro.
4. **Consulta a la biblioteca** de tu universidad: muchas tienen guías sobre IA, citas y gestores bibliográficos.

Si la normativa prohíbe algún uso, no hay atajo que compense: el riesgo es suspender el TFG o algo peor.

### Privacidad: cuidado con lo que subes

Si tu TFG trabaja con datos de personas (entrevistas, encuestas, historias clínicas, datos de una empresa), **no pegues esos datos en un chatbot sin anonimizarlos** y sin comprobar qué dice tu universidad y tu comité de ética. Revisa también la configuración de privacidad de la herramienta: tanto ChatGPT como Claude te permiten decidir si tus conversaciones se usan para entrenar sus modelos (lo explicamos en la [comparativa ChatGPT vs Claude](/blog/chatgpt-vs-claude-comparativa-2026)).

## Qué Herramienta Usar: ChatGPT, Claude o Ambas

Para un TFG te sirven las dos, y ambas tienen plan gratuito. Según la información oficial a diciembre de 2026:

| Necesidad | ChatGPT | Claude |
|-----------|---------|--------|
| Plan gratuito | Sí (GPT-6 Luna) | Sí (Sonnet 5.5) |
| Búsqueda web | Sí, también gratis | Sí, también gratis |
| Documentos largos (varios artículos o tu borrador completo) | Contexto de 27K tokens en Free; hasta 256K en Plus en modo razonamiento | Hasta 1M tokens, según el modelo, también en el plan gratuito |
| Plan barato | Go: 8 $/mes | Pro: 20 $/mes |
| Organizar material del trabajo | Proyectos | Proyectos (desde Pro) |

**En la práctica:** si vas a trabajar con muchos PDF o con tu borrador entero, la ventana de contexto de Claude es una ventaja clara. Si quieres un plan de pago barato o generar algún esquema visual para la presentación, ChatGPT Go o Plus encaja bien. Si nunca has usado Claude, tienes un [tutorial de Claude en español](/blog/tutorial-claude-espanol-guia-completa-2026) para empezar.

Un truco que funciona con cualquiera de las dos: **abre una conversación (o un proyecto) solo para tu TFG** y empieza dándole contexto: grado, tema, tipo de trabajo, extensión exigida y normas de tu tutor. Así no tienes que repetirlo en cada prompt.

```
Voy a usarte como asistente de apoyo para mi Trabajo de Fin de Grado. Contexto:
- Grado: [tu grado]
- Universidad: [tu universidad]
- Tema provisional: [tema]
- Tipo de trabajo: [revisión bibliográfica / investigación empírica / proyecto / estudio de caso]
- Extensión: [número de páginas o palabras]
- Normas de citas: APA 7.ª edición
Reglas: no redactes texto para copiar en el trabajo. Ayúdame a pensar, organizarme, entender lecturas y revisar lo que yo escriba. Si no sabes algo o no estás seguro de una fuente, dímelo claramente. Nunca inventes referencias bibliográficas.
```

## Fase 1: Elegir y Acotar el Tema

El error más habitual en un TFG es un tema demasiado amplio ("la inteligencia artificial en la educación"). La IA es muy útil para pasar de una idea general a una pregunta de investigación concreta y factible.

```
Estudio [grado]. Me interesan estos temas: [tema 1], [tema 2], [tema 3]. Propón 10 ideas de TFG concretas y factibles para un estudiante de grado con [número] meses de plazo y sin financiación. Para cada idea indica: pregunta de investigación, tipo de trabajo (revisión, empírico, proyecto), datos o fuentes necesarias y principal dificultad.
```

```
Mi tema provisional es: "[tema]". Es demasiado amplio. Ayúdame a acotarlo con 5 versiones más concretas, limitando por población, ámbito geográfico, periodo de tiempo o enfoque. Explica qué gano y qué pierdo con cada una.
```

```
Esta es mi pregunta de investigación: "[pregunta]". Evalúala con criterio de tutor exigente: ¿es clara, medible, original y factible en [plazo]? Señala los puntos débiles y sugiere cómo reformularla, pero deja que yo elija la versión final.
```

**Lo que tienes que hacer tú:** elegir el tema, comprobar en bases de datos que hay bibliografía suficiente (y que no está ya agotado) y validarlo con tu tutor.

## Fase 2: Plan de Trabajo y Calendario

Un TFG se pierde más por mala organización que por falta de capacidad. Pide a la IA un calendario realista y ajústalo a tu vida (exámenes, prácticas, trabajo).

```
Tengo que entregar mi TFG el [fecha]. Hoy es [fecha]. Puedo dedicarle [horas] horas a la semana. Mi trabajo es de tipo [tipo]. Crea un calendario semanal con estas fases: búsqueda bibliográfica, lectura, marco teórico, metodología, trabajo de campo o desarrollo, análisis, redacción, revisión, entregas al tutor y preparación de la defensa. Deja un margen de seguridad de 2 semanas y señala los hitos que debería revisar mi tutor.
```

```
Llevo [número] semanas de retraso en mi TFG. Esto es lo que tengo hecho: [lista]. Esto es lo que me falta: [lista]. Quedan [número] semanas. Reorganiza el calendario priorizando lo imprescindible y dime qué partes podría simplificar sin perder calidad.
```

## Fase 3: Búsqueda y Lectura de Bibliografía

Aquí está el **mayor riesgo** de usar IA en un TFG: los chatbots pueden **inventarse referencias** (autores que existen con artículos que no escribieron, títulos plausibles que no existen, DOI falsos). Aunque tengan búsqueda web, se pueden equivocar al resumir o citar una fuente.

### Cómo usar la IA para buscar bibliografía (bien)

Usa la IA para **diseñar la búsqueda**, no para que te dé la lista de referencias. Después busca tú en fuentes reales:

- **Google Scholar** (scholar.google.es)
- **Catálogo y bases de datos de la biblioteca** de tu universidad (muchas dan acceso a Scopus, Web of Science, Dialnet, PubMed, etc., según el área)
- **Dialnet**, especialmente útil para literatura en español
- **Repositorios institucionales** y TFG/TFM de otros estudiantes como orientación (no como fuente principal)

```
Mi TFG trata sobre "[tema]". Propón palabras clave en español y en inglés, sinónimos y términos relacionados para buscar bibliografía académica. Después escribe 5 cadenas de búsqueda con operadores booleanos (AND, OR, NOT, comillas) que pueda usar en Google Scholar y en las bases de datos de mi biblioteca.
```

```
Voy a hacer una revisión bibliográfica sobre "[tema]". Ayúdame a definir criterios de inclusión y exclusión (años, idioma, tipo de estudio, población) y explícame cómo justificarlos en la metodología.
```

### Verificar cualquier referencia que te dé la IA

Si la IA te sugiere un artículo, **compruébalo siempre** antes de usarlo:

1. Busca el título exacto entre comillas en Google Scholar o en el catálogo de tu biblioteca.
2. Comprueba que los autores, el año y la revista coinciden.
3. Si tiene DOI, ábrelo y verifica que lleva al artículo correcto.
4. **Lee el artículo** (al menos resumen, metodología y conclusiones) antes de citarlo. Nunca cites algo que solo conoces por el resumen de un chatbot.

```
Te paso una lista de referencias. Para cada una, dime si tienes dudas sobre su existencia o sus datos, y qué debería comprobar. No asumas que son correctas: [pega la lista]
```

### Entender lecturas difíciles

Aquí la IA brilla. Sube el PDF de un artículo (si su licencia lo permite) o pega un fragmento y pide explicaciones:

```
Te adjunto un artículo académico. Explícame en lenguaje sencillo: 1) la pregunta de investigación, 2) la metodología, 3) los resultados principales, 4) las limitaciones que reconocen los autores. Indica el apartado o página de donde sacas cada punto para que yo pueda comprobarlo.
```

```
No entiendo este concepto de mi área: "[concepto]". Explícamelo primero como a alguien de primer curso, luego con el nivel técnico de un TFG, y dame un ejemplo aplicado a [tu tema].
```

```
He leído estos [número] artículos: [títulos y una frase sobre cada uno]. Ayúdame a organizar una tabla de síntesis con columnas: autor y año, objetivo, muestra, método, resultados y relación con mi pregunta de investigación. Yo completaré los datos a partir de mis notas.
```

## Fase 4: Estructura del Trabajo

La estructura depende del tipo de TFG y de tu facultad (algunas tienen plantilla obligatoria). Una estructura habitual en un TFG empírico es: resumen y palabras clave, introducción, marco teórico, objetivos e hipótesis, metodología, resultados, discusión, conclusiones, limitaciones y líneas futuras, referencias y anexos.

```
Mi TFG es de tipo [tipo] sobre "[tema]" con una extensión de [número] palabras. Propón un índice detallado con capítulos y subapartados, y una estimación de palabras por apartado. Ten en cuenta que mi facultad exige estos apartados: [lista, si la hay].
```

```
Este es mi índice provisional: [pega el índice]. Revísalo como lo haría un tribunal: ¿hay apartados que sobran, que faltan o que están desordenados? ¿El hilo lógico lleva de la pregunta de investigación a las conclusiones?
```

## Fase 5: Redacción Propia y Revisión

**Escribe tú.** Puedes usar la IA antes (para ordenar ideas) y después (para revisar), pero el texto tiene que salir de ti. Un método que funciona:

1. **Esquema propio:** apunta las ideas de cada párrafo con tus palabras.
2. **Borrador rápido:** redacta sin preocuparte por el estilo.
3. **Revisión con IA:** pide que señale problemas, no que reescriba.
4. **Corrección tuya:** decides qué cambios aceptas y los aplicas tú.

```
Este es mi esquema para el apartado "[nombre]": [esquema]. Antes de que lo redacte, dime si el orden de las ideas es lógico, qué argumentos son débiles y qué necesitaría apoyar con una cita.
```

```
Revisa este párrafo de mi TFG. NO lo reescribas. Señala: errores de ortografía y gramática, frases poco claras, repeticiones, afirmaciones que necesitan una cita y saltos lógicos. Explica cada problema para que yo lo corrija: [pega tu párrafo]
```

```
Este texto es mío y está en un registro demasiado coloquial. Indícame qué expresiones son poco académicas y propón alternativas solo para esas expresiones, sin cambiar el contenido ni la estructura: [texto]
```

```
Lee mi capítulo de [nombre] y hazme 10 preguntas críticas que me haría mi tutor. No me des las respuestas.
```

```
Comprueba la coherencia entre estos apartados de mi TFG: objetivos [pega], metodología [pega] y conclusiones [pega]. ¿Las conclusiones responden a los objetivos? ¿La metodología permite alcanzarlos?
```

### El resumen y el abstract

El resumen es lo último que se escribe. Redáctalo tú y usa la IA para comprobar que incluye lo esencial y para revisar la traducción al inglés que hayas hecho.

```
Este es el resumen de mi TFG (máximo [número] palabras): [resumen]. Comprueba si incluye objetivo, metodología, resultados principales y conclusión. Después revisa mi traducción al inglés y señala errores o expresiones poco naturales: [abstract]
```

## Fase 6: Metodología y Análisis de Datos

La IA puede ayudarte a entender qué métodos encajan con tu pregunta, pero **la elección y su justificación son tuyas** (y de tu tutor).

```
Mi pregunta de investigación es "[pregunta]" y dispongo de [datos/acceso a población/tiempo]. Explícame qué diseños metodológicos podría usar (cuantitativo, cualitativo o mixto), con ventajas, inconvenientes y requisitos de cada uno para un TFG.
```

```
Voy a hacer una encuesta sobre [tema] a [población]. Revisa mis preguntas y señala sesgos, preguntas dobles, ambigüedades y problemas de escala: [preguntas]
```

```
Tengo una variable [tipo] y otra [tipo], con una muestra de [n]. ¿Qué pruebas estadísticas serían apropiadas y qué supuestos debo comprobar antes? Explícalo paso a paso para hacerlo yo en [SPSS/R/Jamovi/Excel].
```

```
Estos son los resultados de mi análisis: [pega tablas o salidas]. Ayúdame a interpretarlos: qué significan, qué no permiten afirmar y qué limitaciones debo mencionar. No redactes el apartado de resultados.
```

**Nunca** pidas a la IA que genere datos, complete respuestas que faltan o "mejore" resultados. Eso es fabricación de datos.

## Fase 7: Preparar la Defensa ante el Tribunal

La defensa es donde se nota quién ha hecho su TFG. Usa la IA como **sparring** para entrenar.

```
Voy a defender mi TFG sobre "[tema]" en [número] minutos. Estos son mis puntos clave: [lista]. Propón una estructura de presentación con número de diapositivas, tiempo por bloque y la idea principal de cada diapositiva.
```

```
Actúa como un tribunal de TFG exigente. Te paso el resumen y las conclusiones de mi trabajo. Hazme 15 preguntas difíciles, de una en una. Después de cada respuesta mía, valora si he sido claro y convincente y qué podría mejorar: [resumen y conclusiones]
```

```
¿Cuáles son las limitaciones más evidentes de mi TFG que el tribunal podría señalar? Ayúdame a preparar cómo reconocerlas con honestidad y cómo responder sin ponerme a la defensiva: [resumen del trabajo]
```

Si te preguntan en la defensa si has usado IA, di la verdad y explica para qué: si lo has hecho bien y lo has declarado, no es un problema.

## Riesgos que Debes Conocer

### 1. Citas y datos inventados

Ya lo hemos dicho, pero es el error que más TFG pone en apuros: **verifica cada referencia en Google Scholar o en las bases de datos de la biblioteca** y lee lo que citas. Una cita inventada en un trabajo académico es muy fácil de detectar para un tribunal que conoce el área.

### 2. Plagio

Si la IA te devuelve frases parecidas a textos existentes y las copias, puedes incurrir en plagio aunque no lo sepas. Además, parafrasear con IA un texto ajeno sin citarlo **sigue siendo plagio**. Las universidades suelen pasar los TFG por herramientas antiplagio.

### 3. Detectores de IA

Muchas universidades usan o pueden usar herramientas que intentan detectar texto generado por IA. Estos detectores **no son infalibles**: pueden dar falsos positivos con textos escritos por personas y falsos negativos con textos generados. Por eso:

- No intentes "engañar" al detector con herramientas para "humanizar" textos: si el texto no es tuyo, el problema sigue ahí.
- **Guarda pruebas de tu proceso:** versiones de tus borradores (el historial de versiones de Word o Google Docs sirve), notas de lectura, esquemas y correos con tu tutor. Si alguna vez te acusan injustamente, es tu mejor defensa.

### 4. Perder el control de tu propio trabajo

Si la IA toma las decisiones (tema, estructura, argumentos), en la defensa se nota. Usa la IA para tener más opciones, pero decide tú.

## Cómo Declarar el Uso de IA en tu TFG

Si tu universidad o tu tutor lo piden (y aunque no lo pidan, es buena práctica), incluye una **declaración de uso de IA**. Puede ir en la introducción, en la metodología, en un apartado propio antes de las referencias o en un anexo, según indique tu facultad. Debe explicar:

- **Qué herramientas** has usado (nombre y, si lo sabes, modelo o versión)
- **Para qué** las has usado (organización, comprensión de lecturas, revisión ortográfica…)
- **Para qué no** las has usado (redacción de contenido, generación de datos)
- **Cómo has verificado** la información

Ejemplo de declaración que puedes adaptar:

> En la elaboración de este trabajo se ha utilizado [herramienta] como apoyo para planificar el calendario de trabajo, generar palabras clave para la búsqueda bibliográfica, aclarar conceptos de lecturas y revisar la ortografía y claridad de borradores redactados por el autor. Todo el contenido, el análisis y las conclusiones son de elaboración propia. Las referencias se han localizado y verificado en Google Scholar y en las bases de datos de la biblioteca de la universidad.

Algunos tutores piden además un anexo con los prompts más relevantes. Si es tu caso, guarda tus conversaciones desde el principio.

## Cómo Citar la IA en Formato APA

El estilo APA (7.ª edición) ha publicado orientaciones para citar herramientas de IA generativa. En términos generales, se trata la herramienta como un software o modelo del que es autora la empresa que lo desarrolla, y en el texto se explica qué se le pidió. El esquema básico de la referencia es:

> Empresa. (Año). *Nombre de la herramienta* (versión o fecha de la versión) [Modelo de lenguaje de gran tamaño]. URL

Por ejemplo, para Claude la empresa sería Anthropic y la URL claude.ai; para ChatGPT, OpenAI y chatgpt.com. En el texto, la cita sería del tipo (Anthropic, 2026) u (OpenAI, 2026), describiendo el prompt utilizado.

**Importante:** las normas de citación de IA se han ido actualizando. Comprueba la guía oficial de APA (apastyle.apa.org) y la guía de la biblioteca de tu universidad antes de la entrega, y sigue lo que indique tu facultad si tiene criterios propios. Recuerda también que **citar la IA no sustituye a citar las fuentes originales**: si la IA te explica una teoría, la cita correcta es el autor de esa teoría, que tendrás que haber localizado y leído.

```
Tengo estas referencias en formato desordenado: [pega]. Ordénalas alfabéticamente y dales formato APA 7.ª edición. Marca con [REVISAR] cualquier dato que falte o del que no estés seguro. No inventes datos que no aparezcan en lo que te paso.
```

Para gestionar la bibliografía, un gestor como **Zotero** (gratuito) o Mendeley te ahorra muchos errores; la IA es útil para revisar el formato, pero el gestor es más fiable para generar las referencias.

## ¿Y si es un TFM? Diferencias al Usar IA

El método es el mismo, pero en un Trabajo de Fin de Máster se espera **más profundidad metodológica y más aportación propia**. Algunos usos especialmente útiles en un TFM:

```
Estoy haciendo un TFM en [máster] sobre "[tema]". Ayúdame a identificar huecos en la literatura (gaps) a partir de estos artículos que he leído: [resumen de cada uno]. ¿Qué preguntas siguen abiertas que podría abordar?
```

```
Mi TFM tiene orientación [profesional / investigadora]. Revisa si mi planteamiento de objetivos y metodología es coherente con esa orientación y qué esperaría un tribunal de máster que no esperaría uno de grado: [planteamiento]
```

Con documentos largos (varios artículos o el TFM completo para revisar la coherencia), la ventana de contexto de hasta 1M tokens de Claude resulta especialmente práctica.

## Recursos para Ir Más Rápido

Si quieres más prompts para el día a día de la carrera (apuntes, exámenes, trabajos), tienes una selección gratuita en [prompts para estudiantes](/blog/prompts-para-estudiantes-2026) y más técnicas generales en [los mejores prompts para ChatGPT](/blog/mejores-prompts-chatgpt-2026).

Si prefieres tener todo el proceso del TFG o TFM guiado de principio a fin, hemos preparado dos recursos:

- **[Guía: TFG/TFM con IA](/tienda/producto/guia-tfg-tfm-con-ia)** (25 €): el método completo en 14 capítulos (del tema a la defensa), 40 prompts especializados, plantillas de estructura por tipo de trabajo, protocolo de verificación de referencias, modelo de declaración de uso de IA, checklist de revisión final y cronogramas en hoja de cálculo.
- **[50 Prompts para Estudiantes](/tienda/producto/50-prompts-estudiantes)** (15 €): prompts para comprender, resumir, memorizar, preparar exámenes y redactar trabajos durante toda la carrera, con 10 plantillas de estudio y planificación.

Y si quieres empezar sin pagar nada, suscríbete y descarga el [kit de inicio gratis](/kit-gratis): una guía rápida de prompts y 25 prompts listos para usar.

## Preguntas Frecuentes

### ¿Es legal usar ChatGPT para hacer el TFG?

Usar IA no es ilegal, pero cada universidad decide qué usos permite en sus trabajos académicos. Lo que casi siempre está prohibido es presentar como propio un texto generado por IA. Consulta la normativa de tu facultad y pregunta a tu tutor qué usos acepta.

### ¿Se puede detectar si he usado IA en el TFG?

Existen detectores de texto generado por IA, aunque no son infalibles. Más allá del detector, un tribunal suele notar un texto que no encaja con tu forma de expresarte o que no sabes defender. Si usas la IA como apoyo, redactas tú y lo declaras, no tienes nada que ocultar.

### ¿Puede la IA buscarme la bibliografía del TFG?

Puede ayudarte a diseñar la búsqueda (palabras clave, cadenas booleanas, criterios), pero no debes fiarte de las referencias que te dé sin comprobarlas, porque puede inventarlas. Busca y verifica cada fuente en Google Scholar o en las bases de datos de tu biblioteca, y lee lo que cites.

### ¿Tengo que declarar que he usado IA en el TFG?

Depende de tu universidad, pero cada vez más normativas lo exigen y, en cualquier caso, es lo recomendable. Indica qué herramienta usaste, para qué y cómo verificaste la información. Si tu facultad tiene un modelo de declaración, utilízalo.

### ¿Qué IA es mejor para el TFG: ChatGPT o Claude?

Las dos sirven y tienen plan gratuito con búsqueda web. Claude destaca para trabajar con muchos documentos o con el borrador completo gracias a su contexto de hasta 1M tokens; ChatGPT tiene un plan de pago más barato (Go, 8 $/mes) y genera imágenes. Lo más importante es cómo la uses.

### ¿Sirve este método para un TFM o una tesis?

Sí. Las fases son las mismas (tema, plan, bibliografía, estructura, redacción, metodología y defensa). En un TFM o una tesis se exige más profundidad y aportación original, así que la IA debe quedarse aún más en el papel de apoyo y revisión.
