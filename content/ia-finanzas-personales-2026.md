# IA para Finanzas Personales: Guía Práctica 2026

**Última actualización:** Diciembre 2026

**Sí, puedes usar la IA para ordenar tus finanzas personales**, y es una de sus aplicaciones más útiles en el día a día. Herramientas como ChatGPT o Claude te ayudan a hacer un presupuesto, clasificar tus gastos a partir de los movimientos del banco, diseñar un plan de ahorro, detectar suscripciones que ya no usas y entender conceptos financieros que antes te sonaban a chino. Todo ello en español y, para empezar, con los planes gratuitos.

Pero hay tres reglas que no se negocian: **no compartas datos identificativos** (números de cuenta, tarjetas, DNI, contraseñas), **verifica siempre los cálculos** y recuerda que **la IA no sustituye a un asesor financiero o fiscal**. En esta guía te explicamos cómo hacerlo paso a paso, con más de 20 prompts listos para copiar y con los límites claros de lo que la IA puede y no puede hacer por ti.

## Qué Puede Hacer (y Qué No) la IA con tu Dinero

Antes de empezar, conviene tener claro el papel de la IA. Piensa en ella como un **ayudante muy rápido para ordenar, calcular y explicar**, no como alguien que decide por ti.

| La IA te ayuda a... | La IA NO debe... |
|---------------------|------------------|
| Hacer un presupuesto mensual a partir de tus cifras | Decirte en qué invertir tu dinero |
| Clasificar gastos por categorías | Recomendarte productos financieros concretos |
| Detectar patrones y gastos repetidos | Prometerte rentabilidades |
| Diseñar un plan de ahorro con metas realistas | Sustituir a un asesor financiero o fiscal |
| Preparar preguntas para tu banco o tu asesor | Resolver tu declaración de la renta por ti |
| Explicarte conceptos (TAE, TIN, inflación...) | Recibir tus contraseñas, números de cuenta o DNI |
| Redactar emails para negociar facturas | Darte cálculos que no compruebes |

En esta guía **no encontrarás recomendaciones de inversión, criptomonedas ni productos financieros**. Nos centramos en lo que la IA hace bien y con poco riesgo: organizar tu dinero del día a día.

## Antes de Empezar: Privacidad y Seguridad

Tus finanzas son de los datos más sensibles que tienes. Sigue estas normas siempre:

### Lo que nunca debes compartir con una IA

- Números de cuenta (IBAN) y de tarjeta
- Contraseñas, PIN o códigos de verificación
- DNI, NIE, número de la Seguridad Social
- Tu nombre completo junto a tu dirección
- Capturas de pantalla de la app del banco sin tapar los datos

### Configura la privacidad de tu cuenta

- **ChatGPT:** en los planes personales, OpenAI puede usar tus conversaciones para entrenar sus modelos salvo que lo desactives en *Configuración > Controles de datos > Mejorar el modelo para todos*. Ojo: si das "me gusta" o "no me gusta" a una respuesta, esa conversación puede usarse para entrenamiento aunque lo hayas desactivado.
- **Claude:** en los planes personales (Free, Pro, Max) eres tú quien decide en la configuración si tus chats se usan para entrenar.

Hazlo **antes** de pegar cualquier dato financiero. Y aun con el entrenamiento desactivado, trabaja solo con datos anonimizados.

### Verifica los cálculos

Los modelos de IA pueden equivocarse con los números, sobre todo en sumas largas o porcentajes encadenados. Tres hábitos que evitan sustos:

1. Pide que **muestre las operaciones** paso a paso
2. Comprueba los totales en una hoja de cálculo o con la calculadora
3. Si algo no cuadra, díselo: "el total de la columna no coincide con mi suma, revísalo"

## 1. Cómo Hacer un Presupuesto con ChatGPT

Un presupuesto es simplemente un plan: cuánto entra, cuánto sale y en qué. La IA te ayuda a pasar de "no sé en qué se me va el dinero" a una tabla clara en diez minutos.

### Paso 1: reúne tus cifras aproximadas

