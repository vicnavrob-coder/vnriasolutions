"""
Detector de Trending Topics usando Google Trends (100% GRATIS)
"""
from pytrends.request import TrendReq
import pandas as pd
from datetime import datetime, timedelta
import json
from pathlib import Path
import config

class TrendingDetector:
    def __init__(self):
        self.pytrends = TrendReq(hl='es-ES', tz=120)
        self.categories = config.CATEGORIES
        self.geo = config.TRENDS_GEO
        self.timeframe = config.TRENDS_TIMEFRAME

    def get_trending_searches(self):
        """
        Obtiene las búsquedas trending actuales
        """
        try:
            trending_searches_df = self.pytrends.trending_searches(pn='spain')
            return trending_searches_df[0].tolist()[:20]  # Top 20
        except Exception as e:
            print(f"❌ Error obteniendo trending searches: {e}")
            return []

    def get_related_queries(self, keyword):
        """
        Obtiene queries relacionadas a un keyword
        """
        try:
            self.pytrends.build_payload([keyword], timeframe=self.timeframe, geo=self.geo)
            related_queries = self.pytrends.related_queries()

            if keyword in related_queries and related_queries[keyword]['top'] is not None:
                return related_queries[keyword]['top']['query'].tolist()[:10]
            return []
        except Exception as e:
            print(f"⚠️  Error obteniendo queries relacionadas para '{keyword}': {e}")
            return []

    def analyze_keyword_interest(self, keyword):
        """
        Analiza el interés de un keyword en el tiempo
        Retorna score de 0-100
        """
        try:
            self.pytrends.build_payload([keyword], timeframe=self.timeframe, geo=self.geo)
            interest_over_time = self.pytrends.interest_over_time()

            if not interest_over_time.empty:
                latest_interest = interest_over_time[keyword].iloc[-1]
                return int(latest_interest)
            return 0
        except Exception as e:
            print(f"⚠️  Error analizando interés de '{keyword}': {e}")
            return 0

    def filter_by_category(self, keywords):
        """
        Filtra keywords que sean relevantes para nuestras categorías
        """
        relevant_keywords = []

        category_keywords = {
            'ia': ['ia', 'inteligencia artificial', 'ai', 'chatgpt', 'claude', 'gemini', 'gpt', 'openai', 'anthropic'],
            'tech': ['tecnología', 'tech', 'software', 'app', 'aplicación', 'gadget', 'smartphone', 'ordenador'],
            'productividad': ['productividad', 'organización', 'gestión', 'tiempo', 'eficiencia', 'trabajo'],
            'negocios': ['negocio', 'empresa', 'startup', 'emprendimiento', 'marketing', 'ventas'],
            'marketing': ['marketing', 'publicidad', 'redes sociales', 'seo', 'contenido', 'instagram', 'tiktok']
        }

        for keyword in keywords:
            keyword_lower = keyword.lower()

            # Verificar si contiene alguna palabra clave relevante
            is_relevant = False
            for category, terms in category_keywords.items():
                if any(term in keyword_lower for term in terms):
                    is_relevant = True
                    break

            if is_relevant:
                relevant_keywords.append(keyword)

        return relevant_keywords

    def get_top_trending_topics(self, limit=10):
        """
        Obtiene los top trending topics más relevantes
        """
        print("\n" + "="*60)
        print("🔍 BUSCANDO TRENDING TOPICS...")
        print("="*60 + "\n")

        # 1. Obtener trending searches de Google Trends
        print("📊 Obteniendo trending searches de España...")
        trending = self.get_trending_searches()
        print(f"   Encontrados: {len(trending)} trends\n")

        # 2. Filtrar por categorías relevantes
        print("🎯 Filtrando por categorías relevantes...")
        relevant = self.filter_by_category(trending)
        print(f"   Relevantes: {len(relevant)} trends\n")

        # 3. Analizar interés de cada uno
        print("📈 Analizando interés de cada trend...")
        topics_with_score = []

        for keyword in relevant[:limit*2]:  # Analizar el doble del límite
            score = self.analyze_keyword_interest(keyword)
            if score >= 50:  # Mínimo interés de 50/100
                topics_with_score.append({
                    'keyword': keyword,
                    'interest_score': score,
                    'related_queries': self.get_related_queries(keyword)[:5]
                })
                print(f"   ✅ {keyword}: {score}/100")
            else:
                print(f"   ⚠️  {keyword}: {score}/100 (muy bajo, descartado)")

        # 4. Ordenar por score
        topics_with_score.sort(key=lambda x: x['interest_score'], reverse=True)

        # 5. Retornar top N
        top_topics = topics_with_score[:limit]

        print(f"\n🎯 TOP {len(top_topics)} TRENDING TOPICS SELECCIONADOS:")
        for i, topic in enumerate(top_topics, 1):
            print(f"{i}. {topic['keyword']} ({topic['interest_score']}/100)")

        return top_topics

    def save_topics(self, topics, filename=None):
        """
        Guarda los topics en un archivo JSON
        """
        if filename is None:
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f'trending_topics_{timestamp}.json'

        filepath = config.DRAFTS_DIR / filename

        data = {
            'timestamp': datetime.now().isoformat(),
            'topics': topics,
            'count': len(topics)
        }

        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        print(f"\n💾 Topics guardados en: {filepath}")
        return filepath


def main():
    """
    Script principal para ejecutar detección de trending topics
    """
    detector = TrendingDetector()

    # Detectar trending topics
    topics = detector.get_top_trending_topics(limit=5)

    if topics:
        # Guardar para uso posterior
        detector.save_topics(topics)

        print("\n" + "="*60)
        print("✅ DETECCIÓN COMPLETADA")
        print("="*60)
        print(f"\nEncontrados {len(topics)} trending topics para generar artículos.\n")

        return topics
    else:
        print("\n❌ No se encontraron trending topics relevantes.\n")
        return []


if __name__ == '__main__':
    main()
