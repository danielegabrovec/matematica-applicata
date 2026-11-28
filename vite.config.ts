import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: '0.0.0.0', port: 5173 },
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 850,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('src/generated/chapters.json')) return 'chapters-data';
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/katex')) return 'katex-vendor';
          if (id.includes('node_modules/mathjs')) return 'mathjs-vendor';
          if (id.includes('node_modules/react')) return 'react-vendor';
        },
      },
    },
  },
});
