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
  <a href="README.md">English</a> | <strong>中文</strong>
</p>

<p align="center">
  <strong>基于 <a href="https://github.com/xiaoY233/Chat2API">Chat2API</a> 的 Web 版本 — 无需 Electron，直接部署运行</strong>
</p>

<p align="center">
  <img src="docs/screenshots/preview.png" alt="FreeAI-Gateway 仪表盘" width="100%">
</p>

---

## 这是什么？

FreeAI-Gateway 将主流 AI 对话服务的官方网页版封装为标准 **OpenAI 兼容** 与 **Anthropic 兼容** API。任何支持这两种协议的客户端 —— Cherry Studio、Cline、Kilo Code、Roo Code、Claude Code，或你自己的脚本 —— 都能直接使用这些渠道，无需购买官方商业 API。

支持的供应商：**DeepSeek、GLM（智谱清言）、Kimi、MiniMax、Qwen（通义千问）、Z.ai、Perplexity**。

本仓库是 **Web 版本**：把原版 Electron 桌面应用改造成纯 Node.js HTTP 服务，自带浏览器管理界面，可部署到服务器或容器中远程使用。

---

## 原项目

本项目 Fork 自 **[xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API)**，原作者 **xiaoY233**。

原项目是一个基于 Electron 的桌面应用，将 DeepSeek、GLM、Kimi、MiniMax、Qwen、Z.ai 等官方 Web UI 逆向封装为 OpenAI 兼容 API。感谢原作者的出色工作。

---

## 本版本的改进

### 🚀 架构升级：桌面 → Web 服务

| | 原版（Electron） | 本版（Web Edition） |
|---|---|---|
| 运行方式 | 桌面客户端 | HTTP 服务，浏览器访问 |
| 部署 | 下载安装包 | `npm start`，支持服务器部署 |
| 跨平台 | 需要打包不同平台安装包 | 任意有 Node.js 的环境 |
| 资源占用 | Electron 进程较重 | 纯 Node.js，轻量 |
| 远程访问 | ❌ 仅本机 | ✅ 可通过网络访问 |

### 🎨 UI 全面重设计：Liquid Glass 风格

- **Liquid Glass 视觉语言**：深色毛玻璃卡片，`backdrop-blur`，微光边框，统一 cyan 主色调
- **仪表盘**：实时统计卡片 + 真实数据折线图（总计 / 成功 / 失败三线），供应商状态网格
- **供应商管理**：账号卡片 glass 行式布局，状态徽章，能力标签（文本 / 多模态 / 图像 / 深度思考）
- **日志页面**：趋势折线图卡片 + glass 表格，完整请求详情
- **API 密钥页面**：统计卡片 + glass 表格 + 安全提示
- **设置页面**：Tabs 布局，glass 圆角卡片，统一颜色系统
- **全局 Dialog**：圆角 glass 风格，统一按钮样式

### 📊 数据可视化升级

- 仪表盘和日志页面的趋势图接入**真实后端数据**（`/api/logs/trend`）
- 原版趋势图为静态占位，本版实时反映请求量变化
- 折线图显示总计、成功、失败三条曲线，hover 显示具体数值

### 🔧 功能修复与增强

- **GLM**：非流式模式正确返回图片 URL；对话后自动删除会话
- **Qwen**：修复 `handleStream` 第二参数导致的空响应；非流式 `tool_calls` 去重
- **MiniMax**：适配新版 API 格式（标准 OpenAI SSE）；`uuid` / `user_id` 分离
- **Kimi / DeepSeek / Qwen / Perplexity**：对话结束后自动清理会话，避免页面积累历史
- **DeepSeek**：修复 WASM 导出函数名变更导致的 Challenge 失败
- **Z.ai**：完整适配器接入，模型映射，`features` 字段精简
- **工具调用**：修复流式 `[function_calls]` 分块导致的重复 emit
- **单端口架构**：前后端统一端口，`.env` 控制开发端口，无硬编码
- **账号状态**：更新 credentials 后自动验证有效性
- 🆕 **Agent 多轮工具调用**：完整支持 Anthropic ↔ OpenAI 工具调用格式转换（`tool_use` ↔ `tool_calls`，`tool_result` ↔ `role: tool`），Claude Code 等 agent 客户端可在一个会话中执行多轮工具调用
- 🆕 **Anthropic tools 透传**：`tools` 定义（`input_schema` → `parameters`）和 `tool_choice` 正确转换
- 🆕 **流式 tool_use**：Anthropic 流式响应中 `content_block_start` / `content_block_delta`（`input_json_delta`）正确输出 tool_use blocks
- 🆕 **默认多轮会话**：Session 模式默认从 `single` 改为 `multi`，`maxMessagesPerSession` 提升至 100，agent 对话开箱即用

