import express from "express";
import cors from "cors";
import { registerRoutes } from "./routes.js";
import { createServer } from "http";
import { setUpVite } from "./vite.js";

const app = express();
app.use(cors());
app.use(express.json());

(async () => {
  // Register all API routes
  await registerRoutes(app);

  // Serve frontend via Vite dev middleware (development only)
  if (process.env.NODE_ENV !== "production") {
    await setUpVite(app);
  }

  // Start HTTP server
  const PORT = process.env.PORT || 3000;
  createServer(app).listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
})();