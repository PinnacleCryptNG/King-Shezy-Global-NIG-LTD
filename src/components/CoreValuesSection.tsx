import React from 'react';
import { coreValues } from '../data/companyData';
import { Award, ShieldCheck, Lightbulb, HeartHandshake } from 'lucide-react';

export const CoreValuesSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <Award className="w-7 h-7 text-[#0B2545]" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-[#0B2545]" />;
      case 'Lightbulb':
        return <Lightbulb className="w-7 h-7 text-[#0B2545]" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-7 h-7 text-[#0B2545]" />;
      default:
        return <Award className="w-7 h-7 text-[#0B2545]" />;
    }
  };

  return (
    <section id="values" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <span>Guiding Principles</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Our Core Values
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            The fundamental pillars that govern our decisions, product standards, and business partnerships across Nigeria.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {coreValues.map((value, idx) => (
            <div
              key={value.id}
              id={`core-value-${value.id}`}
              className="p-7 rounded-2xl bg-slate-50 hover:bg-white border border-slate-200 hover:border-[#D4AF37] hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-xl bg-blue-100/60 group-hover:bg-[#0B2545] group-hover:text-white transition-colors duration-300">
                    <div className="group-hover:brightness-200 transition-all">
                      {getIcon(value.iconName)}
                    </div>
                  </div>
                  <span className="font-heading text-xs font-extrabold text-slate-400 group-hover:text-[#D4AF37] transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-heading text-xl font-bold text-slate-900 group-hover:text-[#0B2545] transition-colors">
                  {value.title}
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center gap-1.5 text-xs font-bold text-[#0B2545] group-hover:text-[#B45309] transition-colors">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]"></span>
                <span>Uncompromised Standard</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
