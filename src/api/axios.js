import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:8081',
});

API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        // Nettoie le token des guillemets si présents
        const cleanToken = token.replace(/^"|"$/g, '');
        config.headers.Authorization = `Bearer ${cleanToken}`;
    }
    return config;
});

export default API;