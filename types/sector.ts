export interface SectorSEO {
  title: string;
  description: string;
}

export interface Sector {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
  color: string;
  heroImage?: string;
  seo: SectorSEO;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description: string;
}
