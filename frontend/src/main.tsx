// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import axios from 'axios';
import FormError from './utils/FormError.ts';
import UnAuthorizedError from './utils/UnAuthorizedError.ts';
import ServerError from './utils/ServerError.ts';

document.documentElement.dataset.theme = localStorage.getItem('app-theme') === 'dark' ? 'dark' : 'light';

axios.interceptors.response.use(response => response.data, error => {
  if (!axios.isAxiosError(error) || !error.response) {
    return Promise.reject(new Error("Something went wrong"));
  };

  const status = error.response.status;
  if (status == 400) {
    return Promise.reject(new FormError(error.response.data.message, error.response.data.errors));
  }

  if (status == 401) {
    return Promise.reject(new UnAuthorizedError(error.response?.data?.message));
  }

  if (status >= 500) {
    return Promise.reject(new ServerError());
  }

  return Promise.reject(new Error("Something went wrong"));
});

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  <App />
  // </StrictMode>,
)
