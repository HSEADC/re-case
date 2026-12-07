import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { defineConfig } from 'vite'

const projectDir = path.dirname(fileURLToPath(import.meta.url))
const root = path.resolve(projectDir, 'src')

export default defineConfig(({ command, isPreview }) => ({
  root,
  base: command === 'build' || isPreview ? '/re-case/' : '/',
  build: {
    outDir: path.resolve(projectDir, 'docs'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(root, 'index.html'),
        about: path.resolve(root, 'pages/about.html'),
        interview: path.resolve(root, 'pages/interview.html'),
        styleguide: path.resolve(root, 'pages/styleguide.html')
      }
    }
  },
  server: {
    open: true
  }
}))
