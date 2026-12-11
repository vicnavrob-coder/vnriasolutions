# ChatGPT para Profesores: Guía Práctica con Prompts (2026)

**Última actualización:** Diciembre 2026

**ChatGPT para profesores** sirve, sobre todo, para ahorrar tiempo en el trabajo que rodea a la clase: preparar programaciones y situaciones de aprendizaje, redactar rúbricas, crear actividades a distintos niveles, adaptar materiales para la atención a la diversidad y escribir comunicaciones a las familias. Bien usado, puede convertir una tarde de papeleo en una hora de revisión. Mal usado, puede llenar tus materiales de errores o exponer datos de tus alumnos.

En esta guía tienes lo que necesitas para empezar con buen pie como docente de primaria, secundaria o FP en España: para qué sirve (y para qué no), más de 20 prompts listos para copiar, las precauciones de privacidad que no te puedes saltar y cómo diseñar tareas que tengan sentido ahora que tus alumnos también usan IA.

Todo lo que se explica aquí funciona igual con ChatGPT que con Claude. Si dudas entre uno y otro, tienes la comparación detallada en nuestra [comparativa ChatGPT vs Claude 2026](/blog/chatgpt-vs-claude-comparativa-2026).

## Resumen rápido: qué puede hacer la IA por un docente

| Tarea | ¿Ayuda la IA? | Lo que tienes que hacer tú |
|-------|---------------|----------------------------|
| Borrador de programación didáctica | Mucho | Ajustarla al currículo de tu comunidad y a tu centro |
| Situaciones de aprendizaje | Mucho | Comprobar que los criterios y competencias citados son los correctos |
| Rúbricas y listas de cotejo | Mucho | Revisar que los niveles sean observables y justos |
| Adaptaciones para la diversidad | Bastante | Decidir con el equipo de orientación qué necesita cada alumno |
| Actividades, ejercicios y exámenes | Mucho | Revisar soluciones: la IA se equivoca en cálculos y datos |
| Corrección de trabajos | Con cautela | No subir trabajos con datos personales; la nota la pones tú |
| Emails y circulares a familias | Mucho | Revisar tono y no incluir información sensible |
| Contenidos teóricos | Bastante | Verificar cada dato, fecha y cifra |

La idea clave: **la IA prepara borradores, tú decides**. Tu criterio profesional, el conocimiento de tu grupo y la normativa de tu comunidad autónoma no los tiene ningún modelo.

## Qué herramienta usar y cómo configurarla

Para empezar no necesitas pagar nada. Los planes gratuitos de las dos herramientas principales bastan para preparar materiales:

- **ChatGPT gratis** funciona con GPT-6 Luna e incluye búsqueda web y proyectos, con límites de uso. Puede incluir anuncios.
- **Claude gratis** funciona con Sonnet 5.5 e incluye búsqueda web, memoria y una ventana de contexto muy amplia, útil si vas a pegar documentos largos (por ejemplo, el decreto de currículo de tu comunidad o una programación completa).

Si lo usas a diario, los planes de pago (ChatGPT Plus o Claude Pro, 20 $/mes cada uno) dan más uso y funciones como los proyectos para guardar documentos de referencia. Para comparar planes con detalle, consulta la [comparativa completa](/blog/chatgpt-vs-claude-comparativa-2026).

### Tres ajustes antes de empezar

1. **Privacidad:** en los planes personales, revisa si tus conversaciones se usan para entrenar los modelos y desactívalo si lo prefieres. En ChatGPT está en *Configuración > Controles de datos*; en Claude, en la configuración de privacidad.
2. **Instrucciones personalizadas:** indica una vez quién eres para no repetirlo en cada prompt. Por ejemplo: «Soy profesora de Lengua en 2.º de ESO en un instituto público de [comunidad autónoma]. Escribe en español de España, con lenguaje claro y adecuado a la edad del alumnado».
3. **Proyectos:** si tu herramienta lo permite, crea un proyecto por asignatura y sube ahí documentos de referencia que no contengan datos personales: tu programación, el currículo oficial, tus criterios de calificación.

