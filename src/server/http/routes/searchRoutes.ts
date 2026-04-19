import type { Express } from "express";
import { v4 as uuidv4 } from "uuid";
import { Orchestrator } from "../../core/orchestrator.js";
import db from "../../db.js";

export function registerSearchRoutes(app: Express): void {
  app.post("/api/search", async (req, res) => {
    const { entity } = req.body as { entity?: string };
    if (!entity) {
      return res.status(400).json({ error: "Entity is required" });
    }

    try {
      const orchestrator = new Orchestrator();
      const results = await orchestrator.run(entity);

      const searchId = uuidv4();

      const insertSearch = db.prepare(
        "INSERT INTO searches (id, entity) VALUES (?, ?)"
      );
      insertSearch.run(searchId, entity);

      const insertRecord = db.prepare(`
        INSERT INTO records (id, searchId, title, url, source, type, description, confidence, riskScore, timestamp, raw)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);

      for (const record of results) {
        insertRecord.run(
          record.id,
          searchId,
          record.title,
          record.url,
          record.source,
          record.type,
          record.description,
          record.confidence,
          record.riskScore,
          record.timestamp,
          JSON.stringify(record.raw || {})
        );
      }

      res.json({
        searchId,
        entity,
        records: results,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.error("Search error:", message);
      res.status(500).json({ error: "Intelligence gathering failed" });
    }
  });

  app.get("/api/search/:id", (req, res) => {
    const searchId = req.params.id;
    const search = db
      .prepare("SELECT * FROM searches WHERE id = ?")
      .get(searchId) as Record<string, unknown> | undefined;
    if (!search) return res.status(404).json({ error: "Search not found" });

    const records = db
      .prepare("SELECT * FROM records WHERE searchId = ?")
      .all(searchId) as Array<Record<string, unknown>>;

    res.json({
      ...search,
      records: records.map((r) => ({
        ...r,
        raw: JSON.parse(String(r.raw ?? "{}")),
      })),
    });
  });
}
