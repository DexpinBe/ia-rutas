import { generateRouteFromPrompt } from "../services/route-generator.service.js";
import { getSavedRoutes, saveRoute } from "../services/route-storage.service.js";
import { AppError } from "../utils/app-error.js";

export async function generateRoute(req, res, next) {
  try {
    const result = await generateRouteFromPrompt(req.body?.prompt);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

export async function createRoute(req, res, next) {
  try {
    const route = req.body;

    if (!route?.titulo || !route?.descripcion) {
      throw new AppError(
        400,
        "La ruta debe incluir al menos titulo y descripcion para guardarse."
      );
    }

    const savedRoute = await saveRoute(route);
    res.status(201).json({ route: savedRoute });
  } catch (error) {
    next(error);
  }
}

export async function listRoutes(_req, res, next) {
  try {
    const routes = await getSavedRoutes();
    res.json({ routes });
  } catch (error) {
    next(error);
  }
}
