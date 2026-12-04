import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages project URL (brywte.github.io/ravennetworks-website). Custom domain? Set to '/'.
  base: '/ravennetworks-website/',
  plugins: [react(), tailwindcss()],
})
