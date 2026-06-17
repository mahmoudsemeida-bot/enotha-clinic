// === قسم معرض صور العيادة ===
export default function Gallery() {
  const images = [
    {
      src: '/images/hero-clinic.jpg',
      alt: 'العيادة من الداخل',
      title: 'بيئة طبية حديثة',
      category: 'العيادة'
    },
    {
      src: '/images/service-obstetrics.jpg',
      alt: 'جهاز السونار رباعي الأبعاد',
      title: 'أجهزة سونار متطورة',
      category: 'التقنيات'
    },
    {
      src: '/images/service-cosmetic.jpg',
      alt: 'غرفة التجميل',
      title: 'غرفة تجميل متخصصة',
      category: 'الخدمات'
    },
    {
      src: '/images/about-clinic.jpg',
      alt: 'الاستقبال',
      title: 'استقبال مريح',
      category: 'العيادة'
    },
    {
      src: '/images/doctor-aya.jpg',
      alt: 'الدكتورة آية محمد',
      title: 'الدكتورة آية محمد',
      category: 'الفريق الطبي'
    },
    {
      src: '/images/blog-placeholder.jpg',
      alt: 'أجهزة طبية',
      title: 'تجهيزات متقدمة',
      category: 'التقنيات'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-rose-50 via-white to-pink-50" aria-label="معرض صور العيادة">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <span className="badge-label mb-4 inline-block">
            معرض الصور
          </span>
          <h2 className="section-title mt-4">
            تعرفي على <span className="text-gradient">عيادتنا</span>
          </h2>
          <p className="section-subtitle">
            جولة مصورة في أركان العيادة والتجهيزات الطبية الحديثة
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
                index === 0 || index === 3 ? 'md:row-span-2 md:aspect-[3/4]' : 'aspect-square'
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* المعلومات */}
              <div className="absolute bottom-0 right-0 left-0 p-6 text-white translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <span className="inline-block bg-primary/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
                  {image.category}
                </span>
                <h3 className="text-xl font-bold">{image.title}</h3>
              </div>

              {/* أيقونة التكبير */}
              <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c2185b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
