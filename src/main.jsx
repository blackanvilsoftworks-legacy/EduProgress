import './testConnection'; // Debe estar primero
//import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App'; // Ruta corregida (asumiendo que App.jsx está en src/)
import './assets/styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);