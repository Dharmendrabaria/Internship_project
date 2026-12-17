import React from 'react';
import { MapPin, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SEO } from '../components/SEO';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <SEO title={t.about} />

      <div className="border-b border-[#E8EDF3] pb-6">
        <h1 className="text-3xl font-bold text-[#10243A] mb-3">{t.about}</h1>
        <p className="text-base text-[#273444] leading-relaxed">{t.footerBio}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg p-5">
          <ShieldCheck className="w-6 h-6 text-[#C62828] mb-3" />
          <h2 className="text-base font-bold text-[#10243A] mb-2">Independent Journalism</h2>
          <p className="text-sm text-[#687586]">
            Committed to verified, fact-based reporting across Gujarat with a strong hyper-local focus.
          </p>
        </div>
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg p-5">
          <MapPin className="w-6 h-6 text-[#173B67] mb-3" />
          <h2 className="text-base font-bold text-[#10243A] mb-2">Anand & Kheda Roots</h2>
          <p className="text-sm text-[#687586]">
            Headquartered in Anand, Gujarat, covering talukas, civic updates, and regional stories.
          </p>
        </div>
        <div className="bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg p-5">
          <Users className="w-6 h-6 text-[#C62828] mb-3" />
          <h2 className="text-base font-bold text-[#10243A] mb-2">Multilingual Reach</h2>
          <p className="text-sm text-[#687586]">
            Serving readers in Gujarati, English, and Hindi with an accessible digital-first experience.
          </p>
        </div>
      </div>
    </main>
  );
};
