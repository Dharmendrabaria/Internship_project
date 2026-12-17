import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { DistrictNewsPage } from './pages/DistrictNewsPage';
import { CategoryNewsPage } from './pages/CategoryNewsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { EPaperPage } from './pages/EPaperPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-white text-[#273444] overflow-x-hidden pb-14 lg:pb-0">
          <Header />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/district/:slug" element={<DistrictNewsPage />} />
              <Route path="/category/:slug" element={<CategoryNewsPage />} />
              <Route path="/article/:slug" element={<ArticleDetailPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/epaper" element={<EPaperPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
