import { useEffect } from 'react'

/**
 * 隐私友好的分析脚本注入器。未配置时不加载任何脚本。
 * 支持（按优先级）：
 *   1. Umami:            VITE_UMAMI_SRC + VITE_UMAMI_WEBSITE_ID
 *   2. Plausible:        VITE_PLAUSIBLE_DOMAIN (+ 可选 VITE_PLAUSIBLE_SRC)
 *   3. Cloudflare:       VITE_CLOUDFLARE_BEACON_TOKEN
 */
function Analytics() {
  useEffect(() => {
    if (import.meta.env.DEV) return

    const umamiSrc = import.meta.env.VITE_UMAMI_SRC
    const umamiId = import.meta.env.VITE_UMAMI_WEBSITE_ID
    const plausibleDomain = import.meta.env.VITE_PLAUSIBLE_DOMAIN
    const plausibleSrc =
      import.meta.env.VITE_PLAUSIBLE_SRC ?? 'https://plausible.io/js/script.js'
    const cloudflareToken = import.meta.env.VITE_CLOUDFLARE_BEACON_TOKEN

    const scripts: HTMLScriptElement[] = []

    if (umamiSrc && umamiId) {
      const s = document.createElement('script')
      s.src = umamiSrc
      s.async = true
      s.defer = true
      s.setAttribute('data-website-id', umamiId)
      document.head.appendChild(s)
      scripts.push(s)
    } else if (plausibleDomain) {
      const s = document.createElement('script')
      s.src = plausibleSrc
      s.async = true
      s.defer = true
      s.setAttribute('data-domain', plausibleDomain)
      document.head.appendChild(s)
      scripts.push(s)
    }

    if (cloudflareToken) {
      const s = document.createElement('script')
      s.src = 'https://static.cloudflareinsights.com/beacon.min.js'
      s.defer = true
      s.setAttribute(
        'data-cf-beacon',
        JSON.stringify({ token: cloudflareToken }),
      )
      document.head.appendChild(s)
      scripts.push(s)
    }

    return () => {
      scripts.forEach((s) => s.parentNode?.removeChild(s))
    }
  }, [])

  return null
}

export default Analytics
