import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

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
- ڕوون کردنەوەی خزمەتگوزارییەکانی پرینتی سێ ڕەهەندی (3D Printing):
  1. FDM High-Speed Printing (PLA, PETG, ABS, TPU, Carbon Fiber)
  2. SLA Ultra-Precision Resin Printing (بۆ کاری پزیشکی، خشڵ و فیگەر و مۆدێلی زۆر ورد)
  3. دیزاینی CAD & 3D Modeling (گۆڕینی بیرۆکە یان وێنە بۆ فایلی STL/STEP)
  4. دروستکردنەوەی پارچەی شکاو (Reverse Engineering & Spare Parts)
  5. مۆدێلی تەلارسازی و بیناسازی (Architectural Scale Models)
- بەخشینی ڕێنمایی لەسەر هەڵبژاردنی ماددە:
  - PLA: بۆ مۆدێلی ئاسایی، کاری قوتابخانە، تەلارسازی.
  - PETG: بۆ پارچەی بەهێز، ئاو بڕ، بەرگەگری پلەی گەرمی.
  - ABS/ASA: بۆ پارچەی پیشەسازی و ئۆتۆمبێل کە بەرگەی گەرمی و ڕۆن دەگرێت.
  - Resin (SLA): بۆ فیگەر و کاری زۆر ورد کە پێویستی بە رووی لووس و بەشە زۆر بچووکەکانە.
  - Carbon Fiber: بۆ پارچەی زۆر بەهێزی میکانیکی و فڕۆکەی بێشۆفێر (Drone).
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
    const { material, weightGrams, infillPercent, layerHeight, finishOption, quantity, urgentService } = req.body;
    
    const weight = Math.max(10, Number(weightGrams) || 100);
    const qty = Math.max(1, Number(quantity) || 1);

    // Base cost per gram USD
    let costPerGram = 0.08; // PLA base
    if (material === 'petg') costPerGram = 0.10;
    if (material === 'abs') costPerGram = 0.12;
    if (material === 'tpu') costPerGram = 0.15;
    if (material === 'resin') costPerGram = 0.22;
    if (material === 'carbon_fiber') costPerGram = 0.28;

    // Infill factor
    const infill = Number(infillPercent) || 20;
    const infillFactor = 0.8 + (infill / 100) * 0.4;

    // Layer height factor (finer layers take more time)
    let layerMultiplier = 1.0;
    if (layerHeight === '0.1') layerMultiplier = 1.4;
    if (layerHeight === '0.15') layerMultiplier = 1.2;

    // Finish cost
    let finishFee = 0;
    if (finishOption === 'sanded') finishFee = 10;
    if (finishOption === 'painted') finishFee = 25;
    if (finishOption === 'electroplated') finishFee = 45;

    let totalGrams = weight * qty;
    let baseMaterialCost = totalGrams * costPerGram * infillFactor * layerMultiplier;
    let setupFee = 8; // standard setup / machine prep
    
    let subtotal = setupFee + baseMaterialCost + (finishFee * qty);

    if (urgentService) {
      subtotal *= 1.3; // 30% rush fee for 24h express print queue
    }

    const estimatedUSD = Math.round(Math.max(15, subtotal));
    const estimatedIQD = (estimatedUSD * 1500).toLocaleString('en-US');

    // Estimate print hours
    const hours = Math.ceil((totalGrams / 25) * layerMultiplier);

    res.json({
      estimatedUSD,
      estimatedIQD,
      estimatedHours: `${hours} - ${hours + 4} کاتژمێر (Hours)`,
      gramWeight: totalGrams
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