Anota tus ingresos netos mensuales y tus gastos fijos (alquiler o hipoteca, luz, agua, internet, transporte, seguros, suscripciones) y una estimación de los variables (comida, ocio, ropa). No hace falta precisión al céntimo para empezar.

### Paso 2: pide el presupuesto

```
Actúa como un educador financiero. Ayúdame a crear un presupuesto mensual sencillo.
Ingresos netos al mes: [importe] €
Gastos fijos: [lista con importes]
Gastos variables aproximados: [lista con importes]
Objetivo: [ahorrar X € al mes / dejar de acabar el mes en números rojos / pagar una deuda]
Devuélveme una tabla con categoría, importe y porcentaje sobre los ingresos, el total de gastos y lo que sobra o falta. Muestra los cálculos.
```

### Paso 3: ajusta

Si el resultado no cuadra con tu objetivo, sigue la conversación:

```
Con este presupuesto me falta [importe] € para llegar a mi objetivo de ahorro. Propón 3 escenarios de ajuste (suave, moderado y ambicioso), indicando en qué categorías recortar y cuánto en cada una. No toques [categorías que no quieres tocar].
```

### Métodos de presupuesto que puede explicarte

Hay varios métodos populares para repartir los ingresos, como la regla 50/30/20 (necesidades, deseos y ahorro) o el presupuesto base cero (asignar cada euro a un fin). Son **orientaciones**, no normas: lo que funciona depende de tu situación.

```
Explícame en qué consisten la regla 50/30/20 y el presupuesto base cero, con un ejemplo para unos ingresos de [importe] € al mes. Dime qué tipo de persona suele sentirse más cómoda con cada uno y adáptalos a mi caso: [tu situación].
```

## 2. Clasificar Gastos con IA a partir de los Movimientos del Banco

Aquí es donde la IA ahorra más tiempo. Casi todos los bancos permiten **descargar los movimientos** de la cuenta en formato CSV o Excel desde la banca online.

### Paso 1: exporta los movimientos

Descarga uno o tres meses de movimientos desde la web de tu banco. Busca opciones como "Exportar", "Descargar movimientos" o "Excel/CSV".

### Paso 2: anonimiza el archivo ANTES de usarlo

Abre el archivo en Excel, LibreOffice o Google Sheets y:

- **Borra** las columnas con el número de cuenta, el titular o el IBAN
- **Elimina** nombres de personas en las transferencias (sustitúyelos por "Transferencia a familiar", "Bizum amigo", etc.)
- **Quita** referencias de recibos, números de contrato o de tarjeta
- **Deja solo** fecha, concepto (genérico) e importe

Revisa el resultado fila a fila. Si dudas de si un dato es identificativo, bórralo.

### Paso 3: pide la clasificación

Si tu plan permite subir archivos (en ChatGPT, la subida de archivos está incluida desde el plan Go), adjunta el archivo limpio. Si no, copia y pega las filas como texto.

```
Te paso mis movimientos bancarios de [mes/meses], ya anonimizados (fecha; concepto; importe).
Clasifícalos en estas categorías: vivienda, suministros, alimentación, transporte, ocio, restaurantes, suscripciones, salud, ropa, ingresos y otros.
Devuélveme:
1) Una tabla con cada movimiento y su categoría.
2) Un resumen con el total por categoría y su porcentaje sobre el gasto total.
3) Los movimientos que no sepas clasificar, para que yo los revise.
Muestra cómo has calculado los totales.
[pega aquí los movimientos]
```

### Paso 4: busca patrones

```
Con la clasificación anterior, dime:
- Las 3 categorías en las que más gasto
- Los gastos que se repiten cada mes
- Los gastos pequeños frecuentes que, sumados, suponen más de lo que parece
- Qué meses o días concentran más gasto
No me des consejos de inversión; céntrate en mis hábitos de gasto.
```

Comprueba los totales por categoría con una suma en la hoja de cálculo. Si no coinciden, pide a la IA que lo revise.

## 3. Plan de Ahorro con ChatGPT

