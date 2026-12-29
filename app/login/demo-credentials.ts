import type { AuthRole } from "./auth-ui";

const STORAGE_PREFIX = "bloodlink-demo-password:";

function storageKey(role: AuthRole, email: string) {
  return `${STORAGE_PREFIX}${role}:${email.trim().toLowerCase()}`;
}

async function hashPassword(password: string) {
  const digest = await window.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(password),
  );
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function verifyDemoPassword(
  role: AuthRole,
  email: string,
  password: string,
  initialPassword: string,
) {
  const savedHash = window.sessionStorage.getItem(storageKey(role, email));
  if (!savedHash) return password === initialPassword;
  return (await hashPassword(password)) === savedHash;
}

export async function updateDemoPassword(
  role: AuthRole,
  email: string,
  password: string,
) {
  window.sessionStorage.setItem(
    storageKey(role, email),
    await hashPassword(password),
  );
}
