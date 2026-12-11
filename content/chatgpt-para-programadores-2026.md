# ChatGPT para Programadores: Guía Práctica y Prompts 2026

**Última actualización:** Diciembre 2026

**ChatGPT para programadores es útil en dos niveles.** En el chat, te ayuda a depurar errores, revisar código, escribir tests, documentar y entender código ajeno. Con **Codex**, el agente de programación de OpenAI incluido en los planes de pago, puede además trabajar sobre tu proyecto y encargarse de tareas completas. Lo que no hace es pensar por ti: el código que genera hay que leerlo, probarlo y entenderlo antes de llevarlo a producción.

En esta guía tienes qué plan conviene en diciembre de 2026, cómo pedirle las cosas para que acierte, **prompts listos para copiar** para cada tarea del día a día (con ejemplos de código reales) y una comparación honesta de cuándo te conviene ChatGPT con Codex y cuándo Claude con Claude Code.

## Qué ha cambiado en 2026

Si llevas tiempo sin mirar, hay tres cambios importantes:

- **GPT-6 es el modelo del chat** desde octubre de 2026: GPT-6 Sol en Plus, Pro, Business y Enterprise, y GPT-6 Luna en Free y Go. En Plus también puedes elegir GPT-6.2 Sol y GPT-6 Astra, el modelo más capaz de OpenAI. GPT-4 y GPT-4o ya no forman parte de la oferta.
- **La programación ha pasado del chat a los agentes.** Además de copiar y pegar fragmentos en una conversación, ahora puedes usar agentes como Codex (OpenAI) o Claude Code (Anthropic) que leen tu proyecto y hacen cambios en varios archivos.
- **La búsqueda web está incluida en todos los planes**, así que ChatGPT puede consultar documentación reciente de una librería en lugar de depender solo de lo que aprendió en su entrenamiento.

## Qué plan de ChatGPT necesitas para programar

| Plan | Precio | Para programar |
|------|--------|----------------|
| **Gratis** | 0 $ | GPT-6 Luna, contexto de 27K tokens en modo Instant y Codex con límites. Vale para dudas puntuales. |
| **Go** | 8 $/mes | Más uso, subida de archivos y Codex limitado. Contexto de 54K (Instant) y 256K tokens (razonamiento). |
| **Plus** | 20 $/mes | GPT-6 Sol, GPT-6 Astra y GPT-6.2 Sol, Codex incluido y contexto de hasta 256K tokens en modo razonamiento. |
| **Pro** | 100, 200 o 500 $/mes | Más uso de Codex y de modelos en cada nivel; hasta 400K tokens en modo razonamiento. Pro 100 está pensado para uso intensivo de Codex. |
| **Business** | Por usuario y mes | Para equipos; sin entrenamiento con tus datos por defecto. |

*Precios oficiales en dólares a diciembre de 2026. Tienes el detalle completo en nuestra [comparativa ChatGPT vs Claude](/blog/chatgpt-vs-claude-comparativa-2026).*

**Recomendación:** si programas a diario, **Plus** es el punto de partida razonable: tienes los mejores modelos en el chat y Codex incluido. Pro solo compensa si Codex se te queda corto de forma habitual.

**Un aviso sobre el código de tu empresa:** en los planes personales OpenAI puede usar tus conversaciones para entrenar salvo que lo desactives en *Configuración > Controles de datos > Mejorar el modelo para todos*. Si trabajas con código privado de un cliente o de tu empresa, desactívalo o usa un plan Business o Enterprise, y nunca pegues claves, tokens ni contraseñas.

## Cómo pedirle código a ChatGPT para que acierte

La mayoría de respuestas malas vienen de preguntas sin contexto. Antes de cualquier prompt, ten en cuenta:

1. **Di el entorno:** lenguaje y versión, framework, librerías y versiones relevantes, sistema operativo si importa.
2. **Pega el error completo**, no un resumen. La traza entera suele contener la pista clave.
3. **Explica qué esperabas y qué ocurre.** "No funciona" no da información.
4. **Pega solo el código relevante**, pero completo: la función entera, no tres líneas sueltas.
5. **Pide explicación además de solución.** Así detectas si la IA ha entendido el problema o está adivinando.
6. **Pide que no invente:** si una función o una opción no existe en tu versión, que lo diga.