Ahorrar es mucho más fácil con una meta concreta y un plan por pasos. La IA es muy buena convirtiendo "quiero ahorrar" en un calendario realista.

```
Quiero ahorrar [importe] € para [objetivo: vacaciones, entrada de un piso, coche, colchón] en [meses] meses.
Mis ingresos netos son [importe] € y mis gastos actuales son [importe] € al mes.
Calcula cuánto tengo que apartar al mes, dime si es realista con mis números y, si no lo es, propón alternativas (más plazo, meta más baja o recortes concretos). Muestra los cálculos.
```

```
Ayúdame a diseñar un sistema de ahorro automático: qué cantidad apartar el día que cobro, cómo separar el dinero del ahorro del dinero del día a día y cómo revisar mi progreso cada mes. No me recomiendes productos financieros concretos.
```

### Reto de ahorro personalizado

```
Crea un reto de ahorro de [semanas] semanas adaptado a mis ingresos de [importe] € al mes. Cada semana, un pequeño objetivo concreto (por ejemplo, una semana sin pedir comida a domicilio). Incluye cuánto podría ahorrar aproximadamente en cada paso.
```

## 4. Fondo de Emergencia: Cuánto y Cómo

El fondo de emergencia es dinero reservado para imprevistos: una avería, un gasto médico o una temporada sin ingresos. No es dinero para invertir ni para caprichos.

Una referencia habitual es reunir el equivalente a **varios meses de gastos esenciales**, pero la cantidad adecuada depende de tu estabilidad laboral, de si tienes personas a tu cargo y de otros factores. Es buena pregunta para tu asesor.

```
Ayúdame a calcular mi fondo de emergencia.
Mis gastos esenciales al mes (vivienda, suministros, comida, transporte, seguros): [lista con importes].
Mi situación: [tipo de contrato o autónomo, personas a cargo, estabilidad de ingresos].
1) Calcula mis gastos esenciales mensuales.
2) Muéstrame cuánto sería el fondo para 3, 6 y 9 meses de gastos.
3) Propón un plan para reunirlo apartando [importe] € al mes y dime cuánto tardaría.
Muestra los cálculos.
```

## 5. Reducir Suscripciones y Facturas

Las suscripciones y los recibos fijos son el terreno ideal para ahorrar sin cambiar tu estilo de vida.

### Detectar suscripciones

```
De estos movimientos anonimizados, identifica todos los cargos que parezcan suscripciones o recibos periódicos (plataformas, apps, gimnasio, seguros, telefonía). Hazme una tabla con concepto, importe mensual, importe anual y una columna vacía "¿La uso?" para que la rellene yo.
[pega los movimientos]
```

```
Estas son mis suscripciones con lo que pago al mes y cuánto las uso: [lista]. Ayúdame a decidir cuáles cancelar, cuáles mantener y cuáles podría compartir o pausar. Calcula el ahorro anual de cada decisión.
```

### Revisar una factura

```
Te paso el texto de mi factura de [luz / teléfono / internet], sin mis datos personales. Explícame cada concepto en lenguaje sencillo, qué parte depende de mi consumo y qué parte es fija, y qué preguntas debería hacer a la compañía para pagar menos.
[pega el texto de la factura sin nombre, dirección, CUPS ni número de cliente]
```

### Negociar con la compañía

```
Redacta un email educado y firme a mi compañía de [servicio] para pedir una revisión de mi tarifa. Llevo [años] años como cliente, pago [importe] € al mes y he visto ofertas más baratas en el mercado. Pide que me ofrezcan una tarifa mejor y deja claro que estoy valorando cambiar. Máximo 150 palabras.
```

```
Voy a llamar a [compañía] para darme de baja o negociar. Prepárame un guion breve: qué decir al principio, qué responder si me ofrecen una contraoferta y qué datos tener a mano.
```

Si escribes muchos emails de este tipo, te puede interesar nuestra guía para [automatizar emails con ChatGPT](/blog/automatizar-emails-chatgpt-2026).

## 6. Preparar Preguntas para un Asesor Financiero o Fiscal

