# FreeAI-Gateway

<p align="center">
  <img src="logo.svg" alt="FreeAI-Gateway Logo" width="120" height="120">
</p>

<h3 align="center">One endpoint. Your free providers. Zero client changes.</h3>

<p align="center">
  <strong>Get a free LLM API key in 60 seconds, then point Claude Code, Cline, Roo Code, Cherry Studio — any harness or agent — at a single OpenAI/Anthropic-compatible endpoint.</strong>
</p>

<p align="center">
  <a href="https://github.com/MacTian/FreeAI-Gateway/releases"><img src="https://img.shields.io/github/v/release/MacTian/FreeAI-Gateway?style=flat-square&label=release" alt="Release"></a>
  <img src="https://img.shields.io/badge/License-GPL--3.0-blue?style=flat-square" alt="License">
  <img src="https://img.shields.io/badge/API-OpenAI%20%7C%20Anthropic-cyan?style=flat-square" alt="API">
  <img src="https://img.shields.io/badge/Deploy-Docker%20%7C%20Render-2496ED?style=flat-square&logo=docker&logoColor=white" alt="Deploy">
  <a href="STATUS.md"><img src="https://img.shields.io/badge/Provider%20status-unverified-lightgrey?style=flat-square" alt="Provider status"></a>
  <a href="https://github.com/MacTian/FreeAI-Gateway/stargazers"><img src="https://img.shields.io/github/stars/MacTian/FreeAI-Gateway?style=flat-square&color=yellow" alt="Stars"></a>
</p>

<p align="center">
  <strong>English</strong> | <a href="README_CN.md">中文</a>
</p>

<p align="center">
  <img src="docs/screenshots/web-dashboard.png" alt="FreeAI-Gateway dashboard" width="100%">
</p>

---

## Why you'll want it

- 🆓 **Free API keys, no card** — built-in presets for OpenRouter, Groq, Google AI Studio, SiliconFlow, Zhipu, NVIDIA NIM, Mistral and even an anonymous no-sign-up channel (Pollinations). Or log in to DeepSeek / GLM / Kimi / Qwen / MiniMax / Z.ai web UIs and get an API for accounts you already have.
- 🔌 **One endpoint for every harness** — `/v1/chat/completions` for OpenAI clients and `/v1/messages` for Anthropic clients (Claude Code included), with full `tool_calls` ↔ `tool_use` conversion, so agents can actually use tools.
- 🧠 **Mix and match** — 15+ providers behind one key, with model mapping, round-robin keys and per-account quotas.
- 📊 **See what happens** — request logs, success rate, latency, model/provider usage, live charts.
- 🖥️ **Self-hosted in one container** — your keys and prompts never leave your machine.
- 🛡️ **Hardened defaults** — loopback-only binding, same-origin admin API, API keys on by default, credentials redacted from the API.

<p align="center">
  <a href="https://github.com/MacTian/FreeAI-Gateway"><strong>⭐ Star this repo if it saves you an API bill</strong></a>
</p>

---

## Quick start (60 seconds)

```bash
git clone https://github.com/MacTian/FreeAI-Gateway.git
cd FreeAI-Gateway

# Build the frontend and backend in one container
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d
```

1. Open `http://localhost:3013`;
2. **Add Provider → Built-in** — pick a free channel (for example **Pollinations** needs no key at all);
3. **Add Account** — paste the API key from that provider (leave blank for Pollinations / Ollama);
4. **API Keys** — create `sk-...`, then use it anywhere.

Prefer bare metal? Build the client with `cd web/client && npm install && npm run build`, then run `cd web/server && npm install && npm run dev`. The server serves the built client on port 3000.

---

## Plug in your harness / agent

Anything that speaks OpenAI or Anthropic works. No adapter, no fork:

| Harness / Agent | How to point it here |
|---|---|
| **Claude Code** | `ANTHROPIC_BASE_URL=https://your-host` + `ANTHROPIC_API_KEY=sk-...` |
| **Cline / Roo Code / Kilo Code** | Provider: *OpenAI Compatible*, Base URL `https://your-host/v1`, API key `sk-...` |
| **Continue / Cursor / Zed** | OpenAI-compatible base URL `https://your-host/v1` |
| **Codex CLI / OpenClaw / aider** | `OPENAI_BASE_URL=https://your-host/v1` |
| **Cherry Studio / LobeChat / NextChat** | Add as an OpenAI provider, base URL `https://your-host/v1` |
| **Dify / n8n / LangChain / LlamaIndex** | Any OpenAI or Anthropic integration |
| **Your own script** | `openai` or `anthropic` SDK with `base_url` |

```bash
# Claude Code
ANTHROPIC_BASE_URL=https://your-host ANTHROPIC_API_KEY=sk-your-key claude

# OpenAI SDK
OPENAI_BASE_URL=https://your-host/v1 OPENAI_API_KEY=sk-your-key
```

Then map model names in **Models** so `claude-sonnet-4-20250514` resolves to whichever free model you actually have:

```text
claude-sonnet-4-20250514 → openai-fast
claude-haiku-4-20251001  → glm-4.7-flash
```

---

## Providers

The machine-readable catalog lives in [`data/providers.json`](data/providers.json). Generated documentation is available in [`docs/providers.md`](docs/providers.md), and the current verification state is in [`STATUS.md`](STATUS.md).

### Free OpenAI-compatible APIs (built-in presets)

