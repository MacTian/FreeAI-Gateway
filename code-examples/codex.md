# Codex CLI

Codex can use an OpenAI-compatible provider through environment variables or a custom provider configuration.

```bash
export OPENAI_BASE_URL="https://your-host/v1"
export OPENAI_API_KEY="sk-your-key"
codex --model your-provider-model
```

The gateway must expose the requested model through `/v1/models` or through a model mapping.
