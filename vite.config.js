import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Относительные пути: сайт работает и в подпапке на GitHub Pages.
  base: './',
  plugins: [react()],
})
