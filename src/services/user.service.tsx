import axios from './axios.service.tsx';

export function registerService(userData: any) {
  return axios.post('/register', userData);
}