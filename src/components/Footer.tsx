// === مكون الفوتر ===
import { useState } from 'react';
import { clinicInfo } from '../data/services';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative gradient-dark text-white overflow-hidden">
      {/* خلفية زخرفية */}
      <div className="absolute inset-0 pattern-dots opacity-20" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl" />

      {/* موجة علوية */}
      <div className="relative">
        <svg viewBox="0 0 1440 80" className="w-full h-auto block -mb-1">
          <path
            fill="white"
            d="M0,32L60,37.3C120,43,240,53,360,53.3C480,53,600,43,720,42.7C840,43,960,53,1080,53.3C1200,53,1320,43,1380,37.3L1440,32L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z"
          />
        </svg>
      </div>

      {/* نشرة إخبارية */}
      <div className="relative max-w-7xl mx-auto px-4 -mt-4 mb-12">
        <div className="glass rounded-3xl p-8 md:p-10 border border-white/20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">📬 النشرة الصحية</h3>
              <p className="text-white/80">اشتركي للحصول على أحدث النصائح الطبية والمقالات الحصرية</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
                dir="ltr"
              />
              <button type="submit" className="btn-primary whitespace-nowrap">
                اشتركي
              </button>
            </form>
          </div>
          {subscribed && (
            <div className="mt-4 text-center bg-green-500/20 text-green-300 rounded-xl p-3">
              ✅ شكراً لاشتراكك! سنرسل لكِ أحدث المقالات قريباً.
            </div>
          )}
        </div>
      </div>

      {/* القسم الرئيسي */}
      <div className="relative max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* معلومات العيادة */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-black shadow-lg">
                أ
              </div>
              <div>
                <h3 className="text-xl font-bold">{clinicInfo.name}</h3>
                <p className="text-xs text-white/60">{clinicInfo.doctorName}</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              عيادة متخصصة في أمراض النساء والتوليد والتجميل النسائي. نقدم رعاية طبية شاملة ومتكاملة لكل امرأة بأحدث التقنيات الطبية العالمية.
            </p>
            <div className="flex gap-3">
              {[
                { icon: '📘', label: 'فيسبوك', url: clinicInfo.facebook, color: 'hover:bg-blue-600' },
                { icon: '💬', label: 'واتساب', url: `https://wa.me/${clinicInfo.whatsapp}`, color: 'hover:bg-green-600' },
                { icon: '📷', label: 'انستجرام', url: '#', color: 'hover:bg-pink-600' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center ${social.color} transition-all duration-300 hover:-translate-y-1`}
                  aria-label={social.label}
                >
                  <span className="text-lg">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-3 inline-block">
              <span className="relative z-10">روابط سريعة</span>
              <span className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-gradient-to-l from-primary to-transparent" />
            </h3>
            <ul className="space-y-3">
              {[
                { id: 'home', label: 'الرئيسية' },
                { id: 'about', label: 'عن العيادة' },
                { id: 'services', label: 'خدماتنا' },
                { id: 'articles', label: 'المقالات الطبية' },
                { id: 'testimonials', label: 'آراء المرضى' },
                { id: 'contact', label: 'اتصلي بنا' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-white/70 hover:text-white hover:translate-x-[-4px] transition-all duration-300 text-sm flex items-center gap-2 cursor-pointer group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* صفحات قانونية */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-3 inline-block">
              <span className="relative z-10">صفحات مهمة</span>
              <span className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-gradient-to-l from-primary to-transparent" />
            </h3>
            <ul className="space-y-3">
              {[
                { id: 'privacy', label: 'سياسة الخصوصية' },
                { id: 'terms', label: 'الشروط والأحكام' },
                { id: 'disclaimer', label: 'إخلاء المسؤولية' },
                { id: 'sitemap', label: 'خريطة الموقع' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="text-white/70 hover:text-white hover:translate-x-[-4px] transition-all duration-300 text-sm flex items-center gap-2 cursor-pointer group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* تواصلي معنا */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative pb-3 inline-block">
              <span className="relative z-10">تواصلي معنا</span>
              <span className="absolute bottom-0 right-0 w-1/2 h-0.5 bg-gradient-to-l from-primary to-transparent" />
            </h3>
            <div className="space-y-4">
              {[
                { icon: '📍', label: 'العنوان', value: clinicInfo.address },
                { icon: '📞', label: 'الهاتف', value: clinicInfo.phone, dir: 'ltr', link: `tel:${clinicInfo.phone}` },
                { icon: '📧', label: 'البريد', value: clinicInfo.email, dir: 'ltr', link: `mailto:${clinicInfo.email}` },
                { icon: '🕐', label: 'العمل', value: `${clinicInfo.workingHours.weekdays}\n${clinicInfo.workingHours.friday}` },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link || '#'}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-white/50 mb-1">{item.label}</p>
                    <p className="text-sm text-white/80 whitespace-pre-line group-hover:text-white transition-colors" dir={item.dir || 'rtl'}>
                      {item.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="relative border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm text-center md:text-right">
            © {new Date().getFullYear()} {clinicInfo.name} - جميع الحقوق محفوظة.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>تم التصميم بـ ❤️ للمرأة العربية</span>
            <span className="hidden md:inline">•</span>
            <span>آخر تحديث: يناير 2025</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
