import { NextRequest, NextResponse } from 'next/server';
import {
  validateAdminCredentials,
  isValidEmail,
  validatePassword,
  createAdminToken,
  ADMIN_TOKEN_COOKIE,
} from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Input presence validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Email format validation
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Password strength validation
    const pwCheck = validatePassword(password);
    if (!pwCheck.valid) {
      return NextResponse.json(
        { error: pwCheck.message || 'Invalid password' },
        { status: 400 }
      );
    }

    // Credential validation
    const isValid = validateAdminCredentials(email, password);
    if (!isValid) {
      // Generic message to prevent enumeration attacks
      return NextResponse.json(
        { error: 'Invalid admin credentials' },
        { status: 401 }
      );
    }

    // Issue JWT token
    const token = await createAdminToken();

    const response = NextResponse.json(
      { success: true, message: 'Admin authenticated successfully' },
      { status: 200 }
    );

    // Set HTTP-only secure cookie
    response.cookies.set(ADMIN_TOKEN_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 8, // 8 hours
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
