import React from 'react';
import { Language } from '../types';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Printer, 
  Zap, 
  Box, 
  Upload, 
  Layers, 
  Calculator,
  Play,
  Activity
} from 'lucide-react';

interface HeroProps {
  lang: Language;
  onOpenAI: () => void;
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  lang,
  onOpenAI,
  onOpenQuote,
  onNavigate,
}) => {
  const isRtl = lang === 'ku';

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-[#050505]">
      {/* Gold & Warm Glow background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C5A059]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-[#D4AF37]/8 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-[#C5A059]/30 text-xs font-semibold text-neutral-300 shadow-inner">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
              </span>
              <span>
                {lang === 'ku' 
                  ? 'ستۆدیۆی پڕۆفێشۆناڵی پرینتی سێ ڕەهەندی (3D Printing) و CAD لە کوردستان'
                  : 'Premier 3D Printing & Industrial Prototyping Studio in Kurdistan'}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
              {lang === 'ku' ? (
                <>
                  بیرۆکەکانت بگۆڕە بۆ <br />
                  <span className="gold-gradient-text">
                    واقیعی سێ ڕەهەندی (3D)
                  </span>
                </>
              ) : (
                <>
                  Transform Your Ideas Into <br />
                  <span className="gold-gradient-text">
                    High-Precision 3D Reality
                  </span>
                </>
              )}
            </h1>

            {/* Subtext */}
            <p className="text-neutral-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              {lang === 'ku'
                ? 'ئێمە خزمەتگوزاری پرینتی سێ ڕەهەندی بە ماددەکانی (PLA, PETG, ABS, SLA Resin, Carbon Fiber)، دیزاینی 3D CAD، و دروستکردنەوەی پارچەی شکاو دابین دەکەین بە بەرزترین کوالێتی و خێرایی.'
                : 'Custom 3D printing with FDM, 8K/12K SLA Resin, Carbon-Fiber composites, 3D CAD engineering, and rapid prototyping delivered across Iraq & Kurdistan.'}
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl gold-button shadow-xl shadow-[#C5A059]/20 transition-all transform hover:-translate-y-0.5"
              >
                <Upload className="w-4 h-4" />
                <span>{lang === 'ku' ? 'ناردنی فایلی STL' : 'Upload STL File'}</span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                onClick={onOpenQuote}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-100 border border-[#C5A059]/30 hover:border-[#C5A059]/60 transition-all shadow-md"
              >
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                <span>{lang === 'ku' ? 'ئەژمێری تێچووی پرینت' : 'Instant STL Price Quote'}</span>
              </button>

              <button
                onClick={onOpenAI}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl bg-[#C5A059]/10 hover:bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/30 transition-all"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>{lang === 'ku' ? 'ڕاوێژکاری 3D AI' : '3D Tech Assistant'}</span>
              </button>
            </div>

            {/* Feature Checkmarks */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-neutral-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{lang === 'ku' ? 'وردبینی تا 25 Micron' : 'Up to 25-Micron SLA'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{lang === 'ku' ? 'پرینتی 24 کاتژمێری' : '24-Hour Express Turnaround'}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>{lang === 'ku' ? 'گەیاندن بۆ سەرانسەری عێراق' : 'All Iraq Doorstep Delivery'}</span>
              </div>
            </div>

          </div>

          {/* Interactive Visual 3D Printer Farm Preview Widget */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-[#C5A059]/40 via-neutral-800/40 to-[#050505] shadow-2xl shadow-[#C5A059]/10 backdrop-blur-xl">
              <div className="bg-[#0c0c0c] rounded-[14px] p-5 border border-[#C5A059]/20 space-y-5">
                
                {/* Header bar of 3D Printer Farm */}
                <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                  <div className="flex items-center gap-2">
                    <Printer className="w-4 h-4 text-[#C5A059]" />
                    <span className="text-xs font-mono text-neutral-300">Kurd3D Printer Farm v2.4</span>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/30">
                    {lang === 'ku' ? '٤ چاپکەر چالاکن' : '4 Printers Active'}
                  </span>
                </div>

                {/* KPI Metrics Widgets */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[#121212] p-3.5 rounded-xl border border-neutral-800">
                    <div className="flex items-center justify-between text-neutral-400 text-xs mb-1">
                      <span>{lang === 'ku' ? 'کۆی گرام پرینتکراو' : 'Printed Filament'}</span>
                      <Box className="w-3.5 h-3.5 text-[#C5A059]" />
                    </div>
                    <p className="text-lg font-bold text-white">148.5 kg</p>
                    <span className="text-[10px] text-[#C5A059] font-semibold">↑ High Grade Polymers</span>
                  </div>

                  <div className="bg-[#121212] p-3.5 rounded-xl border border-neutral-800">
                    <div className="flex items-center justify-between text-neutral-400 text-xs mb-1">
                      <span>{lang === 'ku' ? 'ڕێژەی سەرکەوتن' : 'Print Success Rate'}</span>
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <p className="text-lg font-bold text-white">99.4%</p>
                    <span className="text-[10px] text-emerald-400 font-semibold">Zero Deformation</span>
                  </div>
                </div>

                {/* Live Active Job Widget */}
                <div className="bg-[#121212] p-3.5 rounded-xl border border-[#C5A059]/20 space-y-3">
                  <div className="flex items-center justify-between text-xs text-neutral-300">
                    <span className="flex items-center gap-1.5 font-semibold text-[#D4AF37]">
                      <Activity className="w-3.5 h-3.5 animate-pulse text-[#C5A059]" />
                      Bambu Lab X1-Carbon #1 (Printing)
                    </span>
                    <span className="text-emerald-400 text-[11px] font-mono">78% • 34 min left</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] text-neutral-400">
                      <span>Job: Drone_Arm_PA12_CF.stl</span>
                      <span>Nozzle: 280°C | Bed: 90°C</span>
                    </div>
                    <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A059] h-full rounded-full transition-all duration-500 w-[78%]" />
                    </div>
                  </div>
                </div>

                {/* AI Material Recommendation Pill */}
                <div className="p-3 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#C5A059]/20 flex items-center justify-center text-[#D4AF37]">
                      <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {lang === 'ku' ? 'پێشنیاری ماددەی 3D' : 'Material Advisory'}
                      </p>
                      <p className="text-[11px] text-neutral-300">
                        {lang === 'ku' ? 'بۆ کاری دەرەوە PETG یان Carbon Fiber بپێشنیازدەکریت.' : 'PETG or Carbon Fiber recommended for outdoor UV loads.'}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={() => onNavigate('system-demo')}
                    className="p-1.5 rounded-lg bg-[#C5A059] hover:bg-[#D4AF37] text-neutral-950 font-bold text-xs"
                    title="بینینی چاپکەرەکان"
                  >
                    <Play className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

            {/* Badge floating count */}
            <div className="absolute -bottom-5 -right-4 bg-[#0a0a0a]/95 border border-[#C5A059]/30 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#D4AF37] flex items-center justify-center font-bold">
                520+
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {lang === 'ku' ? 'پرۆتۆتایپی تەواوبوو' : 'Completed 3D Prints'}
                </p>
                <p className="text-[10px] text-neutral-400">
                  {lang === 'ku' ? 'هەولێر، سلێمانی، دهۆک، کەرکووک' : 'Erbil, Sulaimani, Duhok, Kirkuk'}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

