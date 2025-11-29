import api from "./api";

// LOGIN
export async function login(data) {
  return await api.post("/auth/login", data);
}

// REGISTER
export async function register(data) {
  return await api.post("/auth/register", data);
}

// SAVE TOKEN + USER
export function saveToken(token, user) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

// READ USER
export function getCurrentUser() {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

// LOGOUT
export function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}

// CHECK IF LOGGED IN
export function isLoggedIn() {
  return !!localStorage.getItem("token");
}
