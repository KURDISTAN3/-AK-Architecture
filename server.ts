import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const currentDirname = typeof __dirname !== 'undefined'
  ? __dirname
  : (typeof import.meta !== 'undefined' && import.meta.url ? path.dirname(fileURLToPath(import.meta.url)) : process.cwd());

async function startServer() {
  const app = express();
  const PORT = 3000;

  // 1. Disable X-Powered-By header to prevent server fingerprinting
  app.disable('x-powered-by');

  // 2. Strict request body limit to prevent JSON payload flooding
  app.use(express.json({ limit: '50kb' }));

  // 3. Security Headers Middleware (OWASP Security Standard)
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // 4. Rate Limiter Middleware for API endpoints (protects against DoS / brute-force)
  const rateLimitMap = new Map<string, { count: number; firstReset: number }>();
  const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
  const MAX_REQUESTS_PER_WINDOW = 30; // Max 30 requests per minute per IP

  app.use('/api/', (req, res, next) => {
    const ip = req.headers['x-forwarded-for']?.toString().split(',')[0].trim() || req.ip || 'unknown';
    const now = Date.now();
    const clientData = rateLimitMap.get(ip) || { count: 0, firstReset: now + RATE_LIMIT_WINDOW_MS };

    if (now > clientData.firstReset) {
      clientData.count = 1;
      clientData.firstReset = now + RATE_LIMIT_WINDOW_MS;
    } else {
      clientData.count += 1;
    }

    rateLimitMap.set(ip, clientData);

    if (clientData.count > MAX_REQUESTS_PER_WINDOW) {
      res.status(429).json({ error: 'داواکاری زۆر بەردەست بوو. تکایە تۆزێک ڕابووەستە (Too many requests, please wait).' });
      return;
    }
    next();
  });

  // Helper for input sanitization
  const sanitizeStr = (str: any, maxLen = 500): string => {
    if (typeof str !== 'string') return '';
    return str.replace(/[<>]/g, '').slice(0, maxLen).trim();
  };

  // Initialize Gemini AI Client lazily or at server boot
  let ai: GoogleGenAI | null = null;
  function getAI() {
    if (!ai && process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
    }
    return ai;
  }

  // Health check API
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // AI Assistant endpoint in Kurdish (Sorani)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== 'string') {
        res.status(400).json({ error: 'پەیام پپێویستە (Message is required)' });
        return;
      }

      const client = getAI();
      if (!client) {
        // Fallback response if GEMINI_API_KEY is not set yet
        res.json({
          reply: `سڵاو! بەخێربێن بۆ سیستەمەکەمان. من ڕاوێژکاری ژیری دەستکردم. بۆ چارەسەری تەواوی گەشەپێدانی وێبسایت، ئۆتۆماتیکردنی کۆمپانیا و سیستەمی بەڕێوەبردن، دەتوانیت داواکاری پێشکەش بکەیت. (پەیامەکەت: "${message}")`
        });
        return;
      }

      const systemInstruction = `تۆ ڕاوێژکاری ژیری دەستکردی لێهاتووی ستۆدیۆی Kurd3D (Kurd3D - 3D Printing & Custom Prototyping Studio) یت.
ئەرکی سەرەکی تۆ:
- وەڵامدانەوەی بەکارهێنەران بە زمانی کوردی سۆرانی (و ئینگلیزی ئەگەر بەکارهێنەر ویستی)، بە شێوازێکی پڕۆفێشۆناڵ، تەکنیکی و ڕێنماییکەر.
- روون کردنەوەی مەرج و ستانداردەکانی کارکردنمان:
  1. ئێمە تەنها کار لەسەر ماددەی PLA (PLA Filament) دەکەین بە بەرزترین کوالێتی و وردبینی.
  2. هەژمارکردنی تێچووی پرینتکردن ڕێک ۵۰ سەنت ($0.50 USD) ە بۆ هەر گرامێک.
- خزمەتگوزارییەکانی پرینتی سێ ڕەهەندی (3D Printing):
  1. FDM High-Speed Printing بە ماددەی Premium PLA
  2. دیزاینی CAD & 3D Modeling (گۆڕینی بیرۆکە یان وێنە بۆ فایلی STL/STEP)
  3. دروستکردنەوەی پارچەی شکاو و مۆدێلی تەلارسازی (Architectural Scale Models)
- پەیامەکانت ڕوون، کورت، و پڕ لە فایدەی تەکنیکی بن.`;

      const formattedContents = history && Array.isArray(history) && history.length > 0
        ? [
            ...history.map((h: { role: string; content: string }) => ({
              role: h.role === 'user' ? 'user' : 'model',
              parts: [{ text: h.content }],
            })),
            { role: 'user', parts: [{ text: message }] }
          ]
        : message;

      const response = await client.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({
        reply: response.text || 'ببوورە، وەڵام وەرنەگیرا. تکایە دووبارە هەوڵبدەرەوە.'
      });
    } catch (err: any) {
      console.error('Gemini API Error:', err);
      res.status(500).json({
        reply: 'سڵاو، ببوورە کێشەیەک روویدا لەگەڵ سێرڤەر. من دەتوانم ڕاوێژت پێبدەم سەبارەت بە دیزاینی وێبسایت و سیستەم بە بێ کێشە.'
      });
    }
  });

  // Calculate 3D printing project quote API
  app.post('/api/quote', (req, res) => {
    const { weightGrams, estimatedGramWeight, quantity, finishOption, urgentService } = req.body;
    
    const weight = Math.max(1, Number(estimatedGramWeight ?? weightGrams) || 100);
    const qty = Math.max(1, Number(quantity) || 1);

    // Standard rate: $0.50 USD per gram for PLA
    const costPerGram = 0.50;
    
    let totalGrams = weight * qty;
    let baseMaterialCost = totalGrams * costPerGram;
    
    // Finish cost
    let finishFee = 0;
    if (finishOption === 'sanded') finishFee = 10;
    if (finishOption === 'painted') finishFee = 25;

    let subtotal = baseMaterialCost + (finishFee * qty);

    if (urgentService) {
      subtotal *= 1.25; // 25% express fee
    }

    const estimatedUSD = Math.round(subtotal);
    const estimatedIQD = (estimatedUSD * 1500).toLocaleString('en-US');

    // Estimate print hours
    const hours = Math.ceil((totalGrams / 25));

    res.json({
      estimatedUSD,
      estimatedIQD,
      estimatedHours: `${hours} - ${hours + 2} کاتژمێر`,
      gramWeight: totalGrams,
      ratePerGramUSD: 0.50
    });
  });

  // Notify WhatsApp registration endpoint
  app.post('/api/notify-registration', (req, res) => {
    const displayName = sanitizeStr(req.body.displayName, 100);
    const email = sanitizeStr(req.body.email, 120);
    const uid = sanitizeStr(req.body.uid, 100);
    const ownerWhatsApp = '9647508529446';

    const messageText = `🔔 ئاگاداری تۆماربوونی نوێ لە Kurd3D!\n\n👤 ناو: ${displayName || 'دیارینەکراو'}\n📧 ئیمەیڵ: ${email || 'دیارینەکراو'}\n🆔 ID: ${uid || 'N/A'}\n⏰ کات: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Baghdad' })}\n\nسەردانیکەر بە سەرکەوتوویی بە Gmail خۆی تۆماربوو.`;

    const whatsappUrl = `https://wa.me/${ownerWhatsApp}?text=${encodeURIComponent(messageText)}`;

    console.log(`[WhatsApp Alert] New user registered: ${displayName} (${email})`);

    res.json({
      success: true,
      whatsappUrl,
      messageText,
      ownerWhatsApp
    });
  });

  // Vite Middleware in Dev vs Static in Prod
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
