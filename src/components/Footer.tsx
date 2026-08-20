import React from 'react';
import { companyData } from '../data/companyData';
import { Logo } from './Logo';
import { Mail, MapPin, Phone, ArrowUp, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon, TikTokIcon, InstagramIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy Global Nig Ltd, I would like to get in touch.'
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative overflow-hidden">
      
      {/* Top Accent Bar */}
      <div className="bg-[#0B2545] border-b border-blue-900/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="p-2 rounded-lg bg-[#D4AF37] text-slate-950">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <div className="font-heading text-sm sm:text-base font-bold text-white">
                Commercial Enterprise Solutions Across Nigeria
              </div>
              <div className="text-xs text-slate-300">
                King Shezy Global Nig Ltd &bull; Kaduna Corporate Office
              </div>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C5A059] text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-md transition-all active:scale-95 shrink-0"
          >
            <WhatsAppIcon size={16} color="#0B2545" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-5">
            <Logo variant="white" size="md" />
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              King Shezy Global Nig Ltd is an emerging Nigerian multi-sector corporate enterprise operating across FMCG food production, entertainment, agriculture, and commercial garment care under one unified standard of excellence.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-amber-300 text-xs font-semibold">
              <span>Registered &bull; Kaduna, Nigeria &bull; Est. {companyData.established}</span>
            </div>
          </div>

          {/* Col 2: Four Operating Arms */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-widest text-amber-300">
              Business Sectors
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  Food & Beverages &bull; King Shezy Chips
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  Entertainment &bull; All White Parties & Talent
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  Agro Solutions &bull; GAP & Produce Supply
                </a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  Laundry & Care &bull; Garment Pickup & Press
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-widest text-amber-300">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">About Us</a>
              </li>
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">Our Sectors</a>
              </li>
              <li>
                <a href="#values" className="hover:text-white transition-colors">Core Values</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Social */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-heading text-xs font-extrabold uppercase tracking-widest text-amber-300">
              Corporate Office
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{companyData.location.address}, {companyData.location.city}, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{companyData.contact.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a href={`mailto:${companyData.contact.email}`} className="hover:text-white break-all">
                  {companyData.contact.email}
                </a>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={companyData.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} color="currentColor" />
              </a>
              <a
                href={companyData.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors flex items-center justify-center"
                aria-label="TikTok"
              >
                <TikTokIcon size={16} color="currentColor" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={16} color="currentColor" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Back to top */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {companyData.registeredName}. All rights reserved. Registered in Nigeria.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
