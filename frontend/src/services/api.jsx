import { API_BASE_URL } from '../constants';

export const apiService = {
  async login(credentials) {
    const response = await fetch(`${API_BASE_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return await response.json();
  },

  async getComplaints(role, userId) {
    const response = await fetch(`${API_BASE_URL}/complaints?role=${role}&userId=${userId}`);
    if (!response.ok) throw new Error('Failed to fetch complaints');
    return await response.json();
  },

  async createComplaint(complaint) {
    const response = await fetch(`${API_BASE_URL}/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(complaint),
    });
    return await response.json();
  },

  async updateComplaintStatus(id, updates) {
    const response = await fetch(`${API_BASE_URL}/complaints/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    return await response.json();
  }
};