// === التطبيق الرئيسي - أنوثة كلينك ===
import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticlePage from './pages/ArticlePage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import DisclaimerPage from './pages/DisclaimerPage';
import SitemapPage from './pages/SitemapPage';

// نوع الصفحة الحالية
type PageType = 
  | 'home' 
  | 'about' 
  | 'services' 
  | 'articles' 
  | 'article' 
  | 'testimonials' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'disclaimer' 
  | 'sitemap';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [articleSlug, setArticleSlug] = useState<string>('');

  // التمرير لأعلى الصفحة عند تغيير الصفحة
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, articleSlug]);

  // التنقل بين الصفحات
  const handleNavigate = useCallback((page: string) => {
    setCurrentPage(page as PageType);
    if (page !== 'article') {
      setArticleSlug('');
    }
  }, []);

  // فتح مقال
  const handleArticleClick = useCallback((slug: string) => {
    setArticleSlug(slug);
    setCurrentPage('article');
  }, []);

  // عرض الصفحة الحالية
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} onArticleClick={handleArticleClick} />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      case 'services':
        return <ServicesPage onNavigate={handleNavigate} />;
      case 'articles':
        return <ArticlesPage onArticleClick={handleArticleClick} />;
      case 'article':
        return <ArticlePage slug={articleSlug} onNavigate={handleNavigate} onArticleClick={handleArticleClick} />;
      case 'testimonials':
        return <TestimonialsPage />;
      case 'contact':
        return <ContactPage />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'disclaimer':
        return <DisclaimerPage />;
      case 'sitemap':
        return <SitemapPage onNavigate={handleNavigate} onArticleClick={handleArticleClick} />;
      default:
        return <HomePage onNavigate={handleNavigate} onArticleClick={handleArticleClick} />;
    }
  };

  // تحديد الصفحة النشطة في الهيدر
  const getActiveNav = (): string => {
    if (currentPage === 'article') return 'articles';
    if (['privacy', 'terms', 'disclaimer', 'sitemap'].includes(currentPage)) return '';
    return currentPage;
  };

  return (
    <div className="min-h-screen flex flex-col" dir="rtl" lang="ar">
      {/* رأس الصفحة */}
      <Header currentPage={getActiveNav()} onNavigate={handleNavigate} />

      {/* محتوى الصفحة */}
      <div className="flex-1">
        {renderPage()}
      </div>

      {/* ذيل الصفحة */}
      <Footer onNavigate={handleNavigate} />

      {/* زر الواتساب العائم */}
      <WhatsAppButton />

      {/* زر العودة للأعلى */}
      <ScrollToTopButton />
    </div>
  );
}

// === زر العودة للأعلى ===
function ScrollToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-24 left-6 w-12 h-12 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:bg-primary-dark transition-all transform hover:scale-110 z-50 cursor-pointer"
      aria-label="العودة للأعلى"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    </button>
  );
}
