// === صفحة جميع المقالات ===
import { articles } from '../data/articles';

interface ArticlesPageProps {
  onArticleClick: (slug: string) => void;
}

export default function ArticlesPage({ onArticleClick }: ArticlesPageProps) {
  return (
    <main className="min-h-screen">
      {/* بانر الصفحة */}
      <section className="gradient-bg py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">
            المقالات الطبية
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            مقالات طبية حصرية ومراجعة من قبل أطباء متخصصين لتوعية المرأة وتثقيفها صحياً
          </p>
        </div>
      </section>

      {/* قائمة المقالات */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden card-hover group cursor-pointer"
                onClick={() => onArticleClick(article.slug)}
              >
                <div className="grid grid-cols-1 sm:grid-cols-5">
                  <div className="sm:col-span-2 relative overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-48 sm:h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-primary text-xs font-semibold px-3 py-1 rounded-full">
                      {article.category}
                    </div>
                  </div>

                  <div className="sm:col-span-3 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 text-xs text-gray-400 mb-3">
                        <span>📅 {new Date(article.date).toLocaleDateString('ar-EG')}</span>
                        <span>⏱️ {article.readTime}</span>
                      </div>

                      <h2 className="font-bold text-lg text-primary-dark mb-3 leading-tight group-hover:text-primary transition-colors">
                        {article.title}
                      </h2>

                      <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                          آ
                        </div>
                        <span className="text-xs text-gray-500">{article.author}</span>
                      </div>
                      <span className="text-primary text-sm font-semibold">
                        اقرئي المزيد ←
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
