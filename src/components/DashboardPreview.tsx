import React, { useState } from 'react';
import { Language } from '../types';
import { 
  Building2, 
  Layers, 
  Sparkles, 
  PhoneCall, 
  Compass, 
  Ruler, 
  CheckCircle2, 
  Maximize2, 
  Box, 
  Lightbulb, 
  ArrowRight,
  Zap,
  Cpu,
  Wrench,
  Paintbrush,
  Eye,
  Check
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import archCadMonitorImg from '../assets/images/arch_cad_monitor_1785658482903.jpg';
import archPrintNozzleImg from '../assets/images/arch_print_nozzle_1786003912346.jpg';
import archModelHandImg from '../assets/images/arch_model_hand_1785658469626.jpg';
import archAcrylicSectionImg from '../assets/images/arch_acrylic_section_1785658495818.jpg';

interface DashboardPreviewProps {
  lang: Language;
}

interface ProcessStep {
  stepNumber: number;
  id: string;
  titleKu: string;
  titleAr: string;
  titleEn: string;
  stageKu: string;
  stageAr: string;
  stageEn: string;
  image: string;
  timeKu: string;
  timeAr: string;
  timeEn: string;
  descriptionKu: string;
  descriptionAr: string;
  descriptionEn: string;
  detailsKu: string[];
  detailsAr: string[];
  detailsEn: string[];
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({ lang }) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const processSteps: ProcessStep[] = [
    {
      stepNumber: 1,
      id: 'step-cad',
      titleKu: '١. ئامادەکردنی فایلی CAD و مۆدێلی 3D',
      titleAr: '1. تجهيز وتحسين ملفات 3D والـ CAD',
      titleEn: '1. CAD & 3D Model Optimization',
      stageKu: 'قۆناغی دیجیتاڵی',
      stageAr: 'المرحلة الرقمية',
      stageEn: 'Digital Preparation',
      image: archCadMonitorImg,
      timeKu: '١ - ٣ کاتژمێر',
      timeAr: '1 - 3 ساعات',
      timeEn: '1 - 3 Hours',
      descriptionKu: 'وەرگرتنی فایلی AutoCAD, Revit, 3D Max یان SketchUp و گونجاندنی جومگەکان بۆ پرینتی 0.05mm لەگەڵ دابەشکردنی نهۆمەکان.',
      descriptionAr: 'استيراد ملفات AutoCAD/Revit/3D Max وتحسين سمك الجدران وفصل الطوابق وتعديل الدقة حتى 0.05 مم.',
      descriptionEn: 'Importing CAD/Revit/3D Max files and optimizing wall thicknesses, floor separations, and tolerance for 0.05mm printing.',
      detailsKu: ['چاککردنەوەی هەڵەی تۆپۆلۆجی 3D', 'دابەشکردنی نهۆمەکان بە شێوازی مۆدیولار', 'دیاریکردنی شوێنی کەناڵی وایری LED'],
      detailsAr: ['تصحيح أخطاء المجسم الشريحي 3D', 'فصل الطوابق بطريقة معيارية يسهل فكها', 'تحديد قنوات مخصصة لأسلاك إضاءة LED'],
      detailsEn: ['Mesh error correction & solid inspection', 'Modular floor separation for easy interior viewing', 'Routing internal LED wire conduit channels']
    },
    {
      stepNumber: 2,
      id: 'step-print',
      titleKu: '٢. پرینتکردنی سێ ڕەهەندی بە کوالێتی بەرز',
      titleAr: '2. الطباعة ثلاثية الأبعاد فائقة الدقة',
      titleEn: '2. High-Precision 3D Resin/PLA Printing',
      stageKu: 'پڕۆسەی پرینت',
      stageAr: 'مرحلة الطباعة',
      stageEn: 'Layer-by-Layer Production',
      image: archPrintNozzleImg,
      timeKu: '١٢ - ٣٦ کاتژمێر',
      timeAr: '12 - 36 ساعة',
      timeEn: '12 - 36 Hours',
      descriptionKu: 'پرینتکردنی دیواری ڕووکار، پەنجەرە، پەیژە و زەوی بە چاپکەری پێشکەوتووی SLA/FDM بە وردبینی مایکرۆنی.',
      descriptionAr: 'طباعة طبقة تلو الأخرى للجدران، الدرج والواجهات باستخدام طابعات SLA و FDM المتقدمة.',
      descriptionEn: 'Layer-by-layer 3D printing of structural walls, stairs, and delicate balconies using ultra-fine resin & PLA materials.',
      detailsKu: ['وردبینی بەرز تا 0.05mm', 'دەرچوونی تەواوی چەماوەکان و ستونەکان', 'ماددەی بەرگری بەرز بەرامبر گەرما'],
      detailsAr: ['دقة طباعة عالية تصل إلى 0.05 مم', 'تنفيذ متقن للأعمدة والمنحنيات المعمارية', 'بوليمرات عالية المتانة ومقاومة للحرارة'],
      detailsEn: ['Micro-layer resolution up to 0.05mm', 'Flawless execution of curved facades & pillars', 'High-durability heat-resistant polymers']
    },
    {
      stepNumber: 3,
      id: 'step-polish',
      titleKu: '٣. پاککردنەوە، لێکردنەوەی پشتگیری و لێدانی ڕەنک',
      titleAr: '3. إزالة الدعامات والتنعيم اليدوي',
      titleEn: '3. Support Removal, Cleaning & Surface Sanding',
      stageKu: 'کاری دەستی و صافکردن',
      stageAr: 'التنعيم والمعالجة',
      stageEn: 'Manual Finishing',
      image: archAcrylicSectionImg,
      timeKu: '٤ - ٨ کاتژمێر',
      timeAr: '4 - 8 ساعات',
      timeEn: '4 - 8 Hours',
      descriptionKu: 'لابردنی هێڵەکانی پرینت و پشتگیرییەکان بە دەست، شوشتنی ڕەزین بە ئەلکهول و حەمامی سۆنیک بۆ دروستکردنی روویەکی تەواو روون و صاف.',
      descriptionAr: 'إزالة دعامات الطباعة يدوياً، الغسيل بالكحول وحمام الموجات فوق الصوتية وتنعيم السطح.',
      descriptionEn: 'Meticulous hand removal of support structures, ultrasonic alcohol washing, UV curing, and ultra-fine hand sanding.',
      detailsKu: ['پاککردنەوەی جومگەکان بە حەمامی ئەلکهول', 'سافکردنی بەرهەم بە دەست بۆ بێ کەموکوڕی', 'پێدانی سێبەری مات یان درەوشاوە'],
      detailsAr: ['تنظيف القطع بحمام الألكحول الموجي', 'صنفرة وتنعيم يدوي احترافي', 'طلاء أولي مات أو لامع حسب الطلب'],
      detailsEn: ['Ultrasonic resin bath washing', 'Precision hand polishing for seamless joint fitting', 'Matte or glossy surface primer coating']
    },
    {
      stepNumber: 4,
      id: 'step-assembly',
      titleKu: '٤. کۆکردنەوە و ڕێکخستنی پەنجەرەی جامی',
      titleAr: '4. تجميع المجسم وتركيب الواجهات الزجاجية',
      titleEn: '4. Structural Assembly & Glass Facade Fitting',
      stageKu: 'پێکهێنانی ماکێت',
      stageAr: 'تجميع المجسم',
      stageEn: 'Model Assembly',
      image: archCadMonitorImg,
      timeKu: '٤ - ٦ کاتژمێر',
      timeAr: '4 - 6 ساعات',
      timeEn: '4 - 6 Hours',
      descriptionKu: 'پێکەوەبەستنی پارچە پرینتکراوەکانی نهۆمەکان، جێگیرکردنی شوشەی ئەکریلیکی ڕووناک لەسەر ڕووکارەکان.',
      descriptionAr: 'تجميع أجزاء الطوابق المطبوعة وتركيب ونوافذ الأكريليك الشفافة على الواجهات.',
      descriptionEn: 'Assembling printed floor modules together and precision fitting transparent acrylic glass windows.',
      detailsKu: ['بەستنی شوشەی ئەکریلیکی 100% ڕووناک', 'جێگیرکردنی دەرگا و بالکۆنییەکان', 'توندکردنی درز و جومگەی نهۆمەکان'],
      detailsAr: ['تركيب زجاج أكريليك شفاف بنسبة 100%', 'تثبيت الأبواب والشرفات بدقة', 'محاذاة كاملة للفاصل بين الطوابق'],
      detailsEn: ['Precision acrylic window pane installation', 'Door and balcony structure fitting', 'Seamless inter-floor alignment lock']
    },
    {
      stepNumber: 5,
      id: 'step-lighting',
      titleKu: '٥. بەستنی ڕووناکی LED و تەلی کارەبایی ناوەکی',
      titleAr: '5. تمديد أسلاك الإضاءة الـ LED الداخلية',
      titleEn: '5. Micro LED Wiring & Multi-Floor Lighting',
      stageKu: 'کارەبا و ڕووناکی',
      stageAr: 'الكهرباء والإضاءة',
      stageEn: 'Electrical Integration',
      image: archModelHandImg,
      timeKu: '٣ - ٥ کاتژمێر',
      timeAr: '3 - 5 ساعات',
      timeEn: '3 - 5 Hours',
      descriptionKu: 'تێپەڕاندنی وایری شاراوەی micro-LED لەناو نهۆم و ژوورەکان بۆ بەخشینی دیمەنێکی گەشاوەی نایاب لە شەودا.',
      descriptionAr: 'تركيب مصفوفات إضاءة LED مخفية داخل الغرف والطوابق لإبراز جمال المجسم ليلاً.',
      descriptionEn: 'Installing concealed warm/cool micro LED arrays inside interior rooms so the model glows beautifully during night displays.',
      detailsKu: ['ڕووناکی جیاواز بۆ نهۆمەکان', 'دوگمەی کۆنتڕۆڵ یان ڕیمۆت بۆ داگیرساندن', 'وایری تەواو شاراوە لەناو دیوارەکان'],
      detailsAr: ['مناطق إضاءة مستقلة لكل طابق', 'مفتاح تحكم أو ريموت لاسلكي للإضاءة', 'تمديدات كهربائية مخفية تماماً داخل الجدران'],
      detailsEn: ['Independent floor lighting zones', 'Discreet switch or remote lighting control', 'Fully concealed internal wiring channels']
    },
    {
      stepNumber: 6,
      id: 'step-landscape',
      titleKu: '٦. ڕاخستنی سەوزایی، بنکەی دار و سندوقی ئەکریلیک',
      titleAr: '6. المساحات الخضراء والقاعدة الخشبية والصندوق الزجاجي',
      titleEn: '6. Landscaping, Wooden Base & Protective Showcase',
      stageKu: 'بەرهەمی کۆتایی',
      stageAr: 'المرحلة النهائية والتقديم',
      stageEn: 'Final Polish & Presentation',
      image: archAcrylicSectionImg,
      timeKu: '٢ - ٤ کاتژمێر',
      timeAr: '2 - 4 ساعات',
      timeEn: '2 - 4 Hours',
      descriptionKu: 'زیادکردنی درەختی بچووک، شەقام، عەربانە و جێگیرکردنی لەسەر بنکەیەکی داری شاهانە بە سندوقی شوێنی پاراستن.',
      descriptionAr: 'إضافة الأشجار المصغرة والشوارع والسيارات وتثبيت المجسم على قاعدة خشبية فاخرة مع غطاء أكريليك.',
      descriptionEn: 'Adding scale trees, miniature cars, grass turf, and mounting onto a premium wooden display base with acrylic cover.',
      detailsKu: ['درەخت و سەوزایی ڕاستەقینە بە پێوەر', 'بنکەی داری ڕەش/گوز لەگەڵ لۆگۆی پڕۆژە', 'پۆشینی سندوقی ئەکریلیکی دژە تۆز'],
      detailsAr: ['أشجار ومساحات خضراء مصغرة بحجم دقيق', 'قاعدة خشبية فاخرة مع لوحة المشروع', 'صندوق حماية أكريليك شفاف مضاد للغبار'],
      detailsEn: ['Scale miniature vegetation & landscaping', 'Luxury wooden base with brass titleplate', 'Dust-proof crystal clear acrylic cover box']
    }
  ];

  const currentStep = processSteps[activeStepIndex];

  return (
    <section id="system-demo" className="py-24 relative bg-[#050505] border-t border-[#C5A059]/30 overflow-hidden">
      {/* Background Subtle Architectural Mesh Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.06)_0,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/40 text-[#D4AF37] text-xs font-bold tracking-wide shadow-md">
            <BrandLogo size="sm" variant="gold" showText={false} />
            <span>{lang === 'ku' ? 'پڕۆسەی دروستکردنی مۆدێلی تەلارسازی 3D' : lang === 'ar' ? 'خطوات تصنيع المجسمات المعمارية ثلاثية الأبعاد' : 'Step-by-Step 3D Architectural Model Process'}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {lang === 'ku' ? (
              <>
                پڕۆسەی دروستکردنی <span className="text-[#D4AF37] underline decoration-[#C5A059]/40 decoration-wavy">ماکێتی تەلارسازی</span> هەنگاو بە هەنگاو
              </>
            ) : lang === 'ar' ? (
              <>
                مراحل تصنيع <span className="text-[#D4AF37] underline decoration-[#C5A059]/40 decoration-wavy">المجسمات المعمارية</span> خطوة بخطوة
              </>
            ) : (
              <>
                The Crafting Process of <span className="text-[#D4AF37]">Architectural Scale Models</span>
              </>
            )}
          </h2>

          <p className="text-neutral-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            {lang === "ku"
              ? "تەماشا بکە چۆن لە فایلی CADی دیجیتاڵییەوە بە ٦ هەنگاوی وردی ئەندازیاری مۆدێلێکی تەلارسازی زیندوو و ڕاستەقینە دروست دەکەین."
              : lang === "ar"
              ? "شاهد كيف نحول ملفات CAD الرقمية إلى مجسمات معمارية واقعية عبر 6 مراحل هندسية دقيقة."
              : "Watch how we turn digital CAD blueprints into tangible, museum-grade physical scale models through 6 precise engineering stages."}
          </p>
        </div>

        {/* Active Stage Interactive Showcase Box */}
        <div className="grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-3xl bg-neutral-900/80 border border-[#C5A059]/30 shadow-2xl backdrop-blur-sm">
          {/* Left / Top Step Image Preview */}
          <div className="lg:col-span-7 relative group">
            <div className="relative h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#C5A059]/40 shadow-xl bg-neutral-950">
              <img
                src={currentStep.image}
                alt={lang === "ku" ? currentStep.titleKu : lang === "ar" ? currentStep.titleAr : currentStep.titleEn}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Step Badge Overlays */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-xl bg-black/80 backdrop-blur-md border border-[#C5A059]/50 text-[#D4AF37] text-xs font-extrabold flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{lang === 'ku' ? `هەنگاوی 0${currentStep.stepNumber}` : lang === 'ar' ? `الخطوة 0${currentStep.stepNumber}` : `Step 0${currentStep.stepNumber}`}</span>
                </span>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/90 text-slate-950 text-xs font-black">
                  {lang === 'ku' ? `ماوە: ${currentStep.timeKu}` : lang === 'ar' ? `المدة: ${currentStep.timeAr}` : `Duration: ${currentStep.timeEn}`}
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-4 left-4 right-4 space-y-1">
                <span className="text-[10px] font-bold text-[#C5A059] uppercase tracking-wider">
                  {lang === 'ku' ? currentStep.stageKu : lang === 'ar' ? currentStep.stageAr : currentStep.stageEn}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-white drop-shadow-md">
                  {lang === 'ku' ? currentStep.titleKu : lang === 'ar' ? currentStep.titleAr : currentStep.titleEn}
                </h3>
              </div>
            </div>
          </div>

          {/* Right / Bottom Step Details & Action */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-[#C5A059]/10 text-[#D4AF37] border border-[#C5A059]/30 text-xs font-bold inline-block">
                {lang === 'ku' ? `قۆناغی ${currentStep.stepNumber} لە کۆی ٦` : lang === 'ar' ? `المرحلة ${currentStep.stepNumber} من 6` : `Stage ${currentStep.stepNumber} of 6`}
              </span>
              <h3 className="text-2xl font-black text-white leading-snug">
                {lang === 'ku' ? currentStep.titleKu : lang === 'ar' ? currentStep.titleAr : currentStep.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                {lang === 'ku' ? currentStep.descriptionKu : lang === 'ar' ? currentStep.descriptionAr : currentStep.descriptionEn}
              </p>
            </div>

            {/* Checklist items */}
            <div className="space-y-2.5 pt-2 border-t border-neutral-800">
              <p className="text-xs font-extrabold text-[#C5A059] uppercase tracking-wider">
                {lang === 'ku' ? 'تایبەتمەندییە ئەندازیارییەکانی ئەم قۆناغە:' : lang === 'ar' ? 'المعالم الهندسية لهذه المرحلة:' : 'Engineering Milestones in this Stage:'}
              </p>
              <ul className="space-y-2">
                {(lang === 'ku' ? currentStep.detailsKu : lang === 'ar' ? currentStep.detailsAr : currentStep.detailsEn).map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-200">
                    <div className="w-4 h-4 rounded-full bg-[#C5A059]/20 text-[#D4AF37] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" />
                    </div>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Step Selector Navigation Buttons */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setActiveStepIndex((prev) => (prev > 0 ? prev - 1 : processSteps.length - 1))}
                className="px-4 py-2.5 rounded-xl bg-neutral-900 text-neutral-300 border border-neutral-800 text-xs font-bold hover:border-[#C5A059]/50 hover:text-white transition-all"
              >
                {lang === 'ku' ? '← قۆناغی پێشوو' : lang === 'ar' ? '← المرحلة السابقة' : '← Previous Step'}
              </button>
              <button
                onClick={() => setActiveStepIndex((prev) => (prev < processSteps.length - 1 ? prev + 1 : 0))}
                className="px-4 py-2.5 rounded-xl gold-button text-xs font-bold transition-all shadow-md"
              >
                {lang === 'ku' ? 'قۆناغی دواتر →' : lang === 'ar' ? 'المرحلة التالية →' : 'Next Step →'}
              </button>
            </div>
          </div>

        </div>

        {/* 6 Step Photo Grid Overview */}
        <div className="space-y-4 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-white">
              {lang === 'ku' ? 'پێشانگای وێنەکانی پڕۆسەی دروستکردنی ماکێتی تەلارسازی' : lang === 'ar' ? 'معرض صور مراحل تصنيع المجسمات المعمارية' : 'Architectural Model Creation Process Photo Gallery'}
            </h3>
            <span className="text-xs text-[#D4AF37] font-semibold">
              {lang === 'ku' ? 'کلیک لەسەر هەر وێنەیەک بکە بۆ بینینی هەنگاوەکە' : lang === 'ar' ? 'انقر على أي صورة لعرض المرحلة' : 'Click any photo to view the exact step'}
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {processSteps.map((step, idx) => (
              <div
                key={step.id}
                onClick={() => setActiveStepIndex(idx)}
                className={`group relative h-40 rounded-2xl overflow-hidden border cursor-pointer transition-all duration-300 ${
                  idx === activeStepIndex 
                    ? 'border-[#C5A059] ring-2 ring-[#C5A059]/40 scale-105 z-10' 
                    : 'border-neutral-800 hover:border-[#C5A059]/60 opacity-80 hover:opacity-100'
                }`}
              >
                <img
                  src={step.image}
                  alt={lang === 'ku' ? step.titleKu : lang === 'ar' ? step.titleAr : step.titleEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <span className="absolute top-2 left-2 w-6 h-6 rounded-full bg-black/80 text-[#D4AF37] border border-[#C5A059]/40 flex items-center justify-center text-[10px] font-black">
                  {step.stepNumber}
                </span>
                <div className="absolute bottom-2 left-2 right-2 text-right dir-rtl">
                  <p className="text-[11px] font-extrabold text-white line-clamp-1">
                    {lang === 'ku' ? step.stageKu : lang === 'ar' ? step.stageAr : step.stageEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marketing Callout Box */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-neutral-900 via-[#0a0a0a] to-neutral-900 border border-[#C5A059]/40 shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-right max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/20 text-[#D4AF37] text-xs font-bold">
              <Building2 className="w-3.5 h-3.5" />
              <span>{lang === 'ku' ? 'پشتگیری تایبەت بۆ ئەندازیاران و گەشەپێدەران' : lang === 'ar' ? 'دعم خاص للمهندسين والمطورين العقاريين' : 'Dedicated Service for Architects & Real Estate Developers'}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {lang === 'ku' ? 'پێویستت بە مۆدێلی تەلارسازییە بۆ پێشانگا و فرۆشتنی پڕۆژەکەت؟' : lang === 'ar' ? 'هل تحتاج إلى مجسم معماري مذهل لمعرضك أو مشروعك العقاري؟' : 'Need a Stunning Physical Model for Your Sales Gallery?'}
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
              {lang === 'ku'
                ? 'فایلی CAD یان 3D Max بۆ ئێمە بنێرە لە واتسئاپ، لە کەمترین کاتدا خەمڵاندنی نرخ و پێوەر و جۆری کەرەستەکانت بۆ ئامادە دەکەین بە بەرزترین کوالێتی پرینت.'
                : lang === 'ar'
                ? 'أرسل لنا ملفات CAD أو 3D Max عبر الواتساب، وسنقدم لك تسعيراً واقتراحاً لمقياس المجسم والمواد المطلوبة بأعلى جودة.'
                : 'Send us your CAD files on WhatsApp. We provide instant scaling recommendations, material choices, and competitive turnaround times.'}
            </p>
          </div>

          <a
            href="https://wa.me/9647508529446?text=%D8%B3%DA%B5%D8%A7%D9%88%203D%20Printer%20Kurdistan%D8%8C%20%D8%AF%DA%D9%8E%D9%85%DB%95%D9%88%DB%8C%20%D9%81%D8%A7%DB%8C%D9%84%DB%8C%20%D8%AA%DB%95%D9%84%D8%A7%D8%B1%D8%B3%D8%A7%D8%B2%DB%8C%20%D8%A8%D9%86%DB%8E%D8%B1%D9%85%20%D8%A8%DB% realization%20%D9%85%DB%8C%203D%20print"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-3 px-8 py-4 rounded-2xl gold-button text-sm font-black shadow-xl shadow-[#C5A059]/20 group"
          >
            <PhoneCall className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span>{lang === 'ku' ? 'ناردنی فایلی CAD لە واتسئاپ (07508529446)' : lang === 'ar' ? 'إرسال ملف CAD عبر الواتساب (07508529446)' : 'Send CAD File on WhatsApp'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </a>
        </div>

      </div>
    </section>
  );
};
