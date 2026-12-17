import { defineConfig } from 'vitest/config';

// Runs the unit specs, most of which came with the ecom API client in src/sdk (formerly the @wayke-se/ecom
// package). `globals` gives them describe/it/expect without imports, as under jest.
export default defineConfig({
  resolve: { alias: { '@i18n': new URL('./src/Utils/i18n.ts', import.meta.url).pathname } },
  test: {
    // The client reads window.location for the order origin.
    environment: 'jsdom',
    globals: true,
    include: ['src/**/*.spec.ts'],
  },
});
