const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  const contentType = response.headers.get("content-type");

  if (contentType && contentType.includes("application/json")) {
    return response.json();
  }

  return response.text();
}

export const api = {
  getDashboard: () => request("/dashboard"),

  getStations: () => request("/stations"),

  getChargingSessions: () => request("/charging-sessions"),

  getEnergyAnalytics: () => request("/energy"),

  getMaintenance: () => request("/maintenance"),

  getPayments: () => request("/payments"),

  getVehicles: () => request("/vehicles"),

  createStation: (data) =>
    request("/stations", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  createVehicle: (data) =>
    request("/vehicles", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  createMaintenance: (data) =>
    request("/maintenance", {
      method: "POST",
      body: JSON.stringify(data),
    }),
};

export default api;