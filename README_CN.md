# FreeAI-Gateway

<p align="center">
  <img src="logo.svg" alt="FreeAI-Gateway Logo" width="120" height="120">
</p>

<h3 align="center">一个端点，连接你配置的免费模型，客户端零改动</h3>

<p align="center">
  <strong>60 秒拿到免费大模型 API Key，然后把 Claude Code、Cline、Roo Code、Cherry Studio——任何 harness 或 Agent——指向同一个 OpenAI / Anthropic 兼容端点。</strong>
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
  <a href="README.md">English</a> | <strong>中文</strong>
</p>

<p align="center">
  <img src="docs/screenshots/web-dashboard.png" alt="FreeAI-Gateway 仪表盘" width="100%">
</p>

---

## 为什么值得用

- 🆓 **免费 API Key，无需信用卡** —— 内置 OpenRouter、Groq、Google AI Studio、硅基流动、智谱开放平台、NVIDIA NIM、Mistral 预设，还有一个完全免注册的匿名渠道（Pollinations）。也可以直接登录 DeepSeek / GLM / Kimi / Qwen / MiniMax / Z.ai 网页版，把你已有的账号变成 API。
- 🔌 **一套端点接所有 harness** —— OpenAI 客户端用 `/v1/chat/completions`，Anthropic 客户端（含 Claude Code）用 `/v1/messages`，完整 `tool_calls` ↔ `tool_use` 双向转换，Agent 的工具调用能真正跑起来。
- 🧠 **自由混搭** —— 一个 Key 后面挂 15+ 供应商，支持模型映射、多 Key 轮询、按账号配额。
- 📊 **看得见** —— 请求日志、成功率、延迟、模型/供应商用量、实时趋势图。
- 🖥️ **单容器自托管** —— Key 和对话内容都不出你的机器。
- 🛡️ **默认就安全** —— 默认只监听本机、管理面同源校验、API Key 默认开启、凭据接口脱敏。

<p align="center">
  <a href="https://github.com/MacTian/FreeAI-Gateway"><strong>⭐ 如果它帮你省下了 API 账单，点个 Star</strong></a>
</p>

---

## 60 秒开始

```bash
git clone https://github.com/MacTian/FreeAI-Gateway.git
cd FreeAI-Gateway

# 一次构建前端和后端镜像
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d
```

1. 打开 `http://localhost:3013`；
2. **添加供应商 → 内置**，选一个免费渠道（比如 **Pollinations** 完全不需要 Key）；
3. **添加账户**，填该平台的 API Key（Pollinations / Ollama 留空即可）；
4. **API Keys** 页面生成 `sk-...`，拿去任何客户端用。

本地运行：先执行 `cd web/client && npm install && npm run build`，再执行 `cd web/server && npm install && npm run dev`，服务端会在 3000 端口托管前端。

---

## 接入你的 harness / Agent

只要支持 OpenAI 或 Anthropic 协议就能接，不用改代码：

| Harness / Agent | 怎么接 |
|---|---|
| **Claude Code** | `ANTHROPIC_BASE_URL=https://your-host` + `ANTHROPIC_API_KEY=sk-...` |
| **Cline / Roo Code / Kilo Code** | Provider 选 *OpenAI Compatible*，Base URL `https://your-host/v1`，Key 填 `sk-...` |
| **Continue / Cursor / Zed** | OpenAI 兼容 Base URL `https://your-host/v1` |
| **Codex CLI / OpenClaw / aider** | `OPENAI_BASE_URL=https://your-host/v1` |
| **Cherry Studio / LobeChat / NextChat** | 添加 OpenAI 供应商，Base URL 填 `https://your-host/v1` |
| **Dify / n8n / LangChain / LlamaIndex** | 用任意 OpenAI 或 Anthropic 集成 |
| **自己的脚本** | `openai` / `anthropic` SDK 改 `base_url` |

```bash
# Claude Code
ANTHROPIC_BASE_URL=https://your-host ANTHROPIC_API_KEY=sk-your-key claude

# OpenAI SDK
OPENAI_BASE_URL=https://your-host/v1 OPENAI_API_KEY=sk-your-key
```

再到 **模型管理** 里做名称映射，把 Claude 的模型名指到你手上的免费模型：

```text
claude-sonnet-4-20250514 → openai-fast
claude-haiku-4-20251001  → glm-4.7-flash
```

---

## 供应商

机器可读目录位于 [`data/providers.json`](data/providers.json)，生成的说明见 [`docs/providers.md`](docs/providers.md)，当前验证状态见 [`STATUS.md`](STATUS.md)。

### 免费 OpenAI 兼容 API（内置预设）

| 预设 | 端点 | 需要 Key | 免费额度（2026-11） |
|---|---|---|---|
| **Pollinations** | `text.pollinations.ai` | ❌ 免注册 | `openai-fast`（gpt-oss-20b），有速率限制 |
| OpenRouter | `openrouter.ai/api/v1` | ✅ | 20 RPM、50 次/天（充值 $10 后 1000 次/天） |
| Google AI Studio | `generativelanguage.googleapis.com/v1beta/openai` | ✅ | Gemini 3.x Flash 约 5–15 RPM |
| Groq | `api.groq.com/openai/v1` | ✅ | 约 30 RPM、1000 次/天 |
| 硅基流动 | `api.siliconflow.cn/v1` | ✅ | 部分小模型长期免费 |
| 智谱开放平台 | `open.bigmodel.cn/api/paas/v4` | ✅ | `glm-4.7-flash`、`glm-4.5-flash` 免费 |
| Mistral | `api.mistral.ai/v1` | ✅ | Experiment 层约每月 10 亿 token |
| NVIDIA NIM | `integrate.api.nvidia.com/v1` | ✅ | 开发测试免费，约 40 RPM |
| Ollama（本地） | `localhost:11434/v1` | ❌ 本地 | 你自己的硬件 |

