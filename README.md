# BaseDashboard (MERN style)

Run

```bash
# Start API and Vite together
npm run dev

# API only
npm start
```

Environment

Create `.env` in project root (optional):

```
PORT=4000
VITE_API_URL=http://localhost:4000
```

What’s included

- Sign In screen with Google OAuth placeholder (`src/context/AuthContext.jsx`)
- Dashboard with sidebar, stat cards, bar and pie charts
- Multi-step Add Profile modal, persists to API
- Express API with CRUD for profiles and mock stats (`server/index.js`)

Structure

- `server/index.js` – Express API
- `src/context/AuthContext.jsx` – auth state
- `src/pages/SignIn.jsx` – sign-in screen
- `src/pages/Dashboard.jsx` – main dashboard
- `src/api/client.js` – Axios client
