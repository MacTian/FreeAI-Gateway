# FreeAI-Gateway

<p align="center">
  <img src="logo.svg" alt="FreeAI-Gateway Logo" width="128" height="128">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Release-v1.1.4--web-cyan?style=flat-square&logo=github" alt="Release">
  <img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square" alt="License">
  <br>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React"></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"></a>
  <a href="https://expressjs.com/"><img src="https://img.shields.io/badge/Express-4-000000?style=flat-square&logo=express&logoColor=white" alt="Express"></a>
  <img src="https://img.shields.io/badge/Platform-Linux%20%7C%20macOS%20%7C%20Windows-lightgrey?style=flat-square" alt="Platform">
</p>

<p align="center">
  <strong>English</strong> | <a href="README_CN.md">中文</a>
</p>

<p align="center">
  <strong>Web edition of <a href="https://github.com/xiaoY233/Chat2API">Chat2API</a> — no Electron, deploy and run anywhere</strong>
</p>

<p align="center">
  <img src="docs/screenshots/preview.png" alt="FreeAI-Gateway dashboard" width="100%">
</p>

---

## What is this?

FreeAI-Gateway turns the official web UIs of major AI chat services into standard **OpenAI-compatible** and **Anthropic-compatible** APIs. Any client that speaks those protocols — Cherry Studio, Cline, Kilo Code, Roo Code, Claude Code, or your own script — can use these providers without paying for their commercial API.

Supported providers: **DeepSeek, GLM (Zhipu), Kimi, MiniMax, Qwen (Tongyi), Z.ai, Perplexity**.

This repository is the **Web Edition**: the original Electron desktop app has been turned into a plain Node.js HTTP service with a browser UI, so it can be deployed on a server or container and used remotely.

---

## Upstream project

This project is a fork of **[xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API)** by **xiaoY233**.

The upstream project is an Electron desktop application that reverse-engineers the official web UIs of DeepSeek, GLM, Kimi, MiniMax, Qwen and Z.ai into an OpenAI-compatible API. Many thanks to the original author for the excellent work.

---

## What's different in this fork

### 🚀 Architecture: desktop → web service

| | Upstream (Electron) | This edition (Web) |
|---|---|---|
| Runtime | Desktop client | HTTP service, opened in a browser |
| Deployment | Download an installer | `npm start`, or deploy to a server |
| Cross-platform | Needs a separate installer per OS | Any machine with Node.js |
| Resource usage | Heavy Electron process | Plain Node.js, lightweight |
| Remote access | ❌ Local only | ✅ Reachable over the network |

### 🎨 UI rewrite: Liquid Glass

- **Liquid Glass design language** — dark frosted-glass cards, `backdrop-blur`, subtle glowing borders, a unified cyan accent
- **Dashboard** — live stat cards, real-data line charts (total / success / failed), provider status grid
- **Providers** — glass row layout for accounts, status badges, capability tags (text / multimodal / image / deep reasoning)
- **Logs** — trend chart card + glass table with full request details
- **API keys** — stat cards + glass table + security hints
- **Settings** — tabbed layout, rounded glass cards, consistent color system
- **Global dialogs** — rounded glass style with unified buttons

### 📊 Real data visualization

- Trend charts on the dashboard and logs page are backed by real data (`/api/logs/trend`)
- The upstream charts were static placeholders; these reflect live request volume
- Three series (total, success, failed) with hover values

### 🔧 Fixes and enhancements

- **GLM** — return image URLs correctly in non-streaming mode; delete the conversation after each request
- **Qwen** — fix empty responses caused by the second `handleStream` argument; de-duplicate `tool_calls` in non-streaming mode
- **MiniMax** — adapt to the new API format (standard OpenAI SSE); separate `uuid` and `user_id`
- **Kimi / DeepSeek / Qwen / Perplexity** — clean up conversations after each request
- **DeepSeek** — fix Challenge failures caused by changed WASM export names
- **Z.ai** — complete adapter with model mapping and trimmed `features`
- **Tool calls** — fix duplicate emits when `[function_calls]` is split across stream chunks
- **Single-port architecture** — one port for frontend and backend, dev port controlled by `.env`, no hardcoding
- **Account status** — credentials are re-validated automatically after an update
- 🆕 **Agent multi-turn tool calling** — full Anthropic ↔ OpenAI conversion (`tool_use` ↔ `tool_calls`, `tool_result` ↔ `role: tool`), so agent clients such as Claude Code can run multi-turn tools in one session
- 🆕 **Anthropic `tools` passthrough** — `tools` (`input_schema` → `parameters`) and `tool_choice` are translated correctly
- 🆕 **Streaming `tool_use`** — `content_block_start` / `content_block_delta` (`input_json_delta`) emitted correctly in Anthropic streaming responses
- 🆕 **Multi-turn sessions by default** — session mode defaults to `multi`, `maxMessagesPerSession` raised to 100