Puedes fijar esto como instrucción permanente en la personalización de ChatGPT:

```
Cuando te pida ayuda con código:
- Responde en español de España, pero deja el código, los nombres de variables y los comentarios técnicos en inglés.
- Si te falta información (versión, entorno, error completo), pregúntamela antes de responder.
- Si no estás seguro de que una función, método u opción exista en la versión que uso, dilo claramente.
- Da primero la solución mínima y después, aparte, las mejoras opcionales.
- No reescribas partes del código que no te he pedido cambiar.
```

## 1. Depuración de errores

### Prompt de depuración con contexto

```
Actúa como desarrollador sénior especializado en [LENGUAJE/FRAMEWORK, con versión].
Este código debería [COMPORTAMIENTO ESPERADO], pero [COMPORTAMIENTO ACTUAL].

Código:
[PEGA EL CÓDIGO]

Error o salida completa:
[PEGA EL ERROR]

1. Identifica la causa raíz (no solo el síntoma).
2. Explica por qué ocurre.
3. Dame la corrección mínima.
4. Dime cómo podría haberlo detectado antes (test, linter, tipo).
```

### Ejemplo real: el argumento mutable por defecto en Python

Un clásico que ChatGPT detecta bien si le das el código y el comportamiento observado:

```python
def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags

print(add_tag("a"))  # ['a']
print(add_tag("b"))  # ['a', 'b']  <- esperabas ['b']
```

La causa: el valor por defecto `[]` se crea una sola vez, cuando se define la función, y se comparte entre llamadas. La corrección habitual:

```python
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
```

Lo interesante no es la solución (la encuentras en cualquier foro), sino pedirle el punto 4 del prompt: te dirá que linters como Pylint o Ruff avisan de este patrón.

### Ejemplo real: `await` dentro de `forEach` en JavaScript

```javascript
// Problema: forEach no espera a las promesas
async function saveAll(items) {
  items.forEach(async (item) => {
    await save(item);
  });
  console.log("Guardado"); // se imprime antes de terminar
}

// Solución en paralelo
async function saveAll(items) {
  await Promise.all(items.map((item) => save(item)));
  console.log("Guardado");
}
```

Si el orden importa o el servicio no admite muchas peticiones a la vez, pídele la versión secuencial con `for...of`. Es un buen ejemplo de por qué conviene explicar el contexto: la respuesta correcta depende de él.

### Rendimiento

```
Analiza este código buscando problemas de rendimiento.
Contexto: se ejecuta [FRECUENCIA] con aproximadamente [VOLUMEN] de datos.

[CÓDIGO]

Identifica:
1. Cuellos de botella y complejidad aproximada (O(n), O(n²)...).
2. Consultas a base de datos dentro de bucles (problema N+1).
3. Trabajo repetido que se podría cachear.
4. Propuesta optimizada, explicando qué gano y qué pierdo (legibilidad, memoria).
No optimices lo que no sea un problema real con este volumen.
```

## 2. Revisión de código

```
Actúa como revisor sénior en un pull request. Revisa este código de [LENGUAJE]:

[CÓDIGO o DIFF]

Evalúa, por orden de importancia:
1. Bugs y casos límite no controlados (nulos, listas vacías, errores de red).
2. Problemas de seguridad (inyección, validación de entrada, secretos en el código).
3. Legibilidad y nombres.
4. Duplicación y oportunidades de simplificar.
Formato: tabla con Problema | Gravedad (alta/media/baja) | Línea | Sugerencia.
No comentes cuestiones de estilo que resolvería un formateador automático.
```

Un ejemplo de lo que debería encontrar en una revisión de seguridad:

```python
# Vulnerable a inyección SQL
cursor.execute(f"SELECT * FROM users WHERE email = '{email}'")

# Correcto: consulta parametrizada (sqlite3 usa ? como marcador)
cursor.execute("SELECT * FROM users WHERE email = ?", (email,))
```

