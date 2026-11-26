import { Router } from 'express'
import { store } from '../store.js'

export const configRouter = Router()

const REDACTED = '__REDACTED__'

/** 对外的配置视图：管理密钥等机密字段只返回占位符。 */
function publicConfig(config: any) {
  if (config?.managementApi?.secret) {
    return {
      ...config,
      managementApi: { ...config.managementApi, secret: REDACTED },
    }
  }
  return config
}

configRouter.get('/config', (_req, res) => {
  try {
    res.json(publicConfig(store.getConfig()))
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})

configRouter.put('/config', (req, res) => {
  try {
    const patch = { ...(req.body || {}) }
    // 客户端把占位符原样回传时，保留真实密钥，只更新其余字段
    if (patch.managementApi?.secret === REDACTED) {
      const { secret: _ignored, ...rest } = patch.managementApi
      const current = (store.getConfig() as any).managementApi || {}
      patch.managementApi = { ...current, ...rest }
    }
    const updated = store.updateConfig(patch)
    res.json(publicConfig(updated))
  } catch (e: any) {
    res.status(500).json({ error: e.message })
  }
})
