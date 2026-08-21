import React from 'react';
import { companyData } from '../data/companyData';
import { ExternalLink } from 'lucide-react';
import { TikTokIcon, InstagramIcon } from './BrandIcons';

export const SocialLinks: React.FC = () => {
  return (
    <section className="py-12 bg-[#FAF9F6] text-[#1C1A17] border-t border-[#F0EFEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="text-center md:text-left space-y-1">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
              Follow King Shezy Online
            </h3>
            <p className="text-xs sm:text-sm text-[#6B6661]">
              Check out our latest videos, snack updates, and event photos on TikTok and Instagram.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {/* Instagram Card */}
            <a
              id="social-instagram-link"
              href={companyData.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF9F6] border border-[#F0EFEA] text-[#1C1A17] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] transition-all cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-[#E8A317] text-[#0A2540] flex items-center justify-center">
                <InstagramIcon size={16} color="#0A2540" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-semibold text-[#6B6661] uppercase">Instagram</div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1A17]">
                  {companyData.social.instagram.handle}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#6B6661] ml-1" />
            </a>

            {/* TikTok Card with Official Icon */}
            <a
              id="social-tiktok-link"
              href={companyData.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-white hover:bg-[#FAF9F6] border border-[#F0EFEA] text-[#1C1A17] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] transition-all cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-[#0A2540] text-white flex items-center justify-center">
                <TikTokIcon size={16} color="#FFFFFF" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-semibold text-[#6B6661] uppercase">TikTok</div>
                <div className="text-xs sm:text-sm font-bold text-[#1C1A17]">
                  {companyData.social.tiktok.handle}
                </div>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-[#6B6661] ml-1" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};


