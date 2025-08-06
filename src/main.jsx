// Arquivo: src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import axios from 'axios'; // Importe o axios aqui
import App from './App.jsx';
import './index.css';

// ===> ADICIONE ESTA LINHA MÁGICA <===
axios.defaults.baseURL = 'http://localhost:3001';

axios.interceptors.request.use(config => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);