| Preset | Endpoint | Key needed | Free tier (2026-11) |
|---|---|---|---|
| **Pollinations** | `text.pollinations.ai` | ❌ no sign-up | `gpt-oss-20b` via `openai-fast`, rate-limited |
| OpenRouter | `openrouter.ai/api/v1` | ✅ | 20 RPM, 50 req/day (1,000 after $10 top-up) |
| Google AI Studio | `generativelanguage.googleapis.com/v1beta/openai` | ✅ | ~5–15 RPM on Gemini 3.x Flash |
| Groq | `api.groq.com/openai/v1` | ✅ | ~30 RPM, 1,000 req/day |
| SiliconFlow 硅基流动 | `api.siliconflow.cn/v1` | ✅ | several small models permanently free |
| Zhipu 智谱开放平台 | `open.bigmodel.cn/api/paas/v4` | ✅ | `glm-4.7-flash`, `glm-4.5-flash` free |
| Mistral | `api.mistral.ai/v1` | ✅ | Experiment tier, ~1B tokens/month |
| NVIDIA NIM | `integrate.api.nvidia.com/v1` | ✅ | free for development, ~40 RPM |
| Ollama (local) | `localhost:11434/v1` | ❌ local | your own hardware |

Limits and model IDs move fast — check each provider's pricing page. Adding another compatible service takes one **Custom** provider (endpoint + `/chat/completions` path + key as the account `token`).

### Web-UI providers (use your own logged-in account)

| Provider | Chat | Tools (OpenAI) | Tools (Anthropic) | Image |
|---|---|---|---|---|
| GLM (Zhipu web) | ✅ | ✅ | ✅ | ✅ cogview |
| Kimi | ✅ | ✅ | ✅ | — |
| Qwen (Tongyi) | ✅ | ✅ | ✅ | — |
| MiniMax | ✅ | — | — | — |
| Z.ai | ✅ | — | — | — |
| DeepSeek | ✅ | — | — | — |
| Perplexity | ✅ | — | — | — (Cloudflare, unstable) |

> Use your own accounts and respect each service's terms. Free tiers can change or disappear overnight.

### What is verified, and what is not

- **Official/API presets** use documented public endpoints.
- **Web-account providers** use a session from an account you control; they are not official public APIs.
- The initial catalog ships as **unverified** until a live protocol check records a timestamp.
- Free limits, model IDs, web sessions, and provider policies change frequently. Do not treat the catalog as a permanent availability guarantee.

---

## Screenshots

<table>
  <tr>
    <td><img src="docs/screenshots/web-dashboard.png" alt="Dashboard"></td>
    <td><img src="docs/screenshots/web-providers.png" alt="Providers"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/web-logs.png" alt="Request logs"></td>
    <td><img src="docs/screenshots/web-models.png" alt="Model mapping"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/web-api-keys.png" alt="API keys"></td>
    <td><img src="docs/screenshots/web-settings.png" alt="Settings"></td>
  </tr>
</table>

---

## Security defaults

- Binds to `127.0.0.1` unless `HOST` says otherwise; containers set `0.0.0.0`.
- `/api` admin console rejects cross-origin requests and accepts an optional `MANAGEMENT_SECRET`.
- API key verification is **on by default** — create one on the **API Keys** page. With no keys, `/v1` only accepts loopback calls.
- Provider credentials are never returned by the API (`__REDACTED__`); editing an account with blank fields keeps the stored values.
- Per-IP rate limiting on `/v1`, 1 MB body cap on `/api`, constant-time key comparison.
- Put it behind HTTPS when it is reachable from the internet.

## Configuration

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | HTTP port |
| `HOST` | `127.0.0.1` | Bind address (`0.0.0.0` in containers) |
| `FREEAIGATEWAY_DATA` | `~/.chat2api` | Data directory (legacy `CHAT2API_DATA` remains supported) |
| `MANAGEMENT_SECRET` | — | Require `X-Management-Key` on every `/api` call |
| `CORS_ORIGINS` | — | Extra origins allowed to call `/api` |
| `RATE_LIMIT_PER_MIN` | `240` | Per-IP cap on `/v1` (`0` disables) |
| `TRUST_PROXY` | — | Set to `1` behind a reverse proxy |
| `FORCE_IPV4` | `1` | Prefer IPv4 for outbound calls; set `0` to disable |

Health endpoints: `/health`, `/healthz`, `/readyz`.

## Deployment

- **Docker** — `web/Dockerfile` + `web/docker-compose.yml` (data volume `freeai_gateway_data`)
- **Render** — `render.yaml` builds `web/Dockerfile.render` on the free plan
- **Local** — `cd web/server && npm run dev` (serves the built client from `web/client/dist`)

Updating: `git pull`, rebuild the client and image, `docker compose up -d --force-recreate`.

---

## Project layout

```
web/server/       Express gateway: OpenAI + Anthropic APIs, adapters, store
web/client/       React + Vite admin UI
src/              Original Electron desktop edition (upstream code)
data/             Provider catalog and generated status snapshot
code-examples/    Copy-paste integration examples
docs/             Provider docs, screenshots, reviews, and test plans
```

## Credits & license

GPL-3.0. Forked from **[xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API)** — thanks to the original author.

See [`CONTRIBUTING.md`](CONTRIBUTING.md), [`SECURITY.md`](SECURITY.md), and [`STATUS.md`](STATUS.md) before publishing a provider change or deploying publicly.

<p align="center">
  If FreeAI-Gateway saves you money, a ⭐ helps other people find it.<br>
  <a href="https://github.com/MacTian/FreeAI-Gateway/stargazers">Star on GitHub</a> · <a href="https://github.com/MacTian/FreeAI-Gateway/issues">Report an issue</a> · <a href="https://github.com/MacTian/FreeAI-Gateway/pulls">Open a PR</a>
</p>