## Cómo escribir buenos prompts para el aula

Un prompt flojo («hazme un examen de fracciones») da un resultado genérico. Un buen prompt para profesores incluye cinco elementos:

1. **Contexto:** etapa, curso, asignatura, tipo de centro y características del grupo (sin datos identificativos).
2. **Tarea concreta:** qué quieres exactamente.
3. **Marco curricular:** competencias, saberes básicos o criterios de evaluación que quieres trabajar. Si los pegas tal cual de tu decreto, mejor que si dejas que la IA los «recuerde».
4. **Formato:** tabla, lista, número de preguntas, extensión.
5. **Restricciones:** tiempo disponible, recursos del aula, nivel de lectura, lo que no quieres.

Todos los prompts de esta guía siguen esa estructura. Cambia lo que va entre [corchetes] por tus datos.

## 1. Programaciones didácticas

La programación es uno de los documentos que más tiempo consume. La IA no conoce tu centro ni la concreción curricular de tu departamento, pero es muy buena organizando un borrador a partir de lo que le das.

**Consejo importante:** la LOMLOE establece un marco común, pero cada comunidad autónoma desarrolla su propio currículo. Pega en el chat los saberes básicos y criterios de evaluación oficiales de tu curso en lugar de pedir que la IA los invente: así evitas que mezcle normativas o use terminología de la ley anterior.

```
Actúa como asesor pedagógico con experiencia en [etapa: primaria / ESO / Bachillerato / FP]. Voy a preparar la programación didáctica de [asignatura] de [curso] en [comunidad autónoma].

Te pego a continuación las competencias específicas, los criterios de evaluación y los saberes básicos oficiales:
[pega aquí el texto del currículo]

Propón una secuencia de [número] unidades o situaciones de aprendizaje repartidas en tres trimestres. Para cada una indica: título, temporalización aproximada en sesiones, saberes básicos que trabaja y criterios de evaluación asociados. Usa solo los criterios que te he pegado y preséntalo en una tabla.
```

```
Revisa esta programación didáctica y dime: 1) qué criterios de evaluación no aparecen asociados a ninguna unidad, 2) qué unidades están sobrecargadas, 3) qué incoherencias ves en la temporalización. No reescribas el documento: dame solo una lista de observaciones.

[pega tu programación, sin datos personales]
```

El segundo prompt es especialmente útil: usar la IA como revisor suele ser más fiable que pedirle que redacte desde cero.

## 2. Situaciones de aprendizaje

Las situaciones de aprendizaje buscan que el alumnado movilice competencias en contextos cercanos a la vida real, con un producto final. La IA es muy buena generando ideas de contextos y retos, que es justo la parte que más cuesta cuando llevas años con el mismo temario.

```
Diseña una situación de aprendizaje para [curso] de [asignatura] sobre [tema o saberes básicos]. Debe partir de un reto o problema cercano a la vida del alumnado de [entorno: rural / urbano / tipo de centro] y terminar con un producto final concreto.

Incluye: título, contexto y reto, competencias específicas trabajadas (usa estas: [pega las competencias]), secuencia de actividades por sesiones ([número] sesiones de [minutos] minutos), agrupamientos, recursos necesarios, producto final e instrumentos de evaluación. Ten en cuenta que en el aula disponemos de [recursos: pizarra digital, portátiles, ninguno…].
```

```
Dame 10 ideas de retos para una situación de aprendizaje de [asignatura] en [curso] sobre [tema]. Cada idea en una línea: el reto, el producto final y por qué puede motivar a alumnos de [edad] años. Evita las ideas más típicas como hacer un póster o una presentación.
```

