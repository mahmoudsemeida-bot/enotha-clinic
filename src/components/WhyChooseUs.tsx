// === قسم لماذا تختارينا ===
export default function WhyChooseUs() {
  const features = [
    {
      icon: '👩‍⚕️',
      title: 'أطباء متخصصون',
      description: 'فريق طبي نسائي متخصص بخبرة تمتد لأكثر من 10 سنوات في مختلف التخصصات النسائية',
      color: 'from-pink-500 to-rose-600'
    },
    {
      icon: '🔬',
      title: 'أجهزة حديثة',
      description: 'نستخدم أحدث الأجهزة والتقنيات الطبية المعتمدة عالمياً لضمان دقة التشخيص وجودة العلاج',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: '💝',
      title: 'رعاية شخصية',
      description: 'نهتم بكل مريضة كفرد فريد، ونقدم خطط علاجية مخصصة تناسب احتياجاتها الصحية الخاصة',
      color: 'from-rose-500 to-red-600'
    },
    {
      icon: '🛡️',
      title: 'بيئة آمنة وخاصة',
      description: 'نحرص على توفير بيئة طبية آمنة ومريحة تحترم خصوصية كل مريضة وتضمن راحتها التامة',
      color: 'from-fuchsia-500 to-purple-600'
    },
    {
      icon: '📱',
      title: 'حجز سهل ومريح',
      description: 'نوفر لكِ خيارات حجز متعددة عبر الواتساب والهاتف وموقعنا الإلكتروني لراحتك',
      color: 'from-pink-600 to-rose-700'
    },
    {
      icon: '🎓',
      title: 'تثقيف صحي مستمر',
      description: 'نقدم مقالات طبية موثوقة ونصائح صحية لمساعدتكِ في فهم صحتك واتخاذ قرارات واعية',
      color: 'from-rose-400 to-pink-500'
    }
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* خلفية زخرفية */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-pink-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            لماذا نحن
          </span>
          <h2 className="section-title mt-4">
            لماذا تختارين <span className="text-gradient">أنوثة كلينك</span>؟
          </h2>
          <p className="section-subtitle">
            نقدم تجربة طبية متميزة تجمع بين الخبرة الطبية العالية والرعاية الإنسانية
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden"
            >
              {/* تأثير خلفي */}
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-5 transition-opacity duration-500" 
                   style={{backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`}} />
              
              {/* الأيقونة */}
              <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-4xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                {feature.icon}
              </div>

              {/* المحتوى */}
              <h3 className="text-xl font-bold text-dark-2 mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* خط زخرفي */}
              <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
