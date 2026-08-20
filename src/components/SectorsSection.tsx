import React from 'react';
import { businessSectors, companyData } from '../data/companyData';
import { UtensilsCrossed, Music2, Sprout, Sparkles, CheckCircle2 } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const SectorsSection: React.FC = () => {
  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return <UtensilsCrossed className="w-5 h-5 text-amber-700" />;
      case 'entertainment':
        return <Music2 className="w-5 h-5 text-indigo-700" />;
      case 'agro-solutions':
        return <Sprout className="w-5 h-5 text-emerald-700" />;
      case 'laundry-care':
        return <Sparkles className="w-5 h-5 text-cyan-700" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-600" />;
    }
  };

  const getActionLabel = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return 'Order Chips on WhatsApp';
      case 'entertainment':
        return 'Inquire Events & Shows';
      case 'agro-solutions':
        return 'Order Produce & Grains';
      case 'laundry-care':
        return 'Book Laundry Pickup';
      default:
        return 'Chat on WhatsApp';
    }
  };

  return (
    <section id="businesses" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider">
            <span>What We Do</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Our Four Businesses
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Everything we do is designed to give you dependable quality, honest prices, and friendly service.
          </p>
        </div>

        {/* 4 Clean Business Cards */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {businessSectors.map((sector) => {
            const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
              sector.whatsappMessage
            )}`;

            return (
              <div
                key={sector.id}
                id={`business-card-${sector.id}`}
                className="bg-slate-50/70 rounded-2xl border border-slate-200 hover:border-slate-300 transition-all flex flex-col justify-between overflow-hidden shadow-2xs group"
              >
                {/* Visual Image Banner */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent"></div>
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-slate-900 font-bold text-xs shadow-xs">
                      {getSectorIcon(sector.id)}
                      {sector.badge}
                    </span>
                  </div>

                  {/* Title overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
                      {sector.name}
                    </h3>
                    <p className="text-xs text-amber-300 font-medium mt-0.5">
                      {sector.tagline}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                  
                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {sector.description}
                  </p>

                  {/* What We Offer List */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-800">
                      What We Offer
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {sector.productsAndServices.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-slate-200/80"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Direct Contact Button for this Business */}
                  <div className="pt-3 border-t border-slate-200/80">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl text-xs sm:text-sm transition-colors shadow-2xs"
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


