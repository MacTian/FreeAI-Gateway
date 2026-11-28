# Contributing to FreeAI-Gateway

Thanks for helping improve FreeAI-Gateway. The project is a self-hosted gateway, so correctness, credential safety, and provider transparency matter more than adding the largest possible provider list.

## Before opening a PR

1. Search existing issues and provider entries.
2. Keep changes focused. Separate provider catalog changes from unrelated refactors.
3. Run the verification commands below.
4. Never commit real API keys, browser cookies, tokens, or user conversations.

## Provider additions

Every provider change must update [`data/providers.json`](data/providers.json) and regenerate the documentation:

```bash
npm run docs:generate
npm test
```

A provider PR must explain:

- Provider name and official documentation URL
- Whether it is an official API, a third-party API, or a web-account integration
- Upstream base URL and supported protocol
- Whether an API key is required
- Whether a credit card, phone number, or registration is required
- Current free-tier limits and the date they were checked
- Models exposed by the gateway
- Any legal, terms-of-service, or stability caveats

Do not mark a provider `operational` unless you performed a live request against its documented protocol and recorded the verification time.

## Web-account providers

Web-account providers are opt-in integrations for accounts controlled by the user. They are not official public APIs. Contributions must not include:

- Shared accounts or pooled browser sessions
- Credentials captured from another person
- Instructions for bypassing provider access controls
- Claims that a web integration is an officially supported API

## Development

```bash
npm test
npm run docs:check

cd web/client
npm install
npm run build

cd ../server
npm install
npm run dev
```

The legacy server TypeScript project still has historical type-check errors. The supported runtime path is `tsx index.ts`, which is also what the Docker image uses. Build the container to verify the complete web deployment.

For a single-container build:

```bash
docker build -f web/Dockerfile -t freeai-gateway:latest .
docker compose -f web/docker-compose.yml up -d
```

## Pull request checklist

- [ ] The change is limited to one concern.
- [ ] Tests or documentation checks pass.
- [ ] Provider metadata is machine-readable and regenerated.
- [ ] No secrets or private account data are included.
- [ ] Security-relevant behavior is documented.
- [ ] User-facing claims match verified behavior.

## Security reports

Do not open a public issue for a vulnerability. Follow [`SECURITY.md`](SECURITY.md).
