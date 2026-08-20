import React from 'react';
import { companyData } from '../data/companyData';
import { Logo } from './Logo';
import { Mail, MapPin, Phone, ArrowUp } from 'lucide-react';
import { WhatsAppIcon, TikTokIcon, InstagramIcon } from './BrandIcons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I am reaching out from your website.'
  )}`;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4">
            <Logo variant="white" size="md" />
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              King Shezy Global Nig Ltd is a trusted Nigerian business in Kaduna. We make quality chips, organize landmark events, supply farm produce, and provide professional laundry services.
            </p>

            <div className="text-xs text-slate-500">
              GR 15 Tafoki Close, Kabala West, Kaduna &bull; Est. {companyData.established}
            </div>
          </div>

          {/* Col 2: Four Operating Arms */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Our 4 Businesses
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-400">
              <li>
                <a href="#businesses" className="hover:text-white transition-colors">
                  King Shezy Chips &bull; Sweet & Salted Plantain Chips
                </a>
              </li>
              <li>
                <a href="#businesses" className="hover:text-white transition-colors">
                  King Shezy Entertainment &bull; Events, Parties & Shows
                </a>
              </li>
              <li>
                <a href="#businesses" className="hover:text-white transition-colors">
                  King Shezy Agro &bull; Maize, Grains, Poultry & Fish
                </a>
              </li>
              <li>
                <a href="#businesses" className="hover:text-white transition-colors">
                  King Shezy Laundry &bull; Washing, Dry Cleaning & Pressing
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Social */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`tel:${companyData.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white">
                  {companyData.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <a href={`mailto:${companyData.contact.email}`} className="hover:text-white break-all">
                  {companyData.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Kaduna State, Nigeria</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2.5">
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
        <div className="mt-10 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {companyData.registeredName}. Kaduna, Nigeria.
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

