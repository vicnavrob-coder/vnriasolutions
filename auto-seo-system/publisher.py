"""
Sistema de Publicación Automática de Artículos
"""
import json
from pathlib import Path
from datetime import datetime
import re
import config
from git import Repo

class ArticlePublisher:
    def __init__(self):
        self.blog_dir = config.BLOG_DIR
        self.repo_path = config.REPO_PATH

    def inject_affiliate_links(self, content):
        """
        Inyecta enlaces afiliados relevantes en el contenido
        """
        if not config.ENABLE_AFFILIATE_LINKS:
            return content

        modified_content = content

        for program_id, program in config.AFFILIATE_PROGRAMS.items():
            for keyword in program['keywords']:
                # Buscar menciones del keyword (case insensitive)
                pattern = re.compile(r'\b' + re.escape(keyword) + r'\b', re.IGNORECASE)

                # Reemplazar solo la primera mención con link
                def replace_first(match):
                    return f"[{match.group(0)}]({program['link']})"

                modified_content = pattern.sub(replace_first, modified_content, count=1)

        return modified_content

    def generate_html(self, article):
        """
        Genera HTML completo con SEO optimizado
        """
        title = article['title']
        content_md = self.inject_affiliate_links(article['content'])

        # Convertir markdown a HTML simple
        html_content = self._markdown_to_html(content_md)

        # Template HTML con SEO completo
        html = f"""<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{article['meta_description']}">
    <meta name="keywords" content="{', '.join(article['keywords'])}">
    <meta name="author" content="VNR IA Solutions">
    <title>{title} | VNR IA Solutions</title>

    <!-- Open Graph -->
    <meta property="og:title" content="{title}">
    <meta property="og:description" content="{article['meta_description']}">
    <meta property="og:type" content="article">
    <meta property="og:url" content="{config.SITE_URL}{config.BLOG_PATH}{article['slug']}">
    <meta property="og:site_name" content="VNR IA Solutions">

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{title}">
    <meta name="twitter:description" content="{article['meta_description']}">

    <!-- Schema.org -->
    <script type="application/ld+json">
    {{
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": "{title}",
      "description": "{article['meta_description']}",
      "author": {{
        "@type": "Organization",
        "name": "VNR IA Solutions"
      }},
      "publisher": {{
        "@type": "Organization",
        "name": "VNR IA Solutions"
      }},
      "datePublished": "{article['generated_at']}",
      "dateModified": "{article['generated_at']}",
      "keywords": "{', '.join(article['keywords'])}"
    }}
    </script>

    <style>
        * {{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }}

        body {{
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.7;
            color: #2d3748;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
        }}

        .container {{
            max-width: 900px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            padding: 50px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }}

        header {{
            text-align: center;
            margin-bottom: 40px;
            padding-bottom: 30px;
            border-bottom: 3px solid #667eea;
        }}

        header a {{
            color: #667eea;
            text-decoration: none;
            font-weight: 600;
            font-size: 14px;
        }}

        h1 {{
            font-size: 2.5rem;
            color: #1a202c;
            margin: 20px 0;
            line-height: 1.2;
        }}

        .meta {{
            color: #718096;
            font-size: 14px;
            margin-top: 15px;
        }}

        article h2 {{
            font-size: 1.8rem;
            color: #667eea;
            margin: 40px 0 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #e2e8f0;
        }}

        article h3 {{
            font-size: 1.4rem;
            color: #4a5568;
            margin: 30px 0 15px;
        }}

        article p {{
            margin-bottom: 20px;
            font-size: 1.05rem;
        }}

        article ul, article ol {{
            margin: 20px 0 20px 30px;
        }}

        article li {{
            margin-bottom: 10px;
        }}

        article a {{
            color: #667eea;
            text-decoration: none;
            border-bottom: 1px solid #667eea;
        }}

        article a:hover {{
            background: #667eea;
            color: white;
            padding: 2px 4px;
        }}

        article strong {{
            color: #2d3748;
            font-weight: 600;
        }}

        article code {{
            background: #f7fafc;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            font-size: 0.9em;
            color: #e53e3e;
        }}

        .faq {{
            background: #f7fafc;
            padding: 30px;
            border-radius: 10px;
            margin-top: 40px;
        }}

        footer {{
            margin-top: 60px;
            padding-top: 30px;
            border-top: 2px solid #e2e8f0;
            text-align: center;
            color: #718096;
        }}

        footer a {{
            color: #667eea;
            text-decoration: none;
        }}

        @media (max-width: 768px) {{
            .container {{
                padding: 30px 20px;
            }}

            h1 {{
                font-size: 1.8rem;
            }}

            article h2 {{
                font-size: 1.5rem;
            }}
        }}
    </style>
</head>
<body>
    <div class="container">
        <header>
            <a href="/">← VNR IA Solutions</a>
            <h1>{title}</h1>
            <div class="meta">
                Publicado el {datetime.now().strftime('%d de %B de %Y')} |
                {article['word_count']} palabras
            </div>
        </header>

        <article>
            {html_content}
        </article>

        <footer>
            <p><strong>¿Te gustó este artículo?</strong></p>
            <p><a href="/">Ver más artículos sobre IA y Tecnología →</a></p>
            <p style="margin-top: 20px; font-size: 14px;">
                © 2026 VNR IA Solutions - Todos los derechos reservados
            </p>
        </footer>
    </div>
</body>
</html>"""

        return html

    def _markdown_to_html(self, markdown_text):
        """
        Convierte Markdown simple a HTML
        """
        html = markdown_text

        # H1
        html = re.sub(r'^# (.+)$', r'<h1>\1</h1>', html, flags=re.MULTILINE)
        # H2
        html = re.sub(r'^## (.+)$', r'<h2>\1</h2>', html, flags=re.MULTILINE)
        # H3
        html = re.sub(r'^### (.+)$', r'<h3>\1</h3>', html, flags=re.MULTILINE)

        # Bold
        html = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', html)

        # Links
        html = re.sub(r'\[([^\]]+)\]\(([^\)]+)\)', r'<a href="\2">\1</a>', html)

        # Code
        html = re.sub(r'`([^`]+)`', r'<code>\1</code>', html)

        # Párrafos (separados por líneas en blanco)
        paragraphs = html.split('\n\n')
        html_paragraphs = []

        for para in paragraphs:
            para = para.strip()
            if para:
                # Si ya es un tag HTML, no envolver
                if para.startswith('<h') or para.startswith('<ul') or para.startswith('<ol'):
                    html_paragraphs.append(para)
                # Si empieza con -, convertir a lista
                elif para.startswith('- '):
                    items = [item[2:] for item in para.split('\n') if item.startswith('- ')]
                    html_paragraphs.append('<ul>\n' + '\n'.join(f'<li>{item}</li>' for item in items) + '\n</ul>')
                # Si empieza con número, convertir a lista ordenada
                elif re.match(r'^\d+\.', para):
                    items = [re.sub(r'^\d+\.\s*', '', item) for item in para.split('\n') if re.match(r'^\d+\.', item)]
                    html_paragraphs.append('<ol>\n' + '\n'.join(f'<li>{item}</li>' for item in items) + '\n</ol>')
                else:
                    html_paragraphs.append(f'<p>{para}</p>')

        return '\n\n'.join(html_paragraphs)

    def publish(self, article_path):
        """
        Publica un artículo borrador
        """
        # Cargar artículo
        with open(article_path, 'r', encoding='utf-8') as f:
            article = json.load(f)

        slug = article['slug']

        print(f"\n📤 Publicando artículo: {article['title']}")

        # Generar HTML
        html_content = self.generate_html(article)

        # Crear archivo en blog
        article_filename = f"{slug}.html"
        article_path = self.blog_dir / article_filename

        with open(article_path, 'w', encoding='utf-8') as f:
            f.write(html_content)

        print(f"✅ HTML generado: {article_path}")

        # Mover draft a published
        draft_path = Path(article_path.parent.parent.parent) / 'auto-seo-system' / 'drafts' / f"{slug}.json"
        published_path = config.PUBLISHED_DIR / f"{slug}.json"

        if draft_path.exists():
            import shutil
            shutil.move(str(draft_path), str(published_path))
            print(f"📦 Borrador movido a published")

        # Git commit y push si está configurado
        if config.GIT_COMMIT_AUTO:
            self._git_commit_and_push(article_filename, article['title'])

        return article_path

    def _git_commit_and_push(self, filename, title):
        """
        Hace commit y push automático a GitHub
        """
        try:
            repo = Repo(self.repo_path)

            # Add file
            repo.index.add([f"public/blog/{filename}"])

            # Commit
            commit_message = f"Nuevo artículo: {title}\n\nGenerado automáticamente por Sistema SEO"
            repo.index.commit(commit_message)

            # Push
            origin = repo.remote(name='origin')
            origin.push()

            print(f"✅ Git commit y push completados")
            print(f"🚀 Deploy automático en Vercel iniciado")

        except Exception as e:
            print(f"⚠️  Error en git push: {e}")
            print(f"   Artículo guardado localmente, push manual necesario")


def main():
    """
    Publica artículos desde drafts
    """
    import sys

    publisher = ArticlePublisher()

    # Buscar drafts
    drafts = list(config.DRAFTS_DIR.glob("*.json"))

    if not drafts:
        print("❌ No hay borradores para publicar")
        sys.exit(1)

    print(f"\n📄 Encontrados {len(drafts)} borradores:\n")

    for i, draft in enumerate(drafts, 1):
        with open(draft, 'r', encoding='utf-8') as f:
            article = json.load(f)
        print(f"{i}. {article['title']}")

    if len(sys.argv) > 1 and sys.argv[1] == '--all':
        # Publicar todos
        for draft in drafts:
            publisher.publish(draft)
    else:
        # Publicar el primero
        publisher.publish(drafts[0])


if __name__ == '__main__':
    main()
