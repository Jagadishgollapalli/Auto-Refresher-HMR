// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    hmr: {
      overlay: true, // Show errors as overlay
    },
  },
  build: {
    sourcemap: true, // Enable source maps
  },
});
