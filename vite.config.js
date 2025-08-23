import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    define: {
    'process.env': process.env  // Para acceso a variables de entorno
    },
    server: {
    port: 5173,  // Cambia a otro puerto
    open: true    // Abre automáticamente el navegador
    }
})