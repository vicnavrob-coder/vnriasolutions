#!/usr/bin/env python3
"""
SISTEMA SEO AUTOMÁTICO - Script Principal
Ejecuta el flujo completo: detectar topics → generar artículos → publicar
"""
import sys
from datetime import datetime
import config
from trending_detector import TrendingDetector
from article_generator import ArticleGenerator
from publisher import ArticlePublisher

def main():
    print("\n" + "="*70)
    print("🤖 SISTEMA SEO AUTOMÁTICO - VNR.IASOLUTIONS")
    print("="*70)
    print(f"📅 {datetime.now().strftime('%d de %B de %Y - %H:%M:%S')}")
    print("="*70 + "\n")

    # Validar configuración
    if not config.validate_config():
        sys.exit(1)

    # 1. DETECTAR TRENDING TOPICS
    print("\n🔍 FASE 1: DETECCIÓN DE TRENDING TOPICS")
    print("-" * 70)

    detector = TrendingDetector()
    topics = detector.get_top_trending_topics(limit=config.ARTICLES_PER_DAY)

    if not topics:
        print("\n❌ No se encontraron trending topics. Abortando.")
        sys.exit(1)

    detector.save_topics(topics)

    # 2. GENERAR ARTÍCULOS
    print("\n\n📝 FASE 2: GENERACIÓN DE ARTÍCULOS")
    print("-" * 70)

    generator = ArticleGenerator()
    articles = []

    for i, topic_data in enumerate(topics, 1):
        print(f"\n[{i}/{len(topics)}] Generando artículo...")

        article = generator.generate_article(
            topic=topic_data['keyword'],
            related_queries=topic_data.get('related_queries', [])
        )

        if article:
            generator.save_draft(article)
            articles.append(article)
            print(f"✅ Artículo {i}/{len(topics)} completado")
        else:
            print(f"❌ Error en artículo {i}/{len(topics)}")

    if not articles:
        print("\n❌ No se pudieron generar artículos. Abortando.")
        sys.exit(1)

    print(f"\n✅ Generados {len(articles)} artículos exitosamente")

    # 3. PUBLICACIÓN
    print("\n\n📤 FASE 3: PUBLICACIÓN")
    print("-" * 70)

    if config.AUTO_PUBLISH:
        print("🚀 Modo AUTO_PUBLISH activado - Publicando automáticamente...\n")

        publisher = ArticlePublisher()

        for i, article in enumerate(articles, 1):
            print(f"\n[{i}/{len(articles)}] Publicando...")

            draft_path = config.DRAFTS_DIR / f"{article['slug']}.json"

            if draft_path.exists():
                publisher.publish(draft_path)
                print(f"✅ Publicado: {article['title']}")
            else:
                print(f"❌ No se encontró borrador: {draft_path}")

        print(f"\n🎉 {len(articles)} artículos publicados automáticamente")

    else:
        print("⏸️  Modo APPROVAL_REQUIRED activado")
        print(f"\n📋 {len(articles)} artículos esperando aprobación en:")
        print(f"   {config.DRAFTS_DIR}\n")
        print("Para publicar:")
        print(f"  cd {config.BASE_DIR}")
        print("  python3 publisher.py --all")

    # 4. RESUMEN FINAL
    print("\n\n" + "="*70)
    print("✅ EJECUCIÓN COMPLETADA")
    print("="*70)
    print(f"\n📊 Resumen:")
    print(f"   • Topics detectados: {len(topics)}")
    print(f"   • Artículos generados: {len(articles)}")
    print(f"   • Publicados: {len(articles) if config.AUTO_PUBLISH else 0}")
    print(f"   • Pendientes aprobación: {0 if config.AUTO_PUBLISH else len(articles)}")

    if articles:
        print(f"\n📝 Artículos generados:")
        for i, article in enumerate(articles, 1):
            print(f"   {i}. {article['title']} ({article['word_count']} palabras)")

    if config.AUTO_PUBLISH:
        print(f"\n🌐 Los artículos estarán live en:")
        print(f"   {config.SITE_URL}{config.BLOG_PATH}")
        print(f"\n⏰ Vercel deployará en 2-3 minutos")

    print("\n" + "="*70 + "\n")


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n⚠️  Ejecución interrumpida por el usuario\n")
        sys.exit(1)
    except Exception as e:
        print(f"\n\n❌ ERROR FATAL: {e}\n")
        import traceback
        traceback.print_exc()
        sys.exit(1)
