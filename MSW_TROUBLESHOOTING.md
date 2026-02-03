# MSW Troubleshooting Guide

## 🔴 Problem: GET /api/home 404 (Not Found)

Error ini terjadi karena MSW (Mock Service Worker) belum aktif atau tidak mengintercept request dengan benar.

## 🔧 Solution Steps

### 1. Verify Console Logs

Setelah saya update `shared/config/msw.ts`, sekarang MSW akan menampilkan log di browser console.

**Start dev server:**
```bash
npm run dev
```

**Buka browser console dan lihat:**

✅ **Success Output:**
```
[MSW] Starting Mock Service Worker...
[MSW] ✓ Mock Service Worker started successfully
[MSW] Mocking enabled.
```

❌ **Error Scenarios:**

**Scenario 1: Not in development**
```
[MSW] Not in development mode, skipping
```
**Fix:** Set NODE_ENV=development atau jalankan dengan `npm run dev`

**Scenario 2: Service worker error**
```
[MSW] Failed to start: Error: ...
```
**Fix:** Lihat section "Service Worker Issues" di bawah

### 2. Check Service Worker Registration

**Buka DevTools → Application → Service Workers**

✅ **Should see:**
- Source: `/mockServiceWorker.js`
- Status: ✓ activated and is running

❌ **If not found:**
1. Check file exists: `public/mockServiceWorker.js`
2. Regenerate dengan: `npx msw init public/ --save`

### 3. Verify MSW Files

**File Structure:**
```
mocks/
├── browser.ts          ✓ setupWorker
├── handlers/
│   ├── index.ts        ✓ export handlers
│   ├── home.handlers.ts ✓ homeHandlers
│   └── ...
├── init.ts
└── server.ts

public/
└── mockServiceWorker.js ✓ MSW service worker

shared/config/
└── msw.ts              ✓ startMsw() function

providers.tsx           ✓ calls startMsw()
```

**Check each file:**

```bash
# 1. Check mockServiceWorker.js exists
ls -la public/mockServiceWorker.js

# 2. Check handlers export
cat mocks/handlers/index.ts

# 3. Check browser.ts
cat mocks/browser.ts
```

### 4. Network Tab Verification

**Buka DevTools → Network tab**

✅ **With MSW working:**
```
Request URL: http://localhost:3000/api/home
Status: 200 OK
Type: xhr
Initiator: fetch
```

**Look for MSW indicator:**
- Response might have MSW headers
- In newer versions, check for service worker icon

❌ **Without MSW:**
```
Request URL: http://localhost:3000/api/home
Status: 404 Not Found
Type: xhr
```

### 5. Redux DevTools Check

**Open Redux DevTools**

✅ **With MSW + Redux working:**
```
Actions:
├── homeApi/executeQuery/pending
└── homeApi/executeQuery/fulfilled
    └── payload: { deals: [...], hotels: [...], ... }
```

❌ **With error:**
```
Actions:
├── homeApi/executeQuery/pending
└── homeApi/executeQuery/rejected
    └── error: "404 Not Found"
```

## 🛠️ Common Issues & Fixes

### Issue 1: Service Worker Not Registering

**Symptoms:**
- No MSW logs in console
- 404 errors on /api/home

**Fix:**
```bash
# Regenerate service worker
npx msw init public/ --save

# Restart dev server
npm run dev
```

### Issue 2: Wrong NODE_ENV

**Symptoms:**
- Console shows: `[MSW] Not in development mode, skipping`

**Fix:**
```bash
# Windows (CMD)
set NODE_ENV=development && npm run dev

# Windows (PowerShell)
$env:NODE_ENV="development"; npm run dev

# Linux/Mac
NODE_ENV=development npm run dev
```

**Or update `package.json`:**
```json
{
  "scripts": {
    "dev": "NODE_ENV=development next dev"
  }
}
```

### Issue 3: Browser Cache

**Symptoms:**
- MSW was working before, now 404
- Service worker not updating

**Fix:**
```bash
# 1. Hard refresh browser
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# 2. Clear service workers
DevTools → Application → Service Workers → Unregister All

# 3. Clear cache
DevTools → Application → Clear storage → Clear site data

# 4. Restart dev server
npm run dev
```

### Issue 4: CORS Issues

**Symptoms:**
- CORS errors in console
- Preflight OPTIONS requests failing

**Fix:**

