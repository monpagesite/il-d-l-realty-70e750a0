import { useEffect, useRef } from 'react';
import { Quote } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Testimonials() {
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
      id="testimonials"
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
            {siteContent.testimonials.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-100 text-lg md:text-xl text-muted"
          >
            {siteContent.testimonials.subtext}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.testimonials.items.map((testimonial, index) => (
            <div
              key={testimonial.id}
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600"
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="bg-white p-8 rounded-2xl border border-primary/8 hover:border-accent/30 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-10 h-10 text-accent/30" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-5 h-5 fill-accent"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>

                {/* Content */}
                <p className="text-base text-text leading-relaxed mb-6 flex-1">
                  "{testimonial.content}"
                </p>

                {/* Author */}
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-base font-semibold text-text">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted mt-1">{testimonial.role}</p>
                </div>
              </div>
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
