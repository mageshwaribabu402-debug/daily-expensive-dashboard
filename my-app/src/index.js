import React from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';
import App from './App';

// Uncaught error varaama iruka target clean setup:
const rootElement = document.getElementById('root') || document.getElementById('app') || document.body;
const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);