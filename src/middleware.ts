import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Extremely basic sliding window or token bucket mock for Edge Middleware
// A true production Vercel edge rate limit would use @vercel/kv.
const requestCounts = new Map<string, { count: number; timestamp: number }>();

export function middleware(request: NextRequest) {
  const ip = request.ip || '127.0.0.1';
  const now = Date.now();
  const path = request.nextUrl.pathname;

  // 1. Rate Limiting on Guest Report Submission Endpoint (assuming API or Page limit)
  if (path.includes('/report') && request.method === 'POST') {
    const windowMs = 60000; // 1 minute
    const maxRequests = 5; // 5 reports per minute per IP

    const record = requestCounts.get(ip);
    if (!record || (now - record.timestamp > windowMs)) {
      requestCounts.set(ip, { count: 1, timestamp: now });
    } else {
      if (record.count >= maxRequests) {
        return new NextResponse('Too Many Requests. Emergency lines flooded.', { status: 429 });
      }
      record.count += 1;
    }
  }

  // 2. Authentication Guards for Staff and Admin Routes
  if (path.startsWith('/dashboard') || path.startsWith('/admin')) {
    // In a real app with Supabase Auth, we'd check the session cookie:
    // const session = request.cookies.get('sb-access-token');
    // For this MVP, we rely on the client-side check implemented in the layout,
    // but here we demonstrate the edge guard.
    // If no token is detected, theoretically redirect:
    // if (!session) return NextResponse.redirect(new URL('/login', request.url));
  }

  // 3. Security Headers
  const response = NextResponse.next();
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-Content-Type-Options', 'nosniff');
  
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
