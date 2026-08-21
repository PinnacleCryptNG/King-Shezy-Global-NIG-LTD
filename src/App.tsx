import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SectorsSection } from './components/SectorsSection';
import { CoreValuesSection } from './components/CoreValuesSection';
import { BrandStatementCTA } from './components/BrandStatementCTA';
import { ContactSection } from './components/ContactSection';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1C1A17] flex flex-col selection:bg-[#E8A317] selection:text-[#0A2540]">
      {/* 01 — Navigation Header */}
      <Navbar />

      <main className="flex-1">
        {/* 02 — Hero Section */}
        <Hero />

        {/* 03 — About & Corporate Brand Story */}
        <AboutSection />

        {/* 04 — 4 Business Sectors Showcase */}
        <SectorsSection />

        {/* 05 — Core Values */}
        <CoreValuesSection />

        {/* 06 — Brand Statement / CTA Banner */}
        <BrandStatementCTA />

        {/* 07 — Contact & Direct WhatsApp Hub */}
        <ContactSection />

        {/* 08 — Social Media Channels */}
        <SocialLinks />
      </main>

      {/* 09 — Corporate Footer */}
      <Footer />

      {/* Floating 24/7 WhatsApp Trigger */}
      <FloatingWhatsApp />
    </div>
  );
}
