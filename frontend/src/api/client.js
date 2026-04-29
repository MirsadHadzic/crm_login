const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const token = localStorage.getItem("crm_token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ error: "Request failed" }));
    if (response.status === 401) {
      localStorage.removeItem("crm_token");
      localStorage.removeItem("crm_user");
    }
    throw new Error(errorBody.error || "Request failed");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export const apiClient = {
  register: (payload) =>
    request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  login: (payload) =>
    request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  getDashboard: () => request("/dashboard"),
  getCompanies: () => request("/companies"),
  createCompany: (payload) =>
    request("/companies", { method: "POST", body: JSON.stringify(payload) }),
  updateCompany: (id, payload) =>
    request(`/companies/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteCompany: (id) => request(`/companies/${id}`, { method: "DELETE" }),
  getCustomers: () => request("/customers"),
  getCustomerById: (id) => request(`/customers/${id}`),
  createCustomer: (payload) =>
    request("/customers", { method: "POST", body: JSON.stringify(payload) }),
  updateCustomer: (id, payload) =>
    request(`/customers/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteCustomer: (id) => request(`/customers/${id}`, { method: "DELETE" }),
  createInteraction: (payload) =>
    request("/interactions", { method: "POST", body: JSON.stringify(payload) }),
};
