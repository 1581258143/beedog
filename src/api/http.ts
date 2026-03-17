import axios from 'axios';

export const http = axios.create({
  baseURL: '/',
  timeout: 10000
});

http.interceptors.request.use((config) => {
  // TODO: attach token when login is implemented
  return config;
});

http.interceptors.response.use(
  (resp) => resp,
  (error) => {
    // Could add global error handling or notification here
    return Promise.reject(error);
  }
);

export default http;


