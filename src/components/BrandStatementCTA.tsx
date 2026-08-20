import React from 'react';
import { companyData } from '../data/companyData';
import { MessageCircle, PhoneCall, Sparkles, ShieldCheck } from 'lucide-react';
import { LogoEmblem } from './Logo';

export const BrandStatementCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy Global Nig Ltd, I am contacting you from the One Vision Multiple Solutions portal.'
  )}`;

  return (
    <section className="py-16 sm:py-20 bg-gradient-to-br from-[#0B2545] via-[#0F2C59] to-slate-900 text-white relative overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:20px_20px]"></div>
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/5 border border-white/15 rounded-3xl p-8 sm:p-12 lg:p-16 backdrop-blur-md shadow-2xl">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Copy */}
            <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Corporate Milestone</span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
                One Vision.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-300">
                  Multiple Solutions.
                </span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl leading-relaxed">
                {companyData.brandStatement}
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-amber-400" />
                  Kaduna Head Office
                </span>
                <span className="text-slate-500">&bull;</span>
                <span>FMCG Snacks</span>
                <span className="text-slate-500">&bull;</span>
                <span>Live Entertainment</span>
                <span className="text-slate-500">&bull;</span>
                <span>Agribusiness</span>
                <span className="text-slate-500">&bull;</span>
                <span>Garment Care</span>
              </div>
            </div>

            {/* Action Card */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="w-full max-w-sm p-6 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-lg text-center space-y-4 shadow-xl">
                <div className="flex justify-center">
                  <LogoEmblem size={56} variant="master" className="shadow-lg border border-[#D4AF37]" />
                </div>
                
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Partner With Us Today
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Get in direct contact with King Shezy management.
                  </p>
                </div>

                <a
                  id="cta-talk-to-kingshezy"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#C5A059] text-slate-950 font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition-all active:scale-95 text-sm group"
                >
                  <MessageCircle className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
                  <span>Talk to King Shezy</span>
                </a>

                <div className="text-[11px] text-slate-400 flex items-center justify-center gap-1.5">
                  <PhoneCall className="w-3 h-3 text-amber-400" />
                  <span>Direct WhatsApp line: {companyData.contact.phone}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
