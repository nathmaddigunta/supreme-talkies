const BASE = process.env.NEXT_PUBLIC_API_URL;

const getToken = () =>
  typeof window !== 'undefined' ? localStorage.getItem('st_token') : null;

const headers = (extra = {}) => ({
  'Content-Type': 'application/json',
  ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
  ...extra,
});

export const loginAdmin = (email, password) =>
  fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email, password }),
  }).then((r) => r.json());

export const getFilms = (params = '') =>
  fetch(`${BASE}/films?${params}`, { headers: headers() }).then((r) => r.json());

export const getFilm = (id) =>
  fetch(`${BASE}/films/${id}`, { headers: headers() }).then((r) => r.json());

export const createFilm = (formData) =>
  fetch(`${BASE}/films`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  }).then((r) => r.json());

export const updateFilm = (id, formData) =>
  fetch(`${BASE}/films/${id}`, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${getToken()}` },
    body: formData,
  }).then((r) => r.json());

export const deleteFilm = (id) =>
  fetch(`${BASE}/films/${id}`, {
    method: 'DELETE',
    headers: headers(),
  }).then((r) => r.json());
