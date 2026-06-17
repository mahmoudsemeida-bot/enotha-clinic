// === قسم الخدمات - تصميم احترافي ===
import { services } from '../data/services';
import { clinicInfo } from '../data/services';

export default function ServicesSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden" id="services" aria-label="خدماتنا الطبية">
      {/* خلفية زخرفية */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-rose-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-pink-100 rounded-full blur-3xl opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4">
        {/* العنوان */}
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            خدماتنا المتميزة
          </span>
          <h2 className="section-title mt-4">
            خدمات طبية <span className="text-gradient">شاملة</span> لصحة المرأة
          </h2>
          <div className="section-divider">
            <div className="line" />
            <div className="diamond" />
            <div className="line" />
          </div>
          <p className="section-subtitle">
            نقدم مجموعة متكاملة من الخدمات الطبية المتخصصة باستخدام أحدث التقنيات والأجهزة لضمان أفضل رعاية صحية
          </p>
        </div>

        {/* شبكة الخدمات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="card-hover bg-white rounded-3xl border border-gray-100 p-8 group relative overflow-hidden hover:border-primary/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* خلفية متدرجة عند التمرير */}
              <div className="absolute inset-0 bg-gradient-to-br from-rose-50 to-pink-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* المحتوى */}
              <div className="relative">
                {/* أيقونة الخدمة */}
                <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center text-4xl mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-dark mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* مميزات الخدمة */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#c2185b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* زر الحجز */}
                <a
                  href={`https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن خدمة ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
                >
                  استفسري الآن
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="19" y1="12" x2="5" y2="12" />
                    <polyline points="12 19 5 12 12 5" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
