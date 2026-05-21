const API_BASE = import.meta.env.VITE_API_URL || "";
const TOKEN_KEY = "auth_token";
const ROLE_KEY = "user_role";

function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token, role = null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
    if (role) {
      localStorage.setItem(ROLE_KEY, role);
    }
  } else {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
  }
}

export function isAuthenticated() {
  return Boolean(getToken());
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
    }
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  } catch {
    throw new Error(
      "Не удалось связаться с сервером. Запустите backend (порт 3000) или docker-compose up."
    );
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Ошибка запроса (${response.status})`);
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
