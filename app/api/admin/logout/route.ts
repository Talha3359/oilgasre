import { NextResponse } from 'next/server';
import { ADMIN_TOKEN_COOKIE } from '@/lib/admin-auth';

export async function POST() {
  const response = NextResponse.json(
    { success: true, message: 'Logged out successfully' },
    { status: 200 }
  );
  response.cookies.delete(ADMIN_TOKEN_COOKIE);
  return response;
}
