import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import {
  generate,
  renderProviderTable,
  renderWebProviderTable,
  validateProviders,
} from './generate-provider-docs.mjs'

const repoRoot = dirname(dirname(fileURLToPath(import.meta.url)))
const providers = JSON.parse(readFileSync(join(repoRoot, 'data/providers.json'), 'utf8'))

test('provider catalog has unique ids and required fields', () => {
  assert.doesNotThrow(() => validateProviders(providers))
})

test('provider table includes built-in API presets', () => {
  const table = renderProviderTable(providers)
  assert.match(table, /Pollinations/)
  assert.match(table, /OpenRouter/)
  assert.match(table, /No sign-up/)
})

test('web provider table separates account-based providers from official APIs', () => {
  const table = renderWebProviderTable(providers)
  assert.match(table, /DeepSeek/)
  assert.match(table, /Web account/)
  assert.doesNotMatch(table, /Pollinations/)
})

test('checked-in generated documentation is current', () => {
  const status = JSON.parse(readFileSync(join(repoRoot, 'data/status.json'), 'utf8'))
  const output = generate(providers, status.generated_at)
  assert.equal(readFileSync(join(repoRoot, 'data/status.json'), 'utf8'), output.statusJson)
  assert.equal(readFileSync(join(repoRoot, 'STATUS.md'), 'utf8'), output.statusMarkdown)
  assert.equal(readFileSync(join(repoRoot, 'docs/providers.md'), 'utf8'), output.providerDocs)
})
