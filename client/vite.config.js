import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import process from 'node:process'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const target = env.VITE_BACKEND_URL || 'http://localhost:5000'
  const usePolling = env.VITE_USE_POLLING === 'true' || env.CHOKIDAR_USEPOLLING === 'true'
  const pollInterval = Number(env.IMOH_VITE_POLL_INTERVAL || 3000)

  return {
    plugins: [react()],
    server: {
      host: true,
      port: 5173,
      watch: {
        usePolling,
        ...(usePolling ? { interval: pollInterval, binaryInterval: pollInterval * 2 } : {}),
        ignored: ['**/node_modules/**', '**/.git/**', '**/dist/**', '**/public/**'],
      },
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: './src/test/setup.js',
    },
  }
})
