const regionCatalog = [
  {
    matchers: ["asturias", "cangas de onis", "covadonga", "picos de europa"],
    titulo: "Ruta entre montana y miradores por Asturias",
    descripcion:
      "Una ruta pensada para disfrutar de carreteras con curvas, paisaje verde y paradas con vistas amplias.",
    puntos: [
      "Oviedo como salida comoda para preparar la ruta",
      "Parada en Cangas de Onis para cafe y repostaje",
      "Subida hacia Lagos de Covadonga si el acceso esta disponible",
      "Mirador de la Reina para fotos y descanso corto",
      "Tramo de vuelta por carreteras secundarias con buen paisaje",
    ],
    consejos: [
      "Salir temprano para evitar trafico en zonas turisticas",
      "Revisar el tiempo porque la niebla puede cambiar la visibilidad",
      "Llevar ropa por capas por los cambios de temperatura",
    ],
  },
  {
    matchers: ["galicia", "ribeira sacra", "ourense", "lugo"],
    titulo: "Ruta panoramica por carreteras verdes de Galicia",
    descripcion:
      "Propuesta enfocada en carreteras suaves, pueblos tranquilos y buenos puntos para parar a comer.",
    puntos: [
      "Salida desde Ourense con tramo inicial comodo",
      "Paso por la Ribeira Sacra con vistas al canion",
      "Parada en un mirador sobre el Sil",
      "Pueblo intermedio para comida tranquila y paseo corto",
      "Regreso por carretera secundaria con menos trafico",
    ],
    consejos: [
      "Evitar horas punta si pasas por nucleos urbanos",
      "Aprovechar las paradas para hidratarte aunque haga fresco",
      "Llevar el movil con bateria para usar mapas sin depender de cobertura",
    ],
  },
  {
    matchers: ["pirineos", "huesca", "ordesa", "jaca"],
    titulo: "Ruta de montana por el Pirineo aragones",
    descripcion:
      "Una opcion con desnivel, puertos y paisajes muy potentes para una salida en moto con caracter.",
    puntos: [
      "Salida desde Jaca para encarar la zona de montana",
      "Primer puerto con curvas enlazadas y buen asfalto",
      "Parada en un mirador del valle para fotos",
      "Tramo hacia un pueblo de montana con terraza para comer",
      "Regreso por una carretera escenica de ritmo mas relajado",
    ],
    consejos: [
      "Comprobar la meteorologia antes de subir a puertos altos",
      "No apurar combustible en rutas largas de montana",
      "Ajustar el ritmo porque puede haber ciclistas y ganado",
    ],
  },
  {
    matchers: ["andalucia", "ronda", "malaga", "cadiz", "granada", "sierra nevada"],
    titulo: "Ruta de curvas y pueblos blancos por Andalucia",
    descripcion:
      "Ruta muy agradecida para disfrutar de buen tiempo, asfalto entretenido y paradas con encanto.",
    puntos: [
      "Salida desde una ciudad cercana con acceso rapido a la sierra",
      "Primer tramo de curvas amplias para entrar en ritmo",
      "Parada en un pueblo blanco para cafe o desayuno",
      "Mirador o puerto corto con buenas vistas del entorno",
      "Comida en terraza antes de volver por una carretera comarcal",
    ],
    consejos: [
      "Evitar el calor fuerte saliendo pronto por la manana",
      "Usar proteccion solar incluso en trayectos cortos",
      "Revisar frenos si la ruta incluye puertos y descensos largos",
    ],
  },
  {
    matchers: ["costa", "cantabrico", "mediterraneo", "costa brava", "playa"],
    titulo: "Ruta costera con vistas y paradas tranquilas",
    descripcion:
      "Pensada para combinar carreteras entretenidas con miradores, mar y una comida agradable durante el recorrido.",
    puntos: [
      "Salida desde un nucleo urbano cercano a la costa",
      "Primer mirador con parada corta para orientarte",
      "Tramo entre calas o acantilados con paisaje abierto",
      "Pueblo costero recomendado para comer",
      "Vuelta por carretera interior para variar el recorrido",
    ],
    consejos: [
      "Ir con margen si la zona tiene mucho turismo de fin de semana",
      "Ojo con arena o humedad en carreteras cercanas al mar",
      "Asegurar la moto bien en las paradas con suelo irregular",
    ],
  },
];

