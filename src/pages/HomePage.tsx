import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Newspaper, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EPAPER_EDITIONS, MOCK_NEWS } from '../data/mockNews';
import { DISTRICTS } from '../data/translations';
import { NewsCard } from '../components/NewsCard';
import { BreakingTicker } from '../components/BreakingTicker';
import { SEO } from '../components/SEO';

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();

  const heroArticle = MOCK_NEWS.find((n) => n.isFeatured) || MOCK_NEWS[0];
  const trendingArticles = MOCK_NEWS.filter((n) => n.isTrending);
  const anandArticles = MOCK_NEWS.filter((n) => n.district === 'anand');
  const khedaArticles = MOCK_NEWS.filter((n) => n.district === 'kheda');
  const nationalIntlArticles = MOCK_NEWS.filter(
    (n) => n.district === 'national' || n.district === 'international'
  );
  const latestArticles = MOCK_NEWS.slice(1, 7);

  return (
    <div className="pb-16 lg:pb-0">
      <SEO title={t.home} description={t.footerBio} />
      <BreakingTicker />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-14">
        {/* Demo Notice */}
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg px-4 py-2 text-xs text-[#687586]">
          {t.demoNotice}
        </div>

        {/* Asymmetric Editorial Hero + Numbered Trending */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <NewsCard article={heroArticle} variant="hero" />
          </div>

          <aside className="lg:col-span-4 bg-[#F5F7FA] border border-[#E8EDF3] rounded-xl p-5 flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-[#C62828]">
              <h2 className="text-lg font-bold text-[#10243A] flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#C62828]" />
                {t.trending}
              </h2>
            </div>
            <div className="divide-y divide-[#E8EDF3] flex-1">
              {trendingArticles.map((article, idx) => (
                <Link
                  key={article.id}
                  to={`/article/${article.slug}`}
                  className="group py-3.5 flex items-start gap-3.5 first:pt-1 last:pb-1"
                >
                  <span className="text-2xl font-extrabold text-[#C62828]/30 group-hover:text-[#C62828] transition-colors leading-none w-6 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase text-[#173B67]">
                      {article.districtLabel[lang]}
                    </span>
                    <h3 className="text-sm font-bold text-[#10243A] leading-snug group-hover:text-[#C62828] transition-colors line-clamp-2 mt-0.5">
                      {article.title[lang]}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </aside>
        </section>

        {/* District Discovery Bar */}
        <section className="bg-white border border-[#E8EDF3] rounded-xl p-4 sm:p-5 shadow-2xs">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-[#C62828]" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#10243A]">
              {t.districts}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {DISTRICTS.map((d) => (
              <Link
                key={d.slug}
                to={`/district/${d.slug}`}
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-[#F5F7FA] border border-[#E8EDF3] text-[#173B67] hover:bg-[#173B67] hover:text-white hover:border-[#173B67] transition-all"
              >
                {d.name[lang]}
              </Link>
            ))}
          </div>
        </section>

        {/* Anand & Kheda Editorial Spotlight */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-xl p-5">
            <div className="flex items-center justify-between pb-2.5 mb-4 border-b-2 border-[#173B67]">
              <h2 className="text-xl font-bold text-[#10243A]">{t.anandNews}</h2>
              <Link
                to="/district/anand"
                className="text-xs font-semibold text-[#C62828] hover:underline inline-flex items-center gap-1"
              >
                {t.viewAll} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-4">
              {anandArticles[0] && <NewsCard article={anandArticles[0]} variant="horizontal" />}
              <div className="bg-white rounded-lg border border-[#E8EDF3] px-4">
                {anandArticles.slice(1, 3).map((article) => (
                  <NewsCard key={article.id} article={article} variant="compact" />
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-xl p-5">
            <div className="flex items-center justify-between pb-2.5 mb-4 border-b-2 border-[#173B67]">
              <h2 className="text-xl font-bold text-[#10243A]">{t.khedaNews}</h2>
              <Link
                to="/district/kheda"
                className="text-xs font-semibold text-[#C62828] hover:underline inline-flex items-center gap-1"
              >
                {t.viewAll} <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="space-y-4">
              {khedaArticles[0] && <NewsCard article={khedaArticles[0]} variant="horizontal" />}
              <div className="bg-white rounded-lg border border-[#E8EDF3] px-4">
                {khedaArticles.slice(1, 3).map((article) => (
                  <NewsCard key={article.id} article={article} variant="compact" />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Latest News — Mixed Editorial Grid */}
        <section>
          <div className="flex items-center justify-between pb-2.5 mb-6 border-b-2 border-[#C62828]">
            <h2 className="text-xl sm:text-2xl font-bold text-[#10243A]">{t.latestNews}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      </main>

      {/* Dark Navy National & International Editorial Band */}
      <section className="bg-[#10243A] text-white py-12 my-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between pb-3 mb-6 border-b border-white/15">
            <h2 className="text-xl sm:text-2xl font-bold">
              {t.national} & {t.international}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {nationalIntlArticles.map((article) => (
              <NewsCard key={article.id} article={article} variant="horizontal" />
            ))}
          </div>
        </div>
      </section>

      {/* E-Paper Showcase */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6">
        <div className="bg-gradient-to-r from-[#173B67] to-[#10243A] text-white rounded-2xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-3">
            <span className="inline-block bg-[#E53935] text-white text-xs font-bold uppercase px-3 py-1 rounded-full">
              {t.epaper}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.epaperTitle}</h2>
            <p className="text-white/80 text-sm sm:text-base max-w-xl">{t.epaperSubtitle}</p>
            <div className="pt-2">
              <Link
                to="/epaper"
                className="inline-flex items-center gap-2 bg-[#E53935] hover:bg-[#C62828] text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <Newspaper className="w-5 h-5" />
                <span>{t.readNewspaper}</span>
              </Link>
            </div>
          </div>
          <div className="hidden md:flex md:col-span-4 justify-end">
            <img
              src={EPAPER_EDITIONS[0].coverUrl}
              alt={t.epaperTitle}
              className="w-44 h-56 object-cover rounded-lg shadow-2xl border-2 border-white/20 rotate-2"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
