import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ['shanglp.dpdns.org'], // ✅ 显式允许你的域名
    // 或者使用 allowedHosts: true 来允许所有主机名（不推荐用于生产）
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'socket.io-client'],
          livekit: ['@livekit/components-react'],
        },
      },
    },
    chunkSizeWarningLimit: 800, // 放宽阈值，后续再优化
  },
})
