// === صفحة خريطة الموقع ===
import { articles } from '../data/articles';
import { services } from '../data/services';

interface SitemapPageProps {
  onNavigate: (page: string) => void;
  onArticleClick: (slug: string) => void;
}

export default function SitemapPage({ onNavigate, onArticleClick }: SitemapPageProps) {
  const mainPages = [
    { id: 'home', label: 'الصفحة الرئيسية', desc: 'الصفحة الرئيسية لعيادة أنوثة كلينك' },
    { id: 'about', label: 'عن العيادة', desc: 'تعرفي على العيادة والدكتورة آية محمد مصطفى' },
    { id: 'services', label: 'خدماتنا', desc: 'جميع الخدمات الطبية المتوفرة' },
    { id: 'articles', label: 'المقالات الطبية', desc: 'مقالات طبية حصرية ومراجعة' },
    { id: 'testimonials', label: 'آراء المرضى', desc: 'تجارب وآراء مريضاتنا' },
    { id: 'contact', label: 'اتصلي بنا', desc: 'معلومات التواصل ونموذج الحجز' },
  ];

  const legalPages = [
    { id: 'privacy', label: 'سياسة الخصوصية', desc: 'كيف نحمي بياناتك الشخصية' },
    { id: 'terms', label: 'الشروط والأحكام', desc: 'شروط استخدام الموقع' },
    { id: 'disclaimer', label: 'إخلاء المسؤولية', desc: 'إخلاء المسؤولية الطبية' },
    { id: 'sitemap', label: 'خريطة الموقع', desc: 'دليل شامل لجميع صفحات الموقع' },
  ];

  return (
    <main className="min-h-screen">
      <section className="gradient-bg py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">خريطة الموقع</h1>
          <p className="text-gray-600">دليل شامل لجميع صفحات ومحتويات الموقع</p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 space-y-12">
          {/* الصفحات الرئيسية */}
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              🏠 الصفحات الرئيسية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mainPages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => onNavigate(page.id)}
                  className="text-right bg-white rounded-xl border border-gray-100 p-4 card-hover cursor-pointer"
                >
                  <h3 className="font-semibold text-primary hover:text-primary-dark transition-colors">
                    {page.label}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{page.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* الخدمات */}
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              ⚕️ الخدمات الطبية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="bg-white rounded-xl border border-gray-100 p-4"
                >
                  <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                    <span>{service.icon}</span> {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-2">{service.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* المقالات */}
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              📰 المقالات الطبية
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {articles.map((article) => (
                <button
                  key={article.id}
                  onClick={() => onArticleClick(article.slug)}
                  className="text-right bg-white rounded-xl border border-gray-100 p-4 card-hover cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="bg-accent text-primary text-xs px-3 py-1 rounded-full flex-shrink-0">
                      {article.category}
                    </span>
                    <h3 className="font-semibold text-primary hover:text-primary-dark transition-colors">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-500 mt-2 line-clamp-1">{article.excerpt}</p>
                </button>
              ))}
            </div>
          </div>

          {/* الصفحات القانونية */}
          <div>
            <h2 className="text-2xl font-bold text-primary-dark mb-6 flex items-center gap-2">
              📋 الصفحات القانونية
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {legalPages.map((page) => (
                <button
                  key={page.id}
                  onClick={() => onNavigate(page.id)}
                  className="text-right bg-white rounded-xl border border-gray-100 p-4 card-hover cursor-pointer"
                >
                  <h3 className="font-semibold text-primary hover:text-primary-dark transition-colors">
                    {page.label}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{page.desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
