import type { Express } from "express";
import { GoogleGenAI } from "@google/genai";
import type { OSINTRecord } from "../../../shared/types.js";

const DEFAULT_MODEL = "gemini-2.0-flash";

function buildAnalystPrompt(entity: string, records: OSINTRecord[]): string {
  const recordsText = records
    .map((r) => `[${r.source}] ${r.title}: ${r.description}`)
    .join("\n");

  return `You are a Senior OSINT Intelligence Analyst. Based on the following digital footprint for "${entity}", provide a deep executive summary.
Focus on identity verification, risk vectors, and major news associations.

Structure:
### 1. IDENTITY VERIFICATION
Briefly analyze how consistent the digital identity is.

### 2. THREAT ASSESSMENT
Highlight leaks, negative news, or suspicious links.

### 3. EXECUTIVE CONCLUSION
A final professional assessment.

Data:
${recordsText}

Maintain a clinical, professional tone. Use markdown headings.`;
}

export function registerSummaryRoute(app: Express): void {
  app.post("/api/summary", async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: "GEMINI_API_KEY is not configured on the server",
      });
    }

    const { entity, records } = req.body as {
      entity?: string;
      records?: OSINTRecord[];
    };

    if (!entity || !Array.isArray(records)) {
      return res
        .status(400)
        .json({ error: "entity and records array are required" });
    }

    if (records.length === 0) {
      return res.json({ summary: "No records to analyze." });
    }

    const model = process.env.GEMINI_MODEL || DEFAULT_MODEL;

    try {
      const ai = new GoogleGenAI({ apiKey });
      const prompt = buildAnalystPrompt(entity, records);
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
      });
      const text =
        typeof response.text === "string" && response.text.length > 0
          ? response.text
          : "No intelligence summary generated.";
      res.json({ summary: text });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Summary error:", message);
      res.status(500).json({ error: "Summary generation failed" });
    }
  });
}
