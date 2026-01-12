const API_BASE = import.meta.env.VITE_API_URL || '';

function getToken() {
  return localStorage.getItem('token');
}

async function request(path, options = {}) {
  const url = API_BASE + path;
  const defaultHeaders = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) defaultHeaders.Authorization = `Bearer ${token}`;

  const mergedHeaders = { ...defaultHeaders, ...(options.headers || {}) };
  const finalOptions = { credentials: 'include', ...options, headers: mergedHeaders };

  const res = await fetch(url, finalOptions);
  const text = await res.text().catch(() => '');
  let data = null;
  try { data = text ? JSON.parse(text) : {}; } catch (e) { data = text; }
  if (!res.ok) {
    const err = data || { message: res.statusText };
    throw err;
  }
  return data;
}

export const getProducts = () => request('/api/products');
export const getProduct = (id) => request(`/api/products/${id}`);
export const signup = (data) => request('/api/auth/signup', { method: 'POST', body: JSON.stringify(data) });
export const login = (data) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) });
export const getBlogs = () => request('/api/blogs');
export const createBlog = (data) => request('/api/blogs', { method: 'POST', body: JSON.stringify(data) });
export const updateUserRole = (email, role) => request('/api/users/update', { method: 'POST', body: JSON.stringify({ role, email }) });
export const createOrder = (data) => request('/api/orders', { method: 'POST', body: JSON.stringify(data) });
export const getMyOrders = () => request('/api/orders/me');
export const payOrder = (id) => request(`/api/orders/${id}/pay`, { method: 'POST' });

export default { getProducts, getProduct, signup, login, getBlogs, createBlog, updateUserRole, createOrder, getMyOrders };