import React from 'react';
import { Language } from '../types';
import { 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  Box, 
  Upload, 
  Layers, 
  Calculator,
  Play,
  Activity,
  PhoneCall
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import archCadMonitorImg from '../assets/images/arch_cad_monitor_1785658482903.jpg';
import archModelHandImg from '../assets/images/arch_model_hand_1785658469626.jpg';
import archAcrylicSectionImg from '../assets/images/arch_acrylic_section_1785658495818.jpg';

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
  const isRtl = lang === 'ku' || lang === 'ar';

  return (
    <section id="hero" className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-[#050505]">
      {/* Gold & Warm Glow background accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#C5A059]/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[250px] bg-[#D4AF37]/8 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-start">
            
            {/* Logo Badge & Status Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="p-2 rounded-2xl bg-neutral-900 border border-[#C5A059]/40 shadow-xl shadow-[#C5A059]/10 flex items-center gap-2">
                <BrandLogo size="md" variant="white" showText={false} />
                <div className="text-start dir-ltr">
                  <p className="text-xs font-black text-white tracking-wider">3D PRINTER KURDISTAN</p>
                  <p className="text-[9px] text-[#D4AF37] font-semibold tracking-widest">ARCHITECTURE KURDISTAN</p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-neutral-900 border border-[#C5A059]/30 text-xs font-semibold text-neutral-300 shadow-inner">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C5A059]"></span>
                </span>
                <span>
                  {lang === 'ku' 
                    ? 'پرینتی سێ ڕەهەندی و CAD'
                    : lang === 'ar'
                    ? 'طباعة ثلاثية الأبعاد و CAD'
                    : 'Premier 3D Studio'}
                </span>
              </div>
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
              ) : lang === 'ar' ? (
                <>
                  حوّل أفكارك إلى <br />
                  <span className="gold-gradient-text">
                    واقع ثلاثي الأبعاد (3D)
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
                : lang === 'ar'
                ? 'نقدم خدمات الطباعة ثلاثية الأبعاد باستخدام (PLA, PETG, ABS, SLA Resin, Carbon Fiber)، وتصميم 3D CAD، وإعادة تصنيع القطع المكسورة بأعلى جودة وسرعة.'
                : 'Custom 3D printing with FDM, 8K/12K SLA Resin, Carbon-Fiber composites, 3D CAD engineering, and rapid prototyping delivered across Iraq & Kurdistan.'}
            </p>

            {/* Call to Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold rounded-xl gold-button shadow-xl shadow-[#C5A059]/20 transition-all transform hover:-translate-y-0.5"
              >
                <Upload className="w-4 h-4" />
                <span>
                  {lang === 'ku'
                    ? 'ناردنی فایلی STL'
                    : lang === 'ar'
                    ? 'إرسال ملف STL'
                    : 'Upload STL File'}
                </span>
                {isRtl ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </button>

              <button
                onClick={onOpenQuote}
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-100 border border-[#C5A059]/30 hover:border-[#C5A059]/60 transition-all shadow-md"
              >
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {lang === 'ku'
                    ? 'ئەژمێری تێچووی پرینت'
                    : lang === 'ar'
                    ? 'حاسبة تكلفة الطباعة'
                    : 'Instant STL Price Quote'}
                </span>
              </button>

              <a
                href="https://wa.me/9647508529446"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 transition-all shadow-md"
              >
                <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span>
                  {lang === 'ku'
                    ? 'پەیوەندیمان پێوە بکە (واتسئاپ)'
                    : lang === 'ar'
                    ? 'تواصل معنا (واتساب)'
                    : 'Contact Us (WhatsApp)'}
                </span>
              </a>
            </div>

            {/* Feature Checkmarks */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-neutral-300 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>
                  {lang === 'ku'
                    ? 'وردبینی تا 25 Micron'
                    : lang === 'ar'
                    ? 'دقة تصل إلى 25 ميكرون'
                    : 'Up to 25-Micron SLA'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>
                  {lang === 'ku'
                    ? 'پرینتی 24 کاتژمێری'
                    : lang === 'ar'
                    ? 'طباعة سريعة خلال 24 ساعة'
                    : '24-Hour Express Turnaround'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>
                  {lang === 'ku'
                    ? 'گەیاندن بۆ سەرانسەری عێراق'
                    : lang === 'ar'
                    ? 'توصيل لجميع أنحاء العراق'
                    : 'All Iraq Doorstep Delivery'}
                </span>
              </div>
            </div>

          </div>

          {/* Interactive Visual 3D Architectural Model Creation Marketing Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl p-1 bg-gradient-to-b from-[#C5A059]/40 via-neutral-800/40 to-[#050505] shadow-2xl shadow-[#C5A059]/15 backdrop-blur-xl">
              <div className="bg-[#0c0c0c] rounded-[22px] p-5 border border-[#C5A059]/30 space-y-5 overflow-hidden">
                
                {/* Header bar */}
                <div className="flex items-center justify-between pb-3.5 border-b border-neutral-800">
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-xl bg-[#C5A059]/20 border border-[#C5A059]/40">
                      <BrandLogo size="sm" variant="white" showText={false} />
                    </div>
                    <div>
                      <span className="text-xs font-black text-white block">
                        {lang === 'ku'
                          ? 'دروستکردنی مۆدێلی تەلارسازی'
                          : lang === 'ar'
                          ? 'صناعة النماذج المعمارية 3D'
                          : '3D Architectural Model Production'}
                      </span>
                      <span className="text-[10px] text-[#D4AF37] font-semibold">
                        {lang === 'ku'
                          ? 'لە فایلی CADەوە بۆ ماکێتی بەرجەستە'
                          : lang === 'ar'
                          ? 'من مخطط CAD إلى مجسم حقيقي'
                          : 'From CAD Design to Physical Scale Model'}
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 text-[10px] font-extrabold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 animate-pulse">
                    {lang === 'ku' ? 'کوالێتی 0.05mm' : lang === 'ar' ? 'دقة 0.05 ملم' : '0.05mm Precision'}
                  </span>
                </div>

                {/* Featured Architectural Creation Photo Gallery Carousel showing Process Steps */}
                <div className="space-y-3">
                  <div className="relative h-64 sm:h-72 w-full rounded-2xl overflow-hidden border border-neutral-800 group shadow-lg bg-neutral-950">
                    <img
                      src={archCadMonitorImg}
                      alt={
                        lang === 'ku'
                          ? 'پڕۆسەی دیزاین و پرینتی مۆدێلی تەلارسازی'
                          : lang === 'ar'
                          ? 'عملية تصميم وطباعة المجسم المعماري'
                          : 'Architectural Model CAD & Print Process'
                      }
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                    {/* Top Tag Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-[#C5A059]/50 text-[#D4AF37] text-[11px] font-bold">
                        {lang === 'ku'
                          ? 'قۆناغی ١: دیزاینی 3D CAD & ماکێت'
                          : lang === 'ar'
                          ? 'المرحلة 1: تصميم CAD والنموذج'
                          : 'Stage 1: 3D CAD & Physical Model'}
                      </span>
                      <span className="px-2.5 py-1 rounded-xl bg-emerald-500/90 text-slate-950 text-[10px] font-black uppercase">
                        {lang === 'ku' ? 'پڕۆسەی دروستکردن' : lang === 'ar' ? 'قيد الإنتاج' : 'In Production'}
                      </span>
                    </div>

                    {/* Bottom Photo Title & Info */}
                    <div className="absolute bottom-3 left-3 right-3 space-y-1">
                      <h4 className="text-sm font-black text-white drop-shadow-md">
                        {lang === 'ku'
                          ? '١. گۆڕینی نەخشە و دیزاینی 3D CAD بۆ ماکێتی بەرجەستە'
                          : lang === 'ar'
                          ? '1. تحويل مخططات CAD إلى مجسمات معمارية'
                          : '1. Converting 3D CAD Blueprints to Physical Models'}
                      </h4>
                      <p className="text-[11px] text-neutral-300 line-clamp-1">
                        {lang === 'ku'
                          ? 'هاوتایی بەرز لەنێوان فایلی شاشە و مۆدێلی پرینکراوی سێ ڕەهەندی'
                          : lang === 'ar'
                          ? 'تطابق تام بين التصميم الرقمي والمجسم المطبوع'
                          : 'Seamless alignment between digital 3D model and physical scale print'}
                      </p>
                    </div>
                  </div>

                  {/* 3 Secondary Process Stage Thumbnail Photos */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="relative h-20 rounded-xl overflow-hidden border border-[#C5A059]/40 group cursor-pointer shadow-md">
                      <img
                        src={archCadMonitorImg}
                        alt="3D CAD Screen & Model"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] font-bold text-white bg-black/80 px-1 py-0.5 rounded text-center truncate">
                        {lang === 'ku' ? '١. نەخشەی 3D CAD' : lang === 'ar' ? '1. مخطط CAD' : '1. 3D CAD File'}
                      </span>
                    </div>

                    <div className="relative h-20 rounded-xl overflow-hidden border border-neutral-800 group cursor-pointer shadow-md">
                      <img
                        src={archModelHandImg}
                        alt="Hand placing section model"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] font-bold text-white bg-black/80 px-1 py-0.5 rounded text-center truncate">
                        {lang === 'ku' ? '٢. دابەشکردنی نهۆمەکان' : lang === 'ar' ? '2. تجميع الطوابق' : '2. Floor Assembly'}
                      </span>
                    </div>

                    <div className="relative h-20 rounded-xl overflow-hidden border border-neutral-800 group cursor-pointer shadow-md">
                      <img
                        src={archAcrylicSectionImg}
                        alt="Acrylic encased section model"
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-colors" />
                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[9px] font-bold text-white bg-black/80 px-1 py-0.5 rounded text-center truncate">
                        {lang === 'ku' ? '٣. سندوقی ئەکریلیک' : lang === 'ar' ? '3. صندوق أكريليك' : '3. Acrylic Showcase'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Marketing Button */}
                <a
                  href="https://wa.me/9647508529446?text=%D8%B3%DA%B5%D8%A7%D9%80%203D%20Printer%20Kurdistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 py-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-black transition-all shadow-lg"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>
                    {lang === 'ku'
                      ? 'ناردنی نەخشەی تەلارسازی لە واتسئاپ (07508529446)'
                      : lang === 'ar'
                      ? 'إرسال المخطط المعماري عبر واتساب (07508529446)'
                      : 'Send Architectural CAD via WhatsApp'}
                  </span>
                </a>

              </div>
            </div>

            {/* Badge floating count */}
            <div className="absolute -bottom-5 -right-4 bg-[#0a0a0a]/95 border border-[#C5A059]/40 px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-md z-20">
              <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/30 flex items-center justify-center font-black">
                150+
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {lang === 'ku'
                    ? 'ماکێتی تەلارسازی دروستکراو'
                    : lang === 'ar'
                    ? 'مجسم معماري تم إنجازه'
                    : 'Architectural Models Built'}
                </p>
                <p className="text-[10px] text-neutral-400">
                  {lang === 'ku'
                    ? 'لە سەرانسەری کوردستان و عێراق'
                    : lang === 'ar'
                    ? 'في جميع أنحاء كوردستان والعراق'
                    : 'Across Kurdistan & Iraq'}
                </p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

