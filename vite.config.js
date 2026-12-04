import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Served at the root of ravennetworks.net (GitHub Pages custom domain).
  base: '/',
  plugins: [react(), tailwindcss()],
})
