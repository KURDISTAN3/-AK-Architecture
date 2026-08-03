import React from 'react';
import { Language } from '../types';
import { TESTIMONIALS } from '../data/mockData';
import { Printer, Star, ArrowUp, ShieldCheck, Box } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#C5A059]/20 text-neutral-400 text-xs">
      
      {/* Testimonials Banner inside footer top */}
      <div className="border-b border-neutral-800 py-16 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-white">
              {lang === 'ku' ? 'ڕای کڕیارانی پێشوومان' : 'What Our Clients Say'}
            </h3>
            <p className="text-neutral-400 text-xs">
              {lang === 'ku' ? 'ڕەزامەندی هۆگرانی دیزاینی سێ ڕەهەندی و کۆمپانیای پڕۆژەکان گەورەترین سەرکەوتنی ئێمەیە.' : 'Feedback from Kurdistan engineers, architects, and creators.'}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#0e0e0e] p-6 rounded-2xl space-y-4 border border-[#C5A059]/20">
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="text-neutral-300 leading-relaxed italic text-xs">
                  "{lang === 'ku' ? t.contentKu : t.contentEn}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-neutral-800">
                  <img src={t.avatar} alt={t.nameKu} className="w-9 h-9 rounded-full object-cover border border-[#C5A059]/30" />
                  <div>
                    <p className="font-bold text-white text-xs">{lang === 'ku' ? t.nameKu : t.nameEn}</p>
                    <p className="text-[10px] text-[#D4AF37]">{lang === 'ku' ? t.companyKu : t.companyEn}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        
        {/* Col 1: Brand */}
        <div className="col-span-2 md:col-span-1 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-neutral-900 border border-[#C5A059]/40 flex items-center justify-center shadow-lg shadow-[#C5A059]/20">
              <BrandLogo size="md" variant="white" showText={false} />
            </div>
            <div>
              <span className="font-extrabold text-lg text-white block">
                3D Printer <span className="text-[#D4AF37]">Kurdistan</span>
              </span>
              <span className="text-[10px] text-[#D4AF37] font-semibold tracking-wider uppercase block">
                ARCHITECTURE KURDISTAN
              </span>
            </div>
          </div>
          <p className="text-neutral-400 leading-relaxed">
            {lang === 'ku'
              ? 'پێشەنگترین ستۆدیۆی پرینتی سێ ڕەهەندی و دروستکردنی ماکێتی ئەندازیاری و پارچەی پیشەسازی لە کوردستان.'
              : 'Leading industrial 3D printing, rapid prototyping, and CAD design studio in Iraqi Kurdistan.'}
          </p>
          <div className="flex items-center gap-2 text-[#D4AF37] font-mono text-[11px]">
            <ShieldCheck className="w-4 h-4" />
            <span>0.05mm High Tolerance Guaranteed</span>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <p className="font-bold text-white text-xs uppercase tracking-wider">
            {lang === 'ku' ? 'بەشە سەرەکییەکان' : 'Navigation'}
          </p>
          <ul className="space-y-2 text-xs">
            <li>
              <button onClick={() => onNavigate('hero')} className="hover:text-[#D4AF37] transition-colors">
                {lang === 'ku' ? 'دەستپێک' : 'Home'}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-[#D4AF37] transition-colors">
                {lang === 'ku' ? 'خزمەتگوزارییەکان' : '3D Services'}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('quote-calculator')} className="hover:text-[#D4AF37] transition-colors">
                {lang === 'ku' ? 'ئەژمێری تێچووی STL' : 'STL Cost Estimator'}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('portfolio')} className="hover:text-[#D4AF37] transition-colors">
                {lang === 'ku' ? 'نموونەی کارەکان' : 'Portfolio'}
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('system-demo')} className="hover:text-[#D4AF37] transition-colors">
                {lang === 'ku' ? 'کارگەی پرینتەرەکان' : 'Printer Farm Live'}
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Services */}
        <div className="space-y-3">
          <p className="font-bold text-white text-xs uppercase tracking-wider">
            {lang === 'ku' ? 'ماددە و جۆرەکان' : 'Print Tech'}
          </p>
          <ul className="space-y-2 text-xs">
            <li className="text-neutral-400">{lang === 'ku' ? 'پرینتی SLA 8K High Resin' : 'SLA Precision Resin'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'پرینتی FDM (PLA, PETG, ABS)' : 'FDM Multi-Material'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'دیزاینی CAD و 3D Modeling' : 'CAD Engineering'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'ماکێتی تەلارسازی و بەرهەم' : 'Architectural Models'}</li>
          </ul>
        </div>

        {/* Col 4: Cities */}
        <div className="space-y-3">
          <p className="font-bold text-white text-xs uppercase tracking-wider">
            {lang === 'ku' ? 'ناوچەکان' : 'Coverage'}
          </p>
          <ul className="space-y-2 text-xs">
            <li className="text-neutral-400">{lang === 'ku' ? 'هەولێر (کارگەی سەرەکی)' : 'Erbil Central Farm'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'سلێمانی (گەیاندنی خێرا)' : 'Sulaymaniyah Express'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'دهۆک و کەرکووک' : 'Duhok & Kirkuk Logistics'}</li>
            <li className="text-neutral-400">{lang === 'ku' ? 'گەیاندن بۆ هەموو کوردستان' : 'All Kurdistan Cities'}</li>
          </ul>
        </div>

      </div>

      {/* Bottom Legal */}
      <div className="border-t border-neutral-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          <p>© 2026 {lang === 'ku' ? '3D Printer Kurdistan - سەرجەم مافەکان پارێزراون' : '3D Printer Kurdistan. All Rights Reserved.'}</p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 transition-colors"
          >
            <span>{lang === 'ku' ? 'سەرەوە' : 'Back to top'}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </footer>
  );
};

