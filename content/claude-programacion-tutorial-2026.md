# Claude para Programar: Tutorial Paso a Paso (2026)

**Última actualización:** Diciembre 2026

Claude se ha convertido en una de las herramientas de IA más usadas por programadores. La diferencia respecto a hace un año es grande: ya no se trata solo de pegar código en un chat y esperar una respuesta. Con **Claude Code**, el agente de programación de Anthropic, Claude puede leer tu proyecto, editar archivos y ejecutar comandos en tu terminal, siempre bajo tu supervisión.

En este tutorial aprenderás a usar **Claude para programar** de forma práctica: qué plan y qué modelo elegir, cuándo usar el chat, Claude Code o la API, un flujo de trabajo completo (explicar, generar, depurar, probar, refactorizar y revisar) y los límites que conviene tener claros para no meter errores ni filtrar datos sensibles.

Si es la primera vez que usas Claude, empieza por nuestro [tutorial de Claude en español](/blog/tutorial-claude-espanol-guia-completa-2026), donde explicamos la cuenta, la interfaz y las funciones básicas.

## Por qué Claude encaja bien en programación

Antes de entrar en materia, estas son las razones prácticas por las que muchos desarrolladores lo usan a diario:

- **Contexto amplio:** según el modelo, Claude trabaja con una ventana de contexto de hasta 1 millón de tokens en todos los planes. Eso permite meter muchos archivos, logs largos o documentación técnica en una misma conversación.
- **Agente de programación incluido desde Pro:** Claude Code viene en el plan Pro (20 $/mes) y superiores, sin coste adicional de suscripción.
- **Explicaciones estructuradas:** suele razonar paso a paso y justificar sus decisiones, algo muy útil cuando revisas código ajeno o aprendes un lenguaje nuevo.
- **Búsqueda web en todos los planes:** puede consultar documentación actualizada de una librería y citar la fuente, en lugar de depender solo de lo que aprendió durante su entrenamiento.

Nada de esto significa que el código que genera sea siempre correcto. Más adelante verás cómo verificarlo.

## Paso 1: Elige plan y modelo

### Planes de Claude para programadores

| Plan | Precio | Qué te da para programar |
|------|--------|--------------------------|
| **Free** | 0 $ | Sonnet 5.5 y Haiku en el chat, búsqueda web, Artifacts. Límites cada 5 horas y semanales. **Sin Claude Code** |
| **Pro** | 20 $/mes (17 $/mes anual) | Más uso, Opus 5.5, **Claude Code**, Proyectos, Research. Fable con créditos de uso |
| **Max** | 100 $/mes | 5 veces el uso de Pro, Fable incluido (hasta el 50 % del límite semanal), 100 $/mes en créditos de API |
| **Ultra** | 200 $/mes | El plan individual con más uso |
| **Team** | Desde 25 $/usuario/mes (20 $ anual) | Para equipos de 2 a 150 personas, SSO y sin entrenamiento con tus datos por defecto |
| **Enterprise** | 20 $/asiento/mes + uso a precio de API | Fable incluido, SCIM, auditoría y controles de retención |

*Precios en dólares según la página oficial. En España el importe se muestra en euros y puede variar por el IVA.*

**Recomendación rápida:**
- **Estás aprendiendo o programas de vez en cuando:** el plan gratuito basta para explicar código, generar funciones y depurar errores en el chat.
- **Programas a diario:** Pro es el punto de entrada lógico, porque incluye Claude Code.
- **Usas Claude Code muchas horas al día o en proyectos grandes:** valora Max o Ultra si te quedas sin uso con frecuencia.
- **Trabajas con código de empresa:** Team o Enterprise, por la política de datos (lo vemos en el apartado de seguridad).

### Qué modelo usar

Anthropic ofrece cuatro modelos actuales. No hace falta usar siempre el más potente:

| Modelo | Cuándo usarlo en programación |
|--------|-------------------------------|
| **Haiku 5.5** | Tareas pequeñas y rápidas: regex, conversiones de formato, explicaciones cortas. También es el más económico en la API |
| **Sonnet 5.5** | El modelo de uso diario: generar funciones, depurar, escribir tests. Disponible también gratis |
| **Opus 5.5** | Recomendado por Anthropic para programación agéntica: tareas largas con Claude Code, refactorizaciones, cambios en varios archivos |
| **Fable 5.2** | El más capaz para trabajo técnico exigente: problemas difíciles de arquitectura o depuración. Incluido en Max, Team premium y Enterprise; en Pro, con créditos |

