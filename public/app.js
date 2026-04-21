const API_URL = "/api/routes";

const form = document.querySelector("#route-form");
const promptField = document.querySelector("#prompt");
const feedback = document.querySelector("#feedback");
const generateButton = document.querySelector("#generate-btn");
const saveButton = document.querySelector("#save-btn");
const modePill = document.querySelector("#mode-pill");
const emptyState = document.querySelector("#empty-state");
const routeCard = document.querySelector("#route-card");
const savedRoutesContainer = document.querySelector("#saved-routes");
const savedRouteTemplate = document.querySelector("#saved-route-template");
const suggestionChips = document.querySelectorAll(".suggestion-chip");

let currentRoute = null;

function setFeedback(message, isError = false) {
  feedback.textContent = message;
  feedback.style.color = isError ? "#8c1d18" : "";
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function renderList(items) {
  return items.map((item) => `<li>${item}</li>`).join("");
}

function renderRoute(route, mode) {
  currentRoute = route;
  saveButton.disabled = false;
  emptyState.classList.add("hidden");
  routeCard.classList.remove("hidden");
  modePill.textContent = `Modo ${mode}`;

  routeCard.innerHTML = `
    <div class="route-topline">
      <span class="mode-pill">${capitalize(mode)}</span>
    </div>
    <h3 class="route-title">${route.titulo}</h3>
    <p class="route-description">${route.descripcion}</p>

    <div class="route-facts">
      <div class="fact-card">
        <span class="fact-label">Duracion</span>
        <span class="fact-value">${route.duracion}</span>
      </div>
      <div class="fact-card">
        <span class="fact-label">Dificultad</span>
        <span class="fact-value">${capitalize(route.dificultad)}</span>
      </div>
    </div>

    <div class="route-columns">
      <section class="route-list-card">
        <h3>Puntos clave</h3>
        <ul>${renderList(route.puntos)}</ul>
      </section>
      <section class="route-list-card">
        <h3>Consejos</h3>
        <ul>${renderList(route.consejos)}</ul>
      </section>
    </div>
  `;
}

function formatSavedRouteDate(value) {
  const date = new Date(value);

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function renderSavedRoutes(routes) {
  if (!routes.length) {
    savedRoutesContainer.innerHTML = `
      <div class="saved-empty">
        Aun no hay rutas guardadas. Genera una y guardala para completar la demo.
      </div>
    `;
    return;
  }

  savedRoutesContainer.innerHTML = "";

  routes.forEach((route) => {
    const fragment = savedRouteTemplate.content.cloneNode(true);
    fragment.querySelector(".saved-route-title").textContent = route.titulo;
    fragment.querySelector(".saved-route-meta").textContent =
      `${route.duracion} · ${capitalize(route.dificultad)} · ${formatSavedRouteDate(route.createdAt)}`;
    fragment.querySelector(".saved-route-badge").textContent = "Guardada";
    savedRoutesContainer.appendChild(fragment);
  });
}

async function loadSavedRoutes() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    renderSavedRoutes(data.routes || []);
  } catch {
    setFeedback("No se pudieron cargar las rutas guardadas.", true);
  }
}

async function generateRoute(event) {
  event.preventDefault();

  const prompt = promptField.value.trim();

  if (!prompt) {
    setFeedback("Escribe un prompt antes de generar la ruta.", true);
    return;
  }

  generateButton.disabled = true;
  saveButton.disabled = true;
  setFeedback("Generando propuesta de ruta...");

  try {
    const response = await fetch(`${API_URL}/generate`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "No se pudo generar la ruta.");
    }

    renderRoute(data.route, data.mode || "demo");
    setFeedback("Ruta generada. Si te encaja, puedes guardarla.");
  } catch (error) {
    currentRoute = null;
    routeCard.classList.add("hidden");
    emptyState.classList.remove("hidden");
    setFeedback(error.message, true);
  } finally {
    generateButton.disabled = false;
  }
}

async function saveRoute() {
  if (!currentRoute) {
    return;
  }

  saveButton.disabled = true;
  setFeedback("Guardando ruta...");

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(currentRoute),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "No se pudo guardar la ruta.");
    }

    setFeedback("Ruta guardada en el historial local.");
    await loadSavedRoutes();
  } catch (error) {
    setFeedback(error.message, true);
  } finally {
    saveButton.disabled = false;
  }
}

form.addEventListener("submit", generateRoute);
saveButton.addEventListener("click", saveRoute);

suggestionChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    promptField.value = chip.textContent.trim();
    promptField.focus();
  });
});

loadSavedRoutes();
