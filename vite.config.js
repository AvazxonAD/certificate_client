import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(import.meta.dirname, './src'),
      '@/components': resolve(import.meta.dirname, './src/components'),
      '@/pages': resolve(import.meta.dirname, './src/pages'),
      '@/hooks': resolve(import.meta.dirname, './src/hooks'),
      '@/utils': resolve(import.meta.dirname, './src/utils'),
      '@/services': resolve(import.meta.dirname, './src/services'),
      '@/constants': resolve(import.meta.dirname, './src/constants'),
      '@/assets': resolve(import.meta.dirname, './src/assets'),
    },
  },
  server: {
    port: 3000,
    host: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})