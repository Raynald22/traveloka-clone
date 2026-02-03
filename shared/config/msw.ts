/**
 * Setup dan start Mock Service Worker (MSW)
 * MSW intercept HTTP requests dan return mock data, jadi ga perlu backend beneran buat development
 *
 * Cuma jalan di:
 * - Browser (bukan SSR)
 * - Development mode atau kalo NEXT_PUBLIC_API_MOCKING=enabled
 */
export async function startMsw() {
    // Cek kalo lagi di browser (bukan server-side)
    if (typeof window === "undefined") {
        console.log('[MSW] Not in browser, skipping');
        return;
    }

    // Cek kalo lagi development atau mocking di-enable
    const isDev = process.env.NODE_ENV === "development" ||
                  process.env.NEXT_PUBLIC_API_MOCKING === "enabled";

    if (!isDev) {
        console.log('[MSW] Not in development mode, skipping');
        return;
    }

    try {
        console.log('[MSW] Starting Mock Service Worker...');
        const { worker } = await import("@/mocks/browser");

        await worker.start({
            // Bypass requests yang ga ada handler-nya
            onUnhandledRequest: "bypass",
            serviceWorker: {
                url: '/mockServiceWorker.js'
            }
        });

        console.log('[MSW] ✓ Mock Service Worker started successfully');
        console.log('[MSW] Handlers registered and ready to intercept requests');
    } catch (error) {
        console.error('[MSW] Failed to start:', error);
    }
}
