const URL = process.env.REACT_APP_SUPABASE_URL || "";
const KEY = process.env.REACT_APP_SUPABASE_ANON_KEY || "";
const SESSION_KEY = "porch21_admin_session";

export const isBackendConfigured = () => Boolean(URL && KEY);
const saveSession = (session) => localStorage.setItem(SESSION_KEY, JSON.stringify(session));
export const getSession = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    const params = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = params.get("access_token");
    if (accessToken) {
      const session = {
        access_token: accessToken,
        refresh_token: params.get("refresh_token"),
        token_type: params.get("token_type") || "bearer",
        expires_in: Number(params.get("expires_in") || 3600),
        type: params.get("type") || "",
      };
      saveSession(session);
      return session;
    }
    return saved;
  } catch { return null; }
};
const headers = (token, extra = {}) => ({ apikey: KEY, Authorization: `Bearer ${token || KEY}`, ...extra });
const request = async (path, options = {}, token = null) => {
  if (!isBackendConfigured()) throw new Error("El panel todavía no está conectado a su base de datos.");
  const response = await fetch(`${URL}${path}`, { ...options, headers: headers(token, options.headers || {}) });
  const body = await response.text();
  let data = null;
  try { data = body ? JSON.parse(body) : null; } catch { data = body; }
  if (!response.ok) throw new Error(data?.message || data?.msg || data?.hint || data?.error_description || `Error ${response.status}`);
  return data;
};
export async function updatePassword(password, token) {
  return request("/auth/v1/user", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  }, token);
}
export async function signIn(email, password) {
  const data = await request("/auth/v1/token?grant_type=password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
  saveSession(data);
  return data;
}
export function signOut() { localStorage.removeItem(SESSION_KEY); }
export async function listProducts(token) {
  return request("/rest/v1/products?select=*&active=eq.true&order=sort_order.asc,name.asc", {}, token);
}
export async function listAllProducts(token) {
  return request("/rest/v1/products?select=*&order=sort_order.asc,name.asc", {}, token);
}
export async function saveProduct(product, token) {
  const editing = Boolean(product.id);
  const payload = { ...product, updated_at: new Date().toISOString() };
  if (!editing) delete payload.id;
  return request(`/rest/v1/products${editing ? `?id=eq.${product.id}` : ""}`, {
    method: editing ? "PATCH" : "POST",
    headers: { "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify(payload),
  }, token);
}
export async function saveProducts(products, token) {
  const payload = products.map(({ id, ...product }) => ({ ...product, updated_at: new Date().toISOString() }));
  return request("/rest/v1/products", {
    method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify(payload),
  }, token);
}
export async function removeProduct(id, token) {
  return request(`/rest/v1/products?id=eq.${id}`, { method: "DELETE" }, token);
}
export async function getBusinessSettings(token = null) {
  const rows = await request("/rest/v1/business_settings?select=*&id=eq.1", {}, token);
  return rows?.[0] || null;
}
export async function saveBusinessSettings(hours, token) {
  return request("/rest/v1/business_settings?id=eq.1", {
    method: "PATCH", headers: { "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify({ hours, updated_at: new Date().toISOString() }),
  }, token);
}
export async function uploadProductImage(file, token) {
  const safeName = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
  const path = `${Date.now()}-${safeName}`;
  await request(`/storage/v1/object/product-photos/${path}`, {
    method: "POST", headers: { "Content-Type": file.type || "application/octet-stream", "x-upsert": "false" }, body: file,
  }, token);
  return `${URL}/storage/v1/object/public/product-photos/${path}`;
}
export async function verifyAdmin(token) {
  const rows = await request("/rest/v1/admin_users?select=user_id&limit=1", {}, token);
  return Array.isArray(rows) && rows.length > 0;
}