Una regla práctica: empieza con Sonnet o Opus y sube a Fable solo cuando el problema lo justifique, porque consume más de tu límite.

## Paso 2: Chat, Claude Code o API

Hay tres formas de usar Claude para programar y cada una sirve para algo distinto.

### Claude en el chat (claude.ai, escritorio y móvil)

Es la forma más sencilla: abres una conversación, pegas código o subes archivos y preguntas.

**Ideal para:**
- Entender un fragmento de código o un mensaje de error
- Generar funciones o scripts sueltos
- Diseñar la arquitectura de algo nuevo antes de escribir una línea
- Aprender un lenguaje o framework

**Truco:** si trabajas a menudo en el mismo proyecto, crea un **Proyecto** (desde Pro) y sube allí la documentación, el esquema de la base de datos o las convenciones de código. Así no tienes que pegarlas en cada conversación.

### Claude Code (el agente en tu terminal o editor)

Claude Code trabaja directamente sobre tu repositorio: en la terminal, en tu editor o en la app de escritorio. Puede leer los archivos del proyecto, proponer y aplicar cambios y ejecutar comandos como los tests o el linter.

**Ideal para:**
- Cambios que afectan a varios archivos
- Implementar una funcionalidad completa siguiendo las convenciones del proyecto
- Ejecutar tests, ver qué falla y corregirlo en bucle
- Migraciones y refactorizaciones grandes

**Cómo empezar:**
1. Necesitas un plan Pro o superior.
2. Instálalo siguiendo las instrucciones de la documentación oficial de Claude Code (cambian con cada versión, así que consúltalas allí).
3. Abre una terminal en la carpeta de tu proyecto, inicia Claude Code e inicia sesión con tu cuenta.
4. Empieza pidiendo algo de solo lectura para ver cómo trabaja:

```
Lee este repositorio y explícame su estructura: qué hace cada carpeta, cuál es el punto de entrada y cómo se ejecutan los tests. No modifiques nada.
```

**Consejo clave:** Claude Code puede leer un archivo `CLAUDE.md` en la raíz del proyecto con instrucciones permanentes: cómo se ejecutan los tests, qué estilo de código seguir, qué carpetas no tocar. Dedica diez minutos a escribirlo y te ahorrarás repetir lo mismo en cada sesión.

### La API de Claude

La API sirve para **integrar Claude en tus propias aplicaciones**: un chatbot, un clasificador de incidencias, un generador de descripciones de producto. Se paga por uso y es independiente de la suscripción de la app.

Un ejemplo mínimo con el SDK oficial de Python (`pip install anthropic`):

```python
import os
import anthropic

# El cliente lee la clave de la variable de entorno ANTHROPIC_API_KEY
client = anthropic.Anthropic()

respuesta = client.messages.create(
    model=os.environ["CLAUDE_MODEL"],  # identificador del modelo según la documentación oficial
    max_tokens=1024,
    messages=[
        {"role": "user", "content": "Explica en tres frases qué es una inyección SQL."}
    ],
)

print(respuesta.content[0].text)
```

Fíjate en dos detalles: la clave de API nunca va escrita en el código (se lee del entorno) y el identificador del modelo se configura aparte, porque cambia cuando salen versiones nuevas. Consulta siempre los identificadores y precios vigentes en la documentación oficial de Anthropic.

### ¿Cuál elegir?

| Necesitas... | Usa |
|--------------|-----|
| Entender un error o un fragmento de código | Chat |
| Generar una función o un script suelto | Chat |
| Cambiar varios archivos de un repositorio | Claude Code |
| Que ejecute los tests y corrija lo que falle | Claude Code |
| Meter IA dentro de tu producto | API |

## Paso 3: Flujo de trabajo para programar con Claude

Este es un flujo que funciona tanto en el chat como en Claude Code. Los prompts están pensados para copiarlos y adaptarlos.

### 3.1 Explicar código que no conoces

Heredas un proyecto o encuentras una función que nadie entiende. Antes de tocar nada, pide una explicación:

```
Explícame qué hace este código paso a paso. Indica:
1. El propósito general en una frase
2. Qué recibe y qué devuelve
3. Los casos límite que maneja (y los que no)
4. Cualquier parte que te parezca frágil o sospechosa

[pega el código]
```

En Claude Code puedes ir más allá: "Explícame cómo fluye una petición desde que llega al endpoint /api/pedidos hasta que se guarda en la base de datos". El agente buscará los archivos implicados por sí mismo.

### 3.2 Generar código nuevo

