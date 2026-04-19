import dotenv from "dotenv";
import path from "path";

/**
 * Loads `.env` then `.env.local` with override so local secrets win (Vite-style).
 */
export function loadEnv(): void {
  dotenv.config({ path: path.resolve(process.cwd(), ".env") });
  dotenv.config({
    path: path.resolve(process.cwd(), ".env.local"),
    override: true,
  });
}
