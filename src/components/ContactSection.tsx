import { useEffect, useRef } from 'react';
import { Phone, Mail, Clock, MapPin, ArrowRight } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function ContactSection() {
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
      id="contact"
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
            {siteContent.contact.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-100 text-lg md:text-xl text-muted"
          >
            {siteContent.contact.subtext}
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Contact Info Card */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-200 bg-white p-8 md:p-10 rounded-2xl border border-primary/8 hover:border-accent/30 hover:shadow-xl transition-all duration-300"
          >
            <h3 className="text-2xl font-serif font-bold text-primary mb-6">
              Get In Touch
            </h3>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted mb-1">
                    Call Us
                  </p>
                  <a
                    href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
                    className="text-xl font-semibold text-text hover:text-accent transition-colors duration-200"
                  >
                    {siteContent.contact.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted mb-1">
                    Email Us
                  </p>
                  <a
                    href={`mailto:${siteContent.contact.email}`}
                    className="text-xl font-semibold text-text hover:text-accent transition-colors duration-200 break-all"
                  >
                    {siteContent.contact.email}
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted mb-1">
                    Business Hours
                  </p>
                  <p className="text-base text-text leading-relaxed">
                    {siteContent.contact.hours}
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted mb-1">
                    Our Offices
                  </p>
                  <p className="text-base text-text leading-relaxed">
                    {siteContent.contact.officeLocation}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Card */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-300 bg-primary p-8 md:p-10 rounded-2xl text-white flex flex-col justify-center relative overflow-hidden"
          >
            {/* Decorative gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-50"></div>

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-4">
                Ready to Start Your Property Search?
              </h3>
              <p className="text-lg text-white/90 mb-8 leading-relaxed">
                Schedule a free consultation with one of our agents. We'll
                discuss your needs, budget, and preferred areas to find your
                perfect match.
              </p>

              <a
                href={`tel:${siteContent.contact.phone.replace(/-/g, '')}`}
                className="group inline-flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-medium text-base hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Phone className="w-5 h-5" />
                <span>{siteContent.contact.cta}</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </a>
            </div>
          </div>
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
