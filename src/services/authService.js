// src/services/authService.js
// Mock Keycloak-like auth service. Replace with real Keycloak calls later.

const USERS_KEY = "homewise_users"; // mock user db in localStorage
const TOKEN_KEY = "homewise_token";
const USER_KEY = "homewise_user";

/** helper: load mock users */
function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** helper: save mock users */
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/** register user (mock): returns { success, message } */
export async function register({ username, email, password }) {
  const users = loadUsers();
  if (users.find((u) => u.email === email)) {
    return { success: false, message: "Email đã được sử dụng" };
  }
  const id = Date.now();
  const newUser = { id, username, email, password }; // password stored plain for mock ONLY
  users.push(newUser);
  saveUsers(users);
  // auto-login
  const token = `mock-token-${id}`;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify({ id, username, email }));
  // broadcast event
  window.dispatchEvent(new Event("homewise_auth_change"));
  return { success: true, message: "Đăng ký thành công", user: { id, username, email } };
}

/** login user (mock) */
export async function login({ email, password }) {
  const users = loadUsers();
  const u = users.find((x) => x.email === email && x.password === password);
  if (!u) {
    return { success: false, message: "Email hoặc mật khẩu không đúng" };
  }
  const token = `mock-token-${u.id}`;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify({ id: u.id, username: u.username, email: u.email }));
  window.dispatchEvent(new Event("homewise_auth_change"));
  return { success: true, message: "Đăng nhập thành công", user: { id: u.id, username: u.username, email: u.email } };
}

/** logout */
export function logout() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  window.dispatchEvent(new Event("homewise_auth_change"));
}

/** get current user if logged in */
export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

/** get token */
export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}
