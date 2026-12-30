import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Las peticiones a /api pasan por Vite para que el navegador guarde la cookie de
// la cesta. Llamando al API directamente se perdería y el contador sería siempre 1.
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
