/* ==========================================================================
   The Royal Kitchen — Frontend REST API Client
   Uses Vite dev proxy (/api -> http://127.0.0.1:5000) in development.
   ========================================================================== */

const API_BASE = (import.meta.env.VITE_API_URL || '/api').replace(/\/$/, '');
const TOKEN_KEY = 'trk_token_v1';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore */
  }
}

async function request(path, { method = 'GET', body, auth = true } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (auth) {
    const token = getStoredToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const message = data?.error || `Request failed (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return data;
}

export const api = {
  health: () => request('/health', { auth: false }),

  // Auth
  login: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password }, auth: false }),
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: payload, auth: false }),
  me: () => request('/auth/me'),
  listUsers: () => request('/auth/users'),

  // Menu
  getMenu: () => request('/menu', { auth: false }),
  addMenuItem: (item) => request('/menu', { method: 'POST', body: item }),
  updateMenuItem: (id, updates) => request(`/menu/${id}`, { method: 'PUT', body: updates }),
  toggleDishAvailability: (id) => request(`/menu/${id}/availability`, { method: 'PATCH' }),
  deleteMenuItem: (id) => request(`/menu/${id}`, { method: 'DELETE' }),

  // Reservations
  createReservation: (payload) =>
    request('/reservations', { method: 'POST', body: payload, auth: false }),
  getMyReservations: () => request('/reservations/mine'),
  getAllReservations: () => request('/reservations'),
  updateReservationStatus: (id, status) =>
    request(`/reservations/${id}/status`, { method: 'PATCH', body: { status } }),
  deleteReservation: (id) => request(`/reservations/${id}`, { method: 'DELETE' }),

  // Inquiries
  createInquiry: (payload) =>
    request('/inquiries', { method: 'POST', body: payload, auth: false }),
  getAllInquiries: () => request('/inquiries'),
  updateInquiryStatus: (id, status) =>
    request(`/inquiries/${id}/status`, { method: 'PATCH', body: { status } }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE' }),
};
