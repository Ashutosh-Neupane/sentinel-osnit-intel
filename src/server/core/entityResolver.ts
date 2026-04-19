import { OSINTRecord } from "../../shared/types.js";

export function resolveEntities(records: OSINTRecord[], entity: string): OSINTRecord[] {
  const searchTerm = entity.toLowerCase();
  
  return records.map(record => {
    let score = 0;
    const title = record.title.toLowerCase();
    const desc = record.description.toLowerCase();
    const url = record.url.toLowerCase();

    // Exact name match in title
    if (title === searchTerm) score += 60;
    else if (title.includes(searchTerm)) score += 30;

    // URL contains entity name
    if (url.includes(searchTerm.replace(/\s+/g, ''))) score += 20;

    // Description mention
    if (desc.includes(searchTerm)) score += 10;

    // Industry/context keywords (bonus)
    const contextKeywords = ["profile", "official", "corporate", "news"];
    if (contextKeywords.some(kw => title.includes(kw) || desc.includes(kw))) {
      score += 5;
    }

    return {
      ...record,
      confidence: Math.min(score, 100)
    };
  });
}
