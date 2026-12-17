import React, { useState } from 'react';
import { Calendar, Download, Eye, Newspaper } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EPAPER_EDITIONS } from '../data/mockNews';
import { SEO } from '../components/SEO';

export const EPaperPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedDate, setSelectedDate] = useState('2026-12-17');
  const [activeEdition, setActiveEdition] = useState<string | null>(null);

  return (
    <main className="max-w-[1280px] mx-auto px-4 sm:px-6 py-8 space-y-8">
      <SEO title={t.epaperTitle} description={t.epaperSubtitle} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E8EDF3] pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#C62828] mb-1">
            <Newspaper className="w-4 h-4" />
            {t.epaper}
          </span>
          <h1 className="text-3xl font-bold text-[#10243A]">{t.epaperTitle}</h1>
          <p className="text-sm text-[#687586] mt-1">{t.epaperSubtitle}</p>
        </div>

        <div className="flex items-center gap-2 bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg px-3 py-2">
          <Calendar className="w-4 h-4 text-[#173B67]" />
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent text-sm font-medium text-[#10243A] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {EPAPER_EDITIONS.map((ed) => (
          <div
            key={ed.id}
            className="bg-white border border-[#E8EDF3] rounded-lg overflow-hidden shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="aspect-[3/4] bg-[#F5F7FA] overflow-hidden relative">
              <img
                src={ed.coverUrl}
                alt={ed.edition[lang]}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <span className="absolute top-3 right-3 bg-[#10243A]/85 text-white text-xs font-semibold px-2.5 py-1 rounded">
                {ed.pages} Pages
              </span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <h2 className="text-lg font-bold text-[#10243A]">{ed.edition[lang]}</h2>
                <p className="text-xs text-[#687586]">{selectedDate}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveEdition(ed.edition[lang])}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#C62828] hover:bg-[#E53935] text-white text-xs font-semibold py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  {t.readNewspaper}
                </button>
                <button
                  onClick={() => alert('E-Paper PDF download demo — connect to backend PDF endpoint in production.')}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#E8EDF3] hover:bg-[#F5F7FA] text-[#173B67] text-xs font-semibold px-3 py-2.5 rounded-md transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeEdition && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E8EDF3] pb-3">
              <h3 className="text-lg font-bold text-[#10243A]">
                {activeEdition} — {selectedDate}
              </h3>
              <button
                onClick={() => setActiveEdition(null)}
                className="text-sm font-semibold text-[#C62828] cursor-pointer"
              >
                Close ✕
              </button>
            </div>
            <p className="text-sm text-[#687586]">
              Interactive E-Paper Reader Preview. In production, this embeds the high-resolution page-by-page PDF/image viewer from the Urban Gujarat backend.
            </p>
          </div>
        </div>
      )}
    </main>
  );
};
