// One place for the API address and public contact details used across the site.
// Production API by default; VITE_API_URL overrides it for local or staging builds.
export const API_BASE = import.meta.env?.VITE_API_URL || 'https://servo-back.onrender.com'

// Public contact channels (same as the SERVO Player reference site): WhatsApp,
// email and Telegram. There is no separate call line.
export const CONTACT = {
  email: 'contact@servoplayer-partners.com',
  whatsappNumber: '201224906650',
  whatsappDisplay: '+20 122 490 6650',
  whatsappHandle: '@SERVO_Player',
  telegramUrl: 'https://t.me/ServoPlayer',
  telegramLabel: 't.me/ServoPlayer',
}

/** wa.me link with a prefilled message. */
export const whatsappLink = (text) =>
  `https://wa.me/${CONTACT.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

/** Fills {placeholders} in a translated string. */
export const fill = (template = '', values = {}) =>
  template.replace(/\{(\w+)\}/g, (_, key) => (values[key] ?? `{${key}}`))

/** GET helper for public endpoints; resolves to { ok, status, data }. */
export async function getJson(path, { signal } = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, { signal })
    let data = null
    try {
      data = await res.json()
    } catch {
      data = null
    }
    return { ok: res.ok, status: res.status, data }
  } catch (error) {
    if (error?.name === 'AbortError') return { ok: false, aborted: true, status: 0, data: null }
    return { ok: false, status: 0, data: null }
  }
}