Cuanto más concreto seas, mejor será el resultado. Compara:

```
Haz una función que valide emails.
```

```
Escribe una función en Python 3.12 llamada es_email_valido(texto: str) -> bool.
- Debe aceptar direcciones con "+" y subdominios (ana+news@correo.empresa.es)
- Debe rechazar espacios, dos arrobas o dominios sin punto
- Sin dependencias externas
- Incluye docstring y tipado
- Después, explica las limitaciones de validar emails con expresiones regulares
```

Un resultado razonable sería algo así:

```python
import re

_PATRON_EMAIL = re.compile(r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$")


def es_email_valido(texto: str) -> bool:
    """Devuelve True si el texto tiene formato de email razonable.

    No comprueba que el buzón exista: para eso hay que enviar un correo de verificación.
    """
    return bool(_PATRON_EMAIL.fullmatch(texto.strip()))
```

La explicación final que pides es importante: un buen asistente te dirá que ninguna regex valida al 100 % todos los emails posibles y que la verificación real es enviar un correo.

### 3.3 Depurar errores

Para depurar, Claude necesita tres cosas: el código, el error completo y el contexto (qué esperabas y qué ha pasado).

```
Tengo este error en Python 3.12:

AttributeError: 'NoneType' object has no attribute 'strip'

Ocurre al enviar el formulario con el campo "nombre" vacío.

Código:
[pega la función]

Traza completa:
[pega el traceback]

Dime la causa, la corrección mínima y cómo evitar este tipo de error en el resto del código.
```

En este caso típico, la causa suele ser que el valor llega como `None` en lugar de cadena vacía. La corrección mínima:

```python
def limpiar_nombre(nombre: str | None) -> str:
    # Si el campo llega vacío como None, lo tratamos como cadena vacía
    return (nombre or "").strip()
```

En Claude Code, el flujo es aún más directo: le pides que reproduzca el error ejecutando el test o el script, que encuentre la causa y que proponga la corrección antes de aplicarla.

### 3.4 Escribir tests

Los tests son uno de los mejores usos de Claude, porque además te obligan a verificar lo que ha generado.

```
Escribe tests con pytest para la función es_email_valido.
Cubre: emails válidos normales, con "+", con subdominios, y casos inválidos (vacío, sin arroba, dos arrobas, espacios, dominio sin punto).
Usa pytest.mark.parametrize. No uses mocks.
```

```python
import pytest

from validacion import es_email_valido


@pytest.mark.parametrize("email", [
    "ana@ejemplo.es",
    "ana+news@ejemplo.es",
    "luis@correo.empresa.es",
])
def test_emails_validos(email):
    assert es_email_valido(email)


@pytest.mark.parametrize("email", [
    "",
    "anaejemplo.es",
    "ana@@ejemplo.es",
    "ana @ejemplo.es",
    "ana@ejemplo",
])
def test_emails_invalidos(email):
    assert not es_email_valido(email)
```

**Ejecuta siempre los tests.** Si Claude escribe a la vez el código y los tests, ambos pueden compartir el mismo malentendido. Revisa que los casos de prueba reflejan lo que tú quieres, no solo lo que hace el código.

### 3.5 Refactorizar

Para refactorizar, define el objetivo y las restricciones:

```
Refactoriza esta función para que sea más legible.
Restricciones:
- El comportamiento debe ser idéntico (los tests actuales deben seguir pasando)
- No cambies la firma pública
- Elimina la duplicación entre las ramas del if
- Explica cada cambio en una lista breve

[pega el código]
```

Un ejemplo sencillo del tipo de cambio que buscas, en JavaScript:

```javascript
// Antes
function precioFinal(precio, tipo) {
  if (tipo === "socio") {
    return Math.round(precio * 0.9 * 100) / 100;
  } else if (tipo === "vip") {
    return Math.round(precio * 0.8 * 100) / 100;
  }
  return Math.round(precio * 100) / 100;
}

// Después
const DESCUENTOS = { socio: 0.1, vip: 0.2 };

function precioFinal(precio, tipo) {
  const descuento = DESCUENTOS[tipo] ?? 0;
  return Math.round(precio * (1 - descuento) * 100) / 100;
}
```

En Claude Code, pídele que ejecute los tests antes y después del cambio. Si no hay tests, que los escriba primero. Es la forma más segura de refactorizar con IA.

### 3.6 Revisar código

Claude es un buen revisor para una primera pasada, antes de pedir la revisión a un compañero:

