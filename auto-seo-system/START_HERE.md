# 🚀 START HERE - Sistema SEO Automático

## ✅ Ya Completado:
- [x] Dependencias Python instaladas
- [x] Scripts del sistema creados
- [x] Estructura de directorios lista
- [x] Integración con Google Trends
- [x] Generador de artículos con Llama 3.1 70B
- [x] Sistema de publicación automática

## 🔑 AHORA: Conseguir API Key (2 minutos)

### Opción 1: Setup Automático (RECOMENDADO)

```bash
cd /Users/victornavarroroberto/agente-personal/vnriasolutions/auto-seo-system
./setup_key.sh
```

El script te pedirá la API key y validará que funcione.

### Opción 2: Manual

1. Ve a https://console.groq.com (ya está abierto en Safari)
2. Regístrate con Gmail
3. Crear API Key → Copiar (empieza con `gsk_...`)
4. Editar `.env` y pegar la key

## 🎯 Después del Setup:

### 1. Primera Prueba
```bash
python3 main.py
```

Esto detectará trending topics y generará 3 artículos de prueba.

### 2. Revisar Artículos Generados
```bash
ls -lh drafts/
```

Los artículos estarán en:
- `drafts/*.md` → versión Markdown
- `drafts/*.json` → versión con metadata

### 3. Publicar (cuando estés listo)
```bash
python3 publisher.py --all
```

Esto genera HTML y hace push a GitHub → Vercel desplegará automáticamente.

## ⚙️ Configuración Avanzada (opcional)

Editar `.env` para ajustar:

```bash
ARTICLES_PER_DAY=3          # Número de artículos diarios
AUTO_PUBLISH=false          # Cambiar a true para publicación automática
MIN_WORDS=1500              # Palabras mínimas por artículo
MAX_WORDS=2500              # Palabras máximas por artículo
```

## 🤖 Automatización Diaria

Una vez probado, configurar cron job para ejecución automática:

```bash
crontab -e
```

Agregar:
```
0 6 * * * cd /Users/victornavarroroberto/agente-personal/vnriasolutions/auto-seo-system && python3 main.py >> logs/cron.log 2>&1
```

Esto ejecutará el sistema cada día a las 6 AM.

## 📊 Monitoreo

Ver logs de ejecución:
```bash
tail -f logs/cron.log
```

Ver artículos publicados:
```bash
ls -lh /Users/victornavarroroberto/agente-personal/vnriasolutions/prototipo/public/blog/
```

## 🆘 Troubleshooting

**Error: GROQ_API_KEY no configurada**
→ Ejecutar `./setup_key.sh` de nuevo

**Error: No se encontraron trending topics**
→ Es normal, Google Trends a veces no devuelve resultados. Ejecutar de nuevo.

**Error en git push**
→ Verificar que Git esté configurado:
```bash
git config --global user.email "VNR.IAsolutions@gmail.com"
git config --global user.name "VNR IA Solutions"
```

## 📈 Próximos Pasos

1. ✅ Conseguir API key y hacer setup
2. ✅ Ejecutar primera prueba
3. ✅ Revisar artículos generados
4. ✅ Publicar si están buenos
5. ✅ Configurar cron job
6. 🚀 **Dejar funcionando en producción**

---

**¿Listo para empezar?**

```bash
cd /Users/victornavarroroberto/agente-personal/vnriasolutions/auto-seo-system
./setup_key.sh
```

**Límites gratuitos de Groq:**
- 14,400 requests/día
- 1,000,000 tokens/día
- Suficiente para 20+ artículos diarios
- Sin tarjeta de crédito

**Proyección de ingresos (mes 1):**
- 90 artículos SEO (3/día x 30 días)
- 2,000-5,000 visitas/mes
- €100-€300 en afiliados
- 100% automatizado

¡A por ello! 🚀
