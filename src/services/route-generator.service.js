import OpenAI from "openai";

import { env } from "../config/env.js";
import { routeDeveloperPrompt, routeSchema } from "../prompts/route.schema.js";
import { AppError } from "../utils/app-error.js";
import { generateDemoRoute } from "./route-demo.service.js";

function getClient() {
  if (!env.openAiApiKey) {
    throw new AppError(
      500,
      "Falta OPENAI_API_KEY. Crea un archivo .env a partir de .env.example."
    );
  }

  return new OpenAI({
    apiKey: env.openAiApiKey,
  });
}

async function generateRouteWithOpenAi(prompt) {
  const openai = getClient();

  const completion = await openai.chat.completions.create({
    model: env.openAiModel,
    messages: [
      {
        role: "developer",
        content: routeDeveloperPrompt,
      },
      {
        role: "user",
        content: prompt.trim(),
      },
    ],
    response_format: {
      type: "json_schema",
      json_schema: {
        name: "motorcycle_route",
        strict: true,
        schema: routeSchema,
      },
    },
  });

  const content = completion.choices[0]?.message?.content;

  if (!content) {
    throw new AppError(
      502,
      "La IA no devolvio contenido util. Prueba con otro prompt."
    );
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new AppError(502, "La respuesta de la IA no llego en JSON valido.");
  }
}

export async function generateRouteFromPrompt(prompt) {
  if (!prompt?.trim()) {
    throw new AppError(400, "El campo 'prompt' es obligatorio.");
  }

  if (env.routeProvider === "demo") {
    return {
      route: generateDemoRoute(prompt),
      mode: "demo",
    };
  }

  try {
    const route = await generateRouteWithOpenAi(prompt);

    return {
      route,
      mode: "openai",
    };
  } catch (error) {
    if (env.routeProvider === "auto") {
      return {
        route: generateDemoRoute(prompt),
        mode: "demo-fallback",
      };
    }

    throw error;
  }
}
