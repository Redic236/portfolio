import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/useI18n'

const ABACUS_BASE = 'https://abacus.jasoncameron.dev'
const SESSION_FLAG = 'portfolio-visitor-counted'

/**
 * 基于 abacus.jasoncameron.dev 的免费计数器：
 *  - 首次进入本会话 → /hit 递增并返回新值
 *  - 后续刷新 → /get 仅读取，不重复计数
 * 通过 VITE_COUNTER_NS / VITE_COUNTER_KEY 可覆盖命名空间。
 */
function VisitorCounter() {
  const { t } = useI18n()
  const [count, setCount] = useState<number | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const namespace = import.meta.env.VITE_COUNTER_NS ?? 'yunmo-portfolio'
    const key = import.meta.env.VITE_COUNTER_KEY ?? 'views'
    const counted = sessionStorage.getItem(SESSION_FLAG) === '1'
    const endpoint = counted ? 'get' : 'hit'
    const url = `${ABACUS_BASE}/${endpoint}/${encodeURIComponent(namespace)}/${encodeURIComponent(key)}`

    let cancelled = false
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`))))
      .then((data: { value?: number }) => {
        if (cancelled) return
        if (typeof data.value === 'number') {
          setCount(data.value)
          if (!counted) sessionStorage.setItem(SESSION_FLAG, '1')
        } else {
          setFailed(true)
        }
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
    }
  }, [])

  if (failed) return null

  return (
    <span
      aria-live="polite"
      className="inline-flex items-center gap-2 rounded-full border border-gunmetal-700/60 bg-gunmetal-900/40 px-3 py-1 text-xs text-gunmetal-300 backdrop-blur"
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgb(52,211,153)]"
        aria-hidden
      />
      <span className="uppercase tracking-widest text-gunmetal-500">
        {t.footer.visitors}
      </span>
      <span className="font-mono font-semibold text-gunmetal-100">
        {count === null ? '…' : count.toLocaleString()}
      </span>
    </span>
  )
}

export default VisitorCounter
