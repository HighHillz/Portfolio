import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// `base: './'` emits relative asset URLs, so the build works on GitHub Pages
// both as a user site (username.github.io) and a project site (/repo-name/).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
