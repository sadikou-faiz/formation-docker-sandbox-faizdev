import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Écoute sur toutes les interfaces (0.0.0.0), pas seulement sur localhost :
    // indispensable pour voir l'app depuis l'extérieur de la sandbox (exercice 03).
    host: true,
    port: 5173,
    strictPort: true,
  },
})
