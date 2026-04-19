export type OSINTRecordType = "social" | "tech" | "news";

export interface OSINTRecord {
  id: string;
  entity: string;
  source: string;
  type: OSINTRecordType;
  title: string;
  description: string;
  url: string;
  timestamp: string;
  confidence: number;
  riskScore: number;
  raw?: any;
}

export interface SearchResult {
  searchId: string;
  entity: string;
  timestamp: string;
  records: OSINTRecord[];
  summary?: string;
}
