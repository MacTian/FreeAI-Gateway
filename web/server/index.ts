import express from 'express'
import { store } from './store.js'
import cors from 'cors'
import { existsSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { timingSafeEqual } from 'crypto'
import { setDefaultResultOrder } from 'node:dns'
import * as net from 'node:net'
import { configRouter } from './routes/config.js'
import { getAllSlotStats } from './proxy/concurrencyQueue.js'
import { providersRouter } from './routes/providers.js'
import { accountsRouter } from './routes/accounts.js'
import { proxyRouter } from './routes/proxy.js'
import { keysRouter } from './routes/keys.js'
import { logsRouter } from './routes/logs.js'
import { modelsRouter } from './routes/models.js'
import { appRouter } from './routes/app.js'
import { oauthRouter } from './routes/oauth.js'
import { v1Router } from './routes/v1.js'
import { anthropicRouter } from './routes/anthropic.js'
import { sessionsRouter } from './routes/sessions.js'
import { promptsRouter } from './routes/prompts.js'
import { managementRouter } from './routes/management.js'

// WSL/部分容器没有 IPv6 出口，Node 默认会向 AAAA 发起连接并超时。
// 先按 IPv4 排序，再关掉 happy-eyeballs 双栈竞速；FORCE_IPV4=0 可恢复默认行为。
if (process.env.FORCE_IPV4 !== '0') {
  setDefaultResultOrder('ipv4first')
  try {
    // Node 20+；老版本没有这个导出时忽略
    ;(net as any).setDefaultAutoSelectFamily?.(false)
  } catch { /* 忽略 */ }
}

// 未捕获异常：记录后退出，交给容器/进程管理器重启。
// 继续在未知状态下服务只会把错误扩散到后续请求。
process.on('uncaughtException', (err) => {
  console.error('[Server] Uncaught exception, exiting:', err)
  process.exit(1)
})
process.on('unhandledRejection', (reason) => {
  console.error('[Server] Unhandled rejection:', reason)
})

const app = express()
const PORT = Number(process.env.PORT) || 3000
// 默认只监听本机，避免局域网/公网直接裸奔；容器部署时显式设置 HOST=0.0.0.0
const HOST = process.env.HOST || '127.0.0.1'
// 可选：为 /api 管理面追加一个共享密钥（放在反向代理之后时使用）
const MANAGEMENT_SECRET = (process.env.MANAGEMENT_SECRET || '').trim()
// 可选：允许跨源访问管理面的来源白名单（逗号分隔），默认只允许同源
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || '')
  .split(',')
  .map(s => s.trim())
  .filter(Boolean)
// /v1 每 IP 每分钟请求上限，0 表示关闭
const RATE_LIMIT_PER_MIN = Number(process.env.RATE_LIMIT_PER_MIN ?? 240)

if (process.env.TRUST_PROXY) {
  app.set('trust proxy', process.env.TRUST_PROXY === '1' ? 1 : process.env.TRUST_PROXY)
}

app.disable('x-powered-by')

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer')
  next()
})

// 请求日志中间件 — 放在最前面记录所有请求
app.use((req, _res, next) => {
  const contentLength = parseInt(req.headers['content-length'] || '0', 10)
  console.log(`[HTTP] ${req.method} ${req.path} Content-Length: ${(contentLength / 1024).toFixed(1)}KB`)
  next()
})

function safeEqual(a: string, b: string): boolean {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  if (ba.length !== bb.length) return false
  return timingSafeEqual(ba, bb)
}

const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]'])

/**
 * 同源判定：比较主机名而不是 host:port。
 * 开发模式下前端在 3013、后端在 3000，端口必然不同；
 * 恶意网页的 Origin 是攻击者域名，主机名判定同样能挡住它。
 */
function sameHost(origin: string, host?: string): boolean {
  if (!host) return false
  try {
    const o = new URL(origin)
    const h = new URL(`http://${host}`)
    if (LOOPBACK_HOSTS.has(o.hostname) && LOOPBACK_HOSTS.has(h.hostname)) return true
    return o.hostname === h.hostname
  } catch {
    return false
  }
}

// ── /api 管理面：同源校验 + 可选共享密钥 ──────────────────────────────
// 浏览器驱动式攻击（恶意网页 fetch localhost）在这里被挡住：
// 跨源请求要么 Origin 不匹配被 403，要么不带 Origin 但 Sec-Fetch-Site: cross-site。
app.use('/api', (req, res, next) => {
  const origin = req.headers.origin

  if (origin) {
    if (!ALLOWED_ORIGINS.includes(origin) && !sameHost(origin, req.headers.host)) {
      return res.status(403).json({ error: 'cross-origin request blocked' })
    }
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Vary', 'Origin')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-API-Key, X-Management-Key')
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS')
    if (req.method === 'OPTIONS') return res.status(204).end()
  } else if (req.headers['sec-fetch-site'] === 'cross-site') {
    return res.status(403).json({ error: 'cross-origin request blocked' })
  }

  if (MANAGEMENT_SECRET) {
    const auth = String(req.headers['authorization'] || '')
    const provided = String(req.headers['x-management-key'] || '') ||
      (auth.startsWith('Bearer ') ? auth.slice(7) : '')
    if (!provided || !safeEqual(provided, MANAGEMENT_SECRET)) {
      return res.status(401).json({ error: 'management key required' })
    }
  }

  next()
})

