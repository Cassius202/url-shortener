import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { navLinks } from "@/constants/assets";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const { pathname } = request.nextUrl;

  // Define public routes (accessible without token)
  const publicRoutes = [
    '/auth/login',
    '/auth/register',
    ...navLinks.map(link => link.href), // Spread instead of push
  ];

  // Define protected routes (require valid token)
  const protectedRoutes = [
    '/dashboard',
    '/dashboard/:path*', // This won't work directly in pathname matching
    '/profile',
    '/profile/:path*',
    '/settings',
    '/settings/:path*',
    '/auth/change-password',
  ];

  // Check if current path is public
  const isPublicRoute = publicRoutes.some(route => {
    // Handle exact matches
    if (pathname === route) return true;
    // Handle dynamic routes (like /dashboard/something)
    if (route.includes(':path*')) {
      const baseRoute = route.replace('/:path*', '');
      return pathname.startsWith(baseRoute);
    }
    return false;
  });

  // Check if current path is protected
  const isProtectedRoute = protectedRoutes.some(route => {
    if (pathname === route) return true;
    if (route.includes(':path*')) {
      const baseRoute = route.replace('/:path*', '');
      return pathname.startsWith(baseRoute);
    }
    return false;
  });

  // Verify token
  let isValidToken = false;
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET as string);
      await jwtVerify(token, secret);
      isValidToken = true;
    } catch (error) {
      // Token is invalid or expired
      isValidToken = false;
    }
  }

  // If authenticated and trying to access login/register, redirect to dashboard
  if (isValidToken && (pathname === '/auth/login' || pathname === '/auth/register')) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // If not authenticated and trying to access protected route, redirect to login
  if (!isValidToken && isProtectedRoute) {
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname); // Optional: redirect back after login
    return NextResponse.redirect(loginUrl);
  }

  // If not authenticated and trying to access public route, allow
  if (!isValidToken && isPublicRoute) {
    return NextResponse.next();
  }

  // If authenticated and trying to access protected route, allow
  if (isValidToken && isProtectedRoute) {
    return NextResponse.next();
  }

  // Default: redirect to login for any other case
  return NextResponse.redirect(new URL('/auth/login', request.url));
}

export const config = {
  matcher: [
    '/dashboard',
    '/dashboard/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/auth/login',
    '/auth/register',
    '/auth/change-password',
  ],
};