import api from './api';

export async function checkAdminExists() {
  const { data } = await api.get('/auth/admin-exists');
  return data.adminExists;
}

export async function registerAdmin(payload) {
  const { data } = await api.post('/auth/register', payload);
  return data;
}

export async function loginAdmin(payload) {
  const { data } = await api.post('/auth/login', payload);
  return data;
}

export async function fetchCurrentUser() {
  const { data } = await api.get('/auth/me');
  return data.user;
}
