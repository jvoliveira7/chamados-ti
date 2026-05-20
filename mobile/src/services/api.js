import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  timeout: 10000,
});

// Futuramente: incluir token JWT via AsyncStorage
api.interceptors.request.use(config => config);

export default api;
