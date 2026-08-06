import React, { useState } from 'react';
import { Language } from '../types';
import { 
  PhoneCall, 
  Send, 
  MapPin, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Upload,
  Box
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface BookingSectionProps {
  lang: Language;
}

export const BookingSection: React.FC<BookingSectionProps> = ({ lang }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'هەولێر - قەیوان میرادۆر',
    material: 'PLA',
    stlFileName: '',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [telegramUrl, setTelegramUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    const messageText = 
      `📦 داواکاری نوێی پرینتی سێ ڕەهەندی (STL Order)\n` +
      `-----------------------------------\n` +
      `👤 ناوی کڕیار: ${formData.name}\n` +
      `📱 ژمارەی مۆبایل: ${formData.phone}\n` +
      `📍 ناونیشان: ${formData.city}\n` +
      `🧪 جۆری ماددە: ${formData.material}\n` +
      `📁 فایلی STL: ${formData.stlFileName || 'فایلەکەم ئامادەیە بۆ ناردن'}\n` +
      (formData.details ? `📝 زانیاری زیاتر: ${formData.details}\n` : '') +
      `-----------------------------------\n` +
      `🏢 ناونیشانی کارگە: هەولێر - قەیوان میرادۆر\n` +
      `📞 ژمارەی مۆبایل: 0750 852 9446`;

    const encoded = encodeURIComponent(messageText);
    const tgLink = `https://t.me/share/url?url=&text=${encoded}`;
    setTelegramUrl(tgLink);
    setSubmitted(true);

    // Open Telegram directly in a new window/tab
    window.open(tgLink, '_blank');
  };

  return (
    <section id="contact" className="py-20 relative bg-[#050505] border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <BrandLogo size="sm" variant="gold" showText={false} />
            <span>{lang === 'ku' ? 'داواکاری پرینت لە 3D Printer Kurdistan' : '3D Printer Kurdistan Direct Order'}</span>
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
              {lang === 'ku' ? 'ناونیشانی کارگە و پەیوەندی' : 'Studio Address & Support Hotline'}
            </h3>

            <div className="space-y-4 text-xs text-neutral-300">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-neutral-900 border border-[#C5A059]/30">
                <MapPin className="w-5 h-5 text-[#C5A059] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white text-sm">{lang === 'ku' ? 'ناونیشانی ستۆدیۆ و کارگەی پرینتەرەکان' : '3D Studio & Printer Farm'}</p>
                  <p className="text-[#D4AF37] font-extrabold text-xs mt-1">{lang === 'ku' ? 'هەولێر - قەیوان میرادۆر' : 'Erbil - Qaiwan Mirador'}</p>
                  <p className="text-neutral-400 text-[11px] mt-0.5">{lang === 'ku' ? 'کاردەکەین لەسەر پرینتی 3D، دیزاینی CAD و کاری پزیشکی' : 'Central Hub for 3D Printing & CAD Design'}</p>
                </div>
              </div>

              <a 
                href="https://t.me/share/url?url=&text=%D8%B1%D9%88%D9%88%D9%86%D9%83%D8%B1%D8%AF%D9%86%D9%87%D9%88%D9%87%DB%8C%20%D9%BE%D8%B1%DB%8C%D9%86%D8%AA%20%D9%84%D9%87%20Kurd3D"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-sky-950/40 border border-sky-500/40 hover:border-sky-400 transition-all group"
              >
                <Send className="w-5 h-5 text-sky-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-xs font-bold text-sky-300">{lang === 'ku' ? 'تەلەگرامی ڕاستەوخۆ (Telegram)' : 'Direct Telegram Contact'}</p>
                  <p className="dir-ltr text-right font-mono text-sm font-bold text-white">
                    +964 750 852 9446
                  </p>
                </div>
              </a>

              <a 
                href="https://wa.me/9647508529446"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-emerald-500/50 transition-all group"
              >
                <Phone className="w-5 h-5 text-emerald-400 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-[11px] text-neutral-400">{lang === 'ku' ? 'واتسئەپ و پەیوەندی' : 'WhatsApp & Mobile'}</p>
                  <p className="dir-ltr text-right font-mono text-sm font-bold text-white">
                    +964 (0) 750 852 9446
                  </p>
                </div>
              </a>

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
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto border border-sky-500/40">
                  <Send className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {lang === 'ku' ? 'زانیاری داواکارییەکە ئامادەیە!' : 'Order Ready for Telegram!'}
                </h3>
                <p className="text-neutral-300 text-xs sm:text-sm max-w-md mx-auto">
                  {lang === 'ku'
                    ? 'کلیک لەسەر دوگمەی خوارەوە بکە بۆ ڕەوانەکردنی زانیاری و فایلی STL ڕاستەوخۆ بۆ تەلەگرامی (0750 852 9446).'
                    : 'Click the button below to send your details and STL file directly to Telegram hotline (+964 750 852 9446).'}
                </p>

                {telegramUrl && (
                  <a
                    href={telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full max-w-md mx-auto py-4 px-6 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-sm shadow-xl shadow-sky-600/30 flex items-center justify-center gap-2.5 transition-all"
                  >
                    <Send className="w-5 h-5" />
                    <span>{lang === 'ku' ? 'کردنەوەی تەلەگرام و ناردنی داواکاری بۆ (07508529446)' : 'Open Telegram & Send Order (+9647508529446)'}</span>
                  </a>
                )}

                <div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 px-6 py-2.5 rounded-xl bg-neutral-900 text-neutral-300 text-xs font-bold border border-neutral-800 hover:bg-neutral-800"
                  >
                    {lang === 'ku' ? 'ناردنی داواکارییەکی تر' : 'Submit Another Request'}
                  </button>
                </div>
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
                      {lang === 'ku' ? 'ژمارەی مۆبایل (تەلەگرام / واتسئەپ) *' : 'Telegram / Mobile Phone *'}
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0750 852 9446"
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#C5A059] dir-ltr text-right"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-neutral-300">
                      {lang === 'ku' ? 'ناونیشان / شار' : 'Delivery Address'}
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="هەولێر - قەیوان میرادۆر">هەولێر - قەیوان میرادۆر (Erbil - Qaiwan Mirador)</option>
                      <option value="هەولێر - شاری دیکە">هەولێر - شوێنی تر (Erbil Other)</option>
                      <option value="سلێمانی">سلێمانی (Sulaymaniyah Express)</option>
                      <option value="دهۆک">دهۆک (Duhok)</option>
                      <option value="کەرکووک">کەرکووک (Kirkuk)</option>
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
                      <option value="PLA Premium Filament">PLA Premium Filament ($0.50 / Gram)</option>
                      <option value="Medical & Dental Resin">Medical & Dental Resin (8K SLA)</option>
                      <option value="PETG / ABS Industrial">PETG / ABS Industrial</option>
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
                    <p className="text-xs text-sky-400 font-bold">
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
                  className="w-full py-4 px-6 rounded-xl bg-sky-600 hover:bg-sky-500 font-bold text-xs text-white shadow-lg shadow-sky-600/20 flex items-center justify-center gap-2.5 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{lang === 'ku' ? 'ناردنی داواکاری بۆ تەلەگرامی (0750 852 9446)' : 'Submit & Send Order to Telegram (+964 750 852 9446)'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};

