/// <reference types="vitest/config" />
/**
 * ==============================================================================
 *  Science Scientist: Vite 8 + Vitest 5 configuration
 *
 *  - Dev server and preview bind to localhost ONLY (never exposed to your LAN)
 *  - Security headers on every response
 *  - Dev server refuses to serve secrets (keys, .env, .git, GPG material)
 *  - Production build splits Babylon.js and KaTeX into their own cached chunks
 *  - Vitest runs algorithm tests in Node with coverage thresholds
 * ==============================================================================
 */
import { defineConfig } from 'vite';

/** Security headers applied to the dev server and the local preview server. */
const securityHeaders: Record<string, string> = {
  // Never let the browser guess (sniff) a file's type
  'X-Content-Type-Options': 'nosniff',
  // Never allow this app to be embedded in a frame (clickjacking protection)
  'X-Frame-Options': 'DENY',
  // Never leak the page URL to other origins
  'Referrer-Policy': 'no-referrer',
  // Isolate this app's browsing context and resources from other origins
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  // Deny powerful browser features this app never needs
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=(), hid=()',
};

export default defineConfig({
  // ---------------------------------------------------------------------------
  // Dev server: npm run dev
  // ---------------------------------------------------------------------------
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: true,
    open: true,
    headers: securityHeaders,
    fs: {
      strict: true,
      // Files the dev server must never serve, even if requested directly
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,key,p12,pfx,gpg,asc,pgp,kbx}',
        '**/.git/**',
        '**/.gnupg/**',
        '**/.ssh/**',
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Local production preview: npm run build && npm run preview
  // ---------------------------------------------------------------------------
  preview: {
    host: 'localhost',
    port: 4173,
    strictPort: true,
    open: true,
    headers: securityHeaders,
  },

  // ---------------------------------------------------------------------------
  // Production build (Rolldown bundler)
  // ---------------------------------------------------------------------------
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    // Babylon.js is a large 3D engine; its chunk is expected to be big
    chunkSizeWarningLimit: 3000,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'babylon', test: /[\\/]node_modules[\\/]@babylonjs[\\/]/, priority: 20 },
            { name: 'katex', test: /[\\/]node_modules[\\/]katex[\\/]/, priority: 10 },
          ],
        },
      },
    },
  },

  css: {
    devSourcemap: true,
  },

  // ---------------------------------------------------------------------------
  // Vitest: npm test / npm run coverage
  // ---------------------------------------------------------------------------
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/algorithms/**/*.ts', 'src/quiz/quizEngine.ts'],
      reporter: ['text', 'html'],
      reportsDirectory: 'coverage',
      thresholds: {
        lines: 90,
        functions: 90,
        statements: 90,
        branches: 85,
      },
    },
  },
});