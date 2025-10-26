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

export const fetchUsers = (page: number, apiKey: string) =>
  axios.get(`https://reqres.in/api/users?page=${page}`, {
    headers: { 'x-api-key': apiKey },
  });

export const createUser = (data: User, apiKey: string) =>
  axios.post('https://reqres.in/api/users', data, {
    headers: { 'x-api-key': apiKey },
  });

export const updateUser = (id: number, data: User, apiKey: string) =>
  axios.put(`https://reqres.in/api/users/${id}`, data, {
    headers: { 'x-api-key': apiKey },
  });

export const deleteUser = (id: number, apiKey: string) =>
  axios.delete(`https://reqres.in/api/users/${id}`, {
    headers: { 'x-api-key': apiKey },
  });


export default api;
