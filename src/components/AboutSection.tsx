// === قسم عن العيادة ===
import { clinicInfo } from '../data/services';

interface AboutSectionProps {
  onNavigate: (page: string) => void;
}

export default function AboutSection({ onNavigate }: AboutSectionProps) {
  const features = [
    { icon: '🎓', title: 'خبرة طبية عالية', desc: 'أكثر من 10 سنوات من الخبرة في مجال النساء والتوليد والتجميل النسائي' },
    { icon: '🏆', title: 'أحدث التقنيات', desc: 'أجهزة طبية متطورة وتقنيات حديثة معتمدة عالمياً' },
    { icon: '💝', title: 'رعاية شخصية', desc: 'اهتمام فردي بكل مريضة مع خطط علاجية مخصصة' },
    { icon: '🛡️', title: 'بيئة آمنة ومريحة', desc: 'معايير نظافة وتعقيم عالية في بيئة تحترم خصوصية المرأة' },
  ];

  return (
    <section className="py-20 relative overflow-hidden" id="about" aria-label="عن العيادة والدكتورة">
      {/* خلفية */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-pink-50" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-rose-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            تعرفي علينا
          </span>
          <h2 className="section-title mt-4">
            لماذا تختارين <span className="text-gradient">أنوثة كلينك</span>؟
          </h2>
          <div className="section-divider">
            <div className="line" />
            <div className="diamond" />
            <div className="line" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* الصورة */}
          <div className="relative order-2 lg:order-1">
            {/* إطارات زخرفية */}
            <div className="absolute -top-6 -right-6 w-full h-full rounded-3xl border-2 border-primary/20 animate-float-slow" />
            <div className="absolute -bottom-6 -left-6 w-full h-full rounded-3xl border-2 border-rose-300/30 animate-float" />
            
            <img
              src="/images/about-clinic.jpg"
              alt="عيادة أنوثة كلينك - بيئة طبية حديثة ومريحة"
              className="w-full h-[450px] md:h-[550px] object-cover rounded-3xl shadow-2xl relative z-10"
              loading="lazy"
            />

            {/* بطاقة الخبرة */}
            <div className="absolute -bottom-6 right-6 glass rounded-2xl shadow-2xl p-6 z-20 animate-float">
              <div className="flex items-center gap-4">
                <div className="text-5xl font-black text-gradient">+10</div>
                <div>
                  <div className="text-sm font-bold text-dark">سنوات خبرة</div>
                  <div className="text-xs text-gray-500">طبية متميزة</div>
                </div>
              </div>
            </div>

            {/* بطاقة التقييم */}
            <div className="absolute -top-6 left-6 glass rounded-2xl shadow-2xl p-4 z-20 animate-float-slow">
              <div className="flex items-center gap-2">
                <span className="text-yellow-500 text-lg">★★★★★</span>
                <span className="font-bold text-dark text-sm">5.0</span>
              </div>
            </div>
          </div>

          {/* المحتوى */}
          <div className="order-1 lg:order-2">
            <h3 className="text-3xl font-bold text-dark mb-6 leading-tight">
              {clinicInfo.doctorName}
              <br />
              <span className="text-gradient">{clinicInfo.specialty}</span>
            </h3>
            
            <p className="text-gray-600 mb-4 leading-relaxed">
              تأسست عيادة أنوثة كلينك على يد {clinicInfo.doctorName} بهدف تقديم رعاية طبية نسائية شاملة ومتميزة تجمع بين الخبرة العلمية والتعامل الإنساني الراقي.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              نؤمن بأن كل امرأة تستحق أعلى مستويات الرعاية الصحية في بيئة آمنة تحترم خصوصيتها وتلبي احتياجاتها الطبية بأفضل الوسائل المتاحة. لذلك حرصنا على تجهيز العيادة بأحدث الأجهزة والتقنيات العالمية.
            </p>

            {/* المميزات */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {features.map((f, i) => (
                <div key={i} className="group flex items-start gap-3 bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-3xl flex-shrink-0 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-dark mb-1 group-hover:text-primary transition-colors">{f.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate('about')}
              className="btn-primary cursor-pointer"
            >
              تعرفي على الدكتورة
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
