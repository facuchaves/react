import axios from 'axios';

export const apiBaseUrl =
  import.meta.env.VITE_REACT_APP_BASE_URL_APIREST || 'http://localhost:8080';

export const apiClient = axios.create({
  baseURL: apiBaseUrl,
});
