import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-surface/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a
              href="#"
              className="font-serif text-2xl font-bold text-primary tracking-tight"
            >
              {siteContent.businessName}
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {siteContent.navigation.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-[15px] text-text hover:text-accent transition-colors duration-200 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent transition-all duration-200 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            {/* Phone CTA */}
            <div className="flex items-center gap-3">
              <a
                href={`tel:${siteContent.phone.replace(/-/g, '')}`}
                className="hidden sm:flex items-center gap-2 bg-accent text-white px-6 py-2.5 rounded-full font-medium text-[15px] hover:scale-105 transition-transform duration-200 shadow-md hover:shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>{siteContent.phone}</span>
              </a>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-primary p-2"
                aria-label="Toggle menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-primary/95 backdrop-blur-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <nav className="flex flex-col items-center justify-center h-full space-y-8">
              {siteContent.navigation.links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className="text-white text-3xl font-serif font-bold hover:text-accent transition-colors duration-200"
                  style={{
                    animation: `fadeInUp 0.4s ease forwards ${index * 0.1}s`,
                    opacity: 0,
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:${siteContent.phone.replace(/-/g, '')}`}
                className="flex items-center gap-3 bg-accent text-white px-8 py-4 rounded-full font-medium text-lg hover:scale-105 transition-transform duration-200 shadow-lg"
                style={{
                  animation: `fadeInUp 0.4s ease forwards ${
                    siteContent.navigation.links.length * 0.1
                  }s`,
                  opacity: 0,
                }}
              >
                <Phone className="w-5 h-5" />
                <span>{siteContent.phone}</span>
              </a>
            </nav>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
}
