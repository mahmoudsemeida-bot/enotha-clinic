// === صفحة آراء المرضى ===
import { testimonials, clinicInfo } from '../data/services';

export default function TestimonialsPage() {
  return (
    <main className="min-h-screen">
      {/* بانر الصفحة */}
      <section className="gradient-bg py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">آراء مريضاتنا</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نفتخر بثقة مريضاتنا ونسعى دائماً لتقديم أفضل تجربة طبية ممكنة
          </p>
        </div>
      </section>

      {/* الشهادات */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          {/* إحصائيات */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {[
              { number: '5.0', label: 'متوسط التقييم', icon: '⭐' },
              { number: '+1000', label: 'مريضة سعيدة', icon: '😊' },
              { number: '100%', label: 'نسبة الرضا', icon: '💯' },
              { number: '+500', label: 'ولادة آمنة', icon: '👶' },
            ].map((stat, i) => (
              <div key={i} className="text-center bg-accent/50 rounded-2xl p-6">
                <div className="text-3xl mb-2">{stat.icon}</div>
                <div className="text-2xl font-black text-primary">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* قائمة الشهادات */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="bg-white rounded-2xl border border-gray-100 p-8 card-hover relative"
              >
                <div className="absolute top-4 left-4 text-6xl text-primary/10 font-serif leading-none">"</div>

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10">
                  {testimonial.text}
                </p>

                <div className="flex items-center gap-3 border-t border-gray-100 pt-4">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark">{testimonial.name}</h3>
                    <p className="text-xs text-gray-400">{testimonial.service}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center bg-accent rounded-3xl p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-primary-dark mb-4">
              انضمي لآلاف المريضات السعيدات
            </h2>
            <p className="text-gray-600 mb-8 max-w-xl mx-auto">
              احجزي موعدك الآن واختبري الرعاية الطبية المتميزة بنفسك
            </p>
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-block"
            >
              احجزي موعدك الآن 📱
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
