import { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties() {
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
      id="featured-properties"
      ref={sectionRef}
      className="bg-surface py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 font-serif text-4xl md:text-5xl font-bold text-primary tracking-tight"
          >
            {siteContent.featuredProperties.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-100 text-lg md:text-xl text-muted"
          >
            {siteContent.featuredProperties.subtext}
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.featuredProperties.properties.map((property, index) => (
            <div
              key={property.id}
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <PropertyCard property={property} />
            </div>
          ))}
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
