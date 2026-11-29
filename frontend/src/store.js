// Demo-mode storage (browser localStorage).
// In production these calls go to the Express + MongoDB backend (see /backend).

const KEYS = {
  agents: "makaanly-agents",
  session: "makaanly-session",
  properties: "makaanly-properties",
  enquiries: "makaanly-enquiries",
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

// --- Agent auth (demo) ---
export function registerAgent({ name, email, phone, password, agency }) {
  const agents = read(KEYS.agents, []);
  if (agents.some((a) => a.email === email.toLowerCase())) {
    return { error: "exists" };
  }
  const agent = {
    id: "agent-" + Date.now(),
    name,
    email: email.toLowerCase(),
    phone,
    password, // demo only — backend uses bcrypt hashes
    agency: agency || "",
    verified: false, // Makaanly team verifies agents before listings go live
  };
  agents.push(agent);
  write(KEYS.agents, agents);
  write(KEYS.session, { id: agent.id, name: agent.name, email: agent.email });
  return { agent };
}

export function loginAgent(email, password) {
  const agents = read(KEYS.agents, []);
  const agent = agents.find(
    (a) => a.email === email.toLowerCase() && a.password === password
  );
  if (!agent) return { error: "invalid" };
  write(KEYS.session, { id: agent.id, name: agent.name, email: agent.email });
  return { agent };
}

export function currentAgent() {
  return read(KEYS.session, null);
}

export function logoutAgent() {
  try {
    localStorage.removeItem(KEYS.session);
  } catch {
    // ignore
  }
}

// --- Agent-added properties ---
export function agentProperties() {
  return read(KEYS.properties, []);
}

export function addProperty(property) {
  const list = agentProperties();
  const item = { ...property, id: "prop-" + Date.now() };
  list.unshift(item);
  write(KEYS.properties, list);
  return item;
}

// --- Enquiries ---
export function sendEnquiry(enquiry) {
  const list = read(KEYS.enquiries, []);
  const item = { ...enquiry, id: "enq-" + Date.now(), date: new Date().toLocaleString() };
  list.unshift(item);
  write(KEYS.enquiries, list);
  return item;
}

export function allEnquiries() {
  return read(KEYS.enquiries, []);
}