El marcador cambia según el conector (`?` en sqlite3, `%s` en psycopg o mysql-connector). Si ChatGPT te da uno, comprueba que es el de tu librería: es justo el tipo de detalle en el que se puede equivocar.

## 3. Tests

```
Genera tests unitarios con [pytest / Jest / Vitest / JUnit] para esta función:

[CÓDIGO]

Cubre:
1. El caso normal.
2. Casos límite (vacío, nulo, valores extremos).
3. Errores esperados (qué excepción y cuándo).
4. Entradas inválidas.
Usa el patrón Arrange-Act-Assert. Usa mocks solo para dependencias externas (red, base de datos, reloj).
Si la función es difícil de probar, dime qué cambiarías en su diseño.
```

Ejemplo de resultado razonable con pytest para una función sencilla:

```python
import pytest
from pricing import apply_discount

def test_applies_percentage_discount():
    assert apply_discount(100.0, 20) == 80.0

def test_zero_discount_returns_same_price():
    assert apply_discount(50.0, 0) == 50.0

@pytest.mark.parametrize("pct", [-5, 101])
def test_invalid_percentage_raises(pct):
    with pytest.raises(ValueError):
        apply_discount(100.0, pct)
```

Revisa siempre que los tests prueban lo que dicen probar. Un fallo típico de cualquier IA es escribir tests que pasan porque reproducen el mismo error que el código.

## 4. Documentación

### Documentar funciones

```
Escribe la documentación de este código en formato [JSDoc / docstring de Google / docstring NumPy]:

[CÓDIGO]

Incluye: qué hace, parámetros con tipos, valor de retorno, excepciones y un ejemplo de uso.
No describas lo obvio línea a línea; explica el porqué de las decisiones no evidentes.
```

### README de un proyecto

```
Escribe un README.md para este proyecto:
- Nombre: [NOMBRE]
- Qué hace y para quién: [DESCRIPCIÓN]
- Stack: [TECNOLOGÍAS Y VERSIONES]
- Estructura de carpetas: [PEGA EL ÁRBOL]
- Comandos que uso: [instalar, ejecutar, test]
Secciones: descripción, requisitos, instalación, configuración (variables de entorno sin valores reales), uso con ejemplos, tests y licencia.
Si te falta algún dato, deja un marcador [PENDIENTE].
```

## 5. Arquitectura y refactorización

### Diseño de un sistema

```
Ayúdame a diseñar la arquitectura de [SISTEMA].
Requisitos: [usuarios aproximados, tipo de carga, latencia aceptable, presupuesto, tamaño del equipo]
Antes de proponer nada, hazme las preguntas que necesites.
Después, dame:
1. Una propuesta sencilla que funcione hoy y cómo escalaría después.
2. Componentes principales y responsabilidades.
3. Base de datos recomendada y por qué.
4. Principales puntos de fallo y cómo mitigarlos.
5. Qué NO haría todavía (para evitar sobreingeniería).
```

El punto 5 es importante: si no lo pides, los modelos tienden a proponer microservicios, colas y cachés para proyectos que caben en un solo servidor.

### Refactorizar sin romper

```
Refactoriza este código para mejorar su legibilidad y separar responsabilidades, sin cambiar su comportamiento:

[CÓDIGO]

- Hazlo en pasos pequeños y explica cada uno.
- Indica qué tests debería tener antes de aplicar el cambio para asegurarme de que no rompo nada.
- No cambies la interfaz pública salvo que te lo pida.
```

### Entender código ajeno

```
Explica este código como si se lo explicaras a alguien que se acaba de unir al equipo:

[CÓDIGO]

1. Qué hace en general y dónde encaja.
2. Las partes complicadas, paso a paso.
3. Por qué podría estar escrito así (y si hay una forma más clara).
4. Qué riesgos ves si tuviera que modificarlo.
```

## 6. Tareas rápidas que ahorran mucho tiempo

Algunos usos pequeños que se acumulan a lo largo de la semana:

