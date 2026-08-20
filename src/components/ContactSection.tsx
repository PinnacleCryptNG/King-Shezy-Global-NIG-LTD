import React, { useState } from 'react';
import { companyData, businessSectors } from '../data/companyData';
import { Mail, MapPin, Phone, Send, Clock, CheckCircle2, Copy, Check } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const ContactSection: React.FC = () => {
  const [selectedSector, setSelectedSector] = useState<string>('General Inquiry');
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(companyData.contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(companyData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSendViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const greeting = senderName ? `Hello King Shezy Global, my name is ${senderName}.` : `Hello King Shezy Global,`;
    const fullText = `${greeting}\n\nInterest: ${selectedSector}\nMessage: ${senderMessage || 'I would like to make an inquiry regarding your services.'}`;
    const url = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(fullText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy Global Nig Ltd, I would like to chat with your team on WhatsApp.'
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5 text-[#0B2545]" />
            <span>Connect & Inquire</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Contact King Shezy Global
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Reach our administrative office or connect directly with our sector managers via WhatsApp and Email.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left Column: Direct Contact Details & Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Direct WhatsApp Hub Card */}
            <div className="p-7 rounded-2xl bg-[#0B2545] text-white shadow-lg space-y-5 border border-blue-950">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold flex items-center gap-1.5 border border-white/10">
                  <WhatsAppIcon size={14} color="#FBBF24" />
                  Official WhatsApp Desk
                </span>
                <span className="text-xs text-slate-300 font-medium">Kaduna, Nigeria</span>
              </div>

              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  Direct WhatsApp Communication
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Direct channel for snack wholesale orders, event inquiries, farm produce supplies, and laundry care.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-400" />
                  <span className="font-heading font-bold text-base sm:text-lg text-white">
                    {companyData.contact.phone}
                  </span>
                </div>
                <button
                  onClick={handleCopyPhone}
                  title="Copy Phone Number"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <a
                id="contact-direct-whatsapp-btn"
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-sm transition-all active:scale-95 text-sm sm:text-base group cursor-pointer"
              >
                <WhatsAppIcon size={18} color="#FFFFFF" />
                <span>Open WhatsApp Chat</span>
              </a>
            </div>

            {/* Corporate Location & Email Cards */}
            <div className="space-y-3">
              
              {/* Address */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-100 text-[#0B2545] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Corporate Office Address
                  </div>
                  <div className="text-sm sm:text-base font-bold text-slate-900">
                    {companyData.location.address}
                  </div>
                  <div className="text-xs text-slate-600">
                    {companyData.location.city}, {companyData.location.state}, {companyData.location.country}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-100 text-[#B45309] shrink-0 mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                    <span>Corporate Email</span>
                    <button
                      onClick={handleCopyEmail}
                      className="text-[11px] text-[#0B2545] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      {copiedEmail ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={`mailto:${companyData.contact.email}`}
                    className="text-sm sm:text-base font-bold text-slate-900 hover:text-blue-700 block break-all"
                  >
                    {companyData.contact.email}
                  </a>
                  <div className="text-xs text-slate-600">
                    Official correspondence & business proposals
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>
                  <strong className="text-slate-900">Business Hours:</strong> Monday – Saturday (8:00 AM – 6:00 PM WAT)
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Inquiry Composer */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm space-y-6">
              
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="text-xs font-bold uppercase tracking-widest text-[#0B2545]">
                  Direct Routing
                </div>
                <h3 className="font-heading text-2xl font-extrabold text-slate-900">
                  Send an Inquiry
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Select your sector of interest and send your message directly to management.
                </p>
              </div>

              <form onSubmit={handleSendViaWhatsApp} className="space-y-5">
                
                {/* Sector Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Select Business Sector
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSector('General Inquiry')}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-center cursor-pointer ${
                        selectedSector === 'General Inquiry'
                          ? 'bg-[#0B2545] text-white shadow-xs'
                          : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      General Inquiry
                    </button>

                    {businessSectors.map((sector) => (
                      <button
                        key={sector.id}
                        type="button"
                        onClick={() => setSelectedSector(sector.name)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold transition-all text-center truncate cursor-pointer ${
                          selectedSector === sector.name
                            ? 'bg-[#0B2545] text-white shadow-xs'
                            : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                        }`}
                        title={sector.shortName}
                      >
                        {sector.shortName}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sender Name */}
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Name or Organization (Optional)
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alhaji Ibrahim / Retail Partner"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2545] focus:border-transparent transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="inquiry-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Inquiry / Requirements
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Describe your request (e.g. wholesale volume, event details, crop supply, or garment service)..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2545] focus:border-transparent transition-all"
                  />
                </div>

                {/* Submit Actions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    id="submit-inquiry-whatsapp"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#07192F] text-white font-bold py-3.5 px-6 rounded-xl shadow-xs transition-all active:scale-95 text-sm cursor-pointer"
                  >
                    <WhatsAppIcon size={16} color="#FFFFFF" />
                    <span>Send Message on WhatsApp</span>
                  </button>

                  <a
                    href={`mailto:${companyData.contact.email}?subject=${encodeURIComponent(
                      `Inquiry: ${selectedSector} - ${senderName || 'Customer'}`
                    )}&body=${encodeURIComponent(
                      `Name: ${senderName || 'N/A'}\nSector: ${selectedSector}\n\nMessage:\n${
                        senderMessage || 'Hello King Shezy Global, I would like to inquire about your services.'
                      }`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-bold py-3.5 px-5 rounded-xl border border-slate-300 transition-all text-sm"
                  >
                    <Mail className="w-4 h-4 text-slate-600" />
                    <span>Email Instead</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Direct connection to King Shezy customer desk ({companyData.contact.phone})</span>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

