import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const acastFeedPath = '/public/shows/ace-around-the-cake'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/rss': {
        target: 'https://feeds.acast.com',
        changeOrigin: true,
        rewrite: () => acastFeedPath,
      },
    },
  },
})
