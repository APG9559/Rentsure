import axios from 'axios';

const api = axios.create({
    baseURL: "https://renstsure-api.onrender.com/auth/",
})

export const googleAuth = (code) => api.get(`/google?code=${code}`);