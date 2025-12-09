// src/services/api.js

const API_BASE_URL = "http://localhost:5000";

export async function fetchTransactions(params = {}) {
  const url = new URL(`${API_BASE_URL}/api/transactions`);

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;

    if (Array.isArray(value)) {
      if (value.length === 0) return;
      url.searchParams.set(key, value.join(","));
    } else {
      url.searchParams.set(key, value);
    }
  });

  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error("Failed to fetch transactions");
  }
  return res.json(); // { data, total, page, pageSize }
}
