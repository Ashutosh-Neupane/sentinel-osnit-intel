import { GitHubAdapter } from "../adapters/social/githubAdapter.js";
import { NewsApiAdapter } from "../adapters/news/newsApiAdapter.js";
import { SerpAdapter } from "../adapters/social/serpAdapter.js";
import { normalizeResults } from "./normalization.js";
import { resolveEntities } from "./entityResolver.js";
import { calculateRisks } from "./riskEngine.js";
import { OSINTRecord } from "../../shared/types.js";

export class Orchestrator {
  private adapters = [
    new GitHubAdapter(),
    new NewsApiAdapter(),
    new SerpAdapter()
  ];

  async run(entity: string): Promise<OSINTRecord[]> {
    console.log(`Starting OSINT collection for: ${entity}`);
    
    // 1. Data Collection (Parallel)
    const rawResultsArrays = await Promise.all(
      this.adapters.map(adapter => adapter.search(entity))
    );

    // 2. Normalization
    const normalizedResults = normalizeResults(rawResultsArrays.flat(), entity);

    // 3. Entity Resolution (Confidence Scoring)
    const resolvedResults = resolveEntities(normalizedResults, entity);

    // 4. Risk Scoring
    const riskScoredResults = calculateRisks(resolvedResults);

    return riskScoredResults;
  }
}
