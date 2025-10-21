import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    host: "localhost",
    port: 5173,
    watch: { usePolling: true },
  },
  build: {
    outDir: "build",
    assetsDir: "assets",
    manifest: true,
    base: "", // 👈 use empty string (not './')
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "src/app.js"),
        style: path.resolve(__dirname, "src/app.css"),
      },
      output: {
        // 👇 ensure all assets (css/fonts/imgs) are in same relative folder
        assetFileNames: (assetInfo) => {
          if (/\.(woff2?|eot|ttf|otf|svg)$/.test(assetInfo.name ?? '')) {
            return 'assets/[name]-[hash][extname]'
          }
          return 'assets/[name]-[hash][extname]'
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  css: {
    postcss: {
      map: false,
    },
    // 👇 this is the key: make CSS urls relative
    devSourcemap: false,
  },
  assetsInclude: ['**/*.eot', '**/*.ttf', '**/*.woff', '**/*.woff2', '**/*.svg'],
})