- **Expresiones regulares:** "Escribe una regex que valide [formato] y explícala parte por parte, con 5 ejemplos que pasan y 5 que no".
- **Consultas SQL:** pega el esquema de tus tablas y describe en lenguaje natural lo que necesitas.
- **Mensajes de commit:** pega el diff y pide un mensaje siguiendo la convención que uses.
- **Conversión entre lenguajes o formatos:** de JSON a tipos de TypeScript, de un script de Bash a Python, de CSV a una consulta de inserción.
- **Comandos de terminal:** "¿Cómo busco en git qué commit introdujo esta línea?" (la respuesta es `git log -S` o `git blame`, y te explicará la diferencia).

```
Este es el esquema de mis tablas:
[PEGA EL CREATE TABLE]
Escribe una consulta SQL para [OBJETIVO] en [PostgreSQL / MySQL / SQLite].
Explica cada parte y avísame si necesito algún índice para que sea rápida con muchos registros.
```

## Codex: el agente de programación de OpenAI

El chat es ideal para preguntas y fragmentos. Cuando la tarea implica varios archivos (añadir una funcionalidad, migrar una dependencia, arreglar un fallo que atraviesa el proyecto), copiar y pegar se vuelve lento. Para eso está **Codex**:

- Uso limitado en los planes Free y Go, incluido en Plus y ampliado en Pro.
- Disponible en varios entornos de desarrollo.
- Trabaja sobre el proyecto en lugar de sobre un fragmento suelto.

**Cómo pedirle tareas a un agente (sirve para Codex y para Claude Code):**

```
Tarea: [QUÉ QUIERES CONSEGUIR, en una frase]
Contexto: [dónde está el código relevante, convenciones del proyecto]
Criterios de aceptación:
- [Comportamiento 1]
- [Comportamiento 2]
- Los tests existentes siguen pasando y añades tests para lo nuevo.
Restricciones: no cambies [X], no añadas dependencias nuevas sin preguntar.
Antes de empezar, explícame tu plan en pocos pasos.
```

Trata el resultado como el pull request de un compañero: revisa el diff completo, ejecuta los tests y no aceptes cambios que no entiendas.

## ¿ChatGPT/Codex o Claude/Claude Code?

Es la pregunta que más se hacen los programadores en 2026. Los dos son herramientas de primer nivel y la respuesta depende de cómo trabajas:

| Criterio | ChatGPT + Codex | Claude + Claude Code |
|----------|-----------------|----------------------|
| **Agente de programación** | Codex: limitado en Free/Go, incluido en Plus | Claude Code: desde el plan Pro (no en el gratuito) |
| **Dónde trabaja el agente** | Varios entornos de desarrollo | Terminal, editor o app de escritorio; lee el proyecto, edita archivos y ejecuta comandos |
| **Contexto en la app** | De 27K (Free) a 400K tokens (Pro, razonamiento) | Hasta 1M tokens, según el modelo, en todos los planes |
| **Modelos para código** | GPT-6 Sol, GPT-6.2 Sol, GPT-6 Astra | Opus 5.5 (programación agéntica), Fable 5.2 (tareas técnicas más exigentes) |
| **Precio de entrada con agente** | Plus, 20 $/mes | Pro, 20 $/mes (17 $/mes con pago anual) |
| **Extras en el mismo plan** | Imágenes, voz, GPT personalizados | Proyectos, Research, Claude in Chrome |

**Te conviene ChatGPT con Codex si:**
- Ya pagas Plus y quieres programación, imágenes y voz en un solo plan.
- Programas de forma ocasional o mezclas el código con otras tareas.
- Quieres empezar gratis o con Go probando un agente con límites.

**Te conviene Claude con Claude Code si:**
- Programas a diario y trabajas con **repositorios grandes**, donde la ventana de contexto de hasta 1M tokens marca la diferencia.
- Haces muchas refactorizaciones, revisiones de código o tareas que tocan muchos archivos.
- Prefieres trabajar desde la terminal con un agente que ejecuta comandos y tests.

