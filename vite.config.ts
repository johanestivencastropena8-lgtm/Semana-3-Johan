import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

/**
 * Qué: Configuración optimizada de Vite.
 * Para: Resolver rutas y evitar errores de tipos de Node.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  resolve: {
    alias: {
      // Esta es la forma moderna de hacer el alias sin usar __dirname
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  }
})