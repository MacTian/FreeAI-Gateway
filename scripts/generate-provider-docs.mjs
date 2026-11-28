import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const providersPath = join(repoRoot, 'data/providers.json')
const catalogMetaPath = join(repoRoot, 'data/catalog-meta.json')
const statusJsonPath = join(repoRoot, 'data/status.json')
const statusMarkdownPath = join(repoRoot, 'STATUS.md')
const providerDocsPath = join(repoRoot, 'docs/providers.md')

const REQUIRED_FIELDS = [
  'id',
  'name',
  'kind',
  'upstream',
  'protocols',
  'keyRequired',
  'creditCard',
  'freeTier',
  'status',
]

function escapeCell(value) {
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ')
}

export function validateProviders(providers) {
  if (!Array.isArray(providers) || providers.length === 0) {
    throw new Error('Provider catalog must be a non-empty array')
  }

  const ids = new Set()
  for (const [index, provider] of providers.entries()) {
    for (const field of REQUIRED_FIELDS) {
      if (!(field in provider)) {
        throw new Error(`Provider at index ${index} is missing ${field}`)
      }
    }
    if (!['api', 'web'].includes(provider.kind)) {
      throw new Error(`Provider ${provider.id} has invalid kind ${provider.kind}`)
    }
    if (ids.has(provider.id)) {
      throw new Error(`Duplicate provider id: ${provider.id}`)
    }
    ids.add(provider.id)
  }

  return providers
}

export function renderProviderTable(providers) {
  const rows = providers
    .filter(provider => provider.kind === 'api')
    .map(provider => {
      const keyNeeded = provider.keyRequired ? 'Yes' : 'No sign-up'
      return `| **${escapeCell(provider.name)}** | \`${escapeCell(provider.upstream)}\` | ${keyNeeded} | ${escapeCell(provider.freeTier)} |`
    })

  return [
    '| Preset | Upstream | Key needed | Free tier |',
    '|---|---|---|---|',
    ...rows,
  ].join('\n')
}

export function renderWebProviderTable(providers) {
  const rows = providers
    .filter(provider => provider.kind === 'web')
    .map(provider => {
      return `| **${escapeCell(provider.name)}** | Web account | ${escapeCell(provider.notes)} |`
    })

  return [
    '| Provider | Type | Notes |',
    '|---|---|---|',
    ...rows,
  ].join('\n')
}

export function renderStatusMarkdown(providers, generatedAt = new Date().toISOString()) {
  const api = providers.filter(provider => provider.kind === 'api').length
  const web = providers.filter(provider => provider.kind === 'web').length
  const verified = providers.filter(provider => provider.status === 'operational').length
  const unverified = providers.filter(provider => provider.status === 'unverified').length

  const rows = providers.map(provider => {
    const checked = provider.lastVerifiedAt || 'Never'
    return `| ${escapeCell(provider.name)} | ${provider.status} | ${checked} | ${escapeCell(provider.freeTier)} |`
  })

  return `# FreeAI-Gateway Provider Status

> Last generated: ${generatedAt}
>
> This file is generated from \`data/providers.json\`. Run \`npm run docs:generate\` after changing provider metadata.

## Summary

| Metric | Value |
|---|---:|
| Total providers | ${providers.length} |
| Built-in API presets | ${api} |
| Web-account providers | ${web} |
| Verified operational | ${verified} |
| Unverified | ${unverified} |

## Verification policy

- \`operational\`: a live request succeeded against the provider's documented protocol.
- \`degraded\`: the provider is reachable but rate-limited or returning partial failures.
- \`auth_expired\`: the configured account needs a new login or token.
- \`rate_limited\`: the provider responded with a rate-limit error.
- \`offline\`: the provider could not be reached.
- \`unverified\`: metadata exists, but no recent live check has been recorded.

This project does not claim that every provider is always available. Free tiers, model IDs, and web sessions change frequently.

## Provider matrix

| Provider | Status | Last verified | Free tier |
|---|---|---|---|
${rows.join('\n')}

## Reproduce

\`\`\`bash
npm run docs:generate
npm run docs:check
\`\`\`
`
}

export function renderProviderDocs(providers) {
  return `# Provider Catalog

This catalog is generated from \`data/providers.json\`.

## Built-in API presets

${renderProviderTable(providers)}

## Web-account providers

These providers use a user's own web session. They are not official public APIs. Use them only with accounts you control and in accordance with each provider's terms.

${renderWebProviderTable(providers)}
`
}

function buildStatus(providers, generatedAt) {
  const summary = {
    total_providers: providers.length,
    api_presets: providers.filter(provider => provider.kind === 'api').length,
    web_accounts: providers.filter(provider => provider.kind === 'web').length,
    operational: providers.filter(provider => provider.status === 'operational').length,
    unverified: providers.filter(provider => provider.status === 'unverified').length,
  }

  return {
    generated_at: generatedAt,
    source: 'data/providers.json',
    methodology:
      'Metadata is maintained in-repo. Status values are updated only after a live protocol check; unverified entries must not be presented as operational.',
    summary,
    providers: providers.map(provider => ({
      id: provider.id,
      name: provider.name,
      kind: provider.kind,
      status: provider.status,
      last_verified_at: provider.lastVerifiedAt,
      protocols: provider.protocols,
      free_tier: provider.freeTier,
    })),
  }
}

export function generate(providers, generatedAt = new Date().toISOString()) {
  validateProviders(providers)
  return {
    statusJson: `${JSON.stringify(buildStatus(providers, generatedAt), null, 2)}\n`,
    statusMarkdown: renderStatusMarkdown(providers, generatedAt),
    providerDocs: renderProviderDocs(providers),
  }
}

function main() {
  const providers = validateProviders(JSON.parse(readFileSync(providersPath, 'utf8')))
  const meta = JSON.parse(readFileSync(catalogMetaPath, 'utf8'))
  const output = generate(providers, meta.updated_at)
  if (process.argv.includes('--check')) {
    const targets = [
      [statusJsonPath, output.statusJson],
      [statusMarkdownPath, output.statusMarkdown],
      [providerDocsPath, output.providerDocs],
    ]
    const stale = targets.filter(([path, expected]) => {
      try {
        return readFileSync(path, 'utf8') !== expected
      } catch {
        return true
      }
    })
    if (stale.length > 0) {
      console.error(`Generated provider documentation is stale: ${stale.map(([path]) => path).join(', ')}`)
      process.exit(1)
    }
    console.log(`Provider documentation is current (${providers.length} providers)`)
    return
  }
  writeFileSync(statusJsonPath, output.statusJson)
  writeFileSync(statusMarkdownPath, output.statusMarkdown)
  writeFileSync(providerDocsPath, output.providerDocs)
  console.log(`Generated ${providers.length} providers in data/status.json, STATUS.md, and docs/providers.md`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main()
}