免费额度和模型名变化很快，长期依赖前请以各家价格页为准。要接别的兼容服务，用 **自定义供应商**：填端点 + `/chat/completions` 路径，Key 存成账户的 `token`。

### 网页版供应商（使用你自己的登录账号）

| 供应商 | 对话 | 工具调用（OpenAI） | 工具调用（Anthropic） | 图像 |
|---|---|---|---|---|
| GLM（智谱清言网页版） | ✅ | ✅ | ✅ | ✅ cogview |
| Kimi | ✅ | ✅ | ✅ | — |
| Qwen（通义千问） | ✅ | ✅ | ✅ | — |
| MiniMax | ✅ | — | — | — |
| Z.ai | ✅ | — | — | — |
| DeepSeek | ✅ | — | — | — |
| Perplexity | ✅ | — | — | —（Cloudflare，不稳定） |

> 请使用你自己的账号，并遵守各平台的服务条款。免费政策随时可能调整。

### 已验证与未验证

- **官方 API/第三方 API 预设**使用公开文档中的端点。
- **网页账号型供应商**使用你本人账号的会话，不属于官方公开 API。
- 初始目录统一标记为 **unverified**，只有实际协议检查成功并写入时间后才会标记为 operational。
- 免费额度、模型 ID、网页会话和服务条款会频繁变化，不应把目录当作永久可用承诺。

---

## 界面截图

<table>
  <tr>
    <td><img src="docs/screenshots/web-dashboard.png" alt="仪表盘"></td>
    <td><img src="docs/screenshots/web-providers.png" alt="供应商管理"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/web-logs.png" alt="请求日志"></td>
    <td><img src="docs/screenshots/web-models.png" alt="模型映射"></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/web-api-keys.png" alt="API Key"></td>
    <td><img src="docs/screenshots/web-settings.png" alt="设置"></td>
  </tr>
</table>

---

## 安全默认值

- 未设置 `HOST` 时只监听 `127.0.0.1`；容器里显式设为 `0.0.0.0`。
- `/api` 管理面拒绝跨源请求，可选 `MANAGEMENT_SECRET` 二次保护。
- API Key 校验**默认开启**：先在 **API Keys** 页面创建一个。没有任何 Key 时，`/v1` 只接受本机回环调用。
- 接口不返回真实凭据（`__REDACTED__`），编辑账号时留空的字段保留原值。
- `/v1` 按 IP 限流，`/api` 请求体限制 1MB，Key 比较使用恒定时间算法。
- 对公网提供服务时请放在 HTTPS 反向代理后面。

## 配置项

| 变量 | 默认值 | 说明 |
|---|---|---|
| `PORT` | `3000` | HTTP 端口 |
| `HOST` | `127.0.0.1` | 监听地址（容器里设 `0.0.0.0`） |
| `FREEAIGATEWAY_DATA` | `~/.chat2api` | 数据目录；仍兼容旧的 `CHAT2API_DATA` |
| `MANAGEMENT_SECRET` | — | 设置后所有 `/api` 请求必须带 `X-Management-Key` |
| `CORS_ORIGINS` | — | 额外允许访问 `/api` 的来源 |
| `RATE_LIMIT_PER_MIN` | `240` | `/v1` 每 IP 每分钟上限（`0` 关闭） |
| `TRUST_PROXY` | — | 反向代理后面设为 `1` |
| `FORCE_IPV4` | `1` | 出站请求优先 IPv4；设为 `0` 恢复默认 |

健康检查：`/health`、`/healthz`、`/readyz`。

## 部署

- **Docker** —— `web/Dockerfile` + `web/docker-compose.yml`（数据卷 `freeai_gateway_data`）
- **Render** —— 仓库自带 `render.yaml`，用 `web/Dockerfile.render` 免费套餐部署
- **本地** —— `cd web/server && npm run dev`（同时托管 `web/client/dist`）

更新：`git pull`，重新构建前端和镜像，`docker compose up -d --force-recreate`。

---

## 项目结构

```
web/server/       Express 网关：OpenAI + Anthropic API、适配器、存储
web/client/       React + Vite 管理界面
src/              原 Electron 桌面版（上游代码）
data/             供应商目录与生成的状态快照
code-examples/    可直接复制的接入示例
docs/             供应商文档、截图、审查与测试计划
```

## 致谢与许可

GPL-3.0。Fork 自 **[xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API)**，感谢原作者。

发布供应商变更或公网部署前，请阅读 [`CONTRIBUTING.md`](CONTRIBUTING.md)、[`SECURITY.md`](SECURITY.md) 和 [`STATUS.md`](STATUS.md)。

<p align="center">
  如果 FreeAI-Gateway 帮你省了钱，一个 ⭐ 能让更多人看到它。<br>
  <a href="https://github.com/MacTian/FreeAI-Gateway/stargazers">Star 项目</a> · <a href="https://github.com/MacTian/FreeAI-Gateway/issues">反馈问题</a> · <a href="https://github.com/MacTian/FreeAI-Gateway/pulls">提交 PR</a>
</p>
