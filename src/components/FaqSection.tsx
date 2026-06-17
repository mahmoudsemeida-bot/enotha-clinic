// === قسم الأسئلة الشائعة ===
import { useState } from 'react';

const faqs = [
  {
    question: 'هل يمكنني حجز موعد عبر الإنترنت؟',
    answer: 'نعم، يمكنك حجز موعدك بسهولة عبر الواتساب أو من خلال نموذج التواصل في موقعنا. سنقوم بتأكيد موعدك في أقرب وقت ممكن.'
  },
  {
    question: 'ما هي ساعات العمل في العيادة؟',
    answer: 'نعمل من السبت إلى الخميس من الساعة 10 صباحاً حتى 8 مساءً. الجمعة مغلق. في حالات الطوارئ، يمكنك التواصل معنا عبر الواتساب في أي وقت.'
  },
  {
    question: 'هل تقدمون خدمات متابعة الحمل الكاملة؟',
    answer: 'نعم، نقدم رعاية شاملة للحمل تشمل المتابعة الدورية، السونار ثلاثي ورباعي الأبعاد، الفحوصات المخبرية، والتوجيه الغذائي والصحي طوال فترة الحمل.'
  },
  {
    question: 'هل عمليات التجميل النسائي آمنة؟',
    answer: 'نعم، جميع إجراءات التجميل النسائي التي نقدمها آمنة ومعتمدة، وتجري باستخدام أحدث التقنيات مثل الليزر والترددات الراديوية. نضمن لكِ بيئة طبية آمنة ورعاية متخصصة.'
  },
  {
    question: 'ما هي تكلفة الاستشارة الطبية؟',
    answer: 'تختلف التكلفة حسب نوع الخدمة المطلوبة. يمكنك التواصل معنا للحصول على معلومات تفصيلية عن الأسعار. نقدم خطط دفع مرنة للحالات التي تحتاج متابعة طويلة الأمد.'
  },
  {
    question: 'هل يمكنني إجراء الفحوصات المخبرية في العيادة؟',
    answer: 'نعم، نوفر في العيادة خدمات سحب العينات وإجراء بعض الفحوصات الأساسية. للفحوصات المتخصصة، نتعامل مع معامل شريكة معتمدة لضمان أعلى دقة في النتائج.'
  },
  {
    question: 'هل العيادة مجهزة للولادات؟',
    answer: 'العيادة متخصصة في متابعة الحمل والولادات الطبيعية. للولادات القيصرية أو الحالات الحرجة، نتعاون مع مستشفيات متخصصة ونرافق المريضات طوال العملية.'
  },
  {
    question: 'هل يمكنني جلب مرافق معي أثناء الزيارة؟',
    answer: 'بالتأكيد، نرحب بحضور مرافق معكِ خلال الزيارة. نحرص على توفير بيئة مريحة وخاصة لجميع مريضاتنا.'
  }
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white" aria-label="الأسئلة الشائعة">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="badge-label mb-4 inline-block">
            الأسئلة الشائعة
          </span>
          <h2 className="section-title mt-4">
            إجابات على <span className="text-gradient">أسئلتك</span>
          </h2>
          <p className="section-subtitle">
            جمعنا لكِ أكثر الأسئلة شيوعاً لنساعدكِ في معرفة المزيد عن خدماتنا
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-rose-50 to-white rounded-2xl border border-rose-100 overflow-hidden transition-all duration-300 hover:shadow-lg"
            >
              <button
                onClick={() => toggleFaq(index)}
                className="w-full text-right p-6 flex items-center justify-between gap-4 cursor-pointer group"
                aria-expanded={openIndex === index}
              >
                <h3 className="font-bold text-lg text-dark-2 group-hover:text-primary transition-colors">
                  {faq.question}
                </h3>
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-primary text-white rotate-180'
                      : 'bg-accent text-primary'
                  }`}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </button>
              
              <div
                className={`faq-content ${openIndex === index ? 'open' : ''}`}
              >
                <div className="px-6 pb-6 pt-2">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
