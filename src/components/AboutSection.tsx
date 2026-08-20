import React from 'react';
import { companyData } from '../data/companyData';
import { ShieldCheck, HeartHandshake, Zap, MapPin, Calendar, Building } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const AboutSection: React.FC = () => {
  const directWhatsAppUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I would like to know more about your company and services.'
  )}`;

  return (
    <section id="about" className="py-20 lg:py-28 bg-slate-50/80 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-3.5 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>About King Shezy</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Four Businesses Under One Roof
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Started in Kaduna in 2020, built on honest service, reliable delivery, and fair prices.
          </p>
        </div>

        {/* Narrative & Pillar Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch max-w-6xl mx-auto">
          
          {/* Story Narrative Card */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6 text-left">
            <div className="space-y-3.5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#0B2545]">
                Our Company
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-950">
                Simple, Dependable Everyday Services
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded in Kaduna in 2020, King Shezy provides four essential services: crispy plantain chips, live entertainment, bulk farm produce, and professional laundry care.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you need wholesale snacks for your store, produce from the farm, or clean clothes delivered, our Kaduna team is ready to help.
              </p>
            </div>

            {/* Company Facts Bar */}
            <div className="pt-4 border-t border-slate-100 grid grid-cols-3 gap-3 text-center">
              <div className="p-3 bg-slate-50 rounded-xl">
                <Calendar className="w-4 h-4 text-[#0B2545] mx-auto mb-1" />
                <div className="text-xs font-bold text-slate-900">Est. 2020</div>
                <div className="text-[11px] text-slate-500">4+ Years</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <MapPin className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <div className="text-xs font-bold text-slate-900">Kaduna</div>
                <div className="text-[11px] text-slate-500">Head Office</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <Building className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                <div className="text-xs font-bold text-slate-900">4 Arms</div>
                <div className="text-[11px] text-slate-500">Active Units</div>
              </div>
            </div>
          </div>

          {/* 3 Human Commitments */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
            
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5 text-left">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-amber-700" />
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-slate-950">
                  Fresh Products & High Standards
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From crispy plantain chips to clean maize grains, we never cut corners on quality.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5 text-left">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-emerald-700" />
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-slate-950">
                  Fast Direct Support
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                You communicate directly with our team in Kaduna via WhatsApp or phone call.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-1.5 text-left">
              <div className="flex items-center gap-2.5 mb-1">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4 text-blue-700" />
                </div>
                <h4 className="font-heading text-sm sm:text-base font-bold text-slate-950">
                  Fair Nigerian Prices
                </h4>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Transparent rates for retailers, wholesale grain buyers, and laundry customers.
              </p>
            </div>

            <div className="pt-1">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#07192F] text-white py-3.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all active:scale-95 shadow-2xs cursor-pointer"
              >
                <WhatsAppIcon size={16} color="#FFFFFF" />
                <span>Chat with King Shezy on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};


