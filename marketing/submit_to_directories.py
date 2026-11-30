#!/usr/bin/env python3
"""
Enviar VNR IA Solutions a directorios de herramientas IA
"""

import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from pathlib import Path
import os

# Configuracion
ENV_FILE = Path.home() / "agente-personal" / ".env"

# Cargar credenciales
def load_env():
    env_vars = {}
    if ENV_FILE.exists():
        with open(ENV_FILE) as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    key, value = line.split("=", 1)
                    env_vars[key] = value
    return env_vars

# Datos del producto
PRODUCT_INFO = {
    "name": "VNR IA Solutions - Professional ChatGPT Prompts",
    "url": "https://vnriasolutions.com",
    "description": "Professional prompt collections for ChatGPT and Claude. 150 optimized prompts across 10 categories: productivity, marketing, programming, business strategy, and more. Ready to copy and use.",
    "category": "Productivity / AI Tools / Prompts",
    "pricing": "Paid (€19-€47)",
    "features": [
        "150 professional prompts",
        "10 categories (productivity, marketing, programming, etc.)",
        "Copy-paste ready",
        "Works with ChatGPT, Claude, and all AI assistants",
        "Spanish language focus"
    ]
}

# Directorios que aceptan submissions por email
DIRECTORIES = [
    {
        "name": "Product Hunt",
        "email": None,  # Requiere cuenta
        "url": "https://www.producthunt.com/posts/new"
    },
    {
        "name": "There's An AI For That",
        "email": None,
        "url": "https://theresanaiforthat.com/submit/"
    },
    {
        "name": "Future Tools",
        "email": None,
        "url": "https://www.futuretools.io/submit-a-tool"
    },
    {
        "name": "AI Tools Directory",
        "email": None,
        "url": "https://aitoolsdirectory.com/submit"
    },
]

def create_submission_text():
    """Genera texto para submission manual"""
    features_text = "\n".join(f"- {f}" for f in PRODUCT_INFO["features"])

    return f"""
=== SUBMISSION INFO ===

Tool Name: {PRODUCT_INFO["name"]}
URL: {PRODUCT_INFO["url"]}
Category: {PRODUCT_INFO["category"]}
Pricing: {PRODUCT_INFO["pricing"]}

Description:
{PRODUCT_INFO["description"]}

Key Features:
{features_text}

Contact: VNR.IAsolutions@gmail.com

=== DIRECTORIES TO SUBMIT ===

1. There's An AI For That
   URL: https://theresanaiforthat.com/submit/
   Status: [ ] Submitted

2. Future Tools
   URL: https://www.futuretools.io/submit-a-tool
   Status: [ ] Submitted

3. AI Scout
   URL: https://aiscout.net/submit
   Status: [ ] Submitted

4. TopAI.tools
   URL: https://topai.tools/submit
   Status: [ ] Submitted

5. AI Tool Hunt
   URL: https://www.aitoolhunt.com/submit
   Status: [ ] Submitted

6. Easy With AI
   URL: https://easywithai.com/submit/
   Status: [ ] Submitted

7. Futurepedia
   URL: https://www.futurepedia.io/submit-tool
   Status: [ ] Submitted

8. SaaS Hub
   URL: https://www.saashub.com/submit
   Status: [ ] Submitted

=== REDDIT POSTS ===

Subreddits to post (when account available):
- r/ChatGPT
- r/artificial
- r/PromptEngineering
- r/AItools
- r/spain (in Spanish)
- r/productivity

Post template:
---
Title: I created a collection of 100+ professional ChatGPT prompts [Free article + Premium pack]

Hey everyone!

I've been using ChatGPT daily for work and compiled my best prompts into a collection.

Free: 100 prompts article - https://vnriasolutions.com/blog/mejores-prompts-chatgpt-2026.html

Categories include:
- Marketing & Copywriting
- Productivity
- Programming
- Business Strategy
- Email writing
- Social media

All prompts are copy-paste ready with placeholders.

Would love feedback!
---

"""

def main():
    print("📋 Generando informacion de submission...")

    submission_text = create_submission_text()

    # Guardar en archivo
    output_file = Path(__file__).parent / "submission_info.txt"
    with open(output_file, "w") as f:
        f.write(submission_text)

    print(f"✅ Informacion guardada en: {output_file}")
    print("\n" + "="*50)
    print(submission_text)

    # Intentar abrir los directorios en el navegador
    print("\n📤 Abriendo directorios para submission manual...")
    import subprocess
    urls = [
        "https://theresanaiforthat.com/submit/",
        "https://www.futuretools.io/submit-a-tool",
    ]
    for url in urls:
        try:
            subprocess.run(["open", url], check=True)
            print(f"   ✓ Abriendo {url}")
        except:
            print(f"   ✗ No se pudo abrir {url}")

if __name__ == "__main__":
    main()