```
Revisa este código como un desarrollador sénior. Busca:
1. Errores de lógica y casos límite sin cubrir
2. Problemas de seguridad (inyecciones, validación de entradas, secretos expuestos)
3. Problemas de rendimiento evidentes
4. Legibilidad y nombres

Clasifica cada hallazgo como Crítico, Alto, Medio o Bajo, indica la línea y propone la corrección.
No me des cumplidos: solo hallazgos concretos.

[pega el código o el diff]
```

Con Claude Code puedes pedirle que revise los cambios pendientes de tu rama ("revisa el diff respecto a main"), lo que es muy cómodo antes de abrir una pull request.

## Paso 4: Buenas prácticas de prompts para código

Estas reglas marcan la diferencia entre respuestas genéricas y código que puedes usar:

1. **Indica versión y entorno.** "Python 3.12", "Node 24", "Next.js con App Router", "PostgreSQL". Así evitas APIs obsoletas.
2. **Pega el error completo**, no un resumen. La traza dice dónde mirar.
3. **Define qué no debe cambiar.** "No toques la firma pública", "no añadas dependencias", "mantén el estilo del archivo".
4. **Pide un plan antes del código** en tareas grandes: "Primero propón un plan en pasos; no escribas código hasta que lo apruebe". En Claude Code esto evita cambios en archivos que no esperabas.
5. **Trabaja en pasos pequeños.** Mejor cinco peticiones concretas que una gigante: modelo de datos, lógica, errores, tests, optimización.
6. **Da ejemplos de tu propio código** para que imite tus convenciones: "Sigue el mismo patrón que este componente".
7. **Pide que explique sus decisiones** y alternativas descartadas. Si no sabe justificar una elección, desconfía.
8. **Pídele que diga cuándo no está seguro.** "Si no conoces la API de esta librería, dilo y busca la documentación".

Un prompt plantilla que combina casi todo:

```
Contexto: proyecto [tipo de proyecto] en [lenguaje y versión], con [framework] y [base de datos].
Tarea: [qué quieres conseguir].
Restricciones: [qué no debe cambiar, dependencias permitidas, estilo].
Formato: primero un plan breve; después el código; al final, cómo probarlo y qué riesgos ves.
Si te falta información, pregúntame antes de suponer.
```

Si quieres una biblioteca de prompts listos para usar (programación, análisis, redacción y más), el [Bundle Premium 150 Prompts](/tienda/producto/150-prompts-premium) está escrito para ChatGPT pero funciona igual de bien en Claude. Y si prefieres empezar sin pagar, nuestro [kit de inicio gratis](/kit-gratis) se desbloquea al suscribirte a la newsletter.

## Paso 5: Límites y seguridad

### Verifica siempre

Claude puede equivocarse con total seguridad en el tono: inventar una función que no existe en una librería, usar una opción obsoleta o pasar por alto un caso límite. Por eso:

- **Ejecuta el código y los tests** antes de darlo por bueno.
- **Lee los diffs** de Claude Code antes de aceptarlos, igual que harías con el código de un compañero.
- **Contrasta con la documentación oficial** cuando use una API que no conoces. Pídele que busque en la web y cite la fuente.
- **No despliegues a producción** nada que no entiendas.

### No pegues secretos

Nunca pegues en el chat ni dejes al alcance del agente:
- Claves de API, tokens o contraseñas
- Archivos `.env` con credenciales reales
- Datos personales de clientes o volcados de bases de datos de producción

Si necesitas que Claude entienda un archivo de configuración, sustituye los valores reales por marcadores como `TU_CLAVE_AQUI`. Si alguna vez pegas una clave por error, revócala y genera otra.

### Controla qué puede hacer el agente

Claude Code puede ejecutar comandos en tu equipo. Mantén los permisos ajustados: revisa lo que propone ejecutar, trabaja en una rama de git para poder deshacer cambios y desconfía de instrucciones que aparezcan dentro de archivos o páginas web de terceros que le pidas leer.

### Revisa la configuración de privacidad

En los planes personales (Free, Pro y Max) **tú decides** si tus chats y sesiones de Claude Code se usan para entrenar los modelos. Si aceptas, Anthropic puede conservar esos datos desidentificados hasta 5 años; si no, se aplica el plazo habitual de 30 días. En Team y Enterprise no se entrena con tus datos por defecto. Si trabajas con código de empresa, consulta antes la política interna y usa un plan de empresa.

### Seguridad del propio código

