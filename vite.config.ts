import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Must match the GitHub repository name, because GitHub Pages serves
  // the site from https://<username>.github.io/personal-task-manager/
  base: '/personal-task-manager/',
  plugins: [react()],
  test: {
    // A pretend browser, so components can be tested without opening a real one.
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
