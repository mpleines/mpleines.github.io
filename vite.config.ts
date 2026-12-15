import { defineConfig } from 'vite-plus';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // three.js ist gross, der 3D-Teil wird deshalb nachgeladen (lazy).
    chunkSizeWarningLimit: 1200,
  },
});
