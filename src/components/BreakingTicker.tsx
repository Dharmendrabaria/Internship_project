import React from 'react';
import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { MOCK_NEWS } from '../data/mockNews';

export const BreakingTicker: React.FC = () => {
  const { lang, t } = useLanguage();
  const breakingItems = MOCK_NEWS.filter((n) => n.isBreaking);

  return (
    <div className="bg-[#F5F7FA] border-b border-[#E8EDF3] overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center h-10">
        <div className="flex items-center gap-1.5 bg-[#C62828] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded shrink-0 z-10">
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>{t.breaking}</span>
        </div>
        <div className="overflow-hidden flex-1 ml-3">
          <div className="animate-ug-ticker flex items-center gap-8 whitespace-nowrap">
            {[...breakingItems, ...breakingItems].map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                to={`/article/${item.slug}`}
                className="text-sm font-medium text-[#10243A] hover:text-[#E53935] transition-colors inline-flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#E53935]" />
                <span>{item.title[lang]}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
