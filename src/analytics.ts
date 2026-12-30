/**
 * Counts visits with Cloudflare Web Analytics, which uses no cookies. Cloudflare's automatic setup
 * does not reach this site, and would add the script to the other addresses of the domain.
 */
export function loadAnalytics(hostname: string) {
  // Not in local development or on Cloudflare's temporary address.
  if (hostname !== 'josemcordoba.com') return

  const script = document.createElement('script')
  script.type = 'module'
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  // Not a secret: every visitor's browser receives it.
  script.dataset.cfBeacon = JSON.stringify({ token: '3243dd2e47e34276b02cbe7cd68323ee' })
  document.head.append(script)
}
