// === صفحة اتصلي بنا ===
import { useState } from 'react';
import { clinicInfo } from '../data/services';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // إرسال البيانات عبر الواتساب
    const text = `مرحباً، أود التواصل مع عيادة أنوثة كلينك
الاسم: ${formData.name}
الهاتف: ${formData.phone}
البريد: ${formData.email}
الخدمة: ${formData.service}
الرسالة: ${formData.message}`;
    
    window.open(`https://wa.me/${clinicInfo.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <main className="min-h-screen">
      {/* بانر الصفحة */}
      <section className="gradient-bg py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">
            اتصلي بنا
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            يسعدنا تواصلك معنا. اختاري الطريقة الأنسب لكِ وسنرد عليكِ في أقرب وقت
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* نموذج التواصل */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12">
                <h2 className="text-2xl font-bold text-primary-dark mb-2">أرسلي رسالتك</h2>
                <p className="text-gray-500 mb-8">املئي النموذج التالي وسنتواصل معكِ في أقرب وقت</p>

                {submitted && (
                  <div className="bg-green-50 text-green-700 rounded-xl p-4 mb-6 flex items-center gap-2">
                    ✅ تم إرسال رسالتك بنجاح! سنتواصل معكِ قريباً.
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        الاسم الكامل *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="أدخلي اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        رقم الهاتف *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="01xxxxxxxxx"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors"
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                        الخدمة المطلوبة *
                      </label>
                      <select
                        id="service"
                        required
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white"
                      >
                        <option value="">اختاري الخدمة</option>
                        <option value="متابعة حمل">متابعة حمل</option>
                        <option value="ولادة">ولادة طبيعية / قيصرية</option>
                        <option value="أمراض نساء">أمراض نساء</option>
                        <option value="علاج عقم">علاج عقم وتأخر إنجاب</option>
                        <option value="تجميل نسائي">تجميل نسائي</option>
                        <option value="جراحة مناظير">جراحة مناظير</option>
                        <option value="فحص دوري">فحص دوري</option>
                        <option value="استشارة عامة">استشارة عامة</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      رسالتك
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors resize-none"
                      placeholder="اكتبي رسالتك هنا..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full md:w-auto cursor-pointer">
                    إرسال الرسالة 📩
                  </button>
                </form>
              </div>
            </div>

            {/* معلومات التواصل */}
            <div className="lg:col-span-1 space-y-6">
              {[
                {
                  icon: '📍',
                  title: 'العنوان',
                  content: clinicInfo.address,
                  link: '#',
                },
                {
                  icon: '📞',
                  title: 'الهاتف',
                  content: clinicInfo.phone,
                  link: `tel:${clinicInfo.phone}`,
                },
                {
                  icon: '💬',
                  title: 'واتساب',
                  content: 'تواصلي عبر الواتساب',
                  link: `https://wa.me/${clinicInfo.whatsapp}`,
                },
                {
                  icon: '📧',
                  title: 'البريد الإلكتروني',
                  content: clinicInfo.email,
                  link: `mailto:${clinicInfo.email}`,
                },
                {
                  icon: '📘',
                  title: 'فيسبوك',
                  content: 'تابعينا على فيسبوك',
                  link: clinicInfo.facebook,
                },
                {
                  icon: '🕐',
                  title: 'مواعيد العمل',
                  content: `${clinicInfo.workingHours.weekdays}\n${clinicInfo.workingHours.friday}`,
                  link: '#',
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target={item.link.startsWith('http') ? '_blank' : undefined}
                  rel={item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-start gap-4 bg-white rounded-2xl border border-gray-100 p-6 card-hover block"
                >
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-primary-dark mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 whitespace-pre-line">{item.content}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
