import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' so the built files load by relative path when published as a Claude artifact
export default defineConfig({ base: './', plugins: [react()], build: { outDir: 'dist', chunkSizeWarningLimit: 2000 } });
