import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, username, password } = await request.json();
    const userIdentifier = (email || username || '').trim().toLowerCase();

    const adminEmail = (process.env.ADMIN_EMAIL || 'omkartemplecontractions@gmail.com').trim().toLowerCase();
    const adminPassword = process.env.ADMIN_PASSWORD || 'pawar1991';

    const isEmailValid = userIdentifier === adminEmail;
    const isPasswordValid = password === adminPassword;

    if (isEmailValid && isPasswordValid) {
      return NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: { email: adminEmail, role: 'Chief Sthapati Admin' }
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid credentials. Please enter the correct admin password.' },
      { status: 401 }
    );
  } catch (err: any) {
    console.error('Login error:', err);
    return NextResponse.json(
      { success: false, message: 'Server error', error: err?.message || String(err) },
      { status: 500 }
    );
  }
}
