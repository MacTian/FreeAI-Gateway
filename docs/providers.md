# Provider Catalog

This catalog is generated from `data/providers.json`.

## Built-in API presets

| Preset | Upstream | Key needed | Free tier |
|---|---|---|---|
| **OpenRouter (free models)** | `https://openrouter.ai/api/v1` | Yes | ~20 RPM / 50 requests per day; 1,000/day after a one-time $10 top-up |
| **Google AI Studio (Gemini free tier)** | `https://generativelanguage.googleapis.com/v1beta/openai` | Yes | Approximately 5-15 RPM on eligible Gemini Flash models |
| **Groq (free plan)** | `https://api.groq.com/openai/v1` | Yes | Approximately 30 RPM / 1,000 requests per day |
| **SiliconFlow** | `https://api.siliconflow.cn/v1` | Yes | Selected small models are permanently free |
| **Zhipu Open Platform (free GLM models)** | `https://open.bigmodel.cn/api/paas/v4` | Yes | GLM-4.7-Flash and GLM-4.5-Flash are listed as free |
| **Mistral (Experiment tier)** | `https://api.mistral.ai/v1` | Yes | Experiment tier, approximately 1B tokens per month |
| **NVIDIA NIM (free development tier)** | `https://integrate.api.nvidia.com/v1` | Yes | Free for development, approximately 40 RPM |
| **Ollama (local models)** | `http://localhost:11434/v1` | No sign-up | Free forever when self-hosted |
| **Pollinations (no sign-up)** | `https://text.pollinations.ai/openai` | No sign-up | Anonymous, rate-limited access |

## Web-account providers

These providers use a user's own web session. They are not official public APIs. Use them only with accounts you control and in accordance with each provider's terms.

| Provider | Type | Notes |
|---|---|---|
| **DeepSeek** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **GLM (Zhipu web)** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **Kimi** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **Qwen (Tongyi)** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **MiniMax** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **Z.ai** | Web account | Web account session; use only with your own account and follow the provider's terms. |
| **Perplexity** | Web account | Cloudflare and session changes can make this provider unstable. Use only with your own account. |
