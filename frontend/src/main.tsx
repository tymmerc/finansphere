import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#100826',
            color: '#F4F3FF',
            borderRadius: '16px',
            border: '1px solid rgba(255,255,255,0.08)',
          },
        }}
      />
    </>
  </React.StrictMode>
);
