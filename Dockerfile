FROM golang:1.27 AS go

FROM oven/bun:1.4.5-slim AS bun

FROM node:24-slim AS build

COPY --from=bun /usr/local/bin/bun /usr/local/bin/bun

# Go downloads its modules over HTTPS, and this image has no certificates.
COPY --from=go /etc/ssl/certs/ca-certificates.crt /etc/ssl/certs/
COPY --from=go /usr/local/go /usr/local/go
ENV PATH=$PATH:/usr/local/go/bin

RUN npm install --global pnpm@12.8.1

WORKDIR /app

# The packages stay in the cache until one of these files changes.
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Go keeps the packages that it compiled, so the next build on the same computer compiles only what changed.
RUN --mount=type=cache,target=/root/.cache/go-build pnpm build

FROM gcr.io/distroless/cc-debian12:nonroot

WORKDIR /app
# "actions" is the program in Go. The server starts it.
COPY --from=build /app/out/server /app/out/actions ./
COPY --from=build /app/out/public ./public

EXPOSE 3000
CMD ["./server"]
