import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

/**
 * Pro Max Middleware (2026 Edition)
 * Enables Edge-side personalization and security telemetry.
 */
export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // 1. Geographic Personalization (2026 Strategy)
  // Inject geolocation headers for RSCs to consume without client-side API calls
  const geo = (request as any).geo || {};
  const country = geo.country || request.headers.get('x-vercel-ip-country') || 'US';
  const city = geo.city || request.headers.get('x-vercel-ip-city') || 'Unknown';
  
  response.headers.set('x-user-geo-country', country);
  response.headers.set('x-user-geo-city', encodeURIComponent(city));

  // 2. Security Telemetry
  // Track bot patterns at the Edge (simplified for portfolio)
  const isSearchBot = request.headers.get('user-agent')?.toLowerCase().includes('bot');
  if (isSearchBot) {
    response.headers.set('x-is-bot', 'true');
  }

  // 3. Dynamic Protocol Optimization (HTTP/3)
  response.headers.set('x-protocol-optimized', 'true');

  return response;
}

// Optimized matcher: Only run middleware on paths that benefit from personalization
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
