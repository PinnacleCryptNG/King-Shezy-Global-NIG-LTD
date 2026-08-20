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
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 lg:pt-40 lg:pb-28 bg-gradient-to-b from-white via-slate-50 to-slate-100/70 text-slate-900 overflow-hidden"
    >
      {/* Soft Background Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0B2545_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Content */}
        <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-7">
          
          {/* Location & Established Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs sm:text-sm font-medium shadow-2xs">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Kaduna, Nigeria</span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-slate-600 font-semibold">Est. 2020</span>
          </div>

          {/* Clear Plain Headline */}
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-[1.15]">
            Delicious Snacks, Memorable Events,{' '}
            <span className="text-[#0B2545] underline decoration-[#D4AF37] decoration-wavy decoration-2 underline-offset-8">
              Farm Produce & Fresh Laundry.
            </span>
          </h1>

          {/* Simple, Plain English Subtitle */}
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-normal">
            King Shezy is a trusted business in Kaduna. We make crunchy plantain chips, host exciting events, supply fresh farm produce, and keep your clothes clean and pressed.
          </p>

          {/* Direct CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <a
              id="hero-explore-btn"
              href="#businesses"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#C5A059] text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-sm transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <span>See Our 4 Businesses</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              id="hero-whatsapp-btn"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3.5 rounded-xl shadow-sm transition-all active:scale-95 text-sm sm:text-base cursor-pointer"
            >
              <WhatsAppIcon size={18} color="#FFFFFF" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-500">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Fast WhatsApp Replies</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0B2545] shrink-0" />
              <span>Registered Nigerian Business</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Head Office in Kaduna</span>
            </div>
          </div>

        </div>

        {/* 4 Quick Business Visual Cards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 max-w-5xl mx-auto">
          
          <a
            href="#businesses"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-[#D4AF37] hover:shadow-sm transition-all text-left group block"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <UtensilsCrossed className="w-5 h-5 text-amber-700" />
            </div>
            <div className="text-xs font-semibold text-amber-700 uppercase tracking-wide">01 &bull; Food & Snacks</div>
            <div className="font-heading text-sm sm:text-base font-bold text-slate-900 mt-0.5 group-hover:text-[#0B2545] transition-colors">
              King Shezy Chips
            </div>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              Crunchy sweet & salted plantain chips for retail & wholesale.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-indigo-400 hover:shadow-sm transition-all text-left group block"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Music2 className="w-5 h-5 text-indigo-700" />
            </div>
            <div className="text-xs font-semibold text-indigo-700 uppercase tracking-wide">02 &bull; Entertainment</div>
            <div className="font-heading text-sm sm:text-base font-bold text-slate-900 mt-0.5 group-hover:text-[#0B2545] transition-colors">
              Events & Shows
            </div>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              All-White parties, concerts, sound production & talent bookings.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-emerald-400 hover:shadow-sm transition-all text-left group block"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Sprout className="w-5 h-5 text-emerald-700" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">03 &bull; Agriculture</div>
            <div className="font-heading text-sm sm:text-base font-bold text-slate-900 mt-0.5 group-hover:text-[#0B2545] transition-colors">
              King Shezy Agro
            </div>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              Maize, grain supply, poultry, fish farming & produce delivery.
            </p>
          </a>

          <a
            href="#businesses"
            className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs hover:border-cyan-400 hover:shadow-sm transition-all text-left group block"
          >
            <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-100 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-cyan-700" />
            </div>
            <div className="text-xs font-semibold text-cyan-700 uppercase tracking-wide">04 &bull; Garment Care</div>
            <div className="font-heading text-sm sm:text-base font-bold text-slate-900 mt-0.5 group-hover:text-[#0B2545] transition-colors">
              King Shezy Laundry
            </div>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2">
              Clean washing, dry cleaning, pressing & doorstep pickup in Kaduna.
            </p>
          </a>

        </div>

        {/* Clean, Simple Stats Bar */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
          {quickStats.map((stat, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500">
                {stat.helper}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

