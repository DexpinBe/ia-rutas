import OpenAI from "openai";

import { AppError } from "../utils/app-error.js";

export function notFoundHandler(_req, res) {
  res.status(404).json({
    error: "Ruta no encontrada.",
  });
}

export function errorHandler(error, _req, res, _next) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      error: error.message,
    });
  }

  if (error instanceof OpenAI.APIError) {
    return res.status(error.status || 502).json({
      error: error.message,
      type: error.name,
      requestId: error.request_id || null,
    });
  }

  console.error(error);

  return res.status(500).json({
    error: "Ha ocurrido un error interno.",
  });
}
