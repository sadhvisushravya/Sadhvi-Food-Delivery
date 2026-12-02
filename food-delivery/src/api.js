import axios from 'axios';

export const API_URL = (process.env.REACT_APP_API_URL || 'http://localhost:3002').replace(/\/$/, '');

// The free server sleeps when idle, so the first request can take around a minute
const api = axios.create({ baseURL: API_URL, timeout: 70000 });

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
}

export function errorMessage(error) {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  if (!error.response) {
    return 'Could not reach the server. It may be waking up, please try again in a minute.';
  }
  return 'Something went wrong. Please try again.';
}

export default api;