```
Esta situación de aprendizaje la he diseñado yo. Analízala desde el punto de vista del Diseño Universal para el Aprendizaje (DUA) y propón cambios concretos para ofrecer más formas de implicación, de representación y de acción y expresión.

[pega tu situación de aprendizaje]
```

## 3. Rúbricas y evaluación

Redactar rúbricas con descriptores claros y graduados es tedioso. Aquí la IA ahorra mucho tiempo, siempre que revises que cada nivel describa algo **observable** («cita al menos dos fuentes») y no algo vago («lo hace bastante bien»).

```
Crea una rúbrica analítica para evaluar [producto: exposición oral / informe de laboratorio / proyecto…] en [curso] de [asignatura]. Usa estos criterios de evaluación como base: [pega criterios].

Formato: tabla con [número] criterios en filas y 4 niveles de logro en columnas (Insuficiente, Suficiente, Notable, Sobresaliente). Los descriptores deben ser observables y concretos, con lenguaje que el alumnado de [edad] años pueda entender. Añade el peso de cada criterio en porcentaje.
```

```
Convierte esta rúbrica en una lista de cotejo de autoevaluación para el alumnado, con frases en primera persona ("He incluido…", "He revisado…") y casillas de Sí / No / A medias.

[pega tu rúbrica]
```

```
Genera [número] preguntas tipo test sobre [tema] para [curso], con 4 opciones y una sola correcta. Mezcla preguntas de recordar, comprender y aplicar. Al final, añade la clave de respuestas con una breve explicación de por qué cada opción correcta lo es y por qué las otras son incorrectas.
```

**Revisa siempre las claves de respuesta.** Los modelos pueden marcar como correcta una opción errónea, sobre todo en matemáticas, física o datos históricos concretos.

```
Diseña una prueba de evaluación de [tema] para [curso] con tres niveles de dificultad: 4 preguntas básicas, 3 intermedias y 2 de ampliación. Indica qué criterio de evaluación mide cada pregunta y la puntuación. Tiempo disponible: [minutos] minutos.
```

## 4. Atención a la diversidad y adaptaciones

Adaptar materiales para alumnado con necesidades específicas de apoyo educativo, para quien se incorpora tarde al sistema o para quien necesita más reto es una de las tareas donde la IA más ayuda. Y también donde más cuidado hay que tener con la privacidad.

**Regla de oro:** describe la necesidad, nunca a la persona. Escribe «un alumno con dificultades de comprensión lectora» y no «Pablo G., con dislexia diagnosticada según el informe de orientación». La IA no necesita saber quién es el alumno para adaptar un texto.

```
Adapta este texto para un alumno de [curso] con dificultades de comprensión lectora. Mantén los conceptos clave, pero usa frases cortas, vocabulario sencillo, una idea por párrafo y negrita en las palabras importantes. Añade al final un pequeño glosario con 5 términos.

[pega el texto]
```

```
Crea tres versiones de esta actividad para un mismo grupo de [curso]: una versión de apoyo (con andamiaje y ejemplos resueltos), una versión estándar y una versión de ampliación (con más reto y menos guía). Las tres deben trabajar el mismo objetivo para que todo el grupo pueda ponerlo en común después.

[pega la actividad]
```

```
Tengo en clase a un alumno que acaba de llegar a España y tiene un nivel inicial de español. Prepara una versión simplificada de esta unidad de [asignatura] con frases muy cortas, apoyo de esquemas y una lista de vocabulario básico con su traducción a [idioma].

[pega el contenido]
```

```
Propón 8 estrategias concretas para el aula que ayuden a un alumno con dificultades de atención durante una sesión de [minutos] minutos de [asignatura] en [curso]. Estrategias que pueda aplicar un solo docente con un grupo de [número] alumnos, sin recursos extra.
```

Recuerda que las adaptaciones formales dependen del equipo docente y del departamento o equipo de orientación. La IA te ayuda con el material, no sustituye esas decisiones.

