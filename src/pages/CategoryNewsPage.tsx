import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES } from '../data/translations';
import { MOCK_NEWS } from '../data/mockNews';
import { NewsCard } from '../components/NewsCard';
import { SEO } from '../components/SEO';

export const CategoryNewsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();

  const category = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
  const articles = MOCK_NEWS.filter((n) => n.category === category.slug);

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <SEO title={category.name[lang]} />

      <div className="border-b border-[#E8EDF3] pb-6">
        <span className="text-xs font-semibold text-[#C62828] uppercase">{t.categories}</span>
        <h1 className="text-3xl font-bold text-[#10243A] mt-1 mb-4">{category.name[lang]}</h1>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              to={`/category/${c.slug}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                c.slug === category.slug
                  ? 'bg-[#C62828] text-white'
                  : 'bg-[#F5F7FA] text-[#273444] hover:bg-[#E8EDF3]'
              }`}
            >
              {c.name[lang]}
            </Link>
          ))}
        </div>
      </div>

      {articles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg p-8 text-center">
          <p className="text-lg font-semibold text-[#10243A] mb-1">{t.noResults}</p>
          <p className="text-sm text-[#687586]">{t.tryAnotherKeyword}</p>
        </div>
      )}
    </main>
  );
};
