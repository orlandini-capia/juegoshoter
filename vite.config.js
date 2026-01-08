import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/juegoshoter/", // <--- ESTO DEBE COINCIDIR CON EL NOMBRE DE TU REPO
})