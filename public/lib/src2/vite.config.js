import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    lib: {
      entry: './index.js',
      formats: ['es'],
      fileName: 'monaco-editor-wc',
    },
    target: 'esnext',
    outDir: 'dist',
    assetsInlineLimit: 0, // worker を分離
  },
});