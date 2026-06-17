// === قسم آراء المرضى - تصميم احترافي ===
import { testimonials } from '../data/services';

export default function TestimonialsSection() {
  return (
    <section className="py-20 relative overflow-hidden gradient-bg" id="testimonials" aria-label="آراء وتجارب المرضى">
      {/* خلفية زخرفية */}
      <div className="absolute top-10 right-0 w-72 h-72 bg-white/30 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            آراء مرضانا
          </span>
          <h2 className="section-title mt-4">
            ماذا يقلن <span className="text-gradient">عنا</span>؟
          </h2>
          <div className="section-divider">
            <div className="line" />
            <div className="diamond" />
            <div className="line" />
          </div>
          <p className="section-subtitle">
            نفتخر بثقة مريضاتنا ونسعى دائماً لتقديم أفضل رعاية طبية ممكنة
          </p>
        </div>

        {/* إحصائيات التقييم */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-12 max-w-2xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <span className="text-5xl font-black text-gradient">5.0</span>
                <div className="text-yellow-500 text-2xl">★★★★★</div>
              </div>
              <p className="text-gray-600 text-sm">متوسط تقييم المريضات</p>
            </div>
            <div className="h-px md:h-16 md:w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-black text-dark mb-1">+1000</div>
              <p className="text-gray-600 text-sm">مريضة سعيدة</p>
            </div>
            <div className="h-px md:h-16 md:w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-3xl font-black text-dark mb-1">98%</div>
              <p className="text-gray-600 text-sm">نسبة الرضا</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.id}
              className={`bg-white rounded-3xl p-8 shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group ${
                index === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* خلفية متدرجة خفيفة */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-rose-100 to-pink-50 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />

              {/* علامة الاقتباس */}
              <div className="relative">
                <div className="absolute -top-2 right-0 text-7xl text-primary/10 font-serif leading-none">"</div>
                
                {/* النجوم */}
                <div className="flex gap-1 mb-4 pt-4">
                  {Array.from({ length: testimonial.rating }, (_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                {/* النص */}
                <p className="text-gray-700 text-sm leading-relaxed mb-6 relative z-10 min-h-[80px]">
                  {testimonial.text}
                </p>

                {/* معلومات المريضة */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold shadow-md">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-dark">{testimonial.name}</h4>
                    <p className="text-xs text-gray-500">{testimonial.service}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
