import React from 'react';
import { companyData, quickStats } from '../data/companyData';
import { MessageCircle, ArrowRight, ShieldCheck, CheckCircle2, Sparkles, Building2 } from 'lucide-react';
import { LogoEmblem } from './Logo';

export const Hero: React.FC = () => {
  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy Global Nig Ltd, I saw your website and would like to learn more about your businesses and services.'
  )}`;

  return (
    <section
      id="hero"
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 lg:pt-44 lg:pb-32 overflow-hidden bg-gradient-to-b from-slate-900 via-[#0B2545] to-slate-900 text-white"
    >
      {/* Background Decorative Subtle Mesh / Geometric Hexagon Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Ambient Gradient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Corporate Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-[#D4AF37]/40 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide shadow-inner">
              <span className="flex h-2 w-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span>King Shezy Global Nig Ltd &bull; Kaduna, Nigeria</span>
              <span className="bg-[#D4AF37]/20 text-white text-[11px] px-2 py-0.5 rounded-full font-bold">
                Est. 2020
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-white">
              Building Businesses.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300">
                Delivering Everyday Value.
              </span>
            </h1>

            {/* Supporting Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              King Shezy Global Nig Ltd is an emerging Nigerian multi-sector enterprise delivering
              superior products and essential services across food production, creative entertainment,
              agribusiness, and commercial garment care.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                id="hero-explore-btn"
                href="#sectors"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#C5A059] text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-amber-950/20 hover:shadow-amber-500/20 transition-all active:scale-95 group text-sm sm:text-base cursor-pointer"
              >
                <span>Explore Our Businesses</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                id="hero-whatsapp-btn"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/15 text-white border border-white/25 hover:border-white/40 font-bold px-7 py-3.5 rounded-xl backdrop-blur-sm transition-all active:scale-95 text-sm sm:text-base group"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-y-2 gap-x-6 text-xs text-slate-300/90">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span>Direct WhatsApp Inquiries</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>Verified Corporate Registration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>4 Operating Industry Units</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase Card / Quick Ecosystem Overview */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Frame */}
              <div className="relative rounded-2xl bg-gradient-to-b from-white/15 to-white/5 p-6 sm:p-7 backdrop-blur-xl border border-white/20 shadow-2xl space-y-6">
                
                {/* Header within frame */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <LogoEmblem size={44} variant="master" className="shadow-md" />
                    <div>
                      <div className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Corporate Umbrella
                      </div>
                      <div className="text-sm font-extrabold text-white">
                        King Shezy Ecosystem
                      </div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                    Active Operations
                  </span>
                </div>

                {/* 4 Pillars preview */}
                <div className="grid grid-cols-2 gap-3 text-left">
                  <a
                    href="#sectors"
                    className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 transition-all group block"
                  >
                    <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">FMCG</div>
                    <div className="text-sm font-bold text-white group-hover:text-amber-200 transition-colors">
                      Food & Snacks
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1">King Shezy Chips</div>
                  </a>

                  <a
                    href="#sectors"
                    className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-400/50 transition-all group block"
                  >
                    <div className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Media & Shows</div>
                    <div className="text-sm font-bold text-white group-hover:text-blue-200 transition-colors">
                      Entertainment
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1">Events & Talent</div>
                  </a>

                  <a
                    href="#sectors"
                    className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-400/50 transition-all group block"
                  >
                    <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">Agriculture</div>
                    <div className="text-sm font-bold text-white group-hover:text-emerald-200 transition-colors">
                      Agro Solutions
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1">Produce & GAP</div>
                  </a>

                  <a
                    href="#sectors"
                    className="p-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-400/50 transition-all group block"
                  >
                    <div className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Care Services</div>
                    <div className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                      Laundry & Care
                    </div>
                    <div className="text-[11px] text-slate-300 mt-1">Pickup & Press</div>
                  </a>
                </div>

                {/* Bottom Value Highlight */}
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37]/15 to-transparent border border-[#D4AF37]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span className="text-xs font-semibold text-slate-200">
                      Standardized Quality in Kaduna & Beyond
                    </span>
                  </div>
                  <span className="text-xs font-bold text-amber-300">2020 — Present</span>
                </div>

              </div>
            </div>
          </div>

        </div>

        {/* Metric Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {quickStats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-heading text-2xl sm:text-3xl font-extrabold text-[#D4AF37]">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-white">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400">
                {stat.helper}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
