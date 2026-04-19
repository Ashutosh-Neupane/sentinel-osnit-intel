import { loadEnv } from "./src/server/config/loadEnv.js";
import { createApp } from "./src/server/http/createApp.js";

loadEnv();

async function startServer() {
  const app = await createApp();
  const PORT = Number(process.env.PORT) || 3000;

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error(err);
  process.exit(1);
});
