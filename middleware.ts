// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/auth';

export async function middleware(request: NextRequest) {
  const session = await auth();

  // Eğer kullanıcı giriş yapmamışsa ve ana sayfaya erişmeye çalışıyorsa
  if (!session && request.nextUrl.pathname === '/') {
    return NextResponse.redirect(new URL('/sign-in', request.url));
  }

  return NextResponse.next();
}

// Middleware'in hangi yollarda çalışacağını belirtin
export const config = {
  matcher: ['/'],
};