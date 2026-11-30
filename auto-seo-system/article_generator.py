"""
Generador de Artículos SEO usando Groq API + Llama 3.1 70B (100% GRATIS)
API Key gratis en: https://console.groq.com
"""
from groq import Groq
import json
from datetime import datetime
from pathlib import Path
import re
import config

class ArticleGenerator:
    def __init__(self):
        if not config.GROQ_API_KEY:
            raise ValueError("❌ GROQ_API_KEY no configurada. Obtén una gratis en https://console.groq.com")

        self.client = Groq(api_key=config.GROQ_API_KEY)
        self.model = config.GROQ_MODEL
        self.min_words = config.MIN_WORDS
        self.max_words = config.MAX_WORDS

    def generate_article(self, topic, related_queries=None):
        """
        Genera un artículo SEO completo sobre un topic
        """
        print(f"\n📝 Generando artículo sobre: '{topic}'...")

        # Preparar contexto adicional
        context = ""
        if related_queries:
            context = f"\n\nPreguntas relacionadas que la gente busca:\n- " + "\n- ".join(related_queries[:5])

        # Prompt optimizado para SEO
        prompt = f"""Eres un experto redactor SEO y especialista en inteligencia artificial.

TAREA: Escribe un artículo completo y optimizado para SEO sobre: "{topic}"

REQUISITOS:

1. ESTRUCTURA:
   - Título principal llamativo (H1) con la keyword
   - Introducción breve (2-3 párrafos) que enganche
   - 5-7 secciones principales (H2) con subtítulos descriptivos
   - Subsecciones (H3) donde sea apropiado
   - Conclusión con CTA
   - FAQ con 5 preguntas frecuentes

2. CONTENIDO:
   - {self.min_words}-{self.max_words} palabras
   - Información actualizada a 2026
   - Ejemplos prácticos y casos de uso
   - Datos y estadísticas (puedes usar estimaciones razonables)
   - Tono profesional pero accesible
   - Optimizado para SEO (keyword natural en título, H2, primeros 100 palabras)

3. SEO:
   - Incluye la keyword "{topic}" naturalmente 5-8 veces
   - Variaciones semánticas de la keyword
   - Meta description de 150-160 caracteres al final
   - Lista de keywords relacionadas al final

4. ENGAGEMENT:
   - Usa bullet points y listas
   - Párrafos cortos (3-4 líneas máximo)
   - Subtítulos descriptivos
   - Calls-to-action naturales

5. MARKDOWN:
   - Formato Markdown limpio
   - # para H1, ## para H2, ### para H3
   - **negrita** para términos importantes
   - `código` para términos técnicos si aplica
{context}

FORMATO DE SALIDA:

```markdown
# [Título Principal con Keyword]

[Introducción engaging 2-3 párrafos]

## [Sección 1]

[Contenido...]

## [Sección 2]

[Contenido...]

[... más secciones ...]

## Conclusión

[Resumen y CTA]

## Preguntas Frecuentes (FAQ)

### ¿Pregunta 1?
Respuesta...

[... más FAQs ...]

---

**Meta Description:** [150-160 caracteres]

**Keywords:** keyword1, keyword2, keyword3, keyword4, keyword5
```

ESCRIBE EL ARTÍCULO COMPLETO AHORA:"""

        try:
            # Llamada a Groq API
            chat_completion = self.client.chat.completions.create(
                messages=[
                    {
                        "role": "user",
                        "content": prompt
                    }
                ],
                model=self.model,
                temperature=config.GROQ_TEMPERATURE,
                max_tokens=config.GROQ_MAX_TOKENS,
            )

            article_content = chat_completion.choices[0].message.content

            print("✅ Artículo generado con éxito")

            # Extraer metadata
            metadata = self._extract_metadata(article_content, topic)

            # Crear estructura del artículo
            article = {
                'title': metadata['title'],
                'slug': self._create_slug(metadata['title']),
                'content': article_content,
                'topic': topic,
                'meta_description': metadata['meta_description'],
                'keywords': metadata['keywords'],
                'generated_at': datetime.now().isoformat(),
                'word_count': len(article_content.split()),
                'related_queries': related_queries or []
            }

            return article

        except Exception as e:
            print(f"❌ Error generando artículo: {e}")
            return None

    def _extract_metadata(self, content, topic):
        """
        Extrae metadata del contenido generado
        """
        metadata = {
            'title': topic,
            'meta_description': '',
            'keywords': []
        }

        # Extraer título (primera línea con #)
        title_match = re.search(r'^#\s+(.+)$', content, re.MULTILINE)
        if title_match:
            metadata['title'] = title_match.group(1).strip()

        # Extraer meta description
        meta_match = re.search(r'\*\*Meta Description:\*\*\s*(.+?)(?:\n|$)', content)
        if meta_match:
            metadata['meta_description'] = meta_match.group(1).strip()
        else:
            # Usar primeros 155 caracteres como fallback
            first_paragraph = re.search(r'\n\n(.+?)(?:\n\n|\n#)', content, re.DOTALL)
            if first_paragraph:
                desc = first_paragraph.group(1).strip()
                metadata['meta_description'] = desc[:155] + '...' if len(desc) > 155 else desc

        # Extraer keywords
        keywords_match = re.search(r'\*\*Keywords:\*\*\s*(.+?)(?:\n|$)', content)
        if keywords_match:
            keywords_str = keywords_match.group(1).strip()
            metadata['keywords'] = [k.strip() for k in keywords_str.split(',')]
        else:
            # Usar topic como keyword principal
            metadata['keywords'] = [topic]

        return metadata

    def _create_slug(self, title):
        """
        Crea un slug URL-friendly desde el título
        """
        slug = title.lower()

        # Reemplazos específicos español
        replacements = {
            'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u',
            'ñ': 'n', '¿': '', '¡': '', '?': '', '!': '',
            ':': '', ';': '', ',': '', '.': ''
        }

        for old, new in replacements.items():
            slug = slug.replace(old, new)

        # Reemplazar espacios y caracteres no alfanuméricos
        slug = re.sub(r'[^\w\s-]', '', slug)
        slug = re.sub(r'[-\s]+', '-', slug)
        slug = slug.strip('-')

        # Limitar longitud
        slug = slug[:60]

        return slug

    def save_draft(self, article):
        """
        Guarda el artículo como borrador
        """
        slug = article['slug']
        filepath = config.DRAFTS_DIR / f"{slug}.json"

        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(article, f, ensure_ascii=False, indent=2)

        # También guardar markdown para fácil revisión
        md_filepath = config.DRAFTS_DIR / f"{slug}.md"
        with open(md_filepath, 'w', encoding='utf-8') as f:
            f.write(article['content'])

        print(f"💾 Borrador guardado:")
        print(f"   JSON: {filepath}")
        print(f"   MD:   {md_filepath}")

        return filepath


def main():
    """
    Test del generador de artículos
    """
    import sys

    if len(sys.argv) < 2:
        print("Uso: python3 article_generator.py 'topic aquí'")
        print("\nEjemplo:")
        print("  python3 article_generator.py 'ChatGPT vs Claude 2026'")
        sys.exit(1)

    topic = sys.argv[1]

    print("\n" + "="*60)
    print("🤖 GENERADOR DE ARTÍCULOS SEO")
    print("="*60)

    generator = ArticleGenerator()
    article = generator.generate_article(topic)

    if article:
        generator.save_draft(article)

        print("\n" + "="*60)
        print("✅ GENERACIÓN COMPLETADA")
        print("="*60)
        print(f"\n📊 Título: {article['title']}")
        print(f"📝 Palabras: {article['word_count']}")
        print(f"🔗 Slug: {article['slug']}")
        print(f"📅 Generado: {article['generated_at'][:19]}")
        print(f"\n📁 Revisa el borrador en: {config.DRAFTS_DIR}\n")
    else:
        print("\n❌ Error generando artículo\n")
        sys.exit(1)


if __name__ == '__main__':
    main()
