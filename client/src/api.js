const API_URL = import.meta.env.VITE_API_URL || '';

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getToken() {
    return this.token;
  }

  async request(path, options = {}) {
    const res = await fetch(`${API_URL}/api${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers
      }
    });

    if (!res.ok) {
      if (res.status === 401) {
        this.setToken(null);
        window.location.href = '/login';
        throw new Error('Session expired');
      }
      const error = await res.json().catch(() => ({}));
      throw new Error(error.error || 'Request failed');
    }

    // Handle text responses (like export)
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('text/plain')) {
      return res.text();
    }

    return res.json();
  }

  // Auth
  async login(email, password) {
    const result = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    this.setToken(result.token);
    return result;
  }

  async register(email, password) {
    const result = await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    this.setToken(result.token);
    return result;
  }

  logout() {
    this.setToken(null);
  }

  // Inspections
  getInspections() {
    return this.request('/inspections');
  }

  createInspection(carName, vin) {
    return this.request('/inspections', {
      method: 'POST',
      body: JSON.stringify({ carName, vin })
    });
  }

  getInspection(id) {
    return this.request(`/inspections/${id}`);
  }

  updateInspection(id, data) {
    return this.request(`/inspections/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    });
  }

  updateItems(id, items) {
    return this.request(`/inspections/${id}/items`, {
      method: 'PATCH',
      body: JSON.stringify({ items })
    });
  }

  deleteInspection(id) {
    return this.request(`/inspections/${id}`, { method: 'DELETE' });
  }

  exportInspection(id) {
    return this.request(`/inspections/${id}/export`);
  }

  getChecklistStructure() {
    return this.request('/inspections/checklist/structure');
  }
}

export const api = new ApiClient();
