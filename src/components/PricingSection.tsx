import React from 'react';
import { Language } from '../types';
import { PRICING_PLANS } from '../data/mockData';
import { Check, Star, ArrowLeft, ArrowRight, ShieldCheck, Box } from 'lucide-react';

interface PricingSectionProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ lang, onNavigate }) => {
  return (
    <section id="pricing" className="py-20 relative bg-[#050505] border-y border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <Box className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'پەکەیجەکانی پرینتکردن' : '3D Printing Tier Packages'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'پەکەیجە گونجاوەکانی ستۆدیۆی Kurd3D' : 'Transparent 3D Prototyping & Production Rates'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'لە پڕۆتۆتایپی تاكەوە تا بەرهەمهێنانی ڕێژەی زۆر بۆ کارگەکان بە نرخی دەستپێکی زۆر گونجاو.'
              : 'From single-part rapid SLA/FDM prototypes to full industrial batch manufacturing.'}
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all ${
                plan.popular
                  ? 'bg-[#0c0c0c] border-2 border-[#C5A059] shadow-2xl shadow-[#C5A059]/20 md:-translate-y-2'
                  : 'bg-[#0a0a0a] border border-neutral-800'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#C5A059] text-neutral-950 text-[11px] font-black tracking-wider uppercase shadow-md flex items-center gap-1.5">
                  <Star className="w-3 h-3 fill-current text-neutral-950" />
                  <span>{lang === 'ku' ? 'پڕداواکارترین پەکەیج' : 'Most Popular Choice'}</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-black text-white">
                    {lang === 'ku' ? plan.nameKu : plan.nameEn}
                  </h3>
                  <p className="text-xs text-[#D4AF37] mt-1 font-medium">
                    {lang === 'ku' ? plan.taglineKu : plan.taglineEn}
                  </p>
                </div>

                {/* Price Display */}
                <div className="flex items-baseline gap-1.5 pt-2 border-t border-neutral-800">
                  <span className="text-4xl font-black text-white">${plan.priceUSD}</span>
                  <span className="text-xs text-neutral-400 font-bold">/ {lang === 'ku' ? 'دەستپێک لە' : 'starts at'}</span>
                </div>

                {/* Features list */}
                <div className="space-y-3 pt-2">
                  {(lang === 'ku' ? plan.featuresKu : plan.featuresEn).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-300">
                      <div className="w-4 h-4 rounded-full bg-[#C5A059]/20 text-[#D4AF37] flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#C5A059]/30">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => onNavigate('contact')}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'gold-button shadow-lg shadow-[#C5A059]/20'
                      : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800'
                  }`}
                >
                  <span>{lang === 'ku' ? 'داواکردنی ئەم پەکەیجە' : 'Select Package'}</span>
                  {lang === 'ku' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

