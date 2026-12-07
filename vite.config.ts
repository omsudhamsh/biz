import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base keeps the static build working on Netlify, Vercel and
// GitHub Pages project sites (e.g. /deepa-meeseva/).
export default defineConfig(({ isSsrBuild }) => ({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: isSsrBuild ? undefined : { motion: ['framer-motion'] },
      },
    },
  },
}))
