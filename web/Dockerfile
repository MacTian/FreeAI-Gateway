# Build the web client and server in one reproducible image.
FROM node:20-alpine AS client-builder
WORKDIR /app/client
COPY web/client/package*.json ./
RUN npm install --legacy-peer-deps
COPY web/client/ ./
RUN npm run build

FROM node:20-alpine AS server-builder
WORKDIR /app/server
COPY web/server/package*.json ./
RUN npm install --legacy-peer-deps
COPY web/server/ ./

FROM node:20-alpine
WORKDIR /app
RUN apk add --no-cache curl

COPY --from=server-builder /app/server ./server
COPY --from=client-builder /app/client/dist ./client/dist
COPY sha3_wasm_bg.7b9ca65ddd.wasm ./server/

EXPOSE 3000

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

WORKDIR /app/server
CMD ["node_modules/.bin/tsx", "index.ts"]
