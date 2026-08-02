import React, { useState } from 'react';
import { Language } from '../types';
import { MOCK_PRINTER_FARM } from '../data/mockData';
import { 
  Printer, 
  Sparkles, 
  Activity, 
  Gauge, 
  Flame, 
  Layers, 
  Search, 
  Plus, 
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle,
  Cpu
} from 'lucide-react';

interface DashboardPreviewProps {
  lang: Language;
}

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'printers' | 'queue' | 'ai'>('printers');
  const [printers, setPrinters] = useState(MOCK_PRINTER_FARM);
  const [aiAnalyzing, setAiAnalyzing] = useState(false);
  const [aiReport, setAiReport] = useState<string | null>(null);

  const handleSimulateFlawCheck = () => {
    setAiAnalyzing(true);
    setAiReport(null);
    setTimeout(() => {
      setAiAnalyzing(false);
      setAiReport(
        lang === 'ku'
          ? 'شیکاری ژیری دەستکرد (AI Vision Inspection): هەموو ٥ پرینتەرەکە بەبێ کێشەی بڵق و لایەر کار دەکەن. پرینتەری #02 (Formlabs SLA) پلەی گەرمی سینی ڕێژەی ٪١٠٠ پەسەندە.'
          : 'AI Vision Inspection Report: All 5 active 3D printers passed spaghetti-detection checks. Zero layer shift detected.'
      );
    }, 1200);
  };

  return (
    <section id="system-demo" className="py-20 relative bg-[#050505] border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <Cpu className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'تایبەتمەندی بەڕێوەبردنی مەیدانی پرینتەرەکان' : 'Live Printer Farm Telemetry'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'چاوه‌دێریی ڕاستەوخۆی پرینتەرەکانی Kurd3D' : 'Real-time 3D Printer Farm Control Dashboard'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'تەماشای دۆخی ڕاستەوخۆی پرینتەرەکانی FDM، SLA، و Carbon Fiber بکە لە ستۆدیۆکەماندا.'
              : 'Monitor active layer heights, nozzle temperatures, and AI spaghetti detection live.'}
          </p>
        </div>

        {/* Dashboard Canvas Container */}
        <div className="bg-[#0c0c0c] border border-[#C5A059]/30 rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl space-y-6">
          
          {/* Top Bar Navigation inside Dashboard */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-neutral-800">
            {/* Tabs */}
            <div className="flex flex-wrap items-center gap-2 bg-[#050505] p-1.5 rounded-2xl border border-neutral-800 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('printers')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  activeTab === 'printers'
                    ? 'gold-button shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Printer className="w-4 h-4" />
                <span>{lang === 'ku' ? 'پرینتەرە کاراکان' : 'Live Farm Telemetry'}</span>
              </button>

              <button
                onClick={() => setActiveTab('queue')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  activeTab === 'queue'
                    ? 'gold-button shadow-md'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{lang === 'ku' ? 'ڕیزی داواکارییەکان' : 'Print Job Queue'}</span>
              </button>

              <button
                onClick={() => setActiveTab('ai')}
                className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  activeTab === 'ai'
                    ? 'bg-[#C5A059]/20 border border-[#C5A059] text-[#D4AF37]'
                    : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <span>{lang === 'ku' ? 'شیکاری ڕووکار و خەتای AI' : 'AI Spaghetti Detection'}</span>
              </button>
            </div>

            {/* Live Telemetry Status */}
            <div className="flex items-center gap-3 text-xs font-semibold text-neutral-300">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-900 border border-neutral-800">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{lang === 'ku' ? '٥ پرینتەری کارا' : '5 Units Operational'}</span>
              </span>
            </div>
          </div>

          {/* Tab 1: Live Printers Grid */}
          {activeTab === 'printers' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
              {printers.map((p) => (
                <div key={p.id} className="p-5 rounded-2xl bg-neutral-900/80 border border-neutral-800 space-y-4 hover:border-[#C5A059]/50 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{p.name}</h4>
                      <p className="text-[11px] text-[#D4AF37] font-mono">{p.type}</p>
                    </div>
                    <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${
                      p.status === 'printing'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : p.status === 'calibrating'
                        ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                        : 'bg-neutral-800 text-neutral-400'
                    }`}>
                      {p.status === 'printing' ? (lang === 'ku' ? 'خەریکی پرینتە' : 'Printing') : p.status}
                    </span>
                  </div>

                  {/* Job & Progress */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-neutral-300 truncate max-w-[180px]">{p.currentJob}</span>
                      <span className="text-[#D4AF37] font-mono">{p.progress}%</span>
                    </div>
                    <div className="w-full bg-neutral-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#C5A059] to-[#E6CA65] h-full rounded-full transition-all duration-500"
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Telemetry Stats */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-800/80 text-[11px]">
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      <span>{lang === 'ku' ? 'پلەی گەرمی' : 'Temp'}:</span>
                      <span className="text-white font-mono">{p.temperature}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-neutral-400">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      <span>{lang === 'ku' ? 'کاتی ماوە' : 'ETA'}:</span>
                      <span className="text-white font-mono">{p.timeRemaining}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: Job Queue */}
          {activeTab === 'queue' && (
            <div className="space-y-4 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  {lang === 'ku' ? 'ڕیزی داواکارییەکان بۆ پرینتکردن (Job Queue)' : 'Queued Print Orders'}
                </h4>
                <div className="space-y-2">
                  {[
                    { id: 'JOB-901', name: 'Dental SLA Aligners (24x Batch)', client: 'Erbil Dental Clinic', estTime: '3.5 Hrs', mat: 'SLA Bio-Resin' },
                    { id: 'JOB-902', name: 'Industrial Drone Arm V3', client: 'AeroKurd Technologies', estTime: '6.0 Hrs', mat: 'Carbon Fiber PA12' },
                    { id: 'JOB-903', name: 'Slemani Commercial Complex Model', client: 'Zana Architects', estTime: '18.0 Hrs', mat: 'PLA White' },
                  ].map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs">
                      <div>
                        <span className="font-bold text-white">{job.name}</span>
                        <div className="text-[11px] text-neutral-400">{job.client} • {job.mat}</div>
                      </div>
                      <span className="font-mono text-[#D4AF37] font-bold">{job.estTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 3: AI Vision Inspection */}
          {activeTab === 'ai' && (
            <div className="p-6 rounded-2xl bg-[#050505] border border-[#C5A059]/40 space-y-5 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/20 flex items-center justify-center text-[#D4AF37] border border-[#C5A059]/40">
                  <Sparkles className="w-5 h-5 animate-spin text-[#C5A059]" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    {lang === 'ku' ? 'سیستەمی ژیری دەستکردی پشکنینی ڕووکار (AI Vision Guard)' : 'Gemini AI Vision Spaghetti Detection'}
                  </h3>
                  <p className="text-xs text-neutral-400">
                    {lang === 'ku' ? 'پشکنینی ئۆتۆماتیکی بەرزی لایەرەکان و نەبوونی کەموکوڕی پرینت.' : 'Automated camera stream inspection for zero-fail print assurance.'}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-neutral-900 border border-neutral-800 space-y-3">
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {aiReport || (lang === 'ku' 
                    ? 'دابگرە بۆ ئەنجامدانی پشکنینی وێنەیی ڕاستەوخۆ لە ڕێگەی کامێرا بەشێوەی ڕاستەوخۆ.' 
                    : 'Click below to initiate an AI layer vision scan across all 5 active printers.')}
                </p>

                {aiAnalyzing && (
                  <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                    <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
                    <span>{lang === 'ku' ? 'ژیری دەستکرد خەریکی پشکنینی کامێراکانە...' : 'AI Vision is inspecting camera frames...'}</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleSimulateFlawCheck}
                disabled={aiAnalyzing}
                className="px-5 py-2.5 rounded-xl gold-button text-xs font-bold shadow-lg shadow-[#C5A059]/20 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{lang === 'ku' ? 'ئەنجامدانی پشکنینی کامێرا' : 'Trigger AI Vision Scan'}</span>
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};

