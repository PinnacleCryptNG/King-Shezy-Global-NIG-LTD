import React from 'react';
import { coreValues } from '../data/companyData';
import { Award, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export const CoreValuesSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-5 h-5 text-[#E8A317]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#2E8B57]" />;
      case 'Lightbulb':
        return <Zap className="w-5 h-5 text-[#0A2540]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-[#D4A574]" />;
      default:
        return <Award className="w-5 h-5 text-[#E8A317]" />;
    }
  };

  return (
    <section id="values" className="py-20 lg:py-24 bg-[#FAF9F6] text-[#1C1A17] relative border-t border-[#F0EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#F0EFEA] text-[#1C1A17] text-xs font-bold uppercase tracking-wider shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)]">
            <span>Our Commitment</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0A2540] tracking-tight">
            Why Customers Trust King Shezy
          </h2>
          <p className="text-sm sm:text-base text-[#6B6661] leading-relaxed font-normal">
            Four simple promises we keep across our snack production, events, farm supply, and laundry service.
          </p>
        </div>

        {/* 4 Clean Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {coreValues.map((value) => (
            <div
              key={value.id}
              id={`core-value-${value.id}`}
              className="p-6 rounded-xl bg-white border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] space-y-3 text-left hover:border-[#1C1A17] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#F0EFEA] flex items-center justify-center shadow-2xs">
                {getIcon(value.iconName)}
              </div>

              <h3 className="font-heading text-base sm:text-lg font-bold text-[#0A2540]">
                {value.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#6B6661] leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

