import { API_BASE } from './site'

// Customer portal requests. Same endpoints, verbs, bodies and
// `servoM0<token>` authorization header the site already used; every call now
// goes to the SERVO API only.
const authHeader = () => ({ authorization: `servoM0${localStorage.getItem('authToken')}` })

export async function portalRequest(path, { method = 'GET', body, auth = true } = {}) {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(auth ? authHeader() : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    })
    let data = null
    try {
      data = await res.json()
    } catch {
      data = null
    }
    // The session is no longer valid (API answers 401): sign out and go to the sign-in page.
    if (auth && res.status === 401) {
      localStorage.removeItem('authToken')
      if (!window.location.pathname.startsWith('/login')) window.location.assign('/login')
    }
    return { ok: res.ok, status: res.status, data, message: data?.message || '' }
  } catch {
    return { ok: false, status: 0, data: null, message: '' }
  }
}

export const portalApi = {
  playlists: () => portalRequest('/playList/get'),
  activate: (id) => portalRequest(`/playList/active/${id}`, { method: 'PUT', auth: false }),
  remove: (id) => portalRequest(`/playList/delete/${id}`, { method: 'DELETE' }),
  checkPassword: (id, password) => portalRequest(`/playList/checkPassword/${id}`, { method: 'POST', body: { password } }),
  add: (body) => portalRequest('/playList/add', { method: 'POST', body }),
  update: (id, body) => portalRequest(`/playList/update/${id}`, { method: 'PUT', body }),
  switchMac: (macAddress) => portalRequest('/user/switch', { method: 'POST', body: { macAddress } }),
  setParentPin: (pin, currentPin) => portalRequest('/lock/addParentPin', { method: 'PUT', body: { pin, currentPin: currentPin || undefined } }),
  userInfo: () => portalRequest('/user/userInfo'),
}

