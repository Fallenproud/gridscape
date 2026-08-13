import { GoogleGenAI, Type } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json({ limit: "50mb" }));

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  app.post("/api/generate", async (req, res) => {
    try {
      const { prompt } = req.body;
      const textResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          systemInstruction: "You are an infinite spatial-knowledge-engine generator. Respond to the user's query by generating AI content in a specific JSON format. The format must contain: 'text' (AI-generated explanatory text detailing the topic. Use markdown if necessary, but keep it brief and impactful. CRITICAL: You MUST wrap 2 to 4 key concepts or interesting terms in your text as markdown links using the exact format `[Search Term](Search Term)`, so users can click them to branch off and explore that topic further!), and 'prompts' (an array of exactly 3 string items containing suggested follow-up questions or sub-topics). Keep text concise and informative.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              prompts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: ["text", "prompts"],
          },
        },
      });

      let rawText = textResponse.text || "{}";
      rawText = rawText.replace(/```(json)?/gi, '').trim();
      const responseData = JSON.parse(rawText);
      res.json(responseData);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: "Failed to generate text content." });
    }
  });

  app.post("/api/generate-image", async (req, res) => {
    try {
      const { prompt, imageBase64 } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      let parts: any[] = [{ text: "Strictly black and white editorial style photography. Single subject. No text inside the image. No grid format, no multiple panels, just one single cohesive image. High-resolution, cinematic lighting. For abstract or scientific concepts (like physics or chemistry), do NOT depict people unless specifically requested. " + prompt }];
      if (imageBase64) {
        const match = imageBase64.match(/^data:(image\/[a-zA-Z]*);base64,([^"]*)$/);
        if (match && match.length === 3) {
          parts.unshift({
            inlineData: {
              mimeType: match[1],
              data: match[2],
            },
          });
        }
      }

      const imageResponse = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite-image',
        contents: { parts },
        config: {
          imageConfig: { aspectRatio: "4:3" }
        } as any,
      });

      let base64EncodeString = "";
      for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          base64EncodeString = part.inlineData.data;
          break;
        }
      }

      if (base64EncodeString) {
        res.json({ imageUrl: `data:image/jpeg;base64,${base64EncodeString}` });
      } else {
        res.status(500).json({ error: "No image generated" });
      }
    } catch (error: any) {
      console.error("Error generating image:", error);
      res.status(500).json({ error: error.message || "Failed to generate image" });
    }
  });

  // TICKR++ Financial Research Agent API
  app.post("/api/tickr/analyze", async (req, res) => {
    try {
      const { ticker, query } = req.body;
      const targetSymbol = (ticker || "AAPL").toUpperCase().trim();

      const prompt = `Perform an autonomous financial research task for stock symbol or company query: "${targetSymbol}".
      ${query ? `User specific focus: "${query}"` : ""}
      
      Respond in strict JSON format:
      {
        "symbol": "Ticker symbol e.g. AAPL",
        "companyName": "Full company name",
        "stockPrice": "e.g. $224.50",
        "priceChange": "e.g. +2.4%",
        "marketCap": "e.g. $3.45 Trillion",
        "summary": "Detailed research summary incorporating recent SEC 10-K/10-Q filings, competitive moat, and revenue drivers.",
        "reasoningTimeline": [
          { "step": 1, "title": "SEC Filing Ingestion", "description": "Extracted 10-K and 10-Q filings, verifying revenue breakdowns and risk factors.", "durationMs": 420 },
          { "step": 2, "title": "Ratio & Financial Metrics Analysis", "description": "Calculated Operating Margin, FCF conversion, and ROIC against industry peers.", "durationMs": 380 },
          { "step": 3, "title": "Macro & Guidance Correlation", "description": "Cross-referenced Fed rate trajectory and segment guidance from latest earnings call.", "durationMs": 510 },
          { "step": 4, "title": "Valuation Synthesis", "description": "Synthesized DCF valuation model with analyst sentiment benchmarks.", "durationMs": 290 }
        ],
        "secFilings": [
          { "type": "10-K", "period": "FY 2025 Annual Report", "headline": "Strong Services & Hardware Margin Expansion", "keyExtract": "Item 7: Net sales grew across core divisions driven by subscriptions and device refresh cycles." },
          { "type": "10-Q", "period": "Q3 Quarterly Report", "headline": "Free Cash Flow Record", "keyExtract": "Item 2: Operating cash flow reached $28.4B with disciplined operational expenditure." }
        ],
        "financialMetrics": {
          "peRatio": "28.5",
          "revenueGrowth": "+12.4% YoY",
          "grossMargin": "46.2%",
          "freeCashFlow": "$108.5 Billion",
          "debtToEquity": "0.82"
        },
        "historicalData": [
          { "date": "Q1 2024", "revenue": 119.5, "price": 182, "netIncome": 33.9 },
          { "date": "Q2 2024", "revenue": 90.8, "price": 171, "netIncome": 23.6 },
          { "date": "Q3 2024", "revenue": 85.8, "price": 226, "netIncome": 21.4 },
          { "date": "Q4 2024", "revenue": 94.9, "price": 231, "netIncome": 22.5 },
          { "date": "Q1 2025", "revenue": 124.3, "price": 242, "netIncome": 36.3 }
        ],
        "bullBearCase": {
          "bull": [
            "Expanding high-margin recurring services ecosystem.",
            "AI hardware integrations driving multi-year upgrade supercycle.",
            "Robust capital allocation with massive share repurchases."
          ],
          "bear": [
            "Regulatory headwinds in antitrust and app store monetization.",
            "Supply chain concentrations in specialized manufacturing regions.",
            "Valuation trading at high multiple relative to historical median."
          ]
        },
        "recommendation": "Outperform"
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      let rawText = response.text || "{}";
      rawText = rawText.replace(/```(json)?/gi, '').trim();
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: any) {
      console.error("Error in TICKR++ analysis:", error);
      res.status(500).json({ error: "Failed to generate financial research report." });
    }
  });

  // AI Data Analyst Agent API
  app.post("/api/analyst/query", async (req, res) => {
    try {
      const { csvData, datasetName, query } = req.body;

      const prompt = `You are a Gemini Managed Data Analyst Agent. Analyze the dataset (${datasetName || "Uploaded Data"}) and answer this question: "${query || "Provide a comprehensive analytics overview, KPIs, and chart trends."}".
      Data preview or content:
      ${csvData ? csvData.slice(0, 3000) : "Sample E-commerce & User Conversion Data with columns: Month, Revenue, ActiveUsers, ConversionRate, ChurnRate, CAC"}

      Respond in strict JSON format:
      {
        "datasetSummary": "Analyzed dataset containing operational metrics, transaction logs, and conversion records.",
        "autonomousLogs": [
          "[Agent] Parsing CSV structure and inspecting data column types...",
          "[Agent] Cleaning missing values and detecting outliers using z-score thresholding...",
          "[Agent] Executing Pandas SQL aggregation query on metric dimensions...",
          "[Agent] Generating optimal visualization model and insight synthesis..."
        ],
        "kpis": [
          { "label": "Total Gross Revenue", "value": "$1,482,900", "change": "+18.2%", "description": "YoY growth across active segments" },
          { "label": "Active Monthly Users", "value": "142,500", "change": "+11.4%", "description": "84% retention after 90 days" },
          { "label": "Avg CAC (Acquisition)", "value": "$42.10", "change": "-6.5%", "description": "Improved organic conversion efficiency" },
          { "label": "Customer LTV", "value": "$840.00", "change": "+14.0%", "description": "LTV/CAC ratio of 20x" }
        ],
        "insights": [
          "Q3 and Q4 experienced a 24% surge in conversion efficiency due to targeted campaign attribution.",
          "Mobile web traffic accounts for 62% of total volume, but desktop users yield 1.8x higher average order value.",
          "Churn rate decreased steadily from 4.2% to 2.1% following onboarding workflow optimizations."
        ],
        "chartSpec": {
          "title": "Revenue vs Active Users Trend",
          "type": "bar",
          "xAxisKey": "month",
          "dataKeys": ["revenue", "activeUsers"],
          "data": [
            { "month": "Jan", "revenue": 95000, "activeUsers": 18200 },
            { "month": "Feb", "revenue": 108000, "activeUsers": 19500 },
            { "month": "Mar", "revenue": 124000, "activeUsers": 22100 },
            { "month": "Apr", "revenue": 131000, "activeUsers": 23800 },
            { "month": "May", "revenue": 152000, "activeUsers": 26400 },
            { "month": "Jun", "revenue": 168000, "activeUsers": 29000 },
            { "month": "Jul", "revenue": 189000, "activeUsers": 31500 }
          ]
        },
        "pythonCodeSnippet": "import pandas as pd\\nimport numpy as np\\n\\n# Load dataset\\ndf = pd.read_csv('data.csv')\\n\\n# Compute metrics\\nmonthly_agg = df.groupby('Month').agg({'Revenue': 'sum', 'ActiveUsers': 'mean'})\\nprint(monthly_agg.describe())"
      }`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      let rawText = response.text || "{}";
      rawText = rawText.replace(/```(json)?/gi, '').trim();
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: any) {
      console.error("Error in AI Data Analyst query:", error);
      res.status(500).json({ error: "Failed to process data query." });
    }
  });

  // Omni Product Studio Vibe Reel API
  app.post("/api/omni/generate-reel", async (req, res) => {
    try {
      const { productName, productCategory, vibeStyle, imageBase64 } = req.body;
      const name = productName || "Lumina Sound Pod";
      const style = vibeStyle || "Cyberpunk Tokyo Neon";

      const promptText = `Generate a cinematic product vibe reel plan for product "${name}" (Category: ${productCategory || "Tech Gadget"}) with aesthetic style: "${style}".
      
      Respond in strict JSON format:
      {
        "reelTitle": "${name} - ${style} Vibe Reel",
        "modelEngine": "Gemini Omni Flash + Nano Banana Flash Lite",
        "audioMood": "Lo-Fi Synthwave & Sub-bass ambient swell",
        "moodScript": "Illuminating the dark night with precision engineering. Experience pure sound in physical motion.",
        "frames": [
          {
            "frameNumber": 1,
            "shotType": "Extreme Close-Up",
            "cameraMotion": "Slow orbital pan across brushed metallic texture",
            "description": "Macro view highlighting tactile controls under moody neon refraction.",
            "promptForImage": "Cinematic studio photograph of ${name}, ${style} aesthetic, macro detailed texture, dramatic rim lighting, 8k resolution"
          },
          {
            "frameNumber": 2,
            "shotType": "Medium HERO Shot",
            "cameraMotion": "Rising vertical push-in",
            "description": "Product floating elegantly above glowing reflective acrylic surface.",
            "promptForImage": "Sleek product hero shot of ${name}, floating on dark glass water reflection, ${style} lighting, volumetric fog, cinematic commercial style"
          },
          {
            "frameNumber": 3,
            "shotType": "Atmospheric Environment",
            "cameraMotion": "Handheld tracking shot",
            "description": "In-situ placement showing seamless lifestyle integration.",
            "promptForImage": "Lifestyle product placement of ${name} on minimalist desk setup with ambient backlighting, ${style} aesthetic, editorial photography"
          }
        ]
      }`;

      const textResponse = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: promptText,
        config: {
          responseMimeType: "application/json"
        }
      });

      let rawText = textResponse.text || "{}";
      rawText = rawText.replace(/```(json)?/gi, '').trim();
      const reelData = JSON.parse(rawText);

      // Attempt image generation for frame 1 hero image
      let heroImageUrl = "";
      try {
        const imagePrompt = reelData.frames?.[0]?.promptForImage || `Cinematic product photo of ${name}, ${style} style, 4k commercial lighting`;
        let parts: any[] = [{ text: imagePrompt }];
        if (imageBase64) {
          const match = imageBase64.match(/^data:(image\/[a-zA-Z]*);base64,([^"]*)$/);
          if (match && match.length === 3) {
            parts.unshift({
              inlineData: { mimeType: match[1], data: match[2] }
            });
          }
        }

        const imgResponse = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite-image',
          contents: { parts },
          config: {
            imageConfig: { aspectRatio: "16:9" }
          } as any,
        });

        for (const part of imgResponse.candidates?.[0]?.content?.parts || []) {
          if (part.inlineData) {
            heroImageUrl = `data:image/jpeg;base64,${part.inlineData.data}`;
            break;
          }
        }
      } catch (imgErr) {
        console.error("Hero image reel gen notice:", imgErr);
      }

      res.json({
        ...reelData,
        heroImageUrl
      });
    } catch (error: any) {
      console.error("Error in Omni Product Studio reel generation:", error);
      res.status(500).json({ error: "Failed to generate vibe reel." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
