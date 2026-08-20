import React, { useState } from 'react';
import { companyData, businessSectors } from '../data/companyData';
import { Mail, MapPin, Phone, Clock, CheckCircle2, Copy, Check } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';

export const ContactSection: React.FC = () => {
  const [selectedBusiness, setSelectedBusiness] = useState<string>('General Question');
  const [senderName, setSenderName] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(companyData.contact.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(companyData.contact.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSendViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const namePart = senderName ? `My name is ${senderName}.` : '';
    const fullText = `Hello King Shezy, ${namePart}\n\nI am inquiring about: ${selectedBusiness}\nMessage: ${senderMessage || 'I would like to make an inquiry.'}`;
    const url = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(fullText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const directWhatsAppUrl = `https://wa.me/${companyData.contact.whatsapp}?text=${encodeURIComponent(
    'Hello King Shezy, I would like to chat with your team.'
  )}`;

  return (
    <section id="contact" className="py-20 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3.5 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#0B2545] text-xs font-bold uppercase tracking-wider">
            <span>Get in Touch</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact King Shezy
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
            Call our Kaduna office or send a direct message on WhatsApp for quick assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Direct Contact Details & Information */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Primary Direct WhatsApp Hub Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#0B2545] text-white shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold flex items-center gap-1.5 border border-white/10">
                  <WhatsAppIcon size={14} color="#FBBF24" />
                  <span>WhatsApp Line</span>
                </span>
                <span className="text-xs text-slate-300">Kaduna Office</span>
              </div>

              <div>
                <h3 className="font-heading text-xl font-bold text-white">
                  Fast WhatsApp Assistance
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  Message us for plantain chips orders, party tickets, grain supply, or laundry bookings.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white/10 border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span className="font-bold text-base text-white">
                    {companyData.contact.phone}
                  </span>
                </div>
                <button
                  onClick={handleCopyPhone}
                  title="Copy Phone Number"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer text-xs flex items-center gap-1"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                id="contact-direct-whatsapp-btn"
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-colors shadow-2xs text-sm cursor-pointer"
              >
                <WhatsAppIcon size={16} color="#FFFFFF" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Office & Email Cards */}
            <div className="space-y-3">
              
              {/* Address */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-blue-50 text-[#0B2545] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 flex-1 text-left">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Office Location
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {companyData.location.address}
                  </div>
                  <div className="text-xs text-slate-600">
                    Kabala West, Kaduna, Nigeria
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5">
                <div className="p-2.5 rounded-lg bg-amber-50 text-amber-800 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 flex-1 text-left">
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center justify-between">
                    <span>Email Address</span>
                    <button
                      onClick={handleCopyEmail}
                      className="text-[11px] text-[#0B2545] hover:underline cursor-pointer"
                    >
                      {copiedEmail ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <a
                    href={`mailto:${companyData.contact.email}`}
                    className="text-sm font-bold text-slate-900 hover:text-blue-700 block break-all"
                  >
                    {companyData.contact.email}
                  </a>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                <span>
                  <strong className="text-slate-900">Hours:</strong> Mon – Sat, 8:00 AM – 6:00 PM
                </span>
              </div>

            </div>

          </div>

          {/* Right Column: Simple Inquiry Composer */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs space-y-5 text-left">
              
              <div className="space-y-1 border-b border-slate-200 pb-4">
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                  Send a Quick Message
                </h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  Choose what you need and click send to open directly in WhatsApp or Email.
                </p>
              </div>

              <form onSubmit={handleSendViaWhatsApp} className="space-y-4">
                
                {/* Sector Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    What are you interested in?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedBusiness('King Shezy Chips (Snacks)')}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors text-center cursor-pointer ${
                        selectedBusiness === 'King Shezy Chips (Snacks)'
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      🍿 King Shezy Chips
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedBusiness('Events & Entertainment')}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors text-center cursor-pointer ${
                        selectedBusiness === 'Events & Entertainment'
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      🎉 Events & Shows
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedBusiness('King Shezy Agro (Farm Produce)')}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors text-center cursor-pointer ${
                        selectedBusiness === 'King Shezy Agro (Farm Produce)'
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      🌾 Farm Produce
                    </button>

                    <button
                      type="button"
                      onClick={() => setSelectedBusiness('King Shezy Laundry')}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors text-center cursor-pointer ${
                        selectedBusiness === 'King Shezy Laundry'
                          ? 'bg-[#0B2545] text-white'
                          : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      🧺 Laundry & Care
                    </button>
                  </div>
                </div>

                {/* Sender Name */}
                <div>
                  <label htmlFor="inquiry-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Name (Optional)
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Ibrahim Musa"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="inquiry-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Message Details
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder="Tell us what you need (quantity of chips, grain volume, laundry pickup address, etc.)..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
                  />
                </div>

                {/* Submit Actions */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    id="submit-inquiry-whatsapp"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-5 rounded-xl shadow-2xs transition-colors text-sm cursor-pointer"
                  >
                    <WhatsAppIcon size={16} color="#FFFFFF" />
                    <span>Send on WhatsApp</span>
                  </button>

                  <a
                    href={`mailto:${companyData.contact.email}?subject=${encodeURIComponent(
                      `Inquiry: ${selectedBusiness} - ${senderName || 'Customer'}`
                    )}&body=${encodeURIComponent(
                      `Name: ${senderName || 'N/A'}\nSubject: ${selectedBusiness}\n\nMessage:\n${
                        senderMessage || 'Hello King Shezy, I would like to inquire about your services.'
                      }`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-800 font-semibold py-3 px-5 rounded-xl border border-slate-300 transition-colors text-sm"
                  >
                    <Mail className="w-4 h-4 text-slate-600" />
                    <span>Send by Email</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Official response within business hours.</span>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};


