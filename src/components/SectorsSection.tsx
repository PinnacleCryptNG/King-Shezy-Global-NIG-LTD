import React, { useState } from 'react';
import { businessSectors, companyData } from '../data/companyData';
import { BusinessSector } from '../types';
import { MessageCircle, CheckCircle2, ChevronRight, UtensilsCrossed, Music2, Sprout, Sparkles, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';

export const SectorsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [expandedSectorId, setExpandedSectorId] = useState<string | null>(null);

  const getSectorIcon = (id: string) => {
    switch (id) {
      case 'food-beverages':
        return <UtensilsCrossed className="w-5 h-5 text-amber-600" />;
      case 'entertainment':
        return <Music2 className="w-5 h-5 text-indigo-600" />;
      case 'agro-solutions':
        return <Sprout className="w-5 h-5 text-emerald-600" />;
      case 'laundry-care':
        return <Sparkles className="w-5 h-5 text-cyan-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-amber-500" />;
    }
  };

  const filteredSectors = activeTab === 'all' 
    ? businessSectors 
    : businessSectors.filter(s => s.id === activeTab);

  const toggleExpand = (id: string) => {
    setExpandedSectorId(prev => prev === id ? null : id);
  };

  return (
    <section id="sectors" className="py-20 lg:py-28 bg-slate-50 relative border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-[#0B2545] text-xs font-bold uppercase tracking-wider">
            <span>Corporate Portfolio</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Business Sectors
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Four specialized commercial pillars operating under one unified standard of operational excellence and reliability.
          </p>

          {/* Quick Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-[#0B2545] text-white shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              All 4 Sectors
            </button>
            {businessSectors.map((sector) => (
              <button
                key={sector.id}
                onClick={() => setActiveTab(sector.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === sector.id
                    ? 'bg-[#0B2545] text-white shadow-sm'
                    : 'bg-white text-slate-700 hover:bg-slate-200/80 border border-slate-200'
                }`}
              >
                {getSectorIcon(sector.id)}
                <span>{sector.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sectors Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {filteredSectors.map((sector) => {
            const isExpanded = expandedSectorId === sector.id;
            const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
              sector.whatsappMessage
            )}`;

            return (
              <div
                key={sector.id}
                id={`sector-card-${sector.id}`}
                className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                {/* Top Image Showcase with Overlay Badge */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <img
                    src={sector.image}
                    alt={sector.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent"></div>
                  
                  {/* Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-900 font-bold text-xs shadow-sm border border-white/40">
                      {getSectorIcon(sector.id)}
                      {sector.badge}
                    </span>
                  </div>

                  {/* Title overlay at bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-heading text-lg sm:text-xl font-bold tracking-tight">
                      {sector.name}
                    </h3>
                    <p className="text-xs text-amber-300 font-medium mt-0.5">
                      {sector.tagline}
                    </p>
                  </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  
                  {/* Description */}
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {sector.description}
                  </p>

                  {/* Key Offerings List */}
                  <div className="space-y-2.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-900 flex items-center justify-between">
                      <span>Services & Products</span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {sector.productsAndServices.length} Offerings
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2">
                      {sector.productsAndServices.slice(0, 4).map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span className="font-medium">{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Expandable details if sector has more than 4 items */}
                    {sector.productsAndServices.length > 4 && (
                      <div>
                        {isExpanded && (
                          <div className="grid sm:grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-100 animate-in fade-in duration-200">
                            {sector.productsAndServices.slice(4).map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-2 text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                                <span className="font-medium">{item}</span>
                              </div>
                            ))}
                          </div>
                        )}

                        <button
                          onClick={() => toggleExpand(sector.id)}
                          className="text-xs text-[#0B2545] font-bold hover:text-blue-700 mt-2 flex items-center gap-1 cursor-pointer"
                        >
                          {isExpanded ? (
                            <>
                              <span>Show less</span>
                              <ChevronUp className="w-3.5 h-3.5" />
                            </>
                          ) : (
                            <>
                              <span>View all {sector.productsAndServices.length} offerings</span>
                              <ChevronDown className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Operational Advantage Tags */}
                  <div className="pt-3 border-t border-slate-100">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                      Key Highlights
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {sector.keyFeatures.map((feat, fidx) => (
                        <span
                          key={fidx}
                          className="inline-flex items-center text-[11px] px-2.5 py-1 rounded-md bg-blue-50/70 text-slate-800 font-medium border border-blue-100"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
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

