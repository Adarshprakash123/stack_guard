/** Mock API delay and credential check. Demo: admin@stackguard.io + Password123 */
const MOCK_EMAIL = "admin@stackguard.io";
const MOCK_PASSWORD = "Password123";

export async function mockLogin(
  email: string,
  password: string
): Promise<{ ok: true } | { ok: false; message: string }> {
  await new Promise((r) => setTimeout(r, 900));

  const normalized = email.trim().toLowerCase();
  if (normalized === MOCK_EMAIL.toLowerCase() && password === MOCK_PASSWORD) {
    return { ok: true };
  }
  return { ok: false, message: "Invalid email or password." };
}