---

## 功能特性

- ✅ **OpenAI 兼容 API**：标准 `/v1/chat/completions` 接口，无缝接入 Cherry Studio、Kilo Code、Cline 等
- ✅ **Anthropic 兼容 API**：`/v1/messages` 接口，支持 Claude Code 等 Anthropic SDK 客户端，完整 `tool_calls` ↔ `tool_use` 双向转换
- ✅ **多供应商支持**：GLM、Kimi、Qwen、MiniMax、Z.ai、DeepSeek、Perplexity
- ✅ **多轮对话**：完整会话管理，上下文保留，默认 `multi` 模式
- ✅ **Agent 多轮工具调用**：Anthropic `tool_use` / `tool_result` content blocks ↔ OpenAI `tool_calls` / `role: tool` 消息完整转换
- ✅ **Function Calling**：通用工具调用，prompt engineering 实现，兼容所有模型
- ✅ **流式输出**：SSE 实时流式响应，支持 tool_use content_block 流式输出
- ✅ **图像生成**：GLM cogview，图片 URL 正确返回
- ✅ **模型映射**：灵活的模型名称映射，支持通配符
- ✅ **API Key 管理**：多 Key 轮询，权限控制
- ✅ **实时监控**：请求趋势图、成功率、延迟统计
- ✅ **免费 OpenAI 兼容渠道**：内置 OpenRouter、Google AI Studio、Groq、硅基流动、智谱开放平台、Mistral、NVIDIA NIM、本地 Ollama 预设
- ✅ **Web 部署**：无需桌面环境，服务器直接运行

---

## 免费 OpenAI 兼容渠道

除了上面基于网页版的供应商，网关也能直连任何标准 OpenAI 兼容端点。**添加供应商 → 内置** 里已内置下列免费渠道，只需要填 API Key（Ollama 不需要）。

| 预设 | API 端点 | 免费额度（2026-11 现状） | 典型免费模型 |
|---|---|---|---|
| OpenRouter | `https://openrouter.ai/api/v1` | 约 20 请求/分钟、50 次/天（充值 $10 后 1000 次/天） | `openrouter/free` 及多个 `*:free` 模型 |
| Google AI Studio | `https://generativelanguage.googleapis.com/v1beta/openai` | 约 5–15 请求/分钟，按模型有每日额度 | `gemini-3.8-flash`、`gemini-3.5-flash-lite` |
| Groq | `https://api.groq.com/openai/v1` | 约 30 请求/分钟、1000 次/天 | `openai/gpt-oss-120b`、`qwen/qwen3.8-27b` |
| 硅基流动 | `https://api.siliconflow.cn/v1` | 部分小模型长期免费 | `Qwen/Qwen3.5-4B` |
| 智谱开放平台 | `https://open.bigmodel.cn/api/paas/v4` | `*-Flash` 系列免费 | `glm-4.7-flash`、`glm-4.5-flash` |
| Mistral | `https://api.mistral.ai/v1` | Experiment 层约每月 10 亿 token | `mistral-small-latest` |
| NVIDIA NIM | `https://integrate.api.nvidia.com/v1` | 开发测试免费，约 40 请求/分钟 | `openai/gpt-oss-120b`、DeepSeek 系列 |
| Ollama（本地） | `http://localhost:11434/v1` | 完全免费，跑在本机 | 你自己拉取的模型 |

免费额度和模型名变化很快，长期依赖前请以各家价格页为准。要接其他兼容服务，用 **添加供应商 → 自定义**，填端点 + `/chat/completions` 路径，把 Key 存成账户的 `token` 即可。

> 这些预设固定了 `vendor: generic`：即使供应商名字里带 "GLM" 或 "Qwen"，也会按 OpenAI 兼容 API 直连，而不会被误判成网页版适配器。

---

## 快速开始

### Docker 部署（推荐）

```bash
# 克隆项目
git clone https://github.com/MacTian/FreeAI-Gateway.git
cd FreeAI-Gateway

# 1. 构建前端
cd web/client && npm install && npm run build && cd ../..

# 2. 构建 Docker 镜像
docker build -f web/Dockerfile -t freeai-gateway:latest .

# 3. 启动容器（映射到 3013 端口）
docker compose -f web/docker-compose.yml up -d
```

访问 `http://localhost:3013` 即可。

> 数据持久化在 Docker volume `chat2api_data`，容器重建不丢失。

### 本地开发

**要求：** Node.js 18+

