const apiBaseUrl = import.meta.env.VITE_API_URL ?? '/api';

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const base = apiBaseUrl.replace(/\/$/, '');

  return `${base}${normalizedPath}`;
}
