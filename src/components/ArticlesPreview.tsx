// === قسم معاينة المقالات في الصفحة الرئيسية ===
import { articles } from '../data/articles';

interface ArticlesPreviewProps {
  onNavigate: (page: string) => void;
  onArticleClick: (slug: string) => void;
}

export default function ArticlesPreview({ onNavigate, onArticleClick }: ArticlesPreviewProps) {
  const latestArticles = articles.slice(0, 3);

  return (
    <section className="py-20 bg-white relative overflow-hidden" id="articles-preview" aria-label="أحدث المقالات الطبية">
      {/* خلفية زخرفية */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-rose-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            المدونة الطبية
          </span>
          <h2 className="section-title mt-4">
            أحدث <span className="text-gradient">المقالات الطبية</span>
          </h2>
          <div className="section-divider">
            <div className="line" />
            <div className="diamond" />
            <div className="line" />
          </div>
          <p className="section-subtitle">
            مقالات طبية موثوقة ومراجعة من قبل أطباء متخصصين لتوعية المرأة بصحتها
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArticles.map((article, index) => (
            <article
              key={article.id}
              className="bg-white rounded-3xl border border-gray-100 overflow-hidden card-hover group cursor-pointer shadow-sm hover:border-primary/20"
              onClick={() => onArticleClick(article.slug)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* الصورة */}
              <div className="relative overflow-hidden h-56">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Badge الفئة */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm text-primary text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                  {article.category}
                </div>

                {/* Badge وقت القراءة */}
                <div className="absolute bottom-4 left-4 bg-primary/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                  ⏱️ {article.readTime}
                </div>
              </div>

              {/* المحتوى */}
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{new Date(article.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>

                <h3 className="font-bold text-lg text-dark mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2 min-h-[56px]">
                  {article.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* الكاتب + رابط */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <img
                      src="/images/doctor-aya.jpg"
                      alt={article.author}
                      className="w-8 h-8 rounded-full object-cover border-2 border-accent"
                    />
                    <span className="text-xs text-gray-500 font-medium">{article.author}</span>
                  </div>
                  <span className="text-primary text-sm font-bold group-hover:translate-x-[-6px] transition-transform duration-300 flex items-center gap-1">
                    اقرئي المزيد
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="19" y1="12" x2="5" y2="12" />
                      <polyline points="12 19 5 12 12 5" />
                    </svg>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => onNavigate('articles')}
            className="btn-outline cursor-pointer"
          >
            عرض جميع المقالات
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
