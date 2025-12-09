// frontend/src/services/api.js  (create if missing)
export const API_BASE = "http://127.0.0.1:5000/api";

function normalizeKey(key) {
  // "Final Amount"  -> "finalAmount"
  return key
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((s, i) => i === 0 ? s.toLowerCase() : s[0].toUpperCase() + s.slice(1))
    .join('')
    .replace(/[^a-zA-Z0-9_]/g, ''); // remove other chars
}

function normalizeRow(raw) {
  const out = {};
  for (const k of Object.keys(raw)) {
    out[normalizeKey(k)] = raw[k];
  }
  if (raw._id) out._id = raw._id;
  return out;
}

export async function fetchSales(params = {}) {
  const q = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/sales?${q}`);
  if (!res.ok) throw new Error("Fetch failed");
  const json = await res.json();
  if (json.success && Array.isArray(json.data)) {
    json.data = json.data.map(normalizeRow);
  }
  return json;
}
