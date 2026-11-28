# OpenAI SDK

Python:

```python
from openai import OpenAI

client = OpenAI(
    base_url="https://your-host/v1",
    api_key="sk-your-key",
)

response = client.chat.completions.create(
    model="your-provider-model",
    messages=[{"role": "user", "content": "Hello"}],
)
print(response.choices[0].message.content)
```

Node.js:

```js
import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://your-host/v1",
  apiKey: "sk-your-key",
});

const response = await client.chat.completions.create({
  model: "your-provider-model",
  messages: [{ role: "user", content: "Hello" }],
});

console.log(response.choices[0].message.content);
```
