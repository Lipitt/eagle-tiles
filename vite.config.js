import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    proxy: {
      '/oauth2': {
        target: 'https://apicenter.eagleview.com',
        changeOrigin: true
      },
      '/imagery': {
        target: 'https://sandbox.apis.eagleview.com',
        changeOrigin: true
      }
    }
  }
})
