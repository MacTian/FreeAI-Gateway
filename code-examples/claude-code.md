# Claude Code

FreeAI-Gateway exposes an Anthropic-compatible `/v1/messages` endpoint.

```bash
export ANTHROPIC_BASE_URL="https://your-host"
export ANTHROPIC_API_KEY="sk-your-key"
claude
```

Map the Claude model name to a provider model in the **Models** page:

```text
claude-sonnet-4-20250514 -> your-provider-model
```

If your client sends authentication through `ANTHROPIC_AUTH_TOKEN`, use the same `sk-...` key:

```bash
export ANTHROPIC_BASE_URL="https://your-host"
export ANTHROPIC_AUTH_TOKEN="sk-your-key"
```
