import express, { type Express } from "express";
import { createServer as createViteServer } from "vite";
import path from "path";

/**
 * Dev: Vite middleware. Production: static `dist` + SPA fallback.
 */
export async function attachFrontend(app: Express): Promise<void> {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    return;
  }

  const distPath = path.join(process.cwd(), "dist");
  app.use(express.static(distPath));
  app.get("/{*path}", (_req, res) => {
    res.sendFile(path.join(distPath, "index.html"));
  });
}
