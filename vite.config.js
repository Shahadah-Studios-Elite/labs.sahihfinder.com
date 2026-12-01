import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  base: '/labs.sahihfinder.com/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        sahihAtlas: resolve(__dirname, 'sahih-atlas/index.html'),
      },
    },
  },
});
