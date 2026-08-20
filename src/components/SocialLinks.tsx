import React from 'react';
import { companyData } from '../data/companyData';
import { ExternalLink, Sparkles } from 'lucide-react';
import { TikTokIcon, InstagramIcon } from './BrandIcons';

export const SocialLinks: React.FC = () => {
  return (
    <section className="py-12 bg-slate-100/70 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="text-center md:text-left space-y-1">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                Official Media Channels
              </span>
            </div>
            <h3 className="font-heading text-lg sm:text-xl font-extrabold text-slate-900">
              Follow King Shezy Global On Social Media
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Stay updated on product launches, entertainment showcases, event tickets, and agricultural updates.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {/* Instagram Card */}
            <a
              id="social-instagram-link"
              href={companyData.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 border border-slate-300/80 hover:border-pink-300 text-slate-900 shadow-sm transition-all group"
            >
              <div className="p-2 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white shadow-sm flex items-center justify-center">
                <InstagramIcon size={18} color="#FFFFFF" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Instagram</div>
                <div className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-pink-600 transition-colors">
                  {companyData.social.instagram.handle}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-700 transition-colors ml-1" />
            </a>

            {/* TikTok Card with Official Icon */}
            <a
              id="social-tiktok-link"
              href={companyData.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-white hover:bg-slate-900 hover:text-white border border-slate-300/80 hover:border-slate-900 text-slate-900 shadow-sm transition-all group"
            >
              <div className="p-2 rounded-lg bg-black text-white shadow-sm group-hover:bg-white group-hover:text-black transition-colors flex items-center justify-center">
                <TikTokIcon size={18} color="currentColor" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-bold text-slate-500 group-hover:text-slate-400 uppercase tracking-wider">TikTok</div>
                <div className="text-xs sm:text-sm font-bold group-hover:text-white transition-colors">
                  {companyData.social.tiktok.handle}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors ml-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

