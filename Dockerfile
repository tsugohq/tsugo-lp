FROM oven/bun:1.4.5-slim AS bun

FROM node:24-slim AS build

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

RUN npm install --global pnpm@12.8.1

WORKDIR /app

# The packages stay in the cache until one of these files changes.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY templates ./templates
RUN pnpm install --frozen-lockfile --filter .

COPY . .
RUN pnpm build

FROM gcr.io/distroless/cc-debian12:nonroot

WORKDIR /app
COPY --from=build /app/out/server ./
COPY --from=build /app/out/public ./public

EXPOSE 3000
CMD ["./server"]
