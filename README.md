# Blog da Micha

Monorepo for **Blog da Micha** (a law firm blog and institutional website) featuring a **Next.js 16** frontend and an integrated **Strapi 5 + SQLite + GraphQL** headless CMS backend.

## Architecture

```text
blog-micha/
├── frontend/   # Next.js 16, React 19, TypeScript 6, styled-components 6, Bootstrap 5, Storybook 11, Jest 30
├── backend/    # Strapi 5, SQLite (better-sqlite3), GraphQL plugin
└── package.json
```

## Requirements

- Node.js `>= 22`
- npm `>= 10`

## Getting Started

1. **Install dependencies**

   ```bash
   npm --prefix frontend install
   npm --prefix backend install
   ```

2. **Configure environment variables**

   ```bash
   cp backend/.env.example backend/.env
   cp frontend/.env.example frontend/.env.local
   ```

   Update the secret keys in `backend/.env` before running in production.

3. **Run the backend (Strapi 5 + SQLite + GraphQL)**

   ```bash
   npm run dev:backend
   ```

   Strapi admin runs at `http://localhost:1337/admin` and GraphQL at `http://localhost:1337/graphql`.
   On first bootstrap, public read permissions for `base`, `home`, `about`, `post`, `author`, `category`, and `tag` are automatically configured.

4. **Run the frontend (Next.js 16)**

   ```bash
   npm run dev:frontend
   ```

   The site runs at `http://localhost:3000`.

## Scripts

- `npm run dev:frontend` / `npm run dev:backend` — Start dev servers
- `npm run build` — Build frontend and backend
- `npm run lint` — Run ESLint across frontend and backend
- `npm run typecheck` — Run TypeScript typechecking on the frontend
- `npm test` — Run Jest (frontend) and Node test runner (backend)
- `npm run storybook:frontend` — Start Storybook 11 on port `6006`
