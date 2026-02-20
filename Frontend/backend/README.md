# Task Manager Backend

Run the backend server:

1. Copy `.env.example` to `.env` and set `MONGO_URI` and `SESSION_SECRET`.
2. Install dependencies: `npm install`
3. Start: `npm run dev` (requires `nodemon`) or `npm start`

The server exposes:
- `POST /api/auth/register` {name,email,password,confirmPassword}
- `POST /api/auth/login` {email,password}
- `POST /api/auth/logout`
- `GET /api/tasks` (protected)
- `POST /api/tasks` (protected)
- `PUT /api/tasks/:id` (protected)
- `DELETE /api/tasks/:id` (protected)

Sessions are used (express-session + connect-mongo). CORS configured to allow frontend origin.
