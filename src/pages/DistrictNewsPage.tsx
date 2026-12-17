import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { DISTRICTS } from '../data/translations';
import { MOCK_NEWS } from '../data/mockNews';
import { NewsCard } from '../components/NewsCard';
import { SEO } from '../components/SEO';

export const DistrictNewsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const [selectedTaluka, setSelectedTaluka] = useState<string>('all');

  const district = DISTRICTS.find((d) => d.slug === slug) || DISTRICTS[0];
  const districtArticles = MOCK_NEWS.filter((n) => {
    if (n.district !== district.slug) return false;
    if (selectedTaluka !== 'all' && n.taluka !== selectedTaluka) return false;
    return true;
  });

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <SEO title={district.name[lang]} />

      <div className="border-b border-[#E8EDF3] pb-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#C62828] uppercase mb-2">
          <MapPin className="w-4 h-4" />
          <span>{t.districts}</span>
        </div>
        <h1 className="text-3xl font-bold text-[#10243A] mb-4">{district.name[lang]}</h1>

        {/* District Switcher */}
        <div className="flex flex-wrap gap-2 mb-4">
          {DISTRICTS.map((d) => (
            <Link
              key={d.slug}
              to={`/district/${d.slug}`}
              onClick={() => setSelectedTaluka('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                d.slug === district.slug
                  ? 'bg-[#173B67] text-white'
                  : 'bg-[#F5F7FA] text-[#273444] hover:bg-[#E8EDF3]'
              }`}
            >
              {d.name[lang]}
            </Link>
          ))}
        </div>

        {/* Taluka Filter Pills */}
        {district.talukas.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={() => setSelectedTaluka('all')}
              className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                selectedTaluka === 'all'
                  ? 'bg-[#C62828] text-white'
                  : 'bg-white border border-[#E8EDF3] text-[#687586]'
              }`}
            >
              {t.allTalukas}
            </button>
            {district.talukas.map((taluka) => (
              <button
                key={taluka.slug}
                onClick={() => setSelectedTaluka(taluka.slug)}
                className={`px-3 py-1 rounded text-xs font-medium cursor-pointer ${
                  selectedTaluka === taluka.slug
                    ? 'bg-[#C62828] text-white'
                    : 'bg-white border border-[#E8EDF3] text-[#687586] hover:border-[#173B67]'
                }`}
              >
                {taluka.name[lang]}
              </button>
            ))}
          </div>
        )}
      </div>

      {districtArticles.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {districtArticles.map((article) => (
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
