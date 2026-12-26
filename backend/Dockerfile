# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim AS base
WORKDIR /app

# System dependencies required for native modules (better-sqlite3)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 \
    make \
    g++ \
    && rm -rf /var/lib/apt/lists/*

FROM base AS deps
COPY package.json ./
RUN npm install --no-audit --no-fund --legacy-peer-deps

FROM base AS dev
ENV NODE_ENV=development
ENV HOST=0.0.0.0
ENV PORT=1337
COPY --from=deps /app/node_modules ./node_modules
COPY . .
EXPOSE 1337
CMD ["npm", "run", "develop"]

FROM deps AS builder
ENV NODE_ENV=production
COPY . .
RUN npm run build

FROM node:22-bookworm-slim AS prod
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=1337
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/config ./config
COPY --from=builder /app/src ./src
COPY --from=builder /app/public ./public
COPY --from=builder /app/build ./build
RUN mkdir -p /app/.tmp /app/public/uploads
EXPOSE 1337
CMD ["npm", "run", "start"]
