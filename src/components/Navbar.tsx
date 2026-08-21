import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { Menu, X, PhoneCall } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { companyData } from '../data/companyData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Our Businesses', href: '#businesses' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const directWhatsAppUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I am reaching out from your website.'
  )}`;

  return (
    <header
      id="main-navigation"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md shadow-xs border-b border-[#F0EFEA] py-3'
          : 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#F0EFEA]/60 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A2540] rounded-xl"
            aria-label="King Shezy Global Home"
          >
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-2 text-sm font-semibold text-[#0A2540] hover:text-[#0A2540] hover:bg-[#F0EFEA]/60 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Action Controls */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              id="nav-whatsapp-cta"
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#2E8B57] hover:bg-[#247346] text-white px-3.5 py-2 rounded-xl font-semibold text-xs transition-colors shadow-xs"
            >
              <WhatsAppIcon size={14} color="#FFFFFF" />
              <span>WhatsApp Chat</span>
            </a>

            <a
              id="nav-contact-cta"
              href="#contact"
              className="inline-flex items-center gap-1.5 bg-[#0A2540] hover:bg-[#1B2A4A] text-white px-3.5 py-2 rounded-xl font-semibold text-xs transition-colors shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#E8A317]" />
              <span>Contact Us</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-[#2E8B57]/10 text-[#2E8B57] border border-[#2E8B57]/30"
              aria-label="WhatsApp Us"
            >
              <WhatsAppIcon size={18} color="#2E8B57" />
            </a>

            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#0A2540] hover:bg-[#F0EFEA]/60 focus:outline-none focus:ring-2 focus:ring-[#0A2540] cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FAF9F6] border-b border-[#F0EFEA] px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3.5 py-2.5 rounded-xl text-base font-semibold text-[#0A2540] hover:bg-[#F0EFEA]/60 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#F0EFEA] flex flex-col gap-2">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-[#2E8B57] hover:bg-[#247346] text-white py-3 rounded-xl font-semibold text-sm shadow-xs"
            >
              <WhatsAppIcon size={16} color="#FFFFFF" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-[#0A2540] hover:bg-[#1B2A4A] text-white py-3 rounded-xl font-semibold text-sm shadow-xs"
            >
              <PhoneCall className="w-4 h-4 text-[#E8A317]" />
              <span>Call Kaduna Office</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};


