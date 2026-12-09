import axios from 'axios';

// Use localhost for browser testing
export const BASE_URL = 'http://localhost:5000/api';

const API = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default API;