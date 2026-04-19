import axios from "axios";
import { OSINTAdapter } from "../base/OSINTAdapter.js";
import { OSINTRecord } from "../../../shared/types.js";

export class GitHubAdapter implements OSINTAdapter {
  name = "github";

  async search(entity: string): Promise<Partial<OSINTRecord>[]> {
    try {
      // 1. Try with token if available
      const config: any = { timeout: 5000 };
      if (process.env.GITHUB_TOKEN) {
        config.headers = { Authorization: `token ${process.env.GITHUB_TOKEN}` };
      }

      try {
        const response = await axios.get(
          `https://api.github.com/search/users?q=${encodeURIComponent(entity)}`,
          config
        );
        return this.mapUsers(response.data.items);
      } catch (innerError: any) {
        // If 401 and we had a token, retry without token
        if (innerError.response?.status === 401 && process.env.GITHUB_TOKEN) {
          console.warn("GitHub GITHUB_TOKEN is invalid/expired. Falling back to unauthenticated search.");
          const fallbackResponse = await axios.get(
            `https://api.github.com/search/users?q=${encodeURIComponent(entity)}`,
            { timeout: 5000 }
          );
          return this.mapUsers(fallbackResponse.data.items);
        }
        throw innerError;
      }
    } catch (error: any) {
      if (error.response?.status === 403 && error.response.headers['x-rate-limit-remaining'] === '0') {
        console.error("GitHub search error: Rate limit exceeded.");
      } else {
        console.error("GitHub search error:", error.response?.data || error.message);
      }
      return [];
    }
  }

  private mapUsers(items: any[]): Partial<OSINTRecord>[] {
    return (items || []).slice(0, 5).map((u: any) => ({
      source: "github",
      type: "social" as const,
      title: u.login,
      description: `GitHub user profile for ${u.login}`,
      url: u.html_url,
      timestamp: new Date().toISOString(),
      raw: u
    }));
  }
}
