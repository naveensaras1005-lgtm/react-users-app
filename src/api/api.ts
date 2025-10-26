import axios from 'axios';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface User {
  id?: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar?: string;
}

const api = axios.create({
  baseURL: 'https://reqres.in/api',
  headers: {
          'x-api-key': 'reqres-free-v1',
        },
});

export const loginUser = (credentials: LoginCredentials) =>
  api.post('/login', credentials);

export const fetchUsers = (page = 1) => api.get(`/users?page=${page}`);
export const createUser = (data: User) => api.post('/users', data);
export const updateUser = (id: number, data: User) => api.put(`/users/${id}`, data);
export const deleteUser = (id: number) => api.delete(`/users/${id}`);

export default api;
