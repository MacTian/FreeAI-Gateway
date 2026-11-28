# FreeAI-Gateway Provider Status

> Last generated: 2026-11-28T15:30:00.000Z
>
> This file is generated from `data/providers.json`. Run `npm run docs:generate` after changing provider metadata.

## Summary

| Metric | Value |
|---|---:|
| Total providers | 16 |
| Built-in API presets | 9 |
| Web-account providers | 7 |
| Verified operational | 0 |
| Unverified | 16 |

## Verification policy

- `operational`: a live request succeeded against the provider's documented protocol.
- `degraded`: the provider is reachable but rate-limited or returning partial failures.
- `auth_expired`: the configured account needs a new login or token.
- `rate_limited`: the provider responded with a rate-limit error.
- `offline`: the provider could not be reached.
- `unverified`: metadata exists, but no recent live check has been recorded.

This project does not claim that every provider is always available. Free tiers, model IDs, and web sessions change frequently.

## Provider matrix

| Provider | Status | Last verified | Free tier |
|---|---|---|---|
| OpenRouter (free models) | unverified | Never | ~20 RPM / 50 requests per day; 1,000/day after a one-time $10 top-up |
| Google AI Studio (Gemini free tier) | unverified | Never | Approximately 5-15 RPM on eligible Gemini Flash models |
| Groq (free plan) | unverified | Never | Approximately 30 RPM / 1,000 requests per day |
| SiliconFlow | unverified | Never | Selected small models are permanently free |
| Zhipu Open Platform (free GLM models) | unverified | Never | GLM-4.7-Flash and GLM-4.5-Flash are listed as free |
| Mistral (Experiment tier) | unverified | Never | Experiment tier, approximately 1B tokens per month |
| NVIDIA NIM (free development tier) | unverified | Never | Free for development, approximately 40 RPM |
| Ollama (local models) | unverified | Never | Free forever when self-hosted |
| Pollinations (no sign-up) | unverified | Never | Anonymous, rate-limited access |
| DeepSeek | unverified | Never | Uses the user's existing web account |
| GLM (Zhipu web) | unverified | Never | Uses the user's existing web account |
| Kimi | unverified | Never | Uses the user's existing web account |
| Qwen (Tongyi) | unverified | Never | Uses the user's existing web account |
| MiniMax | unverified | Never | Uses the user's existing web account |
| Z.ai | unverified | Never | Uses the user's existing web account |
| Perplexity | unverified | Never | Uses the user's existing web account |

## Reproduce

```bash
npm run docs:generate
npm run docs:check
```
