import React from 'react';
import { companyData } from '../data/companyData';
import { PhoneCall, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const BrandStatementCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I am ready to do business with you.'
  )}`;

  return (
    <section className="py-16 sm:py-20 bg-[#0A2540] text-white relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F5A623] border border-[#E8A317]/30 text-xs font-semibold">
          <span>Kaduna, Nigeria</span>
        </div>

        <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Ready to Work with King Shezy?
        </h2>

        <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Whether you want to order plantain chips in bulk, book upcoming events, buy clean farm grains, or schedule a laundry pickup, we are ready to assist you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <a
            id="cta-whatsapp-btn"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E8A317] hover:bg-[#F5A623] text-[#0A2540] font-bold px-7 py-3.5 rounded-xl shadow-sm transition-all text-sm sm:text-base cursor-pointer active:scale-95"
          >
            <WhatsAppIcon size={18} color="#0A2540" />
            <span>Chat with King Shezy on WhatsApp</span>
          </a>

          <a
            id="cta-call-btn"
            href={`tel:${companyData.contact.phone.replace(/\s+/g, '')}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3.5 rounded-xl border border-white/20 transition-all text-sm sm:text-base cursor-pointer"
          >
            <PhoneCall className="w-4 h-4 text-[#E8A317]" />
            <span>Call {companyData.contact.phone}</span>
          </a>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-300/80">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#E8A317]" />
            <span>GR 15 Tafoki Close, Kabala West, Kaduna</span>
          </div>
          <span>&bull;</span>
          <span>Open Mon – Sat, 8:00 AM – 6:00 PM</span>
        </div>

      </div>
    </section>
  );
};