// /v1 面向 CLI/桌面客户端，保持宽松 CORS；访问控制由 API Key 负责
app.use('/v1', cors())

// 管理面请求体上限 1MB；/v1 保留 50MB（agent 客户端会带很长的上下文）
app.use('/api', express.json({ limit: '1mb' }))
app.use('/v1', express.json({ limit: '50mb' }))

// ── /v1 简易限流（进程内存计数，按分钟窗口） ──────────────────────────
const rateBuckets = new Map<string, { count: number; resetAt: number }>()
app.use('/v1', (req, res, next) => {
  if (!RATE_LIMIT_PER_MIN) return next()
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  const now = Date.now()
  const bucket = rateBuckets.get(ip)
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(ip, { count: 1, resetAt: now + 60_000 })
    return next()
  }
  bucket.count += 1
  if (bucket.count > RATE_LIMIT_PER_MIN) {
    res.setHeader('Retry-After', String(Math.ceil((bucket.resetAt - now) / 1000)))
    return res.status(429).json({ error: { message: 'rate limit exceeded', type: 'rate_limit_error' } })
  }
  next()
})
// 定期清理已过期的限流桶，避免 Map 无限增长
setInterval(() => {
  const now = Date.now()
  for (const [ip, bucket] of rateBuckets) {
    if (bucket.resetAt <= now) rateBuckets.delete(ip)
  }
}, 60_000).unref()

app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: Date.now() }))
app.get('/healthz', (_req, res) => res.json({ status: 'ok', timestamp: Date.now() }))
app.get('/api/concurrency', (_req, res) => res.json(getAllSlotStats()))
app.get('/readyz', (_req, res) => {
  const providers = store.getProviders().filter((p: any) => p.enabled)
  const accounts = store.getAccounts().filter((a: any) => a.status === 'active')
  if (providers.length === 0 || accounts.length === 0) {
    return res.status(503).json({ status: 'not_ready', reason: 'no active providers or accounts' })
  }
  res.json({ status: 'ready', providers: providers.length, accounts: accounts.length })
})

app.use('/api', appRouter)
app.use('/api', configRouter)
app.use('/api', providersRouter)
app.use('/api', accountsRouter)
app.use('/api', proxyRouter)
app.use('/api', keysRouter)
app.use('/api', logsRouter)
app.use('/api', modelsRouter)
app.use('/api', oauthRouter)
app.use('/api', sessionsRouter)
app.use('/api', promptsRouter)
app.use('/api', managementRouter)

// OpenAI 兼容 API
app.use('/v1', v1Router)

// Anthropic 兼容 API (Claude Code)
app.use('/v1', anthropicRouter)

// Serve frontend static files (必须放在 /api 和 /v1 路由之后，不然会把 /v1/models 吃成 index.html)
const clientDist = join(dirname(fileURLToPath(import.meta.url)), '../client/dist')
if (existsSync(clientDist)) {
  app.use(express.static(clientDist))
  // SPA fallback
  app.get('*', (req, res, next) => {
    // 只排除真正的后端前缀：'/api-keys' 是前端路由，不能被当成 '/api' 吃掉
    const isBackendPath =
      req.path === '/api' || req.path.startsWith('/api/') ||
      req.path === '/v1' || req.path.startsWith('/v1/') ||
      req.path === '/health' || req.path === '/healthz' || req.path === '/readyz'
    if (isBackendPath) return next()
    res.sendFile(join(clientDist, 'index.html'))
  })
}

app.listen(PORT, HOST, () => {
  console.log(`FreeAI-Gateway Web Server running on http://${HOST}:${PORT}`)
  if (HOST === '0.0.0.0' && !MANAGEMENT_SECRET) {
    console.warn('[Security] Listening on all interfaces without MANAGEMENT_SECRET — the /api console is only protected by same-origin checks. Put it behind an authenticating reverse proxy or set MANAGEMENT_SECRET.')
  }
  const config = store.getConfig()
  if (!config.enableApiKey) {
    console.warn('[Security] API key verification is disabled (enableApiKey=false) — anyone who can reach /v1 can use your accounts.')
  }

  // 启动时重置所有 error 状态账号为 active（error 可能是上次运行时临时失败导致的）
  try {
    const accounts = store.getAccounts()
    let resetCount = 0
    for (const account of accounts) {
      if (account.status === 'error') {
        store.updateAccount(account.id, { status: 'active', errorMessage: '' })
        resetCount++
      }
    }
    if (resetCount > 0) {
      console.log(`[Store] Reset ${resetCount} error account(s) to active on startup`)
    }
  } catch (e) {
    console.error('[Store] Failed to reset error accounts:', e)
  }
})