const defaultRegion = {
  titulo: "Ruta personalizada de fin de semana",
  descripcion:
    "Una propuesta equilibrada con buen ritmo, puntos visuales y tiempo suficiente para disfrutar sin prisas.",
  puntos: [
    "Salida desde tu ciudad con tramo facil para calentar",
    "Zona de curvas enlazadas para la parte mas divertida",
    "Mirador o punto panoramico para descansar",
    "Parada a mitad de ruta para comer",
    "Vuelta por un tramo diferente para cerrar el recorrido",
  ],
  consejos: [
    "Revisar presion de neumaticos antes de salir",
    "Planificar una o dos paradas para no cargar demasiado la jornada",
    "Guardar el recorrido en el movil por si falla la cobertura",
  ],
};

const durationOptions = [
  "medio dia",
  "1 dia",
  "1 dia con paradas largas",
  "fin de semana corto",
];

function pickByHash(items, hash, offset = 0) {
  return items[Math.abs(hash + offset) % items.length];
}

function buildHash(input) {
  return Array.from(input).reduce(
    (accumulator, character) => accumulator + character.charCodeAt(0),
    0
  );
}

function detectRegion(prompt) {
  const normalizedPrompt = prompt.toLowerCase();

  return (
    regionCatalog.find((region) =>
      region.matchers.some((matcher) => normalizedPrompt.includes(matcher))
    ) || defaultRegion
  );
}

function detectDifficulty(prompt) {
  const normalizedPrompt = prompt.toLowerCase();

  if (
    normalizedPrompt.includes("facil") ||
    normalizedPrompt.includes("tranquila") ||
    normalizedPrompt.includes("relajada")
  ) {
    return "facil";
  }

  if (
    normalizedPrompt.includes("tecnica") ||
    normalizedPrompt.includes("deportiva") ||
    normalizedPrompt.includes("exigente")
  ) {
    return "alta";
  }

  return "media";
}

function buildDescription(baseDescription, prompt) {
  const normalizedPrompt = prompt.toLowerCase();
  const tags = [];

  if (normalizedPrompt.includes("curvas")) {
    tags.push("tramos de curvas");
  }

  if (
    normalizedPrompt.includes("mirador") ||
    normalizedPrompt.includes("vistas")
  ) {
    tags.push("miradores recomendables");
  }

  if (
    normalizedPrompt.includes("comer") ||
    normalizedPrompt.includes("restaurante")
  ) {
    tags.push("una parada pensada para comer bien");
  }

  if (normalizedPrompt.includes("fin de semana")) {
    tags.push("ritmo comodo para alargar la experiencia");
  }

  if (tags.length === 0) {
    return baseDescription;
  }

  return `${baseDescription} Incluye ${tags.join(", ")}.`;
}

function pickPoints(region, hash) {
  const count = Math.min(5, region.puntos.length);
  const points = [];

  for (let index = 0; index < count; index += 1) {
    points.push(pickByHash(region.puntos, hash, index));
  }

  return [...new Set(points)];
}

function pickTips(region, difficulty, hash) {
  const difficultyTips = {
    facil:
      "Mantener un ritmo suave y aprovechar las paradas para disfrutar del entorno.",
    media:
      "Entrar en curva con margen y dejar algo de energia para la vuelta.",
    alta:
      "Revisar bien la moto antes de salir y no improvisar si la carretera se complica.",
  };

  const tips = [...region.consejos, difficultyTips[difficulty]];

  return [
    pickByHash(tips, hash, 1),
    pickByHash(tips, hash, 2),
    pickByHash(tips, hash, 3),
  ];
}

export function generateDemoRoute(prompt) {
  const hash = buildHash(prompt);
  const region = detectRegion(prompt);
  const difficulty = detectDifficulty(prompt);

  return {
    titulo: region.titulo,
    descripcion: buildDescription(region.descripcion, prompt),
    duracion: pickByHash(durationOptions, hash),
    dificultad: difficulty,
    puntos: pickPoints(region, hash),
    consejos: pickTips(region, difficulty, hash),
  };
}