Update `mocks/handlers/home.handlers.ts`:
```typescript
export const homeHandlers = [
    http.get("/api/home", () => {
        return HttpResponse.json(
            { deals: [...], hotels: [...], ... },
            {
                headers: {
                    'Access-Control-Allow-Origin': '*',
                    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE',
                }
            }
        );
    }),
];
```

### Issue 5: MSW Version Conflicts

**Symptoms:**
- Import errors
- MSW functions undefined

**Fix:**
```bash
# Check MSW version
npm list msw

# Update to latest
npm install msw@latest --save-dev

# Regenerate service worker
npx msw init public/ --save
```

## 🎯 Testing MSW

### Manual Test

1. **Start dev server:**
```bash
npm run dev
```

2. **Open browser:**
```
http://localhost:3000
```

3. **Open console and check:**
```
✓ [MSW] Starting Mock Service Worker...
✓ [MSW] ✓ Mock Service Worker started successfully
✓ [MSW] Mocking enabled.
```

4. **Check Network tab:**
- Should see `/api/home` with status `200`

5. **Check page:**
- FeaturedHotels should show 6 hotels
- FeaturedDestinations should show 6 destinations

### Programmatic Test

**Add to browser console:**
```javascript
// Test direct fetch
fetch('/api/home')
  .then(r => r.json())
  .then(data => {
    console.log('Hotels:', data.hotels.length); // Should be 6
    console.log('Destinations:', data.destinations.length); // Should be 6
    console.log('Activities:', data.activities.length); // Should be 6
  });
```

**Expected output:**
```
Hotels: 6
Destinations: 6
Activities: 6
```

## 📝 Debugging Checklist

- [ ] `mockServiceWorker.js` exists in `public/` folder
- [ ] Dev server running (`npm run dev`)
- [ ] Browser console shows MSW logs
- [ ] Service worker registered (DevTools → Application)
- [ ] No CORS errors in console
- [ ] Network tab shows `/api/home` request
- [ ] Redux DevTools shows successful query
- [ ] Components render with data (not loading state)

## 🚀 Production Deployment

**Important:** MSW is for **development only**

```typescript
// shared/config/msw.ts
export async function startMsw() {
    // ✓ This check prevents MSW in production
    if (process.env.NODE_ENV !== "development") return;

    // ... rest of code
}
```

**In production:**
- MSW will not start
- All `/api/*` requests go to real backend
- No service worker overhead
- Same code, different behavior

## 🔍 Advanced Debugging

### Enable MSW Verbose Logging

Update `shared/config/msw.ts`:
```typescript
await worker.start({
    onUnhandledRequest: (req) => {
        console.log('[MSW] Unhandled:', req.method, req.url);
    },
    quiet: false, // Show all logs
});
```

### Check Handler Registration

Add to `mocks/browser.ts`:
```typescript
import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

console.log('[MSW] Registering handlers:', handlers.length);
handlers.forEach(h => console.log('[MSW] Handler:', h));

export const worker = setupWorker(...handlers);
```

### Network Interception Test

```typescript
// Add to providers.tsx after startMsw()
useEffect(() => {
    startMsw().then(() => {
        // Test immediately after MSW starts
        fetch('/api/home')
            .then(r => r.json())
            .then(d => console.log('[TEST] MSW Response:', d))
            .catch(e => console.error('[TEST] MSW Error:', e));
    });
}, []);
```

## 📚 Reference

**MSW Documentation:**
- https://mswjs.io/docs/
- https://mswjs.io/docs/integrations/browser

**Common Patterns:**
- https://mswjs.io/docs/basics/response-resolver
- https://mswjs.io/docs/api/setup-worker

**Troubleshooting:**
- https://mswjs.io/docs/migrations/1.x-to-2.x
- https://github.com/mswjs/msw/discussions

---

## ✅ Current Setup Summary

**Your project now has:**

1. ✅ Enhanced logging in `shared/config/msw.ts`
2. ✅ Service worker at `public/mockServiceWorker.js`
3. ✅ Handlers in `mocks/handlers/home.handlers.ts`
4. ✅ Provider calling MSW in `providers.tsx`
5. ✅ RTK Query setup in `homeApi`

**Next steps:**
1. Restart dev server: `npm run dev`
2. Open browser console
3. Look for `[MSW]` logs
4. Check if data loads

If still getting 404, **share the console output** and we'll debug from there!

---

**Created by:** Claude
**Date:** 2025-12-22
**Issue:** MSW 404 Error Resolution
