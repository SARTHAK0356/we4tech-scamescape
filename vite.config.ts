import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    target: 'es2020',
    sourcemap: true,
  },
  // Vitest config (core/ services are Phaser-free → plain node environment)
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
