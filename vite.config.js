import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// base: './' hace que funcione tanto en Netlify/Vercel como en GitHub Pages
// (rutas relativas). Cambia a '/nombre-repo/' si despliegas en un subdirectorio
// concreto de GitHub Pages.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true, // expone en la red local (0.0.0.0) para abrir desde el celular
    port: 5173,
  },
  build: {
    // Dos páginas en el mismo deploy: la caja (index.html) y la web del
    // cumpleaños (cumple.html), a la que redirige el tubito 13 desde el 16 sep.
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        cumple: resolve(import.meta.dirname, 'cumple.html'),
      },
    },
  },
})
