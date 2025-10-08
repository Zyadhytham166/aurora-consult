import { useEffect, useState, useRef } from 'react';
import { Award, Users, Building2, CheckCircle } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: 15,
    suffix: '+',
    label: 'Years of Experience',
    color: 'text-primary',
  },
  {
    icon: CheckCircle,
    value: 50,
    suffix: '+',
    label: 'Government Projects',
    color: 'text-accent',
  },
  {
    icon: Users,
    value: 30,
    suffix: '+',
    label: 'Certified Consultants',
    color: 'text-primary',
  },
  {
    icon: Building2,
    value: 8,
    suffix: '+',
    label: 'Sectors Served',
    color: 'text-accent',
  },
];

function CountUp({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, hasStarted]);

  return <span ref={countRef}>{count}</span>;
}

export default function Stats() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="text-center glass-card p-8 hover-lift animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card mb-6 ${stat.color}`}>
                  <Icon size={32} />
                </div>

                {/* Value */}
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                  <CountUp end={stat.value} />
                  {stat.suffix}
                </div>

                {/* Label */}
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
