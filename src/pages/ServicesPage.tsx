// === صفحة الخدمات ===
import { services, clinicInfo } from '../data/services';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <main className="min-h-screen">
      {/* بانر الصفحة */}
      <section className="gradient-bg py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">خدماتنا الطبية</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نقدم مجموعة شاملة من الخدمات الطبية المتخصصة لصحة وجمال المرأة
          </p>
        </div>
      </section>

      {/* قائمة الخدمات */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="space-y-12">
            {services.map((service, index) => (
              <article
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:direction-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center text-4xl mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-primary-dark mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 bg-accent/50 rounded-lg px-4 py-2">
                        <span className="text-primary">✓</span>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(`مرحباً، أود الاستفسار عن خدمة ${service.title}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary inline-block"
                  >
                    استفسري عن هذه الخدمة
                  </a>
                </div>

                <div className={`bg-gradient-to-br from-accent to-secondary/20 rounded-3xl p-12 flex items-center justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="text-center">
                    <div className="text-8xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-primary-dark">{service.title}</h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/hero-clinic.jpg')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            هل لديكِ استفسار عن خدماتنا؟
          </h2>
          <p className="text-white/80 text-lg mb-8">
            لا تترددي في التواصل معنا. نحن هنا لمساعدتك والإجابة على جميع أسئلتك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-primary font-bold px-8 py-4 rounded-full hover:bg-accent transition-all transform hover:scale-105 shadow-lg inline-block"
            >
              💬 تواصلي عبر الواتساب
            </a>
            <button
              onClick={() => onNavigate('contact')}
              className="border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-primary transition-all cursor-pointer"
            >
              📝 نموذج التواصل
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
