import axios from "axios";

let cachedToken: string | null = null;

export const clearToken = () => { cachedToken = null; };

async function getToken() {
  if (cachedToken) return cachedToken;
  try {
    const res = await fetch("/api/token");
    if (!res.ok) return null;
    const data = await res.json();
    cachedToken = data.token;
    return cachedToken;
  } catch {
    return null;
  }
}

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) clearToken();
    return Promise.reject(err);
  }
);

export default api;