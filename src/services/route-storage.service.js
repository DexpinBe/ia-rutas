import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDirectory = path.resolve(__dirname, "../../data");
const routesFilePath = path.join(dataDirectory, "routes.json");

async function ensureStorage() {
  await mkdir(dataDirectory, { recursive: true });
}

async function readRoutes() {
  await ensureStorage();

  try {
    const content = await readFile(routesFilePath, "utf-8");
    return JSON.parse(content);
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeRoutes(routes) {
  await ensureStorage();
  await writeFile(routesFilePath, JSON.stringify(routes, null, 2), "utf-8");
}

export async function getSavedRoutes() {
  return readRoutes();
}

export async function saveRoute(route) {
  const routes = await readRoutes();

  const savedRoute = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    ...route,
  };

  routes.unshift(savedRoute);
  await writeRoutes(routes);

  return savedRoute;
}
