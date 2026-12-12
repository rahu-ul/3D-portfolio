/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1400,
    // three.js, R3F and drei are only imported by the lazily loaded hero scene, so Rollup keeps them
    // in an async chunk that is never preloaded by index.html.
  },
  test: { environment: 'node', include: ['src/**/*.test.{ts,tsx}'] },
})
