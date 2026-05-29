const BASE_URL = 'http://localhost:5000/api';

export const meetingApi = {
  // --- Meeting Routing Infrastructure ---
  async fetchHistory() {
    const res = await fetch(`${BASE_URL}/meetings`, { credentials: 'include' });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to fetch tracking history');
    return json.data;
  },

  async saveMeeting(payload) {
    const res = await fetch(`${BASE_URL}/meetings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Failed to archive meeting config');
    return json.data;
  },

  // --- Auth Routing Infrastructure ---
  async login(email, password) {
    const res = await fetch(`${BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Authentication rejected');
    return json.data;
  },

  async register(name, email, password) {
    const res = await fetch(`${BASE_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ name, email, password }),
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.message || 'Registration rejected');
    return json.data;
  },

  async logout() {
    const res = await fetch(`${BASE_URL}/users/logout`, {
      method: 'POST',
      credentials: 'include',
    });
    return await res.json();
  }
};