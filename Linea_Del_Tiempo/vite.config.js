import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      input: resolve(process.cwd(), 'index.vite.html'),
    },
  },
  plugins: [
    {
      name: 'rename-vite-html-output',
      generateBundle(_, bundle) {
        const original = bundle['index.vite.html'];
        if (!original) return;
        original.fileName = 'index.html';
        bundle['index.html'] = original;
        delete bundle['index.vite.html'];
      },
    },
  ],
});
