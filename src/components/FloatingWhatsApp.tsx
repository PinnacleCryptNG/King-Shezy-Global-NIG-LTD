import React, { useState } from 'react';
import { companyData } from '../data/companyData';
import { X, Send } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { LogoEmblem } from './Logo';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [quickText, setQuickText] = useState('');

  const handleStartChat = (presetText?: string) => {
    const textToSend = presetText || quickText || 'Hello King Shezy Global, I would like to make an inquiry.';
    const url = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(textToSend)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {/* Expanded Quick Chat Card */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200 text-left">
          
          {/* Header */}
          <div className="bg-[#0A2540] p-4 text-white flex items-center justify-between border-b border-[#1B2A4A]">
            <div className="flex items-center gap-3">
              <LogoEmblem size={28} variant="master" />
              <div>
                <div className="font-bold text-sm leading-tight">King Shezy Global</div>
                <div className="text-[11px] text-[#F5A623]">
                  Kaduna Office Support
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              aria-label="Close chat window"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#FAF9F6] space-y-3">
            <div className="p-3 bg-white rounded-xl border border-[#F0EFEA] shadow-[0_4px_20px_-2px_rgba(28,26,23,0.03)] text-xs text-[#1C1A17] space-y-1">
              <p className="font-bold text-[#0A2540]">
                Direct WhatsApp Channel
              </p>
              <p className="text-[#6B6661]">
                Ask about chips orders, event tickets, grains supply, or laundry bookings.
              </p>
            </div>

            {/* Custom Input */}
            <div className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={quickText}
                onChange={(e) => setQuickText(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-3 py-2.5 text-xs bg-white border border-[#F0EFEA] text-[#1C1A17] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0A2540]"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleStartChat();
                }}
              />
              <button
                onClick={() => handleStartChat()}
                className="px-3.5 py-2.5 rounded-xl bg-[#2E8B57] hover:bg-[#247346] text-white transition-all active:scale-95 cursor-pointer shrink-0 flex items-center gap-1.5 text-xs font-bold"
              >
                <span>Send</span>
                <Send className="w-3 h-3" />
              </button>
            </div>

          </div>

          <div className="px-4 py-2 bg-white border-t border-[#F0EFEA] text-[10px] text-center text-[#6B6661] font-medium">
            Direct WhatsApp: +234 901 131 4124
          </div>

        </div>
      )}

      {/* Floating Trigger Button with Official Icon */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 bg-[#2E8B57] hover:bg-[#247346] text-white rounded-full shadow-lg hover:shadow-xl transition-all active:scale-95 cursor-pointer border-2 border-white"
        aria-label="Open WhatsApp conversation"
        title="Chat on WhatsApp"
      >
        <WhatsAppIcon size={24} color="#FFFFFF" />
      </button>
    </div>
  );
};
