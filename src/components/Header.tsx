import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Globe, Home, MapPin, Menu, Newspaper, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, DISTRICTS } from '../data/translations';
import { Language } from '../types/news';

export const Header: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [districtOpen, setDistrictOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMobileOpen(false);
    setDistrictOpen(false);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  const languages: { code: Language; label: string }[] = [
    { code: 'gu', label: 'ગુજ' },
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिं' },
  ];

  const todayFormatted = new Date().toLocaleDateString(
    lang === 'gu' ? 'gu-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN',
    { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }
  );

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E8EDF3]">
        {/* Top Editorial Utility Bar */}
        <div className="bg-[#10243A] text-white text-xs">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-2">
            <div className="flex items-center gap-3 truncate">
              <span className="hidden sm:inline text-white/60 font-medium">{todayFormatted}</span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="font-medium text-white/90 truncate">{t.tagline}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-0.5 bg-[#173B67] rounded-md p-0.5">
                <Globe className="w-3 h-3 text-white/70 mx-1" />
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code)}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                      lang === l.code
                        ? 'bg-[#E53935] text-white shadow-2xs'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Masthead & Navigation */}
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#10243A] hover:bg-[#F5F7FA] transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <img
                src="/assets/urban-gujarat-logo.PNG"
                alt="Urban Gujarat News"
                className="h-9 sm:h-11 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#10243A]">
            <Link
              to="/"
              className={`py-2 border-b-2 transition-colors ${
                location.pathname === '/'
                  ? 'border-[#C62828] text-[#C62828]'
                  : 'border-transparent hover:text-[#C62828]'
              }`}
            >
              {t.home}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setDistrictOpen(true)}
              onMouseLeave={() => setDistrictOpen(false)}
            >
              <button
                className={`flex items-center gap-1 py-2 border-b-2 transition-colors cursor-pointer ${
                  location.pathname.startsWith('/district')
                    ? 'border-[#C62828] text-[#C62828]'
                    : 'border-transparent hover:text-[#C62828]'
                }`}
              >
                <span>{t.districts}</span>
                <ChevronDown className="w-4 h-4" />
              </button>
              <AnimatePresence>
                {districtOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 top-full w-60 bg-white border border-[#E8EDF3] rounded-xl shadow-xl py-2 z-50"
                  >
                    {DISTRICTS.map((d) => (
                      <Link
                        key={d.slug}
                        to={`/district/${d.slug}`}
                        className="flex items-center justify-between px-4 py-2 text-sm text-[#273444] hover:bg-[#F5F7FA] hover:text-[#C62828]"
                      >
                        <span>{d.name[lang]}</span>
                        {d.talukas.length > 0 && (
                          <span className="text-[11px] text-[#687586]">{d.talukas.length}</span>
                        )}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {CATEGORIES.slice(0, 4).map((c) => (
              <Link
                key={c.slug}
                to={`/category/${c.slug}`}
                className={`py-2 border-b-2 transition-colors ${
                  location.pathname === `/category/${c.slug}`
                    ? 'border-[#C62828] text-[#C62828]'
                    : 'border-transparent hover:text-[#C62828]'
                }`}
              >
                {c.name[lang]}
              </Link>
            ))}

            <Link
              to="/about"
              className={`py-2 border-b-2 transition-colors ${
                location.pathname === '/about'
                  ? 'border-[#C62828] text-[#C62828]'
                  : 'border-transparent hover:text-[#C62828]'
              }`}
            >
              {t.about}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-lg text-[#10243A] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
              aria-label={t.search}
            >
              <Search className="w-5 h-5" />
            </button>

            <Link
              to="/epaper"
              className="inline-flex items-center gap-1.5 bg-[#C62828] hover:bg-[#E53935] text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-lg shadow-2xs transition-colors"
            >
              <Newspaper className="w-4 h-4" />
              <span>{t.epaper}</span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-[#E8EDF3] bg-[#F5F7FA] overflow-hidden"
            >
              <form onSubmit={handleSearch} className="max-w-[720px] mx-auto py-3 px-4 flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  autoFocus
                  className="flex-1 bg-white border border-[#E8EDF3] rounded-lg px-4 py-2 text-sm text-[#10243A] focus:outline-none focus:border-[#173B67]"
                />
                <button
                  type="submit"
                  className="bg-[#173B67] hover:bg-[#10243A] text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  {t.search}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden border-t border-[#E8EDF3] bg-white px-4 py-4 space-y-4 max-h-[75vh] overflow-y-auto"
            >
              <form onSubmit={handleSearch} className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="flex-1 bg-[#F5F7FA] border border-[#E8EDF3] rounded-lg px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="bg-[#173B67] text-white text-sm font-semibold px-4 py-2 rounded-lg"
                >
                  {t.search}
                </button>
              </form>

              <div className="space-y-1">
                <Link
                  to="/"
                  className="block py-2 px-3 rounded-lg font-semibold text-[#10243A] hover:bg-[#F5F7FA]"
                >
                  {t.home}
                </Link>
                <div className="pt-2 pb-1 px-3 text-xs font-bold uppercase text-[#687586]">
                  {t.districts}
                </div>
                <div className="grid grid-cols-2 gap-1.5 px-2">
                  {DISTRICTS.map((d) => (
                    <Link
                      key={d.slug}
                      to={`/district/${d.slug}`}
                      className="py-2 px-3 text-sm rounded-lg bg-[#F5F7FA] text-[#273444] hover:text-[#C62828]"
                    >
                      {d.name[lang]}
                    </Link>
                  ))}
                </div>
                <div className="pt-3 pb-1 px-3 text-xs font-bold uppercase text-[#687586]">
                  {t.categories}
                </div>
                <div className="grid grid-cols-2 gap-1.5 px-2">
                  {CATEGORIES.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/category/${c.slug}`}
                      className="py-2 px-3 text-sm rounded-lg bg-[#F5F7FA] text-[#273444] hover:text-[#C62828]"
                    >
                      {c.name[lang]}
                    </Link>
                  ))}
                </div>
                <div className="pt-3 border-t border-[#E8EDF3] flex gap-4 px-3">
                  <Link to="/about" className="text-sm font-semibold text-[#173B67]">
                    {t.about}
                  </Link>
                  <Link to="/contact" className="text-sm font-semibold text-[#173B67]">
                    {t.contact}
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E8EDF3] flex items-center justify-around h-14 px-2 shadow-lg">
        <Link
          to="/"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            location.pathname === '/' ? 'text-[#C62828]' : 'text-[#687586]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>{t.home}</span>
        </Link>
        <Link
          to="/district/anand"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            location.pathname.startsWith('/district') ? 'text-[#C62828]' : 'text-[#687586]'
          }`}
        >
          <MapPin className="w-5 h-5" />
          <span>{t.districts}</span>
        </Link>
        <Link
          to="/epaper"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            location.pathname === '/epaper' ? 'text-[#C62828]' : 'text-[#687586]'
          }`}
        >
          <Newspaper className="w-5 h-5" />
          <span>{t.epaper}</span>
        </Link>
        <Link
          to="/search"
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            location.pathname === '/search' ? 'text-[#C62828]' : 'text-[#687586]'
          }`}
        >
          <Search className="w-5 h-5" />
          <span>{t.search}</span>
        </Link>
      </nav>
    </>
  );
};
