import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [ tailwindcss(),react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      }
    }
  },
  build: {
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          ui: ['framer-motion', 'react-icons', 'react-hot-toast'],
          forms: ['react-hook-form', 'yup', '@hookform/resolvers'],
          data: ['@tanstack/react-query', 'axios'],
          charts: ['chart.js', 'react-chartjs-2'],
          payment: ['@stripe/stripe-js', '@stripe/react-stripe-js'],
        },
      },
    },
  },
})
