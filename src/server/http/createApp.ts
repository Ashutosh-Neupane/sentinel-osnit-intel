import express, { type Express } from "express";
import { registerHealthRoutes } from "./routes/health.js";
import { registerSearchRoutes } from "./routes/searchRoutes.js";
import { registerSummaryRoute } from "./routes/summaryRoute.js";
import { attachFrontend } from "./attachFrontend.js";

export async function createApp(): Promise<Express> {
  const app = express();
  app.use(express.json());

  registerHealthRoutes(app);
  registerSearchRoutes(app);
  registerSummaryRoute(app);

  await attachFrontend(app);

  return app;
}
