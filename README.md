🌐 **Language / Idioma:** **English** | [Português (PT-BR)](README.pt-BR.md)

# ⚖️ Blog da Micha — Law Firm Blog & Institutional Website

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Strapi](https://img.shields.io/badge/Strapi-5-4945FF?style=for-the-badge&logo=strapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-better--sqlite3-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-API-E10098?style=for-the-badge&logo=graphql&logoColor=white)
![Styled Components](https://img.shields.io/badge/Styled_Components-6-DB7093?style=for-the-badge&logo=styledcomponents&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-30-C21325?style=for-the-badge&logo=jest&logoColor=white)
![Storybook](https://img.shields.io/badge/Storybook-11-FF4785?style=for-the-badge&logo=storybook&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**Monorepo for a law firm institutional website and blog — combining a Next.js 16 frontend with a Strapi 5 + SQLite headless CMS, GraphQL API, and Docker Compose workflow.**

[Environment Template (`.env.example`)](.env.example) • [Backend Env (`backend/.env.example`)](backend/.env.example) • [Frontend Env (`frontend/.env.example`)](frontend/.env.example)

</div>

---

## 📋 Table of Contents

- [1. Overview](#-1-overview)
- [2. System Architecture](#-2-system-architecture)
- [3. Pages & Routes](#-3-pages--routes)
- [4. Monorepo Structure](#-4-monorepo-structure)
- [5. Getting Started (Docker & Node 22)](#-5-getting-started-docker--node-22)
- [6. Interactive Launcher (`00-iniciar.sh`)](#-6-interactive-launcher-00-iniciarsh)
- [7. Root Scripts](#-7-root-scripts)
- [8. Testing, Lint & Quality](#-8-testing-lint--quality)
- [9. Environment Variables](#-9-environment-variables)

---

## 🎯 1. Overview

**Blog da Micha** is a law firm institutional site and legal blog designed to publish articles, highlight practice specialties, present the office history and team, and offer a contact form with SMTP email delivery.

Originally built with legacy libraries and a separate CMS repository, the project is now unified as a modern **monorepo** running on **Node 22**:

- **`frontend/`**: Modernized web app powered by **Next.js 16**, **React 19**, **TypeScript 6**, **Styled Components 6**, **Bootstrap 5**, **React Bootstrap 2**, **Jest 30**, **Storybook 11**, and **ESLint 9**.
- **`backend/`**: Integrated **Strapi 5.68** headless CMS backed by **SQLite (`better-sqlite3`)**, **GraphQL**, **Users & Permissions** (automatic public read access on bootstrap), and optional **Cloudinary** upload provider.

---

## 🏛️ 2. System Architecture

```mermaid
flowchart LR
    User["Reader / Client (Browser)"] --> Next["Next.js 16 Frontend (frontend/)"]
    Next -->|"GraphQL /graphql"| Strapi["Strapi 5 CMS (backend/)"]
    Next -->|"POST /api/contact"| SMTP["SMTP Mail Server"]
    Strapi --> DB[("SQLite (better-sqlite3)")]
    Strapi --> Uploads["Media Uploads (Local / Cloudinary)"]
    Strapi --> Admin["Strapi Admin Panel"]
```

---

## 🧭 3. Pages & Routes

| Module | Route | Description |
| :--- | :--- | :--- |
| **🏠 Home** | `/` | Hero carousel, practice specialties modals, and latest posts |
| **ℹ️ About** | `/sobre` | Institutional overview, mission, cover image, and office contacts |
| **👥 Team** | `/equipe` | Team presentation page |
| **📰 Blog / Posts** | `/posts` | Paginated post listing with sidebar filters |
| **📄 Post Article** | `/post/[slug]` | Full article view with metadata, tags, and table of contents |
| **🗂️ Categories** | `/category/[slug]` | Posts filtered by category |
| **✍️ Authors** | `/author/[slug]` | Posts filtered by author |
| **🏷️ Tags** | `/tag/[slug]` | Posts filtered by tag |
| **📞 Contact** | `/contato` | Contact form and WhatsApp links |
| **✉️ Contact API** | `/api/contact` | Next.js API route powered by Nodemailer (SMTP via env vars) |

---

## 📂 4. Monorepo Structure

```text
blog-micha/
├── frontend/                   # Next.js 16 + React 19 + TypeScript 6 application
│   ├── src/
│   │   ├── api/                # GraphQL request loaders & mock JSON fixtures
│   │   ├── components/         # Reusable UI components, tests & stories
│   │   ├── config/             # Frontend configuration (SSR/browser GraphQL URLs)
│   │   ├── graphql/            # Strapi 5 GraphQL fragments & queries
│   │   ├── pages/              # Next.js Pages Router routes & /api/contact
│   │   ├── styles/             # Global styles & theme
│   │   ├── templates/          # Page templates, tests & stories
│   │   └── utils/              # Formatting, excerpt, headings & RouterMock helpers
│   ├── .storybook/             # Storybook 11 configuration
│   ├── .env.example            # Frontend & SMTP env template
│   ├── .dockerignore
│   ├── Dockerfile              # Multi-stage Dockerfile (dev & prod)
│   └── package.json
│
├── backend/                    # Strapi 5.68 + SQLite + GraphQL CMS
│   ├── config/                 # Strapi 5 server, admin, database, middlewares & plugins
│   ├── src/
│   │   ├── api/                # 7 content types (base, home, about, post, author, category, tag)
│   │   ├── components/         # 9 reusable Strapi components (menu, layout, home)
│   │   └── index.js            # Bootstrap hook (grants public read permissions)
│   ├── tests/
│   │   └── schema.test.js      # Schema & relation validation tests (node:test)
│   ├── public/uploads/         # Local media upload directory
│   ├── .env.example            # Backend env & secrets template
│   ├── .dockerignore
│   ├── Dockerfile              # Multi-stage Dockerfile (dev & prod)
│   └── package.json
│
├── .husky/                     # Git hooks
├── .nvmrc                      # Node.js 22
├── .env.example                # Root Docker Compose ports & URLs template
├── 00-iniciar.sh               # Interactive Docker CLI (dev, prod, build, tests, logs)
├── docker-compose.yml          # Compose profiles (dev, frontend, backend, storybook, prod)
├── README.md                   # English documentation
├── README.pt-BR.md             # Portuguese documentation
└── package.json                # Root shortcut scripts for frontend & backend
```

---

## 🚀 5. Getting Started (Docker & Node 22)

### Option A — Docker Compose (Recommended)

Run the interactive launcher from the project root:

```bash
./00-iniciar.sh
```

Or run a specific command directly:

```bash
./00-iniciar.sh dev        # Start Strapi 5 + Next.js 16 in development mode
./00-iniciar.sh storybook  # Start Storybook 11 on port 6006
./00-iniciar.sh prod       # Build and start production containers
```

On first run, `00-iniciar.sh` automatically creates `.env` (root) and `backend/.env` with freshly generated random Strapi secrets (`chmod 600`).

Default URLs:

- **Frontend (Next.js 16):** http://localhost:3000
- **Strapi Admin:** http://localhost:1337/admin
- **GraphQL API:** http://localhost:1337/graphql
- **Storybook 11:** http://localhost:6006

### Option B — Local Node.js (`>= 22`)

```bash
# 1. Install dependencies
npm --prefix frontend install --legacy-peer-deps
npm --prefix backend install --legacy-peer-deps

# 2. Configure environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# 3. Start backend and frontend in separate terminals
npm run dev:backend
npm run dev:frontend
```

> **Note:** Replace placeholder secret keys in `backend/.env` before deploying to production.

---

## 🖥️ 6. Interactive Launcher (`00-iniciar.sh`)

| Command | Description |
| :--- | :--- |
| `./00-iniciar.sh` | Opens the interactive menu |
| `./00-iniciar.sh dev` | Starts `backend` + `frontend` in dev mode (Docker) |
| `./00-iniciar.sh backend` | Starts only Strapi 5 + SQLite (Docker) |
| `./00-iniciar.sh frontend` | Starts only Next.js 16 (Docker) |
| `./00-iniciar.sh storybook` | Starts Storybook 11 (Docker) |
| `./00-iniciar.sh prod` | Builds and starts production containers (Docker) |
| `./00-iniciar.sh status` | Shows container status |
| `./00-iniciar.sh logs [svc]` | Follows container logs (optional service name) |
| `./00-iniciar.sh stop` | Stops running containers |
| `./00-iniciar.sh down` | Removes containers and network (preserves volumes) |
| `./00-iniciar.sh clean` | Removes containers, network, and volumes (including SQLite DB) |
| `./00-iniciar.sh lint` | Runs ESLint locally (frontend + backend) |
| `./00-iniciar.sh typecheck` | Runs TypeScript check locally (frontend) |
| `./00-iniciar.sh test` | Runs local tests (frontend + backend) |

---

## 📦 7. Root Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev:frontend` | Starts Next.js 16 dev server |
| `npm run dev:backend` | Starts Strapi 5 dev server |
| `npm run build` | Builds both frontend and backend |
| `npm run lint` | Runs ESLint with `--max-warnings=0` on both apps |
| `npm run typecheck` | Runs `tsc --noEmit` on the frontend |
| `npm run test` | Runs Jest (frontend) and `node --test` (backend) |
| `npm run storybook:frontend` | Starts Storybook 11 on port `6006` |

---

## ✅ 8. Testing, Lint & Quality

- **Frontend tests:** Jest 30 + React Testing Library + `jest-styled-components` (`37/37` suites, `114/114` tests)
- **Backend tests:** Node.js built-in test runner (`node:test`) validating Strapi 5 schemas and relations (`3/3` tests)
- **Linting:** ESLint 9 flat config with Prettier 3 (`--max-warnings=0`)
- **Typechecking:** TypeScript 6 (`tsc --noEmit`)

---

## 🔐 9. Environment Variables

| File | Key Variables |
| :--- | :--- |
| `.env` (root) | `FRONTEND_PORT`, `BACKEND_PORT`, `STORYBOOK_PORT`, `NEXT_PUBLIC_STRAPI_URL`, `NEXT_PUBLIC_GRAPHQL_URL`, `DOCKER_GRAPHQL_URL` |
| `backend/.env` | `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY`, `DATABASE_FILENAME`, optional `CLOUDINARY_*` |
| `frontend/.env.local` | `NEXT_PUBLIC_STRAPI_URL`, `NEXT_PUBLIC_GRAPHQL_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL_TO` |
