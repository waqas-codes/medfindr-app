import apiClient from './axios';

export async function loginUser({ email, password }) {
  const response = await apiClient.post('/user/login', { email, password });
  return response.data;
}

export async function registerUser(payload) {
  const response = await apiClient.post('/user/register', payload);
  return response.data;
}

export async function getCurrentUser() {
  const response = await apiClient.post('/user/get-user');
  return response.data;
}

export async function logoutUser() {
  const response = await apiClient.post('/user/logout');
  return response.data;
}
