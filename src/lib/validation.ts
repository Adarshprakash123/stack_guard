const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | null {
  const t = email.trim();
  if (!t) return "Email is required";
  if (!EMAIL_RE.test(t)) return "Enter a valid email address";
  return null;
}

export function validatePassword(password: string): string | null {
  if (!password) return "Password is required";
  if (password.length < 8)
    return "Password must be at least 8 characters";
  if (!/[a-zA-Z]/.test(password))
    return "Password must include at least one letter";
  if (!/[0-9]/.test(password))
    return "Password must include at least one number";
  return null;
}