Uno de los mejores usos de la IA es **sacar más partido a una cita con un profesional**: llegas con las ideas ordenadas, entiendes la terminología y no te dejas preguntas en el tintero.

```
Tengo una cita con un asesor [financiero / fiscal / del banco] sobre [tema: hipoteca, declaración de la renta, empezar como autónomo, ordenar mis deudas].
Mi situación general (sin datos identificativos): [resumen].
Prepárame:
1) Una lista de 10-15 preguntas ordenadas por importancia.
2) Los documentos que debería llevar.
3) Los términos que probablemente salgan en la conversación, explicados en una frase.
No me des tu propia recomendación sobre qué hacer.
```

```
Me han ofrecido [describe el producto o la condición en términos generales, por ejemplo: un préstamo de X € a Y años]. No quiero que me digas si es bueno o malo: dime qué preguntas debo hacer para entenderlo bien, qué costes debería pedir por escrito y qué conceptos tengo que comparar entre ofertas.
```

```
Acabo de salir de una reunión con mi asesor. Estas son mis notas: [notas]. Ordénalas en un resumen claro, una lista de tareas con fechas y las dudas que me quedan por resolver.
```

## 7. Entender Conceptos Financieros

La IA es un profesor paciente: puedes preguntarle lo mismo cinco veces sin vergüenza. Úsala para entender, no para decidir.

```
Explícame la diferencia entre TIN y TAE con un ejemplo numérico sencillo. Después hazme 3 preguntas para comprobar que lo he entendido.
```

```
¿Qué es la inflación y cómo afecta al dinero que tengo ahorrado en una cuenta sin remuneración? Explícalo con un ejemplo y sin recomendarme productos.
```

```
Explícame qué es el interés compuesto con un ejemplo de una deuda de tarjeta de crédito que no se paga entera cada mes. Muestra los cálculos de los primeros 3 meses.
```

```
Explícame en lenguaje sencillo estos conceptos de mi nómina: salario bruto, salario neto, retención de IRPF y cotizaciones a la Seguridad Social. Usa un ejemplo con cifras inventadas.
```

```
Voy a leer un contrato de [préstamo / alquiler / seguro]. Hazme un glosario de los 15 términos que más suelen aparecer, explicados en una frase cada uno.
```

Si una explicación incluye cifras oficiales (tipos, límites, plazos fiscales), **compruébalas en la fuente oficial** o con tu asesor: pueden haber cambiado o la IA puede equivocarse. Con búsqueda web activada, pide que cite las fuentes y ábrelas.

## 8. Rutina Mensual de Finanzas con IA (30 Minutos)

La constancia vale más que el presupuesto perfecto. Esta rutina te lleva media hora al mes:

| Paso | Qué haces | Tiempo |
|------|-----------|--------|
| 1 | Descargas los movimientos del mes y los anonimizas | 10 min |
| 2 | Pides a la IA que los clasifique y compare con tu presupuesto | 5 min |
| 3 | Compruebas los totales en la hoja de cálculo | 5 min |
| 4 | Revisas suscripciones y gastos inesperados | 5 min |
| 5 | Ajustas el presupuesto del mes siguiente | 5 min |

```
Este es mi presupuesto del mes: [tabla]. Estos son mis gastos reales, ya clasificados: [tabla].
Compáralos y dime: en qué categorías me he pasado y cuánto, en cuáles he gastado menos, cuánto he ahorrado en total y qué ajuste concreto propones para el mes que viene. Muestra los cálculos.
```

Consejo: crea un **proyecto** (en ChatGPT están disponibles también en el plan gratuito) o una conversación fija para tus finanzas, así no tienes que explicar tu presupuesto cada mes. Recuerda que todo lo que pongas ahí debe estar anonimizado.

## 9. ¿ChatGPT o Claude para Finanzas Personales?

Los dos sirven para todo lo que has visto en esta guía. Algunas diferencias prácticas, según la información oficial de diciembre de 2026:

