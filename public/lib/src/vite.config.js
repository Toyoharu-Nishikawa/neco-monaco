import { defineConfig } from 'vite'
//import { viteSingleFile } from 'vite-plugin-singlefile'
//import monacoEditorPlugin from "vite-plugin-monaco-editor";
//import cssInjectedByJsPlugin from 'vite-plugin-css-injected-by-js'


export default defineConfig({
  build: {
    lib: {
      entry: './index.js',
      formats: ['es'],
      fileName: 'index',
      name: 'MySpreadsheet'
    },
    target: 'esnext',
    assetsInlineLimit: Infinity, 
//    assetsInlineLimit: 0, 
//    cssCodeSplit: false,
    outDir: "../dist",
    rollupOptions: {
      output: {
//        inlineDynamicImports: true,
//        entryFileNames: 'index.js', // ここで指定します
//        chunkFileNames: 'chunk-[name].js', // ← hashなし
        entryFileNames: 'monaco-editor-wc.js',
        chunkFileNames: '[name].js',
        assetFileNames: '[name][extname]',
      }
    }
  },
  plugins: [
 //     monacoEditorPlugin({
 //       languageWorkers: ["editorWorkerService", "javascript"]
 //     })
//    cssInjectedByJsPlugin(),  // ← これが決定打
//    viteSingleFile(),
  ]
})


