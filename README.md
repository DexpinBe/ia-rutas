# RutaLab

Portfolio project focused on a route-generation experience for motorcycle trips, built as a small full-stack product with a browser UI, a structured backend API, and local persistence.

The project is designed to look and feel like an AI-powered feature, while also being fully usable in a free demo mode without depending on paid API quota.

## What this project is

RutaLab is a mini product concept where a user describes the kind of ride they want and receives a structured route proposal with:

- title
- short description
- estimated duration
- difficulty
- key stops
- practical tips

The app also allows saving generated routes locally, making the experience feel closer to a real MVP than a one-off prompt demo.

## Why this project is valuable

This project demonstrates product thinking and full-stack implementation, not just API consumption.

It shows:

- backend API design with Express
- structured response modeling
- clean separation between controllers, services, routes, and config
- local persistence with JSON storage
- frontend integration with asynchronous state and UI feedback
- graceful fallback design through a free demo mode

## Main features

- Route generation from natural-language prompts
- Clean browser UI served directly by the backend
- Free demo mode with realistic local route generation
- Optional architecture ready for OpenAI integration later
- Route saving and listing from local storage
- Health check endpoint for quick validation

## Tech stack

- Node.js
- Express
- JavaScript ES Modules
- HTML, CSS and vanilla JavaScript for the frontend
- Local JSON persistence
- OpenAI-ready backend structure

## Demo mode

By default, the project runs with:

```env
ROUTE_PROVIDER=demo
```

That means:

- no API quota is required
- no payment is required
- the app is fully usable for interviews, portfolio demos, and GitHub presentation

The backend generates credible route suggestions locally based on the user prompt, so the product flow can be showcased end to end at zero cost.

If needed in the future, the same structure can be switched to real API generation by changing the provider and configuring an API key.

## Product flow

1. The user writes a prompt such as:

   `Ruta en moto por Asturias con curvas, miradores y parada para comer`

2. The frontend sends the prompt to:

   `POST /api/routes/generate`

3. The backend returns a structured route object

4. The user can save the result through:

   `POST /api/routes`

5. Saved routes are listed from:

   `GET /api/routes`

## API endpoints

- `GET /` serves the web interface
- `GET /health` returns a basic status response
- `GET /api/routes` returns saved routes
- `POST /api/routes` stores a generated route
- `POST /api/routes/generate` generates a route proposal

## Project structure

- `public/` frontend files and browser UI
- `src/app.js` Express app configuration
- `src/controllers/` request handling
- `src/routes/` API routing
- `src/services/` route generation and storage logic
- `src/config/` environment configuration
- `data/routes.json` local persistence

## Running locally

1. Clone the repository
2. Create a local environment file:

```bash
cp .env.example .env
```

3. Keep demo mode enabled in `.env`:

```env
ROUTE_PROVIDER=demo
PORT=3001
```

4. Start the app:

```bash
npm install
npm start
```

5. Open:

```text
http://localhost:3001
```

## Example prompt

```text
Ruta en moto por Pirineos para un fin de semana, con curvas, pueblos bonitos y comida de montaña.
```

## Engineering decisions

- The app uses a service layer so route generation can evolve independently from request handling.
- Demo mode avoids coupling the portfolio value of the project to third-party billing.
- Responses are kept structured to mirror how a real AI-backed product feature would work.
- Persistence is intentionally simple, which keeps the project easy to run while still demonstrating end-to-end functionality.

## Possible next steps

- Add route images or map previews
- Add filters by duration or difficulty
- Persist data in a database instead of JSON
- Add authentication for personal saved routes
- Enable real OpenAI generation behind the same API contract

## CV-ready summary

You can describe this project like this:

> Built a portfolio-ready full-stack route generator with Node.js and Express, featuring structured route generation, local persistence, and a polished browser UI, with an architecture prepared for real AI integration.

## Repository note

This project is intentionally demo-friendly: it is designed to be run, reviewed, and understood quickly by recruiters, collaborators, or interviewers without any paid infrastructure.
