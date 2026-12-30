import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Mismo origen para que el navegador conserve la cookie de sesión de la cesta:
// el API no admite credenciales en peticiones CORS.
const proxy = {
  '/api': { target: 'https://itx-frontend-test.onrender.com', changeOrigin: true },
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  server: { proxy },
  preview: { proxy },
  test: {
    environment: 'jsdom',
    restoreMocks: true,
    setupFiles: './tests/setup.ts',
    include: ['{src,tests}/**/*.test.{ts,tsx}'],
  },
})
