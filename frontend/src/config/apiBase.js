const normalizeBaseUrl = (value) => value.replace(/\/+$/, '');

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL = normalizeBaseUrl(configuredBaseUrl || '/api');

export const buildApiUrl = (path = '') => {
  if (!path) {
    return API_BASE_URL;
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const cleanedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${cleanedPath}`;
};