## 5. Actividades y materiales para clase

Aquí es donde más se nota el ahorro de tiempo: ejercicios variados, textos de lectura a medida, problemas contextualizados, dinámicas para empezar la clase…

```
Escribe un texto de lectura de unas [número] palabras sobre [tema], adecuado para alumnado de [curso]. Después, crea 6 preguntas de comprensión: 2 literales, 2 inferenciales y 2 de opinión crítica.
```

```
Crea 10 problemas de [contenido matemático] contextualizados en situaciones cotidianas de alumnos de [edad] años (deporte, compras, videojuegos, transporte…). Ordénalos de menor a mayor dificultad e incluye la solución desarrollada paso a paso de cada uno.
```

```
Propón 5 actividades de inicio de clase de 5 minutos para activar conocimientos previos sobre [tema] en [curso]. Que no requieran preparación ni materiales.
```

```
Diseña un juego de repaso para la última sesión de [unidad] en [curso], para jugar por equipos en [minutos] minutos. Incluye las reglas, 20 preguntas con respuesta y una variante para hacerlo sin proyector.
```

```
Para FP: crea un supuesto práctico realista del módulo de [módulo] del ciclo de [ciclo formativo], en el que el alumnado tenga que [tarea profesional]. Incluye el contexto de una empresa ficticia, los datos necesarios, lo que se pide y una propuesta de solución para el profesor.
```

Si quieres materiales ya preparados y probados en lugar de partir de cero, en nuestro [Pack de Actividades Educativas](/tienda/producto/actividades-educativas-ia) tienes actividades listas para adaptar a tu grupo.

## 6. Comunicación con las familias

Escribir una circular clara o responder con tacto a un correo delicado lleva tiempo. La IA ayuda mucho con el tono, siempre sin incluir datos sensibles del alumno.

```
Redacta una circular para las familias de [curso] informando de [actividad: salida, cambio de horario, proyecto…]. Datos: [fecha, hora, lugar, coste, qué deben traer]. Tono cercano y claro, máximo 150 palabras, con un apartado final de "Qué tienes que hacer" en forma de lista.
```

```
Tengo que responder a un correo de una familia que se queja de [motivo general, sin datos personales]. Ayúdame a redactar una respuesta profesional, empática y firme que reconozca su preocupación, explique el criterio seguido ([explica tu criterio]) y proponga una tutoría. Máximo 200 palabras.
```

```
Escribe tres versiones de un comentario breve para el boletín de notas sobre un alumno que [descripción general del progreso: ha mejorado en…, necesita reforzar…]. Una versión más formal, otra más cercana y otra muy breve. Sin juicios sobre la persona, solo sobre el trabajo y el aprendizaje.
```

Después, personaliza el texto tú: la familia nota cuando un mensaje es genérico.

## 7. Contenidos y formación propia

La IA también te sirve para preparar temas que no dominas, buscar enfoques nuevos o prepararte para impartir una materia afín.

```
Explícame [concepto] como si yo fuera docente de [asignatura] y tuviera que enseñarlo a alumnos de [curso]. Incluye: los errores de concepto más habituales del alumnado, una analogía útil para explicarlo y una pregunta para comprobar si lo han entendido.
```

```
Busca en la web información actualizada sobre [tema de actualidad relacionado con tu materia] y resume los puntos clave en 10 líneas para usarlo en clase. Cita las fuentes con enlace para que pueda comprobarlas.
```

Con la búsqueda web activada, tanto ChatGPT como Claude pueden citar fuentes. Ábrelas siempre antes de llevar un dato a clase.

Si quieres tener todos estos usos organizados por tarea, en [50 Prompts para Profesores](/tienda/producto/50-prompts-profesores) reunimos prompts probados para programar, evaluar, adaptar y comunicarte con las familias, listos para copiar y personalizar.

## Límites y precauciones: lo que no puedes saltarte

### Datos personales del alumnado y protección de menores

