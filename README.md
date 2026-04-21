# ia-rutas

Demo de generador de rutas en moto con experiencia tipo IA, backend en Node.js y frontend web listo para portfolio.

## Que incluye

- interfaz web servida desde `http://localhost:3001`
- generacion de rutas con prompt libre
- modo demo gratuito sin depender de OpenAI
- guardado local en `data/routes.json`
- API REST sencilla para generar y guardar rutas

## Endpoints

- `GET /` muestra la interfaz web
- `GET /health` comprueba que el servidor esta vivo
- `GET /api/routes` lista las rutas guardadas
- `POST /api/routes` guarda una ruta
- `POST /api/routes/generate` genera una ruta estructurada

## Modo demo gratuito

El proyecto viene configurado con `ROUTE_PROVIDER=demo`.

En ese modo:

- no necesitas cuota ni credito de API
- el backend genera rutas localmente a partir del prompt
- puedes ensenarlo en entrevistas o en GitHub sin coste

Si algun dia quieres activar OpenAI real, cambia `ROUTE_PROVIDER=openai` y configura `OPENAI_API_KEY`.

## Como arrancarlo

1. Copia `.env.example` a `.env`
2. Deja `ROUTE_PROVIDER=demo`
3. Ejecuta `npm start`
4. Abre `http://localhost:3001`

## Prompt de ejemplo

`Ruta en moto por Asturias con curvas, miradores y parada para comer`

## Estructura

- `public/` contiene la interfaz web
- `src/` contiene la API y la logica del backend
- `data/routes.json` guarda las rutas persistidas localmente

## Como venderlo en CV

Puedes describirlo asi:

`MVP de generador de rutas en moto con arquitectura full-stack, salida estructurada tipo IA, persistencia local y modo demo listo para portfolio.`

## Subirlo a GitHub

Si todavia no has creado el repo local, puedes hacerlo asi:

```bash
cd /c/Users/Usuario/ia-rutas
git init -b main
git add .
git commit -m "Initial portfolio demo"
```

Despues crea un repositorio vacio en GitHub y conecta el remoto:

```bash
git remote add origin https://github.com/TU_USUARIO/ia-rutas.git
git push -u origin main
```
