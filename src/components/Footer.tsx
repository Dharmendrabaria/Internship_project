import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, DISTRICTS } from '../data/translations';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-[#10243A] text-white mt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <img
            src="/assets/urban-gujarat-logo.PNG"
            alt="Urban Gujarat News"
            className="h-10 w-auto object-contain bg-white rounded px-2 py-1 mb-4"
          />
          <p className="text-sm text-white/75 leading-relaxed mb-4">{t.footerBio}</p>
          <p className="text-xs text-[#E53935] font-semibold">{t.tagline}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
            {t.districts}
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            {DISTRICTS.map((d) => (
              <li key={d.slug}>
                <Link to={`/district/${d.slug}`} className="hover:text-white transition-colors">
                  {d.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
            {t.categories}
          </h4>
          <ul className="space-y-2 text-sm text-white/75">
            {CATEGORIES.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="hover:text-white transition-colors">
                  {c.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider mb-4 text-white">
            {t.quickLinks}
          </h4>
          <ul className="space-y-2 text-sm text-white/75 mb-6">
            <li>
              <Link to="/epaper" className="hover:text-white transition-colors">
                {t.epaper}
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors">
                {t.about}
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                {t.contact}
              </Link>
            </li>
          </ul>
          <h5 className="text-xs font-bold uppercase tracking-wider mb-3 text-white/90">
            {t.followUs}
          </h5>
          <div className="flex items-center gap-3">
            <a href="#facebook" aria-label="Facebook" className="p-2 rounded bg-white/10 hover:bg-[#E53935] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="#twitter" aria-label="Twitter" className="p-2 rounded bg-white/10 hover:bg-[#E53935] transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#instagram" aria-label="Instagram" className="p-2 rounded bg-white/10 hover:bg-[#E53935] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#youtube" aria-label="YouTube" className="p-2 rounded bg-white/10 hover:bg-[#E53935] transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-white/60">
        <p>{t.rightsReserved}</p>
      </div>
    </footer>
  );
};