Si te decantas por Claude, tienes un paso a paso completo en nuestro [tutorial de Claude para programación](/blog/claude-programacion-tutorial-2026). Y si tu presupuesto es cero, en [mejores herramientas de IA gratis](/blog/mejores-herramientas-ia-gratis-2026) repasamos las opciones gratuitas.

Los rankings de benchmarks cambian cada pocas semanas y muchos datos los publican los propios fabricantes. Lo más fiable es probar los dos con tu propio código durante una o dos semanas.

## Buenas prácticas y límites

- **Revisa todo lo que generes.** El código puede compilar y ser incorrecto, inseguro o lento.
- **Desconfía de APIs que no conoces.** Las IA a veces inventan funciones u opciones que suenan plausibles. Comprueba en la documentación oficial (o pídele que busque en la web y cite la fuente).
- **Cuidado con las dependencias.** Si te sugiere instalar un paquete que no conoces, verifica que existe, que es el oficial y que está mantenido antes de instalarlo.
- **No pegues secretos.** Ni claves de API, ni tokens, ni datos personales de usuarios.
- **Licencias:** si el código va a un producto comercial, revisa la política de tu empresa sobre código generado con IA.
- **Sigue aprendiendo.** Pide explicaciones, no solo soluciones. Si dejas de entender tu propio código, tienes un problema mayor que el bug.

## Prompts listos para tu día a día

Si quieres tener a mano una colección ordenada en lugar de reescribir los prompts cada vez:

- Suscríbete y descarga el [kit de inicio gratis](/kit-gratis), con una guía rápida de prompts y 25 prompts para copiar.
- Si estás empezando con ChatGPT, [50 Prompts ChatGPT Básicos](/tienda/producto/50-prompts-chatgpt-basicos) (19 €) cubre las tareas más habituales.
- Para una biblioteca más amplia, el [Bundle Premium 150 Prompts](/tienda/producto/150-prompts-premium) (47 €) reúne plantillas organizadas por categoría.

## Preguntas frecuentes

### ¿ChatGPT gratis sirve para programar?

Para dudas puntuales, sí: el plan gratuito incluye GPT-6 Luna, búsqueda web y Codex con límites. Su principal limitación es el contexto (27K tokens en modo Instant), que se queda corto para archivos grandes o conversaciones largas. Si programas a diario, Plus (20 $/mes) es bastante más cómodo.

### ¿Qué es Codex y en qué se diferencia del chat de ChatGPT?

Codex es el agente de programación de OpenAI. Mientras que en el chat pegas fragmentos y copias respuestas, Codex trabaja sobre el proyecto y puede encargarse de tareas que afectan a varios archivos. Tiene uso limitado en Free y Go, está incluido en Plus y ampliado en Pro.

### ¿Es mejor ChatGPT o Claude para programar?

Depende del uso. ChatGPT con Codex encaja si ya pagas Plus y quieres un plan todoterreno con imágenes y voz. Claude con Claude Code encaja si programas a diario con proyectos grandes, gracias a su contexto de hasta 1M tokens y a un agente que trabaja en la terminal. Ambos cuestan 20 $/mes en su plan de entrada con agente.

### ¿Puedo pegar el código de mi empresa en ChatGPT?

Consulta antes la política de tu empresa. En los planes personales, OpenAI puede usar tus conversaciones para entrenar salvo que lo desactives en los controles de datos. Los planes Business y Enterprise no entrenan con tus datos por defecto. Nunca pegues claves, tokens ni datos personales.

### ¿ChatGPT puede inventarse funciones que no existen?

Sí, puede ocurrir con cualquier modelo. Para reducirlo, indica la versión exacta de la librería, pídele que diga si no está seguro y activa la búsqueda web para que consulte la documentación actual. Verifica siempre en la documentación oficial antes de dar por buena una API que no conoces.

### ¿Va a sustituir ChatGPT a los programadores?

Cambia el trabajo más que eliminarlo: se dedica menos tiempo a escribir código repetitivo y más a definir bien las tareas, revisar, probar y tomar decisiones de diseño. Quien sabe programar y además usa bien estas herramientas es quien más partido les saca.
