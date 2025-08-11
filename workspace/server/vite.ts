import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer } from "vite"; // अब ये काम करेगा!
import react from '@vitejs/plugin-react';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function setUpVite(app: express.Express) {
  const viteServer = await createServer({
    root: path.resolve(__dirname, "../client"),
    server: { middlewareMode: "html" },
    appType: "spa",
    plugins: [react()]
  });

  app.use(viteServer.middlewares);

  app.use("*", async (req, res, next) => {
    try {
      const url = req.originalUrl;
      let template = fs.readFileSync(
        path.resolve(__dirname, "../client/index.html"),
        "utf-8"
      );
      res.status(200).set({ "Content-Type": "text/html" }).end(template);
    } catch (e) {
      next(e);
    }
  });
}