import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MOCK_NEWS } from '../data/mockNews';
import { CATEGORIES } from '../data/translations';
import { NewsCard } from '../components/NewsCard';
import { SEO } from '../components/SEO';

export const SearchResultsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, t } = useLanguage();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(query.trim() ? { q: query.trim() } : {});
  };

  const results = MOCK_NEWS.filter((article) => {
    const q = (searchParams.get('q') || '').toLowerCase();
    const matchesQ =
      !q ||
      article.title[lang].toLowerCase().includes(q) ||
      article.excerpt[lang].toLowerCase().includes(q) ||
      article.districtLabel[lang].toLowerCase().includes(q);
    const matchesCat = categoryFilter === 'all' || article.category === categoryFilter;
    return matchesQ && matchesCat;
  });

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <SEO title={t.search} />

      <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-xl p-6">
        <h1 className="text-2xl font-bold text-[#10243A] mb-4">{t.search}</h1>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#687586] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full bg-white border border-[#E8EDF3] rounded-md pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-[#173B67]"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-white border border-[#E8EDF3] rounded-md px-3 py-2.5 text-sm text-[#273444]"
          >
            <option value="all">{t.categories}</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name[lang]}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-[#C62828] hover:bg-[#E53935] text-white font-semibold px-6 py-2.5 rounded-md text-sm transition-colors cursor-pointer"
          >
            {t.search}
          </button>
        </form>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg p-10 text-center">
          <p className="text-lg font-bold text-[#10243A] mb-1">{t.noResults}</p>
          <p className="text-sm text-[#687586]">{t.tryAnotherKeyword}</p>
        </div>
      )}
    </main>
  );
};
