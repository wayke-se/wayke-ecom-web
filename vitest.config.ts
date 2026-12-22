import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

// Runs the specs that came with the ecom API client in src/sdk (formerly the @wayke-se/ecom
// package) and those of our own components. `globals` gives them describe/it/expect without
// imports, as under jest.
export default defineConfig({
  resolve: {
    alias: { '@i18n': fileURLToPath(new URL('./src/Utils/i18n.ts', import.meta.url)) },
  },
  test: {
    // The client reads window.location for the order origin.
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.spec.ts'],
  },
});
