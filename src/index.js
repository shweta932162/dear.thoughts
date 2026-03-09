// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// You can remove import './index.css' if you are using App.css for everything

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);