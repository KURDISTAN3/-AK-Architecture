import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { DashboardPreview } from './components/DashboardPreview';
import { QuoteEstimator } from './components/QuoteEstimator';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { BookingSection } from './components/BookingSection';
import { AIAssistantModal } from './components/AIAssistantModal';
import { AdminPortalModal } from './components/AdminPortalModal';
import { Footer } from './components/Footer';
import { useAuth } from './context/AuthContext';
import { CheckCircle2, MessageSquare, ShieldCheck, X } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState<Language>('ku');
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const { user, whatsappAlertUrl, clearWhatsAppAlert } = useAuth();

  // Update HTML document direction and language attribute based on selected language
  useEffect(() => {
    const rootEl = document.documentElement;
    if (lang === 'ku') {
      rootEl.setAttribute('dir', 'rtl');
      rootEl.setAttribute('lang', 'ku');
    } else {
      rootEl.setAttribute('dir', 'ltr');
      rootEl.setAttribute('lang', 'en');
    }
  }, [lang]);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 selection:bg-[#C5A059] selection:text-neutral-950 font-sans">
      {/* Navigation Header */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenAI={() => setAiModalOpen(true)}
        onOpenQuote={() => handleNavigate('quote-calculator')}
        onNavigate={handleNavigate}
        onOpenPortal={() => setPortalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          lang={lang}
          onOpenAI={() => setAiModalOpen(true)}
          onOpenQuote={() => handleNavigate('quote-calculator')}
          onNavigate={handleNavigate}
        />

        {/* 2. Core Services */}
        <ServicesSection
          lang={lang}
          onOpenQuote={() => handleNavigate('quote-calculator')}
          onNavigate={handleNavigate}
        />

        {/* 3. Interactive Live ERP System Dashboard Demo */}
        <DashboardPreview lang={lang} />

        {/* 4. Interactive Project Quote & Cost Calculator */}
        <QuoteEstimator
          lang={lang}
          onNavigate={handleNavigate}
        />

        {/* 5. Filterable Portfolio Work */}
        <PortfolioSection lang={lang} />

        {/* 6. Transparent Pricing Plans */}
        <PricingSection
          lang={lang}
          onNavigate={handleNavigate}
        />

        {/* 7. Project Inquiry & Booking Form */}
        <BookingSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} onNavigate={handleNavigate} />

      {/* Gemini AI Tech Assistant Modal Drawer */}
      <AIAssistantModal
        lang={lang}
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />

      {/* Developer & Admin Portal Modal */}
      <AdminPortalModal
        lang={lang}
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
      />
    </div>
  );
}
