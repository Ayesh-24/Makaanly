// Makaanly frontend data layer — talks to the live Express + MongoDB backend.
// Sample listings (src/data/properties.js) are shown alongside real API listings.

const API = import.meta.env.VITE_API_URL || "https://makaanly-api.vercel.app/api";

const KEYS = {
  session: "makaanly-session",
  token: "makaanly-token",
  enquiries: "makaanly-enquiries",
  favorites: "makaanly-favorites",
};

const GRADIENTS = {
  house: "linear-gradient(150deg,#bbd8c2,#5b8f6e)",
  plot: "linear-gradient(150deg,#f3d9ae,#c98f3d)",
  shop: "linear-gradient(150deg,#a8d3de,#3d7f96)",
  office: "linear-gradient(150deg,#d3c2e8,#7c5ba8)",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

function authHeaders() {
  const token = read(KEYS.token, null);
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function api(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { "Content-Type": "application/json", ...authHeaders(), ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

function saveSession(data) {
  const agent = {
    id: data.user.id,
    name: data.user.name,
    email: data.user.email,
    verified: data.user.verified,
  };
  write(KEYS.token, data.token);
  write(KEYS.session, agent);
  return agent;
}

function waPhone(phone) {
  const digits = (phone || "").replace(/[^0-9]/g, "");
  return digits.startsWith("0") ? "92" + digits.slice(1) : digits;
}

// Map a backend property document to the shape the UI components use.
export function mapProperty(p) {
  return {
    id: p._id,
    title: p.title,
    category: p.category,
    purpose: p.purpose,
    price: p.price,
    area: p.area,
    areaUnit: p.areaUnit,
    beds: p.beds || 0,
    baths: p.baths || 0,
    location: p.location,
    description: p.description || "",
    images: p.images || [],
    agentName: (p.agent && p.agent.name) || "Agent",
    agentPhone: waPhone(p.agent && p.agent.phone),
    verified: !!(p.agent && p.agent.verified),
    sample: false,
    gradient: GRADIENTS[p.category] || GRADIENTS.house,
  };
}

// --- Agent auth (live API) ---
export async function registerAgent({ name, email, phone, password, agency }) {
  try {
    const { ok, data } = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, phone, password, agency }),
    });
    if (!ok) {
      return { error: (data.message || "").includes("already exists") ? "exists" : "failed", message: data.message };
    }
    return { agent: saveSession(data) };
  } catch {
    return { error: "failed" };
  }
}

export async function loginAgent(email, password) {
  try {
    const { ok, data } = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    if (!ok) return { error: "invalid" };
    return { agent: saveSession(data) };
  } catch {
    return { error: "failed" };
  }
}

export function currentAgent() {
  return read(KEYS.session, null);
}

export function logoutAgent() {
  try {
    localStorage.removeItem(KEYS.session);
    localStorage.removeItem(KEYS.token);
  } catch {
    // ignore
  }
}

// --- Properties (live API) ---
export async function fetchProperties() {
  try {
    const { ok, data } = await api("/properties");
    return ok && Array.isArray(data) ? data.map(mapProperty) : [];
  } catch {
    return [];
  }
}

export async function fetchProperty(id) {
  try {
    const { ok, data } = await api("/properties/" + id);
    return ok && data && data._id ? mapProperty(data) : null;
  } catch {
    return null;
  }
}

export async function addProperty(property) {
  try {
    const { ok, data } = await api("/properties", {
      method: "POST",
      body: JSON.stringify({
        title: property.title,
        category: property.category,
        purpose: property.purpose,
        price: property.price,
        area: property.area,
        areaUnit: property.areaUnit,
        beds: property.beds,
        baths: property.baths,
        location: property.location,
        description: property.description,
        images: property.images || [],
      }),
    });
    if (!ok) return { error: data.message || "failed" };
    return { item: data };
  } catch {
    return { error: "failed" };
  }
}

// --- Enquiries ---
// Real listings go to the API; sample listings (demo data) are kept locally.
export async function sendEnquiry(enquiry) {
  if (String(enquiry.propertyId).startsWith("sample-")) {
    const list = read(KEYS.enquiries, []);
    const item = { ...enquiry, id: "enq-" + Date.now(), date: new Date().toLocaleString() };
    list.unshift(item);
    write(KEYS.enquiries, list);
    return item;
  }
  try {
    const { data } = await api("/enquiries", {
      method: "POST",
      body: JSON.stringify({
        propertyId: enquiry.propertyId,
        name: enquiry.name,
        phone: enquiry.phone,
        message: enquiry.message,
      }),
    });
    return data;
  } catch {
    return null;
  }
}

export function allEnquiries() {
  return read(KEYS.enquiries, []);
}

export async function fetchMyEnquiries() {
  try {
    const { ok, data } = await api("/enquiries/mine");
    if (!ok || !Array.isArray(data)) return null;
    return data.map((e) => ({
      id: e._id,
      propertyTitle: (e.property && e.property.title) || "Property",
      name: e.name,
      phone: e.phone,
      message: e.message,
      date: new Date(e.createdAt).toLocaleString(),
    }));
  } catch {
    return null;
  }
}

// --- Favorites (saved properties, kept on this device) ---
export function favoriteIds() {
  const list = read(KEYS.favorites, []);
  return Array.isArray(list) ? list : [];
}

export function isFavorite(id) {
  return favoriteIds().includes(id);
}

export function toggleFavorite(id) {
  const list = favoriteIds();
  const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
  write(KEYS.favorites, next);
  return next.includes(id);
}
