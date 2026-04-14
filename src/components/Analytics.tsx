import { useEffect } from 'react'

/**
 * 隐私友好的分析脚本注入器。
 * 通过环境变量启用，未配置时完全不加载任何脚本。
 *
 * 支持两种服务，按优先级：
 *   1. Umami:    VITE_UMAMI_SRC + VITE_UMAMI_WEBSITE_ID
 *   2. Plausible: VITE_PLAUSIBLE_DOMAIN (+ 可选 VITE_PLAUSIBLE_SRC)
 */
function Analytics() {
  useEffect(() => {
    if (import.meta.env.DEV) return

    const umamiSrc = import.meta.env.VITE_UMAMI_SRC
    const umamiId = import.meta.env.VITE_UMAMI_WEBSITE_ID
    const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
    const plausibleSrc =
      import.meta.env.VITE_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.js'

    let script: HTMLScriptElement | null = null

    if (umamiSrc && umamiId) {
      script = document.createElement('script')
      script.src = umamiSrc
      script.async = true
      script.defer = true
      script.setAttribute('data-website-id', umamiId)
      document.head.appendChild(script)
    } else if (plausibleDomain) {
      script = document.createElement('script')
      script.src = plausibleSrc
      script.async = true
      script.defer = true
      script.setAttribute('data-domain', plausibleDomain)
      document.head.appendChild(script)
    }

    return () => {
      if (script && script.parentNode) script.parentNode.removeChild(script)
    }
  }, [])

  return null
}

export default Analytics
