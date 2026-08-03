import React, { useState } from 'react';
import { Language, Print3DQuoteSelection, Print3DQuoteResult } from '../types';
import { 
  Calculator, 
  Check, 
  Sparkles, 
  Zap, 
  Clock, 
  Upload, 
  Download,
  Printer,
  Box,
  Layers,
  PhoneCall,
  Lock,
  UserCheck
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../context/AuthContext';

interface QuoteEstimatorProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export const QuoteEstimator: React.FC<QuoteEstimatorProps> = ({ lang, onNavigate }) => {
  const { user, signInWithGoogle } = useAuth();
  
  const [selection, setSelection] = useState<Print3DQuoteSelection>({
    material: 'PLA',
    estimatedGramWeight: 100,
    infillPercentage: 20,
    layerHeightMm: 0.2,
    finishOption: 'standard',
    quantity: 1
  });

  const [loading, setLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<Print3DQuoteResult>({
    estimatedUSD: 50,
    estimatedIQD: '75,000',
    estimatedHours: '٤ - ٦ کاتژمێر',
    gramWeight: 100
  });

  const computeLocalQuote = (sel: Print3DQuoteSelection): Print3DQuoteResult => {
    const grams = Math.max(1, sel.estimatedGramWeight || 10);
    const qty = Math.max(1, sel.quantity || 1);
    const totalGrams = grams * qty;

    const pricePerGram = 0.50;
    let baseCost = totalGrams * pricePerGram;

    if (sel.finishOption === 'sanded') baseCost += 10 * qty;
    if (sel.finishOption === 'painted') baseCost += 25 * qty;
    if (sel.urgentService) baseCost *= 1.25;

    const totalUSD = Math.round(baseCost);
    const totalIQD = (totalUSD * 1500).toLocaleString('en-US');
    const hours = Math.ceil(totalGrams / 25);

    return {
      estimatedUSD: totalUSD,
      estimatedIQD: totalIQD,
      estimatedHours: `${hours} - ${hours + 2} کاتژمێر`,
      gramWeight: totalGrams
    };
  };

  const handleRecalculate = async (sel: Print3DQuoteSelection) => {
    // Instant zero-latency UI update
    const immediateQuote = computeLocalQuote(sel);
    setQuoteResult(immediateQuote);

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sel)
      });
      if (res.ok) {
        const data = await res.json();
        setQuoteResult(data);
      }
    } catch (err) {
      console.error('Quote recalculation network error:', err);
    }
  };

  const updateSelection = (partial: Partial<Print3DQuoteSelection>) => {
    const updated = { ...selection, ...partial };
    setSelection(updated);
    handleRecalculate(updated);
  };

  return (
    <section id="quote-calculator" className="py-20 relative bg-[#050505] border-y border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <BrandLogo size="sm" variant="white" showText={false} />
            <span>{lang === 'ku' ? 'ئەژمێری فایلی STL و تێچووی 3D Printer Kurdistan' : '3D Printer Kurdistan STL Estimator'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'تێچووی پرینتکردنی سێ ڕەهەندی بخەمڵێنە' : 'Estimate Your 3D Print Cost & Filament'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'ماددە، کێش بە گرام، چڕی پڕکردنەوە (Infill)، و لایەر هەڵبژێرە بۆ هەژمارکردنی ڕاستەوخۆ بە USD و IQD.'
              : 'Select material grade, gram weight, infill density, and surface layer height for an instant live quotation.'}
          </p>
        </div>

        {/* Wizard Container with Auth Overlay */}
        <div className="relative">
          {/* Non-logged in User Lock Overlay */}
          {!user && (
            <div className="absolute inset-0 z-30 rounded-3xl bg-black/85 backdrop-blur-md border-2 border-[#C5A059]/40 flex flex-col items-center justify-center p-6 text-center shadow-2xl space-y-5 animate-fadeIn">
              <div className="w-16 h-16 rounded-3xl bg-[#C5A059]/20 border-2 border-[#C5A059] flex items-center justify-center shadow-lg shadow-[#C5A059]/30">
                <Lock className="w-8 h-8 text-[#D4AF37]" />
              </div>

              <div className="max-w-md space-y-2">
                <h3 className="text-2xl font-black text-white tracking-tight">
                  {lang === 'ku' ? 'تۆماربوون بە Gmail پێویستە' : 'Gmail Registration Required'}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed font-medium">
                  {lang === 'ku'
                    ? 'بۆ ئەوەی بتوانیت تێچووی کارەکەت (کێش بە گرام و بەهای پرینت بە $0.50) ئەژمار بکەیت، پێویستە سەرەتا بە هەژماری Gmail خۆت تۆمار بکەیت.'
                    : 'To calculate your 3D print material cost ($0.50/gram rate), please sign in with your Google Gmail account.'}
                </p>
              </div>

              <button
                onClick={() => signInWithGoogle()}
                className="px-8 py-4 rounded-2xl bg-white text-neutral-950 font-black text-sm flex items-center justify-center gap-3 shadow-xl hover:bg-neutral-100 hover:scale-105 transition-all cursor-pointer border border-neutral-200"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>{lang === 'ku' ? 'تۆماربوون و چوونەژوورەوە بە Gmail' : 'Sign in with Google Gmail'}</span>
              </button>

              <p className="text-[11px] text-[#D4AF37] font-semibold">
                {lang === 'ku' ? 'تەنها سەردانیکەرانی تۆمارکراو دەتوانن ئەژمێری نرخ بەکاربێنن' : 'Only authenticated users can access the calculation engine'}
              </p>
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form */}
          <div className="lg:col-span-7 bg-[#0c0c0c] p-6 sm:p-8 rounded-3xl border border-[#C5A059]/30 space-y-6">
            
            {/* Step 1: Material Standard */}
            <div className="space-y-3">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300 flex items-center justify-between">
                <span>{lang === 'ku' ? '١. ماددەی سەرەکی پرینتکردن (Material)' : '1. Standard Material'}</span>
                <span className="text-[#D4AF37] font-mono text-xs bg-[#C5A059]/20 px-2.5 py-0.5 rounded-full border border-[#C5A059]/30">
                  {lang === 'ku' ? 'تەنها PLA بەکاردێت' : 'PLA Only'}
                </span>
              </label>
              
              <div className="p-4 rounded-2xl bg-[#C5A059]/15 border-2 border-[#C5A059] flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-extrabold text-white">PLA Premium Filament</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#C5A059] text-neutral-950 uppercase">
                      Standard
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300">
                    {lang === 'ku' 
                      ? 'ماددەی ئۆریجیناڵی PLA بە بەرزترین کوالێتی و زۆربوونی ڕەنگەکان.' 
                      : 'High-precision eco-friendly PLA filament with superior surface finish.'}
                  </p>
                </div>
                <div className="text-right flex-shrink-0 pl-3 dir-ltr">
                  <div className="text-xl font-black text-[#D4AF37]">$0.50</div>
                  <div className="text-[10px] text-neutral-400 font-bold">/ {lang === 'ku' ? 'گرام' : 'gram'}</div>
                </div>
              </div>
            </div>

            {/* Step 2: Weight & Quantity */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300 flex justify-between">
                  <span>{lang === 'ku' ? 'کێشی مەزەندەکراو (گرام)' : 'Estimated Weight (Grams)'}</span>
                  <span className="text-[#D4AF37] font-mono">{selection.estimatedGramWeight} g</span>
                </label>
                <input 
                  type="range" 
                  min="10" 
                  max="1500" 
                  step="10"
                  value={selection.estimatedGramWeight} 
                  onChange={(e) => updateSelection({ estimatedGramWeight: parseInt(e.target.value) })}
                  className="w-full accent-[#C5A059] bg-neutral-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300 flex justify-between">
                  <span>{lang === 'ku' ? 'ژمارەی پارچە (Quantity)' : 'Print Quantity'}</span>
                  <span className="text-[#D4AF37] font-mono">{selection.quantity} x</span>
                </label>
                <input 
                  type="number" 
                  min="1" 
                  max="100" 
                  value={selection.quantity} 
                  onChange={(e) => updateSelection({ quantity: Math.max(1, parseInt(e.target.value) || 1) })}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-white text-sm font-mono text-center"
                />
              </div>
            </div>

            {/* Step 3: Infill % & Layer Height */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300">
                  {lang === 'ku' ? 'چڕی پڕکردنەوە (Infill %)' : 'Infill Density'}
                </label>
                <div className="flex gap-2">
                  {[15, 30, 50, 100].map((inf) => (
                    <button
                      key={inf}
                      onClick={() => updateSelection({ infillPercentage: inf })}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold border ${
                        selection.infillPercentage === inf
                          ? 'bg-[#C5A059] text-neutral-950 border-[#C5A059]'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                      }`}
                    >
                      {inf}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300">
                  {lang === 'ku' ? 'بەرزیی لایەر (Layer Height)' : 'Layer Height (Microns)'}
                </label>
                <div className="flex gap-2">
                  {[
                    { val: 0.1, label: '0.1mm (Fine)' },
                    { val: 0.2, label: '0.2mm (Std)' },
                    { val: 0.3, label: '0.3mm (Fast)' },
                  ].map((lh) => (
                    <button
                      key={lh.val}
                      onClick={() => updateSelection({ layerHeightMm: lh.val })}
                      className={`flex-1 py-2 rounded-xl text-[11px] font-bold border ${
                        selection.layerHeightMm === lh.val
                          ? 'bg-[#C5A059] text-neutral-950 border-[#C5A059]'
                          : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                      }`}
                    >
                      {lh.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 4: Post Processing */}
            <div className="space-y-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300">
                {lang === 'ku' ? 'کاری دەستکاری و ڕووکار (Finish)' : 'Surface Finish Option'}
              </label>
              <div className="grid sm:grid-cols-3 gap-2">
                {[
                  { id: 'standard', ku: 'پاککردنەوەی ئاسایی' },
                  { id: 'sanded', ku: 'سنبادە و لوسکردن' },
                  { id: 'painted', ku: 'سایە و بۆیەکردن' },
                ].map((fin) => (
                  <button
                    key={fin.id}
                    onClick={() => updateSelection({ finishOption: fin.id as any })}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold border ${
                      selection.finishOption === fin.id
                        ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#D4AF37]'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400'
                    }`}
                  >
                    {fin.ku}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Quote Result Box */}
          <div className="lg:col-span-5 bg-[#0c0c0c] p-6 sm:p-8 rounded-3xl border border-[#C5A059]/40 space-y-6 sticky top-24 shadow-2xl">
            
            <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                {lang === 'ku' ? 'خەمڵاندنی تێچووی پرینتی 3D' : 'Estimated 3D Quotation'}
              </span>
              <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/40">
                {lang === 'ku' ? 'ڕاستەوخۆ' : 'Live Calculated'}
              </span>
            </div>

            {/* Price Display */}
            <div className="space-y-2">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-black text-white">${quoteResult.estimatedUSD}</span>
                <span className="text-sm font-bold text-[#D4AF37]">USD</span>
              </div>
              <p className="text-xs text-neutral-400">
                {lang === 'ku' ? 'بەرامبەر بە نزيکەی:' : 'Equivalent to approx:'}
                <span className="font-bold text-neutral-200 mr-1.5">{quoteResult.estimatedIQD}</span>
                دیناری عێراقی (IQD)
              </p>
            </div>

            {/* Specs Summary */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C5A059]" />
                  <span>{lang === 'ku' ? 'کاتی پێویستی پرینتکردن' : 'Printing Time'}</span>
                </span>
                <span className="font-bold text-white">{quoteResult.estimatedHours}</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                <span className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-[#D4AF37]" />
                  <span>{lang === 'ku' ? 'کۆی گرام' : 'Total Material'}</span>
                </span>
                <span className="font-bold text-white">{quoteResult.gramWeight} g ({selection.material})</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-3.5 px-4 rounded-xl gold-button font-bold text-xs shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                <span>{lang === 'ku' ? 'ناردنی فایلی STL و جێگیرکردنی داواکاری' : 'Submit STL File For Order'}</span>
              </button>

              <button
                onClick={() => {
                  alert(lang === 'ku' ? 'خەمڵاندنەکە وەکو فایلی تێچوو تۆمارکرا.' : 'Print quotation logged successfully.');
                }}
                className="w-full py-3 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 font-bold text-xs flex items-center justify-center gap-2 border border-neutral-800"
              >
                <Download className="w-4 h-4 text-[#C5A059]" />
                <span>{lang === 'ku' ? 'داگرتنی فایلی خەمڵاندنی نرخ' : 'Download Print Quotation PDF'}</span>
              </button>
            </div>

            <p className="text-[11px] text-[#D4AF37] text-center font-semibold leading-relaxed">
              * {lang === 'ku' ? 'نرخەکان ڕێک لەسەر بنەمای ۵۰ سەنت ($0.50 USD) بۆ هەر گرامێک لە ماددەی PLA دیاریکراون.' : 'Pricing is calculated at a fixed rate of $0.50 per gram for premium PLA material.'}
            </p>

          </div>

          </div>
        </div>

      </div>
    </section>
  );
};

