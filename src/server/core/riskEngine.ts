import { OSINTRecord } from "../../shared/types.js";

export function calculateRisks(records: OSINTRecord[]): OSINTRecord[] {
  return records.map(record => {
    let risk = 0;
    const text = (record.title + " " + record.description).toLowerCase();

    // High risk keywords
    const highRisk = ["leak", "breach", "scam", "malware", "compromised", "hacked", "pwned"];
    const mediumRisk = ["exploit", "unverified", "suspicious", "lawsuit", "complaint", "controversial"];

    if (highRisk.some(kw => text.includes(kw))) risk += 70;
    else if (mediumRisk.some(kw => text.includes(kw))) risk += 30;

    // Technical risks
    if (record.url.includes(".onion") || record.url.includes("shodan")) risk += 40;

    // News sentiment usually carries some weight if it's there
    if (record.type === "news") risk += 5;

    return {
      ...record,
      riskScore: Math.min(risk, 100)
    };
  });
}
