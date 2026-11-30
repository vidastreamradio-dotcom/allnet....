import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

function isLocalhost(addr: string): boolean {
  return (
    !addr ||
    addr === '127.0.0.1' ||
    addr === '::1' ||
    addr === '::ffff:127.0.0.1' ||
    addr === 'unknown' ||
    addr === 'localhost'
  )
}

async function verifyAdminSession(token: string, ip: string): Promise<boolean> {
  try {
    const secret = process.env.ADMIN_ACCESS_KEY || '1029'
    const parts = token.split('.')
    if (parts.length !== 2) return false
    const [encoded, hmac] = parts
    if (!encoded || !hmac) return false

    // Decode base64 in Edge Runtime
    const payload = atob(encoded)

    // Compute HMAC with standard Web Crypto API
    const encoder = new TextEncoder()
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )
    const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload))
    const expectedHmac = Array.from(new Uint8Array(signature))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')

    if (hmac !== expectedHmac) return false
    const data = JSON.parse(payload)

    // Verify key matches current secret
    if (data.key && data.key !== secret) return false

    // Verify IP matches (allowing localhost variants in local dev)
    if (!isLocalhost(ip) && !isLocalhost(data.ip) && data.ip !== ip) {
      return false
    }

    // Verify not expired (24h)
    if (Date.now() - data.ts > 24 * 60 * 60 * 1000) return false
    return true
  } catch {
    return false
  }
}

function getClientIP(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  const real = request.headers.get('x-real-ip')
  if (real) return real.trim()
  return 'unknown'
}

export async function middleware(request: NextRequest) {
  const host = request.headers.get('host') || ''
  const url = request.nextUrl.clone()
  const pathname = url.pathname

  // Handle subdomain marketing.allnetsite.com -> /marketers
  if (host.startsWith('marketing.')) {
    if (pathname === '/') {
      url.pathname = '/marketers'
      return NextResponse.rewrite(url)
    }
  }

  // Protect admin routes (except /admin/unauthorized and admin API routes)
  if (pathname.startsWith('/admin') && !pathname.startsWith('/admin/unauthorized')) {
    const sessionCookie = request.cookies.get('admin_session')?.value
    const legacyCookie = request.cookies.get('admin_access_key')?.value
    const adminKey = process.env.ADMIN_ACCESS_KEY || '1029'
    const ip = getClientIP(request)

    const isSessionValid = Boolean(sessionCookie && (await verifyAdminSession(sessionCookie, ip)))
    const isLegacyValid = Boolean(legacyCookie && adminKey && legacyCookie === adminKey)

    if (isSessionValid || isLegacyValid) {
      // If visiting /admin root, forward to /admin/dashboard
      if (pathname === '/admin' || pathname === '/admin/') {
        url.pathname = '/admin/dashboard'
        return NextResponse.redirect(url)
      }
      return NextResponse.next()
    }

    // Not authenticated -> redirect to unauthorized gatekeeper page
    url.pathname = '/admin/unauthorized'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
