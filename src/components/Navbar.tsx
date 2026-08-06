import React, { useState } from 'react';
import { Language } from '../types';
import { 
  Box, 
  Globe2, 
  Sparkles, 
  Menu, 
  X, 
  PhoneCall,
  Calculator, 
  Upload,
  Zap,
  LogOut,
  UserCheck,
  ShieldCheck
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  onOpenAI: () => void;
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenPortal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  onOpenAI,
  onOpenQuote,
  onNavigate,
  onOpenPortal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signInWithGoogle, logout } = useAuth();

  const navLinks = [
    { id: 'hero', ku: 'دەستپێک', ar: 'الرئيسية', en: 'Home' },
    { id: 'services', ku: 'خزمەتگوزارییەکان', ar: 'الخدمات', en: 'Services' },
    { id: 'system-demo', ku: 'مۆدێلی تەلارسازی 3D', ar: 'نماذج معمارية 3D', en: '3D Arch Models' },
    { id: 'quote-calculator', ku: 'ئەژمێری STL', ar: 'حاسبة أسعار STL', en: '3D Price Estimator' },
    { id: 'feedback', ku: 'سەرنج و پێشنیار', ar: 'الملاحظات والاقتراحات', en: 'Feedback' },
    { id: 'contact', ku: 'داواکردنی STL', ar: 'طلب طباعة STL', en: 'Upload STL' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C5A059]/20 bg-[#050505]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('hero')} 
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="p-2 rounded-2xl bg-neutral-900 border-2 border-[#C5A059]/60 flex items-center justify-center shadow-lg shadow-[#C5A059]/20 group-hover:border-[#C5A059] group-hover:scale-105 transition-all">
            <BrandLogo size="md" variant="gold" showText={false} />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-2">
              <span className="font-black text-xl sm:text-2xl tracking-tight text-white group-hover:text-[#D4AF37] transition-colors leading-none">
                Kurd3D
              </span>
              <span className="px-2 py-0.5 text-[10px] font-extrabold rounded-full bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/40 leading-none">
                3D PRINT
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-neutral-300 font-semibold tracking-wider mt-1.5 hidden sm:block">
              {lang === 'ku' ? 'پرینتی 3D و ماکێتی تەلارسازی' : lang === 'ar' ? 'طباعة ثلاثية الأبعاد ونماذج معمارية' : 'ARCHITECTURE & 3D PRINTING STUDIO'}
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="px-3 py-2 text-sm font-medium text-neutral-300 hover:text-[#C5A059] hover:bg-neutral-900/80 rounded-lg transition-colors"
            >
              {lang === 'ku' ? link.ku : lang === 'ar' ? link.ar : link.en}
            </button>
          ))}
        </nav>

        {/* Action Controls & Language Toggle */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Language Switcher Dropdown / Buttons */}
          <div className="flex items-center bg-neutral-900/90 border border-neutral-800 p-1 rounded-xl gap-1">
            <button
              onClick={() => setLang('ku')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                lang === 'ku' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
              title="کوردی"
            >
              کوردی
            </button>
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                lang === 'en' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
              title="English"
            >
              EN
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                lang === 'ar' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400 hover:text-white'
              }`}
              title="العربية"
            >
              عربي
            </button>
          </div>

          {/* Google Authentication Button */}
          {user ? (
            <div className="flex items-center gap-2 bg-neutral-900/90 border border-[#C5A059]/40 p-1.5 pl-3 rounded-xl">
              {user.photoURL ? (
                <img src={user.photoURL} alt={user.displayName || 'User'} className="w-6 h-6 rounded-full border border-[#C5A059]" />
              ) : (
                <UserCheck className="w-4 h-4 text-[#C5A059]" />
              )}
              <span className="text-xs font-bold text-white max-w-[100px] truncate">
                {user.displayName?.split(' ')[0] || user.email?.split('@')[0]}
              </span>
              <button
                onClick={() => logout()}
                className="p-1 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-red-400 transition-colors"
                title={lang === 'ku' ? 'چوونەدەروە' : lang === 'ar' ? 'تسجيل الخروج' : 'Sign Out'}
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => signInWithGoogle()}
              className="flex items-center gap-2 px-3 py-2 text-xs font-bold rounded-xl bg-white text-neutral-900 border border-neutral-300 hover:bg-neutral-100 transition-all shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>{lang === 'ku' ? 'تۆماربوون بە Gmail' : lang === 'ar' ? 'دخول عبر Gmail' : 'Sign in with Gmail'}</span>
            </button>
          )}

          {/* Admin / Developer Portal Button */}
          <button
            onClick={onOpenPortal}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-neutral-900 text-[#D4AF37] border border-[#C5A059]/40 hover:border-[#C5A059] transition-all shadow-sm"
            title={lang === 'ku' ? 'پۆڕتاڵی دیڤلۆپەر / Admin Portal' : lang === 'ar' ? 'بوابة المطور والمسؤول' : 'Admin Portal'}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>{lang === 'ku' ? 'پۆڕتاڵ' : lang === 'ar' ? 'البوابة' : 'Portal'}</span>
          </button>

          {/* Upload STL / Instant Quote Button */}
          <button
            onClick={() => handleLinkClick('contact')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl gold-button shadow-lg shadow-[#C5A059]/10"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{lang === 'ku' ? 'ناردنی فایلی STL' : lang === 'ar' ? 'إرسال ملف STL' : 'Upload STL File'}</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          {user ? (
            <button onClick={() => logout()} className="p-1.5 text-xs font-bold rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800">
              <LogOut className="w-4 h-4 text-red-400" />
            </button>
          ) : (
            <button
              onClick={() => signInWithGoogle()}
              className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg bg-white text-neutral-900"
            >
              Gmail
            </button>
          )}
          <button
            onClick={() => setLang(lang === 'ku' ? 'en' : 'ku')}
            className="p-2 text-xs font-semibold rounded-lg bg-neutral-900 text-neutral-300 border border-neutral-800"
          >
            {lang === 'ku' ? 'EN' : 'کورد'}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-neutral-900 text-neutral-200 border border-neutral-800 hover:bg-neutral-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-[#C5A059]/20 bg-[#0a0a0a]/95 px-4 pt-3 pb-6 space-y-2">
          {/* Mobile Language Switcher */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-neutral-900 border border-neutral-800 mb-3">
            <button
              onClick={() => setLang('ku')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                lang === 'ku' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400'
              }`}
            >
              کوردی
            </button>
            <button
              onClick={() => setLang('en')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                lang === 'en' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLang('ar')}
              className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                lang === 'ar' ? 'bg-[#C5A059] text-neutral-950 shadow-sm' : 'text-neutral-400'
              }`}
            >
              العربية
            </button>
          </div>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="w-full text-right px-4 py-2.5 text-sm font-medium text-neutral-200 hover:bg-neutral-900 rounded-lg transition-colors"
            >
              {lang === 'ku' ? link.ku : lang === 'ar' ? link.ar : link.en}
            </button>
          ))}
          <div className="pt-2 border-t border-neutral-800 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenPortal();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-neutral-900 text-[#D4AF37] border border-[#C5A059]/40"
            >
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>{lang === 'ku' ? 'پۆڕتاڵی بەڕێوەبردن (Admin Portal)' : 'Admin Portal'}</span>
            </button>
            {!user && (
              <button
                onClick={() => {
                  signInWithGoogle();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-white text-neutral-900"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>{lang === 'ku' ? 'تۆماربوون بە Gmail' : 'Sign in with Gmail'}</span>
              </button>
            )}
            <a
              href="https://wa.me/9647508529446"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-bold rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>{lang === 'ku' ? 'پەیوەندیمان پێوە بکە (واتسئاپ)' : 'Contact Us (WhatsApp)'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};


