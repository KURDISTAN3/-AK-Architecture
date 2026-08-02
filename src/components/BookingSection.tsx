import React, { useState } from 'react';
import { Language } from '../types';
import { 
  PhoneCall, 
  Send, 
  MapPin, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Printer,
  Upload,
  Box
} from 'lucide-react';

interface BookingSectionProps {
  lang: Language;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Erbil',
    material: 'PLA',
    stlFileName: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 relative bg-[#050505] border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'ناردنی فایلی STL و پەیوەندی' : 'Submit 3D Model STL File'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {lang === 'ku' ? 'فایلی CAD / STL نێرە بۆ پرینتکردن' : 'Order Your Custom 3D Print Job Today'}
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            {lang === 'ku'
              ? 'زانیاری و فایلی سێ ڕەهەندی بنێرە تا ئەندازیارانی Kurd3D لە ماوەی کەمتر لە ۲ کاتژمێردا تێچوو و کاتت بۆ بپشکنن.'
              : 'Upload your 3D design STL/OBJ files for direct technical review and instant quotation confirmation.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 bg-[#0c0c0c] border border-[#C5A059]/30 p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-white">
              {lang === 'ku' ? 'ناوچە و لقەکانی ستۆدیۆی Kurd3D' : 'Studio Locations & Support Hotline'}
            </h3>

            <div className="space-y-4 text-xs text-neutral-300">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">{lang === 'ku' ? 'لقی هەولێر (کارگەی سەرەکی پرینتەرەکان)' : 'Erbil Main 3D Printer Farm'}</p>
                  <p className="text-neutral-400">{lang === 'ku' ? 'شاری خەونەکان، نزیک Empire World' : 'Dream City, Erbil'}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">{lang === 'ku' ? 'لقی سلێمانی' : 'Sulaymaniyah Branch'}</p>
                  <p className="text-neutral-400">{lang === 'ku' ? 'شەقامی تووی مەلیک' : 'Tuwi Malik, Sulaymaniyah'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800">
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <div className="dir-ltr text-right font-mono text-sm font-bold text-white">
                  +964 (0) 750 333 3D3D
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800">
                <Mail className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <span className="font-mono text-sm font-bold text-white">stl@kurd3d.com</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#C5A059]/10 border border-[#C5A059]/20 text-xs text-[#D4AF37] space-y-1">
              <p className="font-bold">{lang === 'ku' ? 'کاتژمێرەکانی کارکردنی پرینتەرەکان:' : 'Printer Farm Operation Hours:'}</p>
              <p>{lang === 'ku' ? 'شەممە تا پێنجشەممە: ٨:٠٠ ی بەیانی - ١٠:٠٠ ی شەو (۲٤ کاتژمێر پرینتی ئۆتۆماتیکی)' : '24/7 Automated Batch Printing Stream'}</p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-[#0c0c0c] border border-[#C5A059]/30 p-6 sm:p-8 rounded-3xl space-y-6">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 text-[#D4AF37] flex items-center justify-center mx-auto border border-[#C5A059]/40">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {lang === 'ku' ? 'فایلی STL بەسەرکەوتوویی وەرگیرا!' : '3D Print Order Submitted!'}
                </h3>
                <p className="text-neutral-300 text-xs sm:text-sm max-w-md mx-auto">
                  {lang === 'ku'
                    ? 'سوپاس! تیمی ئەندازیارانی Kurd3D ڕاستەوخۆ دەست دەکەن بە پشکنینی دیزاینەکە و تێچووی وەڵامدەدەنەوە.'
                    : 'Our CAD engineering team received your request and will review the geometry for print slicer compatibility.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-neutral-900 text-neutral-200 text-xs font-bold border border-neutral-800"
                >
                  {lang === 'ku' ? 'ناردنی فایلی تر' : 'Submit Another File'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">
                      {lang === 'ku' ? 'ناوی تەواو *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder={lang === 'ku' ? 'ناوی سیانیت بنووسە...' : 'Your full name'}
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">
                      {lang === 'ku' ? 'ژمارەی مۆبایل (واتسئەپ) *' : 'WhatsApp Phone *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0750 XXX XX XX"
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#C5A059] dir-ltr text-right"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">
                      {lang === 'ku' ? 'شار' : 'Delivery City'}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Erbil">هەولێر (Erbil)</option>
                      <option value="Sulaymaniyah">سلێمانی (Sulaymaniyah)</option>
                      <option value="Duhok">دهۆک (Duhok)</option>
                      <option value="Kirkuk">کەرکووک (Kirkuk)</option>
                      <option value="Halabja">هەڵەبجە (Halabja)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">
                      {lang === 'ku' ? 'جۆری ماددە (Material)' : 'Material Preference'}
                    </label>
                    <select
                      value={formData.material}
                      onChange={(e) => setFormData({ ...formData, material: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="PLA">PLA (Standard High Detail)</option>
                      <option value="PETG">PETG (Tough Weatherproof)</option>
                      <option value="ABS">ABS / ASA (High Temp / Industrial)</option>
                      <option value="SLA_Resin">SLA 8K Precision Resin</option>
                      <option value="CarbonFiber">PA12 Carbon Fiber Composite</option>
                    </select>
                  </div>
                </div>

                {/* File Upload Box */}
                <div className="p-4 rounded-xl bg-neutral-900 border border-dashed border-[#C5A059]/40 text-center space-y-2">
                  <Upload className="w-6 h-6 text-[#C5A059] mx-auto" />
                  <p className="text-xs font-bold text-white">
                    {lang === 'ku' ? 'فایلی STL یان CAD لێرە دابنێ یان دیاریی بکە' : 'Drag & Drop your .STL / .OBJ / .STEP files'}
                  </p>
                  <p className="text-[11px] text-neutral-400">
                    {lang === 'ku' ? 'بەرزترین قەبارەی فایل: 100MB' : 'Max file size: 100MB'}
                  </p>
                  <input 
                    type="file" 
                    accept=".stl,.obj,.step,.3mf"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setFormData({ ...formData, stlFileName: e.target.files[0].name });
                      }
                    }}
                    className="block w-full text-xs text-neutral-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#C5A059] file:text-neutral-950 cursor-pointer"
                  />
                  {formData.stlFileName && (
                    <p className="text-xs text-[#D4AF37] font-bold">
                      {lang === 'ku' ? 'فایلی هەڵبژێردراو:' : 'Selected:'} {formData.stlFileName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300">
                    {lang === 'ku' ? 'ڕوونکردنەوە و تەواوکاریی پڕۆژە' : 'Additional Print Instructions'}
                  </label>
                  <textarea
                    rows={3}
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    placeholder={lang === 'ku' ? 'ڕەنگ، کاتی پێویست، یان هۆکاری بەکارهێنان بنووسە...' : 'Specify color, target density, layer tolerances...'}
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#C5A059] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl gold-button font-bold text-xs shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'ku' ? 'ناردنی فایلی STL بۆ پرینتکردن' : 'Submit 3D Print Order'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

