import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Extracting country code from Vercel edge header
  const country = request.headers.get('x-vercel-ip-country') || 'US';
  
  // Segment North American markets from the rest of the world
  const targetRegion = (country === 'US' || country === 'CA') ? 'US' : 'EU';
  
  const url = request.nextUrl.clone();
  url.searchParams.set('region', targetRegion);
  
  return NextResponse.rewrite(url);
}

// Ensure the middleware only intercepts the main landing page path
export const config = {
  matcher: '/',
};