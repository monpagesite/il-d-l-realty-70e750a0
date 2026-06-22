import { useEffect, useRef } from 'react';
import { ShieldCheck, Users, FileText, Clock, LucideIcon } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  Users,
  FileText,
  Clock,
};

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-choose-us"
      ref={sectionRef}
      className="bg-background py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 font-serif text-4xl md:text-5xl font-bold text-primary tracking-tight"
          >
            {siteContent.whyChooseUs.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-100 text-lg md:text-xl text-muted"
          >
            {siteContent.whyChooseUs.subtext}
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {siteContent.whyChooseUs.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon];
            return (
              <div
                key={pillar.id}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-600 group"
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="flex gap-6 p-8 rounded-2xl border border-primary/8 bg-white hover:border-accent/30 hover:shadow-lg transition-all duration-300">
                  {/* Icon */}
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 space-y-2">
                    <h3 className="text-2xl font-semibold text-text group-hover:text-accent transition-colors duration-300">
                      {pillar.title}
                    </h3>
                    <p className="text-base text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
      `}</style>
    </section>
  );
}
