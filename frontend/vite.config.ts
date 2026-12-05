import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/api': env.BACKEND_URL,
        '/ws': {
          target: env.BACKEND_URL.replace('http', 'ws'),
          ws: true,
        },
      },
    },
  }
})