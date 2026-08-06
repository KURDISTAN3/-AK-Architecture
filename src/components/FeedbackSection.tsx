import React, { useState } from 'react';
import { Language, CustomerFeedback } from '../types';
import { MessageSquare, Star, Send, CheckCircle2, HeartHandshake } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FeedbackSectionProps {
  lang: Language;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim() || !name.trim()) return;

    const newFeedback: CustomerFeedback = {
      id: 'fb-' + Date.now(),
      name: name.trim(),
      contact: contact.trim() || undefined,
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString(),
      status: 'new',
    };

    try {
      const existingStr = localStorage.getItem('kurd3d_visitor_feedbacks');
      const existing: CustomerFeedback[] = existingStr ? JSON.parse(existingStr) : [];
      const updated = [newFeedback, ...existing];
      localStorage.setItem('kurd3d_visitor_feedbacks', JSON.stringify(updated));
      
      // Dispatch custom event for real-time sync with Admin Portal
      window.dispatchEvent(new Event('kurd3d_feedback_updated'));
    } catch (err) {
      console.error('Failed to save feedback:', err);
    }

    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setContact('');
    setRating(5);
    setComment('');
    setSubmitted(false);
  };

  return (
    <section id="feedback" className="py-20 relative bg-[#080808] border-t border-[#C5A059]/20 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#D4AF37] text-xs font-bold">
            <BrandLogo size="sm" variant="gold" showText={false} />
            <span>
              {lang === 'ku'
                ? 'سەرنج و پێشنیاری سەردانیکەران'
                : lang === 'ar'
                ? 'آراء وملاحظات الزوار'
                : 'Visitor Feedback & Suggestions'}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            {lang === 'ku'
              ? 'سەرنج و پێشنیارەکانتان دەبێتە هەوێنی گەشەی ستۆدیۆ'
              : lang === 'ar'
              ? 'ملاحظاتكم واقتراحاتكم هي دافعنا للتطور'
              : 'Your Feedback Fuels Our Innovation'}
          </h2>

          <p className="text-xs sm:text-sm text-neutral-400 max-w-xl mx-auto leading-relaxed">
            {lang === 'ku'
              ? 'تکایە سەرنج، پێشنیار یان ڕەخنەکانتان بنووسن. ڕاستەوخۆ دەگاتە دەستی بەڕێوەبەرایەتی ستۆدیۆی Kurd3D لە هەولێر.'
              : lang === 'ar'
              ? 'يرجى كتابة ملاحظاتكم أو اقتراحاتكم. ستصل مباشرة إلى إدارة استوديو Kurd3D في أربيل.'
              : 'Please leave your ideas, comments, or reviews. Your note goes straight to the Kurd3D studio management in Erbil.'}
          </p>
        </div>

        {/* Card Form */}
        <div className="bg-[#0c0c0c] border border-[#C5A059]/30 p-6 sm:p-10 rounded-3xl shadow-2xl space-y-6">
          {submitted ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 text-[#D4AF37] flex items-center justify-center mx-auto border border-[#C5A059]/40">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h3 className="text-2xl font-bold text-white">
                {lang === 'ku'
                  ? 'سەرنجەکەت بەسەرکەوتوویی تۆمارکرا!'
                  : lang === 'ar'
                  ? 'تم تسجيل ملاحظتك بنجاح!'
                  : 'Feedback Received Successfully!'}
              </h3>

              <p className="text-neutral-300 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                {lang === 'ku'
                  ? 'سوپاس بۆ کاتەکەت! سەرنج و پێشنیارەکەت گەیشتە بەشی پۆڕتاڵی بەڕێوەبەرایەتی Kurd3D و بە وردی لەبەرچاو دەگیرێت.'
                  : lang === 'ar'
                  ? 'شكراً لوقتك! وصلت ملاحظتك إلى بوابة إدارة Kurd3D وسيتم دراستها باهتمام.'
                  : 'Thank you for your valuable feedback! Your message has been saved into the Kurd3D Admin Portal.'}
              </p>

              <div className="pt-2">
                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 rounded-xl bg-neutral-900 text-[#D4AF37] text-xs font-bold border border-[#C5A059]/30 hover:border-[#C5A059] transition-all"
                >
                  {lang === 'ku'
                    ? 'ناردنی سەرنجێکی تر'
                    : lang === 'ar'
                    ? 'إرسال ملاحظة أخرى'
                    : 'Submit Another Feedback'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Rating Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-300 block">
                  {lang === 'ku'
                    ? 'نمرەدان بە خزمەتگوزارییەکانمان (Rating)'
                    : lang === 'ar'
                    ? 'تقييم خدماتنا'
                    : 'Rate Our Service'}
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= (hoverRating || rating)
                            ? 'text-[#D4AF37] fill-[#D4AF37]'
                            : 'text-neutral-700 fill-none'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-extrabold text-[#D4AF37] ml-2">
                    {rating} / 5
                  </span>
                </div>
              </div>

              {/* Input Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300">
                    {lang === 'ku' ? 'ناو *' : lang === 'ar' ? 'الاسم *' : 'Your Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={
                      lang === 'ku'
                        ? 'نموونە: ئارام ئەحمەد'
                        : lang === 'ar'
                        ? 'مثال: أحمد علي'
                        : 'e.g. John Doe'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300">
                    {lang === 'ku'
                      ? 'ژمارەی مۆبایل یان ئیمەیڵ (ئارەزوومەندانە)'
                      : lang === 'ar'
                      ? 'رقم الهاتف أو البريد (اختياري)'
                      : 'Phone or Email (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="0750 XXX XXXX"
                    className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              {/* Comment Textarea */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-300">
                  {lang === 'ku'
                    ? 'سەرنج، پێشنیار یان ڕەخنە *'
                    : lang === 'ar'
                    ? 'الملاحظات والافكار *'
                    : 'Your Feedback / Suggestions *'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={
                    lang === 'ku'
                      ? 'ڕا و پێشنیارەکانت لێرە بنووسە...'
                      : lang === 'ar'
                      ? 'اكتب ملاحظاتك واقتراحاتك هنا...'
                      : 'Write your thoughts, suggestions or ideas here...'
                  }
                  className="w-full px-4 py-3 rounded-xl bg-[#050505] border border-neutral-800 text-xs text-white focus:outline-none focus:border-[#C5A059] leading-relaxed resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl gold-button font-bold text-xs shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>
                  {lang === 'ku'
                    ? 'ناردنی سەرنج و پێشنیار بۆ بەڕێوەبەرایەتی'
                    : lang === 'ar'
                    ? 'إرسال الملاحظات إلى الإدارة'
                    : 'Submit Feedback & Suggestion'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
