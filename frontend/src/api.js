const API_BASE = '/api';

export function getAuthToken() {
  return localStorage.getItem('metro_token');
}

export function setAuthToken(token) {
  if (token) {
    localStorage.setItem('metro_token', token);
  } else {
    localStorage.removeItem('metro_token');
  }
}

export function getStoredUser() {
  try {
    const userStr = localStorage.getItem('metro_user');
    return userStr ? JSON.parse(userStr) : null;
  } catch (e) {
    return null;
  }
}

export function setStoredUser(user) {
  if (user) {
    localStorage.setItem('metro_user', JSON.stringify(user));
  } else {
    localStorage.removeItem('metro_user');
  }
}

async function request(endpoint, options = {}) {
  const headers = {
    ...(options.headers || {}),
  };

  const token = getAuthToken();
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  if (!(options.body instanceof FormData) && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorDetail = 'Request failed';
    try {
      const errJson = await response.json();
      errorDetail = errJson.detail || errJson.message || errorDetail;
    } catch (e) {
      errorDetail = response.statusText;
    }
    throw new Error(errorDetail);
  }

  return response.json();
}

export const api = {
  // Auth
  login: async (email, password) => {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    setAuthToken(data.access_token);
    setStoredUser(data.user);
    return data;
  },

  register: async ({ full_name, email, password, confirm_password, department }) => {
    const data = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ full_name, email, password, confirm_password, department }),
    });
    setAuthToken(data.access_token);
    setStoredUser(data.user);
    return data;
  },

  forgotPassword: (email) => {
    return request('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  },

  getMe: () => request('/auth/me'),

  updateProfile: (profile) => {
    return request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(profile),
    });
  },

  changePassword: (current_password, new_password) => {
    return request('/auth/password', {
      method: 'PUT',
      body: JSON.stringify({ current_password, new_password }),
    });
  },

  logout: () => {
    setAuthToken(null);
    setStoredUser(null);
  },

  // Dashboard
  getDashboardStats: () => request('/dashboard/stats'),

  // Documents
  getDocuments: (params = {}) => {
    const searchParams = new URLSearchParams();
    if (params.department) searchParams.append('department', params.department);
    if (params.category) searchParams.append('category', params.category);
    if (params.file_type) searchParams.append('file_type', params.file_type);
    if (params.language) searchParams.append('language', params.language);
    if (params.status) searchParams.append('status', params.status);
    if (params.search) searchParams.append('search', params.search);
    const queryStr = searchParams.toString() ? `?${searchParams.toString()}` : '';
    return request(`/documents${queryStr}`);
  },

  getDocument: (id) => request(`/documents/${id}`),

  uploadDocument: (formData) => {
    return request('/documents/upload', {
      method: 'POST',
      body: formData,
    });
  },

  uploadDocumentsBatch: (formData) => {
    return request('/documents/upload-batch', {
      method: 'POST',
      body: formData,
    });
  },

  getOCRStatus: () => request('/system/ocr-status'),

  deleteDocument: (id) => {
    return request(`/documents/${id}`, {
      method: 'DELETE',
    });
  },

  downloadDocumentUrl: (id) => `${API_BASE}/documents/${id}/download`,

  // AI Summarization
  getSummary: (docId) => request(`/summaries/${docId}`),

  // Ask AI
  askAI: (question, language = 'en', docId = null) => {
    return request('/ask-ai', {
      method: 'POST',
      body: JSON.stringify({
        question,
        language,
        document_id: docId,
      }),
    });
  },

  getChatHistory: () => request('/ask-ai/history'),
  clearChatHistory: () => request('/ask-ai/history', { method: 'DELETE' }),

  // Smart Search
  search: (q, department = null) => {
    const params = new URLSearchParams({ q });
    if (department) params.append('department', department);
    return request(`/search?${params.toString()}`);
  },

  // Intelligent Document Memory
  getDocumentMemory: (q = '') => {
    const query = q ? `?q=${encodeURIComponent(q)}` : '';
    return request(`/document-memory${query}`);
  },

  // Document Conflict Detection
  getConflicts: () => request('/conflicts'),
  verifyConflict: (id, status, notes = '') => {
    return request(`/conflicts/${id}/verify`, {
      method: 'POST',
      body: JSON.stringify({ status, notes }),
    });
  },

  // Hidden Knowledge Discovery
  getHiddenKnowledge: () => request('/hidden-knowledge'),
  triggerPatternDetection: () => request('/hidden-knowledge/detect', { method: 'POST' }),

  // Knowledge Graph
  getKnowledgeGraph: () => request('/knowledge-graph'),

  // Compliance & Alerts
  getAlerts: (department = null, severity = null) => {
    const params = new URLSearchParams();
    if (department) params.append('department', department);
    if (severity) params.append('severity', severity);
    const query = params.toString() ? `?${params.toString()}` : '';
    return request(`/alerts${query}`);
  },
  acknowledgeAlert: (id) => request(`/alerts/${id}/acknowledge`, { method: 'POST' }),

  // Department Workspace
  getDepartmentWorkspace: (deptName) => request(`/departments/${encodeURIComponent(deptName)}`),

  // Smart Shift Handover
  generateShiftHandover: (payload) => {
    return request('/shift-handover/generate', {
      method: 'POST',
      body: JSON.stringify(payload || {}),
    });
  },
  getLatestShiftHandover: () => request('/shift-handover/latest'),
  getShiftHandoverHistory: () => request('/shift-handover/history'),
};
