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
  PhoneCall
} from 'lucide-react';

interface QuoteEstimatorProps {
  lang: Language;
  onNavigate: (sectionId: string) => void;
}

export const QuoteEstimator: React.FC<QuoteEstimatorProps> = ({ lang, onNavigate }) => {
  const [selection, setSelection] = useState<Print3DQuoteSelection>({
    material: 'PLA',
    estimatedGramWeight: 120,
    infillPercentage: 20,
    layerHeightMm: 0.2,
    finishOption: 'standard',
    quantity: 1
  });

  const [loading, setLoading] = useState(false);
  const [quoteResult, setQuoteResult] = useState<Print3DQuoteResult>({
    estimatedUSD: 18,
    estimatedIQD: '27,000',
    estimatedHours: '٤ - ٦ کاتژمێر',
    gramWeight: 120
  });

  const handleRecalculate = async (sel: Print3DQuoteSelection) => {
    setLoading(true);
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sel)
      });
      if (res.ok) {
        const data = await res.json();
        setQuoteResult(data);
      } else {
        // Local calculation fallback
        let pricePerGram = 0.10;
        if (sel.material === 'PETG') pricePerGram = 0.12;
        if (sel.material === 'ABS') pricePerGram = 0.14;
        if (sel.material === 'SLA_Resin') pricePerGram = 0.25;
        if (sel.material === 'CarbonFiber') pricePerGram = 0.35;

        let baseCost = sel.estimatedGramWeight * pricePerGram;
        if (sel.infillPercentage > 50) baseCost *= 1.25;
        if (sel.layerHeightMm <= 0.1) baseCost *= 1.30;
        if (sel.finishOption === 'sanded') baseCost += 15;
        if (sel.finishOption === 'painted') baseCost += 30;

        const totalUSD = Math.max(5, Math.round(baseCost * sel.quantity));
        const totalIQD = (totalUSD * 1500).toLocaleString('en-US');

        setQuoteResult({
          estimatedUSD: totalUSD,
          estimatedIQD: totalIQD,
          estimatedHours: `${Math.ceil(sel.estimatedGramWeight / 25)} - ${Math.ceil(sel.estimatedGramWeight / 15)} کاتژمێر`,
          gramWeight: sel.estimatedGramWeight
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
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
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <Calculator className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'ئەژمێری فایلی STL و تێچووی 3D' : 'Instant 3D Print Cost Calculator'}</span>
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

        {/* Wizard Container */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form */}
          <div className="lg:col-span-7 bg-[#0c0c0c] p-6 sm:p-8 rounded-3xl border border-[#C5A059]/30 space-y-6">
            
            {/* Step 1: Material Selection */}
            <div className="space-y-3">
              <label className="text-xs font-extrabold uppercase tracking-wider text-neutral-300">
                {lang === 'ku' ? '١. ماددەی پرینتکردن هەڵبژێرە (Material)' : '1. Select Filament / Resin Material'}
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { id: 'PLA', ku: 'PLA (Standard Polymer)', desc: 'بۆ دیزاینی گشتی و ماکێت' },
                  { id: 'PETG', ku: 'PETG (Tough & Weatherproof)', desc: 'بۆ کاری بەهێز و دەرەوە' },
                  { id: 'ABS', ku: 'ABS / ASA (High Temp)', desc: 'بۆ بەشی میکانیکی و گەرمی' },
                  { id: 'SLA_Resin', ku: 'SLA Resin (Ultra 8K Detail)', desc: 'وردبینی خەیاڵی بۆ فیگەر و پزیشکی' },
                  { id: 'CarbonFiber', ku: 'PA12 Carbon Fiber', desc: 'تێکەڵەی کاربۆن فایبەر بۆ پیشەسازی' },
                ].map((mat) => (
                  <button
                    key={mat.id}
                    onClick={() => updateSelection({ material: mat.id as any })}
                    className={`p-3.5 rounded-2xl text-right text-xs font-bold border transition-all ${
                      selection.material === mat.id
                        ? 'bg-[#C5A059]/20 border-[#C5A059] text-white shadow-md'
                        : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700'
                    }`}
                  >
                    <div className="text-white font-bold">{mat.id}</div>
                    <div className="text-[11px] text-[#D4AF37] mt-0.5">{mat.ku}</div>
                  </button>
                ))}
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

            <p className="text-[11px] text-neutral-400 text-center leading-relaxed">
              * نرخەکان لەسەر بنەمای گرام و ماددە دیاریکراون. دوای سەیرکردنی فایلی STL دەستکاری کۆتایی دەکریت.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

