import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
    baseURL: API_BASE,
    headers: { 'Content-Type': 'application/json' },
});

// Women
export const getAllWomen = () => api.get('/women').then((r) => r.data);
export const getWomanById = (id) => api.get(`/women/${id}`).then((r) => r.data);
export const getFeaturedWoman = () => api.get('/women/featured').then((r) => r.data);

// Chat
export const sendMessage = (womanId, message, chatHistory = [], sessionId = null) =>
    api.post('/chat', { womanId, message, chatHistory, sessionId }).then((r) => r.data);

// Ask Legend
export const askLegend = (message) =>
    api.post('/chat/ask-legend', { message }).then((r) => r.data);

export default api;
