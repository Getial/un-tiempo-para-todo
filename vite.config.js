import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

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
})
