// === صفحة عن العيادة ===
import { clinicInfo } from '../data/services';

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="min-h-screen">
      {/* بانر الصفحة */}
      <section className="gradient-bg py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-primary-dark mb-4">عن {clinicInfo.name}</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            تعرفي على قصتنا ورسالتنا في تقديم أفضل رعاية طبية للمرأة
          </p>
        </div>
      </section>

      {/* قسم الدكتورة */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img
                src="/images/doctor-aya.jpg"
                alt="دكتورة آية محمد مصطفى - أخصائية نساء وتوليد وتجميل نسائي"
                className="w-full h-[500px] object-cover rounded-3xl shadow-xl"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 z-10">
                <div className="flex items-center gap-2 text-yellow-500 text-lg">★★★★★</div>
                <p className="text-sm text-gray-600 mt-1">تقييم المرضى</p>
              </div>
            </div>

            <div>
              <span className="inline-block bg-accent text-primary font-semibold text-sm px-4 py-1 rounded-full mb-4">
                تعرفي على طبيبتك
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-primary-dark mb-6">
                {clinicInfo.doctorName}
              </h2>
              <h3 className="text-xl text-primary mb-6">{clinicInfo.specialty}</h3>

              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  الدكتورة آية محمد مصطفى هي أخصائية متميزة في مجال أمراض النساء والتوليد والتجميل النسائي. 
                  تتمتع بخبرة واسعة تمتد لأكثر من عشر سنوات في تقديم الرعاية الطبية الشاملة للمرأة في مختلف مراحل حياتها.
                </p>
                <p>
                  تخرجت من كلية الطب وحصلت على تخصصها في أمراض النساء والتوليد، ثم واصلت تطوير مهاراتها 
                  في مجال التجميل النسائي من خلال الدورات التدريبية والمؤتمرات الطبية المحلية والدولية.
                </p>
                <p>
                  تؤمن الدكتورة آية بأن كل امرأة تستحق رعاية طبية متميزة في بيئة آمنة ومريحة تحترم 
                  خصوصيتها. ولذلك أسست عيادة أنوثة كلينك لتكون وجهة طبية متكاملة تلبي جميع احتياجات المرأة الصحية والتجميلية.
                </p>
              </div>

              {/* المؤهلات */}
              <div className="mt-8 space-y-3">
                <h4 className="font-bold text-primary-dark">المؤهلات والتخصصات:</h4>
                {[
                  'بكالوريوس الطب والجراحة',
                  'أخصائية أمراض نساء وتوليد',
                  'دبلوم التجميل النسائي',
                  'عضو الجمعية المصرية لأمراض النساء والتوليد',
                  'حاصلة على شهادات تدريبية في السونار ثلاثي ورباعي الأبعاد',
                ].map((q, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* رؤيتنا ورسالتنا */}
      <section className="py-16 gradient-bg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🎯',
                title: 'رسالتنا',
                text: 'تقديم رعاية طبية نسائية شاملة ومتميزة تجمع بين الخبرة العلمية والتعامل الإنساني الراقي، مع الحرص على استخدام أحدث التقنيات الطبية المعتمدة عالمياً.'
              },
              {
                icon: '👁️',
                title: 'رؤيتنا',
                text: 'أن نكون الخيار الأول والأمثل لكل امرأة تبحث عن رعاية صحية متميزة في مجال النساء والتوليد والتجميل النسائي في مصر والمنطقة العربية.'
              },
              {
                icon: '💎',
                title: 'قيمنا',
                text: 'التميز والجودة في الخدمة الطبية، احترام خصوصية المريضة، الأمانة والمصداقية، التطوير المستمر، والتعامل الإنساني الراقي مع كل مريضة.'
              }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-sm text-center">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-primary-dark mb-4">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* العيادة */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-accent text-primary font-semibold text-sm px-4 py-1 rounded-full mb-4">
                العيادة
              </span>
              <h2 className="text-3xl font-bold text-primary-dark mb-6">بيئة طبية حديثة ومريحة</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                تم تجهيز عيادة أنوثة كلينك بأحدث الأجهزة والتقنيات الطبية لضمان تقديم أفضل رعاية ممكنة. 
                صُممت العيادة لتوفير بيئة مريحة وآمنة تحترم خصوصية كل مريضة.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🔬', label: 'أجهزة سونار حديثة' },
                  { icon: '💉', label: 'أحدث أجهزة الليزر' },
                  { icon: '🛡️', label: 'معايير تعقيم عالية' },
                  { icon: '🌸', label: 'بيئة مريحة وخاصة' },
                  { icon: '👩‍⚕️', label: 'فريق طبي نسائي' },
                  { icon: '📱', label: 'حجز إلكتروني سهل' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="text-lg">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate('contact')}
                className="btn-primary mt-8 cursor-pointer"
              >
                احجزي زيارتك الآن
              </button>
            </div>

            <img
              src="/images/hero-clinic.jpg"
              alt="عيادة أنوثة كلينك من الداخل"
              className="w-full h-[400px] object-cover rounded-3xl shadow-xl"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
