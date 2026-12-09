# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Task management API

Start the REST API with `npm run start:api`. It listens on `http://localhost:3001` by default; set the `PORT` environment variable to use another port. CORS is enabled for localhost origins.

Tasks are stored in the repository-root `data.json` file. The API provides:

- `GET /api/tasks` and `GET /api/tasks/:id`
- `POST /api/tasks` with `title`, `description`, `dueDate`, and `priority` string fields; optional boolean `completed` defaults to `false`
- `PUT /api/tasks/:id` with the same required fields; optional boolean `completed` preserves its current value when omitted
- `PATCH /api/tasks/:id` with a boolean `completed` field
- `DELETE /api/tasks/:id`
