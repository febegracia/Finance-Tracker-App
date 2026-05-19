import { GoogleGenAI } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Gemini API Configuration
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API Endpoints
app.get("/api/quote", async (req, res) => {
  try {
    const prompt = "Generate a short, sweet, and motivating financial quote for a young woman who wants to save money. Keep it aesthetic, under 15 words. Use a friendly tone. Occasionally include a cute emoji. Return only the quote text.";
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    
    res.json({ quote: response.text?.trim() || "Setiap sen yang kamu simpan adalah investasi untuk masa depanmu yang cerah! ✨" });
  } catch (error) {
    console.error("Error generating quote:", error);
    res.json({ quote: "Setiap sen yang kamu simpan adalah investasi untuk masa depanmu yang cerah! ✨" });
  }
});

// Vite Middleware for Development
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

setupServer();
