import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl font-bold mb-4">
              {siteContent.businessName}
            </h3>
            <p className="text-white/80 leading-relaxed mb-6 max-w-md">
              {siteContent.footer.about}
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {siteContent.footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="text-white/80 hover:text-accent transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${siteContent.phone.replace(/-/g, '')}`}
                  className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors duration-200"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>{siteContent.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteContent.email}`}
                  className="flex items-center gap-2 text-white/80 hover:text-accent transition-colors duration-200 break-all"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>{siteContent.email}</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-white/80">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                  <span className="text-sm leading-relaxed">
                    Lagos & Ibadan, Nigeria
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              © {currentYear} {siteContent.businessName}. All rights reserved.
            </p>
            <p className="text-center md:text-right">
              Professional property services in Lagos & Ibadan
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
