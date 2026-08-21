import React from 'react';
import { businessSectors, companyData } from '../data/companyData';
import { UtensilsCrossed, Music2, Sprout, Sparkles, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const SectorsSection: React.FC = () => {
  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return <UtensilsCrossed className="w-4 h-4 text-[#E8A317]" />;
      case 'entertainment':
        return <Music2 className="w-4 h-4 text-[#0A2540]" />;
      case 'agro-solutions':
        return <Sprout className="w-4 h-4 text-[#2E8B57]" />;
      case 'laundry-care':
        return <Sparkles className="w-4 h-4 text-[#3A9B6E]" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#E8A317]" />;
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
    <section id="businesses" className="py-20 lg:py-28 bg-[#FAF9F6] text-[#1C1A17] relative border-t border-[#F0EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#F0EFEA] text-[#1C1A17] text-xs font-bold uppercase tracking-wider shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)]">
            <span>What We Do</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Our Four Businesses
          </h2>
          <p className="text-sm sm:text-base text-[#6B6661] leading-relaxed font-normal">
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
                className="bg-white rounded-xl border border-[#F0EFEA] hover:border-[#1C1A17] transition-all flex flex-col justify-between overflow-hidden shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] group text-left"
              >
                {/* Visual Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/30 to-transparent"></div>
                  
                  {/* Category Pill with Number Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-[#0A2540] font-bold text-xs shadow-xs">
                      <span className="px-1.5 py-0.5 rounded bg-[#0A2540] text-white text-[11px] font-black">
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
                    <p className="text-xs sm:text-sm text-[#F5A623] font-semibold mt-0.5">
                      {sector.tagline}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  
                  {/* Description */}
                  <p className="text-[#6B6661] text-sm leading-relaxed">
                    {sector.description}
                  </p>

                  {/* What We Offer List */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#0A2540]">
                      What We Offer
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {sector.productsAndServices.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-center gap-2 text-xs text-[#1C1A17] bg-[#FAF9F6] p-2.5 rounded-xl border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2E8B57] shrink-0" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Contact Button for this Business */}
                  <div className="pt-2 border-t border-[#F0EFEA]">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#2E8B57] hover:bg-[#247346] text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm transition-all active:scale-95 shadow-2xs cursor-pointer"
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


