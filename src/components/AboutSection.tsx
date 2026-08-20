import React from 'react';
import { companyData } from '../data/companyData';
import { Target, Compass, ShieldCheck, Building2, MapPin, Calendar } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5 text-[#0B2545]" />
            <span>Corporate Background & Governance</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            An Integrated Multi-Sector Enterprise
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Headquartered in Kaduna, King Shezy Global Nig Ltd operates four diversified commercial arms with a singular commitment to quality and operational dependability.
          </p>
        </div>

        {/* Brand Evolution & Foundations Block */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          
          {/* Main Story & Corporate Summary */}
          <div className="lg:col-span-7 p-8 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                  Corporate History & Purpose
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-xs">
                  <Calendar className="w-3.5 h-3.5 text-amber-600" />
                  Founded {companyData.established}
                </span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 leading-snug">
                Delivering practical value across consumer, entertainment, and industrial sectors.
              </h3>

              <div className="space-y-4 text-slate-700 leading-relaxed text-sm sm:text-base">
                <p>
                  {companyData.aboutStory}
                </p>
                <p className="text-slate-600 text-xs sm:text-sm">
                  Our decentralized operational model empowers each business division—from FMCG snack production to event management, agribusiness, and professional garment care—to maintain specialized domain expertise while upholding group-wide governance.
                </p>
              </div>
            </div>

            {/* Corporate Metric Highlights */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-3 gap-4 text-left">
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#0B2545]">4</div>
                <div className="text-xs font-semibold text-slate-500 uppercase mt-0.5">Operating Sectors</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-[#0B2545]">Kaduna</div>
                <div className="text-xs font-semibold text-slate-500 uppercase mt-0.5">State Base</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-xl sm:text-2xl font-black text-[#D4AF37]">100%</div>
                <div className="text-xs font-semibold text-slate-500 uppercase mt-0.5">Commercial Focus</div>
              </div>
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            {/* Mission Card */}
            <div className="p-8 rounded-2xl bg-[#0B2545] text-white shadow-md space-y-4 border border-blue-950 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 border border-white/10">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest block">
                    Our Mission
                  </span>
                  <h4 className="font-heading text-lg sm:text-xl font-bold text-white">
                    Deliver Consistent Everyday Value
                  </h4>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {companyData.mission}
              </p>
            </div>

            {/* Vision Card */}
            <div className="p-8 rounded-2xl bg-slate-900 text-white shadow-md space-y-4 border border-slate-800 flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 border border-white/10">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest block">
                    Our Vision
                  </span>
                  <h4 className="font-heading text-lg sm:text-xl font-bold text-white">
                    Multi-Industry Leadership
                  </h4>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed">
                {companyData.vision}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

