// === الصفحة الرئيسية - تصميم احترافي متكامل ===
import HeroSection from '../components/HeroSection';
import StatsCounter from '../components/StatsCounter';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import AboutSection from '../components/AboutSection';
import Gallery from '../components/Gallery';
import ArticlesPreview from '../components/ArticlesPreview';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import CTASection from '../components/CTASection';

interface HomePageProps {
  onNavigate: (page: string) => void;
  onArticleClick: (slug: string) => void;
}

export default function HomePage({ onNavigate, onArticleClick }: HomePageProps) {
  return (
    <main>
      {/* 1. القسم الرئيسي */}
      <HeroSection onNavigate={onNavigate} />

      {/* 2. إحصائيات متحركة */}
      <StatsCounter />

      {/* 3. الخدمات */}
      <ServicesSection />

      {/* 4. لماذا تختارينا */}
      <WhyChooseUs />

      {/* 5. عن العيادة */}
      <AboutSection onNavigate={onNavigate} />

      {/* 6. معرض الصور */}
      <Gallery />

      {/* 7. المقالات */}
      <ArticlesPreview onNavigate={onNavigate} onArticleClick={onArticleClick} />

      {/* 8. شهادات المرضى */}
      <TestimonialsSection />

      {/* 9. الأسئلة الشائعة */}
      <FaqSection />

      {/* 10. الدعوة للعمل */}
      <CTASection />
    </main>
  );
}