---

## Features

- ✅ **OpenAI-compatible API** — `/v1/chat/completions`, works with Cherry Studio, Kilo Code, Cline, etc.
- ✅ **Anthropic-compatible API** — `/v1/messages`, works with Claude Code and other Anthropic SDK clients, including full `tool_calls` ↔ `tool_use` conversion
- ✅ **Multiple providers** — GLM, Kimi, Qwen, MiniMax, Z.ai, DeepSeek, Perplexity
- ✅ **Multi-turn conversations** — session management with context retention (`multi` by default)
- ✅ **Agent multi-turn tool calling** — Anthropic `tool_use` / `tool_result` content blocks ↔ OpenAI `tool_calls` / `role: tool` messages
- ✅ **Function calling** — generic tool calling via prompt engineering, works across models
- ✅ **Streaming** — SSE streaming, including streaming `tool_use` content blocks
- ✅ **Image generation** — GLM `cogview`, image URLs returned correctly
- ✅ **Model mapping** — flexible name mapping with wildcard support
- ✅ **API key management** — multiple keys with rotation and permission control
- ✅ **Live monitoring** — request trends, success rate, latency statistics
- ✅ **Web deployment** — no desktop environment required; runs directly on a server

---

## Quick start

### Docker (recommended)

```bash
# Clone
git clone https://github.com/MacTian/FreeAI-Gateway.git
cd FreeAI-Gateway

# 1. Build the frontend
cd web/client && npm install && npm run build && cd ../..

# 2. Build the image
docker build -f web/Dockerfile -t freeai-gateway:latest .

# 3. Start the container (published on port 3013)
docker compose -f web/docker-compose.yml up -d
```

Open `http://localhost:3013`.

> Data is persisted in the Docker volume `chat2api_data`, so it survives container recreation.

### Local development

**Requirements:** Node.js 18+

```bash
# Install dependencies
cd web/server && npm install
cd ../client && npm install

# Start the backend (port 3000, also serves the built frontend)
cd web/server && npm run dev

# Optional: frontend hot reload on port 3013
cd web/client && npm run dev
```

Production: build the client (`cd web/client && npm run build`), then run the server with `npm start`.

### Deploy to Render

The repository ships `render.yaml`, which builds `web/Dockerfile.render` and runs the service with `PORT=3000` on Render's free plan.

### Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port of the server |
| `CHAT2API_DATA` | `~/.chat2api` | Data directory (providers, accounts, keys, logs) |
| `NODE_ENV` | — | `production` in containers |

Health endpoints: `/health`, `/healthz`, `/readyz`.

### Claude Code integration

This gateway exposes an Anthropic-compatible API and can serve as the backend for Claude Code:

```bash
export ANTHROPIC_BASE_URL=https://your-gateway-url.com
export ANTHROPIC_API_KEY=sk-your-api-key
claude

# or in one line
ANTHROPIC_BASE_URL=https://your-gateway-url.com ANTHROPIC_API_KEY=sk-your-api-key claude
```

Then configure model mapping in the admin UI so Claude model names resolve to provider models, for example:

- `claude-sonnet-4-20250514` → `deepseek-v4-pro`
- `claude-haiku-4-20251001` → `deepseek-v4-flash`

### Updating a deployment

```bash
git pull

# Rebuild the frontend
cd web/client && npm run build && cd ../..

# Rebuild the image and recreate the container
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d --force-recreate
```

---

## Provider support

| Provider | Chat | Tool calls (OpenAI) | Tool calls (Anthropic) | Image generation | Status |
|---|---|---|---|---|---|
| GLM (Zhipu) | ✅ | ✅ | ✅ via Anthropic API | ✅ cogview | Stable |
| Kimi | ✅ | ✅ | ✅ via Anthropic API | — | Stable |
| Qwen (Tongyi) | ✅ | ✅ | ✅ via Anthropic API | — | Stable |
| MiniMax | ✅ | — | — | — | Stable |
| Z.ai | ✅ | — | — | — | Stable |
| DeepSeek | ✅ | — | — | — | Stable |
| Perplexity | ✅ | — | — | — | Unstable (Cloudflare) |

> Token lifetimes vary by platform. When a token expires, update it in the admin UI.

---

## Project layout

```
src/           Electron desktop edition (upstream code)
web/server/    Web edition backend (Express + proxy adapters)
web/client/    Web edition frontend (React + Vite + shadcn/ui)
docs/          Screenshots and engineering notes
```

---

## License

GPL-3.0 — same as the upstream project.

Based on [xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API). Thanks to the original author for the contribution.
