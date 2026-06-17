// === قسم الإحصائيات المتحركة ===
import { useEffect, useState, useRef } from 'react';

interface StatProps {
  value: number;
  suffix?: string;
  label: string;
  icon: string;
}

const stats: StatProps[] = [
  { value: 15, suffix: '+', label: 'سنة خبرة', icon: '🏆' },
  { value: 5000, suffix: '+', label: 'مريضة سعيدة', icon: '😊' },
  { value: 98, suffix: '%', label: 'نسبة الرضا', icon: '⭐' },
  { value: 3000, suffix: '+', label: 'ولادة آمنة', icon: '👶' }
];

function AnimatedNumber({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // استخدام easeOutQuad لتأثير سلس
      const easeOut = 1 - Math.pow(1 - progress, 2);
      setCount(Math.floor(easeOut * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(value);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString('ar-EG')}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* خلفية متدرجة داكنة */}
      <div className="absolute inset-0 gradient-dark" />
      <div className="absolute inset-0 pattern-dots" />
      
      {/* عناصر زخرفية */}
      <div className="absolute top-10 right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float-slow" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-pink-500/20 rounded-full blur-3xl animate-float" />

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* أيقونة */}
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-500">
                {stat.icon}
              </div>

              {/* الرقم */}
              <div className="text-4xl md:text-5xl font-black text-white mb-2 leading-tight">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>

              {/* الوصف */}
              <div className="text-white/70 font-medium">
                {stat.label}
              </div>

              {/* خط زخرفي */}
              <div className="mt-4 h-1 w-12 bg-gradient-to-r from-primary to-primary-light rounded-full group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
