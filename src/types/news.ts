export type Language = 'gu' | 'en' | 'hi';

export interface LocalizedText {
  gu: string;
  en: string;
  hi: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: {
    gu: string[];
    en: string[];
    hi: string[];
  };
  category: string;
  categoryLabel: LocalizedText;
  district: string;
  districtLabel: LocalizedText;
  taluka?: string;
  imageUrl: string;
  imageCaption: LocalizedText;
  author: string;
  publishedAt: string;
  readingTimeMin: number;
  isFeatured?: boolean;
  isBreaking?: boolean;
  isTrending?: boolean;
  isDemo?: boolean;
}

export interface DistrictInfo {
  slug: string;
  name: LocalizedText;
  talukas: { slug: string; name: LocalizedText }[];
}

export interface CategoryInfo {
  slug: string;
  name: LocalizedText;
}

export interface EPaperEdition {
  id: string;
  date: string;
  edition: LocalizedText;
  pages: number;
  coverUrl: string;
}
