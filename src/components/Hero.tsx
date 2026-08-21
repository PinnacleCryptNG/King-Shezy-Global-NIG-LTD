import React from 'react';
import { companyData, quickStats } from '../data/companyData';
import { ArrowDown, UtensilsCrossed, Music2, Sprout, Sparkles, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I saw your website and would like to make an inquiry.'
  )}`;

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-[#FAF9F6] text-[#1C1A17] overflow-hidden"
    >
      {/* Soft Background Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#1C1A17_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Content */}
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7">
          
          {/* Location & Established Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F0EFEA] text-[#1C1A17] text-xs sm:text-sm font-semibold shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)]">
            <span className="flex h-2 w-2 rounded-full bg-[#2E8B57]"></span>
            <span>Kaduna, Nigeria</span>
            <span className="text-[#6B6661]">&bull;</span>
            <span className="text-[#1C1A17]">Est. 2020</span>
          </div>

          {/* Clear Plain Headline */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#0A2540] leading-[1.15]">
            Delicious Snacks, Memorable Events,{' '}
            <span className="text-[#0A2540]">
              Farm Produce & Fresh Laundry.
            </span>
          </h1>

          {/* Short, Direct Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-[#6B6661] max-w-2xl mx-auto leading-relaxed font-normal">
            Kaduna’s trusted provider of crunchy plantain chips, memorable events, quality farm produce, and professional laundry care.
          </p>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <a
              id="hero-explore-btn"
              href="#businesses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E8A317] hover:bg-[#F5A623] text-[#0A2540] font-bold px-7 py-3.5 rounded-xl shadow-2xs transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <span>See Our 4 Businesses</span>
              <ArrowDown className="w-4 h-4 text-[#0A2540]" />
            </a>

            <a
              id="hero-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#2E8B57] hover:bg-[#247346] text-white font-bold px-7 py-3.5 rounded-xl shadow-2xs transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <WhatsAppIcon size={18} color="#FFFFFF" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Clean, Prominent Trust Badges */}
          <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left">
            <div className="p-3.5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#2E8B57]/10 text-[#2E8B57] shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1C1A17]">Fast Response</div>
                <div className="text-[11px] text-[#6B6661]">Quick WhatsApp help</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#0A2540]/10 text-[#0A2540] shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1C1A17]">Registered Enterprise</div>
                <div className="text-[11px] text-[#6B6661]">Official Nigerian company</div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#E8A317]/15 text-[#E8A317] shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1C1A17]">Kaduna Head Office</div>
                <div className="text-[11px] text-[#6B6661]">Kabala West, Kaduna</div>
              </div>
            </div>
          </div>

        </div>

        {/* 4 Quick Business Visual Cards with Bold Numbers and High Contrast Labels */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          
          <a
            href="#businesses"
            className="p-5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] hover:border-[#0A2540] hover:shadow-md transition-all text-left group block"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#E8A317]/15 border border-[#E8A317]/30 flex items-center justify-center">
                <UtensilsCrossed className="w-5 h-5 text-[#E8A317]" />
              </div>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#E8A317]/20 text-[#0A2540]">
                01
              </span>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B6661]">
              Food & Snacks
            </div>
            <div className="font-heading text-base font-bold text-[#0A2540] mt-1 group-hover:text-[#E8A317] transition-colors">
              King Shezy Chips
            </div>
            <p className="text-xs text-[#6B6661] mt-1.5 leading-relaxed">
              Crunchy sweet and salted plantain chips for retail and wholesale.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] hover:border-[#0A2540] hover:shadow-md transition-all text-left group block"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#0A2540]/10 border border-[#0A2540]/20 flex items-center justify-center">
                <Music2 className="w-5 h-5 text-[#0A2540]" />
              </div>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#0A2540]/15 text-[#0A2540]">
                02
              </span>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B6661]">
              Events & Shows
            </div>
            <div className="font-heading text-base font-bold text-[#0A2540] mt-1 group-hover:text-[#0A2540] transition-colors">
              King Shezy Entertainment
            </div>
            <p className="text-xs text-[#6B6661] mt-1.5 leading-relaxed">
              All-White parties, concerts, sound setup, and artist bookings.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] hover:border-[#2E8B57] hover:shadow-md transition-all text-left group block"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#2E8B57]/15 border border-[#2E8B57]/30 flex items-center justify-center">
                <Sprout className="w-5 h-5 text-[#2E8B57]" />
              </div>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#2E8B57]/20 text-[#0A2540]">
                03
              </span>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B6661]">
              Farm & Produce
            </div>
            <div className="font-heading text-base font-bold text-[#0A2540] mt-1 group-hover:text-[#2E8B57] transition-colors">
              King Shezy Agro
            </div>
            <p className="text-xs text-[#6B6661] mt-1.5 leading-relaxed">
              Clean maize, grain supply, poultry, and fresh fish farming.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-5 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] hover:border-[#2E8B57] hover:shadow-md transition-all text-left group block"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-[#3A9B6E]/15 border border-[#3A9B6E]/30 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-[#2E8B57]" />
              </div>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#3A9B6E]/20 text-[#0A2540]">
                04
              </span>
            </div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6B6661]">
              Laundry & Care
            </div>
            <div className="font-heading text-base font-bold text-[#0A2540] mt-1 group-hover:text-[#2E8B57] transition-colors">
              King Shezy Laundry
            </div>
            <p className="text-xs text-[#6B6661] mt-1.5 leading-relaxed">
              Washing, dry cleaning, steam pressing, and home pickup in Kaduna.
            </p>
          </a>

        </div>

        {/* Clean, Simple Stats Bar */}
        <div className="mt-14 sm:mt-18 pt-8 border-t border-[#F0EFEA] grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
          {quickStats.map((stat, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#1C1A17]">
                {stat.label}
              </div>
              <div className="text-[11px] text-[#6B6661]">
                {stat.helper}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

