// === قسم البطل / الهيرو ===
import { clinicInfo } from '../data/services';

interface HeroSectionProps {
  onNavigate: (page: string) => void;
}

export default function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section className="relative min-h-[95vh] flex items-center overflow-hidden" aria-label="القسم الرئيسي">
      {/* طبقات الخلفية */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-pink-50" />
      <div className="absolute inset-0 pattern-dots opacity-30" />
      
      {/* أشكال زخرفية متحركة */}
      <div className="absolute top-20 right-[10%] w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-20 left-[5%] w-96 h-96 bg-rose-300/20 rounded-full blur-3xl animate-float" />
      <div className="absolute top-1/3 left-[30%] w-48 h-48 bg-gold/10 rounded-full blur-2xl animate-float-slow" />
      
      {/* عناصر زخرفية هندسية */}
      <div className="absolute top-20 left-20 w-20 h-20 border-2 border-primary/20 rounded-full animate-rotate-slow" />
      <div className="absolute bottom-40 right-32 w-16 h-16 border-2 border-primary/30 rotate-45 animate-float" />

      <div className="relative max-w-7xl mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        {/* المحتوى النصي */}
        <div className="text-center lg:text-right order-2 lg:order-1">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6 shadow-lg">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-soft" />
            <span className="text-sm font-semibold text-gray-700">متاح الحجز الآن</span>
          </div>
          
          {/* العنوان الرئيسي */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 tracking-tight">
            <span className="block text-dark">
              عيادة <span className="text-gradient">أنوثة</span>
            </span>
            <span className="block text-3xl md:text-4xl lg:text-5xl mt-3 font-bold text-gray-700">
              لصحة وجمال المرأة
            </span>
          </h1>
          
          {/* اسم الطبيبة */}
          <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
            <div className="h-px w-12 bg-gradient-to-l from-primary to-transparent" />
            <h2 className="text-xl md:text-2xl font-bold text-gray-600">
              {clinicInfo.doctorName}
            </h2>
            <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
          </div>
          
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            {clinicInfo.specialty}. نقدم رعاية طبية شاملة ومتميزة لكل امرأة بأحدث التقنيات والأجهزة العالمية في بيئة طبية آمنة ومريحة.
          </p>

          {/* الأزرار */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}?text=مرحباً، أود حجز موعد في عيادة أنوثة كلينك`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              احجزي موعدك الآن
            </a>
            <button
              onClick={() => onNavigate('services')}
              className="btn-outline text-base cursor-pointer"
            >
              تعرفي على خدماتنا
            </button>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto lg:mx-0">
            {[
              { number: '+1000', label: 'مريضة سعيدة' },
              { number: '+500', label: 'ولادة آمنة' },
              { number: '+10', label: 'سنوات خبرة' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-gradient mb-1">{stat.number}</div>
                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* الصورة */}
        <div className="relative order-1 lg:order-2">
          <div className="relative w-full max-w-lg mx-auto">
            {/* إطار زخرفي متعدد الطبقات */}
            <div className="absolute -top-6 -right-6 w-full h-full rounded-[2.5rem] border-2 border-primary/20 animate-float-slow" />
            <div className="absolute -bottom-6 -left-6 w-full h-full rounded-[2.5rem] border-2 border-rose-300/30 animate-float" />
            <div className="absolute top-1/2 -translate-y-1/2 -left-8 w-32 h-32 rounded-full gradient-gold opacity-60 blur-2xl" />
            
            {/* الصورة الرئيسية */}
            <img
              src="/images/doctor-aya.jpg"
              alt="دكتورة آية محمد مصطفى - أخصائية نساء وتوليد وتجميل نسائي"
              className="w-full h-[550px] object-cover rounded-[2.5rem] shadow-2xl relative z-10"
              loading="eager"
            />
            
            {/* بطاقة عائمة - التقييم */}
            <div className="absolute -bottom-6 -right-6 glass rounded-2xl shadow-2xl p-5 z-20 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl shadow-lg">
                  ⭐
                </div>
                <div>
                  <div className="font-black text-dark text-lg">تقييم المرضى</div>
                  <div className="text-yellow-500 text-sm font-bold">★★★★★ 5.0</div>
                </div>
              </div>
            </div>

            {/* بطاقة عائمة - الخبرة */}
            <div className="absolute -top-6 -left-6 glass rounded-2xl shadow-2xl p-4 z-20 animate-float-slow">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center text-white text-xl">
                  🏆
                </div>
                <div>
                  <div className="font-black text-dark">+10 سنوات</div>
                  <div className="text-xs text-gray-600">خبرة طبية</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* موجة سفلية */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            fill="white"
            d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
          />
        </svg>
      </div>
    </section>
  );
}
