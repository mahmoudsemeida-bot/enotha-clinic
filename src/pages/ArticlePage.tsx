// === صفحة المقال الكامل - تصميم مجلة طبية ===
import { articles, disclaimerText, medicalReviewInfo } from '../data/articles';
import { clinicInfo } from '../data/services';

interface ArticlePageProps {
  slug: string;
  onNavigate: (page: string) => void;
  onArticleClick: (slug: string) => void;
}

export default function ArticlePage({ slug, onNavigate, onArticleClick }: ArticlePageProps) {
  const article = articles.find((a) => a.slug === slug);
  const otherArticles = articles.filter((a) => a.slug !== slug).slice(0, 3);

  if (!article) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-50 to-white">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">📄</div>
          <h1 className="text-3xl font-black text-dark mb-4">المقال غير موجود</h1>
          <button onClick={() => onNavigate('articles')} className="btn-primary cursor-pointer">
            العودة للمقالات
          </button>
        </div>
      </main>
    );
  }

  // Breadcrumbs
  const Breadcrumbs = () => (
    <nav aria-label="breadcrumb" className="bg-white border-b border-gray-100 py-4 sticky top-0 z-30 backdrop-blur-md bg-white/90">
      <div className="max-w-7xl mx-auto px-4">
        <ol className="flex items-center flex-wrap gap-2 text-sm">
          <li>
            <button onClick={() => onNavigate('home')} className="text-gray-500 hover:text-primary transition-colors cursor-pointer">
              الرئيسية
            </button>
          </li>
          <li className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <button onClick={() => onNavigate('articles')} className="text-gray-500 hover:text-primary transition-colors cursor-pointer">
              المقالات
            </button>
          </li>
          <li className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            <span className="text-primary font-semibold truncate max-w-[200px]">{article.title}</span>
          </li>
        </ol>
      </div>
    </nav>
  );

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50/30 via-white to-pink-50/30">
      <Breadcrumbs />

      {/* بانر المقال - تصميم مجلة */}
      <section className="relative h-[50vh] min-h-[400px] max-h-[500px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/50 to-transparent" />
        
        {/* المحتوى */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-full">
                {article.category}
              </span>
              <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-4 py-1.5 rounded-full">
                ⏱️ {article.readTime}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-white/80 text-lg leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* محتوى المقال */}
          <div className="lg:col-span-2">
            {/* شريط معلومات المقال */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/doctor-aya.jpg"
                    alt={article.author}
                    className="w-16 h-16 rounded-full object-cover border-3 border-primary/20"
                  />
                  <div>
                    <div className="font-bold text-dark text-lg">{article.author}</div>
                    <div className="text-sm text-gray-500">{clinicInfo.specialty}</div>
                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-400">
                      <span>📅 {new Date(article.date).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                  </div>
                </div>

                {/* أزرار المشاركة */}
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500 hidden md:inline">شارك:</span>
                  {[
                    { icon: 'f', url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, color: 'bg-blue-600', label: 'فيسبوك' },
                    { icon: '𝕏', url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(window.location.href)}`, color: 'bg-gray-900', label: 'تويتر' },
                    { icon: '💬', url: `https://wa.me/?text=${encodeURIComponent(article.title + ' - ' + window.location.href)}`, color: 'bg-green-500', label: 'واتساب' },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-full ${social.color} text-white flex items-center justify-center hover:scale-110 transition-transform`}
                      aria-label={`مشاركة على ${social.label}`}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* المقال نفسه */}
            <article className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
              <div
                className="article-content"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* صندوق النقاط الرئيسية */}
              <div className="mt-10 bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-6 border-r-4 border-primary">
                <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
                  <span className="text-2xl">💡</span>
                  النقاط الرئيسية
                </h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• المتابعة الدورية للحمل ضرورية لصحة الأم والجنين</li>
                  <li>• التغذية السليمة عامل حاسم في نجاح الحمل</li>
                  <li>• الكشف المبكر عن المضاعفات يقلل من المخاطر</li>
                  <li>• استشارة طبيب مختص هي الخطوة الأولى دائماً</li>
                </ul>
              </div>

              {/* مراجعة الطبيب */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500 flex items-center justify-center text-white text-xl flex-shrink-0">
                    ✅
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-blue-900 mb-3 text-lg">تمت المراجعة الطبية</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-blue-800">
                      <div>
                        <span className="font-semibold">مراجعة بواسطة:</span> {medicalReviewInfo.reviewedBy}
                      </div>
                      <div>
                        <span className="font-semibold">التخصص:</span> {medicalReviewInfo.specialty}
                      </div>
                      <div>
                        <span className="font-semibold">تاريخ المراجعة:</span> {new Date(medicalReviewInfo.lastReviewed).toLocaleDateString('ar-EG')}
                      </div>
                      <div>
                        <span className="font-semibold">المراجعة القادمة:</span> {new Date(medicalReviewInfo.nextReview).toLocaleDateString('ar-EG')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* إخلاء المسؤولية */}
              <div className="mt-6 bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center text-white text-xl flex-shrink-0">
                    ⚠️
                  </div>
                  <div
                    className="text-sm text-amber-900 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: disclaimerText }}
                  />
                </div>
              </div>
            </article>

            {/* CTA بعد المقال */}
            <div className="mt-8 bg-gradient-to-r from-primary to-primary-light rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute inset-0 pattern-dots opacity-20" />
              <div className="relative text-center">
                <h3 className="text-2xl font-bold mb-3">هل لديكِ استفسار طبي؟</h3>
                <p className="text-white/90 mb-6">تواصلي معنا لحجز استشارة طبية مع الدكتورة آية محمد</p>
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}?text=مرحباً، قرأت مقال ${article.title} وأود الاستفسار`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-accent transition-all hover:scale-105"
                >
                  💬 تواصلي عبر الواتساب
                </a>
              </div>
            </div>
          </div>

          {/* الشريط الجانبي */}
          <aside className="lg:col-span-1 space-y-6">
            {/* بطاقة الطبيبة */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 sticky top-24">
              <div className="text-center mb-5">
                <div className="relative inline-block">
                  <img
                    src="/images/doctor-aya.jpg"
                    alt="د. آية محمد مصطفى"
                    className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-accent shadow-lg"
                  />
                  <div className="absolute bottom-2 right-1/2 translate-x-1/2 bg-green-500 w-5 h-5 rounded-full border-2 border-white" />
                </div>
                <h3 className="font-bold text-dark text-lg">{article.author}</h3>
                <p className="text-xs text-gray-500 mt-1">{clinicInfo.specialty}</p>
              </div>
              <p className="text-sm text-gray-600 text-center mb-5 leading-relaxed">
                أخصائية متخصصة في أمراض النساء والتوليد والتجميل النسائي بخبرة تمتد لأكثر من 10 سنوات.
              </p>
              
              {/* التقييم */}
              <div className="bg-accent rounded-xl p-3 mb-5 text-center">
                <div className="text-yellow-500 text-lg mb-1">★★★★★</div>
                <p className="text-xs text-gray-600">تقييم المرضى: 5.0/5</p>
              </div>

              <a
                href={`https://wa.me/${clinicInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full text-center text-sm block"
              >
                احجزي استشارة
              </a>
            </div>

            {/* جدول المحتويات */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
              <h3 className="font-bold text-dark mb-4 flex items-center gap-2">
                <span>📋</span> محتويات المقال
              </h3>
              <div
                className="text-sm text-gray-600 space-y-2"
                dangerouslySetInnerHTML={{
                  __html: article.content
                    .match(/<h2>(.*?)<\/h2>/g)
                    ?.map((h2) => {
                      const text = h2.replace(/<\/?h2>/g, '');
                      return `<a href="#" class="block py-1 hover:text-primary transition-colors border-r-2 border-transparent hover:border-primary hover:pr-2">• ${text}</a>`;
                    })
                    .join('') || ''
                }}
              />
            </div>

            {/* مقالات ذات صلة */}
            <div className="bg-white rounded-2xl shadow-sm p-6 border border-gray-100">
              <h3 className="font-bold text-dark mb-6 flex items-center gap-2">
                <span>📰</span> مقالات ذات صلة
              </h3>
              <div className="space-y-4">
                {otherArticles.map((a) => (
                  <button
                    key={a.id}
                    onClick={() => onArticleClick(a.slug)}
                    className="flex gap-3 group w-full text-right cursor-pointer"
                  >
                    <img
                      src={a.image}
                      alt={a.title}
                      className="w-24 h-20 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                      loading="lazy"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-bold text-gray-700 group-hover:text-primary transition-colors leading-tight line-clamp-2 mb-2">
                        {a.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <span>📅 {new Date(a.date).toLocaleDateString('ar-EG')}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
