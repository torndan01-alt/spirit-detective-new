import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // bom para deploy depois
  server: {
    port: 5173, // diferente do 3000 do backend
  },
})