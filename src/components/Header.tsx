// === مكون الهيدر / القائمة العلوية - تصميم احترافي ===
import { useState, useEffect } from 'react';
import { clinicInfo } from '../data/services';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // مراقبة التمرير لتغيير مظهر الهيدر
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'الرئيسية', icon: '🏠' },
    { id: 'about', label: 'عن العيادة', icon: '👩‍⚕️' },
    { id: 'services', label: 'خدماتنا', icon: '⚕️' },
    { id: 'articles', label: 'المقالات', icon: '📰' },
    { id: 'testimonials', label: 'آراء المرضى', icon: '⭐' },
    { id: 'contact', label: 'اتصلي بنا', icon: '📞' },
  ];

  return (
    <>
      {/* شريط المعلومات العلوي */}
      <div className="gradient-dark text-white text-xs md:text-sm py-2 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href={`tel:${clinicInfo.phone}`} className="flex items-center gap-2 hover:text-rose-300 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span dir="ltr">{clinicInfo.phone}</span>
            </a>
            <span className="flex items-center gap-2">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {clinicInfo.address}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 text-white/80">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {clinicInfo.workingHours.weekdays}
            </span>
            <div className="h-3 w-px bg-white/20" />
            <a
              href={clinicInfo.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-rose-300 transition-colors"
              aria-label="صفحة الفيسبوك"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              فيسبوك
            </a>
          </div>
        </div>
      </div>

      {/* القائمة الرئيسية */}
      <header
        className={`sticky top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass shadow-xl'
            : 'bg-white/90 backdrop-blur-sm'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* الشعار */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative">
              <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center text-white text-xl font-black shadow-lg group-hover:scale-110 transition-transform">
                أ
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </div>
            <div className="text-right">
              <h1 className="text-lg md:text-xl font-black text-gradient leading-tight">
                {clinicInfo.name}
              </h1>
              <p className="text-[10px] md:text-xs text-gray-500 font-medium">{clinicInfo.specialty}</p>
            </div>
          </button>

          {/* روابط التنقل - شاشة كبيرة */}
          <div className="hidden lg:flex items-center gap-1 bg-white/50 backdrop-blur-sm rounded-full p-1.5 border border-gray-100">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer whitespace-nowrap ${
                  currentPage === link.id
                    ? 'gradient-primary text-white shadow-md scale-105'
                    : 'text-gray-700 hover:bg-accent hover:text-primary'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* زر الحجز */}
          <a
            href={`https://wa.me/${clinicInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary text-sm"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"/>
            </svg>
            احجزي موعدك
          </a>

          {/* زر القائمة المتنقلة */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-accent transition-colors cursor-pointer"
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isMenuOpen}
          >
            <div className="w-6 h-5 flex flex-col justify-between relative">
              <span
                className={`h-0.5 bg-primary-dark rounded-full transition-all duration-300 origin-center ${
                  isMenuOpen ? 'rotate-45 translate-y-[9px]' : ''
                }`}
              />
              <span
                className={`h-0.5 bg-primary-dark rounded-full transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0 scale-0' : ''
                }`}
              />
              <span
                className={`h-0.5 bg-primary-dark rounded-full transition-all duration-300 origin-center ${
                  isMenuOpen ? '-rotate-45 -translate-y-[9px]' : ''
                }`}
              />
            </div>
          </button>
        </nav>

        {/* القائمة المتنقلة */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isMenuOpen ? 'max-h-[500px] border-t border-gray-100' : 'max-h-0'
          }`}
        >
          <div className="px-4 py-6 space-y-2 bg-white">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setIsMenuOpen(false);
                }}
                className={`flex items-center gap-3 w-full text-right px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  currentPage === link.id
                    ? 'gradient-primary text-white shadow-md'
                    : 'text-gray-700 hover:bg-accent'
                }`}
              >
                <span className="text-lg">{link.icon}</span>
                {link.label}
              </button>
            ))}
            <a
              href={`https://wa.me/${clinicInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 btn-primary text-sm mt-4"
            >
              💬 احجزي موعدك الآن
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
