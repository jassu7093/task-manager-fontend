# Task Manager Frontend
# Task Manager Frontend

This React frontend connects to the task manager backend through the API routes below.

## Run locally
## Run locally

1. Copy `.env.example` to `.env`. Leave `VITE_API_URL` empty during local development to use the Vite proxy.
2. Install dependencies with `npm install`.
3. Start the frontend with `npm run dev`.

During development, `/api` is proxied to `http://localhost:8080` by Vite. For a deployed frontend, set `VITE_API_URL` to the full backend API URL and configure backend CORS.

Routes:

- `/login` calls `POST /auth/login`.
- `/register` calls `POST /auth/register`.
- `/dashboard` shows the authenticated dashboard.
- `/dashboard/tasks` calls `GET /tasks`, with server-side `keyword`, `status`, and `priority` filters.

The returned `token` or `accessToken` is stored in local storage and sent as a Bearer token on task requests. The backend must allow the frontend origin through CORS.

Supported task calls include `POST /tasks`, `GET /tasks/{id}`, `PUT /tasks/{id}`, and `DELETE /tasks/{id}`.

## Production deployment

1. Set `VITE_API_URL` to the complete backend API base URL, including `/api` when that is part of the backend route (for example, `https://api.example.com/api`). Vite embeds this value during the build, so configure it before building.
2. Run `npm ci` and `npm run build` in CI or your deployment environment.
3. Publish the generated `dist` directory with any static hosting provider.
4. Configure the backend CORS allowlist for the deployed frontend origin.
5. Configure the host to serve `index.html` for unknown routes (SPA fallback), so direct visits to `/login`, `/register`, and `/dashboard/tasks` work after deployment.

The production build can be checked locally with `npm run preview`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
