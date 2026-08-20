import React from 'react';
import { companyData } from '../data/companyData';
import { ShieldCheck, HeartHandshake, Zap, MapPin, Calendar, Building } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const AboutSection: React.FC = () => {
  const directWhatsAppUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I would like to know more about your company and services.'
  )}`;

  return (
    <section id="about" className="py-20 lg:py-24 bg-slate-50 relative border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider">
            <span>About King Shezy</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            We Run Four Businesses Under One Roof
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Started in Kaduna in 2020, built on honest service, fair prices, and reliable delivery.
          </p>
        </div>

        {/* Narrative & Pillar Grid */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
          
          {/* Story Narrative */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/90 shadow-2xs space-y-4">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                Simple, Dependable Everyday Service
              </h3>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {companyData.aboutStory}
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {companyData.brandStatement}
              </p>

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
          </div>

          {/* 3 Human Commitments */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-amber-700" />
              </div>
              <h4 className="font-heading text-base font-bold text-slate-900">
                Fresh Products & Honest Standards
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                From crispy plantain chips to well-cleaned maize grains, we never cut corners on quality.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                <Zap className="w-5 h-5 text-emerald-700" />
              </div>
              <h4 className="font-heading text-base font-bold text-slate-900">
                Direct WhatsApp & Phone Support
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                No endless corporate email chains. You talk directly with real people in Kaduna who respond quickly.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-blue-700" />
              </div>
              <h4 className="font-heading text-base font-bold text-slate-900">
                Fair & Clear Nigerian Prices
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Friendly rates for wholesale store owners, bulk grain buyers, event planners, and laundry clients.
              </p>
            </div>

            <div className="pt-2">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#07192F] text-white py-3.5 px-4 rounded-xl font-semibold text-xs sm:text-sm transition-colors shadow-2xs"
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


