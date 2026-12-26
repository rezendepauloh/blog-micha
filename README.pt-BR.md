🌐 **Language / Idioma:** [English](README.md) | **Português (PT-BR)**

# ⚖️ Blog da Micha — Site Institucional e Blog de Advocacia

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

**Monorepo de site institucional e blog de escritório de advocacia — combinando frontend Next.js 16 com CMS headless Strapi 5 + SQLite, API GraphQL e ambiente Docker Compose.**

[Template de Ambiente (`.env.example`)](.env.example) • [Env do Backend (`backend/.env.example`)](backend/.env.example) • [Env do Frontend (`frontend/.env.example`)](frontend/.env.example)

</div>

---

## 📋 Sumário

- [1. Visão Geral](#-1-visão-geral)
- [2. Arquitetura do Sistema](#-2-arquitetura-do-sistema)
- [3. Páginas e Rotas](#-3-páginas-e-rotas)
- [4. Estrutura do Monorepo](#-4-estrutura-do-monorepo)
- [5. Como Executar (Docker & Node 22)](#-5-como-executar-docker--node-22)
- [6. Launcher Interativo (`00-iniciar.sh`)](#-6-launcher-interativo-00-iniciarsh)
- [7. Scripts da Raiz](#-7-scripts-da-raiz)
- [8. Testes, Lint e Qualidade](#-8-testes-lint--qualidade)
- [9. Variáveis de Ambiente](#-9-variáveis-de-ambiente)

---

## 🎯 1. Visão Geral

O **Blog da Micha** é um site institucional e blog jurídico criado para publicar artigos, apresentar áreas de atuação em modais, exibir a história e a equipe do escritório e disponibilizar formulário de contato com envio por SMTP.

Originalmente construído com bibliotecas antigas e CMS em repositório separado, o projeto agora está unificado como um **monorepo** moderno em **Node 22**:

- **`frontend/`**: aplicação web modernizada com **Next.js 16**, **React 19**, **TypeScript 6**, **Styled Components 6**, **Bootstrap 5**, **React Bootstrap 2**, **Jest 30**, **Storybook 11** e **ESLint 9**.
- **`backend/`**: CMS headless **Strapi 5.68** integrado com **SQLite (`better-sqlite3`)**, **GraphQL**, **Users & Permissions** (permissões públicas de leitura liberadas automaticamente no bootstrap) e suporte opcional ao **Cloudinary**.

---

## 🏛️ 2. Arquitetura do Sistema

```mermaid
flowchart LR
    User["Leitor / Cliente (Navegador)"] --> Next["Frontend Next.js 16 (frontend/)"]
    Next -->|"GraphQL /graphql"| Strapi["CMS Strapi 5 (backend/)"]
    Next -->|"POST /api/contact"| SMTP["Servidor de E-mail SMTP"]
    Strapi --> DB[("SQLite (better-sqlite3)")]
    Strapi --> Uploads["Uploads de Mídia (Local / Cloudinary)"]
    Strapi --> Admin["Painel Admin Strapi"]
```

---

## 🧭 3. Páginas e Rotas

| Módulo | Rota | Descrição |
| :--- | :--- | :--- |
| **🏠 Home** | `/` | Carrossel inicial, modais de áreas de atuação e últimos posts |
| **ℹ️ Sobre** | `/sobre` | História do escritório, imagem de capa e canais de contato |
| **👥 Equipe** | `/equipe` | Página de apresentação da equipe |
| **📰 Publicações** | `/posts` | Lista paginada de artigos com filtros na barra lateral |
| **📄 Artigo** | `/post/[slug]` | Visualização completa com metadados, tags e sumário |
| **🗂️ Categorias** | `/category/[slug]` | Publicações filtradas por categoria |
| **✍️ Autores** | `/author/[slug]` | Publicações filtradas por autor |
| **🏷️ Tags** | `/tag/[slug]` | Publicações filtradas por tag |
| **📞 Contato** | `/contato` | Formulário de contato e links para WhatsApp |
| **✉️ API de Contato** | `/api/contact` | Rota Next.js com Nodemailer (SMTP via variáveis de ambiente) |

---

## 📂 4. Estrutura do Monorepo

```text
blog-micha/
├── frontend/                   # Aplicação Next.js 16 + React 19 + TypeScript 6
│   ├── src/
│   │   ├── api/                # Funções de consulta GraphQL e JSONs de mock
│   │   ├── components/         # Componentes reutilizáveis, testes e stories
│   │   ├── config/             # Configuração do frontend (URLs GraphQL SSR/browser)
│   │   ├── graphql/            # Fragments e queries GraphQL (Strapi 5)
│   │   ├── pages/              # Rotas Next.js (Pages Router) e /api/contact
│   │   ├── styles/             # Estilos globais e tema
│   │   ├── templates/          # Templates de página, testes e stories
│   │   └── utils/              # Helpers de formatação, resumo, headings e RouterMock
│   ├── .storybook/             # Configuração do Storybook 11
│   ├── .env.example            # Template de variáveis do frontend e SMTP
│   ├── .dockerignore
│   ├── Dockerfile              # Dockerfile multi-stage (dev e prod)
│   └── package.json
│
├── backend/                    # CMS Strapi 5.68 + SQLite + GraphQL
│   ├── config/                 # Configurações Strapi 5 (server, admin, db, middlewares, plugins)
│   ├── src/
│   │   ├── api/                # 7 content types (base, home, about, post, author, category, tag)
│   │   ├── components/         # 9 components reutilizáveis (menu, layout, home)
│   │   └── index.js            # Bootstrap (configura permissões públicas de leitura)
│   ├── tests/
│   │   └── schema.test.js      # Testes de schema e relações (node:test)
│   ├── public/uploads/         # Diretório local de uploads
│   ├── .env.example            # Template de variáveis e segredos do Strapi
│   ├── .dockerignore
│   ├── Dockerfile              # Dockerfile multi-stage (dev e prod)
│   └── package.json
│
├── .husky/                     # Hooks Git
├── .nvmrc                      # Node.js 22
├── .env.example                # Template de portas e URLs do Docker Compose na raiz
├── 00-iniciar.sh               # CLI interativa Docker (dev, prod, build, testes, logs)
├── docker-compose.yml          # Profiles Docker Compose (dev, frontend, backend, storybook, prod)
├── README.md                   # Documentação em inglês
├── README.pt-BR.md             # Documentação em português
└── package.json                # Scripts atalho na raiz para frontend e backend
```

---

## 🚀 5. Como Executar (Docker & Node 22)

### Opção A — Docker Compose (Recomendado)

Execute o launcher interativo na raiz do projeto:

```bash
./00-iniciar.sh
```

Ou passe o comando desejado diretamente:

```bash
./00-iniciar.sh dev        # Sobe Strapi 5 + Next.js 16 em desenvolvimento
./00-iniciar.sh storybook  # Sobe Storybook 11 na porta 6006
./00-iniciar.sh prod       # Faz build e sobe containers de produção
```

Na primeira execução, o `00-iniciar.sh` cria automaticamente o `.env` na raiz e o `backend/.env` com segredos aleatórios do Strapi (`chmod 600`).

URLs padrão:

- **Frontend (Next.js 16):** http://localhost:3000
- **Painel Admin Strapi:** http://localhost:1337/admin
- **Endpoint GraphQL:** http://localhost:1337/graphql
- **Storybook 11:** http://localhost:6006

### Opção B — Node.js local (`>= 22`)

```bash
# 1. Instalar dependências
npm --prefix frontend install --legacy-peer-deps
npm --prefix backend install --legacy-peer-deps

# 2. Configurar variáveis de ambiente
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local

# 3. Iniciar backend e frontend em terminais separados
npm run dev:backend
npm run dev:frontend
```

> **Observação:** substitua os segredos de exemplo no `backend/.env` antes de usar em produção.

---

## 🖥️ 6. Launcher Interativo (`00-iniciar.sh`)

| Comando | Descrição |
| :--- | :--- |
| `./00-iniciar.sh` | Abre o menu interativo |
| `./00-iniciar.sh dev` | Sobe `backend` + `frontend` em desenvolvimento (Docker) |
| `./00-iniciar.sh backend` | Sobe apenas o Strapi 5 + SQLite (Docker) |
| `./00-iniciar.sh frontend` | Sobe apenas o Next.js 16 (Docker) |
| `./00-iniciar.sh storybook` | Sobe o Storybook 11 (Docker) |
| `./00-iniciar.sh prod` | Faz build e sobe containers de produção (Docker) |
| `./00-iniciar.sh status` | Exibe status dos containers |
| `./00-iniciar.sh logs [svc]` | Acompanha logs em tempo real (serviço opcional) |
| `./00-iniciar.sh stop` | Para os containers em execução |
| `./00-iniciar.sh down` | Remove containers e rede (mantém volumes) |
| `./00-iniciar.sh clean` | Remove containers, rede e volumes (incluindo banco SQLite) |
| `./00-iniciar.sh lint` | Roda ESLint local (frontend + backend) |
| `./00-iniciar.sh typecheck` | Roda verificação TypeScript local (frontend) |
| `./00-iniciar.sh test` | Roda testes locais (frontend + backend) |

---

## 📦 7. Scripts da Raiz

| Script | Descrição |
| :--- | :--- |
| `npm run dev:frontend` | Inicia servidor de desenvolvimento Next.js 16 |
| `npm run dev:backend` | Inicia servidor de desenvolvimento Strapi 5 |
| `npm run build` | Executa build de frontend e backend |
| `npm run lint` | Roda ESLint com `--max-warnings=0` em ambos os projetos |
| `npm run typecheck` | Roda `tsc --noEmit` no frontend |
| `npm run test` | Roda Jest (frontend) e `node --test` (backend) |
| `npm run storybook:frontend` | Inicia o Storybook 11 na porta `6006` |

---

## ✅ 8. Testes, Lint e Qualidade

- **Testes do frontend:** Jest 30 + React Testing Library + `jest-styled-components` (`37/37` suites, `114/114` testes)
- **Testes do backend:** runner nativo do Node.js (`node:test`) validando schemas e relações do Strapi 5 (`3/3` testes)
- **Lint:** ESLint 9 (flat config) com Prettier 3 (`--max-warnings=0`)
- **Tipagem:** TypeScript 6 (`tsc --noEmit`)

---

## 🔐 9. Variáveis de Ambiente

| Arquivo | Principais Variáveis |
| :--- | :--- |
| `.env` (raiz) | `FRONTEND_PORT`, `BACKEND_PORT`, `STORYBOOK_PORT`, `NEXT_PUBLIC_STRAPI_URL`, `NEXT_PUBLIC_GRAPHQL_URL`, `DOCKER_GRAPHQL_URL` |
| `backend/.env` | `APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, `ENCRYPTION_KEY`, `DATABASE_FILENAME`, opcional `CLOUDINARY_*` |
| `frontend/.env.local` | `NEXT_PUBLIC_STRAPI_URL`, `NEXT_PUBLIC_GRAPHQL_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_EMAIL_TO` |
