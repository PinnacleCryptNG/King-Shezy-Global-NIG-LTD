import React from 'react';
import { coreValues } from '../data/companyData';
import { Award, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

export const CoreValuesSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-5 h-5 text-amber-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-emerald-600" />;
      case 'Lightbulb':
        return <Zap className="w-5 h-5 text-blue-600" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5 text-indigo-600" />;
      default:
        return <Award className="w-5 h-5 text-amber-600" />;
    }
  };

  return (
    <section id="values" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider">
            <span>Our Commitment</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Why Customers Trust King Shezy
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Four simple promises we keep across our snack production, events, farm supply, and laundry service.
          </p>
        </div>

        {/* 4 Clean Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {coreValues.map((value) => (
            <div
              key={value.id}
              id={`core-value-${value.id}`}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200/90 shadow-2xs space-y-3 text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/90 flex items-center justify-center shadow-2xs">
                {getIcon(value.iconName)}
              </div>

              <h3 className="font-heading text-base sm:text-lg font-bold text-slate-900">
                {value.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

