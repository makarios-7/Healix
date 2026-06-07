import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// إنشاء الجذر (Root) وضخ تطبيق React داخل عنصر الـ DOM الذي يحمل id='root'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* تطبيق App هو اللي شايل الـ Provider والـ Router دلوقتي */}
    <App />
  </React.StrictMode>
);