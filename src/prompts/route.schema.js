export const routeSchema = {
  type: "object",
  additionalProperties: false,
  required: [
    "titulo",
    "descripcion",
    "duracion",
    "dificultad",
    "puntos",
    "consejos",
  ],
  properties: {
    titulo: {
      type: "string",
      description: "Nombre corto y atractivo para la ruta.",
    },
    descripcion: {
      type: "string",
      description: "Resumen breve de la experiencia y el tipo de paisaje.",
    },
    duracion: {
      type: "string",
      description: "Duracion estimada, por ejemplo '4 horas' o '1 dia'.",
    },
    dificultad: {
      type: "string",
      enum: ["facil", "media", "alta"],
      description: "Nivel de dificultad general de la ruta.",
    },
    puntos: {
      type: "array",
      minItems: 3,
      maxItems: 6,
      items: {
        type: "string",
      },
      description: "Paradas o puntos destacados de la ruta en orden.",
    },
    consejos: {
      type: "array",
      minItems: 3,
      maxItems: 6,
      items: {
        type: "string",
      },
      description: "Consejos practicos para disfrutar la ruta con seguridad.",
    },
  },
};

export const routeDeveloperPrompt = `
Eres un experto en rutas en moto en Espana y Europa.

Genera propuestas utiles, realistas y especificas.
Evita texto de relleno.
Devuelve solo un objeto JSON valido que cumpla exactamente el esquema solicitado.
`;
