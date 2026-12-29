export const ADMIN_SESSION_KEY = "bloodlink-demo-admin-session";

export function setAdminSession() {
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, "authenticated");
}

export function hasAdminSession() {
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === "authenticated";
}

export function clearAdminSession() {
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