Pide explícitamente revisiones de seguridad: validación de entradas, consultas parametrizadas, gestión de errores sin filtrar información. Claude no suele añadir estas protecciones si no se las pides, y una revisión automática no sustituye a una auditoría profesional en aplicaciones críticas.

## Claude frente a ChatGPT y Codex para programar

Los dos son herramientas de primer nivel y la batalla se ha trasladado a los agentes: **Claude Code** frente a **Codex**, el agente de OpenAI.

| Aspecto | Claude | ChatGPT |
|---------|--------|---------|
| **Agente de programación** | Claude Code, desde Pro (20 $/mes) | Codex, limitado en Free y Go, incluido en Plus |
| **Contexto en la app** | Hasta 1M tokens, según el modelo | De 27K (Free) a 400K tokens (Pro, razonamiento) |
| **Modelo tope para código** | Fable 5.2 (Opus 5.5 para programación agéntica) | GPT-6 Astra / GPT-6.2 Sol |
| **Búsqueda de documentación** | Sí, también gratis | Sí, también gratis |
| **Extras** | Proyectos, Artifacts | Imágenes, voz, tareas programadas |

**En resumen:**
- **Claude + Claude Code** encaja si programas a diario, trabajas con repositorios grandes y valoras el contexto amplio.
- **ChatGPT + Codex** encaja si ya pagas Plus y quieres programación, imágenes y voz en un solo plan.

Los benchmarks cambian cada pocas semanas y muchos los publican los propios fabricantes, así que lo mejor es probar los dos con tu código. Tienes el análisis completo en nuestra [comparativa ChatGPT vs Claude](/blog/chatgpt-vs-claude-comparativa-2026) y, si te decides por OpenAI, en la guía de [ChatGPT para programadores](/blog/chatgpt-para-programadores-2026).

## Plan de 7 días para empezar

- **Día 1:** crea tu cuenta y pide a Claude que te explique un archivo de un proyecto tuyo.
- **Día 2:** depura un error real pegando el código y la traza completa.
- **Día 3:** genera una función pequeña con un prompt detallado y escribe tests para ella.
- **Día 4:** pide una revisión de código de algo que ya tengas en producción.
- **Día 5:** si tienes Pro, instala Claude Code y pídele que te explique la estructura del repositorio sin modificar nada.
- **Día 6:** escribe un `CLAUDE.md` con los comandos y convenciones del proyecto.
- **Día 7:** encarga a Claude Code una tarea pequeña completa (un endpoint, un componente), revisa el diff y ejecuta los tests.

Al final de la semana sabrás qué tareas te ahorran tiempo de verdad y si te compensa pagar el plan Pro.

## Preguntas frecuentes

### ¿Puedo usar Claude para programar gratis?

Sí. El plan gratuito incluye Sonnet 5.5 en el chat, búsqueda web y Artifacts, suficiente para explicar código, generar funciones y depurar errores. Tiene límites cada 5 horas y semanales, y no incluye Claude Code, que requiere el plan Pro o superior.

### ¿Qué diferencia hay entre Claude y Claude Code?

Claude en el chat responde a lo que le pegas o subes. Claude Code es un agente que trabaja sobre tu proyecto en la terminal, el editor o la app de escritorio: lee archivos, aplica cambios y ejecuta comandos como los tests. Para tareas que tocan varios archivos, Claude Code ahorra mucho trabajo manual.

### ¿Qué modelo de Claude es mejor para programar?

Sonnet 5.5 sirve para el día a día. Anthropic recomienda Opus 5.5 para programación agéntica y tareas largas con Claude Code, y Fable 5.2 es su modelo más capaz para trabajo técnico exigente. Haiku 5.5 es útil para tareas rápidas y baratas, sobre todo en la API.

### ¿Es seguro usar Claude con código de mi empresa?

Depende del plan y de la política de tu empresa. En los planes personales decides tú si tus datos se usan para entrenar; en Team y Enterprise no se entrena con ellos por defecto. En cualquier caso, no pegues secretos ni datos personales y consulta antes las normas internas.

### ¿Claude puede ejecutar mi código?

En el chat, Claude genera el código y tú lo ejecutas. Claude Code sí puede ejecutar comandos en tu equipo (tests, scripts, linters) con los permisos que le des, lo que le permite comprobar sus propios cambios. Aun así, revisa siempre el resultado.

### ¿Claude va a sustituir a los programadores?

No. Acelera tareas como escribir código repetitivo, depurar o documentar, pero sigues necesitando entender los requisitos, decidir la arquitectura, revisar lo que genera y responder del resultado. Quien mejor lo aprovecha es quien sabe programar.
