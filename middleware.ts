import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
    DEFAULT_LOCALE,
    isValidLocale,
    SUPPORTED_LANGUAGES,
    SUPPORTED_COUNTRIES,
} from "@/shared/config/locale-config";

/**
 * Middleware untuk handle locale routing
 *
 * Fungsi utama:
 * 1. Redirect "/" ke "/en-id" (default locale)
 * 2. Redirect path tanpa locale ke path dengan locale
 * 3. Validasi locale di URL, redirect ke default kalo invalid
 */
export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Skip untuk file static, API routes, dan Next.js internal
    if (shouldSkipMiddleware(pathname)) {
        return NextResponse.next();
    }

    // Ambil segment pertama dari path (misal: "en-id" dari "/en-id/hotels")
    const segments = pathname.split("/").filter(Boolean);
    const firstSegment = segments[0] || "";

    // Cek apakah segment pertama adalah locale yang valid
    if (isValidLocale(firstSegment)) {
        // Locale valid, lanjut tanpa redirect
        return NextResponse.next();
    }

    // Locale tidak valid atau tidak ada, redirect ke default locale
    const newUrl = request.nextUrl.clone();

    if (segments.length === 0) {
        // Path "/" -> redirect ke "/en-id"
        newUrl.pathname = `/${DEFAULT_LOCALE}`;
    } else {
        // Path "/hotels" -> redirect ke "/en-id/hotels"
        newUrl.pathname = `/${DEFAULT_LOCALE}/${segments.join("/")}`;
    }

    return NextResponse.redirect(newUrl);
}

/**
 * Path yang harus di-skip oleh middleware
 * - Static files (gambar, font, dll)
 * - API routes
 * - Next.js internal routes
 */
function shouldSkipMiddleware(pathname: string): boolean {
    const skipPatterns = [
        // Static files
        /\.(ico|png|jpg|jpeg|gif|svg|webp|webm|mp4|woff|woff2|ttf|eot)$/,
        // API routes
        /^\/api\//,
        // Next.js internal
        /^\/_next\//,
        /^\/favicon/,
        /^\/site\.webmanifest/,
    ];

    return skipPatterns.some((pattern) => pattern.test(pathname));
}

// Konfigurasi matcher untuk middleware
// Jalankan middleware untuk semua path kecuali static files
export const config = {
    matcher: [
        // Match semua path kecuali yang dimulai dengan:
        // - api (API routes)
        // - _next/static (static files)
        // - _next/image (image optimization)
        // - favicon, dll
        "/((?!api|_next/static|_next/image|favicon|.*\\..*).*)",
    ],
};
