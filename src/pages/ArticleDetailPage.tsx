import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Clock, Copy, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MOCK_NEWS } from '../data/mockNews';
import { NewsCard } from '../components/NewsCard';
import { SEO } from '../components/SEO';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);

  const article = MOCK_NEWS.find((n) => n.slug === slug) || MOCK_NEWS[0];
  const related = MOCK_NEWS.filter((n) => n.id !== article.id).slice(0, 3);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(
    `${article.title[lang]} — ${window.location.href}`
  )}`;

  return (
    <>
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent">
        <div
          className="h-full bg-[#E53935] transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 pb-20 lg:pb-12">
        <SEO title={article.title[lang]} description={article.excerpt[lang]} />

        {/* Breadcrumb & Back */}
        <div className="flex items-center justify-between mb-6 text-xs text-[#687586]">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-[#C62828]">{t.home}</Link>
            <span>/</span>
            <Link to={`/district/${article.district}`} className="hover:text-[#C62828]">
              {article.districtLabel[lang]}
            </Link>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1 font-semibold text-[#173B67] hover:text-[#C62828] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToHome}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Reading Column */}
          <article className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded bg-[#C62828]/10 text-[#C62828]">
                {article.districtLabel[lang]}
              </span>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded bg-[#173B67]/10 text-[#173B67]">
                {article.categoryLabel[lang]}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#10243A] leading-tight mb-4">
              {article.title[lang]}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 border-y border-[#E8EDF3] mb-6 text-xs sm:text-sm text-[#687586]">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-[#10243A]">{article.author}</span>
                <span>{article.publishedAt}</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {article.readingTimeMin} {t.minRead}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#173B67] text-white text-xs font-semibold hover:bg-[#10243A]"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  WhatsApp
                </a>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E8EDF3] text-xs font-semibold text-[#273444] hover:bg-[#F5F7FA] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <figure className="mb-8">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#F5F7FA]">
                <img
                  src={article.imageUrl}
                  alt={article.title[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-[#687586] mt-2">
                {article.imageCaption[lang]}
              </figcaption>
            </figure>

            <div className="max-w-[68ch] space-y-5 text-base sm:text-lg text-[#273444] leading-[1.8]">
              <p className="font-semibold text-[#10243A] text-lg sm:text-xl leading-relaxed border-l-4 border-[#C62828] pl-4">
                {article.excerpt[lang]}
              </p>
              {article.content[lang].map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-xl p-5 sticky top-28">
              <h2 className="text-lg font-bold text-[#10243A] pb-3 mb-3 border-b-2 border-[#173B67]">
                {t.relatedNews}
              </h2>
              <div>
                {related.map((item) => (
                  <NewsCard key={item.id} article={item} variant="compact" />
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>
    </>
  );
};
