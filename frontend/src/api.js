const API_BASE = import.meta.env.VITE_API_URL || "";
const TOKEN_KEY = "auth_token";
const ROLE_KEY = "user_role";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

function getRole() {
  return localStorage.getItem(ROLE_KEY);
}

export function setToken(token, role = null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    if (role) {
      localStorage.setItem(ROLE_KEY, role);
    }
    console.log("Token saved to localStorage");
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    console.log("Token removed from localStorage");
  }
}

export function isAuthenticated() {
  return Boolean(getToken());
}

export function isAdmin() {
  return getRole() === "admin";
}

async function request(path, options = {}) {
  const headers = { ...options.headers };
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (options.auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
      console.log("Authorization header added for", path);
    } else {
      console.warn("No token available for authenticated request", path);
    }
  }

  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "Ошибка запроса");
  }

  return data;
}

export const api = {
  login: (username, password) =>
    request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),

  getProducts: () => request("/api/products"),
  getCategories: () => request("/api/categories"),

  getAdminData: () => request("/api/admin/products", { auth: true }),
  createProduct: (body) =>
    request("/api/admin/products", {
      method: "POST",
      auth: true,
      body: JSON.stringify(body),
    }),
  updateProduct: (id, body) =>
    request(`/api/admin/products/${id}`, {
      method: "PUT",
      auth: true,
      body: JSON.stringify(body),
    }),
  deleteProduct: (id) =>
    request(`/api/admin/products/${id}`, { method: "DELETE", auth: true }),

  getStatistics: () => request("/api/admin/statistics", { auth: true }),
  getCategoryStats: () => request("/api/admin/category-stats", { auth: true }),
  getPriceStats: () => request("/api/admin/price-stats", { auth: true }),

  submitConsultation: (body) =>
    request("/api/consultations", { method: "POST", body: JSON.stringify(body) }),
  submitContact: (body) =>
    request("/api/contacts", { method: "POST", body: JSON.stringify(body) }),
};
