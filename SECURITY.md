# Security Policy

## Supported versions

Security fixes are applied to the latest release on the `main` branch.

## Reporting a vulnerability

Do not disclose vulnerabilities in a public issue. Use GitHub's private vulnerability reporting for this repository when available, or contact the maintainer through the security contact listed on the GitHub profile.

Please include:

- Affected version or commit
- Deployment mode (local, Docker, Render, or reverse proxy)
- Reproduction steps
- Impact and required preconditions
- Whether credentials, API keys, or user conversations may be exposed

## Credential handling

- Provider credentials and browser-session tokens must never be committed.
- API responses must keep credentials redacted.
- Public deployments should use HTTPS and a strong `MANAGEMENT_SECRET`.
- Restrict the management UI to trusted networks whenever possible.
- Rotate any credential that may have appeared in logs, screenshots, issues, or a public repository.

## Web-account integrations

Web-account providers use user-owned sessions. Treat those sessions as sensitive credentials. Do not share saved account files, browser profiles, or exported configuration files containing credentials.

## Dependency reports

When reporting a dependency issue, include the package name, installed version, advisory link, and whether the vulnerable path is reachable from the gateway.
