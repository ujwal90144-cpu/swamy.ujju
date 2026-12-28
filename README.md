# Matam Eranna Swamy — Full Stack Developer Portfolio

Full-stack portfolio repository organized cleanly into `frontend/` (React + Vite + Tailwind CSS + Framer Motion) and `backend/` (Node.js + Express.js REST API).

## Project Structure

```text
.
├── frontend/                  # React + Vite + Tailwind CSS portfolio app
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── resume.pdf         # Resume PDF served at /resume.pdf
│   │   └── profile.jpg        # Add your professional photo here
│   └── src/
│       ├── data/portfolioData.js
│       └── components/
└── backend/                   # Node.js + Express.js REST API
    ├── routes/contactRoutes.js
    ├── server.js
    └── .env.example
```

## Running Locally

### 1. Start the Backend API (`http://localhost:5000`)

```powershell
cd backend
npm install
npm run dev
```

### 2. Start the Frontend App (`http://localhost:5173`)

```powershell
cd frontend
npm install
npm run dev
```

> Vite proxies `/api/*` requests to `http://localhost:5000` in development. If the frontend is deployed standalone without the backend, the contact form gracefully falls back to `mailto:ujwal90144@gmail.com`.

## Where to Replace Personal Assets & Links

1. **Photo:** Place your portrait at `frontend/public/profile.jpg`
2. **GitHub URL:** `REPLACEABLE_ASSETS.githubUrl` in `frontend/src/data/portfolioData.js`
3. **LinkedIn URL:** `REPLACEABLE_ASSETS.linkedinUrl` in `frontend/src/data/portfolioData.js`
4. **Resume PDF:** `frontend/public/resume.pdf`
5. **Project Links:** `PROJECTS[0]` & `PROJECTS[1]` (`liveUrl`, `githubUrl`) in `frontend/src/data/portfolioData.js`
