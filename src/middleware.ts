import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('authjs.session-token') || request.headers.get('Authorization'); // Example, adjust to your token cookie/header name
  const { pathname } = request.nextUrl;

  const publicPaths = ['/login'];

  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  // This is a dummy token check. In a real app, you would verify the token
  // with a server-side call or by decoding it if it's a JWT.
  // For this example, we just check for its presence.
  const hasToken = !!request.cookies.get('auth_token_placeholder');

  if (!hasToken && !isPublicPath) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (hasToken && isPublicPath) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
