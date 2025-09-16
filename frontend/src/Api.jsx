import axios from 'axios';

const API_BASE = 'http://localhost:8000/api'; 

export const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

// CRUD functions
export const fetchStudents = () => api.get('/students/');
export const fetchStudent = (id) => api.get(`/students/${id}/`);
export const createStudent = (data) => api.post('/students/', data);
export const updateStudent = (id, data) => api.put(`/students/${id}/`, data);
export const deleteStudent = (id) => api.delete(`/students/${id}/`);
