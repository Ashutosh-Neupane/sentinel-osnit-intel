import axios from "axios";
import { OSINTAdapter } from "../base/OSINTAdapter.js";
import { OSINTRecord } from "../../../shared/types.js";

export class SerpAdapter implements OSINTAdapter {
  name = "serpapi";

  async search(entity: string): Promise<Partial<OSINTRecord>[]> {
    const apiKey = process.env.SERP_API_KEY;
    if (!apiKey) {
      console.warn("SerpAPI KEY missing, skipping adapter");
      return [];
    }

    try {
      const response = await axios.get(
        `https://serpapi.com/search.json?q=${encodeURIComponent(entity)}&api_key=${apiKey}`,
        { timeout: 8000 }
      );

      const items = response.data.organic_results || [];
      return items.slice(0, 10).map((item: any) => ({
        source: "google-search",
        type: "social" as const, // Categorized as social footprint/web footprint
        title: item.title,
        description: item.snippet || "No snippet available",
        url: item.link,
        timestamp: new Date().toISOString(),
        raw: item
      }));
    } catch (error: any) {
      console.error("SerpAPI error:", error.response?.data || error.message);
      return [];
    }
  }
}