Este es el punto más importante de toda la guía. Los datos de tus alumnos son datos personales de menores en la mayoría de los casos, y su tratamiento está sujeto al RGPD y a la normativa española de protección de datos. Además, muchas administraciones educativas y centros tienen sus propias instrucciones sobre el uso de herramientas digitales.

**Nunca introduzcas en un chatbot de uso general:**
- Nombres, apellidos, fotos o cualquier dato que permita identificar a un alumno
- Informes psicopedagógicos, diagnósticos o información de salud
- Situaciones familiares, de protección o disciplinarias
- Notas asociadas a alumnos identificables
- Trabajos de alumnos sin anonimizar (quita nombre, curso y cualquier referencia personal)

**Antes de usar IA con fines profesionales:**
- Consulta si tu centro o tu Consejería tienen instrucciones sobre herramientas de IA o plataformas autorizadas.
- Usa la IA para preparar materiales y documentos genéricos, no para gestionar información de alumnos concretos.
- Si tu centro dispone de una herramienta con contrato institucional, úsala para lo que tu centro permita.

### Verificar todo lo que la IA produce

Los modelos de IA pueden «alucinar»: inventar datos, fechas, citas, autores o referencias normativas y presentarlos con total seguridad. En educación esto es especialmente delicado porque el error se transmite a todo un grupo.

- Comprueba cifras, fechas y nombres antes de usarlos.
- No te fíes de las referencias a normativa que da la IA: ve siempre al texto oficial (BOE o boletín de tu comunidad).
- Resuelve tú los ejercicios de matemáticas y ciencias antes de repartirlos.
- Revisa que no haya sesgos o estereotipos en ejemplos y problemas.

### La nota y las decisiones son tuyas

Puedes pedir a la IA que te sugiera comentarios de mejora sobre un trabajo anonimizado, pero la calificación, la promoción o cualquier decisión que afecte a un alumno tienen que salir de tu juicio profesional y del proceso de evaluación de tu centro.

## Tus alumnos también usan IA: cómo diseñar tareas a prueba de copia

Es una realidad: muchos alumnos ya usan ChatGPT o similares para hacer deberes. Los detectores de texto generado por IA no son fiables: pueden marcar como IA textos escritos por personas y dejar pasar textos generados. Basar una sanción solo en un detector es arriesgado. Es más útil **rediseñar las tareas** para que copiar no tenga sentido.

### Estrategias que funcionan

1. **Valora el proceso, no solo el producto.** Pide borradores, esquemas previos, diarios de aprendizaje o versiones intermedias. Lo que la IA genera de golpe no tiene historia.
2. **Más trabajo en clase.** Redacciones, problemas y debates en el aula, con tu acompañamiento.
3. **Conecta con lo local y lo personal.** «Entrevista a alguien de tu barrio sobre…», «Analiza el problema de tráfico de la calle del instituto». La IA no conoce tu entorno.
4. **Defensa oral.** Una breve conversación sobre el trabajo entregado revela enseguida si el alumno lo entiende.
5. **Usa la IA como objeto de análisis.** Pide al alumnado que critique una respuesta de la IA: que encuentre errores, que la compare con fuentes, que la mejore.
6. **Normas claras por escrito.** Para cada tarea, indica si la IA está permitida, para qué y cómo deben declararlo.

### Prompts para rediseñar tus tareas

```
Esta es una tarea que suelo mandar en [curso] de [asignatura]: [describe la tarea]. Un alumno podría resolverla entera con ChatGPT en dos minutos. Propón tres formas de rediseñarla para que el alumnado tenga que pensar, investigar o crear por sí mismo, manteniendo el mismo objetivo de aprendizaje.
```

```
Genera una respuesta deliberadamente imperfecta de una IA a la pregunta "[pregunta de tu materia]", con 3 errores de contenido y 1 dato inventado. Después dame la lista de errores para que yo la tenga como solucionario. La usaré en clase para que el alumnado detecte los fallos.
```

