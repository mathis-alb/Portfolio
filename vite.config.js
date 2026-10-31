import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 1. Importez le plugin

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Ajoutez-le ici
  ],
})