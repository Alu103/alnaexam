# Task Manager (Full Stack)

This repository contains a Vite React frontend and an Express + MongoDB backend using session-based authentication.

Quick start (assumes MongoDB is running locally):

Backend:

```
cd backend
copy .env.example .env
npm install
npm run dev
```

Frontend:

```
copy .env.example .env
npm install
npm run dev
```

Notes:
- Backend uses `express-session` + `connect-mongo` for session persistence (no JWT).
- Frontend calls APIs with `axios` and `withCredentials: true` so cookies are sent.
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
