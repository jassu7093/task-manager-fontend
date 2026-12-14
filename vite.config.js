import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://task-manager-backend-production-2a2a3de8.up.railway.app/api',
        changeOrigin: true,
      },
    },
  },
})
