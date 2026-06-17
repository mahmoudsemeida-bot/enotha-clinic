# أنوثة كلينك - موقع طبي احترافي

<div align="center">

![أنوثة كلينك](public/images/hero-clinic.jpg)

### موقع احترافي لعيادة د. آية محمد مصطفى - أخصائية نساء وتوليد وتجميل نسائي

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8.svg)](https://tailwindcss.com/)
[![SEO](https://img.shields.io/badge/SEO-Optimized-brightgreen.svg)]()
[![RTL](https://img.shields.io/badge/RTL-Support-orange.svg)]()

</div>

---

## 📋 نظرة عامة

موقع طبي احترافي متكامل لعيادة أنوثة كلينك، مصمم خصيصاً ليخدم النساء في مصر والوطن العربي. الموقع متوافق مع معايير Google AdSense ومحسن لمحركات البحث (SEO) بشكل كامل.

## ✨ المميزات الرئيسية

### 🎨 التصميم
- ✅ تصميم عصري فاخر بألوان أنثوية راقية (وردي/ذهبي)
- ✅ متجاوب 100% مع جميع الأجهزة (موبايل، تابلت، ديسكتوب)
- ✅ تأثيرات بصرية متقدمة (Glassmorphism، أنيميشن، Gradients)
- ✅ دعم كامل للغة العربية (RTL) مع خط Cairo الاحترافي
- ✅ واجهة سهلة الاستخدام ومناسبة للنساء من جميع الأعمار

### 📰 المحتوى الطبي
- ✅ 4 مقالات طبية حصرية (كل مقال +500 كلمة)
- ✅ مراجعة طبية معتمدة لكل مقال
- ✅ إخلاء مسؤولية طبية في نهاية كل مقال
- ✅ تصنيفات واضحة للمقالات
- ✅ نظام مشاركة اجتماعية (فيسبوك، تويتر، واتساب)

### 🔍 SEO والأداء
- ✅ Schema.org Structured Data (MedicalClinic)
- ✅ Open Graph و Twitter Cards
- ✅ Meta tags شاملة ومحسنة
- ✅ تحميل سريع مع Lazy Loading للصور
- ✅ بنية HTML دلالية (Semantic)
- ✅ Canonical URLs و Robots Meta

### 🛡️ متطلبات Google AdSense
- ✅ سياسة الخصوصية
- ✅ الشروط والأحكام
- ✅ إخلاء المسؤولية الطبية
- ✅ صفحة اتصل بنا
- ✅ خريطة الموقع
- ✅ معلومات الاتصال الواضحة
- ✅ محتوى أصلي وحصري

## 🗂️ بنية المشروع

```
src/
├── components/          # المكونات القابلة لإعادة الاستخدام
│   ├── Header.tsx      # الهيدر مع القائمة
│   ├── Footer.tsx      # الفوتر مع النشرة البريدية
│   ├── HeroSection.tsx # القسم الرئيسي (البطل)
│   ├── StatsCounter.tsx # الإحصائيات المتحركة
│   ├── ServicesSection.tsx # قسم الخدمات
│   ├── WhyChooseUs.tsx # لماذا تختارينا
│   ├── AboutSection.tsx # عن العيادة
│   ├── Gallery.tsx     # معرض الصور
│   ├── TestimonialsSection.tsx # آراء المرضى
│   ├── FaqSection.tsx  # الأسئلة الشائعة
│   ├── CTASection.tsx  # الدعوة للعمل
│   ├── ArticlesPreview.tsx # معاينة المقالات
│   └── WhatsAppButton.tsx # زر الواتساب العائم
│
├── pages/              # الصفحات الكاملة
│   ├── HomePage.tsx
│   ├── AboutPage.tsx
│   ├── ServicesPage.tsx
│   ├── ArticlesPage.tsx
│   ├── ArticlePage.tsx  # صفحة المقال الكامل
│   ├── TestimonialsPage.tsx
│   ├── ContactPage.tsx
│   ├── PrivacyPage.tsx
│   ├── TermsPage.tsx
│   ├── DisclaimerPage.tsx
│   └── SitemapPage.tsx
│
├── data/               # البيانات المركزية
│   ├── articles.ts     # بيانات المقالات
│   └── services.ts     # بيانات الخدمات والشهادات
│
├── App.tsx            # التطبيق الرئيسي
├── main.tsx           # نقطة الدخول
└── index.css          # الأنماط العامة

public/
└── images/            # الصور المولدة بالـ AI
    ├── hero-clinic.jpg
    ├── doctor-aya.jpg
    ├── about-clinic.jpg
    ├── service-obstetrics.jpg
    ├── service-cosmetic.jpg
    └── blog-placeholder.jpg
```

## 🚀 التثبيت والتشغيل

### المتطلبات
- Node.js 18+ 
- npm أو yarn

### خطوات التثبيت

```bash
# 1. استنساخ المشروع
git clone <repository-url>
cd onotha-clinic

# 2. تثبيت الاعتماديات
npm install

# 3. تشغيل الموقع في وضع التطوير
npm run dev

# 4. بناء المشروع للإنتاج
npm run build

# 5. معاينة الإنتاج
npm run preview
```

## 🎨 التخصيص

### تغيير معلومات العيادة

افتح ملف `src/data/services.ts` وعدّل:

```typescript
export const clinicInfo = {
  name: 'أنوثة كلينك',
  doctorName: 'د. آية محمد مصطفى',
  specialty: 'أخصائية أمراض النساء والتوليد والتجميل النسائي',
  phone: '01000000000',
  whatsapp: '201000000000',
  email: 'info@onothaclinic.com',
  address: 'الفيوم - مصر',
  facebook: 'https://www.facebook.com/DrAyaMohamedcenterfay',
  workingHours: {
    weekdays: 'السبت - الخميس: 10:00 ص - 8:00 م',
    friday: 'الجمعة: مغلق'
  }
};
```

### إضافة مقال جديد

افتح ملف `src/data/articles.ts` وأضف مقال جديد:

```typescript
{
  id: '5',
  title: 'عنوان المقال',
  slug: 'article-slug',
  excerpt: 'مقتطف قصير يظهر في القائمة',
  category: 'اسم التصنيف',
  date: '2025-01-15',
  author: 'د. آية محمد مصطفى',
  readTime: '10 دقائق',
  image: '/images/article-image.jpg',
  metaDescription: 'وصف محركات البحث (150-160 حرف)',
  metaKeywords: 'كلمات مفتاحية, مفصولة, بفواصل',
  content: `
    <h2>العنوان الرئيسي الأول</h2>
    <p>محتوى الفقرة...</p>
    <h3>عنوان فرعي</h3>
    <ul>
      <li>عنصر قائمة</li>
    </ul>
  `
}
```

### تغيير الألوان

افتح `src/index.css` وعدّل الألوان في `@theme`:

```css
@theme {
  --color-primary: #c2185b;        /* اللون الأساسي */
  --color-primary-light: #e91e8a;  /* الفاتح */
  --color-primary-dark: #880e4f;   /* الداكن */
  --color-secondary: #f8bbd0;      /* الثانوي */
  --color-accent: #fce4ec;         /* التمييز */
  --color-gold: #d4a574;           /* الذهبي */
}
```

## 📱 الصفحات المتاحة

1. **الرئيسية** - بانر هيرو، إحصائيات، خدمات، مميزات، معرض، مقالات، شهادات، FAQ
2. **عن العيادة** - معلومات الدكتورة، الرؤية والرسالة
3. **الخدمات** - 6 خدمات طبية تفصيلية
4. **المقالات** - قائمة جميع المقالات
5. **صفحة المقال** - محتوى كامل مع مراجعة طبية وإخلاء مسؤولية
6. **آراء المرضى** - شهادات مع إحصائيات
7. **اتصلي بنا** - نموذج تواصل + معلومات
8. **سياسة الخصوصية** ✅
9. **الشروط والأحكام** ✅
10. **إخلاء المسؤولية** ✅
11. **خريطة الموقع** ✅

## 🎯 نصائح التحسين

### SEO
- أضف `robots.txt` و `sitemap.xml` عند النشر
- استخدم Google Search Console لتتبع الأداء
- أضف محتوى جديد بانتظام (مقال أسبوعياً)
- احصل على روابط خلفية من مواقع طبية موثوقة

### الأداء
- استخدم صور WebP بدلاً من JPG
- فعّل CDN للاستضافة
- استخدم Service Worker للتخزين المؤقت
- فعّل Gzip/Brotli compression

### الأمان
- استخدم HTTPS دائماً
- حدّث الاعتماديات بانتظام (`npm audit fix`)
- أضف CSP (Content Security Policy) headers
- تأكد من تحديث بيانات الاتصال بانتظام

## 🌐 النشر

### Vercel (موصى به)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### GitHub Pages
```bash
npm run build
# ارفع مجلد dist/ على gh-pages branch
```

## 🔮 التطوير المستقبلي

- [ ] إضافة نظام حجز مواعيد أونلاين
- [ ] تكامل مع Google Calendar
- [ ] نظام إدارة محتوى (CMS) للمقالات
- [ ] دردشة مباشرة مع المريضة
- [ ] تطبيق موبايل (React Native)
- [ ] بوابة المريضة الإلكترونية
- [ ] نظام دفع إلكتروني
- [ ] تكامل مع أنظمة السجلات الطبية

## 📄 الترخيص

جميع الحقوق محفوظة © 2025 أنوثة كلينك - د. آية محمد مصطفى

## 👩‍⚕️ التواصل

- 📞 الهاتف: 01000000000
- 💬 واتساب: +201000000000
- 📧 البريد: info@onothaclinic.com
- 📍 العنوان: الفيوم - مصر
- 📘 فيسبوك: [DrAyaMohamedcenterfay](https://www.facebook.com/DrAyaMohamedcenterfay)

---

<div align="center">

**صُنع بـ ❤️ لصحة وجمال المرأة العربية**

</div>
