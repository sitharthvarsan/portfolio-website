import { defineConfig } from 'vite';

// Static site. `public/` is copied to the build root as-is (assets, favicon),
// so references like /assets/... and /favicon.ico resolve in dev and prod.
export default defineConfig({
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
