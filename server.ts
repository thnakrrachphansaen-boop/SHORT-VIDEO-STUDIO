import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json({ limit: '50mb' }));

  // Initialize Gemini AI if key exists
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  // API Routes
  app.post('/api/generate-script', async (req, res) => {
    try {
      const { prompt, style, duration, scenesCount, language } = req.body;
      if (!ai) {
        // Fallback mock generation if API key is not configured
        return res.json({
          success: true,
          mock: true,
          message: 'GEMINI_API_KEY not configured. Using intelligent fallback generator.',
          scenes: Array.from({ length: scenesCount || 3 }, (_, i) => ({
            id: `scene_${Date.now()}_${i}`,
            title: `Scene ${i + 1}: ${prompt.slice(0, 30)}...`,
            narration: `Voiceover narration for scene ${i + 1} focusing on ${prompt}. Style: ${style}.`,
            visualPrompt: `${style} style shot of ${prompt}, high quality, 4k, cinematic lighting`,
            duration: Math.max(2, Math.round((duration || 10) / (scenesCount || 3)))
          }))
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are an expert AI Video Producer and Storyboard Artist. 
Generate a professional multi-scene storyboard for a short video based on the following brief:
- Topic/Prompt: "${prompt}"
- Style: "${style}"
- Total Duration: ${duration || 10} seconds
- Number of Scenes: ${scenesCount || 3}
- Language: ${language || 'th'}

Return ONLY valid JSON with an array of scenes. Each scene object must have:
- id (string)
- title (string)
- narration (string, what the voiceover says)
- visualPrompt (string, detailed image/video generation prompt in English)
- duration (number in seconds)`
      });

      const text = response.text || '';
      const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(jsonStr);

      res.json({ success: true, scenes: parsed });
    } catch (error: any) {
      console.error('Error in generate-script:', error);
      res.status(500).json({ success: false, error: error.message || 'Failed to generate script' });
    }
  });

  app.post('/api/enhance-prompt', async (req, res) => {
    try {
      const { prompt, style } = req.body;
      if (!ai) {
        return res.json({
          success: true,
          enhancedPrompt: `${prompt}, ${style} style, cinematic lighting, ultra-detailed, 8k resolution, professional production quality`
        });
      }

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Enhance this video prompt for an advanced AI video generator in ${style} style. Make it descriptive, vivid, and cinematic. Return ONLY the enhanced prompt string:\n\n"${prompt}"`
      });

      res.json({ success: true, enhancedPrompt: response.text?.trim() || prompt });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

startServer();
