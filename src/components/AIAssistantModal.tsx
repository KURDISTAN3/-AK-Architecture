import React, { useState, useRef, useEffect } from 'react';
import { Language, ChatMessage } from '../types';
import { 
  Sparkles, 
  Send, 
  X, 
  Bot, 
  User, 
  RefreshCw, 
  Printer
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface AIAssistantModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  lang,
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: lang === 'ku'
        ? 'سڵاو! من ڕاوێژکاری ژیری دەستکردی ستۆدیۆی Kurd3Dم. دەتوانم یارمەتیت بدم سەبارەت بە دیاری کردنی جۆری ماددە (PLA, PETG, ABS, Resin)، ئەستووری دیوار، تێکڕای Infill، و خەمڵاندنی کات و تێچووی پرینتی فایلی STL. چی پرسیارێکیت هەیە؟'
        : 'Hello! I am your Kurd3D AI Engineering Consultant powered by Gemini. Ask me about SLA vs FDM, material tolerances (PETG, ABS, Resin), or STL file optimization.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { ku: 'جییاوازی نیوان PLA و PETG چییە؟', en: 'Difference between PLA & PETG?' },
    { ku: 'کەی پرینتەری Resin 8K بەکاربهێنم؟', en: 'When to use SLA 8K Resin printing?' },
    { ku: 'ئایا دەتوانن دیزاینی CADم بۆ بپشکنن؟', en: 'Can you inspect my CAD file for print issues?' },
    { ku: 'تێکڕای Infill بۆ پارچەی پیشەسازی چەند بێت باشە؟', en: 'Optimal infill % for structural engineering parts?' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.reply || (lang === 'ku' ? 'سپاس بۆ پەیامەکەت. بەخۆشحاڵییەوە لە نزیکترین کاتدا تیمی Kurd3D یارمەتیت دەدات.' : 'Thank you for your message.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: lang === 'ku'
          ? 'ببوورە کێشەیەکی کاتی ڕوویدا. بەڵام دەتوانیت فایلی STL نێریت یان پەیوەندی بە کارگەکەوە بکەیت.'
          : 'A network error occurred. Please try sending your query again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-[#0c0c0c] border border-[#C5A059]/40 max-w-2xl w-full h-[85vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#050505] border-b border-[#C5A059]/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-neutral-900 border border-[#C5A059]/40 flex items-center justify-center shadow-md shadow-[#C5A059]/20">
              <BrandLogo size="md" variant="gold" showText={false} />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>{lang === 'ku' ? 'ڕاوێژکاری 3D Printer Kurdistan (Gemini AI)' : '3D Printer Kurdistan Gemini AI Advisor'}</span>
                <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
              </h3>
              <p className="text-[11px] text-[#D4AF37]">
                {lang === 'ku' ? 'شیکارکاری CAD و خەمڵاندنی پرینت (ARCHITECTURE KURDISTAN)' : 'STL Slicer & Material Guidance'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors border border-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Container */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4">
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${
                msg.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                  msg.role === 'user'
                    ? 'bg-[#C5A059] text-neutral-950'
                    : 'bg-[#C5A059]/20 text-[#D4AF37] border border-[#C5A059]/30'
                }`}
              >
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed space-y-1 ${
                  msg.role === 'user'
                    ? 'bg-[#C5A059] text-neutral-950 font-medium rounded-tl-none'
                    : 'bg-[#121212] text-neutral-200 border border-neutral-800 rounded-tr-none'
                }`}
              >
                <p className="whitespace-pre-line">{msg.content}</p>
                <span className={`text-[10px] block text-right font-mono ${
                  msg.role === 'user' ? 'text-neutral-900' : 'text-neutral-500'
                }`}>
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 p-3 rounded-2xl bg-neutral-900 border border border-[#C5A059]/30 text-xs text-[#D4AF37] w-fit">
              <RefreshCw className="w-4 h-4 animate-spin text-[#C5A059]" />
              <span>{lang === 'ku' ? 'شیکارکاری ئەندازیاری کرێت...' : 'Analyzing 3D specs with Gemini...'}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2 bg-[#050505] border-t border-neutral-800 overflow-x-auto flex items-center gap-2">
          {quickPrompts.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(lang === 'ku' ? qp.ku : qp.en)}
              className="px-3 py-1.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-[11px] font-medium whitespace-nowrap border border-neutral-800 transition-colors"
            >
              {lang === 'ku' ? qp.ku : qp.en}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-[#050505] border-t border-neutral-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder={lang === 'ku' ? 'پرسیارێک بنووسە سەبارەت بە پرینتی ۳D...' : 'Ask about material, layer height or STL...'}
              className="flex-1 px-4 py-3 rounded-xl bg-[#0c0c0c] border border-neutral-800 text-xs sm:text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#C5A059]"
            />
            <button
              type="submit"
              disabled={loading || !inputMessage.trim()}
              className="p-3 rounded-xl gold-button disabled:opacity-50 transition-all shadow-md"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