| Necesidad | ChatGPT | Claude |
|-----------|---------|--------|
| Plan gratuito | Sí (GPT-6 Luna) | Sí (Sonnet 5.5) |
| Subir archivos (CSV, Excel) | Desde el plan Go (8 $/mes) | Admite documentos y hojas de cálculo |
| Muchos meses de movimientos a la vez | Contexto de 27K tokens en Free | Hasta 1M tokens, según el modelo, en todos los planes |
| Búsqueda web para datos actuales | Sí, también gratis | Sí, también gratis |
| Desactivar el entrenamiento | *Controles de datos > Mejorar el modelo para todos* | Lo eliges en la configuración |

Si quieres trabajar con archivos largos sin pagar, Claude tiene ventaja por su ventana de contexto. Si ya usas ChatGPT, te bastará con pegar los movimientos como texto. Tienes la comparación completa en nuestra [comparativa ChatGPT vs Claude](/blog/chatgpt-vs-claude-comparativa-2026), y si nunca has usado ChatGPT, empieza por nuestra guía de [cómo usar ChatGPT](/blog/como-usar-chatgpt-guia-2026).

## Errores que Debes Evitar

1. **Pegar los movimientos sin anonimizar.** Borra siempre cuentas, nombres y referencias antes.
2. **Fiarte de los totales sin comprobarlos.** Una suma mal hecha arruina el presupuesto.
3. **Pedirle que elija inversiones por ti.** No es su función ni la de esta guía; para eso existe el asesoramiento profesional regulado.
4. **Usar cifras fiscales sin verificarlas.** Tramos, deducciones y plazos cambian: compruébalos en la fuente oficial o con tu asesor.
5. **Hacer el presupuesto una vez y olvidarlo.** La IA brilla en la revisión mensual.
6. **Buscar el presupuesto perfecto.** Mejor uno sencillo que sigas que uno perfecto que abandones.

## Recursos para Ir Más Allá

Si quieres un sistema completo, la [Guía: Finanzas Personales con IA](/tienda/producto/guia-finanzas-personales-ia) (19 €) amplía lo que has visto aquí con plantillas de presupuesto y prompts financieros para presupuestos, ahorro y control de gastos, todo en un mismo documento.

Y si prefieres empezar sin gastar nada, suscríbete a la newsletter y te llevas el [kit gratis](/kit-gratis) con una guía rápida de prompts y 25 prompts para usar desde hoy.

## Preguntas Frecuentes

### ¿Es seguro usar ChatGPT para mis finanzas?

Es razonablemente seguro si trabajas solo con datos anonimizados: nada de números de cuenta, tarjetas, contraseñas ni DNI. Además, desactiva el entrenamiento con tus datos en la configuración antes de empezar.

### ¿Puede la IA decirme en qué invertir?

No deberías usarla para eso. La IA no conoce tu situación completa, puede equivocarse y no es un asesor regulado. Úsala para entender conceptos y preparar preguntas, y toma las decisiones de inversión con un profesional.

### ¿Cómo hago un presupuesto con ChatGPT?

Dale tus ingresos netos, tus gastos fijos y una estimación de los variables, indícale tu objetivo y pídele una tabla con importes, porcentajes y lo que sobra o falta. Después ajusta con escenarios y comprueba los cálculos.

### ¿Puedo subir el extracto del banco a ChatGPT?

Sí, si tu plan permite subir archivos (en ChatGPT, desde el plan Go), pero solo después de anonimizarlo: deja únicamente fecha, concepto genérico e importe. Si no puedes subir archivos, pega las filas como texto.

### ¿La IA puede hacer mi declaración de la renta?

No debe hacerla por ti. Puede explicarte conceptos y ayudarte a preparar preguntas y documentos, pero las normas fiscales cambian y cada caso es distinto. Usa las herramientas oficiales y, si tienes dudas, consulta a un asesor fiscal.

### ¿Necesito pagar para usar la IA en mis finanzas?

No. Con los planes gratuitos de ChatGPT o Claude puedes hacer presupuestos, clasificar gastos pegados como texto y entender conceptos. Pagar solo compensa si necesitas subir archivos con frecuencia o trabajar con mucho volumen.
