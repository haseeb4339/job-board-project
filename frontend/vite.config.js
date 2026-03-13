// ============================================
// client/vite.config.js
// ============================================
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0', 
    port: 5173,
    strictPort: true,
    historyApiFallback: true,
    watch: {
        usePolling: true,   // Essential for HMR to work inside Docker on Windows/macOS
      },
    hmr: {
        clientPort: 5173,   // Ensures the browser connects to the host's port for HMR
      },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
    sourcemap: false,
    chunkSizeWarningLimit: 1000,
  },
});



