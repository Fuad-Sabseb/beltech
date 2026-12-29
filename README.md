# BelTech Website FS

Full-stack scaffold for the BelTech website using Next.js (App Router, TypeScript, Tailwind CSS) and Express (TypeScript).

## Structure

```text
.
├── client/     # Next.js frontend (src/app, components, data, lib)
├── server/     # Express backend (src/routes, controllers, middleware, prisma)
├── docs/       # Roadmap and design references
└── AGENTS.md   # Workspace rules
```

## Environment Variables

Copy the example files and fill in values locally (never commit `.env` files):

- `client/.env.example` → `client/.env.local`
- `server/.env.example` → `server/.env`

## Scripts

Run from the repository root:

```bash
npm run dev     # Start client (port 3000) and server (PORT or 4000) concurrently
npm run build   # Build both client and server
npm run start   # Start both built apps concurrently
npm run lint    # Run ESLint in both client and server
```

Or run individually inside `client/` or `server/` with `npm run dev`, `npm run build`, `npm run start`, or `npm run lint`.

## Current Endpoints

- Frontend placeholder: `http://localhost:3000/`
- Server health check: `http://localhost:4000/api/health` (uses `process.env.PORT` with fallback `4000`)