```bash
# 安装依赖
cd web/server && npm install
cd ../client && npm install

# 启动后端（端口 3000，同时 serve 前端静态文件）
cd web/server && npm run dev

# 可选：前端热更新开发服务（端口 3013）
cd web/client && npm run dev
```

生产环境：先构建前端（`cd web/client && npm run build`），再用 `npm start` 启动后端。

### 部署到 Render

仓库自带 `render.yaml`，使用 `web/Dockerfile.render` 构建镜像，以 `PORT=3000` 在 Render 免费套餐上运行。

### 配置项

| 变量 | 默认值 | 说明 |
|---|---|---|
| `PORT` | `3000` | 服务监听端口 |
| `HOST` | `127.0.0.1` | 监听地址。容器里设为 `0.0.0.0`；默认只监听本机，局域网访问不到 |
| `CHAT2API_DATA` | `~/.chat2api` | 数据目录（供应商、账号、密钥、日志） |
| `MANAGEMENT_SECRET` | — | 设置后，所有 `/api` 请求必须带 `X-Management-Key` |
| `CORS_ORIGINS` | — | 额外允许访问 `/api` 的来源（逗号分隔），例如独立的管理前端 |
| `RATE_LIMIT_PER_MIN` | `240` | `/v1` 每 IP 每分钟请求上限，`0` 关闭 |
| `TRUST_PROXY` | — | 放在反向代理后面时设为 `1`，限流才能取到真实客户端 IP |
| `NODE_ENV` | — | 容器中为 `production` |

### 安全默认值

- 未设置 `HOST` 时只监听 `127.0.0.1`，本机安装不会被局域网访问。
- `/api` 管理面拒绝跨源请求，只接受同源；独立管理前端用 `CORS_ORIGINS` 显式放行。
- 公网暴露端口时请设置 `MANAGEMENT_SECRET`，首次打开 `https://your-host/#mgmt=<secret>` 即可写入浏览器会话（也可以自己带 `X-Management-Key` 头）。
- API Key 校验默认开启：先在 **API Keys** 页面创建一个 Key。没有任何 Key 时，`/v1` 只允许本机回环地址调用。
- 接口不再返回真实凭据：`GET /api/accounts` 返回 `__REDACTED__` 占位符，编辑账号时留空的字段会保留原值。
- 对公网提供服务时，请放在 HTTPS 反向代理后面。

健康检查接口：`/health`、`/healthz`、`/readyz`。

### Claude Code 集成

本项目支持 Anthropic 兼容 API，可直接作为 Claude Code 的后端：

```bash
export ANTHROPIC_BASE_URL=https://your-gateway-url.com
export ANTHROPIC_API_KEY=sk-your-api-key
claude

# 或一行启动
ANTHROPIC_BASE_URL=https://your-gateway-url.com ANTHROPIC_API_KEY=sk-your-api-key claude
```

在管理界面配置模型映射，将 Claude 模型名映射到实际供应商模型，例如：

- `claude-sonnet-4-20250514` → `deepseek-v4-pro`
- `claude-haiku-4-20251001` → `deepseek-v4-flash`

### 更新部署

```bash
git pull

# 重新构建前端
cd web/client && npm run build && cd ../..

# 重新构建镜像并重启
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d --force-recreate
```

---

## 供应商状态

| 供应商 | 对话 | 工具调用（OpenAI） | 工具调用（Anthropic） | 图像生成 | 状态 |
|---|---|---|---|---|---|
| GLM (智谱清言) | ✅ | ✅ | ✅ 通过 Anthropic API | ✅ cogview | 稳定 |
| Kimi | ✅ | ✅ | ✅ 通过 Anthropic API | — | 稳定 |
| Qwen (通义千问) | ✅ | ✅ | ✅ 通过 Anthropic API | — | 稳定 |
| MiniMax | ✅ | — | — | — | 稳定 |
| Z.ai | ✅ | — | — | — | 稳定 |
| DeepSeek | ✅ | — | — | — | 稳定 |
| Perplexity | ✅ | — | — | — | 不稳定（Cloudflare 拦截） |

> Token 有效期因平台而异，过期后在管理界面更新即可。

---

## 项目结构

```
src/           Electron 桌面版（上游代码）
web/server/    Web 版后端（Express + 各供应商 proxy 适配器）
web/client/    Web 版前端（React + Vite + shadcn/ui）
docs/          截图与工程说明文档
```

---

## License

GPL-3.0 — 与原项目保持一致。

本项目基于 [xiaoY233/Chat2API](https://github.com/xiaoY233/Chat2API) 开发，感谢原作者的贡献。
