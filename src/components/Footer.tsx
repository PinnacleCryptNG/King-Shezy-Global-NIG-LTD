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
    <footer className="bg-[#0A2540] text-slate-300 border-t border-[#1B2A4A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <Logo variant="white" size="md" />
            
            <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed max-w-md">
              King Shezy Global Nig Ltd is a Kaduna enterprise delivering quality plantain chips, live entertainment, farm produce, and professional laundry care.
            </p>

            <div className="text-xs text-slate-400 font-medium">
              GR 15 Tafoki Close, Kabala West, Kaduna &bull; Est. {companyData.established}
            </div>
          </div>

          {/* Col 2: Four Operating Arms */}
          <div className="lg:col-span-4 space-y-3.5 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              Our 4 Businesses
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <a href="#businesses" className="flex items-center gap-2 hover:text-[#F5A623] transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8A317] group-hover:scale-125 transition-transform"></span>
                <span><strong>King Shezy Chips:</strong> Sweet & Salted Plantain Chips</span>
              </a>
              <a href="#businesses" className="flex items-center gap-2 hover:text-[#F5A623] transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4A574] group-hover:scale-125 transition-transform"></span>
                <span><strong>King Shezy Events:</strong> Shows & Parties</span>
              </a>
              <a href="#businesses" className="flex items-center gap-2 hover:text-[#F5A623] transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2E8B57] group-hover:scale-125 transition-transform"></span>
                <span><strong>King Shezy Agro:</strong> Maize, Grains & Livestock</span>
              </a>
              <a href="#businesses" className="flex items-center gap-2 hover:text-[#F5A623] transition-colors group">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3A9B6E] group-hover:scale-125 transition-transform"></span>
                <span><strong>King Shezy Laundry:</strong> Washing & Dry Cleaning</span>
              </a>
            </div>
          </div>

          {/* Col 3: Contact & Social */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F5A623]">
              Contact Us
            </h4>
            <div className="space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E8A317] shrink-0" />
                <a href={`tel:${companyData.contact.phone.replace(/\s+/g, '')}`} className="hover:text-white transition-colors font-medium">
                  {companyData.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E8A317] shrink-0" />
                <a href={`mailto:${companyData.contact.email}`} className="hover:text-white transition-colors break-all">
                  {companyData.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8A317] shrink-0" />
                <span>Kabala West, Kaduna, Nigeria</span>
              </div>
            </div>

            <div className="pt-1 flex items-center gap-3">
              <a
                href={companyData.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#1B2A4A] hover:bg-[#1B2A4A]/80 text-[#F5A623] hover:text-white border border-[#D4A574]/20 hover:border-[#E8A317] transition-all flex items-center justify-center shadow-2xs"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} color="currentColor" />
              </a>
              <a
                href={companyData.social.tiktok.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#1B2A4A] hover:bg-[#1B2A4A]/80 text-white hover:text-[#F5A623] border border-[#D4A574]/20 hover:border-[#E8A317] transition-all flex items-center justify-center shadow-2xs"
                aria-label="TikTok"
              >
                <TikTokIcon size={18} color="currentColor" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-[#2E8B57] hover:bg-[#247346] text-white transition-all flex items-center justify-center shadow-2xs"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} color="#FFFFFF" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom copyright & Back to top */}
        <div className="mt-12 pt-6 border-t border-[#1B2A4A] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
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

