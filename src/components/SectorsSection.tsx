import React from 'react';
import { businessSectors, companyData } from '../data/companyData';
import { UtensilsCrossed, Music2, Sprout, Sparkles, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const SectorsSection: React.FC = () => {
  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return <UtensilsCrossed className="w-4 h-4 text-amber-800" />;
      case 'entertainment':
        return <Music2 className="w-4 h-4 text-indigo-800" />;
      case 'agro-solutions':
        return <Sprout className="w-4 h-4 text-emerald-800" />;
      case 'laundry-care':
        return <Sparkles className="w-4 h-4 text-cyan-800" />;
      default:
        return <Sparkles className="w-4 h-4 text-amber-700" />;
    }
  };

  const getActionLabel = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return 'Order Chips on WhatsApp';
      case 'entertainment':
        return 'Inquire Events on WhatsApp';
      case 'agro-solutions':
        return 'Order Produce on WhatsApp';
      case 'laundry-care':
        return 'Book Laundry on WhatsApp';
      default:
        return 'Chat on WhatsApp';
    }
  };

  const getNumber = (idx: number) => `0${idx + 1}`;

  return (
    <section id="businesses" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span>What We Do</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
            Our Four Businesses
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Dependable quality, fair Nigerian prices, and direct customer service.
          </p>
        </div>

        {/* 4 Clean Business Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {businessSectors.map((sector, idx) => {
            const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
              sector.whatsappMessage
            )}`;

            return (
              <div
                key={sector.id}
                id={`business-card-${sector.id}`}
                className="bg-slate-50/80 rounded-2xl border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden shadow-2xs group text-left"
              >
                {/* Visual Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent"></div>
                  
                  {/* Category Pill with Number Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-slate-950 font-bold text-xs shadow-xs">
                      <span className="px-1.5 py-0.5 rounded bg-slate-900 text-white text-[11px] font-black">
                        {getNumber(idx)}
                      </span>
                      {getSectorIcon(sector.id)}
                      <span>{sector.badge}</span>
                    </span>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
                      {sector.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-amber-300 font-medium mt-0.5">
                      {sector.tagline}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  
                  {/* Description */}
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {sector.description}
                  </p>

                  {/* What We Offer List */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-900">
                      What We Offer
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {sector.productsAndServices.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-center gap-2 text-xs text-slate-800 bg-white p-2.5 rounded-xl border border-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Contact Button for this Business */}
                  <div className="pt-2 border-t border-slate-200">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition-all active:scale-95 shadow-2xs cursor-pointer"
                    >
                      <WhatsAppIcon size={16} color="#FFFFFF" />
                      <span>{getActionLabel(sector.id)}</span>
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};


