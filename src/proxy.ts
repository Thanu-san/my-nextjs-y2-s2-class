import { url } from 'inspector';
import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {

  console.log(`=====> Proxy Here : `)

  const refreshToken = request.cookies.get('refresh_token_here');
  console.log(`====> RefreshToken in Proxy: ${refreshToken} <===`)

  // Temporarily allow /dashboard/data-table without login while the ishop server is down
  const isDataTableRoute = request.nextUrl.pathname.startsWith('/dashboard/data-table');

  if(!refreshToken?.value && request.nextUrl.pathname.startsWith('/dashboard') && !isDataTableRoute){

    return NextResponse.redirect(new URL('/login', request.url))

  }
  return NextResponse.next();

}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: ['/about/:path*', '/dashboard/:path*']
}