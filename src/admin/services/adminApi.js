const BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'aajaika_admin_token';
const USER_KEY = 'aajaika_admin_user';

export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function getStoredAdminUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setAdminSession(token, user) {
  localStorage.setItem(TOKEN_KEY, token);
  if (user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
}

export function clearAdminSession() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
}

async function request(path, options = {}) {
  const token = getAdminToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    if (!path.includes('/api/admin/auth/login')) {
      clearAdminSession();
    }
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || 'Authentication required. Please sign in again.');
  }

  if (response.status === 403) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || 'Access denied or invalid request.');
  }

  if (!response.ok) {
    const errBody = await response.json().catch(() => ({}));
    throw new Error(errBody.message || `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const adminApi = {
  // Auth
  login: async (email, password) => {
    const data = await request('/api/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAdminSession(data.token, {
      email: data.email,
      role: data.role,
      fullName: data.fullName || 'Admin',
    });
    return data;
  },
  me: () => request('/api/admin/auth/me'),

  // Image Upload
  uploadImage: async (file) => {
    const token = getAdminToken();
    const formData = new FormData();
    formData.append('file', file);
    const response = await fetch(`${BASE_URL}/api/admin/upload`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    if (!response.ok) {
      const errBody = await response.json().catch(() => ({}));
      throw new Error(errBody.message || `Upload failed (${response.status})`);
    }
    return response.json();
  },

  // Dashboard Summary & Events
  getSummary: () => request('/api/admin/content/summary'),
  listEvents: () => request('/api/admin/content/events'),

  // Enquiries
  listEnquiries: ({ status = '', page = 0, size = 20 } = {}) => {
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (status) params.set('status', status);
    return request(`/api/admin/enquiries?${params.toString()}`);
  },
  updateEnquiry: (id, payload) =>
    request(`/api/admin/enquiries/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteEnquiry: (id) =>
    request(`/api/admin/enquiries/${id}`, { method: 'DELETE' }),

  // Features
  listFeatures: () => request('/api/admin/content/features'),
  createFeature: (payload) =>
    request('/api/admin/content/features', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateFeature: (id, payload) =>
    request(`/api/admin/content/features/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteFeature: (id) =>
    request(`/api/admin/content/features/${id}`, { method: 'DELETE' }),

  // Pricing Plans
  listPlans: () => request('/api/admin/content/plans'),
  createPlan: (payload) =>
    request('/api/admin/content/plans', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updatePlan: (id, payload) =>
    request(`/api/admin/content/plans/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deletePlan: (id) =>
    request(`/api/admin/content/plans/${id}`, { method: 'DELETE' }),

  // FAQs
  listFaqs: () => request('/api/admin/content/faqs'),
  createFaq: (payload) =>
    request('/api/admin/content/faqs', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateFaq: (id, payload) =>
    request(`/api/admin/content/faqs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteFaq: (id) =>
    request(`/api/admin/content/faqs/${id}`, { method: 'DELETE' }),

  // Demo Chapters
  listDemoChapters: () => request('/api/admin/content/demo-chapters'),
  createDemoChapter: (payload) =>
    request('/api/admin/content/demo-chapters', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateDemoChapter: (id, payload) =>
    request(`/api/admin/content/demo-chapters/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteDemoChapter: (id) =>
    request(`/api/admin/content/demo-chapters/${id}`, { method: 'DELETE' }),

  // Releases
  listReleases: () => request('/api/admin/releases'),
  publishRelease: (payload) =>
    request('/api/admin/releases', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateRelease: (id, payload) =>
    request(`/api/admin/releases/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }),
  deleteRelease: (id) =>
    request(`/api/admin/releases/${id}`, { method: 'DELETE' }),

  // Site CMS Pages
  listPages: () => request('/api/admin/content/pages'),
  getPage: (pageKey) => request(`/api/admin/content/pages/${encodeURIComponent(pageKey)}`),
  upsertPage: (pageKey, payload) =>
    request(`/api/admin/content/pages/${encodeURIComponent(pageKey)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deletePage: (pageKey) =>
    request(`/api/admin/content/pages/${encodeURIComponent(pageKey)}`, { method: 'DELETE' }),

  // Admin Users & Audit Logs
  listUsers: () => request('/api/admin/users'),
  createUser: (payload) =>
    request('/api/admin/users', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  toggleUserActive: (id) =>
    request(`/api/admin/users/${id}/toggle-active`, { method: 'PATCH' }),
  deleteUser: (id) =>
    request(`/api/admin/users/${id}`, { method: 'DELETE' }),
  listAuditLogs: () => request('/api/admin/audit-logs'),
};
