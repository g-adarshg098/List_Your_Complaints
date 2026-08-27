const API_BASE = '/api';

export const fetchDashboardStats = async () => {
  const res = await fetch(`${API_BASE}/dashboard/stats`);
  if (!res.ok) throw new Error('Failed to fetch dashboard stats');
  return res.json();
};

export const fetchProblems = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.status && filters.status !== 'All') params.append('status', filters.status);
  if (filters.category && filters.category !== 'All') params.append('category', filters.category);
  if (filters.priority && filters.priority !== 'All') params.append('priority', filters.priority);
  if (filters.search) params.append('search', filters.search);

  const res = await fetch(`${API_BASE}/problems?${params.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch problems');
  return res.json();
};

export const fetchProblemById = async (id) => {
  const res = await fetch(`${API_BASE}/problems/${id}`);
  if (!res.ok) throw new Error('Failed to fetch problem details');
  return res.json();
};

export const createProblem = async (formData) => {
  const res = await fetch(`${API_BASE}/problems`, {
    method: 'POST',
    body: formData // multipart/form-data for image upload
  });
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to submit problem');
  }
  return res.json();
};

export const updateProblemStatus = async (id, status) => {
  const res = await fetch(`${API_BASE}/problems/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update status');
  return res.json();
};

export const previewAI = async (title, description, location) => {
  const res = await fetch(`${API_BASE}/problems/preview-ai`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description, location })
  });
  if (!res.ok) throw new Error('Failed to preview AI analysis');
  return res.json();
};
