import { OSINTRecord } from "../../shared/types.js";
import { v4 as uuidv4 } from "uuid";

export function normalizeResults(rawRecords: any[], entity: string): OSINTRecord[] {
  return rawRecords.map(r => ({
    id: uuidv4(),
    entity: entity,
    source: r.source || "unknown",
    type: r.type || "social",
    title: r.title || "Untitled",
    description: r.description || "",
    url: r.url || "#",
    timestamp: r.timestamp || new Date().toISOString(),
    confidence: 0,
    riskScore: 0,
    raw: r.raw
  }));
}
