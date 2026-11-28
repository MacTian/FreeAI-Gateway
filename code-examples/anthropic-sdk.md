# Anthropic SDK

```python
from anthropic import Anthropic

client = Anthropic(
    base_url="https://your-host",
    api_key="sk-your-key",
)

message = client.messages.create(
    model="your-provider-model",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello"}],
)

print(message.content[0].text)
```

Use a model mapping if the client insists on a Claude model ID.