```
Redacta unas normas de uso de la IA para mi asignatura de [asignatura] en [curso], en lenguaje claro para alumnos de [edad] años. Distingue entre usos permitidos (por ejemplo, pedir explicaciones o generar preguntas de repaso), usos permitidos si se declaran y usos no permitidos. Incluye un ejemplo de cómo declarar el uso de IA en un trabajo.
```

Para profundizar en cómo integrar la IA en el aula con criterio (normas de clase, actividades con IA, evaluación y alfabetización digital del alumnado), tienes nuestra [Guía: IA en el Aula](/tienda/producto/guia-ia-aula).

También puedes compartir con tus alumnos mayores nuestra guía de [prompts para estudiantes](/blog/prompts-para-estudiantes-2026), pensada para estudiar con IA sin copiar.

## Plan para empezar esta semana

Si nunca has usado IA para preparar clase, no intentes cambiarlo todo de golpe:

1. **Día 1:** configura la privacidad y las instrucciones personalizadas.
2. **Día 2:** pide a la IA que revise una rúbrica que ya tengas y mejora sus descriptores.
3. **Día 3:** crea con ella una versión de apoyo y otra de ampliación de una actividad que vayas a usar.
4. **Día 4:** redacta la próxima circular a familias con su ayuda.
5. **Día 5:** apunta cuánto tiempo has ahorrado y en qué tareas ha fallado. Eso te dirá dónde merece la pena seguir.

¿Quieres una base para empezar? Al suscribirte a nuestra newsletter recibes el [kit de inicio gratis](/kit-gratis), con una guía rápida de prompts y 25 prompts listos para usar. Y si buscas más ideas generales para tu día a día, revisa nuestra selección de los [mejores prompts para ChatGPT](/blog/mejores-prompts-chatgpt-2026).

## Preguntas frecuentes

### ¿Es legal que un profesor use ChatGPT para preparar clases?

Sí, usar IA para preparar materiales genéricos, actividades o borradores de documentos es una herramienta más de trabajo. Lo que debes cuidar es no introducir datos personales del alumnado y seguir las instrucciones que tenga tu centro o tu administración educativa sobre herramientas digitales.

### ¿Puedo subir trabajos de mis alumnos a ChatGPT para corregirlos?

Solo si están completamente anonimizados (sin nombre, curso ni datos que permitan identificar al alumno) y tu centro no lo prohíbe. Aun así, úsalo para obtener sugerencias de retroalimentación: la calificación la decides tú con tus criterios de evaluación.

### ¿La IA conoce el currículo LOMLOE de mi comunidad?

Conoce el marco general, pero puede mezclar comunidades, cursos o incluso usar términos de la ley anterior. Lo más fiable es pegar en el chat los criterios de evaluación, competencias y saberes básicos oficiales de tu decreto y pedirle que trabaje solo con ellos.

### ¿Qué hago si sospecho que un alumno ha entregado un trabajo hecho con IA?

No te bases solo en un detector automático, porque no son fiables. Habla con el alumno sobre su trabajo, pídele que explique su proceso o que amplíe algún punto en clase. A medio plazo, lo más eficaz es diseñar tareas que valoren el proceso y tener normas claras sobre qué uso de la IA está permitido.

### ¿Es mejor ChatGPT o Claude para docentes?

Los dos sirven para preparar clases. ChatGPT genera imágenes, lo que viene bien para materiales visuales; Claude admite documentos muy largos incluso en el plan gratuito, útil para trabajar con currículos o programaciones completas. Lo más práctico es probar los dos gratis con tus tareas reales.

### ¿Necesito pagar para usar la IA en el aula?

No para empezar. Los planes gratuitos de ChatGPT y Claude bastan para preparar materiales. Si lo usas a diario y te quedas sin mensajes, entonces valora un plan de pago.
