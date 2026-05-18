import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base path so the build works on GitHub Pages
// (served at username.github.io/<repo>/) and at any other subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
})
