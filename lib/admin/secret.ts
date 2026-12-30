// Shared by middleware (edge) and the server. In production there is no
// fallback: without a real secret nobody can sign in or forge a session.
export function sessionSecret(): Uint8Array {
  const value = process.env.ADMIN_JWT_SECRET;
  if (value && value.length >= 32) return new TextEncoder().encode(value);
  if (process.env.NODE_ENV === "production") {
    throw new Error("ADMIN_JWT_SECRET must be set to at least 32 characters.");
  }
  return new TextEncoder().encode("dev-secret-replace-in-production-minimum-32!");
}

export const SESSION_COOKIE = "ada_admin";
