import React, { useState } from 'react';
import { Language } from '../types';
import { 
  Box, 
  Globe2, 
  Sparkles, 
  Menu, 
  X, 
  Printer, 
  Calculator, 
  Upload,
  Zap
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  onOpenAI: () => void;
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  onOpenAI,
  onOpenQuote,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'hero', ku: 'دەستپێک', en: 'Home' },
    { id: 'services', ku: 'خزمەتگوزارییەکان', en: 'Services' },
    { id: 'system-demo', ku: 'ستۆدیۆی 3D', en: 'Live Printers' },
    { id: 'quote-calculator', ku: 'ئەژمێری STL', en: '3D Price Estimator' },
    { id: 'portfolio', ku: 'پڕۆژەکان', en: 'Portfolio' },
    { id: 'pricing', ku: 'پەکەیجەکان', en: 'Pricing' },
    { id: 'contact', ku: 'داواکردنی STL', en: 'Upload STL' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C5A059]/20 bg-[#050505]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl gold-gradient-bg flex items-center justify-center shadow-lg shadow-[#C5A059]/20 group-hover:scale-105 transition-transform">
            <Box className="w-6 h-6 text-[#050505]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-[#C5A059] transition-colors">
                {lang === 'ku' ? 'Kurd3D Studio' : 'Kurd3D Studio'}
              </span>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/40">
                3D PRINT
              </span>
            </div>
            <p className="text-xs text-neutral-400 font-medium hidden sm:block">
              {lang === 'ku' ? 'ستۆدیۆی پرینتکردنی سێ ڕەهەندی و CAD' : '3D Printing & Custom Prototyping'}
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="px-3 py-2 text-sm font-medium text-neutral-300 hover:text-[#C5A059] hover:bg-neutral-900/80 rounded-lg transition-colors"
            >
              {lang === 'ku' ? link.ku : link.en}
            </button>
          ))}
        </nav>

        {/* Action Controls & Language Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'ku' ? 'en' : 'ku')}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-neutral-900 text-neutral-200 border border-neutral-800 hover:border-[#C5A059]/40 transition-colors"
            title="گۆڕینی زمان / Switch Language"
          >
            <Globe2 className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'English' : 'کوردی'}</span>
          </button>

          {/* AI 3D Printing Advisor Button */}
          <button
            onClick={onOpenAI}
            className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-xl bg-[#C5A059]/10 text-[#D4AF37] border border-[#C5A059]/30 hover:border-[#C5A059]/70 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span>{lang === 'ku' ? 'ڕاوێژکاری 3D' : '3D AI Assistant'}</span>
          </button>

          {/* Upload STL / Instant Quote Button */}
          <button
            onClick={() => handleLinkClick('contact')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl gold-button shadow-lg shadow-[#C5A059]/10"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{lang === 'ku' ? 'ناردنی فایلی STL' : 'Upload STL File'}</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setLang(lang === 'ku' ? 'en' : 'ku')}
            className="p-2 text-xs font-semibold rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800"
          >
            {lang === 'ku' ? 'EN' : 'کورد'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-neutral-900 text-neutral-200 border border-neutral-800 hover:bg-neutral-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-[#C5A059]/20 bg-[#0a0a0a]/95 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="w-full text-right px-4 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-lg transition-colors"
            >
              {lang === 'ku' ? link.ku : link.en}
            </button>
          ))}
          <div className="pt-2 border-t border-neutral-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenAI();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/30"
            >
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span>{lang === 'ku' ? 'ڕاوێژکاری ژیری 3D' : '3D AI Assistant'}</span>
            </button>
            <button
              onClick={() => {
                handleLinkClick('contact');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl gold-button"
            >
              <Upload className="w-4 h-4" />
              <span>{lang === 'ku' ? 'ناردنی فایلی STL' : 'Upload STL File'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

