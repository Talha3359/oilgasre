import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest } from 'next/server';

const ADMIN_TOKEN_COOKIE = 'admin_token';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@oilgasre.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '@Abc123456';
const JWT_SECRET = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || 'admin-super-secret-jwt-key-oilgasre-2026'
);

// Validate admin credentials
export function validateAdminCredentials(email: string, password: string): boolean {
  const emailValid = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
  const passwordValid = password === ADMIN_PASSWORD;
  return emailValid && passwordValid;
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password (min 8 chars, has uppercase, number, special char)
export function validatePassword(password: string): { valid: boolean; message?: string } {
  if (password.length < 8) return { valid: false, message: 'Password must be at least 8 characters' };
  if (!/[A-Z]/.test(password)) return { valid: false, message: 'Password must contain an uppercase letter' };
  if (!/[0-9]/.test(password)) return { valid: false, message: 'Password must contain a number' };
  if (!/[^A-Za-z0-9]/.test(password)) return { valid: false, message: 'Password must contain a special character' };
  return { valid: true };
}

// Create admin JWT token
export async function createAdminToken(): Promise<string> {
  return await new SignJWT({
    role: 'admin',
    email: ADMIN_EMAIL,
    iat: Math.floor(Date.now() / 1000),
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('8h')
    .setIssuedAt()
    .sign(JWT_SECRET);
}

// Verify admin JWT token
export async function verifyAdminToken(token: string): Promise<boolean> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload.role === 'admin';
  } catch {
    return false;
  }
}

// Get admin token from request (for middleware - works in Edge Runtime)
export async function getAdminTokenFromRequest(request: NextRequest): Promise<string | null> {
  return request.cookies.get(ADMIN_TOKEN_COOKIE)?.value ?? null;
}

// Verify admin is authenticated (for server components)
export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(ADMIN_TOKEN_COOKIE)?.value;
    if (!token) return false;
    return await verifyAdminToken(token);
  } catch {
    return false;
  }
}

export { ADMIN_TOKEN_COOKIE };
