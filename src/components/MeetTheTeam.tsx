import { useEffect, useRef } from 'react';
import { Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function MeetTheTeam() {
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
      id="meet-the-team"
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
            {siteContent.team.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 delay-100 text-lg md:text-xl text-muted"
          >
            {siteContent.team.subtext}
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {siteContent.team.members.map((member, index) => (
            <div
              key={member.id}
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600 group"
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-primary/8 hover:border-accent/30 hover:shadow-xl transition-all duration-300">
                {/* Photo */}
                <div className="relative aspect-[3/4] overflow-hidden bg-gray-200">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="text-xl font-semibold text-text group-hover:text-accent transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-sm font-medium text-accent mt-1">
                      {member.role}
                    </p>
                  </div>

                  <p className="text-sm text-muted leading-relaxed">
                    {member.credentials}
                  </p>

                  {/* Contact Button */}
                  <a
                    href={`tel:${member.phone.replace(/-/g, '')}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors duration-200 mt-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{member.phone}</span>
                  </a>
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
