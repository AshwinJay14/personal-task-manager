import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Must match the GitHub repository name, because GitHub Pages serves
  // the site from https://<username>.github.io/personal-task-manager/
  base: '/personal-task-manager/',
  plugins: [react()],
})
