import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

// Standalone front-end demo. Build with: vite build --base=./ --outDir ../../public/kazi-radar-app
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      'next/link': path.resolve(__dirname, 'src/lib/link.tsx'),
      'next/navigation': path.resolve(__dirname, 'src/lib/navigation.ts'),
      '@': path.resolve(__dirname, 'src'),
    },
  },
})
