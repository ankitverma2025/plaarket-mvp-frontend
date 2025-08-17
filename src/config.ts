// src/config.ts
export const BASE =
  (typeof import.meta !== 'undefined' && (import.meta as any)?.env?.VITE_API_URL) ||
  (process.env as any)?.REACT_APP_API_URL ||
  'http://127.0.0.1:8000';   // Default to Django