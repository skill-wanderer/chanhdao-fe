import { getRequestURL, sendRedirect } from 'h3'

/**
 * Redirects trailing-slash library URLs (e.g. /thu-vien/, /thu-vien/<book>/)
 * to their canonical non-trailing-slash path so prerendered files and offline
 * caches match consistently.
 */
export default defineEventHandler((event) => {
  const method = event.method.toUpperCase()
  if (method !== 'GET' && method !== 'HEAD') return

  const url = getRequestURL(event)
  if (!url.pathname.startsWith('/thu-vien/')) return

  const stripped = url.pathname.replace(/\/+$/, '')
  if (stripped && stripped !== url.pathname) {
    return sendRedirect(event, `${stripped}${url.search}`, 301)
  }
})
