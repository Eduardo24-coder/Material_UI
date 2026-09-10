import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages publica bajo /Material_UI/; Vercel sirve desde la raíz.
  base: process.env.GITHUB_ACTIONS ? '/Material_UI/' : '/',
})
