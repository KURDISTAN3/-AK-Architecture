import React, { useState } from 'react';
import { Language, PortfolioProject } from '../types';
import { PORTFOLIO_PROJECTS } from '../data/mockData';
import { 
  Briefcase, 
  X, 
  CheckCircle2, 
  TrendingUp,
  Box,
  Layers
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface PortfolioSectionProps {
  lang: Language;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ lang }) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'architectural' | 'industrial' | 'medical' | 'creative'>('all');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const categories = [
    { id: 'all', ku: 'هەموو پڕۆژەکان', en: 'All Projects' },
    { id: 'architectural', ku: 'ماکێتی تەلارسازی', en: 'Architectural Scale' },
    { id: 'industrial', ku: 'پارتە پیشەسازییەکان', en: 'Industrial Components' },
    { id: 'medical', ku: 'پزیشکی و ددان', en: 'Medical & Dental' },
    { id: 'creative', ku: 'فیگەر و هەڵکۆڵین', en: 'Figures & Art' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <BrandLogo size="sm" variant="gold" showText={false} />
            <span>{lang === 'ku' ? 'پڕۆژە ئەنجامدراوەکانی 3D Printer Kurdistan' : '3D Printer Kurdistan Showcase'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'نموونەی پڕۆژەکانی پرینتی 3D و پرۆتۆتایپ' : 'Featured 3D Printing & Prototyping Showcase'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'تەماشا بکە چۆن ئەندازیاران، تەلارسازان، و دکتۆرەکان لە کوردستان پشتبەستن بە ستۆدیۆکەمان دەکەن.'
              : 'Explore our latest 3D print executions across Erbil, Sulaimani, and Duhok.'}
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? 'gold-button shadow-lg shadow-[#C5A059]/20'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              {lang === 'ku' ? cat.ku : cat.en}
            </button>
          ))}
        </div>

        {/* Grid of Projects */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group gold-card rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              {/* Image Banner */}
              <div className="relative h-60 overflow-hidden bg-neutral-900">
                <img
                  src={proj.image}
                  alt={proj.titleKu}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
                <span className="absolute top-4 right-4 px-3 py-1 rounded-full text-[11px] font-bold bg-[#050505]/90 text-[#D4AF37] border border-[#C5A059]/40 backdrop-blur-md">
                  {lang === 'ku' ? proj.categoryLabelKu : proj.categoryLabelEn}
                </span>
              </div>

              {/* Body Content */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-xs text-[#C5A059] font-bold">
                    {lang === 'ku' ? proj.clientKu : proj.clientEn}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#C5A059] transition-colors">
                    {lang === 'ku' ? proj.titleKu : proj.titleEn}
                  </h3>
                  <p className="text-xs text-neutral-300 leading-relaxed line-clamp-2">
                    {lang === 'ku' ? proj.descriptionKu : proj.descriptionEn}
                  </p>
                </div>

                {/* Metrics Pill & Tags */}
                <div className="space-y-3 pt-3 border-t border-neutral-800">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#D4AF37] bg-[#C5A059]/10 p-2.5 rounded-xl border border-[#C5A059]/30">
                    <TrendingUp className="w-4 h-4 flex-shrink-0 text-[#C5A059]" />
                    <span>{lang === 'ku' ? proj.metricsKu : proj.metricsEn}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {proj.tags.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 text-[10px] font-mono rounded bg-neutral-900 text-neutral-300 border border-neutral-800">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Detail for Project */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
            <div className="bg-[#0c0c0c] border border-[#C5A059]/40 max-w-3xl w-full rounded-3xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto">
              
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 left-4 z-10 p-2.5 rounded-full bg-black/80 text-white hover:bg-neutral-800 backdrop-blur-md border border-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="h-64 sm:h-80 relative bg-neutral-900">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.titleKu}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-[#0c0c0c]/40 to-transparent" />
                <div className="absolute bottom-6 right-6 left-6 space-y-1">
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[#C5A059] text-neutral-950">
                    {lang === 'ku' ? selectedProject.categoryLabelKu : selectedProject.categoryLabelEn}
                  </span>
                  <h3 className="text-2xl font-black text-white">
                    {lang === 'ku' ? selectedProject.titleKu : selectedProject.titleEn}
                  </h3>
                  <p className="text-xs text-[#D4AF37] font-semibold">
                    {lang === 'ku' ? selectedProject.clientKu : selectedProject.clientEn}
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {lang === 'ku' ? selectedProject.descriptionKu : selectedProject.descriptionEn}
                </p>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {lang === 'ku' ? 'تایبەتمەندییە تەکنیکییەکانی پرینتکردن' : '3D Print Engineering Specifications'}
                  </h4>
                  <div className="space-y-2">
                    {(lang === 'ku' ? selectedProject.detailsKu : selectedProject.detailsEn).map((dt, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-neutral-900 border border-neutral-800 text-xs text-neutral-200">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                        <span>{dt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#C5A059]/10 border border-[#C5A059]/30 flex items-center justify-between text-xs text-[#D4AF37]">
                  <span className="font-bold">{lang === 'ku' ? selectedProject.metricsKu : selectedProject.metricsEn}</span>
                  <span className="font-mono text-emerald-400">Quality Approved</span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};

