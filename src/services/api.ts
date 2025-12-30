import axios from 'axios';
import { store } from '../store/store';

// Replace with your computer's IP address for Android Emulator (localhost works for iOS Simulator)
// For Android Emulator, use 'http://10.0.2.2:8000/api'
// For iOS Simulator, use 'http://localhost:8000/api'
const API_URL = 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to include the token
api.interceptors.request.use(
    (config) => {
        const state = store.getState();
        const token = state.auth.token;
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
