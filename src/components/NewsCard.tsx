import React from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { NewsArticle } from '../types/news';
import { useLanguage } from '../context/LanguageContext';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'hero' | 'horizontal' | 'standard' | 'compact';
}

export const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'standard' }) => {
  const { lang, t } = useLanguage();

  if (variant === 'hero') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="group relative rounded-xl overflow-hidden bg-[#10243A] text-white shadow-md"
      >
        <Link to={`/article/${article.slug}`} className="block">
          <div className="aspect-[16/10] sm:aspect-video w-full overflow-hidden">
            <img
              src={article.imageUrl}
              alt={article.title[lang]}
              className="w-full h-full object-cover opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10243A] via-[#10243A]/60 to-transparent" />
          </div>
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-[#E53935] text-white">
                {article.districtLabel[lang]}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-white/15 text-white backdrop-blur-xs">
                {article.categoryLabel[lang]}
              </span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold leading-snug group-hover:text-white/90 transition-colors mb-2.5">
              {article.title[lang]}
            </h1>
            <p className="hidden sm:block text-white/80 text-sm sm:text-base leading-relaxed mb-3 line-clamp-2">
              {article.excerpt[lang]}
            </p>
            <div className="flex items-center gap-4 text-xs text-white/70">
              <span>{article.author}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTimeMin} {t.minRead}
              </span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === 'horizontal') {
    return (
      <article className="group bg-white rounded-xl border border-[#E8EDF3] overflow-hidden hover:shadow-md transition-shadow">
        <Link to={`/article/${article.slug}`} className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-5 aspect-video sm:aspect-auto sm:h-full overflow-hidden bg-[#F5F7FA]">
            <img
              src={article.imageUrl}
              alt={article.title[lang]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
          <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-[#173B67]/10 text-[#173B67]">
                  {article.districtLabel[lang]}
                </span>
                <span className="text-[11px] text-[#687586]">{article.categoryLabel[lang]}</span>
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#10243A] leading-snug group-hover:text-[#C62828] transition-colors line-clamp-2 mb-2">
                {article.title[lang]}
              </h3>
              <p className="text-xs sm:text-sm text-[#687586] line-clamp-2">
                {article.excerpt[lang]}
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] text-[#687586] mt-3 pt-2.5 border-t border-[#E8EDF3]">
              <span>{article.publishedAt.split(' ')[0]}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {article.readingTimeMin} {t.minRead}
              </span>
            </div>
          </div>
        </Link>
      </article>
    );
  }

  if (variant === 'compact') {
    return (
      <article className="group py-3 border-b border-[#E8EDF3] last:border-b-0">
        <Link to={`/article/${article.slug}`} className="flex gap-3 items-start">
          <div className="w-24 h-16 rounded-lg overflow-hidden bg-[#F5F7FA] shrink-0">
            <img
              src={article.imageUrl}
              alt={article.title[lang]}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
          <div className="flex-1 min-w-0">
            <span className="text-[11px] font-bold text-[#C62828] uppercase tracking-wide">
              {article.districtLabel[lang]}
            </span>
            <h4 className="text-sm font-semibold text-[#10243A] leading-snug group-hover:text-[#C62828] transition-colors line-clamp-2 mt-0.5">
              {article.title[lang]}
            </h4>
          </div>
        </Link>
      </article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.25 }}
      className="group bg-white rounded-xl border border-[#E8EDF3] overflow-hidden hover:shadow-md transition-shadow flex flex-col"
    >
      <Link to={`/article/${article.slug}`} className="flex flex-col flex-1">
        <div className="aspect-video w-full overflow-hidden bg-[#F5F7FA]">
          <img
            src={article.imageUrl}
            alt={article.title[lang]}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <div className="p-4 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 text-[11px] font-semibold rounded bg-[#173B67]/10 text-[#173B67]">
              {article.districtLabel[lang]}
            </span>
            <span className="text-[11px] text-[#687586]">{article.categoryLabel[lang]}</span>
          </div>
          <h3 className="text-base font-bold text-[#10243A] leading-snug group-hover:text-[#C62828] transition-colors line-clamp-2 mb-2">
            {article.title[lang]}
          </h3>
          <p className="text-xs sm:text-sm text-[#687586] line-clamp-2 mb-3 flex-1">
            {article.excerpt[lang]}
          </p>
          <div className="flex items-center justify-between text-[11px] text-[#687586] pt-2.5 border-t border-[#E8EDF3]">
            <span>{article.publishedAt.split(' ')[0]}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readingTimeMin} {t.minRead}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};
