import { ArrowRight, Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useEffect, useRef } from 'react';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = contentRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleScroll = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-background overflow-hidden pt-20">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent opacity-50"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          {/* Left Column - Content */}
          <div className="md:col-span-7 space-y-8" ref={contentRef}>
            {/* Badge */}
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-600">
              <span className="inline-block text-xs uppercase tracking-[0.15em] text-accent font-medium bg-accent/10 px-4 py-2 rounded-full">
                {siteContent.hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600 delay-200 font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-[1.1] tracking-tight max-w-[680px]"
            >
              Find Your Home in Lagos & Ibadan with{' '}
              <span className="text-accent">Agents Who Know</span> Every
              Neighborhood
            </h1>

            {/* Subtext */}
            <p
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600 delay-300 text-lg md:text-xl text-muted leading-relaxed max-w-[560px]"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600 delay-400 flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={() => handleScroll('#featured-properties')}
                className="group inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-medium text-base hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <span>{siteContent.hero.primaryCTA}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <a
                href={`tel:${siteContent.phone.replace(/-/g, '')}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary bg-transparent px-8 py-4 rounded-full font-medium text-base hover:bg-primary hover:text-white transition-all duration-200"
              >
                <Phone className="w-5 h-5" />
                <span>{siteContent.hero.secondaryCTA}</span>
              </a>
            </div>
          </div>

          {/* Right Column - Visual Element */}
          <div
            data-reveal
            className="md:col-span-5 opacity-0 transition-all duration-600 delay-500"
          >
            <div className="relative">
              {/* Decorative property cards */}
              <div className="relative h-[400px] md:h-[500px]">
                <div className="absolute top-0 right-0 w-[280px] h-[210px] rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
                    alt="Modern Lagos property"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-sm">
                      Modern Apartments
                    </p>
                    <p className="text-white/80 text-xs">Victoria Island</p>
                  </div>
                </div>

                <div className="absolute top-32 left-0 w-[280px] h-[210px] rounded-2xl overflow-hidden shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
                    alt="Luxury Lagos home"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-sm">
                      Luxury Duplexes
                    </p>
                    <p className="text-white/80 text-xs">Lekki Phase 1</p>
                  </div>
                </div>

                <div className="absolute bottom-0 right-8 w-[280px] h-[210px] rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
                  <img
                    src="https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
                    alt="Ibadan estate"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium text-sm">
                      Estate Villas
                    </p>
                    <p className="text-white/80 text-xs">Bodija, Ibadan</p>
                  </div>
                </div>
              </div>

              {/* Floating testimonial badge */}
              <div className="absolute -bottom-4 left-4 bg-white p-4 rounded-xl shadow-xl border border-primary/10 max-w-[200px]">
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="w-4 h-4 fill-accent"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-text font-medium">
                  "Found our dream home in 2 weeks!"
                </p>
                <p className="text-xs text-muted mt-1">— Mrs. Adeleke</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .animate-in {
          opacity: 1 !important;
          transform: translateY(0) !important;
        }
        .bg-gradient-radial {
          background: radial-gradient(circle at 30% 30%, var(--tw-gradient-from), var(--tw-gradient-to));
        }
      `}</style>
    </section>
  );
}
