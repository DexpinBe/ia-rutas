import path from "node:path";
import { fileURLToPath } from "node:url";

import cors from "cors";
import express from "express";

import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import routeRouter from "./routes/route.routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDirectory = path.resolve(__dirname, "../public");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(publicDirectory));

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
  });
});

app.use("/api/routes", routeRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
