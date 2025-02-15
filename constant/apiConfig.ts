import axios from 'axios';

const API_BASE_URL = 'http://192.168.1.4:8080/core-api/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
