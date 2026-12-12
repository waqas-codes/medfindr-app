import axios from 'axios';

const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const baseURL = rawBaseUrl.replace(/\/+$/, '');

const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export function getApiErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }
  if (error?.code === 'ERR_NETWORK' || !error?.response) {
    return 'Unable to reach the server. Please make sure the backend is running.';
  }
  return error?.message || fallback;
}

export default apiClient;
