import { useEffect, useState } from "react";

const API_URL = "http://localhost:3001/api/routes";

export default function RouteGenerator() {
  const [prompt, setPrompt] = useState("");
  const [route, setRoute] = useState(null);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [mode, setMode] = useState("demo");

  async function loadRoutes() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setSavedRoutes(data.routes);
  }

  useEffect(() => {
    loadRoutes().catch(() => {
      setMessage("No se pudieron cargar las rutas guardadas.");
    });
  }, []);

  async function handleGenerateRoute() {
    setLoading(true);
    setMessage("");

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

      setRoute(data.route);
      setMode(data.mode || "demo");
    } catch (error) {
      setMessage(error.message);
      setRoute(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveRoute() {
    if (!route) {
      return;
    }

    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(route),
    });

    const data = await response.json();

    if (!response.ok) {
      setMessage(data.error || "No se pudo guardar la ruta.");
      return;
    }

    setSavedRoutes((currentRoutes) => [data.route, ...currentRoutes]);
    setMessage("Ruta guardada.");
  }

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h1>Generador de rutas con IA</h1>

      <textarea
        value={prompt}
        onChange={(event) => setPrompt(event.target.value)}
        placeholder="Ej: ruta en moto por Picos de Europa con curvas, miradores y parada para comer."
        rows={5}
        style={{ width: "100%", padding: 12, marginBottom: 12 }}
      />

      <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
        <button onClick={handleGenerateRoute} disabled={loading}>
          {loading ? "Generando..." : "Generar ruta"}
        </button>

        <button onClick={handleSaveRoute} disabled={!route}>
          Guardar ruta
        </button>
      </div>

      {message && <p>{message}</p>}

      <p>
        <strong>Modo actual:</strong> {mode}
      </p>

      {route && (
        <section style={{ marginBottom: 32 }}>
          <h2>{route.titulo}</h2>
          <p>{route.descripcion}</p>
          <p>
            <strong>Duracion:</strong> {route.duracion}
          </p>
          <p>
            <strong>Dificultad:</strong> {route.dificultad}
          </p>

          <h3>Puntos clave</h3>
          <ul>
            {route.puntos.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>

          <h3>Consejos</h3>
          <ul>
            {route.consejos.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2>Rutas guardadas</h2>
        <ul>
          {savedRoutes.map((savedRoute) => (
            <li key={savedRoute.id}>
              <strong>{savedRoute.titulo}</strong> - {savedRoute.duracion}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
