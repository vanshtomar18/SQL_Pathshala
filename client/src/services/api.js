import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const fetchAssignments = () => api.get('/assignments');
export const fetchAssignment = (id) => api.get(`/assignments/${id}`);
export const executeQuery = (query, assignmentId) =>
    api.post('/query/execute', { query, assignmentId });
export const getHint = ({ question, userQuery, tableSchemas, errorMessage }) =>
    api.post('/hints', { question, userQuery, tableSchemas, errorMessage });
export const fetchAttempts = (assignmentId) =>
    api.get(`/attempts/${assignmentId}`);

export default api;
