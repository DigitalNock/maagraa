// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// import { DevTools } from '@vitejs/devtools'   // ← ye import hatao

export default defineConfig({
  plugins: [
    react(),
    // DevTools(),                                 // ← ye line hatao
  ],
})