import React, { useState } from 'react';
import { Language, ServiceItem } from '../types';
import { SERVICES_DATA } from '../data/mockData';
import { 
  Printer, 
  Sparkles, 
  Box, 
  Layers, 
  Cpu, 
  Wrench, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  X,
  Upload
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface ServicesSectionProps {
  lang: Language;
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenQuote,
  onNavigate,
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Printer': return <Printer className="w-6 h-6 text-[#C5A059]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case 'Box': return <Box className="w-6 h-6 text-[#C5A059]" />;
      case 'Layers': return <Layers className="w-6 h-6 text-[#E2C784]" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#C5A059]" />;
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#D4AF37]" />;
      default: return <Printer className="w-6 h-6 text-[#C5A059]" />;
    }
  };

  return (
    <section id="services" className="py-20 relative bg-[#050505] border-y border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <BrandLogo size="sm" variant="gold" showText={false} />
            <span>{lang === 'ku' ? 'خزمەتگوزارییەکانی 3D Printer Kurdistan' : '3D Printer Kurdistan Services'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'خزمەتگوزاری پڕۆفێشۆناڵی پرینتی سێ ڕەهەندی و CAD' : 'Industrial 3D Printing & Custom CAD Engineering'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'لە پرۆتۆتایپی ئەندازیاری خێراوە تا کاری زۆر وردی ڕێزین و ماکێتی تەلارسازی، ستۆدیۆی Kurd3D نوێترین تەکنەلۆژیا دابین دەکات.'
              : 'From high-speed industrial FDM & carbon-fiber composites to 25-micron SLA resin and architectural scale models.'}
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="group gold-card p-6 rounded-2xl cursor-pointer flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-[#C5A059]/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="px-2.5 py-1 text-[11px] font-bold rounded-full bg-neutral-900 text-[#D4AF37] border border-[#C5A059]/30">
                    {lang === 'ku' ? service.badgeKu : service.badgeEn}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#C5A059] transition-colors">
                  {lang === 'ku' ? service.titleKu : service.titleEn}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed line-clamp-3">
                  {lang === 'ku' ? service.descriptionKu : service.descriptionEn}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.techStack.map((tech, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-0.5 text-[10px] font-medium rounded bg-neutral-900 text-neutral-300 border border-neutral-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-neutral-800 mt-5 flex items-center justify-between text-xs font-bold text-[#C5A059] group-hover:text-[#D4AF37]">
                <span>{lang === 'ku' ? 'تایبەتمەندی و زانیاری زیاتر' : 'View Full Specifications'}</span>
                {lang === 'ku' ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detail for Selected Service */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#0c0c0c] border border-[#C5A059]/30 max-w-2xl w-full rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
              
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-4 left-4 p-2 rounded-lg bg-neutral-900 text-neutral-400 hover:text-white border border-neutral-800"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/20 border border-[#C5A059]/40 flex items-center justify-center">
                  {getIcon(selectedService.iconName)}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-white">
                    {lang === 'ku' ? selectedService.titleKu : selectedService.titleEn}
                  </h3>
                  <span className="text-xs text-[#D4AF37] font-semibold">
                    {lang === 'ku' ? selectedService.badgeKu : selectedService.badgeEn}
                  </span>
                </div>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed">
                {lang === 'ku' ? selectedService.descriptionKu : selectedService.descriptionEn}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                  {lang === 'ku' ? 'تایبەتمەندییە سەرەکییەکان' : 'Technical Specifications'}
                </h4>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {(lang === 'ku' ? selectedService.featuresKu : selectedService.featuresEn).map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenQuote();
                  }}
                  className="px-5 py-2.5 rounded-xl gold-button text-xs font-bold transition-all shadow-lg shadow-[#C5A059]/20"
                >
                  {lang === 'ku' ? 'ئەژمێری تێچوو بۆ ئەم خزمەتگوزارییە' : 'Estimate 3D Print Cost'}
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onNavigate('contact');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800 text-xs font-bold"
                >
                  {lang === 'ku' ? 'ناردنی فایلی STL' : 'Upload STL File'}
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

