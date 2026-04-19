import axios from "axios";
import { OSINTAdapter } from "../base/OSINTAdapter.js";
import { OSINTRecord } from "../../../shared/types.js";

export class NewsApiAdapter implements OSINTAdapter {
  name = "newsapi";

  async search(entity: string): Promise<Partial<OSINTRecord>[]> {
    const apiKey = process.env.NEWS_API_KEY;
    if (!apiKey) {
      console.warn("NewsAPI KEY missing, skipping adapter");
      return [];
    }

    try {
      const response = await axios.get(
        `https://newsapi.org/v2/everything?q=${encodeURIComponent(entity)}&apiKey=${apiKey}&pageSize=5`,
        { timeout: 5000 }
      );

      const articles = response.data.articles || [];
      return articles.map((a: any) => ({
        source: "newsapi",
        type: "news" as const,
        title: a.title,
        description: a.description || "No description available",
        url: a.url,
        timestamp: a.publishedAt,
        raw: a
      }));
    } catch (error: any) {
      // Handle key issues or rate limits
      console.error("NewsAPI error:", error.response?.data || error.message);
      return [];
    }
  }
}
