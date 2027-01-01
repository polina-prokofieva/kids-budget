import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The app is served from https://polina-prokofieva.github.io/kids-budget/
  base: '/kids-budget/',
  plugins: [react()],
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
  resolve: {
    alias: {
      '@assets': '/src/_assets',
      '@components': '/src/_components',
      '@consts': '/src/_consts',
      '@t': '/src/_types',
      '@ui': '/src/_ui',
      '@utils': '/src/_utils',
      '@pages': '/src/pages',
      '@fb': '/src/firebase',
      '@store': '/src/store',
      '@router': '/src/router',

      '@inside': '/src/pages/inside',
      '@outside': '/src/pages/outside',
    },
  }
})
